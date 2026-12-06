/* ---------- v91 (demande de Sid) : retour au connecteur Claude « Sid'note », comme avant la v76 ; Sid'Bot (Groq) retiré ----------
   Toutes les demandes d'IA (agenda, nutrition, musculation, notes) partent chez le Claude de la personne. Claude lit et écrit dans
   Sid'Compagnon par le connecteur Sid'note (fonction Supabase « mcp », adresse personnelle sidcompagnon.com/mcp/<clé>, seule l'empreinte
   SHA-256 de la clé est gardée dans mcp_tokens). Code repris de la v75 (aiHandoff, aiGo, convTabs) et de la fenêtre Sid'Note → Claude (v81).
   Une conversation par app (data.prefs.aiConv = {agenda, nutri, muscu, note}, gardées dans les données depuis la v75) :
   - lien de projet (claude.ai/project/…) : nouvelle discussion dans le projet, message déjà écrit ;
   - lien de conversation (claude.ai/chat/…) : une conversation existante ne peut pas être pré-remplie, le message est copié ;
   - sinon : nouvelle conversation pré-remplie (claude.ai/new?q=…).
   Jamais de mot de passe, document du coffre ni note secrète dans un message : le connecteur ne les donne pas non plus. */
const SN="Sid'note"; // nom du connecteur dans Claude (serveur « mcp ») : c'est lui que les messages nomment
const acctUid=()=>(session&&session.user&&session.user.id)||"anon";
const AIS={claude:{name:"Claude",ask:q=>"https://claude.ai/new"+(q?"?q="+encodeURIComponent(q):"")}},aiCur=()=>AIS.claude;
const aiTopicOfView=v=>{const a=appOf(v);return a==="agenda"?"agenda":a==="note"?"note":v==="muscu"?"muscu":a==="fit"?"nutri":"agenda"};
// ---- conversations reliées ----
const CONV_OK=u=>/^https:\/\/claude\.ai\/(?:chat|project)\/[\w-]+/.test(u||"");
// l'ancien « Dossier Santé » (data.prefs.aiProj) sert encore de repli pour la nutrition et la musculation
const convUrl=t=>{const c=(data.prefs.aiConv||{})[t];return CONV_OK(c)?c:(t==="nutri"||t==="muscu")&&CONV_OK(data.prefs.aiProj)?data.prefs.aiProj:""};
const CONV_NAME={agenda:MARQUES.journee,nutri:"Nutrition",muscu:"Musculation",note:MARQUES.note};
const CONV_TITLE={agenda:`${MARQUES.journee} — discussion avec Claude`,nutri:`${MARQUES.forme} — Nutrition`,muscu:`${MARQUES.forme} — Musculation`,note:`${MARQUES.note} — discussion avec Claude`};
// nouvelle conversation : le titre de l'app en tête du premier message, pour la retrouver dans Claude et la garder
const convFirst=(t,p)=>CONV_TITLE[t]&&!convUrl(t)?`${L(CONV_TITLE[t])}\n\n${p}`:p;
// copie pendant le toucher (sinon l'iPhone la refuse), avec un repli sans l'API du presse-papiers ; renvoie une promesse (copie réussie ?)
function copyOld(t){const x=document.createElement("textarea");x.value=t;x.setAttribute("readonly","");x.style.position="fixed";x.style.opacity="0";document.body.appendChild(x);x.select();
  let ok=false;try{ok=document.execCommand("copy")}catch(e){}x.remove();return ok}
function copyNow(t){try{if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(()=>true,()=>copyOld(t))}catch(e){}return Promise.resolve(copyOld(t))}
const projId=u=>(String(u||"").match(/^https:\/\/claude\.ai\/project\/([\w-]+)/)||[])[1]||"";
const convKind=t=>{const u=convUrl(t);return !u?"":projId(u)?"proj":"chat"};
// Sur iPhone (app installée), un lien vers Claude ouvre une petite fenêtre de navigateur qui passe la main à l'app Claude puis reste vide
// derrière : on l'ouvre directement par claude://… (message aussi copié), avec repli sur le lien web ; ailleurs, la fenêtre ouverte est
// fermée dès que la personne revient dans Sid'Compagnon.
let extWin=null;
function extOpen(u){
  if(navigator.standalone&&/^https:\/\/claude\.ai\//.test(u)){
    try{const q=new URL(u).searchParams.get("q");if(q&&navigator.clipboard)navigator.clipboard.writeText(q).catch(()=>{})}catch(e){}
    location.href="claude://"+u.slice(8);setTimeout(()=>{if(!document.hidden)location.href=u},1600);return null}
  const w=window.open(u,"_blank");if(w){try{w.opener=null}catch(e){}extWin=w}return w}
document.addEventListener("visibilitychange",()=>{if(document.hidden||!extWin)return;const w=extWin;extWin=null;setTimeout(()=>{try{if(!w.closed)w.close()}catch(e){}},250)});
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[target="_blank"][href^="https://claude.ai/"]');if(!a||e.defaultPrevented)return;e.preventDefault();extOpen(a.href)});
// ouvre Claude pour un sujet : projet (message écrit), conversation (message copié) ou nouvelle conversation pré-remplie
// relecture Codex (v91) : fenêtre bloquée ou copie refusée → le message reste visible dans la fenêtre Claude (rien n'est perdu)
const extBlocked=w=>!w&&!navigator.standalone;
function aiGo(topic,prompt,quiet){const u=topic&&convUrl(topic),pid=projId(u);
  if(pid){if(extBlocked(extOpen(`https://claude.ai/new?project=${encodeURIComponent(pid)}&q=${encodeURIComponent(prompt)}`)))ncOpen(prompt,topic);return "proj"}
  if(u){const cp=copyNow(prompt),blocked=extBlocked(extOpen(u));
    cp.then(ok=>{if(!ok||blocked){ncOpen(prompt,topic);toast(ok?"Message copié : colle-le dans Claude":"Copie impossible : copie le message ici")}else if(!quiet)toast("Prompt copié, colle-le dans la conversation")});return "chat"}
  if(extBlocked(extOpen(AIS.claude.ask(convFirst(topic,prompt)))))ncOpen(prompt,topic);return ""}
// le lien de conversation se règle en bas de chaque app (onglet « Conversation Claude »)
const CONV_VIEW={agenda:"plan",nutri:"nutri",muscu:"muscu",note:"notes"};
function convSettings(t){t=CONV_VIEW[t]?t:"agenda";ncClose();show(CONV_VIEW[t]);if(t==="note"&&!$("noteEdit").hidden)closeNote();const d=document.querySelector(`[data-convtab="${t}"]`);if(!d)return;d.open=true;
  setTimeout(()=>{d.scrollIntoView({block:"center",behavior:"smooth"});const i=d.querySelector("input");if(i&&!i.value&&!matchMedia("(pointer:coarse)").matches)i.focus({preventScroll:true})},120)}
function renderConv(){convTabs()}
function convTabs(){const c=data.prefs.aiConv||{};
  document.querySelectorAll("[data-convin]").forEach(i=>{const el=/** @type {HTMLInputElement} */(i);if(document.activeElement!==el)el.value=c[el.dataset.convin]||""});
  document.querySelectorAll("[data-convst]").forEach(e=>{const u=convUrl(e.dataset.convst);e.textContent=u?L("reliée"):L("aucune");e.toggleAttribute("data-on",!!u)});
  document.querySelectorAll("[data-convdel]").forEach(b=>{b.hidden=!(data.prefs.aiConv||{})[b.dataset.convdel]})}
document.addEventListener("click",e=>{const b=e.target.closest("[data-convdel]");if(!b)return;const t=b.dataset.convdel,c=data.prefs.aiConv||{};delete c[t];data.prefs.aiConv=c;save();renderConv();
  toast(`${L("Conversation")} ${L(CONV_NAME[t])} ${L("retirée : une nouvelle conversation s'ouvrira à chaque fois")}`)});
document.addEventListener("submit",e=>{const f=e.target.closest(".conv-f");if(!f)return;e.preventDefault();const t=f.dataset.conv,v=f.querySelector("input").value.trim();
  if(v&&/^https:\/\/claude\.ai\/share\//.test(v)){toast("Ce lien de partage est public : copie plutôt l'adresse de la conversation (https://claude.ai/chat/…)");return}
  if(v&&!CONV_OK(v)){toast("Colle le lien complet de la conversation (https://claude.ai/chat/…)");return}
  const c=data.prefs.aiConv=data.prefs.aiConv||{};if(v)c[t]=v;else delete c[t];save();renderConv();
  toast(v?`${L("Conversation")} ${L(CONV_NAME[t])} ${L("enregistrée")}`:`${L("Conversation")} ${L(CONV_NAME[t])} ${L("retirée : une nouvelle conversation s'ouvrira à chaque fois")}`)});
// ---- point d'entrée de toutes les demandes ----
// conversation reliée + geste en cours (copie et ouverture permises) → directement dans Claude, sans fenêtre ; sinon la fenêtre « Claude »
function aiHandoff(prompt,topic,opt){topic=CONV_VIEW[topic]?topic:aiTopicOfView(data.ui.view);const img=opt&&opt.img;
  const ua=/** @type {any} */(navigator).userActivation;if(convUrl(topic)&&!img&&prompt&&ua&&ua.isActive&&data.prefs.aiOk){aiGo(topic,prompt);return}
  ncOpen(prompt,topic,img)}
function aiWizard(){ncOpen("",aiTopicOfView(data.ui.view))}
// Réglages : état du branchement ; la carte Nutrition d'avant la v76 reste masquée (le lien « Dis-le à Claude » suffit)
function renderAiCards(){const c=$("nuAiCard");if(c)c.hidden=true;const st=$("aiState");
  if(st){const ok=!!data.prefs.aiOk;st.classList.toggle("on",ok);st.innerHTML=`<span class="ai-dot"></span><b>${esc(L(ok?"Claude est branché":"Claude n'est pas branché"))}</b>`}
  const mb=$("aiMain");if(mb)mb.textContent=L(data.prefs.aiOk?"Ouvrir Claude":"Brancher Claude");convTabs()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-aiwiz]");if(b){e.preventDefault();aiWizard()}});
// ---- Réglages : adresses du connecteur (voir, retirer) ----
let mcpRows=[];
async function mcpLoad(){const sec=$("mcpOld");if(!sec)return;if(!session||isTrial()){sec.hidden=true;return}const u=acctUid();
  try{mcpRows=await api("/rest/v1/mcp_tokens?select=hash,created_at,last_used&order=created_at",{token:await token()})||[]}catch(e){mcpRows=[]}
  if(acctUid()!==u)return; // relecture Codex : réponse d'un autre compte ignorée
  sec.hidden=!mcpRows.length;const d=v=>v?new Date(v).toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"short",year:"numeric"}):"";
  if(mcpRows.some(r=>r.last_used)&&!data.prefs.aiOk){data.prefs.aiOk=new Date().toISOString();data.prefs.ai="claude";save();renderAiCards()}
  $("mcpList").innerHTML=mcpRows.map(r=>`<div class="row mcp-it"><div class="grow"><b>${esc(L("Adresse du"))} ${esc(d(r.created_at))}</b><span class="small muted">${r.last_used?`${esc(L("Utilisée le"))} ${esc(d(r.last_used))}`:esc(L("Pas encore utilisée"))}</span></div><button type="button" class="btn ghost sm" data-mcpdel="${esc(r.hash)}">${L("Retirer")}</button></div>`).join("")}
$("mcpList").addEventListener("click",async e=>{const b=e.target.closest("[data-mcpdel]");if(!b)return;
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent=L("Confirmer");return}
  try{await api("/rest/v1/mcp_tokens?hash=eq."+encodeURIComponent(b.dataset.mcpdel),{method:"DELETE",token:await token()});toast("Adresse retirée : Claude n'a plus accès");
    const left=await api("/rest/v1/mcp_tokens?select=hash&last_used=not.is.null&limit=1",{token:await token()}).catch(()=>[{}]);
    if(Array.isArray(left)&&!left.length){delete data.prefs.aiOk;save();renderAiCards()}mcpLoad()}
  catch(ex){toast("Impossible pour l'instant")}});
/* ---------- fenêtre « Claude » (v81 pour Sid'Note, v91 pour toutes les apps) ----------
   Message prêt (visible), bouton d'ouverture selon la conversation reliée, copie du message, photo d'assiette éventuelle,
   et le raccourci du connecteur : la fenêtre « Ajouter un connecteur personnalisé » de Claude s'ouvre déjà remplie.
   Branchement confirmé quand Claude a utilisé l'adresse (mcp_tokens.last_used → data.prefs.aiOk). */
const NC_MCP="https://sidcompagnon.com/mcp/";
const NC={add:u=>"https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName="+encodeURIComponent(SN)+"&connectorUrl="+encodeURIComponent(u)};
let ncW={uid:"",url:"",hash:"",busy:false,err:"",poll:null,prompt:"",topic:"agenda",img:null,linked:null};
// relecture Codex (v81) : tout l'état du raccourci appartient à un compte ; il est oublié au changement de compte ou à la déconnexion
function ncReset(){if(ncW.poll)clearInterval(ncW.poll);$("ncBody")?.replaceChildren();ncW={uid:acctUid(),url:"",hash:"",busy:false,err:"",poll:null,prompt:"",topic:"agenda",img:null,linked:null}}
const ncHex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
const ncKey=()=>{const a=crypto.getRandomValues(new Uint8Array(32));let s="";for(const x of a)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
async function ncCreate(){
  const owner=acctUid(),key=ncKey(),hash=ncHex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(key)));
  const access=await token();
  if(acctUid()!==owner)throw new Error("Compte changé");
  await api("/rest/v1/mcp_tokens",{method:"POST",token:access,headers:{Prefer:"return=minimal"},body:{hash,user_id:owner,label:"Claude"}});
  return {url:NC_MCP+key,hash}}
// note ouverte (jamais secrète) : Claude la lira par le connecteur, avec ses pièces jointes
function ncNotePrompt(){if(data.ui.view!=="notes"||$("noteEdit").hidden)return "";const n=typeof noteOpenId!=="undefined"&&noteOpenId&&typeof noteFind==="function"?noteFind(noteOpenId):null;
  if(!n||n.secret)return "";const t=String(n.title||"").trim().slice(0,120)||L("Note sans titre");
  return T3(`Avec ${SN} : ouvre ma note « ${t} » (id ${n.id}) avec lire_note (pièces jointes comprises). `,`With ${SN}: open my note “${t}” (id ${n.id}) with lire_note (attachments included). `)}
// message par défaut (bouton Claude du bandeau) : l'app ouverte, pour que Claude sache quels outils utiliser
function ncDefaultPrompt(topic){const v=data.ui.view,g=groupOf(v);if(topic==="note"){const np=ncNotePrompt();if(np)return np}
  return T3(`Avec ${SN}, je veux utiliser ${g.label} · ${L(SHORT[v]||"")}. `,`With ${SN}, I want to use ${g.label} · ${L(SHORT[v]||"")}. `)}
function ncSheet(){let el=$("ncSheet");if(el)return el;el=document.createElement("div");el.className="sheet-bg";el.id="ncSheet";el.hidden=true;
  el.innerHTML=`<div class="sheet card nc-sheet" role="dialog" aria-modal="true" aria-labelledby="ncTitle"><div class="sheet-head"><b id="ncTitle" class="notr">Claude</b><button type="button" class="x" id="ncClose" aria-label="${esc(L("Fermer"))}"><span class="gi gi-close" aria-hidden="true"></span></button></div><div id="ncBody"></div></div>`;
  document.body.appendChild(el);
  el.addEventListener("click",e=>{if(e.target===el||e.target.closest("#ncClose")){ncClose();return}
    if(e.target.closest("[data-ncadd]")){setTimeout(()=>{if(!ncW.poll)ncW.poll=setInterval(ncCheck,3000)},800);return}
    if(e.target.closest("[data-ncnew]")){ncW.url="";ncW.hash="";ncW.linked=false;ncNew();return}
    if(e.target.closest("[data-nccopy]")){copyTxt(ncW.url).then(ok=>toast(ok?"Adresse copiée":"Copie impossible : sélectionne-la et copie-la"));return}
    if(e.target.closest("[data-ncmsg]")){copyTxt(ncW.prompt).then(ok=>toast(ok?"Message copié : colle-le dans Claude":"Copie impossible"));return}
    if(e.target.closest("[data-ncconv]")){ncLeaving=true;aiGo(ncW.topic,ncW.prompt);return}
    if(e.target.closest("[data-ncconvset]")){convSettings(ncW.topic);return}
    if(e.target.closest("#ncShare")){const im=ncW.img;if(!im||!im.file){toast("Photo en préparation, réessaie");return}
      navigator.share({files:[im.file],text:ncW.prompt}).then(ncClose).catch(x=>{if(x&&x.name!=="AbortError")toast("Partage impossible : enregistre la photo puis ajoute-la dans Claude")});return}
    if(e.target.closest("#ncImgCopy")){const im=ncW.img; // la copie d'abord (pendant le clic, sinon le navigateur la refuse), puis Claude s'ouvre
      try{navigator.clipboard.write([new ClipboardItem({"image/png":Promise.resolve(im.png)})]).then(()=>toast("Photo copiée : colle-la dans Claude (Ctrl+V ou ⌘V)"),()=>toast("Copie impossible : enregistre la photo"))}catch(x){toast("Copie impossible : enregistre la photo")}
      extOpen(AIS.claude.ask(ncW.prompt));return}
    if(e.target.closest("#ncGo"))ncLeaving=true});
  return el}
// la fenêtre se ferme quand la personne part vraiment dans Claude (page masquée) ; si l'ouverture échoue, le message reste visible
let ncLeaving=false;
document.addEventListener("visibilitychange",()=>{if(document.hidden&&ncLeaving){ncLeaving=false;ncClose()}});
function ncClose(){ncLeaving=false;const el=$("ncSheet");if(el)el.hidden=true;if(ncW.poll){clearInterval(ncW.poll);ncW.poll=null}}
function ncNew(){if(ncW.busy||!session||isTrial())return;const w=ncW,u=acctUid();w.busy=true;w.err="";ncRender();
  ncCreate().then(r=>{if(ncW===w&&acctUid()===u){w.url=r.url;w.hash=r.hash;w.linked=false;if(!w.poll)w.poll=setInterval(ncCheck,3000)}})
    .catch(ex=>{if(ncW===w)w.err=ex instanceof TypeError?"Pas de connexion internet":"Création impossible pour l'instant"}).finally(()=>{w.busy=false;if(ncW===w)ncRender()})}
// v43 : une photo ne passe pas dans un lien (?q= ne prend que du texte) : feuille de partage (iPhone : app Claude), sinon copie, sinon enregistrement
async function ncImgPrep(w,dataUrl){const im={url:dataUrl,file:null,png:null};w.img=im;
  try{const b=await (await fetch(dataUrl)).blob();im.file=new File([b],"assiette.jpg",{type:"image/jpeg"});
    const bm=await createImageBitmap(b),c=document.createElement("canvas");c.width=bm.width;c.height=bm.height;c.getContext("2d").drawImage(bm,0,0);
    im.png=await new Promise(r=>c.toBlob(r,"image/png"))}catch(e){}
  if(ncW===w)ncRender()}
function ncRender(){const b=$("ncBody");if(!b)return;const w=ncW,ok=w.linked===true,q=w.prompt,t=w.topic,kind=convKind(t),im=w.img;
  const conn=ok?`<div class="ai-wait"><b class="ok">${GI("tick")} ${esc(L(`Connecteur ${SN} branché sur Claude`))}</b></div><button type="button" class="btn ghost" data-ncnew="1" style="width:100%;margin-top:8px">${esc(L("Rebrancher le connecteur"))}</button>`
    :!session||isTrial()?`<p class="small muted">${esc(L("Connecte-toi à ton compte pour brancher Claude."))}</p>`
    :w.linked===null?`<button type="button" class="btn ghost" disabled style="width:100%;margin-top:8px">${esc(L("Vérification…"))}</button>`
    :w.url?`<a class="btn ghost" href="${esc(NC.add(w.url))}" target="_blank" rel="noopener" data-ncadd="1" style="width:100%;margin-top:8px">${esc(L(`Ajouter le connecteur ${SN} à Claude`))}</a>
      <div class="small muted" style="margin-top:6px">${esc(L(`Claude s'ouvre avec le connecteur ${SN} déjà rempli : touche simplement « Ajouter », puis reviens ici.`))}</div>
      <details class="ai-more"><summary class="small">${esc(L("Voir mon adresse (si besoin)"))}</summary><div class="mcp-url notr">${esc(w.url)}</div><button type="button" class="btn ghost" data-nccopy="1" style="width:100%;margin-top:8px">${esc(L("Copier l'adresse"))}</button></details>`
    :`<button type="button" class="btn ghost" disabled style="width:100%;margin-top:8px">${esc(L(w.err||"Préparation du raccourci…"))}</button>${w.err?`<button type="button" class="btn ghost" data-ncnew="1" style="width:100%;margin-top:8px">${esc(L("Réessayer"))}</button>`:""}`;
  const can=!!(im&&im.file&&navigator.canShare&&navigator.canShare({files:[im.file]})),cp=!!(im&&!can&&im.png&&window.ClipboardItem&&navigator.clipboard&&navigator.clipboard.write);
  const go=im?`<div class="aa-img"><img src="${esc(im.url)}" alt="${esc(L("Photo de ton plat"))}"><span class="small muted">${esc(L("La photo part avec le message : choisis Claude dans la liste de partage."))}</span></div>
      ${can?`<button type="button" class="btn" id="ncShare" style="width:100%;margin-top:8px">${esc(L("Envoyer la photo à Claude"))}</button>`:""}
      ${cp?`<button type="button" class="btn" id="ncImgCopy" style="width:100%;margin-top:8px">${esc(L("Copier la photo et ouvrir Claude"))}</button>`:""}
      <a class="btn ghost" href="${esc(im.url)}" download="assiette.jpg" style="width:100%;margin-top:8px">${esc(L("Enregistrer la photo"))}</a>`
    :kind?`<button type="button" class="btn" data-ncconv="1" id="ncGo" style="width:100%;margin-top:8px">${esc(L(kind==="proj"?"Ouvrir dans le projet":"Ouvrir la conversation"))} ${esc(L(CONV_NAME[t]))}</button>
      <div class="small muted" style="text-align:center;margin-top:4px">${esc(L(kind==="proj"?"Le message sera déjà écrit dans ton projet : il ne reste qu'à l'envoyer.":"Le message sera copié : colle-le dans la conversation."))}</div>`
    :`<a class="btn" href="${esc(AIS.claude.ask(convFirst(t,q)))}" target="_blank" rel="noopener" id="ncGo" style="width:100%;margin-top:8px">${esc(L("Ouvrir Claude"))}</a>`;
  b.innerHTML=`<p class="small muted">${esc(L(`Claude lit et écrit dans Sid'Compagnon par le connecteur ${SN}, puis le résultat arrive ici tout seul. Il ne voit jamais tes mots de passe, tes documents ni tes notes secrètes.`))}</p>
    ${q?`<div class="ai-prompt notr">${esc(q)}</div>`:""}
    ${go}
    ${q?`<button type="button" class="btn ghost" data-ncmsg="1" style="width:100%;margin-top:8px">${esc(L("Copier le message"))}</button>`:""}
    <button type="button" class="linkbtn" data-ncconvset="1" style="display:block;margin:10px auto 0">${esc(L(kind?"Changer la conversation":"Relier une conversation"))} ${esc(L(CONV_NAME[t]))}</button>
    <div class="ai-step" style="margin-top:14px"><b>${esc(L(`Raccourci du connecteur ${SN}`))}</b>${conn}</div>`}
// branché = une adresse de ce compte a déjà été utilisée par Claude (mcp_tokens.last_used), vérifié à chaque ouverture
async function ncCheck(){const w=ncW,u=acctUid();if(!$("ncSheet")||$("ncSheet").hidden){if(w.poll){clearInterval(w.poll);w.poll=null}return}
  if(!session||isTrial()){w.linked=false;ncRender();return}
  try{const r=await api(`/rest/v1/mcp_tokens?select=last_used${w.hash?`&hash=eq.${w.hash}`:""}&last_used=not.is.null&limit=1`,{token:await token()});
    if(ncW!==w||acctUid()!==u)return;const on=Array.isArray(r)&&r.length>0;
    if(on){if(w.poll){clearInterval(w.poll);w.poll=null}if(w.hash||!data.prefs.aiOk){data.prefs.aiOk=new Date().toISOString();data.prefs.ai="claude";save();renderAiCards()}w.hash="";w.url=""}
    const first=w.linked===null;w.linked=on;ncRender();if(first&&!on&&!w.url)ncNew()}catch(e){if(ncW===w&&w.linked===null){w.linked=false;ncRender();if(!w.url)ncNew()}}}
function ncOpen(prompt,topic,img){if(ncW.uid!==acctUid())ncReset();const el=ncSheet();topic=CONV_VIEW[topic]?topic:aiTopicOfView(data.ui.view);
  ncW.topic=topic;ncW.prompt=String(prompt||"")||ncDefaultPrompt(topic);ncW.img=null;el.hidden=false;
  if(img)ncImgPrep(ncW,img);
  if(ncW.url){ncRender();if(!ncW.poll)ncW.poll=setInterval(ncCheck,3000)}else{ncW.linked=null;ncRender();ncCheck()}}
// le bouton Claude du bandeau (même place dans les trois apps) et les liens « Demande à Claude »
document.addEventListener("click",e=>{const b=e.target.closest("[data-claude]");if(b){e.preventDefault();aiHandoff("",b.dataset.claude||aiTopicOfView(data.ui.view))}});
// à la déconnexion ou au changement de compte, la fenêtre et son raccourci sont oubliés
let ncLastUid=null;setInterval(()=>{const u=acctUid();if(ncLastUid!==null&&u!==ncLastUid){ncClose();ncReset()}ncLastUid=u},1000);
