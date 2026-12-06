/* ---------- nutrition (calories et macros, calculés par Claude) ---------- */
// data.nutri = {profile, plan, menuPrefs, menu, upd, rev, log:[{id, day, at, grp, gname, gem, name, qty, em, kcal, p, c, f, upd}], weights:[{id, day, kg, upd}], weeks:[…]}
// Accès réservé (le reste des comptes voit l'onglet flouté « Bientôt disponible ») ; la fonction serveur vérifie aussi.
const nutriAllowed=()=>!!session; // v39 : pour tout le monde
function applySoon(){const on=!nutriAllowed();document.querySelectorAll(".soonable").forEach(sec=>{sec.classList.toggle("is-soon",on);sec.querySelector(".soon").hidden=!on})}
const NU=()=>{const n=data.nutri||(data.nutri={});if(!Array.isArray(n.log))n.log=[];if(!Array.isArray(n.weights))n.weights=[];if(!Array.isArray(n.weeks))n.weeks=[];return n};
let nuProgressChange="adjust";
let nuDay=iso(today()),nuEditing=false,nuDraft=null,nuPending=null,nuBusy="",nuEditId=null,nuPhoto=null;
const r0=x=>Math.round(+x||0),r1=x=>Math.round((+x||0)*10)/10;
const numIn=v=>{const n=parseFloat(String(v||"").replace(",",".").replace(/[^0-9.]/g,""));return isFinite(n)?n:0};
// « 1h30 », « 90 », « 1:30 », « 45 min » → minutes
function parseDur(v){v=String(v||"").toLowerCase().replace(/\s/g,"");if(!v)return 0;let m=v.match(/^(\d+)(?:h|:)(\d{0,2})/);if(m)return +m[1]*60+(+m[2]||0);m=v.match(/^(\d+)/);return m?+m[1]:0}
const fmtDur=m=>!m?"":m>=60?`${Math.floor(m/60)}h${m%60?two(m%60):""}`:`${m} min`;
const MAC=[["p","Protéines","--m-p"],["c","Glucides","--m-c"],["f","Lipides","--m-f"]];
/* v39 : plus de clé Claude de Sid. Le profil est calculé dans l'app ; les aliments déjà connus viennent de la mémoire partagée (gratuite) ;
   le reste (aliment inconnu, photo, menu, recette, bilan) est confié à l'IA de la personne, branchée par le connecteur (aiHandoff). */
const T3=(fr,en)=>LANG==="en"?en:fr;
async function nuCall(kind,payload){payload=payload||{};
  if(!(await nuConsent()))throw new Error(L("Il faut ton accord pour utiliser Nutrition (données de santé)."));
  if(kind==="profil")return nuProfileLocal(payload.data||{});
  if(kind==="aliment"&&!payload.image&&String(payload.text||"").trim()){
    try{await ciqualFoods()}catch{}
    const local=await nuLocalWeighed(payload.text);if(local)return local;
    const known=nuTableMeal(payload.text);if(known)return known; // v85 : aliments courants chiffrés par la table, sans question ni attente
    throw aiNeed(kind,payload)}
  throw aiNeed(kind,payload)}
// v85 : « 50 g de flocons d'avoine », « 2 œufs et une banane » → résultat direct depuis la table de référence (sans IA)
function nuTableMeal(text){
  const t=String(text),hint=t.includes("·")?nutritionMenu.inferState(t.slice(t.indexOf("·"))):"unspecified",mode=hint!=="unspecified"?hint:NU().foodWeighingMode==="raw"?"raw":"cooked";
  const r=nutritionTable.parseFoodText(t.replace(/\s*·.*$/,""),{prefer:mode});if(r.unknown.length||!r.items.length)return null;
  const notes=nutritionTable.mealText(r.items,LANG==="en"?"en":"fr").split("\n").slice(1,-1).join(" ");
  return {_src:"table",dish:r.items.map(x=>x.name).join(", "),note:notes||L("Table de référence (Ciqual, USDA)"),items:r.items.map(x=>({name:x.name,quantity:x.qty,grams:x.g,weight_state:x.weight_state,source:"table",
    ...(x.unit_g?{unit_g:x.unit_g}:{}),kcal:x.kcal,protein_g:x.p,carbs_g:x.c,fat_g:x.f}))}}
function aiNeed(kind,p){aiHandoff(aiPrompt(kind,p),"nutri",p&&p.image?{img:"data:image/jpeg;base64,"+p.image}:null);const e=new Error(L("Claude s'en charge : suis les étapes à l'écran, le résultat arrivera ici."));e.ai=true;return e}
// profil : métabolisme (Mifflin-St Jeor), dépense avec le sport, objectif selon le rythme, macros (mêmes règles prudentes qu'avant)
const SPORT_MET=/** @type {[RegExp,number][]} */([[/muscu|fitness|gym|halt|crossfit|weight|kracht/,5.5],[/course|running|jogg|run|lopen|hardlo/,9.8],[/v[eé]lo|cycl|bike|fiets|spinning/,7.5],[/nata|swim|zwem|piscine/,7],
  [/foot|basket|tennis|padel|hand|volley|rugby|hockey/,7],[/marche|walk|wandel|randon/,3.8],[/boxe|box|mma|judo|karat|combat|lutte/,9],[/yoga|pilates|stretch/,3],[/danse|dance|dans/,5.5]]);
function nuProfileLocal(d){const w=+d.weight_kg||70,h=+d.height_cm||170,a=+d.age||30,male=d.sex==="male",goal=d.goal||"maintain";
  const bmr=Math.round(10*w+6.25*h-5*a+(male?5:-161));
  const sports=(d.sports||[]).map(x=>{const n=fold(x.sport||""),met=(SPORT_MET.find(([re])=>re.test(n))||[0,6])[1];return{sport:x.sport,kcal:Math.round(met*w*(+x.minutes_per_session||60)/60),freq:+x.times_per_week||0}});
  const tdee=Math.round(bmr*1.2+sports.reduce((s,x)=>s+x.kcal*x.freq,0)/7);
  const pace=d.pace||"realistic",PCT={lose:{drastic:.01,realistic:.006,relaxed:.0035},gain:{drastic:.005,realistic:.003,relaxed:.002}};
  const pct=goal==="maintain"?0:(PCT[goal]||PCT.lose)[pace]||PCT[goal].realistic,wk=Math.round(pct*w*100)/100,delta=Math.round(wk*7700/7);
  let target=goal==="lose"?tdee-delta:goal==="gain"?tdee+delta:tdee;if(goal==="lose")target=Math.max(target,bmr,male?1500:1200);target=Math.round(target);
  const p=Math.round(w*(goal==="lose"?2:goal==="gain"?1.8:1.6)),f=Math.round(Math.max(w*.8,target*.25/9)),c=Math.max(0,Math.round((target-p*4-f*9)/4));
  const warn=[];if(a<18)warn.push(T3("Moins de 18 ans : demande conseil à un médecin avant de changer ton alimentation.","Under 18: ask a doctor before changing your diet."));
  if(/enceinte|grossesse|allait|pregnan|breastfeed|zwanger|borstvoed|diab|trouble|anorex|boulim|eating disorder|eetstoornis/i.test(d.notes||""))warn.push(T3("Avec ce que tu indiques dans tes notes, demande l'avis d'un médecin ou d'un diététicien avant de suivre ces chiffres.","Given what you wrote in your notes, check with a doctor or dietitian before following these numbers."));
  const tw=+d.target_weight_kg||0;let wg={realistic:true,weekly_change_kg:0,suggested_weeks:0,advice:""};
  if(tw){const diff=tw-w,dir=goal==="lose"?-1:goal==="gain"?1:0,weeks=wk?Math.ceil(Math.abs(diff)/wk):0,tf=+d.timeframe_weeks||0;
    if(dir&&Math.sign(diff)!==dir&&diff)wg={realistic:false,weekly_change_kg:dir*wk,suggested_weeks:0,advice:T3("Ce poids visé va dans le sens contraire de ton objectif : vérifie l'un des deux.","This target weight goes against your goal: check one of them.")};
    else{const max=goal==="gain"?.005:.01,ok=!tf||Math.abs(diff)/tf<=max*w+1e-9;
      wg={realistic:ok,weekly_change_kg:dir*wk,suggested_weeks:weeks,advice:ok?T3(`À ce rythme (environ ${wk} kg par semaine), compte à peu près ${weeks} semaines. Tu peux y arriver !`,`At this pace (about ${wk} kg a week), count roughly ${weeks} weeks. You can do it!`)
        :T3(`En ${tf} semaines, il faudrait changer de plus de ${Math.round(max*w*10)/10} kg par semaine : c'est trop rapide pour rester en bonne santé. Compte plutôt ${weeks} semaines.`,`In ${tf} weeks you would need to change more than ${Math.round(max*w*10)/10} kg a week: too fast to stay healthy. Plan for about ${weeks} weeks instead.`)}}}
  const gl=T3({lose:"perdre du poids",gain:"prendre du poids",maintain:"garder ton poids"}[goal],{lose:"lose weight",gain:"gain weight",maintain:"keep your weight"}[goal]);
  const explanation=T3(`Ton corps brûle environ ${bmr} kcal par jour au repos (formule de Mifflin-St Jeor). Avec ta vie de tous les jours et ton sport, tu dépenses environ ${tdee} kcal par jour. Pour ${gl}, vise ${target} kcal par jour${goal==="maintain"?"":` (environ ${wk} kg par semaine)`}. Protéines ${p} g, glucides ${c} g, lipides ${f} g : de quoi garder tes muscles et ton énergie.`,
    `Your body burns about ${bmr} kcal a day at rest (Mifflin-St Jeor formula). With daily life and your sport, you spend about ${tdee} kcal a day. To ${gl}, aim for ${target} kcal a day${goal==="maintain"?"":` (about ${wk} kg a week)`}. Protein ${p} g, carbs ${c} g, fat ${f} g: enough to keep your muscles and energy.`);
  return {bmr_kcal:bmr,tdee_kcal:tdee,target_kcal:target,protein_g:p,carbs_g:c,fat_g:f,explanation,warnings:warn,weight_goal:wg,sports_kcal:sports.map(x=>({sport:x.sport,kcal_per_session:x.kcal}))}}
// ce qu'on demande à l'IA de la personne (elle lit et écrit après ma confirmation grâce au connecteur)
function aiPrompt(kind,p){const d=(p&&p.data)||{};
  if(kind==="aliment")return aiPrompt0(kind,p)+nuDayNote();
  return aiPrompt0(kind,p)}
// v44.4 : repas d'un jour passé → la date est dite à Claude (sinon il note le repas aujourd'hui)
function nuDayNote(){if(nuDay>=iso(today()))return "";const d=parse(nuDay),txt=`${DOWL[d.getDay()]} ${d.getDate()} ${MOL[d.getMonth()].toLowerCase()}`;
  return T3(` C'était le ${txt} : note-le à la date ${nuDay} (pas aujourd'hui).`,` It was on ${nuDay}: log it on that date (not today).`)}
function aiPrompt0(kind,p){const d=(p&&p.data)||{};
  if(kind==="aliment"&&p.image)return T3(`Je t'envoie la photo de mon assiette (je la joins). Estime ce que j'ai mangé et note-le dans ${SN} avec noter_repas.`,`I'm sending you a photo of my plate (attached). Estimate what I ate and log it in ${SN} with noter_repas.`);
  if(kind==="aliment")return T3(`Avec ${SN}, note ce que j'ai mangé (noter_repas) : ${p.text}`,`With ${SN}, log what I ate (noter_repas): ${p.text}`);
  // v91 : la demande de menu est gardée dans les données (NU().menuRequest) ; le connecteur la montre avec nutrition_journee et
  // enregistrer_menu vérifie repas, budgets et pesée avant d'écrire (request_id)
  if(kind==="menu"&&p.menuRequest)return T3(`Avec ${SN} : lis ma journée nutrition (nutrition_journee), une demande de menu y attend (request_id ${p.menuRequest.id}). `,`With ${SN}: read my nutrition day (nutrition_journee), a menu request is waiting there (request_id ${p.menuRequest.id}). `)
    +nutritionMenu.prompt(p.menuRequest,LANG==="en")+T3(" Montre-moi le menu, puis enregistre-le avec enregistrer_menu après mon accord."," Show me the menu, then save it with enregistrer_menu once I agree.");
  if(kind==="recette"){const f=(d.foods||[]).map(x=>`${x.food}${x.grams?` ${x.grams} g`:""}`).join(", ");
    return T3(`Avec ${SN} : donne-moi la recette de « ${d.name} » (${f}), avec exactement ces aliments et ces quantités, puis ajoute les étapes à ce repas dans mon menu (enregistrer_menu).`,`With ${SN}: give me the recipe for "${d.name}" (${f}) with exactly these foods and amounts, then add the steps to this meal in my menu (enregistrer_menu).`)}
  if(kind==="bilan")return p.scope==="week"?T3(`Avec ${SN} : fais le bilan nutrition de ma semaine (nutrition_semaine : calories, macros, poids) : ce qui va bien, ce qui peut s'améliorer, et 2 ou 3 conseils concrets. Puis enregistre ce commentaire avec enregistrer_commentaire pour que je le voie dans l'app.`,`With ${SN}: review my nutrition week (nutrition_semaine: calories, macros, weight): what went well, what could improve, and 2 or 3 concrete tips. Then save this review with enregistrer_commentaire so I can see it in the app.`)
    :T3(`Avec ${SN} : commente ma journée nutrition d'aujourd'hui (nutrition_journee) et donne-moi 1 ou 2 conseils pour la suite. Puis enregistre ce commentaire avec enregistrer_commentaire pour que je le voie dans l'app.`,`With ${SN}: comment on my nutrition today (nutrition_journee) and give me 1 or 2 tips for the rest of the day. Then save this comment with enregistrer_commentaire so I can see it in the app.`);
  return T3(`Avec ${SN} : aide-moi pour ma nutrition.`,`With ${SN}: help me with my nutrition.`)}
const nuErrMsg=ex=>ex.message==="invalid_menu"?L("Vérifie les repas, leurs calories et le mode de pesée."):ex instanceof TypeError?L("Pas de connexion internet"):ex.status===404?L("La fonction « nutrition » n'est pas encore installée sur Supabase."):ex.message;
// animation pendant que Claude travaille
function nuLoading(el,msgs){const EM=[""];let i=0;
  el.innerHTML=`<div class="loadcard" role="status"><div class="load-em">${EM[0]}</div><div class="load-msg">${L(msgs[0])}</div><div class="load-bar"><i></i></div><div class="shim"></div><div class="shim" style="width:70%"></div></div>`;
  const t=setInterval(()=>{i++;const e=el.querySelector(".load-em"),m=el.querySelector(".load-msg");if(!e){clearInterval(t);return}e.textContent=EM[i%EM.length];m.textContent=L(msgs[i%msgs.length])},1300);
  return()=>clearInterval(t)}
// --- profil ---
function nuFillForm(){
  const p=NU().profile||{};nuDraft={sex:p.sex||"",goal:p.goal||"",pace:p.pace||"real",sports:(p.sports||[]).map(x=>({name:x.name,freq:x.freq||"",dur:fmtDur(x.min)}))};
  $("nuAge").value=p.age||"";$("nuHeight").value=p.height||"";$("nuWeight").value=p.weight?String(p.weight).replace(".",LANG==="en"?".":","):"";$("nuNotes").value=p.notes||"";
  $("nuTarget").value=p.target?String(p.target).replace(".",LANG==="en"?".":","):"";$("nuDur").value=p.dur||"";$("nuDurU").value=p.durU||"m";
  if(!nuDraft.sports.length)nuDraft.sports.push({name:"",freq:"",dur:""});
  $("nuErr").hidden=true;nuDraftRender();
}
function nuDraftRender(){
  document.querySelectorAll("#nuSex button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.sex===nuDraft.sex));
  document.querySelectorAll("#nuGoal button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.goal===nuDraft.goal));
  document.querySelectorAll("#nuPace button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.pace===nuDraft.pace));
  $("nuPaceWrap").hidden=!nuDraft.goal||nuDraft.goal==="maintain";
  if(shIsl("nuSports")){try{window.SCIslands.nuSports($("nuSports"),{i18n:agI18n(),sports:nuDraft.sports.map(x=>({name:String(x.name||""),freq:String(x.freq||""),dur:String(x.dur||"")}))});
      $("nuSports").querySelectorAll("input").forEach(i=>{if(i!==document.activeElement&&i.value!==i.defaultValue)i.value=i.defaultValue});return}catch(e){reportErr("island nuSports: "+(e&&e.message))}} // champs hors saisie = valeur enregistrée (ex. après « × »)
  $("nuSports").innerHTML=nuDraft.sports.map((x,i)=>`<div class="nu-sport">
    <input class="nu-name" data-sp="${i}" data-f="name" value="${esc(x.name)}" placeholder="${L("Ex. Musculation")}" aria-label="${L("Sport")}" autocomplete="off">
    <button type="button" class="x" data-sprm="${i}" aria-label="${L("Retirer ce sport")}">${IC("close")}</button>
    <label class="nu-f"><span>${L("Fois par semaine")}</span><span class="nu-in"><input data-sp="${i}" data-f="freq" type="text" inputmode="numeric" maxlength="2" value="${esc(x.freq)}" autocomplete="off"><i>${L("/sem")}</i></span></label>
    <label class="nu-f"><span>${L("Durée d'une séance")}</span><span class="nu-in"><input data-sp="${i}" data-f="dur" type="text" maxlength="6" value="${esc(x.dur)}" placeholder="1h30" autocomplete="off"></span></label></div>`).join("");
}
$("nuSports").addEventListener("input",e=>{const i=e.target.dataset.sp;if(i!==undefined)nuDraft.sports[+i][e.target.dataset.f]=e.target.value});
$("nuSports").addEventListener("click",e=>{const b=e.target.closest("[data-sprm]");if(!b)return;nuDraft.sports.splice(+b.dataset.sprm,1);nuDraftRender()});
$("nuSportAdd").addEventListener("click",()=>{nuDraft.sports.push({name:"",freq:"",dur:""});nuDraftRender();const ins=$("nuSports").querySelectorAll('[data-f="name"]');ins[ins.length-1].focus()});
$("nuSex").addEventListener("click",e=>{const b=e.target.closest("[data-sex]");if(b){nuDraft.sex=b.dataset.sex;nuDraftRender()}});
$("nuGoal").addEventListener("click",e=>{const b=e.target.closest("[data-goal]");if(b){nuDraft.goal=b.dataset.goal;nuDraftRender()}});
$("nuPace").addEventListener("click",e=>{const b=e.target.closest("[data-pace]");if(b){nuDraft.pace=b.dataset.pace;nuDraftRender()}});
$("nuCancel").addEventListener("click",()=>{nuEditing=false;renderNutri()});
$("nuEditProfile").addEventListener("click",()=>{nuEditing=true;nuFillForm();
  // v31 : le délai est pré-rempli avec celui que l'analyse vient de conseiller (en semaines, ou en mois au-delà de 12 semaines)
  const n=NU(),wg=n.plan&&n.plan.wg;if(wg&&wg.weeks>0&&n.profile&&n.profile.target){const w=Math.round(wg.weeks);
    if(w>12){$("nuDur").value=String(Math.round(w/4.345));$("nuDurU").value="m"}else{$("nuDur").value=String(w);$("nuDurU").value="w"}}
  renderNutri();window.scrollTo(0,0)});
$("nuForm").addEventListener("submit",async e=>{
  e.preventDefault();if(nuBusy||!nutriAllowed())return;
  const fail=m=>{$("nuErr").textContent=L(m);$("nuErr").hidden=false;$("nuErr").scrollIntoView({block:"center"})};
  const age=numIn($("nuAge").value),height=numIn($("nuHeight").value),weight=numIn($("nuWeight").value);
  if(!nuDraft.sex)return fail("Indique ton sexe.");
  if(!(age>=10&&age<=100))return fail("Indique ton âge.");
  if(!(height>=100&&height<=250))return fail("Indique ta taille en cm.");
  if(!(weight>=25&&weight<=300))return fail("Indique ton poids en kg.");
  if(!nuDraft.goal)return fail("Choisis ton objectif.");
  const keep=nuDraft.goal!=="maintain",target=keep?numIn($("nuTarget").value):0,dur=keep&&target?Math.round(numIn($("nuDur").value)):0,durU=$("nuDurU").value;
  if(target&&!(target>=30&&target<=300))return fail("Indique un poids visé en kg.");
  const weeks=dur?Math.round((durU==="m"?dur*4.35:dur)*10)/10:0;
  const sports=nuDraft.sports.map(x=>({name:String(x.name||"").trim(),freq:Math.round(numIn(x.freq)),min:parseDur(x.dur)})).filter(x=>x.name);
  const profile={sex:nuDraft.sex,age,height,weight,sports,goal:nuDraft.goal,pace:keep?nuDraft.pace:"",target,dur,durU,notes:$("nuNotes").value.trim().slice(0,800)};
  $("nuErr").hidden=true;nuBusy="profil";const btn=$("nuCalc");btn.disabled=true;btn.hidden=true;
  const box=document.createElement("div");btn.after(box);const stop=nuLoading(box,["Calcul de ton métabolisme…","Prise en compte de tes sports…","Calcul de tes macros…"]);
  try{
    const r=await nuCall("profil",{data:{sex:profile.sex==="h"?"male":"female",age,height_cm:height,weight_kg:weight,
      sports:sports.map(x=>({sport:x.name,times_per_week:x.freq,minutes_per_session:x.min})),goal:profile.goal,pace:{fast:"drastic",real:"realistic",easy:"relaxed"}[profile.pace]||null,
      target_weight_kg:target||null,timeframe_weeks:weeks||null,notes:profile.notes}});
    const n=NU();n.profile=profile;n.plan={bmr:r0(r.bmr_kcal),tdee:r0(r.tdee_kcal),kcal:r0(r.target_kcal),p:r0(r.protein_g),c:r0(r.carbs_g),f:r0(r.fat_g),
      text:String(r.explanation||""),warn:(r.warnings||[]).map(String),at:new Date().toISOString()};
    n.plan.kps={};(r.sports_kcal||[]).forEach(x=>{if(x&&x.sport)n.plan.kps[norm(x.sport)]=r0(x.kcal_per_session)});
    const wg=r.weight_goal||{};if(target)n.plan.wg={ok:wg.realistic!==false,wk:r1(wg.weekly_change_kg),weeks:r0(wg.suggested_weeks),advice:String(wg.advice||"")};
    // le poids du profil devient la première mesure du graphique
    if(!n.weights.some(w=>w.day===iso(today())))n.weights.push({id:uid(),day:iso(today()),kg:weight,upd:Date.now()});
    n.upd=Date.now();nuEditing=false;save();renderNutri();window.scrollTo(0,0);toast("Tes besoins sont calculés");
  }catch(ex){fail(nuErrMsg(ex))}
  stop();box.remove();nuBusy="";btn.disabled=false;btn.hidden=false;
});
// --- sport de la semaine : le nombre de séances peut changer d'une semaine à l'autre, l'objectif suit ---
// plan.kps = calories d'une séance par sport (donné par Claude) ; à défaut, estimation simple (6 MET × poids × durée)
const sportKps=()=>{const n=NU(),pl=n.plan||{},p=n.profile||{},m={};(p.sports||[]).forEach(s=>{const c=(pl.kps||{})[norm(s.name)];m[s.name]=c||Math.round(6*(p.weight||70)*((s.min||60)/60))});return m};
const wKey=d=>iso(mondayOf(parse(d)));
function weekSports(wk){const n=NU(),p=n.profile||{},o=(n.wsports||{})[wk]||{},k=sportKps();
  return (p.sports||[]).map(s=>({name:s.name,base:s.freq||0,count:o[s.name]!=null?o[s.name]:(s.freq||0),kps:k[s.name]||0}))}
function dayTarget(d){const pl=NU().plan||{},delta=Math.round(weekSports(wKey(d)).reduce((a,s)=>a+(s.count-s.base)*s.kps,0)/7);
  return{kcal:(pl.kcal||0)+delta,p:pl.p||0,c:Math.max(0,(pl.c||0)+Math.round(delta/4)),f:pl.f||0,delta}}
// v56 (#3) : plats, résultat d'analyse et sport de la semaine dessinés par React (app/src/Nutrition.tsx)
const nuIsl=k=>!!(window.SCIslands&&window.SCIslands[k]&&!window.__noIslands);
const NU_MAC=()=>MAC.map(([k,label,c])=>({k,label,c}));
const qtyVM=(key,x)=>({key,label:qtyTxt(x)||"",value:nuQtyEditValue(x),help:nuQtyHelp(x),editing:qtyEd===key});
function renderNuWeek(){
  const ws=weekSports(wKey(nuDay)),el=$("nuWeek");el.hidden=!ws.length;if(!ws.length)return;
  const m=parse(wKey(nuDay)),e=new Date(m),t=dayTarget(nuDay);e.setDate(e.getDate()+6);
  if(nuIsl("nuWeek")){try{window.SCIslands.nuWeek(el,{sports:ws.map(s=>({name:s.name,kps:s.kps,count:s.count,base:s.base})),range:`${m.getDate()} ${MO[m.getMonth()]} – ${e.getDate()} ${MO[e.getMonth()]}`,
    target:fmtFull(t.kcal),delta:t.delta||0,actIcon:IC("activity"),i18n:agI18n()});return}catch(x){reportErr("island nuWeek: "+(x&&x.message))}}
  el.innerHTML=`<div class="nu-week-h"><b>${IC("activity")} ${L("Ton sport cette semaine")}</b><span class="small muted">${m.getDate()} ${MO[m.getMonth()]} – ${e.getDate()} ${MO[e.getMonth()]}</span></div>`+
    ws.map(s=>`<div class="nu-wsp"><div class="grow"><b class="notr">${esc(s.name)}</b><span class="small muted">≈ ${fmtFull(s.kps)}\u00a0kcal ${L("par séance")}${s.count!==s.base?` · ${L("d'habitude")} ${s.base}`:""}</span></div><div class="stepper"><button type="button" data-ws="${esc(s.name)}" data-d="-1" aria-label="${L("Une séance de moins")}">${IC("minus")}</button><output>${s.count}</output><button type="button" data-ws="${esc(s.name)}" data-d="1" aria-label="${L("Une séance de plus")}">${IC("plus")}</button></div></div>`).join("")+
    `<div class="small">${L("Objectif par jour cette semaine")} : <b>${fmtFull(t.kcal)}\u00a0kcal</b>${t.delta?` <span class="muted">(${t.delta>0?"+":""}${t.delta} ${L("selon ton sport")})</span>`:""}</div>`;
}
$("nuWeek").addEventListener("click",e=>{const b=e.target.closest("[data-ws]");if(!b)return;const n=NU(),wk=wKey(nuDay);n.wsports=n.wsports||{};const o=n.wsports[wk]=n.wsports[wk]||{};
  const cur=weekSports(wk).find(s=>s.name===b.dataset.ws);if(!cur)return;o[cur.name]=Math.max(0,Math.min(21,cur.count+ +b.dataset.d));n.upd=Date.now();save();renderNutri()});
// --- journée ---
const dayLog=d=>NU().log.filter(x=>x.day===d).sort((a,b)=>(a.at||"").localeCompare(b.at||""));
const sumOf=list=>list.reduce((s,x)=>({kcal:s.kcal+(+x.kcal||0),p:s.p+(+x.p||0),c:s.c+(+x.c||0),f:s.f+(+x.f||0)}),{kcal:0,p:0,c:0,f:0});
function nuDayLabel(d){const t=iso(today()),dt=parse(d),y=new Date(today());y.setDate(y.getDate()-1);
  if(d===t)return L("Aujourd'hui");if(d===iso(y))return L("Hier");return `${DOW[dt.getDay()]} ${dt.getDate()} ${MO[dt.getMonth()]}`}
// barre et pastilles de macros d'un plat
function macroHtml(s){const tot=(s.p*4+s.c*4+s.f*9)||1;
  return `<div class="mbar" aria-hidden="true">${MAC.map(([k,,v])=>`<i style="--c:var(${v});width:${(k==="f"?9:4)*s[k]/tot*100}%"></i>`).join("")}</div>
    <div class="mchips">${MAC.map(([k,l,v])=>`<span class="mchip"><b>${fmtN(r1(s[k]))}\u00a0g</b><span><span class="mdot" style="--c:var(${v})"></span>${L(l)}</span></span>`).join("")}</div>`}
const thumbs=new Map();
const thumbKey=g=>session.user.id+":thumb:"+g;
async function loadThumb(g){if(thumbs.has(g))return;thumbs.set(g,null);const b=await idb.get(thumbKey(g));if(b){thumbs.set(g,b);
  if(nuIsl("nuLog")&&$("nuLog")._isl){nuLogDraw();return} // React dessine la vignette (on ne touche pas à son DOM)
  document.querySelectorAll(`[data-thumb="${g}"]`).forEach(el=>el.innerHTML=`<img src="${b}" alt="">`)}}
// barres des macros (ancien rendu, gardé en secours de la version React)
function nuMacrosHtml(s,tg){return MAC.map(([k,l,v])=>`<div class="nu-m"><div class="top"><b><span class="mdot" style="--c:var(${v})"></span>${L(l)}</b><span>${fmtFull(r0(s[k]))} / ${tg[k]}\u00a0g</span></div><div class="bar"><i style="--c:var(${v});width:${Math.min(100,tg[k]?s[k]/tg[k]*100:0)}%"></i></div></div>`).join("");}
function renderNutri(){try{renderAiCards()}catch(e){}
  if(data.ui.view==="nutri"){$("vhead").dataset.progressChange=nuProgressChange;renderVhead("nutri")}nuProgressChange="adjust";
  if(!$("nuMain"))return;
  applySoon();
  const n=NU(),has=!!(n.plan&&n.plan.kcal);
  $("nuProfile").hidden=has&&!nuEditing;$("nuMain").hidden=!has||nuEditing;$("nuCancel").hidden=!has;
  $("nuProfSub").textContent=L(has?"Modifie tes infos : tes besoins sont recalculés.":"Présente-toi en quelques infos : on calcule ton métabolisme, tes besoins du jour et tes macros.");
  if(!has||nuEditing){if(!nuDraft)nuFillForm();return}
  const pl=n.plan,list=dayLog(nuDay),s=sumOf(list),tg=dayTarget(nuDay);
  if(nuIsl("nuGoal")){try{window.SCIslands.nuGoal($("nuGoalCard"),{g:nuGoalVM(true),alert:IC("alert"),i18n:agI18n()})}catch(e){reportErr("island nuGoal: "+(e&&e.message));$("nuGoalCard").innerHTML=nuGoalHtml()}}
  else $("nuGoalCard").innerHTML=nuGoalHtml();$("nuGoalCard").hidden=!pl.wg||(pl.wg.ok&&pl.wgSeen);$("nuGoalCard").classList.toggle("ok",!!(pl.wg&&pl.wg.ok));
  $("nuDayTxt").textContent=nuDayLabel(nuDay);$("nuDate").value=nuDay;$("nuNext").disabled=nuDay>=iso(today());renderNuCal();
  // v44.4 : le jour du repas se choisit aussi dans « Ajouter ce que tu manges » (jours passés)
  $("nuForTxt").textContent=nuDayLabel(nuDay);$("nuForDate").value=nuDay;$("nuForDate").max=iso(today());$("nuForNext").disabled=nuDay>=iso(today());$("nuFor").classList.toggle("past",nuDay<iso(today()));
  const pct=Math.min(1,s.kcal/tg.kcal);$("nuRing").style.strokeDashoffset=326.73*(1-pct);
  $("nuRing").closest(".nu-ring").classList.toggle("over",s.kcal>tg.kcal*1.05);
  $("nuKcal").textContent=fmtFull(r0(s.kcal));
  if(shIsl("nuKcalOf")){try{window.SCIslands.nuKcalOf($("nuKcalOf"),{target:tg.kcal,over:s.kcal>tg.kcal?r0(s.kcal-tg.kcal):0,left:r0(tg.kcal-s.kcal),i18n:agI18n()})}catch(e){reportErr("island nuKcalOf: "+(e&&e.message))}}
  else $("nuKcalOf").innerHTML=`${L("sur")} ${fmtFull(tg.kcal)}\u00a0kcal<br>`+(s.kcal>tg.kcal?`<b style="color:var(--late)">+${fmtFull(r0(s.kcal-tg.kcal))}</b>`:`${L("reste")} ${fmtFull(r0(tg.kcal-s.kcal))}`);
  // v52 (ticket #3) : barres des macros dessinées par React (app/src/Small.tsx) ; ancien rendu en secours
  if(window.SCIslands&&window.SCIslands.nuMacros&&!window.__noIslands){try{window.SCIslands.nuMacros($("nuMacros"),{rows:MAC.map(([k,l,v])=>({k,label:l,c:v,val:s[k],target:tg[k]})),i18n:{L,MOL,MO,DOWL,lang:LANG}})}catch(e){reportErr("island nuMacros: "+(e&&e.message));$("nuMacros").innerHTML=nuMacrosHtml(s,tg)}}
  else $("nuMacros").innerHTML=nuMacrosHtml(s,tg);
  $("nuLogH").textContent=nuDay===iso(today())?L("Ma journée"):L("Ce jour-là");
  // plats du jour : une carte par plat, ses aliments dedans
  const groups=[];list.forEach(x=>{const g=x.grp||x.id;let G=groups.find(y=>y.g===g);if(!G){G={g,items:[],name:x.gname||x.name,em:x.gem||x.em||"🍽️",at:x.at};groups.push(G)}G.items.push(x)});
  $("nuLog")._isl=false;
  if(nuIsl("nuLog")){try{nuLogDraw(groups);groups.forEach(G=>loadThumb(G.g));renderNuResult();renderNuPlan();renderNuMenu();renderMenuForm();renderNuWeek();renderMenuLeft();nuShowTab();
    if(qtyEd){const i=$("qtyEdIn");if(i&&document.activeElement!==i){i.focus();i.select()}}return}catch(x){reportErr("island nuLog: "+(x&&x.message))}}
  $("nuLog").innerHTML=groups.length?groups.map(G=>{const t=sumOf(G.items),d=new Date(G.at);
    return `<details class="dish" open><summary class="dish-h"><span class="dish-clock">${two(d.getHours())}:${two(d.getMinutes())}</span><span class="dish-ic" data-thumb="${G.g}">${mono(G.name)}</span>
      <span class="dish-t"><b class="notr" data-user-label="" title="${esc(G.name)}">${esc(G.name)}</b>${G.items.length>1?` <span class="small muted">· ${G.items.length} ${L("aliments")}</span>`:""}</span>
      <span class="dish-kcal">${fmtFull(r0(t.kcal))}<small>\u00a0kcal</small></span><button type="button" class="pen nu-cp" data-nucopy="${G.g}" aria-label="${L("Copier ce repas sur d'autres jours")}" title="${L("Copier sur d'autres jours")}">${IC("copy")}</button>${G.items.length===1?`<button class="pen" data-nuedit="${G.items[0].id}" aria-label="${L("Modifier")}">${PEN}</button>`:""}<button type="button" class="x" data-nudelg="${G.g}" aria-label="${L("Supprimer ce plat")}">${IC("close")}</button></summary>
      ${macroHtml(t)}${G.items.length===1?`<div class="dish-note">${qtyCell("log:"+G.items[0].id,G.items[0])}${G.items[0].source?` <span class="small muted notr">${esc(G.items[0].source)}</span>`:""}</div>`:`<div class="dish-items">${G.items.map(x=>`<div class="dish-it"><span class="em">·</span><div class="grow"><b class="notr">${esc(x.name)}</b>${qtyCell("log:"+x.id,x)}${x.source?` <span class="small muted notr">${esc(x.source)}</span>`:""}</div><span class="k">${fmtFull(r0(x.kcal))}\u00a0kcal</span><button class="pen" data-nuedit="${x.id}" aria-label="${L("Modifier")}">${PEN}</button><button class="x" data-nudel="${x.id}" aria-label="${L("Supprimer")}">${IC("close")}</button></div>`).join("")}</div>`}</details>`}).join("")
    :`<div class="card"><div class="empty">${L(nuDay===iso(today())?"Rien pour l'instant. Ajoute ton premier repas.":"Rien d'enregistré ce jour-là. Tu peux encore le compléter.")}</div></div>`;
  groups.forEach(G=>loadThumb(G.g));
  renderNuResult();renderNuPlan();renderNuMenu();renderMenuForm();renderNuWeek();renderMenuLeft();nuShowTab();
  if(qtyEd){const i=$("qtyEdIn");if(i&&document.activeElement!==i){i.focus();i.select()}}
}
// trois onglets : la journée, les menus, le profil (on se souvient du dernier ouvert)
function nuShowTab(){const t=data.ui.nuTab||"day";
  document.querySelectorAll("#nuTabs [data-nutab]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.nutab===t));
  document.querySelectorAll("#nuMain [data-nupane]").forEach(p=>p.hidden=p.dataset.nupane!==t)}
function nuGoTab(t){data.ui.nuTab=t;saveUI();nuShowTab();const tb=$("nuTabs");if(tb.getBoundingClientRect().top<0)tb.scrollIntoView({block:"start"})}
$("nuTabs").addEventListener("click",e=>{const b=e.target.closest("[data-nutab]");if(b)nuGoTab(b.dataset.nutab)});
$("nuMain").addEventListener("click",e=>{const b=e.target.closest("[data-nugo]");if(b)nuGoTab(b.dataset.nugo)});
// --- quantité modifiable directement (journée et analyse) : calories et macros suivent ---
let qtyEd=null;
function qtyCell(key,x){
  if(qtyEd===key)return `<span class="qty-in"><input id="qtyEdIn" value="${esc(nuQtyEditValue(x))}" placeholder="${L("Ex. 150 g")}" aria-label="${L("Quantité")}" autocomplete="off" enterkeyhint="done"><button type="button" class="mini" data-qok="${key}">OK</button></span>`;
  return `<button type="button" class="qty-ed notr" data-qed="${key}">${esc(qtyTxt(x)||L("Ajouter une quantité"))} ${PEN}</button>${nuQtyHelp(x)?`<small class="muted">${esc(nuQtyHelp(x))}</small>`:""}`}
// « 2 c. à soupe » d'huile → grammes ; « 150 g » → 150 ; sinon le premier nombre
function toGrams(name,t){t=String(t||"").toLowerCase().replace(",",".");
  const sp=t.match(/(\d+(?:\.\d+)?)\s*(?:c\.?|cuill[eè]res?)\s*(?:à|a)?\s*(soupe|s\b|caf[ée]|c\b)/),S=SPOONS.find(([re])=>re.test(name||""));
  if(sp&&S)return +sp[1]*(/^s/.test(sp[2])?S[1]:S[2]);const g=t.match(/(\d+(?:\.\d+)?)\s*g\b/);return g?+g[1]:0}
// Piece masses are edible estimates, overridden by food-memory or saved metadata.
// Never rewrite historical totals merely to select a display unit.
function nuUnitRef(x){
  if(x.basis==="100ml")return null;
  if(+x.unit_g>0)return {g:+x.unit_g,label:x.unit_label||T3("pièce estimée","estimated piece")};
  const n=nz(x.name).replace(/œ/g,"oe");
  const refs=/** @type {[RegExp,number,string,string][]} */([[/^(?:oeuf|oeufs|egg|eggs)\b/,50,"œuf moyen sans coquille","medium egg without shell"],
    [/^(?:banane|bananes|banana|bananas)\b/,120,"banane moyenne sans peau","medium peeled banana"],
    [/^(?:pommes?(?! de terre)|apples?)\b/,150,"pomme moyenne, partie comestible","medium apple, edible part"]]);const ref=refs.find(r=>r[0].test(n));
  return ref?{g:ref[1],label:T3(ref[2],ref[3])}:null
}
function nuQtyGrams(x,q){
  if(x.basis==="100ml")return 0;
  const t=String(q||"").trim(),g=t.match(/^(\d+(?:[.,]\d+)?)\s*(kg|g|grammes?|grams?)\b/i);
  if(g)return +g[1].replace(",",".")*(g[2].toLowerCase()==="kg"?1000:1);
  const spoon=toGrams(x.name,t);if(spoon)return spoon;
  const ref=nuUnitRef(x);return ref&&qtyNum(t)>0?qtyNum(t)*ref.g:0
}
function nuQtyRatio(x,q){const a=nuQtyGrams(x,x.qty),b=nuQtyGrams(x,q);
  if(a>0&&b>0)return b/a;
  // Unknown units may scale counts only if the unit itself is unchanged.
  const unit=t=>String(t||"").replace(/[0-9.,/½¼¾\s]/g,"").toLowerCase();
  return unit(x.qty)===unit(q)&&qtyNum(x.qty)>0?qtyNum(q)/qtyNum(x.qty):0
}
function nuQtyMeta(x){const ref=nuUnitRef(x),g=nuQtyGrams(x,x.qty);return {...nutritionMenu.weightMeta(x),...(g>0?{g:r1(g)}:{}),...(ref?{unit_g:ref.g,unit_label:ref.label}:{})}}
function nuQtyHelp(x){const ref=nuUnitRef(x);if(!ref)return "";
  let label=String(ref.label||"").replace(/(?:,\s*)?(?:estimé(?:e)?|estimated|estimation)(?=[\s,;·]|$)/gi,"").replace(/[,;·\s]+$/g,"").trim();
  if(/^(?:moyen(?:ne)?|medium|grand(?:e)?|large|petit(?:e)?|small)$/.test(label.toLowerCase())){
    const size=/moyen|medium/i.test(label)?T3("moyen","medium"):/grand|large/i.test(label)?T3("grand","large"):T3("petit","small");
    const egg=/^(?:oeufs?|eggs?)\b/.test(nz(x.name).replace(/œ/g,"oe"));
    label=egg?T3(`Œuf ${size}`,`${size.charAt(0).toUpperCase()+size.slice(1)} egg`):`${x.name} · ${size}`
  }
  if(!label)label=String(x.name||T3("Pièce","Piece"));label=label.charAt(0).toUpperCase()+label.slice(1);
  return T3(`${label} ≈ ${fmtN(ref.g)} g (estimation). Tu peux aussi saisir des grammes (ex. 100 g).`,`${label} ≈ ${fmtN(ref.g)} g (estimate). You can also enter grams (e.g. 100 g).`)}

function scaleQty(x,q){
  if(x.per100){
    const match=String(q||"").trim().match(/^(\d+(?:[.,]\d+)?)\s*(g|kg|ml|cl|l)$/i);
    const unit=match?.[2].toLowerCase(),amount=match?Number(match[1].replace(",",".")):0;
    const factor=x.basis==="100ml"?({ml:1,cl:10,l:1000})[unit]:({g:1,kg:1000})[unit];
    if(!(Number.isFinite(amount)&&amount>0&&factor&&amount*factor<=100000)){if(q)toast(x.basis==="100ml"?"Indique la quantité en millilitres.":"Indique la quantité en grammes.");return false}
    const ratio=amount*factor/100,ref=x.per100;
    x.qty=q;Object.assign(x,nuQtyMeta(x),{kcal:r0(ref.kcal*ratio),p:r1(ref.p*ratio),c:r1(ref.c*ratio),f:r1(ref.f*ratio)});
    return true;
  }
  const k=nuQtyRatio(x,q);if(!(k>0)){if(q)toast(T3("Unité inconnue : garde la même unité ou précise les grammes.","Unknown unit: keep the same unit or specify grams."));return false}
  x.qty=q;Object.assign(x,nuQtyMeta(x));
  x.kcal=r0(x.kcal*k);x.p=r1(x.p*k);x.c=r1(x.c*k);x.f=r1(x.f*k);return true}
function qtyCommit(key){const inp=$("qtyEdIn");if(!inp){qtyEd=null;return}const q=inp.value.trim(),[kind,id]=key.split(":");qtyEd=null;
  if(kind==="log"){const x=NU().log.find(e=>e.id===id);if(x&&q!==x.qty&&scaleQty(x,q)){x.upd=Date.now();save();toast("Quantité mise à jour")}renderNutri()}
  else if(nuPending){const x=nuPending.items[+id];if(x&&q!==x.qty)scaleQty(x,q);renderNuResult()}}
["nuLog","nuResult"].forEach(id=>{$(id).addEventListener("click",e=>{const b=e.target.closest("[data-qed],[data-qok]");if(!b)return;e.preventDefault();e.stopPropagation();
    if(b.dataset.qok){qtyCommit(b.dataset.qok);return}if(qtyEd)qtyCommit(qtyEd);qtyEd=b.dataset.qed;if(id==="nuLog")renderNutri();else{renderNuResult();const i=$("qtyEdIn");if(i){i.focus();i.select()}}},true);
  $(id).addEventListener("keydown",e=>{if(e.target.id==="qtyEdIn"&&e.key==="Enter"){e.preventDefault();qtyCommit(qtyEd)}else if(e.target.id==="qtyEdIn"&&e.key==="Escape"){qtyEd=null;id==="nuLog"?renderNutri():renderNuResult()}})});
// objectif de poids : chemin conseillé, et alerte si le délai choisi n'est pas réaliste
// objectif de poids pour React (mêmes textes que nuGoalHtml)
function nuGoalVM(button){const n=NU(),pl=n.plan,p=n.profile||{},w=pl&&pl.wg;if(!w||!p.target)return null;
  const unit=p.durU==="m"?(LANG==="en"?(p.dur>1?"months":"month"):"mois"):L(p.dur>1?"semaines":"semaine");
  const pace=w.wk?`${w.wk>0?"+":""}${String(w.wk).replace(".",LANG==="en"?".":",")} kg ${L("par semaine")}`:"";
  const PACE={fast:"Drastique",real:"Réaliste",easy:"À mon aise"}[p.pace];
  return{ok:!!w.ok,head:`${fmtN(p.weight)} → ${fmtN(p.target)} kg${p.dur?` ${L("en")} ${p.dur} ${unit}`:""}`,pace:PACE?`${L("Rythme")} : ${L(PACE)}`:"",real:p.dur?L(w.ok?"Ton délai est réaliste.":"Ce délai n'est pas réaliste, ni bon pour ta santé."):"",
    advice:w.advice||"",path:pace||w.weeks?` ${pace}${pace&&w.weeks?" · ":""}${w.weeks?`${L("environ")} ${w.weeks} ${L("semaines")}`:""}`:"",button}}
function nuGoalHtml(){
  const n=NU(),pl=n.plan,p=n.profile||{},w=pl&&pl.wg;if(!w||!p.target)return"";
  const unit=p.durU==="m"?(LANG==="en"?(p.dur>1?"months":"month"):"mois"):L(p.dur>1?"semaines":"semaine");
  const pace=w.wk?`${w.wk>0?"+":""}${String(w.wk).replace(".",LANG==="en"?".":",")} kg ${L("par semaine")}`:"";
  const PACE={fast:"Drastique",real:"Réaliste",easy:"À mon aise"}[p.pace];
  return `<b>${w.ok?GI("tick")+" ":IC("alert")+" "}${fmtN(p.weight)} → ${fmtN(p.target)} kg${p.dur?` ${L("en")} ${p.dur} ${unit}`:""}</b>
    ${PACE?`<span class="small">${L("Rythme")} : ${L(PACE)}</span>`:""}
    ${p.dur?`<span class="small">${L(w.ok?"Ton délai est réaliste.":"Ce délai n'est pas réaliste, ni bon pour ta santé.")}</span>`:""}
    ${w.advice?`<span class="small muted notr">${esc(w.advice)}</span>`:""}
    ${pace||w.weeks?`<span class="small"><b>${L("Chemin conseillé")} :</b> ${pace}${pace&&w.weeks?" · ":""}${w.weeks?`${L("environ")} ${w.weeks} ${L("semaines")}`:""}</span>`:""}
    ${w.ok?`<button type="button" class="mini" data-nugoalok="1" style="justify-self:start;margin-top:4px">${L("OK, compris")}</button>`:`<button type="button" class="mini" data-nugoaledit="1" style="justify-self:start;margin-top:4px">${L("Changer mon objectif")}</button>`}`;
}
$("nuGoalCard").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.nugoalok){NU().plan.wgSeen=true;save();renderNutri()}
  else if(b.dataset.nugoaledit){nuEditing=true;nuFillForm();renderNutri();window.scrollTo(0,0);setTimeout(()=>$("nuTarget").focus(),100)}});
const boxes=(items)=>`<div class="nu-plan ${items.length===4?"four":""}">${items.map(([v,l,c])=>`<div><b>${typeof v==="number"?fmtN(v):String(v).replace(/^(-?\d+(?:\.\d+)?)(.*)$/,(a,n,u)=>fmtN(+n)+u)}</b><span>${c?`<span class="mdot" style="--c:var(${c})"></span>`:""}${L(l)}</span></div>`).join("")}</div>`;
function renderNuPlan(){
  const pl=NU().plan;if(!pl)return;
  if(nuIsl("nuPlan")){try{window.SCIslands.nuPlan($("nuPlan"),{alert:IC("alert"),i18n:agI18n(),pl:{bmr:pl.bmr,tdee:pl.tdee,kcal:pl.kcal,p:pl.p,c:pl.c,f:pl.f,text:pl.text||"",warn:pl.warn||[],goal:pl.wg?nuGoalVM(false):null}});return}
    catch(e){reportErr("island nuPlan: "+(e&&e.message))}}
  $("nuPlan").innerHTML=boxes([[pl.bmr,"Métabolisme de base"],[pl.tdee,"Dépense du jour"],[pl.kcal,"Objectif (kcal)"]])+
    boxes([[fmtN(pl.p)+"\u00a0g","Protéines","--m-p"],[fmtN(pl.c)+"\u00a0g","Glucides","--m-c"],[fmtN(pl.f)+"\u00a0g","Lipides","--m-f"]])+
    `${pl.wg?`<div class="card nu-goalcard ${pl.wg.ok?"ok":""}" style="background:var(--bg)">${nuGoalHtml().replace(/<button[^>]*>.*?<\/button>/,"")}</div>`:""}
    <p class="small notr" style="margin:0 4px">${esc(pl.text)}</p>${pl.warn.map(w=>`<div class="nu-warn notr">${esc(w)}</div>`).join("")}`;
}
function nuSetDay(d){nuDay=d>iso(today())?iso(today()):d;nuPending=null;renderNutri()}
$("nuFor").addEventListener("click",e=>{const b=e.target.closest("[data-nufor]");if(!b)return;const d=parse(nuDay);d.setDate(d.getDate()+ +b.dataset.nufor);nuSetDay(iso(d))});
$("nuForDate").addEventListener("change",e=>{if(e.target.value)nuSetDay(e.target.value)});
$("nuPrev").addEventListener("click",()=>{const d=parse(nuDay);d.setDate(d.getDate()-1);nuSetDay(iso(d))});
$("nuNext").addEventListener("click",()=>{const d=parse(nuDay);d.setDate(d.getDate()+1);nuSetDay(iso(d))});
$("nuDate").addEventListener("change",e=>{if(e.target.value)nuSetDay(e.target.value)});
// heure de l'entrée : maintenant si c'est aujourd'hui, sinon midi (modifiable)
const nuAt=(time)=>{const d=parse(nuDay),now=new Date();
  if(time){const[h,m]=time.split(":").map(Number);d.setHours(h,m)}else if(nuDay===iso(today()))d.setHours(now.getHours(),now.getMinutes());else d.setHours(12,0);
  return d.toISOString()};
// champ qui s'agrandit en écrivant
const grow=t=>{t.style.height="auto";t.style.height=Math.max(56,t.scrollHeight+2)+"px"};
$("nuAsk").addEventListener("input",e=>grow(e.target));
$("nuAsk").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("nuAskForm").requestSubmit()}});
// photo du plat : réduite pour l'envoi, et une vignette gardée sur l'appareil
function shrink(file,max,q){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();
  // v74.5 : une erreur du canevas (image trop grande, mémoire) rejette la promesse au lieu de la laisser en attente
  im.onload=()=>{try{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
    const g=c.getContext("2d");if(!g)throw new Error("canvas");g.imageSmoothingQuality="high";g.drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",q))}catch(e){rej(e)}finally{URL.revokeObjectURL(u)}};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("image"))};im.src=u})}
// v43 (demande de Sid), repris en v91 : photo du plat → « Envoyer à Claude ». Au toucher, la photo est déposée dans le dossier privé de
// la personne (Storage, documents/<uid>/envoi-<horodatage>.jpg) ; son Claude la lit par le connecteur (outil photo_repas / nutrition_journee),
// estime le repas et le note ; la photo est effacée dès qu'elle a été lue (au plus tard après 24 h). Sans connecteur branché : fenêtre Claude
// avec la photo à partager (rien n'est déposé).
const nuDirect=()=>!!(session&&!isTrial()&&data.prefs.aiOk&&navigator.onLine);
// v74.5 (relecture de Codex) : dépôt lié à une photo précise, rejouable : un échec (réseau coupé) est oublié, la tentative suivante renvoie
function nuPhotoUp(ph=nuPhoto){if(!ph||!nuDirect())return Promise.reject(new Error("photo indisponible"));if(ph.done)return Promise.resolve(ph.done);if(ph.up)return ph.up;
  const path=ph.path||(ph.path=`documents/${session.user.id}/repas-${Date.now()}.jpg`);
  ph.up=(async()=>{try{const b=await (await fetch(ph.big)).blob();await stor("POST",path,b,"image/jpeg");ph.done=path;
    if(ph.cancelled){stor("DELETE",path).catch(()=>{});throw new Error("photo retirée")}return path}catch(e){ph.up=null;throw e}})();ph.up.catch(()=>{});return ph.up}
// photo retirée : marquée, puis effacée du dossier une fois son dépôt terminé (même s'il est encore en cours)
const nuPhotoDrop=ph=>{if(!ph)return;ph.cancelled=true;if(ph.sent)return;const del=p=>p&&stor("DELETE",p).catch(()=>{});if(ph.done)del(ph.done);else if(ph.up)ph.up.then(del,()=>{})}
let nuPhotoSeq=0,nuSending=null;
function nuAskLbl(){$("nuAskBtn").textContent=L(nuPhoto?"Envoyer à Claude":"Analyser")}
// v74.5 : chaque choix de photo a son numéro : une photo lente à préparer ne remplace plus une plus récente, ni ne revient après la croix
// v74.5 : deux boutons, « Photo » (appareil photo, capture) et « Galerie » (sans capture : iOS ouvre alors la photothèque)
const nuPhotoPick=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const seq=++nuPhotoSeq;
  try{const [big,small]=await Promise.all([shrink(f,1280,.8),shrink(f,240,.7)]);if(seq!==nuPhotoSeq)return;
    const ph={big,small};if(nuPhoto&&nuPhoto!==nuSending)nuPhotoDrop(nuPhoto);nuPhoto=ph;nuPhotoPrevSet(ph.small);nuAskLbl();
    nuAskLbl()} // relecture Codex (v91) : rien n'est déposé avant « Envoyer à Claude » (dépôt direct sous envoi-…)
  catch(ex){if(seq===nuPhotoSeq)toast("Photo illisible")}};
$("nuPhoto").addEventListener("change",nuPhotoPick);$("nuPhotoLib").addEventListener("change",nuPhotoPick);
// v68 (#3) : vignette de la photo du plat (React, ancien rendu en secours)
function nuPhotoPrevSet(src){const el=$("nuPhotoPrev");el.hidden=!src;
  if(shIsl("nuPhotoPrev")){try{window.SCIslands.nuPhotoPrev(el,{src:src||"",i18n:agI18n()});return}catch(e){reportErr("island nuPhotoPrev: "+(e&&e.message));try{window.SCIslands.unmount(el)}catch(_){}}}
  el.innerHTML=src?`<img src="${src}" alt="${L("Photo du plat")}"><button type="button" aria-label="${L("Retirer la photo")}" data-nuphrm="1">${IC("close")}</button>`:""}
$("nuPhotoPrev").addEventListener("click",e=>{if(e.target.closest("[data-nuphrm]")){++nuPhotoSeq;nuPhotoDrop(nuPhoto);nuPhoto=null;nuPhotoPrevSet(null);nuAskLbl()}});
$("nuAiLink").addEventListener("click",e=>{e.preventDefault();const dn=nuDayNote(),q=$("nuAsk").value.trim();
  aiHandoff(T3(`Avec ${SN}, note ce que j'ai mangé (noter_repas).`,`With ${SN}, log what I ate (noter_repas).`)+dn+T3(" J'ai mangé : "," I ate: ")+q,"nutri")});
// « Envoyer à Claude » : la photo déposée (repas-…) est renommée envoi-… ; le connecteur la joint à nutrition_journee, puis l'efface
// v74.5 (relu par Codex) : attend le dépôt (ou le refait), renvoie le chemin envoi-… ; une photo retirée (croix) pendant le déplacement
// n'est jamais « ressuscitée » : la copie envoi-… est effacée et l'envoi échoue
async function nuPhotoMark(ph){if(ph.sent)return ph.sent;const src=await nuPhotoUp(ph),key=x=>x.replace(/^documents\//,"");
  const drop=p=>{stor("DELETE",p).catch(()=>{});throw new Error("photo retirée")};
  if(ph.cancelled)drop(src);
  if(/\/envoi-\d+\.jpg$/.test(src)){ph.sent=src;return src} // déposée directement sous son nom d'envoi
  const dst=src.replace("/repas-","/envoi-");let moved=false;
  try{const r=await fetch(SUPABASE_URL+"/storage/v1/object/move",{method:"POST",headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+await token(),"Content-Type":"application/json"},
    body:JSON.stringify({bucketId:"documents",sourceKey:key(src),destinationKey:key(dst)})});moved=r.ok}catch(e){}
  if(ph.cancelled){if(moved)drop(dst);throw new Error("photo retirée")}
  if(!moved){await stor("POST",dst,await (await fetch(ph.big)).blob(),"image/jpeg");if(ph.cancelled)drop(dst);stor("DELETE",src).catch(()=>{})}
  ph.sent=dst;return dst}
function nuPhotoSend(q){const ph=nuPhoto;if(!ph||ph.cancelled)return;
  // numéro stable de la photo (nom du fichier envoi-<n>.jpg) donné à Claude ; pas encore déposée → directement sous ce nom
  if(!ph.path)ph.path=`documents/${session.user.id}/envoi-${Date.now()}.jpg`;const pid=+(/(\d+)\.jpg$/.exec(ph.path)||[0,0])[1];
  const msg=T3(`Avec ${SN} : lis ma journée nutrition (nutrition_journee, avec photo=${pid}) : la photo de mon assiette que je viens d'envoyer y est jointe. Estime ce que j'ai mangé, puis note-le avec noter_repas.${q?` Précision : ${q}`:""}${nuDayNote()}`,
    `With ${SN}: read my nutrition day (nutrition_journee, with photo=${pid}): the photo of my plate I just sent is attached to it. Estimate what I ate, then log it with noter_repas.${q?` Note: ${q}`:""}${nuDayNote()}`);
  // photo et texte restent affichés tant que l'envoi n'a pas réussi (pour pouvoir réessayer) ; la photo suivante n'est jamais effacée
  const clear=()=>{if(nuPhoto!==ph)return;nuPhoto=null;nuPhotoPrevSet(null);$("nuAsk").value="";grow($("nuAsk"));nuAskLbl()};
  // le connecteur sait quelle photo arrive (il l'attend quelques secondes si Claude lit la journée avant la fin du dépôt)
  NU().photoId=pid;NU().upd=Date.now();save();clearTimeout(pushTimer);push();nuSending=ph;
  // Claude s'ouvre tout de suite, pendant le toucher (sinon le navigateur bloque la fenêtre) ; la photo finit de partir pendant ce temps
  const conv=aiGo("nutri",msg,true);if(conv==="chat")toast("Prompt copié, colle-le dans la conversation");
  nuPhotoMark(ph).then(()=>{clear();toast(conv==="chat"?"Photo envoyée. Prompt copié, colle-le dans la conversation":"Photo envoyée : Claude note le repas, il arrivera ici")},
    ex=>{if(!ph.cancelled)toast("Envoi de la photo impossible : réessaie")}).finally(()=>{if(nuSending===ph)nuSending=null})}
// un aliment renvoyé par l'IA apparaît-il dans ce que la personne a écrit ? (racine des mots, sans accents)
const nz=x=>String(x||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
function mentioned(q,name){const Q=nz(q),stems=nz(name).split(/[^a-z0-9]+/).filter(w=>w.length>=3&&!/^(les|des|une|avec|sans|aux|the|and|with|cuit|cuite|nature|frais|fraiche|maison)$/.test(w));
  return !stems.length||stems.some(w=>Q.includes(w.length>5?w.slice(0,5):w.replace(/[sx]$/,"")))}
$("nuAskForm").addEventListener("submit",async e=>{
  e.preventDefault();let q=$("nuAsk").value.trim();const state=$("nuFoodWeighingMode").value;if(state!=="unspecified"&&nutritionMenu.inferState(q)==="unspecified")q+=" · "+L(state==="cooked"?"Après cuisson (cuit)":"Avant cuisson (cru)");if((!q&&!nuPhoto)||nuBusy||!nutriAllowed())return;dictStop();
  if(nuPhoto&&nuDirect()){if(nuSending===nuPhoto)return; // v74.5 : pas de double envoi de la même photo
    if(NU().consent)return nuPhotoSend(q);const ph=nuPhoto;if(!(await nuConsent())||nuPhoto!==ph||nuSending===ph)return;return nuPhotoSend(q)}
  nuBusy="aliment";const btn=$("nuAskBtn");btn.disabled=true;nuPending=null;renderNuResult();
  const stop=nuLoading($("nuResult"),nuPhoto?["Analyse de la photo…","Reconnaissance des aliments…","Estimation des portions…","Calcul des calories…"]:["Analyse du plat…","Calcul des calories…","Estimation des macros…"]);
  const photo=nuPhoto;
  // texte seul : le serveur (v23) ne compte que ce qui est écrit ; le texte est envoyé tel quel pour garder la mémoire des aliments
  try{const r=await nuRetry(()=>nuCall("aliment",{text:q,image:photo?photo.big.split(",")[1]:undefined}),r=>r&&Array.isArray(r.items)&&r.items.length);
    nuPending={q,mem:r._src==="memory",title:String(r.dish||q||L("Mon plat")),em:String(r.emoji||"🍽️"),note:String(r.note||""),photo:photo&&photo.small,
      items:(r.items||[]).map(x=>({name:String(x.name||q),qty:String(x.quantity||""),em:String(x.emoji||""),...nutritionMenu.weightMeta({...x,weight_state:x.weight_state||nutritionMenu.inferState(x.name)}),...(x.per100?{basis:x.basis,per100:x.per100}:{}),g:+x.grams||undefined,unit_g:+x.unit_g||undefined,unit_label:x.unit_label||undefined,kcal:r0(x.kcal),p:r1(x.protein_g),c:r1(x.carbs_g),f:r1(x.fat_g)}))};
    if(!photo&&r._src!=="table"&&nuPending.items.length>1)nuPending.items.forEach(x=>x.extra=!mentioned(q,x.name));
    if(!nuPending.items.length){nuPending=null;toast("Aliment non reconnu, précise un peu")}
  }catch(ex){toast(nuErrMsg(ex));if(ex.ai){nuPhoto=null;nuPhotoPrevSet(null);$("nuAsk").value="";grow($("nuAsk"))}} // v43 : demande partie chez Claude → rien ne reste pré-rempli
  stop();nuBusy="";btn.disabled=false;renderNuResult();
});
// plats du jour pour React (même regroupement que renderNutri)
function nuLogDraw(groups){if(!groups){const list=dayLog(nuDay);groups=[];list.forEach(x=>{const g=x.grp||x.id;let G=groups.find(y=>y.g===g);if(!G){G={g,items:[],name:x.gname||x.name,at:x.at};groups.push(G)}G.items.push(x)})}
  window.SCIslands.nuLog($("nuLog"),{dishes:groups.map(G=>({g:G.g,name:G.name,mono:mono(G.name),thumb:thumbs.get(G.g)||null,time:hhmm2(G.at),sum:sumOf(G.items),
    items:G.items.map(x=>({id:x.id,name:x.name,kcal:x.kcal,source:x.source,qty:qtyVM("log:"+x.id,x)}))})),mac:NU_MAC(),today:nuDay===iso(today()),i18n:agI18n()});$("nuLog")._isl=true}
const hhmm2=a=>{const d=new Date(a);return `${two(d.getHours())}:${two(d.getMinutes())}`};
function renderNuResult(){
  $("nuAskBtn").hidden=!!nuPending;
  const p=nuPending;
  // le chargement (nuLoading) est posé directement dans #nuResult : React ne prend la main que pour un résultat, et la rend ensuite
  if(nuIsl("nuResult")&&p){try{const el=$("nuResult");if(!el._isl){el.innerHTML="";el._isl=true}
    window.SCIslands.nuResult(el,{p:{title:p.title,mono:mono(p.title),photo:p.photo||null,mem:!!p.mem,note:p.note||"",sum:sumOf(p.items),items:p.items.map((x,i)=>({id:String(i),name:x.name,kcal:x.kcal,extra:!!x.extra,qty:qtyVM("res:"+i,x)}))},
      mac:NU_MAC(),boltIcon:IC("bolt"),i18n:agI18n()});return}catch(x){reportErr("island nuResult: "+(x&&x.message))}}
  if($("nuResult")._isl){window.SCIslands.unmount($("nuResult"));$("nuResult")._isl=false}
  if(!p){if(!nuBusy)$("nuResult").innerHTML="";return}
  const s=sumOf(p.items);
  $("nuResult").innerHTML=`<div class="dish"><div class="dish-h"><span class="dish-ic">${p.photo?`<img src="${p.photo}" alt="">`:IC("utensils")}</span><span class="dish-t"><b class="notr" data-user-label="" title="${esc(p.title)}">${esc(p.title)}</b><span class="small muted">${p.items.length} ${L(p.items.length>1?"aliments":"aliment")}</span>${p.mem?`<span class="memtag">${IC("bolt")} ${L("Mémoire Sid'Forme")}</span>`:""}</span><span class="dish-kcal">${fmtFull(r0(s.kcal))}<small>\u00a0kcal</small></span></div>
    ${macroHtml(s)}<div class="dish-items">${p.items.map((x,i)=>`<div class="dish-it"><span class="em">·</span><div class="grow"><b class="notr">${esc(x.name)}</b>${x.extra?`<span class="notmention">${L("pas dans ta description")}</span>`:""}${qtyCell("res:"+i,x)}</div><span class="k">${fmtFull(x.kcal)}\u00a0kcal</span><button type="button" class="x" data-nurm="${i}" aria-label="${L("Retirer")}">${IC("close")}</button></div>`).join("")}</div>
    ${p.note?`<div class="dish-note notr" style="padding-top:8px">${esc(p.note)}</div>`:""}
    <div class="dish-act"><button type="button" class="btn ghost" data-nucancel="1">${L("Annuler")}</button><button type="button" class="btn" data-nuadd="1">${L("Ajouter")} · ${fmtFull(r0(s.kcal))}\u00a0kcal</button></div></div>`;
}
$("nuResult").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b||!nuPending)return;
  if(b.dataset.nurm){nuPending.items.splice(+b.dataset.nurm,1);if(!nuPending.items.length)nuPending=null;renderNuResult()}
  else if(b.dataset.nucancel){nuPending=null;renderNuResult()}
  else if(b.dataset.nuadd){const p=nuPending,g=nuAddItems(p.items,null,{name:p.title,em:p.em});
    if(p.photo){try{await idb.put(thumbKey(g),p.photo);thumbs.set(g,p.photo)}catch(x){}}
    nuPending=null;nuPhoto=null;nuPhotoPrevSet(null);$("nuAsk").value="";grow($("nuAsk"));nuMealClose();renderNutri();toast(nuDay===iso(today())?"Ajouté à ta journée":"Ajouté à ce jour")}
});
function nuAddItems(items,time,meta){nuProgressChange="done";const at=nuAt(time),grp=uid();
  items.forEach(x=>NU().log.push({id:uid(),day:nuDay,at,grp,gname:meta&&meta.name||"",gem:meta&&meta.em||"",name:x.name,qty:x.qty||"",...nuQtyMeta(x),...(x.source?{source:x.source,basis:x.basis,per100:x.per100}:{}),em:x.em||"",kcal:r0(x.kcal),p:r1(x.p),c:r1(x.c),f:r1(x.f),upd:Date.now()}));
  save();return grp}
// supprimer un aliment, ou tout un plat
$("nuLog").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.nuedit){e.preventDefault();nuOpenSheet(b.dataset.nuedit)}
  else if(b.dataset.nudel){e.preventDefault();if(!c2ok(b))return;const id=b.dataset.nudel;undoable("Supprimé",[id],()=>{tomb(id);NU().log=NU().log.filter(x=>x.id!==id)},{after:renderNutri})}
  else if(b.dataset.nucopy){e.preventDefault();e.stopPropagation();nuCopyOpen(b.dataset.nucopy)}
  else if(b.dataset.nudelg){e.preventDefault();e.stopPropagation();if(!c2ok(b))return;const g=b.dataset.nudelg,ids=NU().log.filter(x=>(x.grp||x.id)===g).map(x=>x.id);
    undoable("Plat supprimé",ids,()=>{ids.forEach(tomb);NU().log=NU().log.filter(x=>(x.grp||x.id)!==g)},{after:renderNutri,later:()=>{if(!NU().log.some(x=>(x.grp||x.id)===g))idb.del(thumbKey(g))}})}
});
// T16 B : les cinq entrées réutilisent leurs traitements, dans une même feuille.
function nuMealClose(restore=true){if($("nuMealSheet").hidden)return;catalogReset();$("foodCatalogQuery").value="";$("foodCatalog").open=false;$("nuMealSheet").hidden=true;if(restore)$("nuMealAdd").focus({preventScroll:true})}
$("nuFoodWeighingMode").addEventListener("change",()=>{NU().foodWeighingMode=$("nuFoodWeighingMode").value;NU().upd=Date.now();save()});
$("nuMealAdd").addEventListener("click",()=>{$("nuFoodWeighingMode").value=NU().foodWeighingMode||"unspecified";$("nuMealSheet").hidden=false;$("nuMealSheet").querySelector('[role="dialog"]').focus({preventScroll:true})});
$("nuMealClose").addEventListener("click",nuMealClose);
$("nuMealSheet").addEventListener("click",e=>{if(e.target.id==="nuMealSheet")nuMealClose();if(e.target.closest("#nuManual")){$("nuSheet")._back=$("nuMealAdd");nuMealClose(false)}else if(e.target.closest("#nuAiLink"))nuMealClose()});
$("nuMealSheet").addEventListener("keydown",e=>{const label=e.target.closest('label[role="button"]');if(label&&(e.key==="Enter"||e.key===" ")){e.preventDefault();label.querySelector('input').click()}});

