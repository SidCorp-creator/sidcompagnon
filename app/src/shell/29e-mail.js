/* ---------- v88 : Sid'Mail (Gmail dans Sid'Journée) ----------
   Plan validé par Sid le 17 nov. 2026 ; contrat : docs/v88/contrat-mail.md.
   - Connexion Google sur l'appareil (Google Identity Services, jeton d'environ 1 h gardé en mémoire seulement :
     jamais dans data, localStorage ni Supabase). Aucun code secret client.
   - Liste fermée des appels Gmail (GM_ALLOW) : lister, lire l'en-tête, changer les étiquettes, mettre à la corbeille.
     JAMAIS d'envoi, de brouillon ni de suppression définitive : ces adresses ne sont pas dans la liste, donc refusées.
   - Spam, archive, important, corbeille : seulement après « Confirmer » dans #mailConfirm (toucher réel), avec la liste des mails.
   - Sid'Bot : au plus 20 extraits {id, from, subject, date, snippet} par demande ; la discussion reste en mémoire (rien n'est gardé). */
const GM_CLIENT="135019766716-ber42vrda9ed3hrb7h0of1e5data5029.apps.googleusercontent.com";
const GM_SCOPE="https://www.googleapis.com/auth/gmail.modify";
const GM_BASE="https://gmail.googleapis.com/gmail/v1/users/me/";
const GM_ID=/^[A-Za-z0-9_-]{6,40}$/;
// la seule porte vers Gmail : méthode + chemin, rien d'autre ne passe
const GM_ALLOW=Object.freeze([
  ["GET",/^messages\?[A-Za-z0-9=&%._~+*:-]*$/],                                   // lister / chercher
  ["GET",/^messages\/[A-Za-z0-9_-]{6,40}\?format=metadata(&metadataHeaders=(From|Subject|Date))*$/], // en-tête + extrait
  ["POST",/^messages\/batchModify$/],                                                // étiquettes (spam, archive, important)
  ["POST",/^messages\/[A-Za-z0-9_-]{6,40}\/trash$/]]);                               // corbeille (récupérable 30 jours)
const GM_KINDS=Object.freeze({
  spam:{fr:"Signaler comme spam",add:["SPAM"],rem:["INBOX"]},
  archive:{fr:"Archiver",add:[],rem:["INBOX"]},
  important:{fr:"Marquer comme important",add:["IMPORTANT"],rem:[]},
  trash:{fr:"Mettre à la corbeille",trash:true}});
let gmTok=null,gmTc=null,gmState="off",gmItems=[],gmQuery="",gmBusy=false,gmErr="",gmSel=new Set(),gmPending=null;
let mbMsgs=[],mbBusy=false; // discussion Sid'Bot sur les mails : en mémoire seulement
const gmOk=()=>!!(gmTok&&gmTok.exp>Date.now()+30000);
function gmAllowed(method,path){return GM_ALLOW.some(r=>r[0]===method&&/** @type {RegExp} */(r[1]).test(path))}
async function gmFetch(method,path,body){
  if(!gmAllowed(method,path))throw Error("gm:forbidden");
  if(!gmOk()){gmExpire();throw Error("gm:auth")}
  const r=await fetch(GM_BASE+path,{method,headers:{Authorization:"Bearer "+gmTok.t,...(body?{"Content-Type":"application/json"}:{})},...(body?{body:JSON.stringify(body)}:{})});
  if(r.status===401||r.status===403&&/insufficient|scope/i.test(await r.clone().text().catch(()=>""))){gmExpire();throw Error("gm:auth")}
  if(!r.ok)throw Error("gm:"+r.status);
  return r.status===204?null:r.json()}
function gmExpire(){const was=!!gmTok;gmTok=null;if(was||gmState==="on")gmState="expired";renderMail()}
// --- connexion (le toucher sur « Connecter » ouvre la fenêtre Google : elle doit partir pendant le toucher) ---
function gmLoad(){return new Promise((res,rej)=>{const g=/** @type {any} */(window).google?.accounts?.oauth2;if(g)return res(g);
  let s=document.getElementById("gmGis");if(!s){s=document.createElement("script");s.id="gmGis";s.src="https://accounts.google.com/gsi/client";s.async=true;document.head.append(s)}
  s.addEventListener("load",()=>{const g2=/** @type {any} */(window).google?.accounts?.oauth2;g2?res(g2):rej(Error("gis"))});s.addEventListener("error",()=>rej(Error("gis")))})}
function gmPrepare(){if(gmTc)return Promise.resolve(gmTc);return gmLoad().then(g=>{gmTc=g.initTokenClient({client_id:GM_CLIENT,scope:GM_SCOPE,
    callback:r=>{if(r&&r.error){gmErr=L(r.error==="access_denied"?"Google a refusé l'accès. Si Google a affiché « Accès bloqué », ta boîte n'est pas encore autorisée : demande à Sid de l'ajouter, puis réessaie.":"Connexion refusée ou incomplète. Réessaie, et accepte l'accès à Gmail.");gmState=gmTok?"on":"off";renderMail();return}
      if(!r||!r.access_token||!String(r.scope||GM_SCOPE).includes("gmail.modify")){gmErr=L("Connexion refusée ou incomplète. Réessaie, et accepte l'accès à Gmail.");gmState=gmTok?"on":"off";renderMail();return}
      gmTok={t:r.access_token,exp:Date.now()+Math.max(60,+r.expires_in||3600)*1000};gmState="on";gmErr="";data.prefs.mailUsed=1;save();gmList()},
    error_callback:e=>{gmErr=L(e&&e.type==="popup_closed"?"Fenêtre Google fermée avant la fin. Si Google a affiché « Accès bloqué », ta boîte n'est pas encore autorisée : demande à Sid de l'ajouter, puis réessaie.":"La fenêtre Google n'a pas pu s'ouvrir. Autorise les fenêtres pour Sid'Compagnon, puis réessaie.");renderMail()}});return gmTc})}
function gmConnect(){if(!mailConsentOk()){mailConsentAsk();return}
  if(!gmTc){gmErr="";gmPrepare().then(()=>{gmErr=L("Prêt : touche encore « Connecter ma boîte Gmail ».");renderMail()},()=>{gmErr=L("Google ne répond pas. Vérifie ta connexion internet.");renderMail()});return}
  gmTc.requestAccessToken({prompt:""})}
function gmDisconnect(){const t=gmTok&&gmTok.t;gmTok=null;gmItems=[];gmSel.clear();mbMsgs=[];gmState="off";
  try{const g=/** @type {any} */(window).google;if(t&&g&&g.accounts.oauth2.revoke)g.accounts.oauth2.revoke(t,()=>{})}catch(e){}renderMail();toast(L("Boîte Gmail déconnectée de cet appareil"))}
// --- lecture ---
const gmHdr=(m,k)=>{const h=((m.payload&&m.payload.headers)||[]).find(x=>String(x.name).toLowerCase()===k.toLowerCase());return h?String(h.value):""};
function gmFrom(v){const m=String(v).match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);return m?{name:m[1].trim()||m[2],addr:m[2].trim().toLowerCase()}:{name:String(v).trim(),addr:String(v).trim().toLowerCase()}}
async function gmList(q){if(!gmOk()){gmExpire();return}gmBusy=true;gmQuery=typeof q==="string"?q.slice(0,200):"";renderMail();
  try{const qs=new URLSearchParams({maxResults:"20",q:gmQuery||"in:inbox newer_than:14d"}).toString();
    const j=await gmFetch("GET","messages?"+qs),ids=((j&&j.messages)||[]).map(x=>x.id).filter(id=>GM_ID.test(id)).slice(0,20);
    const got=await Promise.all(ids.map(id=>gmFetch("GET",`messages/${id}?format=metadata&metadataHeaders=From&metadataHeaders=Subject&metadataHeaders=Date`).catch(e=>{if(e.message==="gm:auth")throw e;return null})));
    gmItems=got.filter(Boolean).map(m=>{const f=gmFrom(gmHdr(m,"From"));return {id:m.id,from:f.name.slice(0,120),addr:f.addr.slice(0,200),subject:gmHdr(m,"Subject").slice(0,300)||L("(sans objet)"),
      date:+m.internalDate||Date.parse(gmHdr(m,"Date"))||0,snippet:String(m.snippet||"").replace(/\s+/g," ").slice(0,300),unread:(m.labelIds||[]).includes("UNREAD"),imp:(m.labelIds||[]).includes("IMPORTANT")}});
    gmSel=new Set([...gmSel].filter(id=>gmItems.some(x=>x.id===id)));gmErr=""}
  catch(e){if(e.message!=="gm:auth")gmErr=L("Impossible de lire ta boîte pour l'instant. Réessaie dans un moment.")}
  gmBusy=false;renderMail()}
const mailVip=()=>Array.isArray(data.prefs.mailVip)?data.prefs.mailVip:(data.prefs.mailVip=[]);
const gmSorted=()=>{const v=new Set(mailVip());return [...gmItems].sort((a,b)=>(+v.has(b.addr))-(+v.has(a.addr))||b.date-a.date)};
// --- actions : uniquement par la fenêtre de confirmation ---
function mailConfirmOpen(kind,ids){const k=GM_KINDS[kind];if(!k)return;ids=[...new Set(ids)].filter(id=>gmItems.some(x=>x.id===id));if(!ids.length){toast(L("Ces mails ne sont plus dans la liste."));return}
  gmPending={kind,ids,at:Date.now()};$("mailConfirmTitle").textContent=L(k.fr)+" ?";
  $("mailConfirmList").innerHTML=ids.map(id=>{const m=gmItems.find(x=>x.id===id);return `<li><b class="notr">${esc(m.from)}</b><span class="notr">${esc(m.subject)}</span></li>`}).join("");
  $("mailConfirmNote").textContent=L(kind==="trash"?"Les mails restent 30 jours dans la corbeille de Gmail. Rien n'est supprimé définitivement.":kind==="spam"?"Les mails partent dans le dossier Spam de Gmail. Tu peux les en sortir depuis Gmail.":"Tu peux annuler ce changement depuis Gmail.");
  $("mailConfirmOk").textContent=`${L("Confirmer")} (${ids.length})`;$("mailConfirm").hidden=false}
// gmRun n'est appelé QUE par le toucher réel sur « Confirmer » (voir l'écouteur de #mailConfirmOk) ; test : tests/mail.test.cjs
async function gmRun(p){const k=p&&GM_KINDS[p.kind];if(!k||!p.ids.length)return;gmBusy=true;renderMail();let done=0;
  try{if(k.trash){for(const id of p.ids){await gmFetch("POST",`messages/${id}/trash`);done++}}
    else{await gmFetch("POST","messages/batchModify",{ids:p.ids,addLabelIds:k.add,removeLabelIds:k.rem});done=p.ids.length}
    toast(`${L(k.fr)} : ${done} ${L(done>1?"mails":"mail")}`)}
  catch(e){if(e.message!=="gm:auth")toast(L("Gmail a refusé l'action. Rien d'autre n'a été changé."))}
  gmSel.clear();gmBusy=false;if(gmOk())await gmList(gmQuery);else renderMail()}
// lu / non lu (v89) : seulement l'étiquette UNREAD, réversible, sans fenêtre de confirmation ; appelé uniquement par un vrai toucher (écouteur ci-dessous)
async function gmMark(ids,unread){ids=[...new Set(ids)].filter(id=>gmItems.some(x=>x.id===id));if(!ids.length||gmBusy)return;if(!gmOk()){gmExpire();return}gmBusy=true;renderMail();
  try{await gmFetch("POST","messages/batchModify",{ids,addLabelIds:unread?["UNREAD"]:[],removeLabelIds:unread?[]:["UNREAD"]});
    for(const m of gmItems)if(ids.includes(m.id))m.unread=unread;ids.forEach(id=>gmSel.delete(id));toast(`${L(unread?"Marqué non lu":"Marqué lu")} : ${ids.length} ${L(ids.length>1?"mails":"mail")}`)}
  catch(e){if(e.message!=="gm:auth")toast(L("Gmail a refusé l'action. Rien d'autre n'a été changé."))}
  gmBusy=false;renderMail()}
// --- accord (une fois) : ce qui part, où, et ce qui n'est jamais fait ---
const mailConsentOk=()=>!!(data.prefs.mailConsent&&data.prefs.mailConsent.v===1);
function mailConsentAsk(){$("mailConsent").hidden=false}
// --- Sid'Bot dans l'onglet Mails (discussion en mémoire, jamais enregistrée) ---
function mbCtx(){return {today:iso(today()),mail:{items:gmSorted().slice(0,20).map(m=>({id:m.id,from:(m.from+(m.addr&&m.addr!==m.from?` <${m.addr}>`:"")).slice(0,320),subject:m.subject,date:m.date?new Date(m.date).toISOString().slice(0,16):"",snippet:m.snippet})),...(gmQuery?{query:gmQuery}:{})}}}
function mbActs(list){const ids=new Set(gmItems.map(x=>x.id));return (Array.isArray(list)?list:[]).map(a=>{if(!a||typeof a!=="object"||!a.payload)return null;const t=String(a.type||"");
  if(t==="mail_search"&&typeof a.payload.q==="string"&&a.payload.q.trim())return {type:t,q:a.payload.q.trim().slice(0,200)};
  const kind=t.startsWith("mail_")?t.slice(5):"";if(!GM_KINDS[kind]||!Array.isArray(a.payload.ids))return null;const keep=a.payload.ids.filter(id=>ids.has(id));return keep.length?{type:t,kind,ids:keep}:null}).filter(Boolean).slice(0,4)}
async function mbSend(text,auto){if(mbBusy||!text||!gmOk()){if(!gmOk())gmExpire();return}if(!session||isTrial()){toast(L("Sid'Bot demande un compte connecté."));return}
  if(!auto)mbMsgs.push({role:"user",content:text.slice(0,2000)});mbBusy=true;renderMail();
  try{const jwt=await token(),hist=mbMsgs.filter(m=>m.role==="user"||m.role==="assistant").slice(-6).map(m=>({role:m.role,content:String(m.content).slice(0,3000)}));
    const r=await fetch(SUPABASE_URL+"/functions/v1/sidbot",{method:"POST",headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",Authorization:"Bearer "+jwt},
      body:JSON.stringify({app:"journee",task:"chat",locale:LANG==="en"?"en":"fr",messages:hist,context:mbCtx()})});
    let j=null;try{j=await r.json()}catch(e){}
    if(!r.ok||!j||j.error){mbMsgs.push({role:"error",content:SB_ERR[(j&&j.error)||(r.status===429?"rate":"unavailable")]||SB_ERR.unavailable});mbBusy=false;renderMail();return}
    const acts=mbActs(j.actions),search=acts.find(a=>a.type==="mail_search");
    mbMsgs.push({role:"assistant",content:String(j.reply||"").slice(0,4000),acts:acts.filter(a=>a.type!=="mail_search")});mbBusy=false;
    if(search&&!auto){mbMsgs.push({role:"note",content:`${L("Recherche dans Gmail")} : ${search.q}`});await gmList(search.q);if(gmOk())return mbSend(text,true)}
    renderMail()}
  catch(e){mbMsgs.push({role:"error",content:SB_ERR.unavailable});mbBusy=false;renderMail()}}
// --- affichage ---
function mailRowHtml(m,vip){const d=m.date?new Date(m.date):null,today0=new Date();today0.setHours(0,0,0,0);
  const when=d?(+d>=+today0?`${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`:d.toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"short"})):"";
  return `<div class="ml-row${m.unread?" unread":""}${vip?" vip":""}"><label class="ml-sel"><input type="checkbox" data-mlsel="${esc(m.id)}"${gmSel.has(m.id)?" checked":""}><span class="sr">${L("Choisir ce mail")}</span></label>`+
    `<a class="ml-open" href="https://mail.google.com/mail/u/0/#all/${encodeURIComponent(m.id)}" target="_blank" rel="noopener"><span class="ml-top"><b class="notr">${esc(m.from)}</b><time>${esc(when)}</time></span><span class="ml-sub notr">${esc(m.subject)}</span><span class="ml-snip notr">${esc(m.snippet)}</span></a>`+
    `<button type="button" class="ml-vip" data-mlvip="${esc(m.addr)}" aria-pressed="${vip}" aria-label="${L(vip?"Retirer des expéditeurs importants":"Ajouter aux expéditeurs importants")}">${IC(vip?"check":"plus")}<span>${L(vip?"Important":"Important ?")}</span></button></div>`}
function mbHtml(){return mbMsgs.map((m,i)=>m.role==="user"?`<div class="mb-msg me notr">${esc(m.content)}</div>`:m.role==="note"?`<div class="mb-note">${esc(m.content)}</div>`:m.role==="error"?`<div class="mb-msg err" role="alert">${esc(m.content)}</div>`:
  `<div class="mb-msg bot"><div class="notr">${esc(m.content).replace(/\n/g,"<br>")}</div>${(m.acts||[]).map((a,k)=>`<button type="button" class="btn ghost mb-act" data-mbact="${i}:${k}">${L(GM_KINDS[a.kind].fr)} (${a.ids.length})</button>`).join("")}</div>`).join("")}
function mailHead(){if(!gmOk())return L(gmState==="expired"?"Reconnecte ta boîte Gmail":"Gmail non connecté");const n=gmItems.filter(m=>m.unread).length;return n?`${n} ${L(n>1?"mails non lus":"mail non lu")}`:L("Aucun mail non lu")}
function renderMail(){const v=$("v-mail");if(!v)return;const on=gmOk();
  if(data.ui.view==="mail"){const e=$("vhead").querySelector(".elan-progress>span:first-child");if(e)e.textContent=mailHead()}
  $("mlOff").hidden=on;$("mlOn").hidden=!on;
  $("mlConnect").textContent=L(gmState==="expired"?"Reconnecte ta boîte Gmail":"Connecter ma boîte Gmail");
  $("mlExpired").hidden=gmState!=="expired";$("mlErr").hidden=!gmErr;$("mlErr").textContent=gmErr;
  if(!on)return;
  const vip=new Set(mailVip()),list=gmSorted();
  $("mlQ").textContent=gmQuery?`${L("Recherche")} : ${gmQuery}`:L("Boîte de réception · 14 derniers jours");$("mlReset").hidden=!gmQuery;
  $("mlList").innerHTML=gmBusy&&!list.length?`<p class="muted ml-empty">${L("Lecture de ta boîte…")}</p>`:list.length?list.map(m=>mailRowHtml(m,vip.has(m.addr))).join(""):`<p class="muted ml-empty">${L("Aucun mail ici.")}</p>`;
  const k=list.filter(m=>gmSel.has(m.id)).length,all=/** @type {HTMLInputElement} */($("mlAll"));all.checked=!!list.length&&k===list.length;all.indeterminate=k>0&&k<list.length;all.disabled=!list.length;
  const n=gmSel.size;$("mlActs").hidden=!n;$("mlSelN").textContent=`${n} ${L(n>1?"mails choisis":"mail choisi")}`;
  $("mbLog").innerHTML=mbHtml();$("mbSend").disabled=mbBusy;$("mbBusy").hidden=!mbBusy;$("mlBusy").hidden=!gmBusy}
/* ---------- événements ---------- */
$("v-mail").addEventListener("click",e=>{const t=e.target;let b;
  if(t.closest("#mlConnect"))return gmConnect();
  if(t.closest("#mlRefresh"))return gmList(gmQuery);
  if(t.closest("#mlReset"))return gmList("");
  if(t.closest("#mlLogout"))return gmDisconnect();
  if((b=t.closest("[data-mlvip]"))){const a=b.dataset.mlvip,l=mailVip();if(l.includes(a))data.prefs.mailVip=l.filter(x=>x!==a);else if(a)l.push(a);save();renderMail();return}
  if((b=t.closest("[data-mlmark]"))){if(e.isTrusted)gmMark([...gmSel],b.dataset.mlmark==="unread");return}
  if((b=t.closest("[data-mlact]")))return mailConfirmOpen(b.dataset.mlact,[...gmSel]);
  if((b=t.closest("[data-mbact]"))){const [i,k]=b.dataset.mbact.split(":").map(Number),a=mbMsgs[i]&&mbMsgs[i].acts&&mbMsgs[i].acts[k];if(a)mailConfirmOpen(a.kind,a.ids);return}});
$("v-mail").addEventListener("change",e=>{if(e.target.id==="mlAll"){if(/** @type {HTMLInputElement} */(e.target).checked)gmSorted().forEach(m=>gmSel.add(m.id));else gmSel.clear();renderMail();return}const c=e.target.closest("[data-mlsel]");if(!c)return;if(c.checked)gmSel.add(c.dataset.mlsel);else gmSel.delete(c.dataset.mlsel);renderMail()});
$("mlSearch").addEventListener("submit",e=>{e.preventDefault();const q=$("mlSearchIn").value.trim();gmList(q)});
$("mbForm").addEventListener("submit",e=>{e.preventDefault();const i=$("mbIn"),t=i.value.trim();if(!t)return;i.value="";mbSend(t)});
// « Confirmer » : seul chemin vers une action sur les mails ; un clic simulé par un script (isTrusted faux) ne fait rien
$("mailConfirmOk").addEventListener("click",e=>{if(!e.isTrusted||!gmPending||Date.now()-gmPending.at>5*60e3)return;const p=gmPending;gmPending=null;$("mailConfirm").hidden=true;gmRun(p)});
$("mailConfirmNo").addEventListener("click",()=>{gmPending=null;$("mailConfirm").hidden=true});
$("mailConfirmClose").addEventListener("click",()=>{gmPending=null;$("mailConfirm").hidden=true});
$("mailConsentOk").addEventListener("click",()=>{data.prefs.mailConsent={v:1,at:new Date().toISOString()};save();$("mailConsent").hidden=true;gmPrepare().then(()=>{gmErr=L("Prêt : touche encore « Connecter ma boîte Gmail ».");renderMail()},()=>{})});
$("mailConsentNo").addEventListener("click",()=>{$("mailConsent").hidden=true});
// le jeton expire tout seul : au retour dans l'app, on le constate (message « Reconnecte ta boîte Gmail »)
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&gmTok&&!gmOk())gmExpire()});
