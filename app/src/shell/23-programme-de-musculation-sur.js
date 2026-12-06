/* ---------- v41 : programme de musculation sur mesure ---------- */
// data.muscu.plan = {id, profile, days:[{id, name, ex:[{name, pat, sets, reps, rest, rir, note?}]}], at, upd, src:"app"|"ia"}
// data.muscu.log = [{id, date, day, name, ex:[{name, sets:[{kg, reps}]}], upd}] : séances faites (sert à la progression)
// Le programme est calculé dans l'app (règles simples, prudentes) ; l'IA de la personne peut l'affiner par le connecteur.
// v42 : chaque exercice est classé (muscle principal, portion ciblée, schéma de mouvement, geste, résistance) pour qu'une séance
// travaille le muscle dans son ensemble sans doublon : jamais deux exercices du même schéma pour le même muscle, ni du même geste.
// Champs : n nom · m muscle · pat schéma · part portion ciblée · g geste (deux exercices du même geste ne vont pas ensemble) ·
// res résistance · eq matériel (g salle, d haltères, b poids du corps) · z zones sollicitées (s épaules, b bas du dos, k genoux) ·
// t type : H polyarticulaire très lourd, C polyarticulaire chargé, L polyarticulaire léger (poids du corps), I isolation
const EX=(n,m,pat,part,res,eq,z,t,g)=>({n,m,pat,part,res,eq,z,t,g:g||m+":"+pat});
// v44 : la liste vient de exercices.js (seule source, facile à modifier) ; p = prioritaire (P), proposé en premier dans son groupe.
// Les autres exercices restent possibles tapés à la main, mais ne sont jamais suggérés ni mis dans un programme.
const EXDB=((window.SIDFIT_EXERCICES&&window.SIDFIT_EXERCICES.groupes)||[]).flatMap(g=>(g.exercices||[]).map(x=>({...EX(x.nom,g.muscle,x.schema,g.nom,"",x.materiel||"g",x.zones||"",x.type||"I"),p:!!x.p,note:x.note||"",grp:g.nom})));
// texte de la liste pour Claude (groupes, P = à privilégier)
const exListTxt=()=>((window.SIDFIT_EXERCICES&&window.SIDFIT_EXERCICES.groupes)||[]).map(g=>`${g.nom} : ${g.exercices.map(x=>x.nom+(x.p?" (P)":"")+(x.note?` (${x.note.toLowerCase()})`:"")).join(", ")}`).join(" ; ");
const EXN=n=>EXDB.find(e=>e.n===n);
const MUS={chest:"Pectoraux",back:"Dos",traps:"Trapèzes",shoulders:"Épaules",triceps:"Triceps",biceps:"Biceps",quads:"Quadriceps",hams:"Ischios",glutes:"Fessiers",adductors:"Adducteurs",calves:"Mollets",abs:"Abdos"};
// v77 : tables et générateur déplacés dans 23b (moteur du lot M1, Codex) ; compatibilité pour les anciens appels
function coachBuild(p){return muBuild(p,LANG==="en"?"en":"fr").plan}
// v44 : le programme devient le programme suivi : ses séances passent au format commun, celles de l'ancien programme suivi sont retirées
// v77 : l'ancien programme n'est plus effacé : ses séances (et donc leur historique) passent dans un groupe « Programme précédent » de « Mes séances »
function planApply(pl){const m=M(),old=PL();
  if(old){const when=new Date(old.at||Date.now()).toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"short",year:"numeric"});
    const grp={id:"arch-"+old.id,name:`${L("Programme précédent")} · ${when}`,src:"archive"};
    for(const s of grpSe(old.id)){s.grp=grp;seTouch(s)}}
  m.plan=pl;muMigrate();m.upd=Date.now()}
const ML=()=>{const m=M();if(!Array.isArray(m.log))m.log=[];return m.log};
const coachNext=()=>{const ds=PLD();if(!ds.length)return null;const last=ML().filter(l=>ds.some(d=>d.id===l.day)).sort((a,b)=>(b.date||"").localeCompare(a.date||""))[0];
  const i=last?ds.findIndex(d=>d.id===last.day):-1;return ds[(i+1)%ds.length]};
// v74.1 : section « Mon programme » cachée ; v77 (demande de Sid) : rétablie, avec « Créer mon programme » et la prochaine séance
function renderCoach(){const box=$("coachBox");if(!box)return;muCoachCard(box);return; // v77 : section de nouveau visible (cachée en 74.1), carte de 23a
  const pl=PL(),ds=PLD();
  const rmk=$("coRemark")?$("coRemark").value:""; // v43 : le rendu garde la remarque en cours
  if(shIsl("coach")){try{const p=(pl&&pl.profile)||{},G={muscle:"Prendre du muscle",force:"Gagner en force",gras:"Perdre du gras",forme:"Être en forme",endu:"Gagner en endurance"},LV={deb:"Débutant",inter:"Intermédiaire",conf:"Confirmé"};
    window.SCIslands.coach(box,{c:pl?{goal:G[p.goal]||"Sur mesure",ia:pl.src==="ia",level:p.level?LV[p.level]||"":"",n:ds.length,wait:!!pl.aiWait,remarks:(p.remarks||[]).slice().reverse().map(r=>({text:r.text,when:fmtWhen(Date.parse(r.at))}))}:null,more:MORE,i18n:agI18n()});
    const ta=$("coRemark"),want=pl&&pl.aiWait?"":rmk;if(ta&&ta.value!==want)ta.value=want;return} // v67 (#3)
    catch(e){reportErr("island coach: "+(e&&e.message));try{window.SCIslands.unmount(box)}catch(_){}}}
  if(!pl){box.innerHTML=`<div class="card coach-card"><div class="grow"><b>${L("Ton programme sur mesure")}</b><div class="small muted">${L("Quelques questions (niveau, objectif, jours, matériel) et Sid'Compagnon crée tes séances.")}</div></div><button type="button" class="btn" data-coach="new">${L("Créer mon programme")}</button></div>`;return}
  const p=pl.profile||{},G={muscle:"Prendre du muscle",force:"Gagner en force",gras:"Perdre du gras",forme:"Être en forme",endu:"Gagner en endurance"},LV={deb:"Débutant",inter:"Intermédiaire",conf:"Confirmé"};
  box.innerHTML=`<div class="card coach-card coach-on"><div class="coach-top"><div class="grow"><span class="eyebrow">${L("Mon programme")}</span><b>${esc(L(G[p.goal]||"Sur mesure"))}${pl.src==="ia"?` · ${L("ajusté par Claude")}`:""}</b><div class="small muted">${p.level?esc(L(LV[p.level]||""))+" · ":""}${ds.length} ${L(ds.length>1?"séances":"séance")}</div></div><button type="button" class="pen" data-coach="more" aria-label="${L("Plus d'actions")}">${MORE}</button></div>
    ${pl.aiWait?`<div class="coach-wait" role="status"><span class="grow">${L("Demande envoyée à Claude : le programme ajusté arrivera ici tout seul.")}</span><button type="button" class="linkbtn" data-coach="resend">${L("Renvoyer")}</button><button type="button" class="x" data-coach="unwait" aria-label="${L("Masquer")}"><span class="gi gi-close" aria-hidden="true"></span></button></div>`:""}
    <div class="coach-adj"><label for="coRemark" class="eyebrow">${L("Ta remarque sur ce programme")}</label><textarea id="coRemark" class="autogrow" rows="2" maxlength="600" placeholder="${L("Ex. remplace la 2e séance jambes par une séance haut du corps")}">${esc(pl.aiWait?"":rmk)}</textarea>
      <div class="coach-adj-b"><button type="button" class="btn" data-coach="adjust">${L("Ajuster avec Claude")}</button></div>
      ${(p.remarks||[]).length?`<details class="coach-rem"><summary class="small muted">${(p.remarks||[]).length} ${L((p.remarks||[]).length>1?"remarques envoyées":"remarque envoyée")}</summary><ul>${p.remarks.slice().reverse().map(r=>`<li class="small"><span class="notr">${esc(r.text)}</span> <span class="muted">· ${fmtWhen(Date.parse(r.at))}</span></li>`).join("")}</ul></details>`:""}</div></div>`}
let cfDraft={}; // v77 : ancien formulaire « 5 questions » remplacé par le parcours de 23a ; gardé vide pour coachPrompt
const restLbl=r=>r>=60?String(Math.round(r/60*10)/10).replace(".",",")+" min":r+" s";
function coachOpen(o){muqOpen(o)} // v77 : ouvre le parcours « Créer mon programme »
// v91 : demandes envoyées au Claude de la personne (connecteur Sid'note, comme avant la v76) : il lit le profil, le programme et les
// remarques avec muscu_programme, puis enregistre le programme avec enregistrer_programme ; le résultat revient ici tout seul.
const GOALS={muscle:["prendre du muscle","build muscle"],force:["gagner en force","get stronger"],gras:["perdre du gras","lose fat"],forme:["être en forme","get fit"],endu:["gagner en endurance","build endurance"]};
function coachPrompt(kind,remark,answers){const p=answers||(PL()&&PL().profile)||cfDraft||{},li=LANG==="en"?1:0,g=(GOALS[p.goal]||GOALS.muscle)[li];
  const AV={shoulder:["épaules","shoulders"],back:["bas du dos","lower back"],knee:["genoux","knees"]};
  const av=[...(p.avoid||p.avoidZones||[]).map(x=>{const z=muqLbl(MUQ_ZONES,x)||x;return (AV[x]||[z,z])[li]}),p.avoidTxt,typeof p.pain==="string"&&p.pain!=="none"&&!/^(some|yes)$/.test(p.pain)?p.pain:""].filter(Boolean).join(", ");
  const must=(p.must||p.prefer||[]),never=(p.never||p.avoidEx||[]);
  const extra=[p.notes&&T3(`Mes remarques : ${p.notes}`,`My wishes: ${p.notes}`),av&&T3(`À ménager : ${av}`,`Go easy on: ${av}`),
    must.length&&T3(`Exercices voulus : ${must.join(", ")}`,`Exercises I want: ${must.join(", ")}`),never.length&&T3(`Exercices exclus : ${never.join(", ")}`,`Exercises to avoid: ${never.join(", ")}`)].filter(Boolean).join(". ");
  // seulement les exercices du catalogue de l'app (noms exacts), les prioritaires (P) en premier dans leur groupe
  const only=T3(`Utilise uniquement les exercices de la liste donnée par muscu_programme, avec leur nom exact ; ceux marqués (P) sont à privilégier en premier dans leur groupe musculaire. N'ajoute aucun autre exercice, sauf un exercice que je demande moi-même.`,
    `Use only the exercises listed by muscu_programme, with their exact names; those marked (P) come first in their muscle group. Do not add any other exercise, unless I ask for it myself.`);
  if(kind==="improve")return T3(`Avec ${SN} : lis mon programme de musculation et mon historique (muscu_programme), puis améliore-le pour moi (choix des exercices, volume, progression). Enregistre la nouvelle version avec enregistrer_programme.`,`With ${SN}: read my workout program and history (muscu_programme), then improve it for me (exercise choice, volume, progression). Save the new version with enregistrer_programme.`)+" "+only;
  if(kind==="adjust")return T3(`Avec ${SN} : lis mon programme de musculation (muscu_programme) et ajuste-le selon ma remarque, sans tout recommencer : « ${remark} ». Garde ce qui va bien, puis enregistre la nouvelle version avec enregistrer_programme.`,
    `With ${SN}: read my workout program (muscu_programme) and adjust it to my remark without starting over: "${remark}". Keep what works, then save the new version with enregistrer_programme.`)+" "+only;
  return T3(`Avec ${SN} : compose mon programme de musculation. Objectif ${g}, ${p.days} séances par semaine de ${p.dur} min. Lis d'abord mon profil complet avec muscu_programme.${extra?" "+extra+".":""} Enregistre-le ensuite avec enregistrer_programme.`,
    `With ${SN}: build my workout program. Goal: ${g}, ${p.days} sessions a week of ${p.dur} min. First read my full profile with muscu_programme.${extra?" "+extra+".":""} Then save it with enregistrer_programme.`)+" "+only}
async function coachAdjust(text){text=String(text||"").trim();if(!text){toast("Écris d'abord ta remarque");return}const pl=PL();if(!pl)return;
  if(!(await nuConsent()))return;
  const pr=pl.profile||(pl.profile={});pr.remarks=[...(pr.remarks||[]),{at:new Date().toISOString(),text:text.slice(0,600)}].slice(-10);pl.aiWait=Date.now();pl.upd=Date.now();M().upd=Date.now();save();renderMuscu();
  aiHandoff(coachPrompt("adjust",text.slice(0,600)),"muscu")}