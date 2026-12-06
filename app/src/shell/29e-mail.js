/* ---------- v88 : Sid'Mail (Gmail dans Sid'Journée) ----------
   Plan validé par Sid le 17 nov. 2026 ; contrat : docs/v88/contrat-mail.md.
   - Connexion Google sur l'appareil (Google Identity Services, jeton d'environ 1 h gardé en mémoire seulement :
     jamais dans data, localStorage ni Supabase). Aucun code secret client.
   - Liste fermée des appels Gmail (GM_ALLOW) : lister, lire l'en-tête, changer les étiquettes, mettre à la corbeille.
     JAMAIS d'envoi, de brouillon ni de suppression définitive : ces adresses ne sont pas dans la liste, donc refusées.
   - Spam, archive, important, corbeille : seulement après « Confirmer » dans #mailConfirm (toucher réel), avec la liste des mails.
   - v91 : plus aucune IA ne lit les mails (cadre Sid'Bot retiré à la demande de Sid). */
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
    callback:r=>{if(r&&r.error){gmErr=L(r.error==="access_denied"?"Google a refusé l'accès. Si Google a affiché « Accès bloqué », ta boîte n'est pas encore autorisée : fais une demande d'accès, puis réessaie quand elle est acceptée.":"Connexion refusée ou incomplète. Réessaie, et accepte l'accès à Gmail.");gmState=gmTok?"on":"off";renderMail();return}
      if(!r||!r.access_token||!String(r.scope||GM_SCOPE).includes("gmail.modify")){gmErr=L("Connexion refusée ou incomplète. Réessaie, et accepte l'accès à Gmail.");gmState=gmTok?"on":"off";renderMail();return}
      gmTok={t:r.access_token,exp:Date.now()+Math.max(60,+r.expires_in||3600)*1000};gmState="on";gmErr="";data.prefs.mailUsed=1;save();gmList()},
    error_callback:e=>{gmErr=L(e&&e.type==="popup_closed"?"Fenêtre Google fermée avant la fin. Si Google a affiché « Accès bloqué », ta boîte n'est pas encore autorisée : fais une demande d'accès, puis réessaie quand elle est acceptée.":"La fenêtre Google n'a pas pu s'ouvrir. Autorise les fenêtres pour Sid'Compagnon, puis réessaie.");renderMail()}});return gmTc})}
function gmConnect(){if(!mailConsentOk()){mailConsentAsk();return}
  if(!gmTc){gmErr="";gmPrepare().then(()=>{gmErr=L("Prêt : touche encore « Connecter ma boîte Gmail ».");renderMail()},()=>{gmErr=L("Google ne répond pas. Vérifie ta connexion internet.");renderMail()});return}
  gmTc.requestAccessToken({prompt:""})}
function gmDisconnect(){const t=gmTok&&gmTok.t;gmTok=null;gmItems=[];gmSel.clear();gmState="off";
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
// v91.1 (demande de Sid, validation Google) : les expéditeurs importants restent sur cet appareil (localStorage, par compte),
// jamais dans les données synchronisées : aucune donnée venue de Gmail n'est gardée sur nos serveurs. L'ancienne liste
// (data.prefs.mailVip, v88-v91) est reprise ici une fois, puis vidée dans le compte.
const mailVipKey=()=>"sidnote-mailvip-"+((session&&session.user&&session.user.id)||"anon");
function mailVip(){const k=mailVipKey();let l=ls.get(k);if(!Array.isArray(l))l=[];
  const old=data.prefs.mailVip;if(session&&session.user&&Array.isArray(old)&&old.length){for(const a of old)if(typeof a==="string"&&a&&!l.includes(a))l.push(a);ls.set(k,l);data.prefs.mailVip=[];save()}
  return l}
const mailVipSet=l=>ls.set(mailVipKey(),l);
setTimeout(()=>{try{mailVip()}catch(e){}},3000); // ancienne liste retirée du compte dès le démarrage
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
// --- v90 : Sid'Mail sur invitation (contrat memoire/Relais/contrat-acces-mail.md) ---
// Le verrou n'est qu'un confort d'écran : la vraie barrière reste la liste des utilisateurs de test de Google.
let maState={status:"unknown"},maBusy=false,maTry=false;
// déjà connecté une fois avec succès (data.prefs.mailUsed, v88) ou demande acceptée : jamais verrouillé ; maTry = « Mon adresse est déjà autorisée »
const maUnlocked=()=>maTry||maState.status==="approved"||!!data.prefs.mailUsed||data.prefs.mailAccess==="approved";
const MA_RE=/^[^\s@<>()",;:]{1,64}@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)+$/;
async function maCall(body){if(!session||isTrial())throw Error("ma:account");
  const jwt=body.action==="decide"?null:await token();
  const r=await fetch(SUPABASE_URL+"/functions/v1/mail-access",{method:"POST",headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",...(jwt?{Authorization:"Bearer "+jwt}:{})},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw Error("ma:"+(j&&j.error||r.status));return j}
async function maLoad(){if(!session||isTrial()){maState={status:"account"};renderMail();return}
  try{const j=await maCall({action:"status"});const was=maState.status;maState={status:String(j.status||"none"),gmail:j.gmail||"",at:j.requested_at||""};
    if(maState.status==="approved"&&data.prefs.mailAccess!=="approved"){data.prefs.mailAccess="approved";save();if(was==="pending"||data.prefs.mailAsked)toast(L("Ta demande est acceptée : tu peux connecter ta boîte Gmail."));delete data.prefs.mailAsked}}
  catch(e){if(maState.status==="unknown")maState={status:"error"}}
  renderMail()}
function maLockText(){const st=maState.status,d=maState.at?new Date(maState.at):null,ds=d&&!isNaN(+d)?d.toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"long"}):"";
  if(st==="pending")return `${L("Demande envoyée")}${ds?" · "+ds:""}${maState.gmail?` (${maState.gmail})`:""}. ${L("Tu reçois l'accès dès que l'adresse est ajoutée.")}`;
  if(st==="refused")return L("Ta dernière demande n'a pas été acceptée. Tu peux en envoyer une autre.");
  if(st==="account")return L("Crée un compte Sid'Compagnon (ou connecte-toi) pour demander l'accès.");
  if(st==="error")return L("Impossible de vérifier ton accès pour l'instant. Réessaie dans un moment.");
  if(st==="unknown")return L("Vérification de ton accès…");return ""}
function maOpen(){const i=$("mailAskIn"),em=String(session&&session.email||"").toLowerCase();i.value=maState.gmail||(/@(gmail|googlemail)\.com$/.test(em)?em:"");$("mailAskErr").hidden=true;$("mailAsk").hidden=false;setTimeout(()=>i.focus(),50)}
async function maSend(){if(maBusy)return;const v=$("mailAskIn").value.trim().toLowerCase(),err=$("mailAskErr");
  if(!MA_RE.test(v)||v.length>254){err.textContent=L("Vérifie l'adresse : elle doit ressembler à prenom.nom@gmail.com.");err.hidden=false;return}
  maBusy=true;$("mailAskOk").disabled=true;
  try{const j=await maCall({action:"request",gmail:v});maState={status:String(j.status||"pending"),gmail:v,at:new Date().toISOString()};data.prefs.mailAsked=1;save();$("mailAsk").hidden=true;toast(L("Demande envoyée à Sid."))}
  catch(e){const m=String(e.message);err.textContent=L(m==="ma:rate_limited"?"Une demande vient déjà de partir. Réessaie un peu plus tard.":m==="ma:already_approved"?"Ton accès est déjà accepté.":m==="ma:mail_unavailable"?"Ta demande est notée, mais le mail à Sid n'est peut-être pas parti. Tu pourras la renvoyer dans 10 minutes.":m==="ma:account"?"Crée un compte Sid'Compagnon (ou connecte-toi) pour demander l'accès.":"La demande n'a pas pu partir. Réessaie dans un moment.");err.hidden=false;if(m==="ma:already_approved"||m==="ma:mail_unavailable")maLoad()}
  maBusy=false;$("mailAskOk").disabled=false;renderMail()}
// --- accord (une fois) : ce qui part, où, et ce qui n'est jamais fait ---
const mailConsentOk=()=>!!(data.prefs.mailConsent&&data.prefs.mailConsent.v===1);
function mailConsentAsk(){$("mailConsent").hidden=false}
// --- affichage ---
function mailRowHtml(m,vip){const d=m.date?new Date(m.date):null,today0=new Date();today0.setHours(0,0,0,0);
  const when=d?(+d>=+today0?`${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`:d.toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"short"})):"";
  return `<div class="ml-row${m.unread?" unread":""}${vip?" vip":""}"><label class="ml-sel"><input type="checkbox" data-mlsel="${esc(m.id)}"${gmSel.has(m.id)?" checked":""}><span class="sr">${L("Choisir ce mail")}</span></label>`+
    `<a class="ml-open" href="https://mail.google.com/mail/u/0/#all/${encodeURIComponent(m.id)}" target="_blank" rel="noopener"><span class="ml-top"><b class="notr">${esc(m.from)}</b><time>${esc(when)}</time></span><span class="ml-sub notr">${esc(m.subject)}</span><span class="ml-snip notr">${esc(m.snippet)}</span></a>`+
    `<button type="button" class="ml-vip" data-mlvip="${esc(m.addr)}" aria-pressed="${vip}" aria-label="${L(vip?"Retirer des expéditeurs importants":"Ajouter aux expéditeurs importants")}">${IC(vip?"check":"plus")}<span>${L(vip?"Important":"Important ?")}</span></button></div>`}
function mailHead(){if(!gmOk())return L(gmState==="expired"?"Reconnecte ta boîte Gmail":"Gmail non connecté");const n=gmItems.filter(m=>m.unread).length;return n?`${n} ${L(n>1?"mails non lus":"mail non lu")}`:L("Aucun mail non lu")}
function renderMail(){const v=$("v-mail");if(!v)return;const on=gmOk();
  if(data.ui.view==="mail"){const e=$("vhead").querySelector(".elan-progress>span:first-child");if(e)e.textContent=mailHead()}
  $("mlOff").hidden=on;$("mlOn").hidden=!on;
  const lock=!on&&!maUnlocked();$("mlBackAsk").hidden=!(maTry&&!data.prefs.mailUsed&&maState.status!=="approved");$("mlLock").hidden=!lock;$("mlIntro").hidden=lock;if(lock){const t=maLockText();$("mlLockState").textContent=t;$("mlLockState").hidden=!t;const old=maState.status==="pending"&&Date.now()-(Date.parse(maState.at)||0)>10*60e3; // mail peut-être pas parti, ou lien expiré : on peut renvoyer (contrat, Codex)
    $("mlAsk").hidden=(maState.status==="pending"&&!old)||maState.status==="account"||maState.status==="unknown";$("mlAsk").textContent=L(maState.status==="refused"?"Refaire une demande":old?"Renvoyer la demande":"Demander l'accès");const ic=document.querySelector("#mlLock .ml-lock-ic");if(ic&&!ic.firstChild)ic.innerHTML=IC("lock")}
  $("mlConnect").textContent=L(gmState==="expired"?"Reconnecte ta boîte Gmail":"Connecter ma boîte Gmail");
  $("mlExpired").hidden=gmState!=="expired";$("mlErr").hidden=!gmErr;$("mlErr").textContent=gmErr;
  if(!on)return;
  const vip=new Set(mailVip()),list=gmSorted();
  $("mlQ").textContent=gmQuery?`${L("Recherche")} : ${gmQuery}`:L("Boîte de réception · 14 derniers jours");$("mlReset").hidden=!gmQuery;
  $("mlList").innerHTML=gmBusy&&!list.length?`<p class="muted ml-empty">${L("Lecture de ta boîte…")}</p>`:list.length?list.map(m=>mailRowHtml(m,vip.has(m.addr))).join(""):`<p class="muted ml-empty">${L("Aucun mail ici.")}</p>`;
  const k=list.filter(m=>gmSel.has(m.id)).length,all=/** @type {HTMLInputElement} */($("mlAll"));all.checked=!!list.length&&k===list.length;all.indeterminate=k>0&&k<list.length;all.disabled=!list.length;
  const n=gmSel.size;$("mlActs").hidden=!n;$("mlSelN").textContent=`${n} ${L(n>1?"mails choisis":"mail choisi")}`;
  $("mlBusy").hidden=!gmBusy}
/* ---------- événements ---------- */
$("v-mail").addEventListener("click",e=>{const t=e.target;let b;
  if(t.closest("#mlConnect"))return gmConnect();
  if(t.closest("#mlAsk"))return maOpen();
  if(t.closest("#mlHave")){maTry=true;renderMail();return}
  if(t.closest("#mlBackAsk")){maTry=false;renderMail();return}
  if(t.closest("#mlRefresh"))return gmList(gmQuery);
  if(t.closest("#mlReset"))return gmList("");
  if(t.closest("#mlLogout"))return gmDisconnect();
  if((b=t.closest("[data-mlvip]"))){const a=b.dataset.mlvip,l=mailVip();if(l.includes(a))mailVipSet(l.filter(x=>x!==a));else if(a){l.push(a);mailVipSet(l)}renderMail();return}
  if((b=t.closest("[data-mlmark]"))){if(e.isTrusted)gmMark([...gmSel],b.dataset.mlmark==="unread");return}
  if((b=t.closest("[data-mlact]")))return mailConfirmOpen(b.dataset.mlact,[...gmSel]);
});
$("v-mail").addEventListener("change",e=>{if(e.target.id==="mlAll"){if(/** @type {HTMLInputElement} */(e.target).checked)gmSorted().forEach(m=>gmSel.add(m.id));else gmSel.clear();renderMail();return}const c=e.target.closest("[data-mlsel]");if(!c)return;if(c.checked)gmSel.add(c.dataset.mlsel);else gmSel.delete(c.dataset.mlsel);renderMail()});
$("mlSearch").addEventListener("submit",e=>{e.preventDefault();const q=$("mlSearchIn").value.trim();gmList(q)});
// « Confirmer » : seul chemin vers une action sur les mails ; un clic simulé par un script (isTrusted faux) ne fait rien
$("mailConfirmOk").addEventListener("click",e=>{if(!e.isTrusted||!gmPending||Date.now()-gmPending.at>5*60e3)return;const p=gmPending;gmPending=null;$("mailConfirm").hidden=true;gmRun(p)});
$("mailConfirmNo").addEventListener("click",()=>{gmPending=null;$("mailConfirm").hidden=true});
$("mailConfirmClose").addEventListener("click",()=>{gmPending=null;$("mailConfirm").hidden=true});
$("mailConsentOk").addEventListener("click",()=>{data.prefs.mailConsent={v:1,at:new Date().toISOString()};save();$("mailConsent").hidden=true;gmPrepare().then(()=>{gmErr=L("Prêt : touche encore « Connecter ma boîte Gmail ».");renderMail()},()=>{})});
$("mailConsentNo").addEventListener("click",()=>{$("mailConsent").hidden=true});
$("mailAskForm").addEventListener("submit",e=>{e.preventDefault();maSend()});
$("mailAskClose").addEventListener("click",()=>{$("mailAsk").hidden=true});
// le jeton expire tout seul : au retour dans l'app, on le constate (message « Reconnecte ta boîte Gmail »)
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&gmTok&&!gmOk())gmExpire()});
