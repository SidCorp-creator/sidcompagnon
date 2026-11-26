// Fichier généré à partir de app/src/shell/ (npm run build dans app/) : ne pas modifier ici.
// v43 : l'app s'ouvre toujours en haut d'Aujourd'hui. Le navigateur ne doit pas restaurer l'ancien défilement,
// et tant que la personne n'a pas touché l'écran, on remet en haut après chaque étape asynchrone (animation, polices, synchro).
try{history.scrollRestoration="manual"}catch(e){}
let bootFresh=true;
["wheel","touchstart","keydown","pointerdown"].forEach(t=>addEventListener(t,()=>{bootFresh=false},{once:true,passive:true}));
function bootTop(){if(bootFresh&&typeof data!=="undefined"&&data.ui&&data.ui.view==="home")window.scrollTo(0,0)}
/* ---------- icônes au trait (v24, style Graphite : plus aucun émoji dans l'interface) ---------- */
const ICS={
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v6h16v-6"/>',
  rest:'<path d="M9 2h6M12 6v6l3 2M19 5l2 2M21 14a9 9 0 1 1-18 0 9 9 0 0 1 18 0"/>',
  tick:'<path d="m5 12 4 4L19 6"/>',
  help:'<path d="M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3v.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0"/>',
  copy:'<path d="M9 5H5v14h10v-4M9 3h10v12H9z"/>',
  arrowup:'<path d="M12 19V5m-6 6 6-6 6 6"/>',
  chevleft:'<path d="m15 6-6 6 6 6"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  minus:'<path d="M5 12h14"/>',
  refresh:'<path d="M20 11a8 8 0 1 0-2 6M20 4v7h-7"/>',
  check:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8 12 3 3 5-6"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  message:'<path d="M5 5h14v11H9l-4 4V5z"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  bell:'<path d="M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3H4a4 4 0 0 0 2-3v-3a7 7 0 0 1 4-6"/><path d="M9 17v1a3 3 0 0 0 6 0v-1"/>',
  calendar:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/>',
  utensils:'<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2 1.5-3 4-3 8h3"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M5 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/>',
  camera:'<path d="M5 7h1a2 2 0 0 0 2-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1a2 2 0 0 0 2 2h1a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2"/><circle cx="12" cy="13" r="3"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M9 21h6"/>',
  lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
  trendup:'<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  trenddown:'<path d="M3 7l6 6 4-4 8 8"/><path d="M21 10v7h-7"/>',
  equal:'<path d="M5 9h14M5 15h14"/>',
  flame:'<path d="M12 21c3.9 0 7-2.9 7-6.8 0-3.6-2.6-5.8-4-8.7-1.6 1.6-2.6 3.5-2.6 5.5-1.1-.8-1.9-2.2-2-3.8C7.6 9 5 11.6 5 14.2 5 18.1 8.1 21 12 21z"/>',
  target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".6"/>',
  leaf:'<path d="M5 21c.5-4.5 2.5-8 7-10"/><path d="M9 18c6.2 0 10.5-3.3 11-12V4h-4c-7 0-11 4-11 9 0 1.8.4 3.3 1 5"/>',
  sunrise:'<path d="M3 17h18M6 21h12M7 13a5 5 0 0 1 10 0M12 4v3M4.6 8.6l1.4 1.4M19.4 8.6 18 10"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M5.6 5.6 7 7M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  moon:'<path d="M12 3a7 7 0 1 0 9 9 8 8 0 1 1-9-9"/>',
  apple:'<path d="M12 7.5c-1.7-1.4-5.4-1.4-6.4 2.3-1 3.7 1.4 8.9 3.7 9.9 1 .4 1.5-.3 2.7-.3s1.7.7 2.7.3c2.3-1 4.7-6.2 3.7-9.9-1-3.7-4.7-3.7-6.4-2.3z"/><path d="M12 7.5c0-2 .9-3.4 2.9-4"/>',
  book:'<path d="M4 19V5a2 2 0 0 1 2-2h14v14H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h14v-4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  activity:'<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  bolt:'<path d="M13 3 4 14h7l-1 7 9-11h-7z"/>',
  alert:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  folder:'<path d="M4 5h5l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1"/>',
  file:'<path d="M14 3v5h5"/><path d="M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2"/>',
  database:'<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  grad:'<path d="M22 9 12 4 2 9l10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
  trash:'<path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>'};
// T16 E : petites icônes au trait dessinées en CSS (masque), pour remplacer les caractères ✓ ↻ ‹ ›.
const GI=n=>`<span class="gi gi-${n}" aria-hidden="true"></span>`;
const IC=n=>ICS[n]?`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICS[n]}</svg>`:"";
// initiales d'un plat à la place de l'émoji : « Poulet riz » → « PR »
const mono=s=>{const w=String(s||"").normalize("NFC").split(/[\s,'’-]+/).filter(x=>x&&/^\p{L}/u.test(x)&&!/^(de|du|des|la|le|les|au|aux|et|à|a|en|of|the|and|with|avec)$/i.test(x));return (w.length?w.slice(0,2).map(x=>x[0]).join(""):"·").toUpperCase()};
const hydrateIcons=root=>(root||document).querySelectorAll("i.ic[data-i]").forEach(e=>{if(!e.firstChild)e.innerHTML=IC(e.dataset.i)});
/* ---------- données de départ ---------- */
const CATS={"Événement":"--c-event","Cours":"--c-cours","Stage":"--c-stage","Mémoire":"--c-memoire","Perso":"--c-perso"};
const PALETTE=["--c-event","--c-cours","--c-stage","--c-memoire","--c-perso","--x1","--x2","--x3","--x4","--x5","--x6"];
const STATUSES=["à faire","en cours","fait"];
const MO=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."];
const MOL=["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];

/* ---------- compte & synchronisation ---------- */
const SUPABASE_URL="https://eloeoaidgbkygazwjwiu.supabase.co";
const SUPABASE_KEY="sb_publishable_IpzPmZmRdVxkOjSBOLNtGw_40TsVfSg";
const CONFIGURED=!SUPABASE_URL.startsWith("__");
const SESSION_KEY="sidnote-session",LAST_KEY="sidnote-last-user",EMAIL_DOMAIN="sidnote.netlify.app";
const cacheKey=uid=>"sidnote-u-"+uid;
const ls={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},
          set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}},
          del(k){try{localStorage.removeItem(k)}catch(e){}}};
/* ---------- traductions : tables DICT / PATS (anglais) dans i18n.js ; v76 : le néerlandais est retiré ---------- */
let LANG=null; // fixé plus bas, une fois les données chargées
const L=x=>LANG&&LANG!=="fr"&&DICT[x]!==undefined?DICT[x]:x;
const defaultUI=()=>({view:"plan",filter:"Toutes",doneOpen:false,pausedOpen:true});
const blank=()=>({todos:[],tasks:[],courses:[],types:[{name:"Événement",c:"--c-event"},{name:"Perso",c:"--c-perso"}],ui:defaultUI()});
let session=ls.get(SESSION_KEY);
let cache=session?ls.get(cacheKey(session.user.id)):null;
if(session&&!cache){session=null;ls.del(SESSION_KEY)}
const TEST_EMAILS=["test@sidcorp.app"]; // compte test : remis à zéro à chaque connexion
const ssGet=k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},ssSet=(k,v)=>{try{sessionStorage.setItem(k,v)}catch(e){}};
// « Rester connecté » décoché : la session s'arrête quand l'app est fermée
const ephExpired=!!(session&&session.eph&&!ssGet("sidnote-alive"));
if(session&&!ephExpired)ssSet("sidnote-alive","1");
let data=/** @type {any} */(cache?cache.data:blank());
if(cache&&!("base" in cache)){cache.base="";cache.dirty=true;ls.set(cacheKey(session.user.id),cache)}
data.ui=data.ui||defaultUI();
if(!Array.isArray(data.types))data.types=Object.entries(CATS).map(([name,c])=>({name,c}));
if(!Array.isArray(data.courses))data.courses=[];
if(!Array.isArray(data.todos))data.todos=[];
if(!Array.isArray(data.tasks))data.tasks=[];
if(!Array.isArray(data.todoCats))data.todoCats=[];
if(!Array.isArray(data.docs))data.docs=[];
if(!Array.isArray(data.notes))data.notes=[];
if(!Array.isArray(data.pwds))data.pwds=[];
LANG=(data.prefs&&data.prefs.lang)||ls.get("sidnote-lang")||"fr";if(session)ls.set("sidnote-lang",LANG);
// v76 : FR et EN seulement. Une préférence néerlandaise (ou inconnue) revient au français, et on l'enregistre pour ne plus la relire.
if(!["fr","en"].includes(LANG)){LANG="fr";ls.set("sidnote-lang","fr");if(data.prefs&&data.prefs.lang&&data.prefs.lang!=="fr"){data.prefs.lang="fr"}}
const TABS=[["plan","Agenda"],["todo","Tâches"],["lists","Listes"],["notes","Notes"],["pomo","Focus"],["time","Temps"],["mail","Mails"],["muscu","Musculation"],["nutri","Nutrition"],["graph","Graphiques"],["app","Appli"]];
data.prefs=data.prefs||{};data.prefs.tabs=data.prefs.tabs||{plan:true,todo:true,pomo:true,app:true};

function save(){
  if(!session)return;
  msClockRead();
  cache={data,rev:new Date().toISOString(),base:cache&&cache.base,dirty:true};if(pushing)pendingEdit=true;
  if(!ls.set(cacheKey(session.user.id),cache))toast("Enregistrement impossible sur cet appareil");
  schedulePush();
}
function saveUI(){if(session&&cache){msClockRead();cache.data=data;ls.set(cacheKey(session.user.id),cache)}} // préférences d'affichage : pas de synchro
const forServer=d=>{const c={...d};delete c.ui;return c};
// v61 (#3, coquille étape 3) : appels au serveur, session et écriture synchronisée en TypeScript (app/src/core/sync.ts, window.SCCore.sync) ;
// l'ancien code reste en secours (core.js absent, window.__noCore)
const CS=()=>window.SCCore&&window.SCCore.sync&&!window.__noCore?window.SCCore.sync:null;
let coreApi=null;
async function api(path,opt={}){if(CS()){coreApi=coreApi||CS().createApi(SUPABASE_URL,SUPABASE_KEY);return coreApi(path,opt)}return apiOld(path,opt)}
/** @param {string} path @param {{method?:string,body?:any,token?:string,headers?:any}} [o] */
async function apiOld(path,{method="GET",body,token,headers={}}={}){
  const r=await fetch(SUPABASE_URL+path,{method,headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",...(token?{Authorization:"Bearer "+token}:{}),...headers},body:body?JSON.stringify(body):undefined});
  const txt=await r.text();let j=null;try{j=txt?JSON.parse(txt):null}catch(e){}
  if(!r.ok){const err=new Error((j&&(j.msg||j.message||j.error_description||j.error))||("Erreur "+r.status));err.status=r.status;err.code=j&&(j.error_code||j.code);throw err}
  return j;
}
// v37 : les erreurs de l'app sont envoyées (table client_errors, lisible seulement dans le tableau de bord Supabase) :
// au plus 5 par ouverture, sans doublon, jamais en mode essai ni sans connexion. Aucun contenu de l'utilisateur, juste le message technique.
const APP_V="90";const errSent=new Set();
function reportErr(msg,stack){try{
  msg=String(msg||"").slice(0,500);if(!msg||errSent.has(msg)||errSent.size>=5||!session||session.trial||!navigator.onLine||!CONFIGURED)return;errSent.add(msg);
  token().then(t=>api("/rest/v1/client_errors",{method:"POST",token:t,headers:{Prefer:"return=minimal"},
    body:{user_id:session.user.id,version:APP_V,msg,stack:String(stack||"").slice(0,2000),url:(data.ui&&data.ui.view)||"",ua:navigator.userAgent.slice(0,200)}})).catch(()=>{})}catch(e){}}
addEventListener("error",e=>{if(e.message)reportErr(e.message,e.error&&e.error.stack)});
addEventListener("unhandledrejection",e=>{const r=e.reason;if(r&&(r.trial||r instanceof TypeError&&!navigator.onLine))return;reportErr(r&&r.message||String(r),r&&r.stack)});
// v32 : fonctions réservées (ex. Nutrition), décidées par le serveur dans app_metadata.features
const userFeat=u=>u&&u.app_metadata&&Array.isArray(u.app_metadata.features)?u.app_metadata.features.map(String):null;
function storeSession(j,name){
  if(CS()){session=CS().sessionFrom(j,name,session);ls.set(SESSION_KEY,session);return}
  session={access_token:j.access_token,refresh_token:j.refresh_token,
    expires_at:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),user:{id:j.user.id},name,
    email:(j.user&&j.user.email)||(session&&session.email)||"",eph:!!(session&&session.eph),
    feat:userFeat(j.user)||(session&&session.feat)||[]};
  ls.set(SESSION_KEY,session);
}
// v34 : mode essai sans compte : tout reste sur l'appareil (pas de serveur), puis « Créer mon compte » emporte les données
const TRIAL_ID="essai",isTrial=()=>!!(session&&session.trial);
function startTrial(){session={trial:true,user:{id:TRIAL_ID},name:L("Invité"),email:"",feat:[],eph:false};ls.set(SESSION_KEY,session);ls.del("sidnote-trial-carry");
  if(!ls.get(cacheKey(TRIAL_ID)))ls.set(cacheKey(TRIAL_ID),{data:blank(),rev:new Date().toISOString(),dirty:true}); // une session sans données locales serait effacée au démarrage
  location.reload()}
// « Créer mon compte » depuis l'essai : on revient à l'écran de connexion, les données de l'essai seront reprises (finishLogin)
function trialToAccount(){ls.set("sidnote-trial-carry",1);ls.del(SESSION_KEY);location.reload()}
// copie des fichiers de l'appareil (documents, photos) de l'essai vers le vrai compte
async function idbRekey(from,to){try{const db=await idb.open();const all=await new Promise((res,rej)=>{const out=[],tx=db.transaction("files","readonly");
  tx.objectStore("files").openCursor().onsuccess=e=>{const c=e.target.result;if(!c){res(out);return}if(String(c.key).startsWith(from+":"))out.push([c.key,c.value]);c.continue()};tx.onerror=rej});
  for(const [k,v] of all){await idb.put(to+String(k).slice(from.length),v);await idb.del(k)}}catch(e){}}
async function token(){
  if(isTrial())throw Object.assign(new Error(L("Mode essai : crée ton compte pour utiliser cette fonction.")),{trial:true});
  if(session.expires_at-60>Date.now()/1000)return session.access_token;
  try{const j=await api("/auth/v1/token?grant_type=refresh_token",{method:"POST",body:{refresh_token:session.refresh_token}});
    storeSession(j,session.name);return session.access_token}
  catch(e){if(e.status===400||e.status===401)endSession("Ta session a expiré, reconnecte-toi.",true);throw e}
}
let pushTimer=null,pushing=false;
function tomb(id){if(!id)return;data.del=data.del||{};data.del[id]=Date.now()}
// v44.6 : fusion « à 3 voies ». L'appareil garde la dernière version du serveur qu'il connaît (sa « base », sidnote-base-<uid>).
// Avant, à la synchro, la copie de l'appareil gagnait toujours (tâches, activités, réglages, programme…) : un appareil resté
// sur une vieille copie (iPhone, Mac, ou une app fermée avant l'envoi) remettait en ligne ce qui avait été modifié ou supprimé
// ailleurs (autre appareil, Claude). Maintenant, la copie de l'appareil ne gagne que pour ce qu'elle a vraiment changé depuis
// la base ; ce qui n'a pas bougé ici prend la version du serveur, et ce qui a disparu du serveur disparaît ici aussi.
const baseKey=u=>"sidnote-base-"+u;
function baseGet(uidv,at){const b=at&&ls.get(baseKey(uidv));return b&&b.at===at?b.data:null} // seulement si elle correspond à la version connue
function baseSet(uidv,at,d){if(!at||!d)return;if(!ls.set(baseKey(uidv),{at,data:d}))ls.del(baseKey(uidv))}
const jeq=(a,b)=>a===b||JSON.stringify(a)===JSON.stringify(b);
const isObj=x=>!!x&&typeof x==="object"&&!Array.isArray(x);
const idList=x=>Array.isArray(x)&&x.length>0&&x.every(e=>isObj(e)&&e.id!==undefined&&e.id!==null);
const M3_ATOM=new Set(["plan","profile","menu","vault","docVault","noteVault","muscuClock","timeRun","phx","grp","consent"]); // gardés d'un bloc (jamais mélangés champ par champ)
const m3pick=(l,r)=>{const t=x=>isObj(x)?(+x.upd||+x.at||Date.parse(x.createdAt)||0):0;return t(r)>t(l)?r:l}; // changé des deux côtés : le plus récent, sinon cet appareil
function merge3(b,l,r,key){
  if(key==="timeRun"&&isObj(l)&&isObj(r))return (+r.upd||0)>(+l.upd||0)||((+r.upd||0)===(+l.upd||0)&&!r.proj)?r:l; // chrono indivisible ; arrêt prioritaire même avec une base
  if(jeq(l,r))return l;if(jeq(l,b))return r;if(jeq(r,b))return l;
  if((idList(l)||idList(r)||idList(b))&&(l===undefined||Array.isArray(l))&&(r===undefined||Array.isArray(r))){
    const B=new Map((Array.isArray(b)?b:[]).filter(isObj).map(x=>[x.id,x])),R=new Map((r||[]).filter(isObj).map(x=>[x.id,x])),out=[],seen=new Set();
    for(const x of l||[]){if(!isObj(x)){out.push(x);continue}seen.add(x.id);const bx=B.get(x.id),rx=R.get(x.id);
      if(rx){out.push(jeq(x,bx)?rx:jeq(rx,bx)?x:m3pick(x,rx));continue}
      if(bx&&jeq(x,bx))continue; // supprimé ailleurs, pas touché ici
      out.push(x)}
    for(const x of r||[]){if(!isObj(x)||seen.has(x.id))continue;const bx=B.get(x.id);
      if(bx&&jeq(x,bx))continue; // supprimé ici, pas touché ailleurs
      out.push(x)}
    return out}
  if(isObj(l)&&isObj(r)&&!M3_ATOM.has(key)){const bo=isObj(b)?b:{},out={};
    for(const k of new Set([...Object.keys(r),...Object.keys(l)])){const v=merge3(bo[k],l[k],r[k],k);if(v!==undefined)out[k]=v}
    return out}
  return m3pick(l,r)}
// fusionne les données d'un autre appareil avec celles de cet appareil, sans rien perdre
// v60 (#3, coquille étape 1) : le code de référence est app/src/core/merge.ts (site/react/core.js, window.SCCore, chargé avant ce fichier) ;
// cette version reste en secours (core.js absent ou erreur) et sert de témoin au test tests/merge.test.js
function mergeData(loc,rem,opt){
  if(window.SCCore&&window.SCCore.mergeData&&!window.__noCore){try{return window.SCCore.mergeData(loc,rem,opt,{forServer,norm,L})}catch(e){try{reportErr("core merge: "+(e&&e.message))}catch(x){}}}
  return mergeDataOld(loc,rem,opt)}
function mergeDataOld(loc,rem,opt){
  loc=loc||{};rem=rem||{};const localTime=loc.timeRun,remoteTime=rem.timeRun;const since=(opt&&opt.since)||0;
  // v44.6 : avec la base, on reconstruit d'abord la version de cet appareil comme « serveur + ce qui a vraiment changé ici »,
  // puis la fusion habituelle (pierres tombales, notes en conflit, coffres…) s'applique à cette version-là
  if(opt&&opt.base&&!(rem.wipe||loc.wipe)){const base=opt.base,ui=loc.ui;const l2=merge3(forServer(base),forServer(loc),forServer(rem));
    if(ui)l2.ui=ui;
    // ce qui a disparu des deux côtés par rapport à la base est vraiment supprimé : on l'enlève aussi de la version du serveur
    // avant la réunion par id (sinon arr() le rajouterait)
    const strip=(bb,ll,rr)=>{if(Array.isArray(rr)&&idList(bb)&&Array.isArray(ll)){const keep=new Set(ll.filter(isObj).map(x=>x.id)),bi=new Set(bb.map(x=>x.id));
        return rr.filter(x=>!isObj(x)||keep.has(x.id)||!bi.has(x.id))}
      if(isObj(rr)&&isObj(bb)&&isObj(ll)){const o={...rr};for(const k in o){if(!(k in ll)&&(k in bb)&&jeq(bb[k],rr[k])){delete o[k];continue}o[k]=strip(bb[k],ll[k],rr[k])}return o}return rr};
    rem=strip(forServer(base),l2,forServer(rem));loc=l2}
  // « Supprimer mes données » sur un autre appareil : l'effacement gagne sur tout le reste
  if((rem.wipe||"")>(loc.wipe||""))return {...JSON.parse(JSON.stringify(rem)),ui:loc.ui||rem.ui};
  if((loc.wipe||"")>(rem.wipe||""))return {...loc};
  const now=Date.now(),del={};
  for(const src of [rem.del||{},loc.del||{}])for(const k in src)if(now-src[k]<90*864e5)del[k]=Math.max(del[k]||0,src[k]);
  // v33 : élément restauré depuis une sauvegarde (data.res) : il annule une suppression plus ancienne
  const res={};for(const src of [rem.res||{},loc.res||{}])for(const k in src)if(now-src[k]<90*864e5)res[k]=Math.max(res[k]||0,src[k]);
  for(const k in res)if(del[k]&&del[k]<=res[k])delete del[k];
  const arr=(a,b)=>{a=Array.isArray(a)?a:[];b=Array.isArray(b)?b:[];const ids=new Set(a.map(x=>x&&x.id));
    return [...a.filter(x=>x&&!del[x.id]),...b.filter(x=>x&&!ids.has(x.id)&&!del[x.id])]};
  // notes et mots de passe : si les deux appareils ont modifié le même élément, on garde le plus récent
  const arrU=(a,b)=>{const rb=new Map((Array.isArray(b)?b:[]).map(x=>[x&&x.id,x]));
    return arr(a,b).map(x=>{const r=rb.get(x.id);return r&&(r.upd||0)>(x.upd||0)?r:x})};
  const out={...rem,...loc,del,res};
  const localClock=loc.muscuClock,remoteClock=rem.muscuClock;
  if(remoteClock&&(remoteClock.upd>(localClock?.upd||0)||(remoteClock.upd===localClock?.upd&&!remoteClock.run)))out.muscuClock=remoteClock;
  // Les chronos d’entrée gardent leur priorité même si merge3 prend un raccourci sur la base.
  if(localTime)out.timeRun=localTime;
  if(remoteTime&&((+remoteTime.upd||0)>(+localTime?.upd||0)||((+remoteTime.upd||0)===(+localTime?.upd||0)&&!remoteTime.proj)))out.timeRun=remoteTime;
  out.timeProjects=arrU(loc.timeProjects,rem.timeProjects);out.timeLog=arrU(loc.timeLog,rem.timeLog);
  out.todos=arr(loc.todos,rem.todos);out.tasks=arr(loc.tasks,rem.tasks);
  out.todoCats=arr(loc.todoCats,rem.todoCats);out.docs=arr(loc.docs,rem.docs);out.docFolders=arr(loc.docFolders,rem.docFolders);out.noteFolders=arr(loc.noteFolders,rem.noteFolders);
  out.noteProjects=arrU(loc.noteProjects,rem.noteProjects);out.focusSessions=arrU(loc.focusSessions,rem.focusSessions);
  out.notes=arrU(loc.notes,rem.notes);out.pwds=arrU(loc.pwds,rem.pwds);out.pdfAnns=arrU(loc.pdfAnns,rem.pdfAnns); // v44.7 : annotations des PDF de cours
  // v33 : une note modifiée sur les deux appareils depuis la dernière synchro : on garde aussi l'autre version, en copie
  if(since){const ln=new Map((Array.isArray(loc.notes)?loc.notes:[]).map(x=>[x&&x.id,x]));
    for(const r of Array.isArray(rem.notes)?rem.notes:[]){const l=r&&ln.get(r.id);if(!l||del[r.id]||(l.upd||0)<=since||(r.upd||0)<=since||(l.upd||0)===(r.upd||0))continue;
      const same=l.secret?l.ct===r.ct:(l.title||"")===(r.title||"")&&(l.body||"")===(r.body||"");if(same)continue;
      const lose=(r.upd||0)>(l.upd||0)?l:r,cid=lose.id+"-c"+(lose.upd||0);
      if(!out.notes.some(x=>x.id===cid)&&!del[cid])out.notes.push({...lose,id:cid,...(lose.secret?{}:{title:(lose.title||"")+" "+L("(copie de conflit)")}),photos:undefined})}}
  // nutrition : profil, besoins et menu = version la plus récente ; journal = union des entrées
  const ln=loc.nutri||{},rn=rem.nutri||{};
  out.nutri={...((ln.upd||0)>=(rn.upd||0)?{...rn,...ln}:{...ln,...rn}),log:arrU(ln.log,rn.log),weights:arrU(ln.weights,rn.weights),weeks:arrU(ln.weeks,rn.weeks)};
  // v85 : réglages durables des menus (« je n'aime pas », « à inclure souvent ») = union par id, retraits par pierre tombale
  {const ids=v=>(Array.isArray(v)?v:[]).filter(x=>x&&typeof x==="object"&&x.id),la=ln.menuPrefs&&ln.menuPrefs.always,ra=rn.menuPrefs&&rn.menuPrefs.always;
    if((la||ra)&&out.nutri.menuPrefs)out.nutri.menuPrefs={...out.nutri.menuPrefs,always:{avoid:arrU(ids(la&&la.avoid),ids(ra&&ra.avoid)),include:arrU(ids(la&&la.include),ids(ra&&ra.include))}}}
  // un document envoyé sur le serveur depuis un autre appareil reste marqué « en ligne »
  const remDocs=new Map((rem.docs||[]).map(d=>[d&&d.id,d]));out.docs=out.docs.map(d=>{const r=remDocs.get(d.id);return r&&r.up&&!d.up?{...d,up:true,path:r.path}:d});
  const tn=new Set((loc.types||[]).map(t=>norm(t.name)));
  out.types=[...(loc.types||[]),...(rem.types||[]).filter(t=>!tn.has(norm(t.name)))];
  {const lm=loc.muscu||{},rm=rem.muscu||{},pu=x=>(x&&x.plan&&x.plan.upd)||0;
    out.muscu={...rm,...lm,sessions:arrU(lm.sessions,rm.sessions),log:arr(lm.log,rm.log),plan:pu(rm)>pu(lm)?rm.plan:(lm.plan!==undefined?lm.plan:rm.plan)}}
  out.prefs={...(rem.prefs||{}),...(loc.prefs||{})};
  // v32 : coffres et phrase secrète : si les deux appareils en ont un différent, le plus récent gagne
  // (sinon un appareil resté sur l'ancien coffre écraserait le coffre renforcé, et les éléments rechiffrés deviendraient illisibles)
  const vAt=v=>v?(v.at||Date.parse(v.createdAt)||0):0;
  for(const k of ["vault","docVault","noteVault","phx"]){const a=loc[k],b=rem[k];if(a&&b&&a.id!==b.id&&vAt(b)>vAt(a))out[k]=b}
  return out;
}
function schedulePush(){clearTimeout(pushTimer);pushTimer=setTimeout(push,1200);setSync()}
// v33 : un échec d'envoi n'est plus silencieux : syncErr est affiché (Compte + Aujourd'hui) et on réessaie de plus en plus espacé
let syncErr=null,retryIn=0,retryT=null;
async function push(){
  if(!session||isTrial()||!CONFIGURED||!cache||!cache.dirty||pushing)return;
  pushing=true;clearTimeout(retryT);let failed=false;
  const since=Date.parse(cache.base||"")||0; // dernière version du serveur connue ici : sert à repérer les notes modifiées des deux côtés
  try{
    const t=await token(),uid0=session.user.id;
    // v31 : écriture « à condition que personne n'ait écrit entre-temps » : si un autre appareil a enregistré
    // pendant qu'on fusionnait, on relit, on refusionne et on réessaie (sinon ses suppressions ou les nôtres seraient perdues)
    let rev=null,sent=null,known=cache.base||"",base=baseGet(uid0,known); // v44.6 : dernière version du serveur connue ici (fusion à 3 voies)
    if(CS())({rev,sent}=await CS().pushLoop(uid0,t,known,base,since,{api,fetchRow:()=>fetchRow(uid0,t),getData:()=>data,mergeData,applyRemote,setDel:d=>{data.del=d},forServer}));
    else for(let attempt=0;attempt<4&&!rev;attempt++){
      const row=await fetchRow(uid0,t);
      if(row&&row.updated_at!==known){const m=mergeData(data,row.data,{since,base});
        if(JSON.stringify(forServer(m))!==JSON.stringify(forServer(data)))applyRemote(m);else data.del=m.del;
        base=row.data;known=row.updated_at} // cette version est maintenant intégrée ici : elle sert de base si on doit recommencer
      const r=new Date().toISOString();sent=forServer(data);const body=JSON.parse(JSON.stringify(sent));
      if(!row){await api("/rest/v1/user_data?on_conflict=user_id",{method:"POST",token:t,headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:{user_id:uid0,data:body,updated_at:r}});rev=r;sent=body;break}
      const done=await api(`/rest/v1/user_data?user_id=eq.${uid0}&updated_at=eq.${encodeURIComponent(row.updated_at)}&select=updated_at`,{method:"PATCH",token:t,
        headers:{Prefer:"return=representation"},body:{data:body,updated_at:r}});
      if(Array.isArray(done)&&done.length){rev=done[0].updated_at||r;sent=body;break}
      // quelqu'un a écrit entre-temps : on recommence avec sa version
    }
    if(!rev)throw new Error("conflit");
    baseSet(uid0,rev,sent);
    cache={data,rev,base:rev,dirty:pendingEdit};pendingEdit=false;ls.set(cacheKey(session.user.id),cache);
    syncErr=null;retryIn=0;
  }catch(e){failed=true;
    // hors connexion : pas une erreur (l'envoi repart dès le retour du réseau) ; sinon on la montre
    if(!(e instanceof TypeError)&&navigator.onLine)syncErr=e}
  finally{pushing=false;
    if(cache&&cache.dirty){if(failed){retryIn=Math.min((retryIn||2000)*2,60000);retryT=setTimeout(push,retryIn)}else schedulePush()}
    setSync()}
}
function syncRetry(){retryIn=0;clearTimeout(retryT);if(cache)cache.dirty=true;push()}
document.addEventListener("click",e=>{if(e.target.closest("[data-syncretry]")){e.preventDefault();syncRetry();toast("Nouvel essai d'envoi…")}});
let pendingEdit=false;
async function fetchRow(uid,t){
  const rows=await api(`/rest/v1/user_data?select=data,updated_at&user_id=eq.${uid}`,{token:t});
  return rows&&rows[0]||null;
}
async function pull(){
  if(!session||isTrial()||!CONFIGURED||pushing)return;
  try{
    if(cache.dirty){push();return}
    const row=await fetchRow(session.user.id,await token());
    if(!row){cache.dirty=true;push();return}
    if(row.updated_at!==cache.base){applyRemote(row.data);cache={data,rev:row.updated_at,base:row.updated_at,dirty:false};ls.set(cacheKey(session.user.id),cache)}
    if(!baseGet(session.user.id,row.updated_at))baseSet(session.user.id,row.updated_at,row.data);
  }catch(e){}
  setSync();
}
const isTyping=()=>{const a=document.activeElement;return !!(a&&(a.tagName==="INPUT"||a.tagName==="TEXTAREA")&&a.closest("main"))};
let renderWaiting=false;
function renderAllSafe(){
  if(!isTyping()){renderAll();applyTabs();return}
  if(renderWaiting)return;renderWaiting=true;
  const h=()=>setTimeout(()=>{if(isTyping())return;document.removeEventListener("focusout",h);renderWaiting=false;renderAll();applyTabs()},120);
  document.addEventListener("focusout",h);
}
function applyRemote(d){
  const prevIcal=JSON.stringify([data.prefs&&data.prefs.ical,data.prefs&&data.prefs.icals]);
  for(const k of Object.keys(data))if(k!=="ui"&&k!=="pomo")delete data[k];
  for(const k of Object.keys(d))if(k!=="ui"&&k!=="pomo")data[k]=d[k];
  if(d.pomo&&data.pomo&&d.pomo!==data.pomo){const np=JSON.parse(JSON.stringify(d.pomo));for(const k of Object.keys(data.pomo))delete data.pomo[k];Object.assign(data.pomo,np)}
  ["todos","tasks","courses","types","todoCats","docs","docFolders","noteFolders","notes","pwds","pdfAnns","timeProjects","timeLog"].forEach(k=>{if(!Array.isArray(data[k]))data[k]=[]});
  data.prefs=data.prefs||{};data.prefs.tabs=data.prefs.tabs||{plan:true,todo:true,pomo:true,app:true};
  data.muscu=data.muscu||{sessions:[]};if(!Array.isArray(data.muscu.sessions))data.muscu.sessions=[];
  data.nutri=data.nutri||{};["log","weights","weeks"].forEach(k=>{if(!Array.isArray(data.nutri[k]))data.nutri[k]=[]});
  if(typeof applyLook==="function")applyLook();
  if(JSON.stringify([data.prefs.ical,data.prefs.icals])!==prevIcal&&typeof icalFetch==="function"){CALS();icalMix();renderCals();icalFetch(true)}
  renderAllSafe();
}
function setSync(){
  const el=document.getElementById("syncState");if(!el||!session)return;
  const wait=cache&&cache.dirty,bad=!isTrial()&&!!(syncErr&&wait&&navigator.onLine),hb=document.getElementById("homeSync");
  if(shIsl("syncState")){try{ // v66 (#3)
    window.SCIslands.syncState(el,{st:isTrial()?"trial":bad?"bad":!navigator.onLine?"off":wait?"wait":"ok",i18n:agI18n()});
    if(isTrial()){const t=document.getElementById("homeTrial");if(t)t.hidden=false;return}
    if(hb){hb.hidden=!bad;if(bad)window.SCIslands.homeSync(hb,{msg:syncErr&&syncErr.message?String(syncErr.message).slice(0,80):"",i18n:agI18n()})}return}
    catch(e){reportErr("island sync: "+(e&&e.message));try{window.SCIslands.unmount(el);if(hb)window.SCIslands.unmount(hb)}catch(_){}}}
  if(isTrial()){el.innerHTML=`<span class="syncdot wait"></span>${L("Mode essai : tes données restent sur cet appareil")}`;const t=document.getElementById("homeTrial");if(t)t.hidden=false;return}
  el.innerHTML=bad?`<span class="syncdot err"></span>${L("Synchronisation en échec")} · <button type="button" class="linkbtn" data-syncretry="1">${L("Réessayer")}</button>`
    :`<span class="syncdot ${wait?"wait":""}"></span>`+(!navigator.onLine?"Hors connexion · tes modifications seront envoyées plus tard":wait?"Synchronisation…":"Synchronisé");
  if(hb){hb.hidden=!bad;if(bad)hb.innerHTML=`<span class="grow"><b>${L("Pas encore enregistré en ligne")}</b><span class="small">${L("Tes dernières modifications sont gardées sur cet appareil, mais le serveur les a refusées. Nouvel essai automatique.")}${syncErr&&syncErr.message?` <span class="muted notr">(${esc(String(syncErr.message).slice(0,80))})</span>`:""}</span></span><button type="button" class="mini" data-syncretry="1">${L("Réessayer")}</button>`}
}
function endSession(msg,keepCache){
  if(session&&!keepCache){ls.del(cacheKey(session.user.id));ls.del(baseKey(session.user.id));ls.del("sidnote-ical-"+session.user.id);ls.del("sidnote-icalauth-"+session.user.id);try{idbClearUser(session.user.id)}catch(e){}}
  ls.del(SESSION_KEY);
  try{if(msg)sessionStorage.setItem("sidnote-msg",msg)}catch(e){}
  location.reload();
}
const norm=x=>String(x||"").trim().toLowerCase();
const typeOf=n=>data.types.find(t=>norm(t.name)===norm(n));
const tc=n=>(typeOf(n)||{}).c||"--muted";
function ensureType(n){n=String(n||"").trim().replace(/\s+/g," ");if(!n)return "";let t=typeOf(n);
  if(!t){const used=data.types.map(x=>x.c);t={name:n.charAt(0).toUpperCase()+n.slice(1),c:PALETTE.find(c=>!used.includes(c))||PALETTE[data.types.length%PALETTE.length]};data.types.push(t)}
  return t.name}
function fillTypeList(){$("typeList").innerHTML=data.types.map(t=>`<option value="${esc(t.name)}"></option>`).join("");document.querySelectorAll(".tchips").forEach(fillTypeChips)}
// sous chaque champ « Type » : les types déjà créés, à toucher pour les choisir
function fillTypeChips(box){const inp=document.getElementById(box.dataset.for);const cur=norm(inp&&inp.value);
  if(shIsl("typeChips")){try{window.SCIslands.typeChips(box,{types:data.types.map(t=>({name:t.name,c:t.c})),cur,i18n:agI18n()});return}catch(e){reportErr("island typeChips: "+(e&&e.message));try{window.SCIslands.unmount(box)}catch(_){}}}
  box.innerHTML=data.types.map(t=>`<button type="button" class="pill" data-tchip="${esc(t.name)}" aria-pressed="${norm(t.name)===cur}"><span class="dot" style="background:var(${t.c})"></span>${esc(t.name)}</button>`).join("")}
function typeChipsFor(inp){if(!inp||inp.dataset.chips)return;inp.dataset.chips="1";
  const box=document.createElement("div");box.className="chips tchips";box.dataset.for=inp.id;(inp.closest(".two")||inp.closest("label")).after(box);fillTypeChips(box);
  inp.addEventListener("input",()=>fillTypeChips(box))}
document.addEventListener("click",e=>{const c=e.target.closest("[data-tchip]");if(!c)return;const box=c.closest(".tchips"),inp=document.getElementById(box.dataset.for);
  inp.value=c.dataset.tchip;fillTypeChips(box);inp.dispatchEvent(new Event("input",{bubbles:true}))});
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});

/* ---------- utilitaires ---------- */
const $=/** @type {(id:string)=>any} */(id=>document.getElementById(id));
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const parse=/** @type {(d:string)=>any} */(d=>{const[y,m,x]=d.split("-").map(Number);return new Date(y,m-1,x)});
const today=/** @type {()=>any} */(()=>{const t=new Date();return new Date(t.getFullYear(),t.getMonth(),t.getDate())});
const fmt=d=>{const x=parse(d);return x.getDate()+" "+MO[x.getMonth()]};
const daysTo=d=>Math.round((parse(d)-today())/864e5);
// v69 (#3) : message du bas dessiné par React (shIsl est déclaré plus bas : on teste window.SCIslands directement)
const toastIsl=(t,p)=>{if(!(window.SCIslands&&window.SCIslands.toast&&!window.__noIslands))return false;try{window.SCIslands.toast(t,{...p,i18n:agI18n()});return true}catch(e){try{window.SCIslands.unmount(t)}catch(_){}return false}};
function toast(m,ms){const t=$("toast");if(!toastIsl(t,{m:String(m),label:"",onAct:null}))t.textContent=m;t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,ms||2200)}
/** @type {any} */ toast.h=undefined; // minuterie du message (déclarée pour TypeScript)
// v34 : message avec un bouton (ex. « Annuler »)
function toastAct(m,label,fn,ms){const t=$("toast");let used=false;const act=()=>{if(used)return;used=true;t.hidden=true;clearTimeout(toast.h);fn()};
  if(!toastIsl(t,{m,label,onAct:act})){t.innerHTML=`<svg class="toast-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg><span>${esc(L(m))}</span><button type="button" class="toast-act">${esc(L(label))}</button>`;t.querySelector(".toast-act").addEventListener("click",act,{once:true})}t.hidden=false;clearTimeout(toast.h);toast.h=setTimeout(()=>t.hidden=true,ms||5000)}
// v34 : suppression immédiate, « Annuler » pendant 5 s (plus de double appui pour confirmer).
// L'annulation remet l'état d'avant ; data.res annule la pierre tombale, même si elle est déjà partie vers les autres appareils.
// o.later : action définitive (fichiers en ligne…) faite seulement quand on ne peut plus annuler ; o.revert : ce que la fusion ne remet pas seule.
let undoPend=null;
function undoable(msg,ids,apply,o){o=o||{};
  if(undoPend)undoPend.flush();
  const snap=JSON.parse(JSON.stringify(forServer(data)));apply();save();if(o.after)o.after();
  let done=false;const tm=setTimeout(()=>p.flush(),5600);
  const p=undoPend={flush(){if(done)return;done=true;clearTimeout(tm);if(undoPend===p)undoPend=null;if(o.later)try{o.later()}catch(e){}}};
  toastAct(msg,"Annuler",()=>{if(done)return;done=true;clearTimeout(tm);if(undoPend===p)undoPend=null;
    const now=Date.now();data.res=data.res||{};ids.forEach(id=>{data.res[id]=now;if(data.del)delete data.del[id]});
    applyRemote(mergeData(data,snap));if(o.revert)o.revert();save();renderAll();if(o.after)o.after();toast("Annulé")},5000)}
const CHECK='<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 7.5l3 3 6-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
// suppression en deux temps : 1er appui → bouton rouge « Confirmer ? », 2e appui dans les 3 s → suppression ; sinon le bouton revient
// v70 : le bouton peut être dessiné par React ; on ne remet l'ancien contenu que s'il affiche encore « Confirmer ? »
// (sinon React l'a déjà redessiné et l'ancien libellé écraserait le nouveau)
function c2Off(btn){clearTimeout(btn._c2);delete btn.dataset.c2;btn.classList.remove("armed");if(btn.textContent===btn._c2t)btn.innerHTML=btn._c2h}
function confirm2(btn,fn,txt){
  if(btn.dataset.c2){c2Off(btn);fn();return}
  btn._c2h=btn.innerHTML;btn._c2t=L(txt||"Confirmer ?");btn.dataset.c2="1";btn.classList.add("armed");btn.textContent=btn._c2t;
  btn._c2=setTimeout(()=>c2Off(btn),3000);
}
const armDelete=confirm2;
// champs de nombres : au toucher, le curseur va à la fin du nombre (pour effacer et retaper directement)
document.addEventListener("focusin",e=>{const el=e.target;if(!(el instanceof HTMLInputElement)||!/^(numeric|decimal)$/.test(el.inputMode||""))return;
  const end=()=>{try{const n=el.value.length;el.setSelectionRange(n,n)}catch(x){}};end();setTimeout(end,0);setTimeout(end,60)});
// même chose pour un gestionnaire de clic : faux au 1er appui (bouton armé), vrai au 2e
const c2ok=b=>{if(b.dataset.c2){c2Off(b);return true}confirm2(b,()=>{});return false};

// v42 : logos (S signature gravé dans la silhouette de chaque app) ; couleur = currentColor, la découpe laisse voir le fond
// (v42–44.6 : logos dessinés ici en SVG ; remplacés en 44.7 par site/icons/*.svg)
// v44.7 : nouvelles icônes des apps (fournies par Sid : pictogramme + sceau « S », version pleine arrondie), dans site/icons/
const LOGO_APPS={home:1,agenda:1,fit:1,note:1};
const LOGO=(app,cls)=>`<img class="logo ${cls||""}" src="icons/${LOGO_APPS[app]?app:"home"}.svg" alt="" aria-hidden="true" draggable="false">`;

// v42 : animation d'ouverture (2 s) : le logo Sid'Compagnon, puis les trois apps ; elle ne bloque jamais les touchers
if($("authLogo"))$("authLogo").innerHTML=LOGO("home");
(()=>{const sp=$("splash");if(!sp)return;if(document.documentElement.dataset.ds==="elan"){sp.remove();return}$("spMark").innerHTML=LOGO("home");$("spApps").innerHTML=["agenda","fit","note"].map(a=>`<span data-app="${a}">${LOGO(a)}</span>`).join("");
  const quick=matchMedia("(prefers-reduced-motion: reduce)").matches;sp.classList.add("go");setTimeout(()=>{sp.remove();bootTop()},quick?400:2100)})();

/* ---------- v43 : animation d'ouverture de sid'agenda, sid'fit et sid'note (≈ 2 s) ----------
   Propre à chaque app (sa couleur, son univers), une variante tirée au hasard à chaque ouverture, avec des réglages
   aléatoires (rythme, sens, nombre d'éléments). Un clic, une touche ou « Passer » l'arrête. Rien si « réduire les animations ». */
let introReady=false,introT=null;
const irnd=(a,b)=>a+Math.random()*(b-a),irint=(a,b)=>Math.floor(irnd(a,b+1)),ipick=a=>a[Math.floor(Math.random()*a.length)];
const INTRO={
  agenda:[
    ()=>{const n=ipick([5,6,7]),rows=ipick([3,4]),dir=Math.random()<.5;let c="";for(let r=0;r<rows;r++)for(let k=0;k<n;k++){const i=r*n+k,d=(dir?i:(rows*n-1-i))*irnd(.025,.04);
        c+=`<rect x="${k*22}" y="${r*22}" width="18" height="18" rx="3" style="animation-delay:${d.toFixed(2)}s" class="${Math.random()<.18?"hot":""}"/>`}
      return `<svg class="it-grid" viewBox="-2 -2 ${n*22+2} ${rows*22+2}" aria-hidden="true">${c}</svg>`},
    ()=>{const t=irnd(.9,1.3).toFixed(2),turns=ipick([1,1.25,1.5]),cw=Math.random()<.5?1:-1;
      return `<svg class="it-clock" viewBox="0 0 120 120" aria-hidden="true" style="--t:${t}s;--turn:${turns*cw*360}deg"><circle cx="60" cy="60" r="52"/><circle class="arc" cx="60" cy="60" r="52"/>${[...Array(12)].map((_,i)=>`<path d="M60 12v6" transform="rotate(${i*30} 60 60)"/>`).join("")}<path class="hand" d="M60 60V22"/><path class="hand2" d="M60 60h26"/></svg>`},
    ()=>{const n=irint(4,6);return `<div class="it-pages" aria-hidden="true">${[...Array(n)].map((_,i)=>`<span style="animation-delay:${(i*irnd(.1,.16)).toFixed(2)}s;--r:${irnd(-6,6).toFixed(1)}deg"><b>${new Date(Date.now()+i*864e5).getDate()}</b></span>`).join("")}</div>`}],
  fit:[
    ()=>{const amp=irint(18,30),beats=irint(2,3);let d="M0 50",x=0;for(let b=0;b<beats;b++){d+=` L${x+30} 50 L${x+38} ${50-amp} L${x+46} ${50+amp*.7} L${x+54} 50`;x+=70}d+=` L${x+20} 50`;
      return `<svg class="it-pulse" viewBox="0 0 ${x+20} 100" aria-hidden="true" style="--len:${x*2}"><path d="${d}"/></svg>`},
    ()=>{const n=irint(5,8),h=[...Array(n)].map(()=>irint(30,100));return `<div class="it-bars" aria-hidden="true">${h.map((v,i)=>`<i style="--h:${v}%;animation-delay:${(i*irnd(.05,.09)).toFixed(2)}s"></i>`).join("")}</div>`},
    ()=>{const reps=irint(6,10);return `<svg class="it-ring" viewBox="0 0 120 120" aria-hidden="true" style="--t:${irnd(1,1.3).toFixed(2)}s"><circle cx="60" cy="60" r="50"/><circle class="arc" cx="60" cy="60" r="50"/>${[...Array(reps)].map((_,i)=>`<g transform="rotate(${i*360/reps} 60 60)"><circle class="dot" cx="60" cy="10" r="3" style="animation-delay:${(.2+i*1/reps).toFixed(2)}s"/></g>`).join("")}</svg>`}],
  note:[
    ()=>{const w=[irint(60,90),irint(70,100),irint(40,80),irint(65,95)];return `<div class="it-lines" aria-hidden="true">${w.map((v,i)=>`<i style="--w:${v}%;animation-delay:${(i*irnd(.18,.26)).toFixed(2)}s"></i>`).join("")}</div>`},
    ()=>{const k=irnd(.9,1.2).toFixed(2),y=irint(-8,8);return `<svg class="it-sign" viewBox="0 0 200 90" aria-hidden="true" style="--t:${k}s"><path d="M10 ${60+y} C 40 ${10+y}, 60 ${80-y}, 85 45 S 120 ${15+y}, 140 55 S 175 ${70-y}, 190 ${35+y}"/></svg>`},
    ()=>{const n=irint(3,5);return `<div class="it-stack" aria-hidden="true">${[...Array(n)].map((_,i)=>`<span style="animation-delay:${(i*irnd(.12,.18)).toFixed(2)}s;--x:${irint(-14,14)}px;--r:${irnd(-5,5).toFixed(1)}deg"></span>`).join("")}</div>`}]};
const INTRO_NAME={agenda:"Sid'Journée",fit:"Sid'Forme",note:"Sid'Note"};
function appIntro(app,vv){
  if(document.documentElement.dataset.ds==="elan"||!INTRO[app]||matchMedia("(prefers-reduced-motion: reduce)").matches||window.__noIntro)return;
  introEnd(true);const el=document.createElement("div");el.className="app-intro";el.id="appIntro";el.dataset.app=app;el.setAttribute("role","presentation");
  const v=vv!==undefined?vv:Math.floor(Math.random()*INTRO[app].length);el.dataset.variant=v;
  el.innerHTML=`<div class="ai-art">${INTRO[app][v]()}</div><div class="ai-brand"><span class="ai-logo">${LOGO(app)}</span><span class="ai-name">${INTRO_NAME[app]}</span></div><button type="button" class="ai-skip">${L("Passer")}</button>`;
  document.body.appendChild(el);el.addEventListener("pointerdown",e=>{e.preventDefault();introEnd()});el.querySelector(".ai-skip").addEventListener("click",()=>introEnd());
  introT=setTimeout(()=>introEnd(),2000)}
function introEnd(now){clearTimeout(introT);const el=$("appIntro");if(!el)return;if(now){el.remove();return}el.classList.add("out");setTimeout(()=>el.remove(),180)}
addEventListener("keydown",e=>{if($("appIntro"))introEnd()},true);
// v44.4 : animation de sortie (retour à Sid'Compagnon) : le logo de l'app, au centre, rejoint sa place parmi les 3 logos de l'accueil
const OUT_K={agenda:"orga",fit:"sport",note:"perso"};
function appOutro(app){
  if(document.documentElement.dataset.ds==="elan"||matchMedia("(prefers-reduced-motion: reduce)").matches||window.__noIntro||!document.body.animate)return;
  introEnd(true);$("appOutro")?.remove();
  const el=document.createElement("div");el.className="app-outro";el.id="appOutro";el.dataset.app=app;el.setAttribute("aria-hidden","true");
  el.innerHTML=`<div class="ao-brand"><span class="ao-logo">${LOGO(app)}</span><span class="ao-name">${INTRO_NAME[app]}</span></div>`;
  document.body.appendChild(el);
  const lg=el.querySelector(".ao-logo"),nm=el.querySelector(".ao-name"),tile=document.querySelector(`[data-gapp="${OUT_K[app]}"] .home-applogo`);
  const done=()=>el.remove(); // l'overlay laisse passer les touchers : on peut rouvrir une app sans attendre
  el.animate([{opacity:1},{opacity:1,offset:.55},{opacity:0}],{duration:1500,easing:"ease-out",fill:"forwards"}).onfinish=done; // v44.5 : 1,5 s (demande de Sid)
  nm.animate([{opacity:1,transform:"none"},{opacity:1,transform:"none",offset:.4},{opacity:0,transform:"translateY(6px)"}],{duration:600,easing:"ease-in",fill:"forwards"});
  const r=lg.getBoundingClientRect(),t=tile&&tile.getBoundingClientRect();
  if(t&&t.width&&t.top<innerHeight){const dx=t.left+t.width/2-(r.left+r.width/2),dy=t.top+t.height/2-(r.top+r.height/2),k=t.width/r.width;
    lg.animate([{transform:"none"},{transform:`translate(${dx}px,${dy}px) scale(${k})`}],{duration:1000,delay:300,easing:"cubic-bezier(.45,0,.2,1)",fill:"forwards"})}
  else lg.animate([{transform:"none",opacity:1},{transform:"scale(.6)",opacity:0}],{duration:1000,delay:300,easing:"ease-in",fill:"forwards"});
  $("v-home")?.animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"none"}],{duration:700,delay:800,easing:"ease-out",fill:"backwards"})}
/* ---------- onglets, rangés par catégories ---------- */
// La barre du bas montre des catégories ; dans une catégorie, une barre en haut permet de choisir la fonction.
// v25 : les catégories deviennent des « espaces » (page Espaces + barre latérale sur ordinateur)
// v42 : trois applications dans l'application mère Sid'Compagnon (même compte, mêmes données) ; Réglages et Compte sont dans Sid'Compagnon
const GROUPS=[
  {k:"orga",label:MARQUES.journee,app:"agenda",tabs:["plan","todo","mail"]},
  {k:"sport",label:MARQUES.forme,app:"fit",tabs:["muscu","nutri","graph"]},
  {k:"perso",label:MARQUES.note,app:"note",tabs:["notes","pomo","time"]},
  {k:"more",label:MARQUES.compagnon,app:"home",tabs:["more","app"]}];
const APP_GROUPS=GROUPS.slice(0,3);
const appOf=v=>v==="home"||v==="spaces"?"home":groupOf(v).app;
const SHORT={plan:"Agenda",todo:"Tâches",lists:"Listes",pomo:"Focus",time:"Temps",mail:"Mails",muscu:"Musculation",nutri:"Nutrition",graph:"Graphiques",notes:"Notes",more:"Réglages",app:"Installer l'app"};
const ICON=k=>{const e=$("fnIcons").querySelector(`[data-ic="${k}"]`);return e?e.innerHTML:""};
const groupOf=v=>GROUPS.find(g=>g.tabs.includes(v))||GROUPS[0];
// v32 : Nutrition et Graphiques n'apparaissent que pour les comptes qui y ont accès (décidé par le serveur)
const RESERVED={}; // v39 : Nutrition et Graphiques ouverts à tous (le calcul passe par l'IA de chacun, plus par la clé de Sid)
const tabAllowed=k=>!RESERVED[k]||!!(session&&Array.isArray(session.feat)&&session.feat.includes(RESERVED[k]));
const OFF_TABS=["lists"];
// v88.1 (choix de Sid) : Mails affiché pour tout le monde, comme les autres onglets ; masquable dans Réglages.
// Le projet Google reste en mode Test : une boîte non autorisée par Sid reçoit un message clair (voir 29e-mail.js, gmBlockedHint).
const tabOn=k=>data.prefs.tabs[k]!==false;
const visibleTabs=()=>[...TABS.filter(([k])=>!OFF_TABS.includes(k)&&tabAllowed(k)&&tabOn(k)).map(([k])=>k),"more"];
const groupTabs=g=>g.tabs.filter(k=>visibleTabs().includes(k));
// icônes du dock et de la barre latérale
const HOMEIC=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/></svg>`;
const GRIDIC=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>`;
const USERIC=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M5 21v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1"/></svg>`;
const PLUSIC=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`;
// v28 : la barre du bas montre directement les 3 espaces (demande de Sid) : Aujourd'hui, Organisation, Santé, Coffre, Compte.
// Toucher un espace rouvre sa dernière fonction ; en haut, des pastilles passent d'une fonction à l'autre. Le « + » est sur la page Aujourd'hui.
const DOCK=[["home","Aujourd'hui",HOMEIC],["orga","Organisation",null],["sport","Santé",null],["perso","Coffre",null],["more","Compte",USERIC]];
// v42 : la barre du bas montre les fonctions de l'app ouverte (Sid’Journée : Agenda, Tâches) ; dans Sid'Compagnon, pas de barre
// v44.7 : la page garde toujours en bas la place de la barre (sa hauteur réelle, 0 si elle est cachée) : le dernier élément
// n'est plus coupé derrière (ordinateur avec la barre latérale masquée, téléphone, tablette)
function navPad(){const n=document.querySelector("nav"),h=n&&!n.hidden&&getComputedStyle(n).display!=="none"?Math.ceil(n.getBoundingClientRect().height):0;
  document.documentElement.style.setProperty("--navh",h+"px")}
addEventListener("resize",()=>requestAnimationFrame(navPad));
if(window.ResizeObserver)new ResizeObserver(()=>navPad()).observe(document.querySelector("nav"));
const shIsl=k=>!!(window.SCIslands&&window.SCIslands[k]&&!window.__noIslands);
function renderNav(v){requestAnimationFrame(navPad);const nav=document.querySelector("nav"),a=appOf(v);
  if(a==="home"){nav.hidden=true;document.body.classList.remove("has-nav");return}
  const ts=groupTabs(groupOf(v));nav.hidden=false;document.body.classList.add("has-nav");$("navIn").style.gridTemplateColumns=`repeat(${ts.length},minmax(0,1fr))`;
  // v61 (#3) : barres de navigation dessinées par React (app/src/Shell.tsx) ; ancien rendu en secours
  if(shIsl("nav")){try{window.SCIslands.nav($("navIn"),{cur:v,i18n:agI18n(),items:ts.map(k=>({k,icon:ICON(k)||"",label:SHORT[k],badge:BADGES[k]||0}))});return}catch(e){reportErr("island nav: "+(e&&e.message))}}
  $("navIn").innerHTML=ts.map(k=>`<button type="button" class="tab" data-go="${k}"${k===v?' aria-current="page"':""}><span class="tabicon">${ICON(k)}</span><span class="tab-l">${L(SHORT[k])}</span>${badgeHtml(k)}</button>`).join("")}
// page affichée → bouton du dock allumé
const dockOf=v=>v==="home"?"home":v==="more"||v==="app"?"more":v==="spaces"?"":groupOf(v).k;
// espace touché → dernière fonction ouverte dans cet espace (sinon la première affichée)
function openGroup(k){const g=GROUPS.find(x=>x.k===k);if(!g)return;const ts=groupTabs(g);if(!ts.length)return;
  // chaque app s'ouvre toujours sur sa fonction principale (demandes de Sid) : sid'agenda → Agenda, sid'fit → Nutrition, sid'note → Notes
  const OPEN_ON={orga:"plan",sport:"nutri",perso:"notes"},first=OPEN_ON[k];if(k==="orga"&&Object.keys(planOpenMem).length){planOpenMem={};renderPlan()}
  const last=first&&ts.includes(first)?first:data.ui.glast&&data.ui.glast[k];show(ts.includes(last)?last:ts[0])}
// pastilles : chaque fonction a la sienne, dans la barre du haut (À faire : tâches ouvertes, Pomodoro : en cours)
const BADGES={};
const badgeHtml=k=>{const b=BADGES[k];return !b?"":b==="dot"?`<i class="sbadge dot" aria-label="${L("En cours")}"></i>`:`<i class="sbadge">${b>99?"99+":b}</i>`};
function setBadge(k,v){if(BADGES[k]===v)return;BADGES[k]=v;
  if(shIsl("nav")&&Object.keys($("navIn")).some(x=>x.startsWith("__reactContainer"))){const cv=data.ui&&data.ui.view;if(cv)renderNav(cv);renderGroupBadges();return} // React : on redessine la barre
  const sb=document.querySelector(`#navIn [data-go="${k}"]`);if(sb)sb.querySelector(".sbadge")?.remove(),sb.insertAdjacentHTML("beforeend",badgeHtml(k));
  renderGroupBadges()}
// en bas : seulement si la catégorie n'a qu'une fonction affichée (sinon la pastille est en haut)
function renderGroupBadges(){GROUPS.forEach(g=>{const el=document.querySelector(`[data-gbadge="${g.k}"]`);if(!el)return;const ts=groupTabs(g),b=ts.length===1?BADGES[ts[0]]:0;
  el.hidden=!b;el.textContent=b&&b!=="dot"?b:"";el.classList.toggle("dot",b==="dot")})}
function show(v){
  if(v!=="home"&&v!=="spaces"&&!visibleTabs().includes(v))v="home";
  const g=groupOf(v);
  const wasApp=document.documentElement.dataset.app;
  {const was=wasApp,nx=appOf(v);if(introReady&&was&&nx!=="home"&&was!==nx)appIntro(nx)}
  data.ui.view=v;if(GROUPS.some(x=>x.tabs.includes(v))){data.ui.glast=data.ui.glast||{};data.ui.glast[g.k]=v}saveUI();
  document.body.dataset.g=g.k;document.body.dataset.v=v;if(v==="muscu"){const sd=$("muStatsD");if(sd)sd.open=false} // v74.2 : statistiques toujours refermées
if(v!=="notes")document.body.classList.remove("note-full");if(v==="more"){try{renderBio();renderAiCards();mcpLoad()}catch(e){}}
  document.querySelectorAll(".view").forEach(s=>s.hidden=s.id!=="v-"+v);
  document.documentElement.dataset.app=appOf(v);renderNav(v);renderVhead(v);renderSide(v);
  if(v==="home")renderHome();
  if(wasApp!==appOf(v)&&appOf(v)!=="home"&&$("vhead").animate&&!window.__noIntro)$("vhead").animate([{clipPath:"inset(0 100% 0 0)"},{clipPath:"inset(0 0 0 0)"}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:260,easing:"ease-out"});
  if(v==="spaces")renderSpaces();
  if(v==="more"){renderStats();renderTabsCard();renderHomeSel();renderLook();if(session)renderNotif()}
  // v37 : le coffre se reverrouille en le quittant, tout de suite ou après le délai choisi (Réglages)
  secCheck();for(const k of SEC_K){if(k===v)delete secAway[k];else secLeave(k)}
  if(v==="lists")slEnter();
  if(v==="notes"&&!noteOpenId)renderNotes();
  if(v!=="notes"&&v!=="nutri")dictStop();
  if(v==="nutri")renderNutri();
  if(v==="todo"&&!TV().doneCal){TV().doneCal=true;renderTodos()} // v31 : « Réalisées » s'ouvre toujours sur le calendrier
  if(v==="graph")renderGraph();
  if(v!=="graph")grTipHide();
  if(v==="pomo"){renderSpotify();renderPomoProj()}
  if(v==="time")renderTime();
  if(v==="mail"){renderMail();maLoad();if(mailConsentOk())gmPrepare().catch(()=>{})} // v88 : Google prêt avant le toucher sur « Connecter »
  window.scrollTo(0,0);elanCompact();
  if(v==="home"&&introReady&&INTRO[wasApp])appOutro(wasApp);
}
$("navIn").addEventListener("click",e=>{const t=e.target.closest("[data-go]");if(t)show(t.dataset.go)});
function applyTabs(){
  const vis=visibleTabs();
  const v=data.ui.view;if(v&&v!=="home"&&v!=="spaces"&&!vis.includes(v))show("home");else{renderSide(v);if(v)renderNav(v);if(v==="home")renderHome()}
}
// --- en-tête d'un module : nom de l'espace + pastilles de ses fonctions ---
// v28 : nom de l'espace + pastilles des fonctions de cet espace (Agenda · Tâches · Focus…)
// v42 : en-tête d'une app : son logo et son nom, et le retour à Sid'Compagnon (les fonctions sont dans la barre du bas)
const APP_ROLES={agenda:"Agenda et tâches",fit:"Sport et alimentation",note:"Notes et Focus",home:"Tes réglages"};
function renderVhead(v){const el=$("vhead");
 if(v==="home"||v==="spaces"){el.hidden=true;document.title="Sid'Compagnon";return}
 const g=groupOf(v),previous=el.dataset.app===g.app?Number(el.querySelector("[role=progressbar]")?.getAttribute("aria-valuenow")||0):0;el.hidden=false;el.dataset.app=g.app;el.classList.remove("many");
 const list=allT().filter(t=>onDay(t,iso(today()))&&!t.canc),done=list.filter(t=>t.status==="fait"||(t.date===iso(today())&&t.timeEnd&&toMin(t.timeEnd)<=new Date().getHours()*60+new Date().getMinutes())).length;
 let progress=`${done} / ${list.length} ${L("activités réalisées")}`,percent=list.length?Math.round(done/list.length*100):0,hasProgress=g.app==="agenda";
 // v76 (capture 1) : journée vide → une phrase claire au lieu de « 0 / 0 » et d'une barre vide
 if(g.app==="agenda"&&!list.length){progress=L("Aucune activité aujourd'hui");hasProgress=false}
 if(v==="todo"){const day=iso(today()),items=data.todos.filter(t=>!t.paused&&(t.done?doneDay(t)===day:!t.day||tDay(t)===day)),completed=items.filter(t=>t.done).length;progress=`${completed} / ${items.length} ${L("tâches réalisées aujourd'hui")}`;percent=items.length?Math.round(completed/items.length*100):0;hasProgress=true}
 if(v==="todo"&&progress.startsWith("0 / 0")){progress=L("Aucune tâche aujourd'hui");hasProgress=false}
 if(v==="mail"){progress=mailHead();hasProgress=false} // v88 : non lus de la liste affichée, ou « Gmail non connecté »
 if(v==="pomo"){const r=P.run,segs=r?r.segs:buildSegs(P.cfg),total=r?segs.reduce((a,x)=>a+x.d*MIN,0):pomoLastPosition?pomoLastPosition.total:segs.reduce((a,x)=>a+x.d*MIN,0),taken=r?Math.max(0,Math.min(total,elapsed(r))):pomoLastPosition?total:0,n=r?segs.filter(x=>x.t==="w").length:pomoLastPosition?pomoLastPosition.cycles:segs.filter(x=>x.t==="w").length,cycle=r?segs.slice(0,locate(r,taken).i+1).filter(x=>x.t==="w").length:pomoLastPosition?n:0;progress=!r&&!pomoLastPosition?`${pomoDuration(total/MIN)} · ${n} ${L(n===1?"session":"sessions")}`:`${pomoDuration(taken/MIN)} ${L("sur")} ${pomoDuration(total/MIN)} · ${L("session")} ${Math.min(n,cycle)} ${L("sur")} ${n}`;percent=total?Math.min(100,Math.round(taken/total*1000)/10):0;hasProgress=true}
 if(g.app==="fit"){const n=NU();
  if(v==="muscu"){const p=muSessionProgress();progress=`${p.done} / ${p.total} ${L("séries complètes")}`;percent=p.total?Math.round(p.done/p.total*100):0;hasProgress=true}
  else if(nutriAllowed()&&n.plan?.kcal){const eaten=Math.round(sumOf(dayLog(iso(today()))).kcal),target=dayTarget(iso(today())).kcal;progress=`${fmtFull(eaten)} / ${fmtFull(Math.round(target))}\u00a0kcal`;percent=Math.min(100,Math.round(eaten/target*100));hasProgress=true}
  else{progress=L("Définis ton objectif alimentaire");hasProgress=false}}
 if(g.app==="note"&&v!=="pomo"){progress=elanCoffreMetric(v);hasProgress=false}
 if(g.app==="home"){progress="";hasProgress=false}
 const title=SHORT[v]||g.label;
 document.title=`${g.label} · ${L(title)} — Sid'Compagnon`;
 const props={app:g.app,label:g.label,role:APP_ROLES[g.app],title,progress,percent,hasProgress,gridIcon:GRIDIC,askIcon:IC("message"),i18n:agI18n()};
 if(shIsl("appHead")){try{window.SCIslands.appHead(el,props);return}catch(e){reportErr("island appHead: "+(e&&e.message))}}
 el.innerHTML=`<div class="elan-head-row"><button type="button" class="ah-home" data-go="home" aria-label="${L("Toutes les apps")}"><span class="ah-grid">${GRIDIC}</span></button><span class="ah-brand">${badgeWrap(g.app,LOGO(g.app,"ah-logo"))}<span class="ah-names"><b>${g.label}</b><small>${L(APP_ROLES[g.app])}</small></span></span>${ahBotBtn()}</div><h1 class="elan-title">${L(title)}</h1><div class="elan-progress"><span>${progress}</span><span class="elan-progress-track" ${hasProgress?"":"hidden"} role="progressbar" aria-label="${L("Progression du jour")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}"><i style="width:${percent}%"></i></span></div>`;
 const bar=el.querySelector(".elan-progress-track i");if(bar&&hasProgress){bar.style.width=previous+"%";bar.getBoundingClientRect();requestAnimationFrame(()=>bar.style.width=percent+"%")}

}
// v77 (capture Sid'Note) : un seul bouton Sid'Bot pour tous les bandeaux d'app (bandeau commun et éditeur de notes) ;
// avant, l'éditeur de notes avait sa copie, restée « Claude ». Le clic est géré par elanHeadClick → sbOpen (Sid'Bot, dans l'app).
const ahBotBtn=()=>`<button type="button" class="ah-claude" data-app-claude="1" aria-label="${L("Ouvrir Sid'Bot, l'assistant")}"><span class="ah-chat">${IC("message")}</span><span class="notr">${MARQUES.bot}</span></button>`;
function elanHeadClick(e){const b=e.target.closest("[data-go]");if(b)show(b.dataset.go);if(e.target.closest("[data-app-claude]"))sbOpen(sbAppOfView(data.ui.view)); // v76 : Sid'Bot, dans l'app (plus de lien vers Claude)
}
for(const id of ["vhead","noteAppHead"])$(id).addEventListener("click",elanHeadClick);
let compactMotion=null,headerPointer=false;
// Un bandeau ne doit pas déplacer la cible entre l’appui et le clic.
addEventListener("pointerdown",()=>{headerPointer=true},true);
const headerRelease=()=>{headerPointer=false;requestAnimationFrame(elanCompact)};
addEventListener("pointerup",headerRelease,true);addEventListener("pointercancel",headerRelease,true);
function elanCompact(){const e=$("vhead");if(!e||headerPointer)return;const compact=window.scrollY>24||innerHeight<700||document.documentElement.classList.contains("kb-open");if(e.classList.contains("compact")===compact)return;
 const title=e.querySelector(".elan-title"),before=title?parseFloat(getComputedStyle(title).fontSize):0;if(compactMotion)compactMotion.cancel();e.style.marginBottom="";const scroll=window.scrollY,height=e.offsetHeight,margin=parseFloat(getComputedStyle(e).marginBottom)||0;e.classList.toggle("compact",compact);
 // Garder la hauteur du document au défilement évite le retour forcé à scrollY=0 sur une page courte.
 if(compact&&scroll>24&&innerHeight>=700&&!document.documentElement.classList.contains("kb-open")){e.style.marginBottom=(margin+height-e.offsetHeight)+"px";window.scrollTo(0,scroll)}
 // Le flux prend sa taille finale immédiatement : un clic pendant le défilement garde sa cible.
 if(title&&title.animate&&before){const after=parseFloat(getComputedStyle(title).fontSize);compactMotion=title.animate([{transform:`scale(${before/after})`,opacity:.7},{transform:"scale(1)",opacity:1}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:180,easing:"ease-out"})}}

new MutationObserver(elanCompact).observe(document.documentElement,{attributes:true,attributeFilter:["class"]});
addEventListener("scroll",elanCompact,{passive:true});addEventListener("resize",elanCompact);document.addEventListener("focusin",elanCompact);document.addEventListener("focusout",()=>requestAnimationFrame(elanCompact));

// --- page Espaces et barre latérale (ordinateur) : tous les modules, rangés par espace, avec un chiffre utile ---
function spaceMeta(k){try{
  if(k==="plan"){const t0=iso(today()),n=allT().filter(t=>t.status!=="fait"&&!t.canc&&(t.end||t.date)>=t0).length;return n?`${n} ${L("à venir")}`:""}
  if(k==="todo"){const n=data.todos.filter(t=>!t.done&&!t.paused).length;return n?`${n} ${L(n>1?"ouvertes":"ouverte")}`:""}
  if(k==="pomo"){const m=Math.round(((data.pomo&&data.pomo.log||{})[dayKey(new Date())]||0)/60000);return m?`${m} min ${L("aujourd'hui")}`:""}
  if(k==="nutri"){const n=NU();if(!nutriAllowed()||!n.plan||!n.plan.kcal)return"";const left=Math.round(dayTarget(iso(today())).kcal-sumOf(dayLog(iso(today()))).kcal);return `${fmtFull(Math.max(0,left))} kcal`}
  if(k==="notes"){const n=NT().length;return n?String(n):""}
  if(k==="muscu"){const n=(data.muscu&&data.muscu.sessions||[]).length;return n?`${n} ${L(n>1?"séances":"séance")}`:""}
  return""}catch(e){return""}}
const CHEVR=`<svg class="chev-r" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>`;
function renderSpaces(){
  $("spacesList").innerHTML=GROUPS.map(g=>{const ts=groupTabs(g);if(!ts.length)return"";
    return `<div class="eyebrow sp-h">${L(g.label)}</div><div class="card sp-card">${ts.map(k=>`<button type="button" class="sp-row" data-go="${k}"><span class="sp-ic">${ICON(k)||USERIC}</span><span class="grow">${L(SHORT[k])}</span><span class="sp-meta">${esc(spaceMeta(k))}</span>${CHEVR}</button>`).join("")}</div>`}).join("");
}
$("spacesList").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)show(b.dataset.go)});
// v43 : la barre latérale (ordinateur et tablette) peut être masquée ; le choix est propre à l'appareil (data.ui.sideOff).
// Par défaut : affichée à partir de 960 px, masquée sur tablette (768–959 px). Masquée, la barre du bas de l'app reprend sa place.
const SIDEIC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9.5 4.5v15"/></svg>';
function sideApply(){requestAnimationFrame(navPad);const wide=matchMedia("(min-width:1024px)").matches,u=data.ui||{};
  const on=wide&&(u.sideOff===undefined?innerWidth>=1024:!u.sideOff);
  document.body.classList.toggle("side-off",wide&&!on);document.body.classList.toggle("side-on",on);
  const sb=$("sideShow");if(sb){sb.hidden=!(wide&&!on);sb.setAttribute("aria-expanded","false")}}
function sideToggle(show){data.ui.sideOff=!show;saveUI();sideApply();const f=show?document.querySelector("#side .side-tog"):$("sideShow");if(f)f.focus({preventScroll:true})}
addEventListener("resize",()=>sideApply());
function renderSide(v){const el=$("side");if(!el)return;v=v||data.ui.view;
  // v82 (isolation des notifications) : les compteurs d'une app (« 3 à venir »…) ne s'affichent que dans cette app ou sur l'accueil
  const curApp=v==="home"||v==="spaces"?"":groupOf(v).app,metaOf=(g,k)=>!curApp||curApp===g.app?spaceMeta(k):"";
  if(shIsl("side")){try{window.SCIslands.side(el,{cur:v,i18n:agI18n(),icons:{side:SIDEIC,home:HOMEIC,plus:PLUSIC,user:USERIC},
      groups:GROUPS.map(g=>({app:g.app,label:g.label,items:groupTabs(g).map(k=>({k,icon:ICON(k)||"",label:SHORT[k],badge:0,meta:metaOf(g,k)}))})).filter(g=>g.items.length)});sideApply();return}
    catch(e){reportErr("island side: "+(e&&e.message))}}
  el.innerHTML=`<div class="side-brand">${LOGO("home","side-logo")}<span class="grow">Sid'Compagnon</span><button type="button" class="side-tog" aria-label="${L("Masquer la barre latérale")}" title="${L("Masquer la barre latérale")}" aria-expanded="true" aria-controls="side">${SIDEIC}</button></div>
    <button type="button" class="side-it" data-go="home" aria-current="${v==="home"}"><span class="sp-ic">${HOMEIC}</span><span class="grow">${L("Aujourd'hui")}</span></button>
    <button type="button" class="side-add" data-sadd="1"><span class="sp-ic">${PLUSIC}</span><span class="grow">${L("Ajouter")}</span></button>`+
    GROUPS.map(g=>{const ts=groupTabs(g);if(!ts.length)return"";
      return `<div class="side-grp" data-app="${g.app}"><div class="eyebrow side-h">${g.app!=="home"?LOGO(g.app,"side-applogo"):""}${esc(g.label)}</div>`+ts.map(k=>`<button type="button" class="side-it" data-go="${k}" aria-current="${v===k}"><span class="sp-ic">${ICON(k)||USERIC}</span><span class="grow">${L(SHORT[k])}</span><span class="sp-meta">${esc(metaOf(g,k))}</span></button>`).join("")+`</div>`}).join("");
  sideApply()}
$("sideShow").addEventListener("click",()=>sideToggle(true));
$("side").addEventListener("click",e=>{if(e.target.closest(".side-tog")){sideToggle(false);return}if(e.target.closest("[data-sadd]")){openQuickAdd();return}const b=e.target.closest("[data-go]");if(b)show(b.dataset.go)});
// --- ajout rapide (bouton + de la page Aujourd'hui et de la barre latérale) ---
function openQuickAdd(){const vis=visibleTabs(),acts=[
  ["plan","Une activité","Dans ton agenda",ICON("plan")],["todo","Une tâche","Dans ta liste",ICON("todo")],["notes","Une note","Texte ou photo",ICON("notes")],
  ["nutri","Un repas","Ce que tu manges",ICON("nutri")],["muscu","Une séance","Musculation",ICON("muscu")]].filter(a=>vis.includes(a[0]));
  if(shIsl("quickAdd")){try{window.SCIslands.quickAdd($("qaList"),{i18n:agI18n(),acts:acts.map(([k,t,s,icon])=>({k,t,s,icon}))});$("qaSheet").hidden=false;return}catch(e){reportErr("island quickAdd: "+(e&&e.message))}}
  $("qaList").innerHTML=acts.map(([k,t,s,ic])=>`<button type="button" class="qa-it" data-qa="${k}"><span class="sp-ic">${ic}</span><span class="grow"><b>${L(t)}</b><span class="small muted">${L(s)}</span></span>${CHEVR}</button>`).join("");
  $("qaSheet").hidden=false}
$("qaClose").addEventListener("click",()=>$("qaSheet").hidden=true);
$("qaSheet").addEventListener("click",e=>{if(e.target.id==="qaSheet"){$("qaSheet").hidden=true;return}const b=e.target.closest("[data-qa]");if(!b)return;$("qaSheet").hidden=true;qaGo(b.dataset.qa)});
// v76 : ouvrir directement le bon champ (ajout rapide, premiers pas de l'accueil, états vides)
function qaGo(k){show(k);
  setTimeout(()=>{if(k==="plan")openTaskSheet()
    else if(k==="todo")$("todoIn").focus();
    else if(k==="notes"){if(noteOpenId)closeNote();$("noteNew").click()}
    else if(k==="nutri"){nuGoTab("day");$("nuAsk").focus();$("nuAsk").scrollIntoView({block:"center"})}
    else if(k==="muscu"){$("msName")&&$("msName").focus()}},80)}
// v76 : « Premiers pas » sur l'accueil : trois petites actions réelles, une par app, cochées d'après tes vraies données (rien n'est créé pour toi).
// Facultatif : « Masquer » (data.prefs.tour="hidden"), « Revoir les premiers pas » dans Réglages le relance. Pas de récompense : juste « 1 sur 3 ».
function tourSteps(){const vis=visibleTabs(),st=[];
  if(vis.includes("plan")||vis.includes("todo"))st.push({k:vis.includes("plan")?"plan":"todo",app:"agenda",t:"Ajoute ta première activité",s:"Sid'Journée · un cours, un rendez-vous, une tâche",done:(data.tasks||[]).some(t=>t&&t.src!=="ical")||(data.todos||[]).length>0});
  if(vis.includes("nutri")||vis.includes("muscu"))st.push({k:vis.includes("nutri")&&nutriAllowed()?"nutri":"muscu",app:"fit",t:"Note un repas ou une séance",s:"Sid'Forme · ce que tu manges ou ton entraînement",done:NU().log.length>0||M().sessions.length>0});
  if(vis.includes("notes"))st.push({k:"notes",app:"note",t:"Écris ta première note",s:"Sid'Note · une idée, une liste, un cours",done:NT().length>0});
  return st}
function homeNext(){if(data.prefs&&data.prefs.tour==="hidden")return "";const st=tourSteps();if(!st.length)return "";const n=st.filter(x=>x.done).length;
  if(n===st.length){if(data.prefs.tour!=="done"){data.prefs.tour="done";save()}return ""}
  if(data.prefs.tour==="done")return "";
  return `<section class="hs-tour" aria-labelledby="hsTourT"><div class="hs-tour-h"><b id="hsTourT">${L("Premiers pas")}</b><span class="small muted">${n} ${L("sur")} ${st.length}</span><button type="button" class="linkbtn" id="hsTourHide">${L("Masquer")}</button></div>
    <div class="elan-progress-track hs-tour-bar" role="progressbar" aria-label="${L("Premiers pas")}" aria-valuemin="0" aria-valuemax="${st.length}" aria-valuenow="${n}"><i style="width:${Math.round(n/st.length*100)}%"></i></div>
    <ul class="hs-steps">${st.map(x=>`<li><button type="button" class="hs-step" data-app="${x.app}" data-tourgo="${x.k}" ${x.done?'aria-disabled="true"':""}><span class="hs-check" aria-hidden="true">${x.done?(IC("tick")||""):""}</span><span class="grow"><b>${L(x.t)}</b><span class="small muted">${L(x.s)}</span></span><span class="sr-only">${L(x.done?"Fait":"À faire")}</span></button></li>`).join("")}</ul></section>`}
// --- page Aujourd'hui : la journée en un coup d'œil ---
function inCount(ms){const m=Math.round(ms/60000);if(m<60)return `${L("dans")} ${m} min`;const h=Math.floor(m/60),r=m%60;return `${L("dans")} ${h} h${r?" "+two(r):""}`}
function renderHome(){if(!$("homeBody"))return;
  const now=new Date(),t0=iso(today()),nm=(session&&session.name||"").trim(); // v42 : surnom complet
  $("homeDate").textContent=now.toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{weekday:"long",day:"numeric",month:"long"});
  $("homeHello").textContent=`${L(now.getHours()>=18?"Bonsoir":"Bonjour")}${nm?" "+nm:""}.`;
  $("homeAvatar").textContent=(nm||"S").slice(0,2).toUpperCase();
  const vis=visibleTabs(),T=vis.includes("plan")?allT().filter(t=>t.status!=="fait"&&!t.canc):[];
  const start=/** @type {(t:any)=>any} */(t=>{const d=parse(t.date);const[h,m]=(t.time||"08:00").split(":").map(Number);d.setHours(h,m);return d});
  const next=T.filter(t=>t.time&&start(t)>now).sort((a,b)=>start(a)-start(b))[0]||T.filter(t=>!t.time&&t.date>t0).sort((a,b)=>a.date.localeCompare(b.date))[0];
  // v44.7 : Sid'Compagnon = 3 grandes cartes, une par app (nom, identité, ce qu'elle fait en une ligne, 1 ou 2 repères du jour) ;
  // toucher une carte ouvre l'app. Tout le reste a quitté cette page (il est dans chaque app).
  const cards=[];$("homeBody").dataset.view="simple";
  {const g=APP_GROUPS.find(x=>x.app==="agenda");if(groupTabs(g).length){const it=[];
    if(next){const s=start(next),same=next.date===t0,tm=parse(next.date);tm.setDate(tm.getDate()-1);
      const when=next.time&&same?inCount(s-(+now)):next.time&&iso(tm)===t0?`${L("demain")} · ${next.time}`:`${DOW[s.getDay()]} ${s.getDate()} ${MO[s.getMonth()]}${next.time?" · "+next.time:""}`;
      it.push([L("Prochain"),{u:next.title},when])}
    if(vis.includes("todo")){const n=dayTodos(t0).filter(t=>!t.done).length;it.push([L("Tâches"),n?`${n} ${L(n>1?"tâches aujourd'hui":"tâche aujourd'hui")}`:L("Aucune tâche aujourd'hui"),""])}
    if(!it.length)it.push([L("Prochain"),L("Rien de prévu"),""]);
    cards.push({g,desc:"Ton agenda et tes tâches, jour après jour.",it})}}
  {const g=APP_GROUPS.find(x=>x.app==="fit");if(groupTabs(g).length){const it=[];
    if(vis.includes("nutri")&&nutriAllowed()&&NU().plan&&NU().plan.kcal){const tg=dayTarget(t0).kcal,eat=sumOf(dayLog(t0)).kcal;it.push([L("Nutrition"),`${fmtFull(Math.round(eat))} / ${fmtFull(tg)} kcal`,""])}
    if(vis.includes("muscu")){const nd=coachNext();if(nd)it.push([L("Séance"),{u:nd.name},""])}
    if(!it.length)it.push([L("Pour commencer"),L("Crée ton profil ou ta première séance"),""]);
    cards.push({g,desc:"Musculation, nutrition et graphiques de ta forme.",it:it.slice(0,2)})}}
  {const g=APP_GROUPS.find(x=>x.app==="note");if(groupTabs(g).length){const it=[];
    const last=NT().filter(n=>!n.secret&&(n.title||n.body)).sort((a,b)=>(b.upd||0)-(a.upd||0))[0];
    // v74.5 : titre nettoyé (espaces, retours à la ligne), sinon la première ligne du texte ; coupé proprement au mot
    const nTxt=n=>{const t=String(n.title||"").replace(/\s+/g," ").trim()||(String(n.body||"").split(/\n/).map(x=>x.replace(/\s+/g," ").trim()).find(Boolean)||"");
      return t.length>90?t.slice(0,90).replace(/\s+\S*$/,"")+"…":t};
    if(last&&nTxt(last))it.push([L("Dernière note"),{u:nTxt(last)},""]);
    const nN=NT().length;it.push([L("Classeur"),`${nN} ${L(nN>1?"notes":"note")} · ${NF().length} ${L(NF().length>1?"dossiers":"dossier")}`,""]);
    cards.push({g,desc:"Notes et séances Focus.",it:it.slice(0,2)})}}
  const phrases={agenda:"Organise tes journées",fit:"Entraîne-toi, mange bien",note:"Écris, classe et protège"};
  const models=cards.map(({g,it})=>{let count="0",metric="notes";
    if(g.app==="agenda"){count=String(allT().filter(t=>onDay(t,t0)&&!t.canc&&t.status!=="fait").length);metric="activités restantes aujourd'hui"}
    else if(g.app==="fit"){if(vis.includes("nutri")&&nutriAllowed()&&NU().plan?.kcal){count=fmtFull(Math.max(0,Math.round(dayTarget(t0).kcal-sumOf(dayLog(t0)).kcal)));metric="kcal restantes aujourd'hui"}else{count=String(M().sessions.length);metric="séances"}}
    else{count=String(NT().length);metric=NT().length===1?"note":"notes"}
    return {app:g.app,k:g.k,label:g.label,desc:phrases[g.app],count,metric,functions:groupTabs(g).map(k=>({label:SHORT[k],icon:ICON(k)||""})),items:it.map(([k,v,w])=>({k,v:typeof v==="object"?v.u:v,user:typeof v==="object",w:w||""}))};});
  // v76 : vue simple par défaut (les 3 logos), pour tous les comptes tant que la personne n'a pas choisi « Affichage détaillé » (data.prefs.homeView="detail")
  const detail=homeDetail(),sw=`<button type="button" class="linkbtn" id="homeViewSw" aria-pressed="${detail}">${L(detail?"Affichage simple":"Affichage détaillé")}</button>`;$("homeViewBox").innerHTML=sw;
  // le conteneur peut encore porter la racine React de la vue détaillée : on la démonte avant d'écrire la vue simple (revue Codex)
  if(!detail){try{if(window.SCIslands&&window.SCIslands.unmount)window.SCIslands.unmount($("homeBody"))}catch(e){}$("homeBody").innerHTML=`<div class="hs-grid" role="group" aria-label="${L("Tes applications")}">${models.map(c=>`<button type="button" class="hs-app" data-app="${c.app}" data-gapp="${c.k}" >${badgeWrap(c.app,LOGO(c.app,"hs-logo"))}<span class="hs-name notr">${c.label}</span><span class="hs-role">${L(APP_ROLES[c.app])}</span></button>`).join("")}</div>${homeNext()}`;return}
  $("homeBody").dataset.view="detail";
  if(shIsl("home")){try{window.SCIslands.home($("homeBody"),{i18n:agI18n(),cards:models});return}catch(e){reportErr("island home: "+(e&&e.message))}}
  $("homeBody").innerHTML=`<div class="hc-list">${models.map(c=>`<button type="button" class="hc" data-app="${c.app}" data-gapp="${c.k}"><span class="hc-top">${badgeWrap(c.app,LOGO(c.app,"home-applogo hc-logo"))}<span class="hc-heading"><span class="hc-name">${c.label}</span><span class="hc-desc">${L(c.desc)}</span></span><svg class="hc-go" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></span><span class="hc-main"><span class="hc-count">${c.count}</span><span class="hc-metric">${L(c.metric)}</span></span><span class="hc-detail">${c.items.slice(0,1).map(it=>`<span class="hc-it"><span class="hc-k">${it.k}</span><span class="hc-v">${it.user?`<span class="notr">${esc(it.v)}</span>`:esc(it.v)}</span></span>`).join("")}</span><span class="hc-fns">${c.functions.map(f=>`<span class="hc-fn"><span>${f.icon}</span>${L(f.label)}</span>`).join("")}</span></button>`).join("")}</div>`;
}
const homeDetail=()=>!!(data.prefs&&data.prefs.homeView==="detail");
function setHomeView(v){data.prefs.homeView=v==="detail"?"detail":"simple";save();renderHome();const hs=$("homeViewSel");if(hs)hs.value=data.prefs.homeView;
  toast(v==="detail"?"Affichage détaillé activé":"Affichage simple activé");setTimeout(()=>{const b=$("homeViewSw");if(b)b.focus({preventScroll:true})},30)}
$("homeViewBox").addEventListener("click",e=>{if(e.target.closest("#homeViewSw"))setHomeView(homeDetail()?"simple":"detail")});
$("homeBody").addEventListener("click",e=>{
  if(e.target.closest("#hsTourHide")){data.prefs.tour="hidden";save();renderHome();toast("Premiers pas masqués : tu peux les revoir dans Réglages");return}
  const tg=e.target.closest("[data-tourgo]");if(tg){if(tg.getAttribute("aria-disabled")==="true")return;qaGo(tg.dataset.tourgo);return}
  const ga=e.target.closest("[data-gapp]");if(ga){openGroup(ga.dataset.gapp);return}
  if(e.target.closest("[data-aioff]")){data.ui.aiCardOff=1;saveUI();renderHome();return}
  const hg=e.target.closest("[data-htg]");if(hg){const t=data.todos.find(x=>x.id===hg.dataset.htg);if(t){todoToggle(t);renderHome()}return}
  const hp=e.target.closest("[data-hplan]");if(hp){const t=data.todos.find(x=>x.id===hp.dataset.hplan);if(t){t.day=iso(today());save();renderTodos();renderHome();toast("Prévue aujourd'hui")}return}
  const n=e.target.closest("[data-note-open]");if(n){show("notes");openNote(n.dataset.noteOpen);return}
  const fo=e.target.closest("[data-folder-open]");if(fo){show("notes");noteDir=fo.dataset.folderOpen;renderNotes();window.scrollTo(0,0);return}
  const td=e.target.closest("[data-todo-open]");if(td){goToTodo(td.dataset.todoOpen);return}const b=e.target.closest("[data-go]");if(b)show(b.dataset.go)});
$("homeAvatar").addEventListener("click",()=>show("more"));
$("homeAdd").addEventListener("click",openQuickAdd);
// ouvre « Tâches » directement sur une tâche : filtre et recherche retirés, catégorie dépliée, tâche mise en évidence
function goToTodo(id){const t=data.todos.find(x=>x.id===id);show("todo");if(!t)return;
  TV().cat="all";todoQ="";if($("todoSearch"))$("todoSearch").value="";
  const k=t.cat&&catOf(t.cat)?t.cat:"none";if(TV().fold[k])delete TV().fold[k];tvSave();renderTodos();
  setTimeout(()=>{const r=document.querySelector(`#v-todo [data-tid="${id}"]`);if(!r)return;r.scrollIntoView({block:"center",behavior:"smooth"});
    r.classList.remove("hl");void r.offsetWidth;r.classList.add("hl")},60)}
setInterval(()=>{if(data.ui.view==="home"&&!document.hidden)renderHome()},60000);
function renderTabsCard(){
  if(shIsl("tabsCard")){try{window.SCIslands.tabsCard($("tabsCard"),{i18n:agI18n(),groups:GROUPS.map(g=>({k:g.k,icon:ICON("g-"+g.k)||"",label:g.label,tabs:g.tabs.filter(tabAllowed).map(k=>k==="more"?{k,label:"Réglages",on:true,fixed:true}:{k,label:TABS.find(t=>t[0]===k)[1],on:tabOn(k)})}))});return}catch(e){reportErr("island tabsCard: "+(e&&e.message))}}
  $("tabsCard").innerHTML=GROUPS.map(g=>`<div class="tabgrp">${ICON("g-"+g.k)}${L(g.label)}</div><div class="card">`+
    g.tabs.filter(tabAllowed).map(k=>k==="more"?`<div class="row"><span class="grow">${L("Réglages")}</span><span class="small muted">${L("toujours affiché")}</span></div>`
      :`<label class="row" style="cursor:pointer"><span class="grow">${L(TABS.find(t=>t[0]===k)[1])}</span><input type="checkbox" class="switch" data-tabpref="${k}" ${tabOn(k)?"checked":""}></label>`).join("")+`</div>`).join("");
}
$("tabsCard").addEventListener("change",e=>{const c=e.target.closest("[data-tabpref]");if(!c)return;
  data.prefs.tabs[c.dataset.tabpref]=c.checked;save();applyTabs();renderHomeSel();toast(c.checked?"Onglet affiché":"Onglet masqué")});

// Compteurs de présentation uniquement ; aucun nombre déchiffré avant ouverture.
function elanCoffreMetric(v){
 if(v==="notes"){const n=NT().length;return `${fmtFull(n)} ${L(n===1?"note":"notes")}`}
 if(v==="time")return `${L("Aujourd'hui")} · ${tmFmt(tmToday())}`; // v87 : feuille de temps
 return "";
}
function elanRefreshCoffreMetric(){const v=data.ui.view;if(v!=="notes"&&v!=="time")return;const e=$("vhead").querySelector(".elan-progress>span:first-child");if(e)e.textContent=elanCoffreMetric(v)}

/* ---------- À faire ---------- */
// v39 : tâches planifiées (todo.day = AAAA-MM-JJ). Une tâche pas faite à temps passe toute seule au jour suivant :
// le jour affiché devient aujourd'hui (tDay), sans réécrire les données ; tLate = nombre de jours de retard (badge « reportée »).
const tDay=t=>{if(!t||!t.day)return null;if(t.done)return t.day;const k=iso(today());return t.day<k?k:t.day};
const tLate=t=>!t.done&&t.day&&t.day<iso(today())?Math.round((parse(iso(today()))-parse(t.day))/864e5):0;
const doneDay=t=>t.doneAt?iso(new Date(t.doneAt)):null;
// tâches d'un jour : prévues (ou reportées) ce jour-là, et celles réalisées ce jour-là qui étaient planifiées
const dayTodos=k=>data.todos.filter(t=>!t.paused&&(t.done?t.day&&doneDay(t)===k:tDay(t)===k)).sort((a,b)=>(a.done-b.done)||ordSort(a,b));
function dayLbl(k){const t0=iso(today());if(k===t0)return L("Aujourd'hui");const d=parse(k),tm=new Date(today());tm.setDate(tm.getDate()+1);
  if(k===iso(tm))return L("Demain");return `${DOW[d.getDay()].slice(0,3)}. ${d.getDate()} ${MO[d.getMonth()]}`}
const planChip=t=>{if(t.done||!t.day)return"";const n=tLate(t);return ` <span class="tchip ${n?"late":tDay(t)===iso(today())?"today":""}">${n?`${IC("refresh")} ${L("reportée")}`:esc(dayLbl(t.day))}</span>`};
function todoToggle(t){t.done=!t.done;delete t.paused;if(t.done){t.doneAt=new Date().toISOString();if(t.day&&t.day<iso(today()))t.day=iso(today());toast("Tâche réalisée")}else delete t.doneAt;
  freshId=t.id;todoProgressChange=t.done?"done":"adjust";save();renderTodos();if(navigator.vibrate)navigator.vibrate(10)}
// planifier : aujourd'hui, demain, une date, ou retirer la date
function todoPlan(t,after){const set=k=>{if(k)t.day=k;else delete t.day;t.upd=Date.now();save();renderTodos();if(after)after();toast(k?`${L("Prévue")} : ${dayLbl(k)}`:"Date retirée")};
  const tm=new Date(today());tm.setDate(tm.getDate()+1);
  openActions(L("Planifier"),[{l:"Aujourd'hui",on:t.day===iso(today()),fn:()=>set(iso(today()))},{l:"Demain",on:t.day===iso(tm),fn:()=>set(iso(tm))},
    {l:"Choisir une date…",fn:()=>{const i=$("planPick");i.value=t.day||iso(today());i.onchange=()=>{if(i.value)set(i.value)};try{i.showPicker()}catch(e){i.focus();i.click()}}},
    ...(t.day?[{l:"Retirer la date",fn:()=>set(null)}]:[])])}
let freshId=null,todoQ="",todoProgressChange="adjust";
const PEN=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/></svg>`,PAUSE=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>`;
const DOWL=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
const mlow=i=>LANG==="en"?MOL[i]:MOL[i].toLowerCase();
const two=n=>String(n).padStart(2,"0");
const CHEV=`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
const GRIP=`<svg width="14" height="18" viewBox="0 0 14 18" aria-hidden="true" fill="currentColor"><circle cx="4" cy="4" r="1.6"/><circle cx="10" cy="4" r="1.6"/><circle cx="4" cy="9" r="1.6"/><circle cx="10" cy="9" r="1.6"/><circle cx="4" cy="14" r="1.6"/><circle cx="10" cy="14" r="1.6"/></svg>`;
const TC=()=>data.todoCats||(data.todoCats=[]);
const catOf=id=>TC().find(c=>c.id===id);
function todoDel(id){undoable("Tâche supprimée",[id],()=>{tomb(id);data.todos=data.todos.filter(x=>x.id!==id)},{after:renderTodos})}
// v34 : une ligne simple : rond (réaliser), titre (toucher = modifier), « ⋯ » pour le reste (suspendre, déplacer, supprimer)
const MORE=`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19" cy="12" r="1.9"/></svg>`;
const ttlBtn=(t,extra)=>`<button type="button" class="grow ttl ttl-btn" data-edit="todo:${t.id}">${esc(t.title)}${extra||""}</button>`;
const moreBtn=t=>`<button class="pen" data-tmore="${t.id}" aria-label="Plus d'actions">${MORE}</button>`;
function todoRow(t){
  if(t.done){const d=new Date(t.doneAt||t.createdAt);
    return `<div class="row done ${t.id===freshId?"fresh":""}"><span class="donetime">${two(d.getHours())}:${two(d.getMinutes())}</span>
    <button class="check" data-tg="${t.id}" aria-label="Remettre à faire">${CHECK}</button>${ttlBtn(t,catLbl(t))}${moreBtn(t)}</div>`}
  if(t.paused)return `<div class="row paused ${t.id===freshId?"fresh":""}">${ttlBtn(t,catLbl(t))}
    <button class="resume" data-resume="${t.id}">Reprendre</button>${moreBtn(t)}</div>`;
  return `<div class="row ${t.id===freshId?"fresh":""}" data-tid="${t.id}">
    ${todoQ?"":`<button class="grip" data-grip="1" aria-label="Déplacer" title="Maintenir et glisser pour déplacer">${GRIP}</button>`}
    <button class="check" data-tg="${t.id}" aria-label="Terminer">${""}</button>${ttlBtn(t,planChip(t))}${moreBtn(t)}</div>`;
}
// fenêtre d'actions réutilisable : openActions(titre, [{l, fn, danger, on}])
function openActions(title,items){$("actTitle").textContent=title;$("actList").querySelectorAll("[data-c2]").forEach(c2Off); // v70 : un bouton encore armé est remis avant le nouveau contenu
  if(shIsl("actList")){try{window.SCIslands.actList($("actList"),{items:items.map(it=>({l:it.l,danger:!!it.danger,on:!!it.on})),check:CHECK,i18n:agI18n()});$("actSheet")._items=items;$("actSheet").hidden=false;return}
    catch(e){reportErr("island actList: "+(e&&e.message));try{window.SCIslands.unmount($("actList"))}catch(_){}}}
  $("actList").innerHTML=items.map((it,i)=>`<button type="button" class="act-it ${it.danger?"danger":""}" data-act="${i}" ${it.on?'aria-pressed="true"':""}>${esc(L(it.l))}${it.on?CHECK:""}</button>`).join("");
  $("actSheet")._items=items;$("actSheet").hidden=false}
const closeActions=()=>{$("actSheet").hidden=true};
$("actSheet").addEventListener("click",e=>{if(e.target.id==="actSheet"||e.target.closest("#actClose")){closeActions();return}
  const b=e.target.closest("[data-act]");if(!b)return;const it=$("actSheet")._items[+b.dataset.act];
  if(it.danger){confirm2(b,()=>{if(!it.keep)closeActions();it.fn()});return}
  if(!it.keep)closeActions();it.fn()});
function todoActions(id){const t=data.todos.find(x=>x.id===id);if(!t)return;
  const it=[{l:"Modifier",fn:()=>openEdit("todo:"+id)}];
  if(!t.done)it.push({l:t.day?"Changer la date":"Planifier un jour",fn:()=>todoPlan(t)});
  if(!t.done)it.push(t.paused?{l:"Reprendre",fn:()=>{delete t.paused;delete t.pausedAt;freshId=t.id;save();renderTodos();toast("Tâche reprise")}}
    :{l:"Mettre en suspens",fn:()=>{t.paused=true;t.pausedAt=new Date().toISOString();freshId=t.id;save();renderTodos();toast("Tâche mise en suspens")}});
  else it.push({l:"Remettre à faire",fn:()=>{t.done=false;delete t.doneAt;freshId=t.id;save();renderTodos()}});
  if(TC().length)it.push({l:"Déplacer vers une catégorie",fn:()=>openActions(L("Déplacer vers"),[{l:"Sans catégorie",on:!t.cat,fn:()=>{delete t.cat;save();renderTodos()}},
    ...TC().map(c=>({l:c.name,on:t.cat===c.id,fn:()=>{t.cat=c.id;save();renderTodos();toast(`${L("Rangé dans")} « ${c.name} »`)}}))])});
  it.push({l:"Supprimer",danger:true,fn:()=>todoDel(id)});
  openActions(t.title,it)}
// petite étiquette de catégorie (dans « Toutes » seulement)
function catLbl(t){const c=t.cat&&catOf(t.cat);return c&&curCat()==="all"?` <span class="small muted">· ${esc(c.name)}</span>`:""}
const mondayOf=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
function doneGroups(list){
  // année > mois > semaine > jour, du plus récent au plus ancien
  let h="",Y=null,M=null,W=null,D=null,open=false;
  const close=()=>{if(open){h+="</div>";open=false}};
  for(const t of list){
    const d=new Date(t.doneAt||t.createdAt),y=d.getFullYear(),m=d.getMonth(),mon=mondayOf(d),w=iso(mon),dk=iso(d);
    if(y!==Y){close();h+=`<div class="grp-y">${y}</div>`;Y=y;M=null}
    if(m!==M){close();h+=`<div class="grp-m">${MOL[m]}</div>`;M=m;W=null}
    if(w!==W){close();const sun=new Date(mon);sun.setDate(sun.getDate()+6);
      h+=`<div class="grp-w">${L("Semaine du")} ${mon.getDate()}${mon.getMonth()!==sun.getMonth()?" "+MO[mon.getMonth()]:""} ${L("au")} ${sun.getDate()} ${MO[sun.getMonth()]}</div>`;W=w;D=null}
    if(dk!==D){if(!open){h+='<div class="card" style="margin-bottom:8px">';open=true}h+=`<div class="grp-d">${DOWL[d.getDay()]} ${d.getDate()} ${mlow(m)}</div>`;D=dk}
    h+=todoRow(t);
  }
  close();return h;
}
// v28 : catégories repliées, sections ouvertes et catégorie choisie sont gardées dans le compte (data.prefs.todoView) :
// on retrouve Tâches comme on l'a laissé, même après avoir fermé l'app ou sur un autre appareil
function TV(){const p=data.prefs;if(!p.todoView){const u=data.ui||{};p.todoView={fold:{...(u.todoFold||{})},doneOpen:!!u.doneOpen,pausedOpen:u.pausedOpen!==false,cat:u.todoCat||"all",showFin:!!u.showDoneCats,doneCal:false}}
  const v=p.todoView;v.fold=v.fold||{};return v}
const tvSave=()=>{data.prefs.todoView={...TV()};save()};
// v28 : tâches réalisées en calendrier : chaque jour montre combien de tâches ont été faites ; toucher un jour affiche sa liste
let dcMonth=null,dcSel=null;
function doneCal(list){const byDay={};list.forEach(t=>{const k=iso(new Date(t.doneAt||t.createdAt));(byDay[k]=byDay[k]||[]).push(t)});
  const now=new Date(),cur=now.getFullYear()*12+now.getMonth();if(dcMonth===null)dcMonth=cur;
  const y=Math.floor(dcMonth/12),m=dcMonth%12,first=new Date(y,m,1),shift=(first.getDay()+6)%7,nd=new Date(y,m+1,0).getDate(),tk=iso(now);
  const max=Math.max(1,...Object.entries(byDay).filter(([k])=>k.startsWith(`${y}-${two(m+1)}`)).map(([,v])=>v.length));
  const monthN=Object.entries(byDay).filter(([k])=>k.startsWith(`${y}-${two(m+1)}`)).reduce((a,[,v])=>a+v.length,0);
  let g="";for(let i=0;i<shift;i++)g+="<span></span>";
  for(let d=1;d<=nd;d++){const k=`${y}-${two(m+1)}-${two(d)}`,n=(byDay[k]||[]).length,lv=n?Math.ceil(n/max*4):0;
    g+=`<button type="button" class="dc-d lv${lv} ${k===tk?"td":""}" data-dcday="${k}" aria-pressed="${dcSel===k}" ${n?"":"disabled"} aria-label="${d} ${MOL[m]} : ${n}"><span>${d}</span>${n?`<b>${n}</b>`:""}</button>`}
  const sel=dcSel&&byDay[dcSel];const sd=dcSel?parse(dcSel):null;
  return `<div class="card dc"><div class="dc-top"><button type="button" class="mini" data-dcm="${dcMonth-1}" aria-label="${L("Mois précédent")}">${IC("chev")}</button><b>${L(MOL[m])} ${y}</b><button type="button" class="mini" data-dcm="${dcMonth+1}" ${dcMonth>=cur?"disabled":""} aria-label="${L("Mois suivant")}">${IC("chev")}</button></div>
    <div class="small muted" style="text-align:center;margin:-2px 0 8px">${monthN} ${L(monthN>1?"tâches réalisées ce mois-ci":"tâche réalisée ce mois-ci")}</div>
    <div class="dc-g">${[...({fr:"LMMJVSD",en:"MTWTFSS"}[LANG]||"LMMJVSD")].map(x=>`<i>${x}</i>`).join("")}${g}</div></div>`+
    (sel?`<div class="grp-d" style="margin:10px 4px 6px">${DOWL[sd.getDay()]} ${sd.getDate()} ${mlow(sd.getMonth())} · ${sel.length} ${L(sel.length>1?"tâches":"tâche")}</div><div class="card">${sel.map(todoRow).join("")}</div>`
      :`<p class="small muted" style="text-align:center;margin:10px 0 0">${L("Touche un jour pour voir ce que tu as fait.")}</p>`)}
const curCat=()=>{const c=TV().cat||"all";return c==="all"||c==="none"||catOf(c)?c:"all"};
const ordSort=(a,b)=>((typeof a.ord==="number"?a.ord:1e9)-(typeof b.ord==="number"?b.ord:1e9))||a.createdAt.localeCompare(b.createdAt);
let catEditing=false,todoDragging=false,todoRenderPending=false;
function renderTodos(){
  if(todoDragging){todoRenderPending=true;return}
  const q=norm(todoQ),match=t=>!q||fold(t.title).includes(fold(todoQ.trim()));
  const cc=curCat(),inCat=t=>cc==="all"||(cc==="none"?!(t.cat&&catOf(t.cat)):t.cat===cc);
  const all=data.todos.filter(inCat),cats=TC();
  const open=all.filter(t=>!t.done&&!t.paused&&match(t)).sort(ordSort);
  const paused=all.filter(t=>!t.done&&t.paused&&match(t)).sort((a,b)=>(a.pausedAt||"").localeCompare(b.pausedAt||""));
  const done=all.filter(t=>t.done&&match(t)).sort((a,b)=>(b.doneAt||"").localeCompare(a.doneAt||""));
  const doneOpen=q?true:!!TV().doneOpen,pausedOpen=q?true:TV().pausedOpen!==false;
  // catégories
  const openN=id=>data.todos.filter(t=>!t.done&&!t.paused&&(id==="none"?!(t.cat&&catOf(t.cat)):t.cat===id)).length;
  // une catégorie dont toutes les tâches sont réalisées quitte la rangée du haut (rangée dans « ✓ Terminées »)
  const finished=c=>!openN(c.id)&&!data.todos.some(t=>t.cat===c.id&&t.paused)&&data.todos.some(t=>t.cat===c.id&&t.done);
  const fin=cats.filter(finished),showFin=!!TV().showFin||fin.some(c=>c.id===cc);
  const isl=window.SCIslands&&window.SCIslands.todos&&!window.__noIslands;
  if(!isl)$("todoCats").innerHTML=`<button class="pill" data-tcat="all" aria-pressed="${cc==="all"}">${L("Toutes")}</button>`+
    cats.filter(c=>!finished(c)).map(c=>`<button class="pill" data-tcat="${c.id}" data-user-label="" title="${esc(c.name)}" aria-label="${esc(c.name)}" aria-pressed="${cc===c.id}"><span class="cat-name notr">${esc(c.name)}</span><span class="cnt">${openN(c.id)||""}</span></button>`).join("")+
    (fin.length?`<button class="pill" data-tcatfin="1" aria-pressed="${showFin}">${CHECK} ${fin.length} ${L(fin.length>1?"terminées":"terminée")}</button>`+(showFin?fin.map(c=>`<button class="pill" data-tcat="${c.id}" data-user-label="" title="${esc(c.name)}" aria-label="${esc(c.name)}" aria-pressed="${cc===c.id}" style="opacity:.75">${CHECK}<span class="cat-name notr">${esc(c.name)}</span></button>`).join(""):""):"")+
    `<button class="pill add" data-tcatnew="1">${IC("plus")} ${L("Catégorie")}</button>`;
  const foldKeys=[...new Set(open.map(t=>t.cat&&catOf(t.cat)?t.cat:"none"))],foldAll=$("todoFoldAll"),allFolded=foldKeys.every(k=>TV().fold[k]);foldAll.hidden=cc!=="all"||foldKeys.length<2;foldAll.title=foldAll.ariaLabel=L(allFolded?"Tout déplier":"Tout replier");foldAll.setAttribute("aria-expanded",String(!allFolded));
  const cat=catOf(cc);
  $("catBar").hidden=!cat;
  if(cat&&!isl){const tot=data.todos.filter(t=>t.cat===cat.id&&!t.paused).length,dn=data.todos.filter(t=>t.cat===cat.id&&t.done).length;
    $("catBar").innerHTML=catEditing?`<form id="catRename" style="display:flex;gap:8px;width:100%"><input id="catRenIn" value="${esc(cat.name)}" aria-label="Nouveau nom" autocomplete="off"><button class="btn ghost" type="submit">OK</button></form>`
      :`<div class="grow"><b>${esc(cat.name)}</b><div class="small muted">${tot?`${dn}/${tot} ${L("réalisées")}`:L("Aucune tâche pour l'instant")}</div></div>
        <div class="cat-prog" style="width:70px"><i style="width:${tot?dn/tot*100:0}%"></i></div>
        <button class="mini" data-catren="1">${L("Renommer")}</button><button class="x" data-catdel="1" aria-label="Supprimer la catégorie">${IC("close")}</button>`}
  $("todoIn").placeholder=cat?`${L("Nouvelle tâche dans")} « ${cat.name} »…`:L("Nouvelle tâche…");
  // liste à faire
  const emptyMsg=`<div class="card"><div class="empty">${q?"Aucune tâche à faire ne correspond.":all.some(t=>t.done)?"Tout est réalisé. Bravo !":cat?"Aucune tâche dans cette catégorie. Ajoute-en une ci-dessus.":"Aucune tâche. Ajoute-en une ci-dessus."}</div></div>`;
  if(isl){}
  else if(cc==="all"&&cats.length&&open.length){
    // v44.6 : les tâches sans catégorie d'abord, puis les catégories
    const groups=[{c:null,items:open.filter(t=>!(t.cat&&catOf(t.cat)))},...cats.map(c=>({c,items:open.filter(t=>t.cat===c.id)}))].filter(g=>g.items.length);
    // chaque catégorie peut être repliée (réglage propre à cet appareil)
    const fold=TV().fold;
    const fbtn=(k,n)=>`<button class="foldc" data-tfold="${k}" aria-expanded="${!fold[k]}" aria-label="${L(fold[k]?"Déplier":"Replier")}">${CHEV}</button>`;
    const body=(k,items)=>fold[k]?"":`<div class="card" data-group="${k}">${items.map(todoRow).join("")}</div>`;
    const cnt=(k,n)=>fold[k]?`<span class="fold-n">${n}</span>`:"";
    $("todoOpen").innerHTML=groups.map(g=>{
      if(!g.c)return `<div class="cat-h">${fbtn("none")}<h2>${L("Sans catégorie")}</h2>${cnt("none",g.items.length)}</div>${body("none",g.items)}`;
      const tot=data.todos.filter(t=>t.cat===g.c.id&&!t.paused).length,dn=data.todos.filter(t=>t.cat===g.c.id&&t.done).length;
      return `<div class="cat-h">${fbtn(g.c.id)}<h2><button class="back" data-user-label="" title="${esc(g.c.name)}" aria-label="${esc(g.c.name)}" data-tcat="${g.c.id}" style="padding:0;font:inherit;color:inherit;text-transform:inherit;letter-spacing:inherit"><span class="cat-title notr">${esc(g.c.name)}</span>${IC("chev")}</button></h2>${cnt(g.c.id,g.items.length)}<span class="small muted">${dn}/${tot}</span><div class="cat-prog"><i style="width:${tot?dn/tot*100:0}%"></i></div></div>${body(g.c.id,g.items)}`}).join("");
  }else $("todoOpen").innerHTML=open.length?`<div class="card" data-group="${cc}">${open.map(todoRow).join("")}</div>`:emptyMsg;
  $("foldPaused").hidden=!paused.length;
  $("pausedTitle").textContent=`${L("En suspens")} (${paused.length})`;$("pausedArrow").textContent=L(pausedOpen?"Masquer":"Afficher");
  if(!isl)$("todoPaused").innerHTML=pausedOpen?paused.map(todoRow).join(""):"";$("todoPaused").hidden=!pausedOpen||!paused.length;
  $("foldDone").hidden=!done.length;
  $("doneTitle").textContent=`${L("Réalisées")} (${done.length})`;$("doneArrow").textContent=L(doneOpen?"Masquer":"Afficher");
  $("doneView").hidden=!doneOpen||!done.length||!!q;$("doneView").querySelectorAll("[data-dv]").forEach(b=>b.setAttribute("aria-pressed",String((b.dataset.dv==="cal")===!!TV().doneCal)));
  if(!isl)$("todoDone").innerHTML=doneOpen?(TV().doneCal&&!q?doneCal(done):doneGroups(done)):"";$("todoDone").hidden=!doneOpen||!done.length;
  const n=all.length,nd=all.filter(t=>t.done).length,no=data.todos.filter(t=>!t.done&&!t.paused).length;
  $("pfill").style.width=n?(nd/n*100)+"%":"0";
  $("ptext").textContent=n?`${nd}/${n}`:"";
  setBadge("todo",no);
  // v54 (#3) : listes rendues par React (même rendu) ; en cas d'erreur, ancien rendu
  if(isl){try{const v=TV();if(dcMonth===null){const n=new Date();dcMonth=n.getFullYear()*12+n.getMonth()}
      window.SCIslands.todos({cats:$("todoCats"),bar:$("catBar"),open:$("todoOpen"),paused:$("todoPaused"),done:$("todoDone")},
        {todos:data.todos,cats,open,paused,done,view:{cat:cc,fold:v.fold,doneOpen:!!v.doneOpen,pausedOpen:v.pausedOpen!==false,showFin:!!v.showFin,doneCal:!!v.doneCal},
         search:!!q,grip:!todoQ,catEditing,freshId,today:iso(today()),dcMonth,dcSel,i18n:{...agI18n(),DOW,DOWL,lang:LANG||"fr"}})}
    catch(e){reportErr("island todos: "+(e&&e.message));window.__noIslands=true;try{renderTodos()}finally{window.__noIslands=false}return}}
  if(data.ui.view==="todo"){$("vhead").dataset.progressChange=todoProgressChange;renderVhead("todo")}todoProgressChange="adjust";freshId=null;
}
$("todoSearch").addEventListener("input",e=>{todoQ=e.target.value;renderTodos()});
// v44.6 : la recherche s'ouvre avec la loupe (et se referme vide)
$("todoSearchBtn").addEventListener("click",()=>{const i=$("todoSearch"),open=i.hidden;i.hidden=!open;$("todoSearchBtn").setAttribute("aria-expanded",open);
  if(open)i.focus();else if(todoQ){todoQ="";i.value="";renderTodos()}});
$("todoSearch").addEventListener("blur",e=>{if(!e.target.value)setTimeout(()=>{if(!$("todoSearch").value&&document.activeElement!==$("todoSearch")){$("todoSearch").hidden=true;$("todoSearchBtn").setAttribute("aria-expanded","false")}},150)});
// crée (ou retrouve) une catégorie à partir de son nom
function catMake(name){const v=name.trim().replace(/\s+/g," ");if(!v)return null;
  let c=TC().find(x=>norm(x.name)===norm(v));const isNew=!c;if(!c){c={id:uid(),name:v};TC().push(c)}
  TV().cat=c.id;$("catIn").value="";$("catForm").hidden=true;return {c,isNew}}
$("todoForm").addEventListener("submit",e=>{
  e.preventDefault();const v=$("todoIn").value.trim();if(!v)return;
  // v28 : nom de catégorie tapé mais pas validé → la catégorie est créée et la tâche y est rangée
  if(!$("catForm").hidden&&$("catIn").value.trim()){const r=catMake($("catIn").value);if(r&&r.isNew)toast(`${L("Catégorie créée")} : ${r.c.name}`)}
  // v85 : le texte est gardé tel quel ; seule une date sans équivoque (« demain », « jeudi », « le 12/11 ») planifie la tâche, et on le dit.
  // Une erreur s'affiche au lieu d'échouer en silence, et le texte reste dans le champ pour réessayer.
  /** @type {any} */let t=null,kept=false;
  try{
    const q=parseQuick(v,null,true),dated=!!(q.date&&q.title&&q.title!==v);
    t={id:uid(),title:dated?q.title:v,createdAt:new Date().toISOString(),done:false};
    if(dated)t.day=q.date; // v39 : « Appeler maman demain » → prévue demain
    const cc=curCat();if(catOf(cc))t.cat=cc;
    if(!session)throw Error(L("session fermée, reconnecte-toi"));
    data.todos.push(t);freshId=t.id;save();kept=true;$("todoIn").value="";
    try{renderTodos()}catch(err){toast(`${L("Tâche enregistrée, mais l'affichage a échoué")} : ${err&&err.message||err}`,6000);return}
    if(dated)toast(`${L("Prévue")} : ${dayLbl(t.day)}`);
  }catch(err){
    if(!kept&&t)data.todos=data.todos.filter(x=>x!==t); // rien n'est gardé à moitié : le texte reste dans le champ
    toast(`${L("Tâche non enregistrée")} : ${err&&err.message||err}`,6000);
  }
});
$("catForm").addEventListener("submit",e=>{
  e.preventDefault();const v=$("catIn").value.trim().replace(/\s+/g," ");if(!v)return;
  if(TC().some(c=>norm(c.name)===norm(v))){toast("Cette catégorie existe déjà");return}
  catMake(v);save();renderTodos();toast("Catégorie créée");$("todoIn").focus();
});
$("foldDone").addEventListener("click",()=>{const v=TV();v.doneOpen=!v.doneOpen;tvSave();renderTodos()});
$("foldPaused").addEventListener("click",()=>{const v=TV();v.pausedOpen=v.pausedOpen===false;tvSave();renderTodos()});
$("doneView").addEventListener("click",e=>{const b=e.target.closest("[data-dv]");if(!b)return;TV().doneCal=b.dataset.dv==="cal";tvSave();renderTodos()});
$("v-todo").addEventListener("submit",e=>{if(e.target.id!=="catRename")return;e.preventDefault();
  const c=catOf(curCat()),v=$("catRenIn").value.trim().replace(/\s+/g," ");if(c&&v){c.name=v;save()}catEditing=false;renderTodos()});
document.getElementById("v-todo").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  const find=id=>data.todos.find(x=>x.id===id);
  if(b.dataset.dcday){dcSel=dcSel===b.dataset.dcday?null:b.dataset.dcday;renderTodos();return}
  if(b.dataset.dcm){dcMonth=+b.dataset.dcm;dcSel=null;renderTodos();return}
  if(b.dataset.tcat){TV().cat=b.dataset.tcat;catEditing=false;tvSave();$("catForm").hidden=true;renderTodos();return}
  if(b.dataset.tfold){const f=TV().fold,k=b.dataset.tfold;if(f[k])delete f[k];else f[k]=1;tvSave();renderTodos();return}
  if(b.dataset.tfoldall){const ks=[...document.querySelectorAll("#todoOpen [data-tfold]")].map(x=>x.dataset.tfold),f=TV().fold;
    const close=ks.some(k=>!f[k]);ks.forEach(k=>{if(close)f[k]=1;else delete f[k]});tvSave();renderTodos();return}
  if(b.dataset.tcatfin){const v=TV();v.showFin=!v.showFin;tvSave();renderTodos();return}
  if(b.dataset.tcatnew){const f=$("catForm");f.hidden=!f.hidden;if(!f.hidden)$("catIn").focus();return}
  if(b.dataset.catren){catEditing=true;renderTodos();const i=$("catRenIn");i.focus();i.select();return}
  if(b.dataset.catdel){const c=catOf(curCat());if(!c||!c2ok(b))return;const had=data.todos.filter(t=>t.cat===c.id).map(t=>t.id);
    undoable("Catégorie supprimée, ses tâches sont gardées",[c.id],()=>{tomb(c.id);data.todos.forEach(t=>{if(t.cat===c.id)delete t.cat});data.todoCats=TC().filter(x=>x!==c);TV().cat="all";tvSave()},
      {after:renderTodos,revert:()=>{data.todos.forEach(t=>{if(had.includes(t.id))t.cat=c.id});TV().cat=c.id;tvSave()}});return}
  if(b.dataset.tg){const t=find(b.dataset.tg);if(!t)return;todoToggle(t)}
  else if(b.dataset.pause){const t=find(b.dataset.pause);t.paused=true;t.pausedAt=new Date().toISOString();freshId=t.id;save();renderTodos();toast("Tâche mise en suspens")}
  else if(b.dataset.resume){const t=find(b.dataset.resume);delete t.paused;delete t.pausedAt;freshId=t.id;save();renderTodos();toast("Tâche reprise")}
  else if(b.dataset.del)todoDel(b.dataset.del);
  else if(b.dataset.tmore)todoActions(b.dataset.tmore);
});
// glisser-déposer pour changer l'ordre (poignée ⠿)
$("todoOpen").addEventListener("pointerdown",e=>{
  const g=e.target.closest("[data-grip]");if(!g)return;
  const row=g.closest(".row"),box=row.parentElement;if(!box||!box.dataset.group)return;
  e.preventDefault();
  const rows=[...box.querySelectorAll(":scope > .row[data-tid]")],from=rows.indexOf(row);
  const tops=rows.map(r=>r.offsetTop),hts=rows.map(r=>r.offsetHeight),y0=e.clientY,sy0=window.scrollY;
  let to=from,raf=null,lastY=e.clientY,lastX=e.clientX,pill=null;todoDragging=true;
  row.classList.add("dragging");rows.forEach(r=>{if(r!==row)r.classList.add("drop-anim")});
  try{g.setPointerCapture(e.pointerId)}catch(x){}
  if(navigator.vibrate)navigator.vibrate(10);
  const place=()=>{
    const dy=lastY-y0+(window.scrollY-sy0);row.style.transform=`translateY(${dy}px)`;
    const mid=tops[from]+hts[from]/2+dy;
    // nouvelle position = nombre de lignes dont le centre est au-dessus
    let k=0;for(let i=0;i<rows.length;i++){if(i!==from&&mid>tops[i]+hts[i]/2)k++}to=k;
    rows.forEach((r,i)=>{if(i===from)return;let s=0;if(from<to&&i>from&&i<=to)s=-hts[from];if(from>to&&i>=to&&i<from)s=hts[from];r.style.transform=s?`translateY(${s}px)`:""});
  };
  const scroller=()=>{if(!todoDragging)return;if(lastY<90)window.scrollBy(0,-8);else if(lastY>innerHeight-130)window.scrollBy(0,8);place();raf=requestAnimationFrame(scroller)};
  raf=requestAnimationFrame(scroller);
  // la rangée des catégories reste visible pendant le glisser
  document.body.classList.add("todo-dragging");
  // v28 : lâcher la tâche sur une pastille de catégorie (en haut) la range dans cette catégorie
  const overPill=()=>{const el=document.elementFromPoint(lastX,lastY),p=el&&el.closest("#todoCats [data-tcat]");
    if(p!==pill){if(pill)pill.classList.remove("drop");pill=p;if(pill)pill.classList.add("drop")}};
  const mv=ev=>{lastY=ev.clientY;lastX=ev.clientX;place();row.style.visibility="hidden";overPill();row.style.visibility=""};
  const up=()=>{
    g.removeEventListener("pointermove",mv);g.removeEventListener("pointerup",up);g.removeEventListener("pointercancel",up);
    cancelAnimationFrame(raf);todoDragging=false;document.body.classList.remove("todo-dragging");
    rows.forEach(r=>{r.classList.remove("dragging","drop-anim");r.style.transform=""});
    if(pill){const t=data.todos.find(x=>x.id===row.dataset.tid),k=pill.dataset.tcat,c=catOf(k);pill.classList.remove("drop");
      if(t&&k!=="all"&&(c?t.cat!==c.id:t.cat)){if(c)t.cat=c.id;else delete t.cat;delete t.ord;freshId=t.id;save();toast(c?`${L("Rangée dans")} « ${c.name} »`:L("Tâche sortie de sa catégorie"))}
      todoRenderPending=false;renderTodos();return}
    const ids=rows.map(r=>r.dataset.tid),[m]=ids.splice(from,1);ids.splice(to,0,m);
    if(to!==from){ids.forEach((id,i)=>{const t=data.todos.find(x=>x.id===id);if(t)t.ord=i});save()}
    todoRenderPending=false;renderTodos();
  };
  g.addEventListener("pointermove",mv);g.addEventListener("pointerup",up);g.addEventListener("pointercancel",up);
});

/* ---------- Planning ---------- */
let calY=new Date().getFullYear(),calM=new Date().getMonth(),selDay=null,calMode="month",planQ="",qOpen=false,zoomFrom=null;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const DOW=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];
const toMin=h=>{if(!h)return null;const[a,b]=h.split(":").map(Number);return a*60+b};
const hrs=t=>t.time?(t.timeEnd?`${t.time}–${t.timeEnd}`:t.time):"";
const sk=t=>t.date+(t.time||"99:99");
const onDay=(t,k)=>t.date===k||(t.end&&t.date<=k&&t.end>=k);
// v47 (#16) : grilles de calendrier communes (agenda, nutrition, choix de jours) : mêmes classes .day / .ym partout
function monthGrid(y,m,cell){const first=new Date(y,m,1),lead=(first.getDay()+6)%7,n=new Date(y,m+1,0).getDate();
  let h="";for(let i=0;i<lead;i++)h+=`<span class="day out"></span>`;for(let d=1;d<=n;d++)h+=cell(iso(new Date(y,m,d)),d);return h}
function yearGrid(y,cls){const now=today();let h="";
  for(let m=0;m<12;m++){const first=new Date(y,m,1),lead=(first.getDay()+6)%7,n=new Date(y,m+1,0).getDate();
    let g="";for(let i=0;i<lead;i++)g+="<i></i>";
    for(let d=1;d<=n;d++)g+=`<i class="${cls(iso(new Date(y,m,d)))}">${d}</i>`;
    h+=`<button class="ym ${y===now.getFullYear()&&m===now.getMonth()?"cur":""}" data-ym="${m}" aria-label="${MOL[m]} ${y}"><b>${MOL[m]}</b><div class="ym-g">${g}</div></button>`}return h}
// v53 (#3) : textes des îlots de l'agenda (tr = traduction avec les motifs, comme la traduction automatique du DOM)
const agI18n=()=>({tr:x=>LANG&&LANG!=="fr"?trStr(x):x,L,MOL,MO,lang:LANG,locale:LANG==="en"?"en-GB":"fr-BE"});
function renderMonth(){
  const T=allT(),tIso=iso(today());
  if(shIsl("calTitle")){try{window.SCIslands.calTitle($("calTitle"),{mo:MOL[calM],y:calY,i18n:agI18n()})}catch(e){reportErr("island calTitle: "+(e&&e.message))}}
  else $("calTitle").innerHTML=`${MOL[calM]} ${calY} <span class="yr-ic">▦ ${L("Année")}</span>`;$("calTitle").setAttribute("aria-label",`${MOL[calM]} ${calY}, ${L("voir toute l'année")}`);
  if(window.SCIslands&&window.SCIslands.agMonth&&!window.__noIslands){try{window.SCIslands.agMonth($("calDays"),{y:calY,m:calM,today:tIso,tasks:T,color:colorOf,i18n:agI18n()});return}catch(e){reportErr("island agMonth: "+(e&&e.message))}}
  const h=monthGrid(calY,calM,(k,d)=>{
    const per=T.filter(t=>t.end&&t.date<=k&&t.end>=k).slice(0,2);
    const pts=T.filter(t=>!t.end&&t.date===k);
    const bars=per.map(t=>`<i class="${t.date===k?"s":""} ${t.end===k?"e":""}" style="--c:var(${colorOf(t)})"></i>`).join("");
    const dots=pts.slice(0,3).map(t=>`<i style="--c:var(${colorOf(t)});opacity:${t.status==="fait"||t.canc?.35:1}"></i>`).join("");
    return `<button class="day ${k===tIso?"today":""} ${k<tIso?"past":""}" data-day="${k}" aria-label="${d} ${MOL[calM]}${per.length+pts.length?", "+(per.length+pts.length)+" élément(s)":""}"><span class="num">${d}</span><span class="marks">${bars?`<span class="bars">${bars}</span>`:""}${dots?`<span class="dots">${dots}</span>`:""}</span></button>`});
  $("calDays").innerHTML=h;
}
// v39 : tâches du jour dans l'agenda (cocher, ajouter pour ce jour) ; les reportées arrivent sur aujourd'hui
function dayTasksBox(k){if(!visibleTabs().includes("todo"))return"";const list=dayTodos(k),past=k<iso(today());
  const row=t=>`<div class="dt-row ${t.done?"done":""}"><button type="button" class="check" data-dtg="${t.id}" aria-label="${L(t.done?"Remettre à faire":"Terminer")}">${t.done?CHECK:""}</button><button type="button" class="grow ttl ttl-btn" data-dtmore="${t.id}">${esc(t.title)}${tLate(t)?` <span class="tchip late">${GI("refresh")} ${L("reportée")}</span>`:""}</button></div>`;
  return `<div class="card dt-box"><div class="dt-h"><b>${IC("check")||""} ${L("Tâches du jour")}</b><span class="small muted">${list.filter(t=>t.done).length}/${list.length}</span></div>
    ${list.map(row).join("")||`<div class="small muted dt-empty">${L(past?"Aucune tâche ce jour-là.":"Aucune tâche prévue. Ajoute-en une ci-dessous.")}</div>`}
    ${past?"":`<form class="dt-add" data-dtadd="${k}"><input placeholder="${L("+ Tâche pour ce jour")}" aria-label="${L("Nouvelle tâche pour ce jour")}" autocomplete="off" enterkeyhint="done"></form>`}</div>`}
function renderDayView(){
  if(window.SCIslands&&window.SCIslands.dayView&&!window.__noIslands){try{const n=new Date();
    window.SCIslands.dayView($("calDayView"),{day:selDay,today:iso(today()),tasks:allT(),todos:visibleTabs().includes("todo")?dayTodos(selDay):null,qOpen,nowMin:n.getHours()*60+n.getMinutes(),
      color:colorOf,checkIcon:IC("check")||"",i18n:{...agI18n(),DOW,lang:LANG||"fr"}});return}catch(e){reportErr("island dayView: "+(e&&e.message))}}
  const T=allT(),k=selDay,tIso=iso(today()),sd=parse(k);
  const items=T.filter(t=>onDay(t,k)).sort((a,b)=>sk(a).localeCompare(sk(b)));
  const timed=items.filter(t=>t.time&&t.date===k),allday=items.filter(t=>!(t.time&&t.date===k));
  // plage horaire affichée
  let H0=7,H1=22;
  timed.forEach(t=>{const s=toMin(t.time),e=Math.max(toMin(t.timeEnd)||0,s+60);H0=Math.min(H0,Math.floor(s/60));H1=Math.max(H1,Math.min(24,Math.ceil(e/60)))});
  const PX=48;
  // colonnes pour les activités qui se chevauchent
  const ev=timed.map(t=>{const s=toMin(t.time);let e=toMin(t.timeEnd);if(e===null||e<=s)e=s+60;return{t,s,e,col:0}}).sort((a,b)=>a.s-b.s);
  const ends=[];ev.forEach(x=>{let c=ends.findIndex(e=>e<=x.s);if(c<0){c=ends.length;ends.push(0)}ends[c]=x.e;x.col=c});
  const ncol=Math.max(1,ends.length);
  let hours="";for(let hh=H0;hh<=H1;hh++)hours+=`<div class="hr" style="top:${(hh-H0)*PX}px"><span>${two(hh%24)}:00</span></div>`;
  const blocks=ev.map(x=>`<button class="blk ${x.t.status==="fait"?"fait":""} ${x.t.canc?"canc":""}" ${x.t.src==="ical"?`data-icalinfo="${esc(x.t.id)}"`:`data-edit="task:${x.t.id}"`} style="--c:var(${colorOf(x.t)});top:${(x.s/60-H0)*PX+1}px;height:${Math.max((x.e-x.s)/60*PX-2,26)}px;left:calc(${x.col*100/ncol}% + 2px);width:calc(${100/ncol}% - 4px)"><span class="t">${hrs(x.t)}${x.t.canc?'<span class="canc-pill">Annulé</span>':""}</span><b>${esc(x.t.title)}</b>${x.t.loc?`<span class="loc">${esc(x.t.loc)}</span>`:""}</button>`).join("");
  let now="";if(k===tIso){const n=new Date(),m=n.getHours()*60+n.getMinutes();if(m>=H0*60&&m<=H1*60)now=`<div class="nowline" style="top:${(m/60-H0)*PX}px"></div>`}
  const prev=new Date(sd);prev.setDate(prev.getDate()-1);const nxt=new Date(sd);nxt.setDate(nxt.getDate()+1);
  $("calDayView").innerHTML=`<div class="dayv-head">
      <button class="back" id="dayBack">${GI("chevl")} ${MOL[sd.getMonth()]}</button>
      <div class="dayv-title">${DOW[sd.getDay()]} ${sd.getDate()} ${mlow(sd.getMonth())}${k===tIso?" · aujourd'hui":""}</div>
      <button class="cal-nav" data-dayjump="${iso(prev)}" aria-label="Jour précédent">${GI("chevl")}</button><button class="cal-nav" data-dayjump="${iso(nxt)}" aria-label="Jour suivant">${GI("chevr")}</button>
    </div>
    ${allday.length?`<div class="allday">${allday.map(t=>`<div class="chip-ev ${t.canc?"canc":""}" style="--c:var(${colorOf(t)})"><span class="grow ttl" style="${t.status==="fait"?"text-decoration:line-through;color:var(--muted)":""}">${t.time?`<span class="time">${hrs(t)}</span> `:""}${esc(t.title)}${t.end?` <span class="small muted">· ${fmt(t.date)} → ${fmt(t.end)}</span>`:""}</span>${t.src==="ical"?(t.canc?'<span class="canc-pill">Annulé</span>':""):`<button class="pen" data-edit="task:${t.id}" aria-label="Modifier">${PEN}</button><button class="x" data-caldel="${t.id}" aria-label="Supprimer"><span class="gi gi-close" aria-hidden="true"></span></button>`}</div>`).join("")}</div>`:""}
    ${dayTasksBox(k)}
    ${!items.length?`<p class="small muted" style="margin:0 4px 8px">Rien de prévu ce jour-là.</p>`:""}
    <div class="tline" style="height:${(H1-H0)*PX}px">${hours}${blocks}${now}</div>
    ${qOpen?`<form class="qform" id="qForm">
      <input id="qTitle" placeholder="Que fais-tu ce jour-là ?" aria-label="Activité" required autocomplete="off">
      <div class="small muted" style="margin:2px 0 -4px">Heures (optionnel)</div><div class="two"><label>Heure de début<input id="qTime" type="time"></label><label>Heure de fin<input id="qTimeEnd" type="time"></label></div>
      <div class="two"><label>Type<input id="qCat" list="typeList" placeholder="Ex. Sport" autocomplete="off"></label><label>Jusqu'au (optionnel)<input id="qEnd" type="date" min="${k}"></label></div>
      <div class="two"><button type="button" class="btn ghost" id="qCancel">Annuler</button><button class="btn" type="submit">Ajouter</button></div>
    </form>`:`<button class="qbtn" id="qOpen">${GI("plus")} ${L("Ajouter une activité ce jour")}</button>`}`;
}
// v76 (bug capture 1) : l'app reste ouverte (iPhone, ordinateur) après minuit → l'Agenda restait sur la veille comme si c'était aujourd'hui.
// Quand la date change, le jour affiché suit s'il était « aujourd'hui » ; un jour choisi exprès par la personne est gardé.
let selToday=null;
function planDayRoll(){const t=iso(today());if(!selToday){selToday=t;return false}if(selToday===t)return false;
  if(!selDay||selDay===selToday){selDay=t;calY=today().getFullYear();calM=today().getMonth()}selToday=t;return true}
setInterval(()=>{if(!document.hidden&&planDayRoll()){renderPlan();renderStats();if(data.ui.view==="home")renderHome()}},60000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&planDayRoll()&&data.ui.view==="home")renderHome()});
function renderCal(){
  planDayRoll();if(!selDay)selDay=iso(today());
  const day=calMode==="day",yr=calMode==="year";
  $("calMonth").hidden=day||yr;$("calDayView").hidden=!day;$("calYear").hidden=!yr;
  $("calH2").textContent=L(day?"Journée":yr?"Cette année":"Ce mois-ci");
  if(day)renderDayView();else if(yr)renderYear();else renderMonth();
}
// vue année : 12 petits mois, jours avec activité en couleur, aujourd'hui en rouge (comme le Calendrier de l'iPhone)
function renderYear(){
  if(window.SCIslands&&window.SCIslands.agYear&&!window.__noIslands){try{window.SCIslands.agYear($("calYear"),{y:calY,today:iso(today()),tasks:allT(),i18n:agI18n()});return}catch(e){reportErr("island agYear: "+(e&&e.message))}}
  const T=allT(),tIso=iso(today()),has=new Set();T.forEach(t=>{if(!t.date)return;const e=t.end&&t.end>t.date?t.end:t.date;for(let d=parse(t.date);iso(d)<=e;d.setDate(d.getDate()+1))has.add(iso(d))});
  const h=yearGrid(calY,k=>`${k===tIso?"td":has.has(k)?"ev":""} ${k<tIso?"past":""}`);
  $("calYear").innerHTML=`<div class="yr-head"><button class="cal-nav" data-yrn="-1" aria-label="${L("Année précédente")}">${GI("chevl")}</button><button type="button" class="yr-title" data-yrtoday="1" aria-label="${L("Revenir au mois actuel")}">${calY}<span class="yr-ic">↩ ${L("Mois actuel")}</span></button><button class="cal-nav" data-yrn="1" aria-label="${L("Année suivante")}">${GI("chevr")}</button></div><div class="yr-grid">${h}</div>
    <p class="small muted" style="text-align:center;margin:10px 0 4px">${L("Touche un mois pour l'ouvrir.")} <button type="button" class="linkbtn" data-yrtoday="1" style="background:none;border:0;cursor:pointer">${L("Aujourd'hui")}</button></p>`;
}
$("calYear").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.yrn){calY+= +b.dataset.yrn;renderCal();return}
  if(b.dataset.yrtoday){const t=today();calY=t.getFullYear();calM=t.getMonth();calMode="month";renderCal();zoom($("calMonth"));return}
  if(b.dataset.ym){const r=b.getBoundingClientRect(),c=$("calYear").getBoundingClientRect();
    $("calMonth").style.setProperty("--zo",`${((r.left+r.width/2-c.left)/c.width*100).toFixed(0)}% ${((r.top-c.top)/c.height*100).toFixed(0)}%`);
    calM=+b.dataset.ym;calMode="month";renderCal();zoom($("calMonth"))}});
// pincer pour dézoomer (mois → année) ou zoomer (année → mois)
(()=>{let d0=0,ratio=1,mid=null;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);const box=document.querySelector(".card.cal");
  box.addEventListener("touchstart",e=>{if(e.touches.length===2){d0=dist(e.touches);ratio=1;mid={x:(e.touches[0].clientX+e.touches[1].clientX)/2,y:(e.touches[0].clientY+e.touches[1].clientY)/2}}},{passive:true});
  box.addEventListener("touchmove",e=>{if(e.touches.length===2&&d0){e.preventDefault();ratio=dist(e.touches)/d0}},{passive:false});
  box.addEventListener("touchend",()=>{if(!d0)return;const r=ratio;d0=0;
    if(r<.75&&calMode==="month"){calMode="year";renderCal();zoom($("calYear"))}
    else if(r>1.33&&calMode==="year"){const el=document.elementFromPoint(mid.x,mid.y),b=el&&el.closest("[data-ym]");calM=b?+b.dataset.ym:calM;calMode="month";renderCal();zoom($("calMonth"))}});
})();
function zoom(el){el.classList.remove("zoom");void el.offsetWidth;el.classList.add("zoom")}
$("calDays").addEventListener("click",e=>{const b=e.target.closest(".day[data-day]");if(!b)return;
  const r=b.getBoundingClientRect(),c=$("calMonth").getBoundingClientRect();
  $("calDayView").style.setProperty("--zo",`${((r.left+r.width/2-c.left)/c.width*100).toFixed(0)}% ${((r.top-c.top)/c.height*100).toFixed(0)}%`);
  selDay=b.dataset.day;calMode="day";qOpen=false;renderCal();zoom($("calDayView"))});
$("calDayView").addEventListener("click",e=>{
  const dg=e.target.closest("[data-dtg]");if(dg){const t=data.todos.find(x=>x.id===dg.dataset.dtg);if(t){todoToggle(t);renderCal();renderHome()}return}
  const dm=e.target.closest("[data-dtmore]");if(dm){todoActions(dm.dataset.dtmore);return}
  const ii=e.target.closest("[data-icalinfo]");if(ii){icalInfo(ii.dataset.icalinfo);return}
  const d=e.target.closest("[data-caldel]");
  if(d){taskDel(d.dataset.caldel);return}
  const j=e.target.closest("[data-dayjump]");if(j){selDay=j.dataset.dayjump;qOpen=false;renderCal();return}
  if(e.target.closest("#dayBack")){const sd=parse(selDay);calY=sd.getFullYear();calM=sd.getMonth();calMode="month";renderCal();zoom($("calMonth"));return}
  if(e.target.closest("#qOpen")){qOpen=true;renderCal();$("qTitle").focus()}
  else if(e.target.closest("#qCancel")){qOpen=false;renderCal()}
});
$("calDayView").addEventListener("submit",e=>{
  e.preventDefault();
  const da=e.target.closest("[data-dtadd]");if(da){const i=da.querySelector("input"),v=i.value.trim();if(!v)return;i.value="";
    data.todos.push({id:uid(),title:v,createdAt:new Date().toISOString(),done:false,day:da.dataset.dtadd});save();renderTodos();renderCal();
    const ni=$("calDayView").querySelector("[data-dtadd] input");if(ni)ni.focus();return}const title=$("qTitle").value.trim();if(!title)return;
  const t={id:uid(),title,date:selDay,status:"à faire",tbc:false,cat:ensureType($("qCat").value)};
  if($("qEnd").value&&$("qEnd").value>selDay)t.end=$("qEnd").value;
  if($("qTime").value)t.time=$("qTime").value;
  if(t.time&&$("qTimeEnd").value&&$("qTimeEnd").value>t.time)t.timeEnd=$("qTimeEnd").value;
  data.tasks.push(t);qOpen=false;save();renderPlan();renderTypes();toast("Ajouté au calendrier");
});
$("calPrev").addEventListener("click",()=>{calM--;if(calM<0){calM=11;calY--}renderCal()});
$("calNext").addEventListener("click",()=>{calM++;if(calM>11){calM=0;calY++}renderCal()});
$("calTitle").addEventListener("click",()=>{calMode="year";renderCal();zoom($("calYear"))});
$("planSearch").addEventListener("input",e=>{planQ=e.target.value;renderPlan()});
// v45.3 : ajouter des activités en les disant à Claude (même fonctionnement que Nutrition) : le message part chez Claude,
// qui les enregistre avec le connecteur (ajouter_activite) ; l'agenda les récupère au retour dans l'app. Recherche derrière la loupe.
$("planSearchBtn").addEventListener("click",()=>{const i=$("planSearch"),open=i.hidden;i.hidden=!open;$("planSearchBtn").setAttribute("aria-expanded",open);
  if(open)i.focus();else if(planQ){i.value="";planQ="";renderPlan()}});
$("plMic").addEventListener("click",e=>dictate(e.currentTarget,$("plAsk")));
$("plAsk").addEventListener("input",e=>grow(e.target));
$("plAsk").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("plAskForm").requestSubmit()}});
// v76 : la demande part chez Sid'Bot ; il propose les activités (date, heure), la personne les ajoute d'un toucher
const plPrompt=q=>T3(`Ajoute dans mon agenda : ${q}`,`Add to my calendar: ${q}`);
$("plAskForm").addEventListener("submit",e=>{e.preventDefault();const q=$("plAsk").value.trim();if(!q)return;dictStop();
  aiHandoff(plPrompt(q),"agenda",{send:true});$("plAsk").value="";grow($("plAsk"))});
let planOpenMem={}; // mois ouverts dans « Toutes les dates » ; v44.6 : tous repliés par défaut (à l'ouverture de sid'agenda et au rechargement)
// v74 : éphéméride en haut de l'Agenda (style « Unique ») : mois, semaine, grand chiffre du jour, jour de la semaine, activités du jour
function ephFill(){const el=$("plEph");if(!el)return;const d=today(),loc=LANG==="en"?"en-GB":"fr-BE",k=iso(d);
  const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())),wd=t.getUTCDay()||7;t.setUTCDate(t.getUTCDate()+4-wd);
  const wk=Math.ceil(((+t-Date.UTC(t.getUTCFullYear(),0,1))/864e5+1)/7);
  const n=data.tasks.filter(x=>x.date===k&&x.status!=="annulé").length;
  const sig=[k,LANG,n].join("|");if(el.dataset.sig===sig)return;el.dataset.sig=sig;
  el.innerHTML=`<div class="eph-band"><span>${esc(d.toLocaleDateString(loc,{month:"long",year:"numeric"}))}</span><span>${esc(L("Semaine"))} ${wk}</span></div><div class="eph-body"><b class="eph-d">${d.getDate()}</b><span class="eph-r"><span class="eph-wd">${esc(d.toLocaleDateString(loc,{weekday:"long"}))}</span><span class="eph-n">${esc(n?`${n} ${L(n>1?"activités":"activité")}`:L("Aucune activité aujourd'hui"))}</span></span></div>`}
// Journée Élan : une liste lisible ; le calendrier complet reste accessible dans les options.
let elanFresh="";
function renderElanDay(){const host=$("journeyDay");if(!host)return;
 const day=selDay||iso(today()),d=parse(day),loc=LANG==="en"?"en-GB":"fr-BE",monday=new Date(d);monday.setDate(d.getDate()-(d.getDay()+6)%7);
 const week=Array.from({length:7},(_,i)=>{const x=new Date(monday);x.setDate(x.getDate()+i);return {day:iso(x),label:x.toLocaleDateString(loc,{weekday:"short"}),num:x.getDate()}});
 const shift=n=>{const x=new Date(d);x.setDate(x.getDate()+n);return iso(x)},now=new Date(),minute=now.getHours()*60+now.getMinutes();
 const items=allT().filter(t=>onDay(t,day)).sort((a,b)=>sk(a).localeCompare(sk(b))).map(t=>({id:t.id,title:t.title,time:t.time||"",endTime:t.timeEnd||"",typeColor:t.cat?tc(t.cat):"",meta:[t.canc?L("Annulé"):"",t.cat,t.loc].filter(Boolean).join(" · "),past:!!t.canc||t.status==="fait"||(day<iso(today())),current:day===iso(today())&&!!t.time&&toMin(t.time)<=minute&&(toMin(t.timeEnd)||toMin(t.time)+60)>minute,fresh:t.id===elanFresh,ical:t.src==="ical",done:t.status==="fait"}));
 const props={day,label:d.toLocaleDateString(loc,{weekday:"long",day:"numeric",month:"long"}),week,items,prev:shift(-1),next:shift(1),check:CHECK,more:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="9"/></svg>',i18n:agI18n()};
 if(shIsl("journeyDay")){try{window.SCIslands.journeyDay(host,props);return}catch(e){reportErr("island journeyDay: "+(e&&e.message))}}
 host.innerHTML=`<div class="journey-week" role="group" aria-label="${L("Choisir un jour")}">${week.map(x=>`<button type="button" data-elan-day="${x.day}" aria-pressed="${x.day===day}"><span>${x.label}</span><b>${x.num}</b></button>`).join("")}</div><button type="button" id="taskAdd" class="btn add-act">${L("Ajouter une activité")}</button><div class="journey-date"><button type="button" data-elan-day="${props.prev}" aria-label="${L("Jour précédent")}">${IC("chev")}</button><h2>${props.label}</h2><button type="button" data-elan-day="${props.next}" aria-label="${L("Jour suivant")}">${IC("chev")}</button></div><div class="journey-list">${items.map(t=>`<div class="journey-row ${t.past?"past":""} ${t.current?"current":""} ${t.fresh?"fresh":""}"><span class="journey-time"><span ${t.time?"":'class="all-day"'}>${t.time||L("Toute la journée")}</span>${t.endTime?`<small>${t.endTime}</small>`:""}</span><button type="button" class="journey-content" ${t.ical?`data-icalinfo="${esc(t.id)}"`:`data-edit="task:${t.id}"`}><b class="notr">${esc(t.title)}</b><span class="muted notr">${t.typeColor?`<i class="journey-type-dot" aria-hidden="true" style="background:var(${esc(t.typeColor)})"></i>`:""}${esc(t.meta)}</span></button>${t.ical?"":`<button type="button" class="journey-state ${t.done?"done":""}" aria-pressed="${t.done}" data-st="${t.id}" data-s="${t.done?"fait":"à faire"}" aria-label="${L(t.done?"Faite":"Marquer comme faite")}">${t.done?CHECK:props.more}</button>`}</div>`).join("")||`<div class="journey-empty">${L("Rien de prévu ce jour-ci")}</div>`}</div>`;
}
$("v-plan").addEventListener("click",e=>{const b=e.target.closest("[data-elan-day]");if(!b)return;selDay=b.dataset.elanDay;renderPlan()});
function renderPlan(){
  planDayRoll();renderElanDay();if(data.ui.view&&data.ui.view!=="home")renderVhead(data.ui.view);renderDayNotif();
  ephFill();
  const T=data.tasks,q=norm(planQ);
  $("planTop").hidden=!!q;
  const isl=window.SCIslands&&window.SCIslands.agPlan&&!window.__noIslands;
  const up=T.filter(t=>t.status!=="fait"&&daysTo(t.end||t.date)>=0).sort((a,b)=>sk(a).localeCompare(sk(b))).slice(0,4);
  if(!isl)$("next").innerHTML=up.length?up.map(t=>{const d=daysTo(t.date);const w=d>1?`dans ${d} j`:d===1?"demain":d===0?"aujourd'hui":"en cours";
    return `<div class="n" style="--c:var(${colorOf(t)})"><div class="d">${fmt(t.date)}${t.time?" · "+hrs(t):""} · ${w}</div><div class="t">${esc(t.title)}</div></div>`}).join("")
    :`<div class="n" style="--c:var(--line)"><div class="t muted">${L("Rien à venir")}</div></div>`;
  renderCal();
  // filtres
  // v45 : une pastille par calendrier relié affiché (sa couleur)
  const calF=CALS().filter(c=>c.on!==false&&icalEvents.some(t=>t.cal===c.id));
  let f=data.ui.filter||"Toutes";if(f!=="Toutes"&&!typeOf(f)&&!calF.some(c=>c.name===f))f="Toutes";
  const used=data.types.filter(ty=>T.some(t=>norm(t.cat)===norm(ty.name)));
  calF.forEach(c=>{if(!used.some(u=>norm(u.name)===norm(c.name)))used.push({name:c.name,c:c.c||"--x4"})});
  const chips=[{name:"Toutes"},...used];
  if(!isl)$("chips").innerHTML=chips.map(c=>`<button class="pill" data-f="${esc(c.name)}" aria-pressed="${c.name===f}">${c.c?`<span class="dot" style="background:var(${c.c})"></span>`:""}${esc(c.name)}</button>`).join("");
  fillTypeList();
  $("listH2").textContent=q?"Résultats":"Toutes les dates";
  // liste
  const src=calF.some(c=>c.name===f)?icalEvents:q?T.concat(icalEvents):T;
  const list=src.filter(t=>(f==="Toutes"||norm(t.cat)===norm(f))&&(!q||norm(t.title+" "+(t.cat||"")+" "+(t.note||"")+" "+(t.loc||"")).includes(q))).sort((a,b)=>sk(a).localeCompare(sk(b)));
  if(isl){try{window.SCIslands.agPlan({next:$("next"),chips:$("chips"),list:$("tasks")},{tasks:T,list,chips:chips.map(c=>({name:c.name,c:c.c})),filter:f,search:!!q,open:Object.keys(planOpenMem),today:iso(today()),color:colorOf,icalCat:ICAL_CAT,i18n:agI18n()});return}
    catch(e){reportErr("island agPlan: "+(e&&e.message));window.__noIslands=true;try{renderPlan()}finally{window.__noIslands=false}return}}
  if(!list.length){$("tasks").innerHTML=`<div class="card" style="margin-top:10px"><div class="empty">${q?"Aucune activité ne correspond.":"Rien dans cette catégorie."}</div></div>`;return}
  const g={};list.forEach(t=>{const d=parse(t.date);const k=d.getFullYear()*100+d.getMonth();(g[k]=g[k]||[]).push(t)});
  // v29 : chaque mois se replie (toucher son nom) ; v44.6 : tous repliés par défaut, ouverts à la demande (en mémoire seulement, planOpenMem)
  const pf=new Proxy({},{get:(o,k)=>!planOpenMem[k]}),ks=Object.keys(g).sort(),allF=ks.every(k=>pf[k]);
  $("tasks").innerHTML=(ks.length>1&&!q?`<div class="mfold-all"><button type="button" class="mini" data-mfoldall="1">${L(allF?"Tout déplier":"Tout replier")}</button></div>`:"")+ks.map(k=>{const shut=!q&&pf[k];
    return `<button type="button" class="mfold" data-mfold="${k}" aria-expanded="${!shut}"><span class="mf-chev">${CHEV}</span><span class="grow">${L(MOL[+k%100])} ${Math.floor(+k/100)}</span><span class="mf-n">${g[k].length}</span></button>`+(shut?"":`<div class="card">${g[k].map(t=>{
    // v44.4 : ligne aérée : jour à gauche, titre + détails au milieu, statut et « ⋯ » à droite (toucher le titre = modifier)
    const d=parse(t.date),dd=`<div class="pr-date" aria-hidden="true"><b>${d.getDate()}</b><span class="notr">${d.toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{weekday:"short"})}</span></div>`;
    if(t.src==="ical")return `<div class="row task prow ${t.canc?"isfait":""}" style="--c:var(${colorOf(t)})" data-icalinfo="${esc(t.id)}">${dd}
      <div class="grow pr-main"><div class="ttl">${esc(t.title)}</div><div class="pr-meta"><i class="pr-dot"></i><span class="notr">${esc(t.cat||L(ICAL_CAT))}</span>${t.time?` · <span class="pr-time">${hrs(t)}</span>`:""}${t.canc?'<span class="canc-pill">Annulé</span>':""}${t.loc?` · ${esc(t.loc)}`:""}</div></div></div>`;
    const late=t.status!=="fait"&&daysTo(t.end||t.date)<0;
    return `<div class="row task prow ${t.status==="fait"?"isfait":""} ${late?"is-past":""}" style="--c:var(${colorOf(t)})">${dd}
      <div class="grow pr-main"><button type="button" class="ttl ttl-btn" data-edit="task:${t.id}">${esc(t.title)}</button>
      <div class="pr-meta"><i class="pr-dot"></i>${esc(t.cat||"")}${t.time?` · <span class="pr-time">${hrs(t)}</span>`:""}${t.end?` · → ${fmt(t.end)}`:""}${t.tbc?` <button class="tbc" data-cf="${t.id}" title="Toucher pour confirmer la date">à confirmer</button>`:""}${late?' <span class="past">Passé</span>':""}</div>
      ${t.note?`<div class="pr-note">${esc(t.note)}</div>`:""}</div>
      <button class="status" data-st="${t.id}" data-s="${t.status}">${t.status}</button>
      <button type="button" class="pr-more" data-tmore2="${t.id}" aria-label="Plus d'actions">⋯</button></div>`}).join("")}</div>`)}).join("");
}
$("v-plan").addEventListener("click",e=>{
  const ii=e.target.closest("[data-icalinfo]");if(ii){icalInfo(ii.dataset.icalinfo);return}
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.f){data.ui.filter=b.dataset.f;saveUI();renderPlan();return}
  if(b.dataset.mfold){const k=b.dataset.mfold;if(planOpenMem[k])delete planOpenMem[k];else planOpenMem[k]=1;renderPlan();return}
  if(b.dataset.mfoldall){const ks=[...document.querySelectorAll("#tasks [data-mfold]")].map(x=>x.dataset.mfold),close=ks.some(k=>planOpenMem[k]);
    ks.forEach(k=>{if(close)delete planOpenMem[k];else planOpenMem[k]=1});renderPlan();return}
  if(b.dataset.tmore2){const t=data.tasks.find(x=>x.id===b.dataset.tmore2);if(!t)return;
    openActions(t.title,[{l:"Modifier",fn:()=>openEdit("task:"+t.id)},
      ...STATUSES.map(s=>({l:s==="à faire"?"Marquer à faire":s==="en cours"?"Marquer en cours":"Marquer comme fait",on:t.status===s,fn:()=>{t.status=s;save();renderPlan()}})),
      {l:"Supprimer",danger:true,fn:()=>taskDel(t.id)}]);return}
  const T=data.tasks;
  if(b.dataset.st){$("vhead").dataset.progressChange="done";const t=T.find(x=>x.id===b.dataset.st);if(!t)return;t.status=b.classList.contains("journey-state")?(t.status==="fait"?"à faire":"fait"):STATUSES[(STATUSES.indexOf(t.status)+1)%3];save();renderPlan()}
  else if(b.dataset.cf){const t=T.find(x=>x.id===b.dataset.cf);t.tbc=false;save();renderPlan();toast("Date confirmée")}
  else if(b.dataset.tdel){if(c2ok(b))taskDel(b.dataset.tdel)}
});
// v34 : le formulaire n'occupe plus le haut de l'Agenda : il s'ouvre dans une fenêtre (« + Activité »)
// v37 : ajout rapide en langage courant : « Dentiste jeudi 14h », « Réunion demain à 9h30 », « Anniv le 12/11 »
// parseQuick(texte, maintenant) → {title, date?, time?} ; la date et l'heure trouvées remplissent les champs (sauf s'ils ont été touchés à la main)
const QW={fr:["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],en:["sunday","monday","tuesday","wednesday","thursday","friday","saturday"],nl:["zondag","maandag","dinsdag","woensdag","donderdag","vrijdag","zaterdag"]};
const QM=[["janv","jan","janvier","january","januari"],["fevr","feb","fevrier","february","februari"],["mars","mar","march","maart"],["avr","apr","avril","april"],["mai","may","mei"],["juin","jun","june","juni"],["juil","jul","juillet","july","juli"],["aout","aug","august","augustus"],["sept","sep","septembre","september"],["oct","octobre","october","okt","oktober"],["nov","novembre","november"],["dec","decembre","december"]];
// v85 : strict (Tâches) : pas d'heure, et une date en chiffres seulement si elle est sans équivoque (« le 12/11 » ou année à 4 chiffres) ;
// « 4-5 », « 10/12 », « 1.5 », « 2-3 séries » restent du texte. Mois en toutes lettres ou abréviation exacte seulement.
function parseQuick(text,now,strict){now=now||new Date();const fold0=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  let t=" "+text+" ",date=null,time=null;const low=()=>fold0(t);
  const cut=(re,f)=>{const m=low().match(re);if(!m)return false;const r=f(m);if(r===false)return false;const i=m.index;t=t.slice(0,i)+" "+t.slice(i+m[0].length);return true};
  const d0=new Date(now.getFullYear(),now.getMonth(),now.getDate()),add=n=>{const d=new Date(d0);d.setDate(d.getDate()+n);return d};
  // heure : 14h, 14h30, 14:30, 9 h, 9am, 2.30pm, 14u, 14u30 (précédée ou non de « à », « at », « om »)
  strict||cut(/\s(?:a|at|om|vers)?\s*(\d{1,2})\s*(?:h|u|:|\.)\s*(\d{2})?(?=\s)/,m=>{const h=+m[1],mi=+(m[2]||0);if(h>23||mi>59)return false;time=`${two(h)}:${two(mi)}`})||
  cut(/\s(?:at\s)?(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)(?=\s)/,m=>{let h=+m[1]%12;if(m[3]==="pm")h+=12;time=`${two(h)}:${two(+(m[2]||0))}`})||
  cut(/\s(?:a\s)?midi(?=\s)/,()=>{time="12:00"});
  // jour : aujourd'hui, demain, après-demain (+ anglais, néerlandais)
  cut(/\s(?:apres[- ]demain|overmorgen|day after tomorrow)(?=\s)/,()=>{date=add(2)})||
  cut(/\s(?:demain|tomorrow|morgen)(?=\s)/,()=>{date=add(1)})||
  cut(/\s(?:aujourd'?hui|ce soir|today|tonight|vandaag|vanavond)(?=\s)/,m=>{date=add(0);if(!time&&/soir|tonight|vanavond/.test(m[0]))time="20:00"})||
  // date : 12/11, 12/11/2026, le 12 novembre, 12 nov, nov 12
  cut(strict?/\s(?:(?:le|on|op)\s(\d{1,2})\/(\d{1,2})(?:\/(\d{2,4}))?|(?:le\s|on\s|op\s)?(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4}))(?=\s)/:/\s(?:le\s|on\s|op\s)?(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?(?=\s)/,m=>{
    const g=m[1]===undefined&&m[4]!==undefined?[m[4],m[5],m[6]]:[m[1],m[2],m[3]],dd=+g[0],mm=+g[1]-1;if(mm>11||mm<0||dd>31||dd<1)return false;let y=g[2]?+g[2]:d0.getFullYear();if(y<100)y+=2000;
    let d=new Date(y,mm,dd);if(d.getMonth()!==mm)return false; // v85 : « 31/02 » n'existe pas, le texte reste tel quel
    if(!g[2]&&d<d0)d=new Date(y+1,mm,dd);date=d})||
  cut(/\s(?:le\s|on\s|op\s)?(\d{1,2})(?:er|st|nd|rd|th|e)?\s+([a-z]+)\.?(?=\s)/,m=>{const mi=QM.findIndex(a=>a.some(w=>strict?m[2]===w:m[2].startsWith(w)&&m[2].length>=3));if(mi<0)return false;
    const dd=+m[1];if(dd<1||dd>31)return false;let d=new Date(d0.getFullYear(),mi,dd);if(d<d0)d=new Date(d0.getFullYear()+1,mi,dd);date=d})||
  // jour de la semaine : jeudi, jeudi prochain, next thursday
  cut(/\s(?:next\s|volgende\s)?(dimanche|lundi|mardi|mercredi|jeudi|vendredi|samedi|sunday|monday|tuesday|wednesday|thursday|friday|saturday|zondag|maandag|dinsdag|woensdag|donderdag|vrijdag|zaterdag)(\s+prochain)?(?=\s)/,m=>{
    let wd=-1;for(const k in QW){const i=QW[k].indexOf(m[1]);if(i>=0)wd=i}let n=(wd-d0.getDay()+7)%7;if(n===0)n=7;date=add(n)});
  const title=t.replace(/\s(?:le|la|a|à|at|on|om|op)\s*$/i," ").replace(/\s+/g," ").trim();
  return {title:title||text.trim(),date:date?iso(date):null,time}}
let fTouched=false;
function quickPreview(){const v=$("fTitle").value,h=$("fHint");if(!v.trim()){h.hidden=true;return}
  const q=parseQuick(v);if(!q.date&&!q.time){h.hidden=true;return}
  if(!fTouched){if(q.date)$("fDate").value=q.date;$("fTime").value=q.time||""}
  const d=q.date?new Date(q.date+"T12:00"):null;
  if(shIsl("quickHint")){try{window.SCIslands.quickHint(h,{icon:ICS.calendar||"",title:q.title,when:`${d?d.toLocaleDateString(LANG==="fr"?"fr-BE":"en-GB",{weekday:"long",day:"numeric",month:"long"}):""}${q.time?` ${d?"· ":""}${q.time}`:""}`,i18n:agI18n()});h.hidden=false;return}catch(e){reportErr("island quickHint: "+(e&&e.message));try{window.SCIslands.unmount(h)}catch(_){}}}
  h.innerHTML=`${IC("calendar")||""}<span>${L("Compris")} : <b class="notr">${esc(q.title)}</b> · ${d?esc(d.toLocaleDateString(LANG==="fr"?"fr-BE":"en-GB",{weekday:"long",day:"numeric",month:"long"})):""}${q.time?` ${d?"· ":""}${q.time}`:""}</span>`;h.hidden=false}
$("fTitle").addEventListener("input",quickPreview);
["fDate","fTime"].forEach(id=>$(id).addEventListener("input",()=>{fTouched=true}));
function taskError(message,id){const el=$("fError");el.innerHTML=IC("alert")+" "+esc(L(message));el.hidden=false;$(id).setAttribute("aria-describedby","fError");$(id).focus()}
$("taskForm").addEventListener("input",()=>{$("fError").hidden=true;["fTitle","fDate","fTimeEnd","fEnd"].forEach(id=>$(id).removeAttribute("aria-describedby"))});
let taskMotion=null,taskMotionSeq=0;
function openTaskSheet(date){taskMotionSeq++;if(taskMotion)taskMotion.cancel();$("fError").hidden=true;const f=$("taskForm");fTouched=false;$("fHint").hidden=true;if(!$("fDate").value||date)$("fDate").value=date||iso(today());
  $("taskSheet").hidden=false;$("fTimeEnd").closest("label").hidden=false;
 const sheet=$("taskForm");if(sheet.animate)taskMotion=sheet.animate([{transform:"translateY(32px)",opacity:0},{transform:"translateY(0)",opacity:1}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:240,easing:"cubic-bezier(.2,.8,.2,1)"});setTimeout(()=>$("fTitle").focus(),80)}
function closeTaskSheet(){if($("taskSheet").hidden)return;const seq=++taskMotionSeq;if(taskMotion)taskMotion.cancel();
 const finish=()=>{if(seq!==taskMotionSeq)return;$("taskSheet").hidden=true;$("fMore").open=false;requestAnimationFrame(()=>$("taskAdd")?.focus({preventScroll:true}))};
 if(!$("taskForm").animate){finish();return}taskMotion=$("taskForm").animate([{transform:"translateY(0)",opacity:1},{transform:"translateY(32px)",opacity:0}],{duration:matchMedia("(prefers-reduced-motion: reduce)").matches?1:180,easing:"ease-out"});taskMotion.onfinish=finish;
}
$("v-plan").addEventListener("click",e=>{if(e.target.closest("#taskAdd"))openTaskSheet(selDay||iso(today()))});
$("taskClose").addEventListener("click",closeTaskSheet);
$("taskSheet").addEventListener("click",e=>{if(e.target.id==="taskSheet")closeTaskSheet()});
function taskDel(id){undoable("Activité supprimée",[id],()=>{tomb(id);data.tasks=data.tasks.filter(x=>x.id!==id)},{after:()=>{renderPlan();renderTypes()}})}
$("taskForm").addEventListener("submit",e=>{
  e.preventDefault();
  const q=parseQuick($("fTitle").value),t={id:uid(),title:(q.date||q.time)?q.title:$("fTitle").value.trim(),date:$("fDate").value,status:"à faire",tbc:false};
  if(!t.title){taskError("Écris un titre pour cette activité","fTitle");return}if(!t.date){taskError("Choisis une date","fDate");return}
  if($("fEnd").value&&$("fEnd").value<t.date){taskError("La date de fin doit être après la date de début","fEnd");return}
  t.cat=ensureType($("fCat").value);
  if($("fTime").value)t.time=$("fTime").value;
  if(t.time&&$("fTimeEnd").value){if($("fTimeEnd").value<=t.time){taskError("L'heure de fin doit être après l'heure de début","fTimeEnd");return}t.timeEnd=$("fTimeEnd").value}
  if($("fEnd").value&&$("fEnd").value>=t.date)t.end=$("fEnd").value;
  remApply(t,"f");$("vhead").dataset.progressChange="add";data.tasks.push(t);elanFresh=t.id;selDay=t.date;save();renderPlan();renderTypes();e.target.reset();remSel.f=null;renderRem("f");closeTaskSheet();
  const original=JSON.stringify(t);toastAct("Activité ajoutée","Annuler",()=>{const current=data.tasks.find(x=>x.id===t.id);if(!current)return;if(JSON.stringify(current)!==original){toast("L'activité a changé : elle est conservée");return}tomb(t.id);data.tasks=data.tasks.filter(x=>x.id!==t.id);elanFresh="";save();renderPlan();renderHome()},4000);if(t.time)setTimeout(maybeAskNotif,900); // v37 : la proposition arrive quand elle a du sens
});
/* ---------- v82 (demande de Sid, capture du 11 nov.) : pastille rouge sur le logo de l'app, au lieu de la zone de notifications v81 ----------
   Agenda = nombre d'événements du planning du jour (activités + cours reliés, allT), jamais les tâches (data.todos) ni un événement annulé,
   passés compris. 0 → pas de pastille. Chaque app garde ses notifications : la pastille d'une app n'est posée que sur SON logo
   (tuile du lanceur, en-tête de l'app : enveloppe .logo-badged[data-badge-app]) ; aucune sur les logos de la barre latérale ni dans une autre app.
   Recalculée à chaque rendu de l'agenda, à chaque changement d'en-tête ou du lanceur, au retour au premier plan et toutes les 30 s (nouveau jour). */
function dayNotifItems(day){return allT().filter(t=>t&&onDay(t,day)&&!t.canc)}
// une entrée par app qui a des notifications (fonctions déclarées : appelables avant la fin du chargement du fichier)
function appBadgeN(app){try{const f={agenda:()=>dayNotifItems(iso(today())).length}[app];return f?Math.max(0,f()|0):0}catch(e){return 0}}
function badgeWrap(app,logo){return `<span class="logo-badged" data-badge-app="${app}">${logo}</span>`}
function renderAppBadges(){const cache={};
  for(const w of document.querySelectorAll(".logo-badged[data-badge-app]")){const app=w.dataset.badgeApp,n=app in cache?cache[app]:(cache[app]=appBadgeN(app));
    const txt=n>99?"99+":String(n),label=n?`${n} ${L(app==="agenda"?(n>1?"événements aujourd'hui":"événement aujourd'hui"):(n>1?"notifications":"notification"))}`:"";
    if(n){if(w.dataset.n!==txt)w.dataset.n=txt}else if("n" in w.dataset)delete w.dataset.n;
    let sr=w.querySelector(":scope>.app-badge-sr");if(n&&!sr){sr=document.createElement("span");sr.className="app-badge-sr sr-only";w.appendChild(sr)}
    if(sr&&sr.textContent!==label)sr.textContent=label}}
function renderDayNotif(){renderAppBadges()} // ancien nom (appelé par renderPlan)
try{const mo=new MutationObserver(()=>renderAppBadges());for(const id of ["vhead","homeBody"])mo.observe($(id),{childList:true,subtree:true,attributes:true,attributeFilter:["hidden","data-app"]})}catch(e){}
setInterval(renderAppBadges,30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)renderAppBadges()});

/* ---------- calendriers reliés (iCal) ---------- */
// v45 : plusieurs calendriers superposés dans la même vue. data.prefs.icals = [{id, name, url, c (couleur), on (affiché)}] ;
// data.prefs.ical garde le lien du 1er (anciennes versions). Calendrier privé : identifiant + mot de passe gardés sur l'appareil
// seulement (localStorage « sidnote-icalauth-<uid> », jamais envoyés au compte), passés au relais « horaire » le temps de la lecture.
const ICAL_CAT="Calendrier relié"; // nom par défaut d'un calendrier (v28 : neutre, marche avec tout lien iCal)
const CAL_COLORS=["--x4","--x1","--x2","--x3","--x5","--x6","--c-cours","--c-event"];
let icalEvents=[],icalAt=0,icalBusy=false,icalAll={},icalErr={};
const icalKey=()=>"sidnote-ical-"+(session?session.user.id:"x");
const icalAuthKey=()=>"sidnote-icalauth-"+(session?session.user.id:"x");
const icalAuth=id=>(ls.get(icalAuthKey())||{})[id]||null;
function icalAuthSet(id,v){const a=ls.get(icalAuthKey())||{};if(v)a[id]=v;else delete a[id];ls.set(icalAuthKey(),a)}
function CALS(){const p=data.prefs||(data.prefs={});
  if(!Array.isArray(p.icals))p.icals=p.ical?[{id:"cal1",name:ICAL_CAT,url:p.ical,c:"--x4",on:true}]:[];
  return p.icals}
const calOf=id=>CALS().find(c=>c.id===id);
function calsSave(){const l=CALS();data.prefs.ical=l.length?l[0].url:null;save()}
const allT=()=>data.tasks.concat(icalEvents);
const colorOf=t=>t&&t.src==="ical"?((calOf(t.cal)||{}).c||"--x4"):tc(t&&t.cat);
// événements affichés = ceux des calendriers allumés, chacun avec le nom de son calendrier comme catégorie
function icalMix(){icalEvents=[];let at=0;
  for(const c of CALS()){const x=icalAll[c.id];if(!x||x.url!==c.url)continue;at=Math.max(at,x.at||0);
    if(c.on===false)continue;x.events.forEach(e=>{e.cal=c.id;e.cat=c.name||ICAL_CAT});icalEvents=icalEvents.concat(x.events)}
  icalAt=at}
function icalLoadCache(){const c=ls.get(icalKey());icalAll={};
  if(c&&c.cals)icalAll=c.cals;
  else if(c&&Array.isArray(c.events)){const f=CALS()[0];if(f&&c.url===f.url)icalAll[f.id]={url:c.url,at:c.at||0,events:c.events}} // cache d'avant la v45
  icalMix()}
function icalCacheSave(){const keep={};CALS().forEach(c=>{if(icalAll[c.id])keep[c.id]=icalAll[c.id]});icalAll=keep;ls.set(icalKey(),{v:2,cals:keep})}
// lecture d'un fichier iCal (.ics)
function parseICS(text,now=new Date()){
  const lines=String(text).replace(/\r?\n[ \t]/g,"").split(/\r?\n/);
  const out=[];let ev=/** @type {any} */(null);
  const unesc=v=>v.replace(/\\n/gi,"\n").replace(/\\,/g,",").replace(/\;/g,";").replace(/\\\\/g,"\\");
  const toLocal=(v,params)=>{
    const m=v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/);if(!m)return null;
    if(!m[4])return{date:`${m[1]}-${m[2]}-${m[3]}`,allday:true};
    let d;if(m[7])d=new Date(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0)));
    else d=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+(m[6]||0)); // heure locale (Europe/Bruxelles)
    return{date:iso(d),time:`${two(d.getHours())}:${two(d.getMinutes())}`,allday:false};
  };
  const from=new Date(now);from.setDate(from.getDate()-31);const to=new Date(now);to.setDate(to.getDate()+200);
  for(const line of lines){
    if(line==="BEGIN:VEVENT"){ev={};continue}
    if(line==="END:VEVENT"){
      if(ev&&ev.DTSTART){
        const s=toLocal(ev.DTSTART.v,ev.DTSTART.p),e=ev.DTEND?toLocal(ev.DTEND.v,ev.DTEND.p):null;
        if(s){
          const title=unesc((ev.SUMMARY&&ev.SUMMARY.v)||"Cours").trim();
          const canc=/CANCELLED/i.test((ev.STATUS&&ev.STATUS.v)||"")||/annul/i.test(title);
          const t={id:"ical:"+((ev.UID&&ev.UID.v)||title)+":"+ev.DTSTART.v,src:"ical",title:title.replace(/^\s*annul[ée]e?s?\s*[:\-–]\s*/i,""),date:s.date,cat:ICAL_CAT,status:"à faire",canc};
          if(!s.allday){t.time=s.time;if(e&&!e.allday&&e.date===s.date&&e.time>s.time)t.timeEnd=e.time}
          else if(e&&e.allday){const d=parse(e.date);d.setDate(d.getDate()-1);const last=iso(d);if(last>s.date)t.end=last}
          if(ev.LOCATION)t.loc=unesc(ev.LOCATION.v).trim();
          if(ev.DESCRIPTION)t.note=unesc(ev.DESCRIPTION.v).trim().slice(0,400);
          const dd=parse(t.date);if(dd>=from&&dd<=to)out.push(t);
        }
      }
      ev=null;continue}
    if(!ev)continue;
    const i=line.indexOf(":");if(i<0)continue;
    const head=line.slice(0,i),v=line.slice(i+1),[name,...params]=head.split(";");
    ev[name.toUpperCase()]={v,p:params};
  }
  const seen=new Set();return out.filter(t=>!seen.has(t.id)&&seen.add(t.id));
}
async function icalFetchOne(c){
  const au=icalAuth(c.id),body={url:c.url};if(au){body.user=au.user||"";body.pass=au.pass||""}
  const r=await fetch(SUPABASE_URL+"/functions/v1/horaire",{method:"POST",headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",Authorization:"Bearer "+await token()},body:JSON.stringify(body)});
  const txt=await r.text();
  if(!r.ok){let m="";try{m=JSON.parse(txt).error||""}catch(e){}
    throw new Error(r.status===404?"La fonction « horaire » n'est pas encore installée sur Supabase.":m||("Erreur "+r.status))}
  icalAll[c.id]={url:c.url,at:Date.now(),events:parseICS(txt)}}
// v46 (#8) : mise à jour automatique toutes les 6 heures au plus (avant : 15 min) ; « ↻ Actualiser » relit tout de suite
const ICAL_EVERY=6*3600e3;
// force : tout relire ; only : un seul calendrier (ajout, identifiant changé)
async function icalFetch(force,only){
  const list=CALS().filter(c=>c.on!==false&&(!only||c.id===only));
  if(!list.length||!session||icalBusy)return;
  if(!force&&Date.now()-icalAt<ICAL_EVERY)return;
  icalBusy=true;icalState("Mise à jour du calendrier…");let off=false;
  for(const c of list){try{await icalFetchOne(c);delete icalErr[c.id]}catch(ex){if(ex instanceof TypeError)off=true;icalErr[c.id]=ex instanceof TypeError?L("Pas de connexion"):ex.message}}
  icalBusy=false;icalCacheSave();icalMix();icalSoonSync();renderAllSafe();renderCals();
  const bad=list.filter(c=>icalErr[c.id]);
  if(off)icalState("Pas de connexion : le calendrier sera mis à jour plus tard.");else icalState();
  if(force){const n=icalEvents.filter(t=>!t.canc).length;
    if(bad.length===list.length)toast("Mise à jour impossible");else toast(`Calendrier à jour : ${n} ${n>1?"événements":"événement"}`)}
}
// les cours des 14 prochains jours sont copiés dans le compte (data.icalSoon) : le serveur des rappels
// ne peut pas lire l'horaire lui-même, il prévient 24 h avant chaque cours à partir de cette liste
function icalSoonSync(){if(!session)return;
  const t0=iso(today()),e=new Date(today());e.setDate(e.getDate()+14);const t1=iso(e);
  const list=notifIcal()&&CALS().length?icalEvents.filter(t=>!t.canc&&t.date>=t0&&t.date<=t1).map(t=>({id:t.id,title:t.title,date:t.date,time:t.time||"",loc:t.loc||""})).slice(0,200):[];
  if(JSON.stringify(list)===JSON.stringify(data.icalSoon||[]))return;data.icalSoon=list;save()}
function icalState(msg){
  const el=$("icalState");if(!el)return;const has=CALS().length;
  $("icalRefresh").hidden=!has;
  if(msg){el.textContent=L(msg);return}
  if(!has){el.textContent=L("Aucun calendrier relié.");return}
  const n=icalEvents.filter(t=>!t.canc).length,c=icalEvents.filter(t=>t.canc).length;
  el.textContent=icalAt?`${n} ${n>1?"événements":"événement"}${c?` · ${c} annulé${c>1?"s":""}`:""} · mis à jour à ${new Date(icalAt).toLocaleTimeString("fr-BE",{hour:"2-digit",minute:"2-digit"})}`:L("Pas encore mis à jour.");
}
function icalInfo(id){
  const t=icalEvents.find(x=>x.id===id);if(!t)return;
  toast(`${t.canc?L("Annulé")+" · ":""}${t.title}${t.time?" · "+hrs(t):""}${t.loc?" · "+t.loc:""}${t.cat?" · "+t.cat:""}`);
}
// liste des calendriers (Agenda → « Calendriers reliés ») + pastilles au-dessus du calendrier pour afficher / masquer chacun
function renderCals(){
  const box=$("calList");if(!box)return;const l=CALS();
  if(shIsl("calList")){try{const vm=l.map(c=>({id:c.id,name:c.name||ICAL_CAT,c:c.c||"--x4",on:c.on!==false,n:(icalAll[c.id]&&icalAll[c.id].url===c.url)?icalAll[c.id].events.filter(t=>!t.canc).length:null,err:icalErr[c.id]||"",priv:!!icalAuth(c.id)}));
    window.SCIslands.calList(box,{cals:vm,more:MORE,i18n:agI18n()});box.querySelectorAll("[data-calon]").forEach(i=>{const c=vm.find(x=>x.id===i.dataset.calon);if(c&&i.checked!==c.on)i.checked=c.on});
    const lg=$("calLegend");if(lg){lg.hidden=l.length<1;window.SCIslands.calLegend(lg,{cals:vm})}icalState();return}
    catch(e){reportErr("island calList: "+(e&&e.message));try{window.SCIslands.unmount(box);$("calLegend")&&window.SCIslands.unmount($("calLegend"))}catch(_){}}}
  box.innerHTML=l.map(c=>{const n=(icalAll[c.id]&&icalAll[c.id].url===c.url)?icalAll[c.id].events.filter(t=>!t.canc).length:null,err=icalErr[c.id];
    return `<div class="cal-row${c.on===false?" off":""}"><button type="button" class="cal-dot" data-calcolor="${c.id}" style="--c:var(${c.c||"--x4"})" aria-label="${L("Changer la couleur")}"></button>
      <div class="grow cal-main"><b class="notr">${esc(c.name||ICAL_CAT)}</b><span class="small ${err?"cal-err":"muted"}"><span>${err?esc(err):n===null?L("Pas encore mis à jour."):`${n} ${n>1?"événements":"événement"}`}</span>${icalAuth(c.id)?` · <span>${L("privé")}</span>`:""}</span></div>
      <input type="checkbox" class="switch" data-calon="${c.id}" ${c.on===false?"":"checked"} title="${L("Afficher")}" aria-label="${L("Afficher")} ${esc(c.name||ICAL_CAT)}">
      <button type="button" class="pen" data-calmore="${c.id}" aria-label="${L("Plus d'actions")}">${MORE}</button></div>`}).join("")||`<div class="small muted">${L("Aucun calendrier relié.")}</div>`;
  const lg=$("calLegend");if(lg){lg.hidden=l.length<1;
    lg.innerHTML=l.map(c=>`<button type="button" class="pill cal-pill" data-calon2="${c.id}" aria-pressed="${c.on!==false}"><span class="dot" style="background:var(${c.c||"--x4"})"></span><span class="notr">${esc(c.name||ICAL_CAT)}</span></button>`).join("")}
  icalState()}
function calToggle(id,on){const c=calOf(id);if(!c)return;c.on=on;c.upd=Date.now();calsSave();icalMix();
  if(on&&!(icalAll[id]&&icalAll[id].url===c.url))icalFetch(true,id);icalSoonSync();renderAllSafe();renderCals()}
function calActions(id){const c=calOf(id);if(!c)return;
  openActions(c.name||ICAL_CAT,[
    {l:"Renommer",fn:()=>{const v=prompt(L("Nom du calendrier"),c.name||"");if(v&&v.trim()){c.name=v.trim().slice(0,40);c.upd=Date.now();calsSave();icalMix();renderAllSafe();renderCals()}}},
    {l:"Changer la couleur",fn:()=>calColor(id)},
    {l:icalAuth(id)?"Modifier l'identifiant":"Ajouter un identifiant (calendrier privé)",fn:()=>calAuthAsk(id)},
    {l:"Actualiser",fn:()=>icalFetch(true,id)},
    {l:"Retirer ce calendrier",danger:true,fn:()=>{data.prefs.icals=CALS().filter(x=>x!==c);delete icalAll[id];delete icalErr[id];icalAuthSet(id,null);calsSave();icalCacheSave();icalMix();icalSoonSync();renderAllSafe();renderCals();toast("Calendrier retiré")}}])}
function calColor(id){const c=calOf(id);if(!c)return;const i=CAL_COLORS.indexOf(c.c);c.c=CAL_COLORS[(i+1)%CAL_COLORS.length];c.upd=Date.now();calsSave();renderAllSafe();renderCals()}
function calAuthAsk(id){const a=icalAuth(id)||{};
  const u=prompt(L("Identifiant du calendrier (laisse vide pour retirer)"),a.user||"");if(u===null)return;
  if(!u.trim()){icalAuthSet(id,null);renderCals();icalFetch(true,id);return}
  const pw=prompt(L("Mot de passe du calendrier (de préférence un mot de passe d'application)"),"");if(pw===null)return;
  icalAuthSet(id,{user:u.trim(),pass:pw});renderCals();icalFetch(true,id)}
$("calList").addEventListener("click",e=>{const m=e.target.closest("[data-calmore]");if(m){calActions(m.dataset.calmore);return}
  const d=e.target.closest("[data-calcolor]");if(d)calColor(d.dataset.calcolor)});
$("calList").addEventListener("change",e=>{const t=e.target.closest("[data-calon]");if(t)calToggle(t.dataset.calon,t.checked)});
$("calLegend").addEventListener("click",e=>{const b=e.target.closest("[data-calon2]");if(!b)return;const c=calOf(b.dataset.calon2);if(c)calToggle(c.id,c.on===false)});
$("icalSave").addEventListener("click",()=>{
  const v=$("icalUrl").value.trim().replace(/^webcal:/i,"https:");
  if(!/^https:\/\/\S+$/i.test(v)){toast("Colle un lien qui commence par https://");return}
  if(CALS().some(c=>c.url===v)){toast("Ce calendrier est déjà relié");return}
  if(CALS().length>=12){toast("12 calendriers au maximum");return}
  const l=CALS(),used=l.map(c=>c.c),id="cal"+Date.now().toString(36);
  let name=$("icalName").value.trim().slice(0,40);if(!name)name=l.length?`${L("Calendrier")} ${l.length+1}`:ICAL_CAT;
  l.push({id,name,url:v,c:CAL_COLORS.find(x=>!used.includes(x))||CAL_COLORS[l.length%CAL_COLORS.length],on:true,upd:Date.now()});
  const u=$("icalUser").value.trim(),pw=$("icalPass").value;if(u||pw)icalAuthSet(id,{user:u,pass:pw});
  ["icalUrl","icalName","icalUser","icalPass"].forEach(k=>$(k).value="");$("icalPriv").open=false;
  calsSave();renderCals();icalFetch(true,id)});
$("icalRefresh").addEventListener("click",()=>icalFetch(true));

/* ---------- Types d'événement ---------- */
function renderTypes(){
  const cnt=n=>data.tasks.filter(t=>norm(t.cat)===norm(n)).length;
  if(shIsl("typesCard")){try{window.SCIslands.typesCard($("typesCard"),{i18n:agI18n(),types:data.types.map(t=>({name:t.name,c:t.c,n:cnt(t.name)}))});return}catch(e){reportErr("island typesCard: "+(e&&e.message))}}
  $("typesCard").innerHTML=data.types.map((t,i)=>`<div class="row">
      <button class="swatch" data-tcol="${i}" style="background:var(${t.c})" aria-label="Changer la couleur de ${esc(t.name)}"></button>
      <div class="grow">${esc(t.name)} <span class="small muted">· ${cnt(t.name)}</span></div>
      <button class="x" data-tydel="${i}" aria-label="Supprimer ${esc(t.name)}"><span class="gi gi-close" aria-hidden="true"></span></button></div>`).join("")+
    `<form class="row" id="typeForm"><input id="typeIn" placeholder="Nouveau type, ex. Examen" aria-label="Nouveau type" autocomplete="off"><button class="btn" type="submit">Ajouter</button></form>`;
}
$("typesCard").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.tcol){const t=data.types[+b.dataset.tcol];t.c=PALETTE[(PALETTE.indexOf(t.c)+1)%PALETTE.length];save();renderTypes();renderPlan()}
  else if(b.dataset.tydel){armDelete(b,()=>{const t=data.types[+b.dataset.tydel];
    data.tasks.forEach(x=>{if(norm(x.cat)===norm(t.name))x.cat=""});
    data.types.splice(+b.dataset.tydel,1);save();renderTypes();renderPlan();toast(`Type « ${t.name} » supprimé`)})}
});
$("typesCard").addEventListener("submit",e=>{e.preventDefault();const v=$("typeIn").value.trim();if(!v)return;
  if(typeOf(v)){toast("Ce type existe déjà");return}
  ensureType(v);$("typeIn").value="";save();renderTypes();renderPlan();toast("Type ajouté")});

/* ---------- Réglages ---------- */
function renderStats(){
  const td=data.todos,tk=data.tasks;
  renderVaultExport();
  // v62 (#3) : Réglages et petites fenêtres dessinés par React (app/src/Settings.tsx) ; ancien rendu en secours
  if(shIsl("stats")){try{window.SCIslands.stats($("stats"),{i18n:agI18n(),rows:[["Tâches réalisées",`${td.filter(t=>t.done).length} / ${td.length}`],["Dates du planning terminées",`${tk.filter(t=>t.status==="fait").length} / ${tk.length}`],["Dates encore à confirmer",tk.filter(t=>t.tbc).length]]});return}catch(e){reportErr("island stats: "+(e&&e.message))}}
  $("stats").innerHTML=[
    ["Tâches réalisées",`${td.filter(t=>t.done).length} / ${td.length}`],
    ["Dates du planning terminées",`${tk.filter(t=>t.status==="fait").length} / ${tk.length}`],
    ["Dates encore à confirmer",tk.filter(t=>t.tbc).length]
  ].map(([a,b])=>`<div class="row"><div class="grow">${a}</div><b style="font-variant-numeric:tabular-nums">${b}</b></div>`).join("");
}
// v33 : une seule sauvegarde, complète et versionnée (tout le compte, sauf les fichiers des documents)
// {app:"sidnote", v:2, exported, data} ; l'ancien format (v1 : tâches et agenda seulement) se restaure encore
async function saveJSON(obj,name,title){
  const file=new File([JSON.stringify(obj,null,1)],name,{type:"application/json"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title});return}}catch(e){if(e.name==="AbortError")return}
  downloadFile(file,name)
}
function downloadFile(file,name){
  const a=document.createElement("a");a.href=URL.createObjectURL(file);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
const bkObj=extra=>({app:"sidnote",v:2,exported:new Date().toISOString(),...(extra||{}),data:forServer(data)});
$("backupBtn").addEventListener("click",()=>saveJSON(bkObj(),`sidnote-sauvegarde-${new Date().toISOString().slice(0,10)}.json`,L("Sauvegarde Sid'Compagnon")));
// RGPD : export complet (JSON) et suppression des données du compte
$("exportAllBtn").addEventListener("click",()=>saveJSON(bkObj({account:{email:session&&session.email,id:session&&session.user.id}}),`sidnote-mes-donnees-${new Date().toISOString().slice(0,10)}.json`,L("Mes données Sid'Compagnon")));
$("wipeBtn").addEventListener("click",async e=>{
  const b=e.currentTarget;
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent=L("Tout effacer ? Toucher encore pour confirmer");setTimeout(()=>{delete b.dataset.armed;b.textContent=L("Supprimer mes données")},4000);return}
  if(!confirm(L("Tout ce que tu as mis dans Sid'Compagnon sera effacé, sur tous tes appareils. C'est définitif. Continuer ?")))return;
  b.disabled=true;b.textContent="…";
  try{
    const t=await token(),u=session.user.id;
    for(const d of docsArr())if(d.up||d.path){try{await stor("DELETE","documents/"+(d.path||docPath(d)))}catch(x){}}
    await dropSub().catch(()=>{});
    const fresh={...blank(),wipe:new Date().toISOString()},rev=new Date().toISOString();
    await api("/rest/v1/user_data?on_conflict=user_id",{method:"POST",token:t,headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:{user_id:u,data:forServer(fresh),updated_at:rev}});
    await idbClearUser(u);ls.del("sidnote-ical-"+u);ls.del("sidnote-icalauth-"+u);ls.del(cacheKey(u));ls.del("sidnote-mk-"+u);ls.del("sidnote-bio-"+u);
    toast(L("Tes données ont été supprimées"));
    try{api("/auth/v1/logout",{method:"POST",token:session.access_token}).catch(()=>{})}catch(x){}
    setTimeout(()=>endSession("",false),900);
  }catch(ex){b.disabled=false;delete b.dataset.armed;b.textContent=L("Supprimer mes données");toast(ex instanceof TypeError?L("Pas de connexion internet"):L("Suppression impossible : ")+(ex.message||""))}
});
// restauration : aperçu, puis Fusionner (rien n'est perdu) ou Remplacer (confirmation), sans jamais casser les coffres
const BK_LISTS=[["pdfAnns","Annotations de PDF"],["todos","Tâches"],["tasks","Activités de l'agenda"],["notes","Notes"],["noteProjects",null],["focusSessions","Séances Focus"],["timeProjects","Projets (temps)"],["timeLog","Sessions de travail"],["muscu.sessions","Séances de musculation"],["muscu.log","Séances faites (programme)"],["nutri.log","Repas notés"],["pwds",null],["docs",null],["todoCats",null],["docFolders",null],["noteFolders",null],["nutri.weights",null],["nutri.weeks",null]];
const bkGet=(d,k)=>{const v=k.split(".").reduce((o,x)=>o&&o[x],d);return Array.isArray(v)?v.filter(x=>x&&x.id):[]};
function bkParse(j){
  if(j&&typeof j==="object"&&j.data&&typeof j.data==="object"&&/^(sidnote|Sid'note)$/.test(j.app||""))return {d:j.data,at:j.exported};
  if(j&&Array.isArray(j.todos)&&Array.isArray(j.tasks))return {d:{todos:j.todos,tasks:j.tasks,types:j.types,courses:j.courses,todoCats:j.todoCats},at:null,v1:true}; // ancien format
  return null}
// copie nettoyée de la sauvegarde : jamais ses suppressions ni son effacement, et les coffres de ce compte gardés tels quels
function bkPrepare(src){const d=JSON.parse(JSON.stringify(src));delete d.ui;delete d.wipe;delete d.del;delete d.res;let skipped=0;
  const drop=(lk,keep)=>{const a=bkGet(d,lk),b=a.filter(keep);skipped+=a.length-b.length;if(lk==="pwds")d.pwds=b;else d.notes=b};
  const phx=data.phx||d.phx||null,phxOk=v=>!isV2(v)||!!(phx&&d.phx&&phx.id===d.phx.id);
  for(const [vk,lk,secret] of /** @type {[string,string,boolean][]} */([["vault","pwds",false],["noteVault","notes",true]])){const cur=data[vk],iv=d[vk];
    if(cur&&cur.chk){if(!iv||iv.id!==cur.id)drop(lk,x=>secret&&!x.secret||x.vid===cur.id);d[vk]=cur}
    else if(iv&&!phxOk(iv)){drop(lk,x=>secret&&!x.secret);d[vk]=null}}
  if(data.docVault&&data.docVault.chk)d.docVault=data.docVault;else if(d.docVault&&!phxOk(d.docVault))d.docVault=null;
  d.phx=phx;return {d,skipped}}
let bkCur=null;
$("restoreIn").addEventListener("change",async e=>{
  const f=e.target.files[0];e.target.value="";if(!f)return;
  let p=null;try{p=bkParse(JSON.parse(await f.text()))}catch(err){}
  if(!p){toast("Ce fichier n'est pas une sauvegarde Sid'Compagnon");return}
  bkCur=bkPrepare(p.d);const d=bkCur.d;bkCur.v1=!!p.v1;
  $("bkWhen").textContent=p.at?`${L("Sauvegarde du")} ${fmtDay(p.at)}`:L("Ancienne sauvegarde (tâches et agenda seulement)");
  if(shIsl("bkList")){try{window.SCIslands.bkList($("bkList"),{rows:BK_LISTS.filter(x=>x[1]).map(([k,lb])=>({lb,n:bkGet(d,k).length,now:bkGet(data,k).length})),i18n:agI18n()})}catch(e){reportErr("island bkList: "+(e&&e.message))}}
  else $("bkList").innerHTML=`<div class="row small muted"><span class="grow"></span><span class="n">${L("Fichier")}</span><span class="now">${L("Maintenant")}</span></div>`+
    BK_LISTS.filter(x=>x[1]).map(([k,lb])=>`<div class="row"><span class="grow">${L(lb)}</span><span class="n">${bkGet(d,k).length}</span><span class="now muted">${bkGet(data,k).length}</span></div>`).join("");
  $("bkNote").hidden=!bkCur.skipped;$("bkNote").textContent=bkCur.skipped?`${bkCur.skipped} ${L("élément(s) protégé(s) par un autre coffre ne seront pas repris : ton coffre actuel est gardé.")}`:"";
  const r=$("bkReplace");delete r.dataset.armed;r.textContent=L("Remplacer mes données");$("bkSheet").hidden=false});
const bkClose=()=>{$("bkSheet").hidden=true;bkCur=null};
$("bkClose").addEventListener("click",bkClose);$("bkSheet").addEventListener("click",e=>{if(e.target.id==="bkSheet")bkClose()});
// les éléments de la sauvegarde annulent les suppressions plus anciennes, sur tous les appareils (data.res)
function bkRevive(d){const now=Date.now();data.res=data.res||{};for(const [k] of BK_LISTS)for(const x of bkGet(d,k))data.res[x.id]=now}
function bkApply(mode){if(!bkCur)return;const d=bkCur.d;
  bkRevive(d);
  if(mode==="merge"){applyRemote(mergeData(data,d))}
  else{
    // remplacer : ce qui n'est pas dans la sauvegarde est supprimé (sauf les documents et leurs classeurs : leurs fichiers ne sont pas dans la sauvegarde)
    for(const [k] of BK_LISTS){if(k==="docs"||k==="docFolders"||k.split(".").reduce((o,x)=>o&&o[x],d)===undefined)continue;const keep=new Set(bkGet(d,k).map(x=>x.id));for(const x of bkGet(data,k))if(!keep.has(x.id))tomb(x.id)}
    const nd={...d,del:data.del,res:data.res,wipe:data.wipe,docs:mergeData(data,d).docs,docFolders:mergeData(data,d).docFolders};
    if(bkCur.v1)for(const k of Object.keys(data))if(!(k in nd)&&k!=="ui")nd[k]=data[k]; // ancien format : le reste du compte ne bouge pas
    applyRemote(mergeData(nd,{}))}
  save();bkClose();renderAll();toast(mode==="merge"?"Sauvegarde fusionnée":"Sauvegarde restaurée")}
$("bkMerge").addEventListener("click",()=>bkApply("merge"));
$("bkReplace").addEventListener("click",e=>{const b=e.currentTarget;
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent=L("Tout remplacer ? Touche encore pour confirmer");return}
  bkApply("replace")});

/* ---------- v35 : confidentialité, conditions d'utilisation, consentement santé, suppression du compte ---------- */
// v82.1 : services réels, relais MCP et transferts ; les pages publiques reprennent ces résumés.
const LEGAL={
  "privacy": [
    [
      "Qui est responsable",
      "Sid'Compagnon est édité par SidCorp, qui est responsable du traitement de tes données. Les coordonnées complètes figurent dans la version complète de cette politique. Pas de publicité : aucune donnée n'est vendue ni utilisée à des fins commerciales."
    ],
    [
      "Ce qui est enregistré, et pourquoi",
      "Ton e-mail, ton pseudo et ton mot de passe (gardé haché par Supabase), pour ton compte. Ce que tu mets dans l'app (agenda, tâches, notes, documents, séances, nutrition, réglages), pour te rendre le service : c'est la base légale « exécution du contrat ». Des rapports d'erreur techniques (version, message d'erreur, type de navigateur, sans ton contenu), pour corriger les bugs : intérêt légitime. Ton abonnement aux notifications, seulement si tu les actives."
    ],
    [
      "Données de santé",
      "Ton poids, tes repas, ton profil (âge, taille, sport), tes séances et les zones à ménager sont des données de santé. Leur utilisation dans Nutrition demande ton accord explicite, retirable dans Réglages. Les estimations et questions qui passent par Sid'Bot transmettent à Groq le texte, le contexte choisi et la photo éventuelle pour te répondre. Les conversations de Sid'Bot restent sur ton appareil ; leurs copies éventuelles chez Groq suivent les règles indiquées ci-dessous. Les photos envoyées pour analyse ne sont pas enregistrées comme telles dans ton compte ; une vignette peut rester sur ton appareil. Les aliments déjà connus viennent d'une mémoire d'aliments partagée entre les comptes, sans lien avec le tien (par exemple « 100 g de riz = 130 kcal ») : une recherche n'y est pas enregistrée, mais le nom d'un aliment noté par Claude via le connecteur peut y être ajouté. N'y mets pas d'information personnelle."
    ],
    [
      "Où, et avec qui",
      "Les données de ton compte sont hébergées chez Supabase, dans la région Europe (Francfort, Allemagne), avec une copie sur ton appareil pour fonctionner hors connexion. Vercel héberge le site et relaie les échanges du connecteur Claude vers Supabase : des données transitent donc aussi par Vercel. Vercel traite des données techniques, dont l'adresse IP, pour la fourniture et la sécurité du service. Les services facultatifs Groq, Open Food Facts, Claude et Spotify sont décrits séparément ci-dessous."
    ],
    [
      "Ce qui est chiffré",
      "Mots de passe, notes secrètes et documents sont chiffrés sur ton appareil avec une clé protégée par le mot de passe de ton compte (ou ta phrase secrète pour les coffres créés avant) avant d'être envoyés : personne d'autre ne peut les lire, pas même SidCorp. Le reste est protégé par ton compte ; l'administrateur pourrait techniquement y accéder pour l'entretien, mais ne le fait pas."
    ],
    [
      "Combien de temps",
      "Tant que ton compte existe. Les éléments supprimés quittent la synchronisation après 90 jours ; les sauvegardes automatiques sont gardées 14 jours ; les rapports d'erreur 90 jours. « Supprimer mon compte » efface tout de suite ton compte et tes données (les sauvegardes disparaissent dans les 14 jours)."
    ],
    [
      "Sid'Bot et Groq",
      "Sid'Bot et les analyses nutritionnelles qui demandent une IA utilisent Groq, fournisseur américain, via les serveurs Sid'Compagnon. Selon Groq, le contenu des requêtes d'inférence n'est pas conservé par défaut, mais des entrées et sorties peuvent être journalisées pour la fiabilité ou la lutte contre les abus jusqu'à 30 jours, ou davantage si la loi l'impose. Groq conserve aussi des métadonnées d'usage distinctes du contenu. Depuis le 17 novembre 2026, l'option Zero Data Retention de Groq est activée pour Sid'Compagnon : Groq ne conserve plus ces échanges pour la fiabilité ni pour la lutte contre les abus. Les données que Groq conserverait encore (métadonnées d'usage) se trouvent aux États-Unis."
    ],
    [
      "Gmail (Sid'Mail)",
      "Si tu connectes ta boîte Gmail dans Sid'Journée, l'autorisation donnée par Google (accès « gmail.modify ») reste sur ton appareil, en mémoire, environ une heure : elle n'est enregistrée ni dans ton compte ni sur nos serveurs. Sid'Compagnon lit seulement l'expéditeur, l'objet, la date et un court extrait des mails affichés ; il ne lit pas les pièces jointes et n'enregistre aucun mail. Il n'envoie jamais de mail, ne crée pas de brouillon et ne supprime jamais rien définitivement ; spam, archive, important et corbeille se font uniquement après ta confirmation. Quand tu poses une question à Sid'Bot sur tes mails, au plus 20 de ces extraits passent par notre fonction Sid'Bot (Supabase, Francfort) puis par Groq (États-Unis), sans être conservés par Sid'Compagnon. Seuls les expéditeurs que tu marques comme importants sont gardés dans ton compte. L'utilisation par Sid'Compagnon des informations reçues des API Google respecte la politique Google API Services User Data Policy, y compris les exigences d'usage limité (Limited Use) : ces données ne servent qu'aux fonctions que tu vois, ne sont ni vendues, ni utilisées pour de la publicité, ni pour entraîner un modèle d'IA, et personne ne les lit. Tu peux retirer l'accès à tout moment : « Déconnecter ma boîte de cet appareil », ou dans ton compte Google (Sécurité → Applications tierces)."
    ],
    [
      "Demande d'accès à Sid'Mail",
      "Quand tu demandes l'accès à Sid'Mail, Resend Inc. (États-Unis) transmet à Sid l'e-mail de ton compte Sid'Compagnon et l'adresse Gmail demandée. Sid s'en sert pour traiter ta demande. La demande la plus récente et son statut restent chez Supabase (UE) jusqu'à la suppression de ton compte. Le lien de décision expire après 30 jours."
    ],
    [
      "Recherche d'aliments",
      "La recherche d'un produit par nom ou code-barres transmet la requête à Open Food Facts par le relais Sid'Compagnon. Ce relais vérifie ta connexion, mais n'envoie ni ton e-mail ni ton identifiant de compte à Open Food Facts. La requête et ses résultats peuvent être mis en cache par le relais jusqu'à 24 heures. Les recherches dans l'index Ciqual se font sur ton appareil, sans envoi de la recherche à l'Anses. Cette recherche de catalogue n'utilise pas Groq."
    ],
    [
      "Claude et le connecteur",
      "Le branchement à Claude est facultatif et utilise ton propre compte Claude (Anthropic). À ta demande et selon les autorisations que tu donnes dans Claude, les outils du connecteur peuvent lire ou modifier les rubriques accessibles de ton compte, notamment notes non secrètes, PDF et photos joints, agenda, tâches, nutrition et musculation. Les notes secrètes et l'ancien coffre ne sont pas exposés. Les échanges passent par le relais Vercel et Supabase. Les données reçues par Anthropic peuvent être traitées aux États-Unis ; leur utilisation et leur conservation dépendent de ton offre et de tes réglages Claude. Retirer l'adresse du connecteur bloque ses prochains accès, sans effacer les données déjà reçues par Anthropic."
    ],
    [
      "Transferts hors de l'Union européenne",
      "Groq, Vercel et Anthropic peuvent traiter des données aux États-Unis. Le DPA de Groq prévoit les clauses contractuelles types de la Commission européenne (modules 2 et 3 selon le rôle du client) pour les transferts concernés. Le DPA de Vercel prévoit aussi ces clauses pour les transferts auxquels elles s'appliquent. Pour Claude, l'encadrement et les choix disponibles dépendent du contrat et des paramètres de ton compte Anthropic. Les notifications de ton navigateur et Spotify suivent également les conditions de leurs fournisseurs. La version complète donne les liens vers ces documents."
    ],
    [
      "Services externes facultatifs",
      "Spotify n'est chargé que lorsque tu ouvres son lecteur dans Focus. Les échanges que tu déclenches avec Claude ou Spotify relèvent aussi de leurs propres politiques de confidentialité. Les polices et bibliothèques de l'interface sont hébergées avec le site."
    ],
    [
      "Tes droits",
      "Tu peux voir, télécharger, corriger et supprimer tes données à tout moment (Réglages, « Tes données et ta vie privée »), retirer ton accord pour les données de santé, t'opposer à un traitement et supprimer ton compte. Tu peux aussi porter plainte auprès de l'Autorité de protection des données (Belgique, www.autoriteprotectiondonnees.be)."
    ]
  ],
  "terms": [
    [
      "Le service",
      "Sid'Compagnon est gratuit, sans achat ni abonnement, et fourni tel quel. Il peut évoluer, être interrompu ou s'arrêter ; tu seras prévenu à l'avance si possible."
    ],
    [
      "Ton compte",
      "Ton compte est personnel. Garde ton mot de passe pour toi : il protège aussi tes coffres. Si tu le remets à zéro par e-mail, ouvre d'abord tes coffres sur un appareil où ils sont déjà ouverts pour garder l'accès ; sinon, ils ne peuvent pas être rouverts, même par SidCorp."
    ],
    [
      "Ce que tu y mets",
      "Tu restes propriétaire de ton contenu. N'y mets rien d'illégal. Fais de temps en temps une sauvegarde (Réglages, « Sauvegarde »)."
    ],
    [
      "Santé : nutrition et musculation",
      "Les calculs, menus et programmes sont donnés à titre indicatif, parfois par une IA qui peut se tromper. Ce n'est pas un avis médical : demande conseil à un médecin, un diététicien ou un coach, surtout en cas de douleur, de grossesse, de maladie ou de troubles alimentaires."
    ],
    [
      "Sid'Bot (facultatif)",
      "Sid'Bot utilise Groq pour ses réponses et ses analyses IA. Il est facultatif et peut se tromper : vérifie ce qui compte avant de valider ses propositions. Il est gratuit dans la limite d'un quota quotidien, sans facturation quand le quota est atteint. Dans Sid'Note, le parcours Claude utilise ton propre compte Anthropic, selon les conditions et l'offre de ce fournisseur. Les outils du connecteur peuvent agir sur tes données selon les autorisations que tu donnes dans Claude. Les destinataires et les transferts sont détaillés dans la politique de confidentialité."
    ],
    [
      "Fin et droit applicable",
      "Tu peux supprimer ton compte à tout moment. SidCorp peut fermer un compte utilisé de façon abusive. Ces conditions relèvent du droit belge ; elles ne retirent aucun droit que la loi te donne comme consommateur."
    ]
  ],
  "cookies": [
    [
      "Pas de cookie",
      "Sid'Compagnon ne dépose aucun cookie : ni publicité, ni mesure d'audience, ni pisteur."
    ],
    [
      "Ce qui est gardé sur ton appareil",
      "Seulement ce qui est nécessaire pour faire marcher l'app que tu as demandée : ta session (rester connecté), une copie de tes données pour marcher sans connexion, tes fichiers, tes préférences d'affichage (langue, thème, barre latérale), un compteur anti-essais pour la connexion, et le cache de l'app. Ces éléments sont dispensés de consentement (loi belge du 13 juin 2005, art. 129) car strictement nécessaires."
    ],
    [
      "Contenu tiers : Spotify",
      "Le lecteur Spotify (Focus) n'est chargé que si tu touches « Charger le lecteur Spotify ». Spotify reçoit alors ton adresse IP et peut déposer ses propres cookies, selon sa politique. Tu peux retirer ce choix à tout moment sous le lecteur."
    ],
    [
      "Pas de bandeau",
      "Comme rien de non nécessaire n'est chargé sans ton action, Sid'Compagnon n'affiche pas de bandeau de cookies."
    ]
  ]
};
const LEGAL_PAGE={privacy:"confidentialite.html",terms:"conditions.html",cookies:"cookies.html"};
function openLegal(k){k=LEGAL[k]?k:"privacy";
  document.querySelectorAll("#legalSeg [data-legal]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.legal===k)));
  if(shIsl("legalBody")){try{window.SCIslands.legalBody($("legalBody"),{parts:LEGAL[k],page:LEGAL_PAGE[k],i18n:agI18n()})}catch(e){reportErr("island legalBody: "+(e&&e.message))}}
  else $("legalBody").innerHTML=LEGAL[k].map(([h,t])=>`<h3>${esc(L(h))}</h3><p>${esc(L(t))}</p>`).join("")+`<p><a href="${LEGAL_PAGE[k]}" target="_blank" rel="noopener">${L("Lire la version complète")} ↗</a></p><p class="small muted">${esc(L("Mis à jour le 11 novembre 2026."))}</p>`;
  $("legalBody").scrollTop=0;$("legalSheet").hidden=false}
document.addEventListener("click",e=>{const b=e.target.closest("[data-openlegal]");if(b){e.preventDefault();openLegal(b.dataset.openlegal)}});
$("legalSeg").addEventListener("click",e=>{const b=e.target.closest("[data-legal]");if(b)openLegal(b.dataset.legal)});
$("legalClose").addEventListener("click",()=>$("legalSheet").hidden=true);
$("legalSheet").addEventListener("click",e=>{if(e.target.id==="legalSheet")$("legalSheet").hidden=true});
// accord explicite avant le premier envoi de données de santé à l'IA (data.nutri.consent = date) ; retirable dans Réglages
// v74.5 (relecture de Codex) : une seule demande à la fois ; un deuxième appel reçoit la même réponse (avant : la première restait sans réponse)
let consentRes=null,consentP=null;
function nuConsent(){if(NU().consent)return Promise.resolve(true);if(consentP)return consentP;
  consentP=new Promise(res=>{consentRes=res;$("consentSheet").hidden=false});return consentP}
const consentEnd=v=>{$("consentSheet").hidden=true;const r=consentRes;consentRes=null;consentP=null;if(r)r(v)};
$("consentYes").addEventListener("click",()=>{const n=NU();n.consent=new Date().toISOString();n.upd=Date.now();save();renderConsent();consentEnd(true)});
$("consentNo").addEventListener("click",()=>consentEnd(false));$("consentClose").addEventListener("click",()=>consentEnd(false));
function renderLockSel(){const v=data.ui&&data.ui.lockDelay,d=String(v===undefined||v===null?-1:v);document.querySelectorAll("#lockSel [data-lock]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lock===d)))}
$("lockSel").addEventListener("click",e=>{const b=e.target.closest("[data-lock]");if(!b)return;data.ui.lockDelay=+b.dataset.lock;saveUI();renderLockSel();toast("Réglage enregistré")});
function renderConsent(){renderLockSel();try{renderBio();$("mcpSec").hidden=!session||isTrial()}catch(e){}const row=$("nuConsentRow");if(!row)return;row.hidden=!tabAllowed("nutri");const c=NU().consent;
  $("nuConsentState").textContent=c?`${L("accord donné le")} ${fmtDay(c)}`:L("pas d'accord");$("nuConsentBtn").textContent=L(c?"Retirer":"Donner mon accord")}
$("nuConsentBtn").addEventListener("click",async()=>{const n=NU();
  if(n.consent){delete n.consent;n.upd=Date.now();save();renderConsent();toast("Accord retiré : Nutrition ne calculera plus rien")}else{await nuConsent();renderConsent()}});
// suppression du compte, en libre-service (fonction serveur delete-account) ; le mot de passe est redemandé
$("delAccBtn").addEventListener("click",async()=>{
  if(!session||isTrial()||isTestAcc())return;
  const pw=await askAccountPw("Supprimer mon compte","Ton compte et tout ce qu'il contient (agenda, tâches, notes, coffres, documents…) seront effacés définitivement, sur tous tes appareils. Entre ton mot de passe pour confirmer.",
    async pw=>{try{await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email:accEmail(),password:pw}});return null}
      catch(ex){return ex instanceof TypeError?"Pas de connexion internet. Réessaie quand tu es connecté.":"Mot de passe incorrect."}},"Annuler");
  if(!pw)return;
  const b=$("delAccBtn");b.disabled=true;b.textContent="…";
  try{const u=session.user.id;await dropSub().catch(()=>{});
    await api("/functions/v1/delete-account",{method:"POST",token:await token(),body:{}});
    await idbClearUser(u);["sidnote-ical-"+u,"sidnote-icalauth-"+u,cacheKey(u),"sidnote-mk-"+u,"sidnote-bio-"+u,LAST_KEY].forEach(k=>ls.del(k));
    endSession(L("Ton compte a été supprimé. Merci d'avoir utilisé Sid'Compagnon."),true);
  }catch(ex){b.disabled=false;b.textContent=L("Supprimer mon compte");toast(ex instanceof TypeError?L("Pas de connexion internet"):(ex.message||L("Suppression impossible")))}});

/* ---------- v37 : listes partagées entre proches ---------- */
// Tables Supabase shared_lists / shared_members / shared_items (supabase/sql/v37.sql) ; chacun ne voit que ses listes.
// Pas de copie dans data : c'est en ligne seulement, rechargé à l'ouverture et toutes les 15 s tant que la page est ouverte.
let slLists=[],slOpen=null,slItems=[],slErr="",slForm="",slArmed="";
const slMe=()=>String((session&&session.name)||L("Moi")).slice(0,40);
async function slApi(path,o){return api(path,{...(o||{}),token:await token()})}
const slErrMsg=e=>e instanceof TypeError||!navigator.onLine?L("Pas de connexion internet : les listes partagées ont besoin d'internet."):/Code inconnu/.test(e.message)?L("Ce code ne correspond à aucune liste."):(e.message||L("Erreur"));
async function slLoad(){if(!session||isTrial())return renderLists();
  try{slLists=await slApi("/rest/v1/shared_lists?select=id,name,owner,code,shared_members(user_id,name),shared_items(id,done)&order=created_at.asc")||[];slErr="";
    if(slOpen&&!slLists.some(l=>l.id===slOpen)){slOpen=null;slItems=[]}
    if(slOpen)slItems=await slApi(`/rest/v1/shared_items?select=id,text,done,by_name,created_at&list_id=eq.${slOpen}&order=created_at.asc`)||[]}
  catch(e){slErr=slErrMsg(e)}
  renderLists()}
async function slEnter(){renderLists();const c=ls.get("sidnote-join");if(c&&session&&!isTrial()){ls.del("sidnote-join");await slJoin(c)}else slLoad()}
setInterval(()=>{if(data.ui.view==="lists"&&!document.hidden&&!isTyping())slLoad()},15000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&data.ui.view==="lists")slLoad()});
function renderLists(){const el=$("slBody");if(!el)return;
  if(!session||isTrial()){el.innerHTML=`<div class="card empty-card"><p>${L("Crée ton compte pour partager des listes avec tes proches.")}</p><button type="button" class="btn" data-trialacc="1">${L("Créer mon compte")}</button></div>`;return}
  const err=slErr?`<p class="err" role="alert">${esc(slErr)}</p>`:"";
  const l=slOpen&&slLists.find(x=>x.id===slOpen);
  if(l){const mine=l.owner===session.user.id,todo=slItems.filter(i=>!i.done),done=slItems.filter(i=>i.done);
    const row=i=>`<div class="row sl-it ${i.done?"done":""}"><button class="check" data-sltg="${i.id}" aria-label="${L(i.done?"Remettre à faire":"Cocher")}">${i.done?CHECK:""}</button>
      <div class="grow"><span class="ttl notr">${esc(i.text)}</span>${i.by_name?`<span class="small muted notr"> · ${esc(i.by_name)}</span>`:""}</div>
      <button class="x" data-sldel="${i.id}" aria-label="${L("Supprimer")}"><span class="gi gi-close" aria-hidden="true"></span></button></div>`;
    el.innerHTML=`<button type="button" class="linkbtn sl-back" data-slback="1">${GI("chevl")} ${L("Toutes les listes")}</button>
      <h2 class="notr sl-name">${esc(l.name)}</h2>${err}
      <form class="addbar" id="slAdd"><input id="slIn" placeholder="${L("Ajouter un élément…")}" aria-label="${L("Ajouter un élément")}" autocomplete="off" maxlength="200"><button class="btn" type="submit">${L("Ajouter")}</button></form>
      <div class="card">${todo.length?todo.map(row).join(""):`<div class="empty">${L(slItems.length?"Tout est coché.":"La liste est vide. Ajoute le premier élément.")}</div>`}</div>
      ${done.length?`<div class="sl-done-h"><span class="eyebrow">${L("Cochés")} (${done.length})</span><button type="button" class="mini" data-slclear="1">${L("Retirer les cochés")}</button></div><div class="card">${done.map(row).join("")}</div>`:""}
      <div class="card sl-share"><div class="row"><div class="grow"><b>${L("Code d'invitation")}</b><div class="sl-code notr">${esc(l.code)}</div><div class="small muted">${L("Avec")} : <span class="notr">${esc((l.shared_members||[]).map(m=>m.user_id===session.user.id?L("toi"):(m.name||"?")).join(", "))}</span></div></div>
        <button type="button" class="btn" data-slinvite="1">${L("Inviter")}</button></div></div>
      <button type="button" class="btn stop sl-leave" data-slleave="1">${L(slArmed==="leave"?(mine?"Supprimer pour tout le monde ? Touche encore":"Quitter ? Touche encore"):(mine?"Supprimer la liste":"Quitter la liste"))}</button>`;
    return}
  el.innerHTML=`${err}<div class="sl-acts"><button type="button" class="btn" data-slnew="1">${GI("plus")} ${L("Nouvelle liste")}</button><button type="button" class="btn ghost" data-sljoin="1">${L("Rejoindre avec un code")}</button></div>
    ${slForm==="new"?`<form class="addbar" id="slNewForm"><input id="slNewIn" placeholder="${L("Nom de la liste, ex. Courses")}" aria-label="${L("Nom de la liste")}" autocomplete="off" maxlength="80"><button class="btn" type="submit">${L("Créer")}</button></form>`:""}
    ${slForm==="join"?`<form class="addbar" id="slJoinForm"><input id="slJoinIn" placeholder="${L("Code à 6 caractères")}" aria-label="${L("Code d'invitation")}" autocomplete="off" autocapitalize="characters" maxlength="6"><button class="btn" type="submit">${L("Rejoindre")}</button></form>`:""}
    <div class="card">${slLists.length?slLists.map(x=>{const left=(x.shared_items||[]).filter(i=>!i.done).length,n=(x.shared_members||[]).length;
      return `<button type="button" class="sp-row" data-slopen="${x.id}"><span class="sp-ic">${ICON("lists")}</span><span class="grow"><b class="notr">${esc(x.name)}</b><span class="small muted"> ${left} ${L(left>1?"à faire":"à faire")} · ${n} ${L(n>1?"personnes":"personne")}</span></span>${CHEVR}</button>`}).join("")
      :`<div class="empty">${L("Aucune liste partagée pour l'instant. Crée-en une, puis invite tes proches avec son code.")}</div>`}</div>`;
  const f=$("slNewIn")||$("slJoinIn");if(f)setTimeout(()=>f.focus(),50)}
async function slJoin(code){try{const id=await slApi("/rest/v1/rpc/join_shared_list",{method:"POST",body:{p_code:String(code).trim().toUpperCase(),p_member_name:slMe()}});
  slForm="";slOpen=id;await slLoad();const l=slLists.find(x=>x.id===id);toast(l?`${L("Tu as rejoint")} « ${l.name} »`:L("Liste rejointe"))}catch(e){slErr=slErrMsg(e);renderLists()}}
$("slBody").addEventListener("submit",async e=>{e.preventDefault();const f=e.target;
  if(f.id==="slAdd"){const v=$("slIn").value.trim();if(!v||!slOpen)return;$("slIn").value="";
    const tmp={id:"tmp"+uid(),text:v,done:false,by_name:slMe()};slItems.push(tmp);renderLists();$("slIn").focus();
    try{await slApi("/rest/v1/shared_items",{method:"POST",headers:{Prefer:"return=minimal"},body:{list_id:slOpen,text:v.slice(0,200),by_name:slMe()}});await slLoad();$("slIn")&&$("slIn").focus()}
    catch(ex){slItems=slItems.filter(i=>i!==tmp);slErr=slErrMsg(ex);renderLists()}}
  else if(f.id==="slNewForm"){const v=$("slNewIn").value.trim();if(!v)return;
    try{const id=await slApi("/rest/v1/rpc/create_shared_list",{method:"POST",body:{p_name:v.slice(0,80),p_member_name:slMe()}});slForm="";slOpen=id;await slLoad();toast("Liste créée : invite tes proches avec son code")}
    catch(ex){slErr=slErrMsg(ex);renderLists()}}
  else if(f.id==="slJoinForm"){const v=$("slJoinIn").value.trim();if(v.length<4)return;await slJoin(v)}});
$("slBody").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;
  if(d.slback){slOpen=null;slItems=[];slArmed="";renderLists();slLoad()}
  else if(d.slopen){slOpen=d.slopen;slArmed="";slItems=[];renderLists();slLoad()}
  else if(d.slnew||d.sljoin){slForm=slForm===(d.slnew?"new":"join")?"":(d.slnew?"new":"join");slErr="";renderLists()}
  else if(d.sltg){const i=slItems.find(x=>x.id===d.sltg);if(!i||String(i.id).startsWith("tmp"))return;i.done=!i.done;renderLists();if(navigator.vibrate)navigator.vibrate(10);
    try{await slApi(`/rest/v1/shared_items?id=eq.${i.id}`,{method:"PATCH",headers:{Prefer:"return=minimal"},body:{done:i.done,updated_at:new Date().toISOString()}})}catch(ex){i.done=!i.done;slErr=slErrMsg(ex);renderLists()}}
  else if(d.sldel){const id=d.sldel;slItems=slItems.filter(x=>x.id!==id);renderLists();
    try{await slApi(`/rest/v1/shared_items?id=eq.${id}`,{method:"DELETE"})}catch(ex){slErr=slErrMsg(ex);slLoad()}}
  else if(d.slclear){const ids=slItems.filter(x=>x.done);slItems=slItems.filter(x=>!x.done);renderLists();
    try{await slApi(`/rest/v1/shared_items?list_id=eq.${slOpen}&done=eq.true`,{method:"DELETE"});toast(`${ids.length} ${L(ids.length>1?"éléments retirés":"élément retiré")}`)}catch(ex){slErr=slErrMsg(ex);slLoad()}}
  else if(d.slinvite){const l=slLists.find(x=>x.id===slOpen);if(!l)return;
    const txt=`${L("Rejoins ma liste")} « ${l.name} » ${L("sur Sid'Compagnon avec le code")} ${l.code} : ${location.origin}/#rejoindre=${l.code}`;
    try{if(navigator.share){await navigator.share({title:"Sid'Compagnon",text:txt});return}}catch(ex){if(ex.name==="AbortError")return}
    toast(await copyTxt(txt)?L("Invitation copiée : colle-la dans un message"):`${L("Code")} : ${l.code}`,5000)}
  else if(d.slleave){if(slArmed!=="leave"){slArmed="leave";renderLists();setTimeout(()=>{if(slArmed==="leave"){slArmed="";renderLists()}},4000);return}
    const l=slLists.find(x=>x.id===slOpen);if(!l)return;slArmed="";
    try{if(l.owner===session.user.id)await slApi(`/rest/v1/shared_lists?id=eq.${l.id}`,{method:"DELETE"});
      else await slApi(`/rest/v1/shared_members?list_id=eq.${l.id}&user_id=eq.${session.user.id}`,{method:"DELETE"});
      slOpen=null;slItems=[];await slLoad();toast(l.owner===session.user.id?"Liste supprimée":"Tu as quitté la liste")}catch(ex){slErr=slErrMsg(ex);renderLists()}}});
// lien d'invitation : <adresse du site>/#rejoindre=CODE (gardé jusqu'à la connexion si besoin)
function slFromHash(){const m=location.hash.match(/rejoindre=([A-Za-z0-9]{4,8})/);if(!m)return false;ls.set("sidnote-join",m[1].toUpperCase());history.replaceState(null,"",location.pathname+location.search);return true}
slFromHash();
addEventListener("hashchange",()=>{if(slFromHash()&&session&&!isTrial())show("lists")}); // lien ouvert alors que l'app l'est déjà

/* ---------- Pomodoro ---------- */
const MIN=window.POMO_TEST_MIN||60000;
data.pomo=data.pomo||{cfg:{work:25,brk:5,total:120},run:null,log:{}};
const P=data.pomo;
const PRESETS=[60,90,120,180];
const hm=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return h?`${h} h${r?" "+String(r).padStart(2,"0"):""}`:`${r} min`};
const pomoDuration=m=>hm(m).replace(" h","\u00a0h");
const clockTxt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
const hhmm=d=>String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");
const dayKey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

function buildSegs({work,brk,total}){
  const segs=[];let t=0;
  while(t<total){
    const w=Math.min(work,total-t);segs.push({t:"w",d:w});t+=w;
    if(t>=total)break;
    // v89 (choix de Sid) : un bloc de travail ne dépasse jamais `work` ; le reste devient la pause finale (1 h en 25/5 = 25+5+25+5)
    const b=Math.min(brk,total-t);segs.push({t:"b",d:b});t+=b;
  }
  return segs;
}
function planBar(segs,el,doneIdx=-1,into=0){
  if(window.SCIslands&&window.SCIslands.planBar&&!window.__noIslands){try{window.SCIslands.planBar(el,{segs,doneIdx,into});return}catch(e){reportErr("island planBar: "+(e&&e.message))}}
  const tot=segs.reduce((a,s)=>a+s.d,0);
  el.innerHTML=segs.map((s,i)=>`<i class="${s.t==="w"?"w":"b"} ${i<doneIdx?"past":""}" style="flex:${s.t==="b"?"0 0 4px":s.d/tot}">${s.t==="w"?`<b style="width:${i<doneIdx?100:i===doneIdx?Math.min(1,into)*100:0}%"></b>`:""}</i>`).join("");
}
function renderSetup(){
  const c=P.cfg;
  if(window.SCIslands&&window.SCIslands.pomoPresets&&!window.__noIslands){try{window.SCIslands.pomoPresets($("presets"),{presets:PRESETS,total:c.total,labels:PRESETS.map(m=>pomoDuration(m))})}catch(e){reportErr("island presets: "+(e&&e.message));window.__noIslands=true;try{renderSetup()}finally{window.__noIslands=false}return}}
  else $("presets").innerHTML=PRESETS.map(m=>`<button class="preset notr" data-total="${m}" aria-pressed="${c.total===m}">${pomoDuration(m)}</button>`).join("");
  $("oWork").textContent=c.work+" min";$("oBrk").textContent=c.brk+" min";$("oTotal").textContent=pomoDuration(c.total);
  const segs=buildSegs(c),n=segs.filter(s=>s.t==="w").length,
        work=segs.filter(s=>s.t==="w").reduce((a,s)=>a+s.d,0),real=segs.reduce((a,s)=>a+s.d,0);
  planBar(segs,$("planBar"));
  $("planTxt").textContent=`${n} session${n>1?"s":""} de travail et ${n-1} pause${n-1>1?"s":""} · ${hm(work)} de travail · si tu démarres maintenant, fin à ${hhmm(new Date(Date.now()+real*60000))}`;
}
$("pomoSetup").addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.total){P.cfg.total=+b.dataset.total}
  else if(b.dataset.step){const[k,v]=b.dataset.step.split(",");const lim={work:[5,90],brk:[1,30],total:[15,480]}[k];
    P.cfg[k]=Math.min(lim[1],Math.max(lim[0],P.cfg[k]+ +v))}
  else return;
  pomoLastPosition=null;save();renderSetup();if(data.ui.view==="pomo"){$("vhead").dataset.progressChange="position";renderVhead("pomo")}
});

/* son : débloqué au clic sur Démarrer (obligatoire sur iPhone) */
let actx=null;
function unlockAudio(){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();if(actx.state==="suspended")actx.resume()}catch(e){}}
function chime(kind,delay=0,q=null){
  if(!actx)return;try{
  const notes=kind==="w"?[523,659,784]:kind==="b"?[784,659,523]:[523,659,784,1047];
  notes.forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain(),t=actx.currentTime+delay+i*.22;
    o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.5);
    o.connect(g).connect(actx.destination);o.start(t);o.stop(t+.55);if(q)q.push(o)});
  }catch(e){}
}
// v43 : sons programmés à l'avance sur l'horloge audio. En arrière-plan, le navigateur ralentit les minuteries
// (setInterval peut ne tourner qu'une fois par minute) : le son de fin arrivait en retard. L'horloge audio, elle, reste exacte.
const CHQ={};
function chimeCancel(key){(CHQ[key]||[]).forEach(o=>{try{o.stop()}catch(e){}});delete CHQ[key]}
function chimePlan(key,items){chimeCancel(key);if(!actx||actx.state!=="running")return false;CHQ[key]=[];items.forEach(([kind,ms])=>{if(ms>=0)chime(kind,ms/1000,CHQ[key])});return true}
let wake=null;
async function keepAwake(on){
  try{if(on&&"wakeLock" in navigator&&!wake){wake=await navigator.wakeLock.request("screen");wake.addEventListener("release",()=>wake=null)}
      else if(!on&&wake){await wake.release();wake=null}}catch(e){}
}

function elapsed(r,now=Date.now()){return (r.pausedAt||now)-r.startAt-r.pausedTotal}
function locate(r,el){
  let t=0;for(let i=0;i<r.segs.length;i++){const d=r.segs[i].d*MIN;if(el<t+d)return{i,into:el-t,d};t+=d}
  return{i:r.segs.length,into:0,d:0};
}
function workDone(r,el){let t=0,w=0;for(const s of r.segs){const d=s.d*MIN;if(s.t==="w")w+=Math.max(0,Math.min(d,el-t));t+=d}return w}
let lastIdx=null,pomoSched=false,pomoProgressChange="position",pomoLastPosition=null;
function pomoPlan(){const r=P.run;if(!r||r.pausedAt){chimeCancel("pomo");pomoSched=false;return}
  const el=elapsed(r),it=[];let t=0;r.segs.forEach((s,i)=>{if(i&&t>el)it.push([s.t,t-el]);t+=s.d*MIN});it.push(["end",t-el]);pomoSched=chimePlan("pomo",it)}
function startPomo(){
  pomoLastPosition=null;pomoProgressChange="position";unlockAudio();
  const segs=buildSegs(P.cfg);
  P.run={id:uid(),segs,startAt:Date.now(),pausedAt:null,pausedTotal:0,proj:(P.cfg&&P.cfg.proj)||null}; // v87 : projet de la feuille de tempslastIdx=0;
  save();chime("w");keepAwake(true);pomoPlan();renderPomo();if(data.ui.view==="pomo"){window.scrollTo(0,0);elanCompact()}
}
// v81 : une séance Focus a un identifiant stable (P.run.id) ; sa fin n'est comptée qu'une fois, même si plusieurs onglets ou
// appareils la voient finir (P.done = {id: ms}, gardé 30 jours). Le détail de la séance est enregistré dans Sid’Note.
function pomoAdopt(np){if(!np||JSON.stringify(np)===JSON.stringify(P))return false;
  for(const k of Object.keys(P))delete P[k];Object.assign(P,JSON.parse(JSON.stringify(np)));if(!P.log)P.log={};lastIdx=null;return true}
// relit la version de l'appareil (localStorage, partagé entre onglets) juste avant de compter une fin
function pomoFromDisk(){try{const c=session&&ls.get(cacheKey(session.user.id));return !!(c&&c.data&&c.data.pomo&&pomoAdopt(c.data.pomo))}catch(e){return false}}
function finishPomo(completed){
  if(pomoFromDisk()&&!P.run){renderPomo();pomoPlan();keepAwake(false);return} // un autre onglet l'a déjà terminée
  const r=P.run;if(!r)return;
  if(!r.id)r.id="focus-"+r.startAt; // séance lancée avant la v81
  const D=P.done||(P.done={}),now=Date.now();
  for(const k of Object.keys(D))if(now-D[k]>30*864e5)delete D[k];
  if(D[r.id]){P.run=null;lastIdx=null;save();keepAwake(false);chimeCancel("pomo");pomoSched=false;renderPomo();return}
  D[r.id]=now;
  const w=workDone(r,elapsed(r)),k=dayKey(new Date(r.startAt));
  const totalMs=r.segs.reduce((a,x)=>a+x.d*MIN,0),endAt=completed?Math.min(now,r.startAt+(r.pausedTotal||0)+totalMs):now;
  const info={id:r.id,startAt:r.startAt,endAt,workMs:w,completed:!!completed};
  pomoLastPosition=completed?{total:r.segs.reduce((a,x)=>a+x.d*MIN,0),cycles:r.segs.filter(x=>x.t==="w").length}:null;pomoProgressChange=completed?(pomoProgressChange==="skip"?"skip":"cycle"):"position";
  recordFocusSession(r.id,r.startAt,w);tmFromFocus(r.id,r.startAt,w,r.proj);
  P.log[k]=(P.log[k]||0)+w;P.run=null;lastIdx=null;save();keepAwake(false);
  const pre=pomoSched;if(!completed)chimeCancel("pomo");pomoSched=false;
  if(completed){if(!pre)chime("end");toast(`Bravo ! ${hm(w/MIN)} de travail terminées`)}
  try{if(typeof window.pomoFinished==="function")window.pomoFinished(info)}catch(e){reportErr("pomoFinished: "+(e&&e.message))}
  renderPomo();
}
// v81 : plusieurs onglets ouverts affichent le même Focus (et le même chrono de séance) sans attendre la synchro du serveur
window.addEventListener("storage",e=>{if(!session||e.key!==cacheKey(session.user.id)||!e.newValue)return;
  let c=null;try{c=JSON.parse(e.newValue)}catch(x){return}const d=c&&c.data;if(!d)return;
  if(msClockRead()&&data.ui.view==="muscu"&&!isTyping())renderMuscu();
  if(d.pomo&&pomoAdopt(d.pomo)){if(!P.run){keepAwake(false);chimeCancel("pomo");pomoSched=false}renderPomo();pomoPlan()}});
$("pomoStart").addEventListener("click",startPomo);
$("pomoPause").addEventListener("click",()=>{const r=P.run;if(!r)return;unlockAudio();
  if(r.pausedAt){r.pausedTotal+=Date.now()-r.pausedAt;r.pausedAt=null;keepAwake(true)}else{r.pausedAt=Date.now();keepAwake(false)}
  save();pomoPlan();renderPomo()});
$("pomoSkip").addEventListener("click",()=>{const r=P.run;if(!r)return;unlockAudio();
  pomoProgressChange="skip";const L=locate(r,elapsed(r));r.pausedTotal-=(L.d-L.into);save();chimeCancel("pomo");pomoSched=false;tickPomo();pomoPlan()});
$("pomoStop").addEventListener("click",e=>{const b=e.currentTarget;
  if(b.dataset.armed){finishPomo(false);toast("Session arrêtée")}
  else{b.dataset.armed="1";b.textContent="Confirmer ?";setTimeout(()=>{delete b.dataset.armed;b.textContent="Arrêter"},3000)}});

function tickPomo(){
  const r=P.run;if(!r)return;
  const el=elapsed(r),L=locate(r,el);
  if(L.i>=r.segs.length){finishPomo(true);return}
  if(lastIdx!==null&&L.i!==lastIdx){
    if(pomoProgressChange!=="skip")pomoProgressChange="cycle";
    const s=r.segs[L.i];if(!pomoSched)chime(s.t);toast(s.t==="w"?"Au travail !":`Pause de ${s.d} min`);
    $("stage").classList.remove("flash");void $("stage").offsetWidth;$("stage").classList.add("flash");
  }
  lastIdx=L.i;
  const s=r.segs[L.i],isW=s.t==="w";
  const nW=r.segs.filter(x=>x.t==="w").length,curW=r.segs.slice(0,L.i+1).filter(x=>x.t==="w").length;
  $("stage").style.setProperty("--pc",`var(${isW?"--accent":"--ok"})`);
  $("phase").textContent=r.pausedAt?"En pause":isW?"Travail":"Pause";
  $("clock").textContent=clockTxt(L.d-L.into);
  $("stage").classList.toggle("is-paused",!!r.pausedAt);
  $("segInfo").textContent=r.pausedAt?"En pause":isW?`Session ${curW} sur ${nW}`:`Prochaine : session ${curW+1} sur ${nW}`;
  $("ring").style.strokeDashoffset=(339.29*(L.into/L.d)).toFixed(2);
  planBar(r.segs,$("runBar"),L.i,L.into/L.d);
  const totalMs=r.segs.reduce((a,x)=>a+x.d*MIN,0);
  $("mDone").textContent=hm(workDone(r,el)/MIN);
  $("mLeft").textContent=hm((totalMs-el)/MIN);
  $("mEnd").textContent=hhmm(new Date(Date.now()+(totalMs-el)));
  $("pomoPause").textContent=r.pausedAt?"Reprendre":"Pause";
  if(data.ui.view==="pomo"){$("vhead").dataset.progressChange=pomoProgressChange;renderVhead("pomo")}pomoProgressChange="position";
  document.title=r.pausedAt?"Sid'Compagnon":`${clockTxt(L.d-L.into)} · ${isW?"Travail":"Pause"}`;
}
function renderPomo(){
  const run=!!P.run;
  $("pomoSetup").hidden=run;$("pomoRun").hidden=!run;setBadge("pomo",run?"dot":0);
  if(run)tickPomo();else{renderSetup();document.title="Sid'Compagnon"}
  renderPomoStats();if(data.ui.view==="pomo"){$("vhead").dataset.progressChange=pomoProgressChange;renderVhead("pomo")}pomoProgressChange="position";
}
function renderPomoStats(){
  const today=P.log[dayKey(new Date())]||0;
  let week=0;for(let i=0;i<7;i++){const d=new Date();d.setDate(d.getDate()-i);week+=P.log[dayKey(d)]||0}
  const live=P.run?workDone(P.run,elapsed(P.run)):0;
  // v51 (ticket #3) : résumé dessiné par React (app/src/PomoStats.tsx) ; ancien rendu en secours
  if(window.SCIslands&&window.SCIslands.pomoStats&&!window.__noIslands){try{window.SCIslands.pomoStats($("pomoStats"),{todayMin:(today+live)/MIN,weekMin:(week+live)/MIN,i18n:{L,MOL,MO,DOWL}});return}catch(e){reportErr("island pomo: "+(e&&e.message))}}
  $("pomoStats").innerHTML=`<div class="row"><div class="grow">Travail concentré aujourd'hui</div><b>${hm((today+live)/MIN)}</b></div>
    <div class="row"><div class="grow">Sur les 7 derniers jours</div><b>${hm((week+live)/MIN)}</b></div>`;
}
setInterval(()=>{if(P.run){tickPomo();if(!$("v-pomo").hidden)renderPomoStats()}},500);
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&P.run){unlockAudio();if(!P.run.pausedAt)keepAwake(true);tickPomo();pomoPlan()}});

function renderAll(){renderTodos();renderPlan();renderStats();renderPomo();renderTypes();renderMuscu();renderNotes();renderNutri();renderTime();renderMail();if(data.ui.view==="graph")renderGraph();if(data.ui.view==="home")renderHome();if(data.ui.view==="spaces")renderSpaces();renderSide();convTabs()}

/* ---------- écran de connexion ---------- */
let authMode="login";
const isEmail=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
function setMode(m){
  authMode=m;
  $("mLogin").setAttribute("aria-pressed",m==="login");$("mSignup").setAttribute("aria-pressed",m==="signup");
  $("aNameWrap").hidden=m!=="signup";$("aPw2Wrap").hidden=m!=="signup";
  $("aEmailLbl").textContent=m==="signup"?"E-mail":"E-mail";
  $("aEmail").type=m==="signup"?"email":"text";
  $("aBtn").textContent=m==="signup"?"Créer mon compte":"Se connecter";
  $("aPw").autocomplete=m==="signup"?"new-password":"current-password";
  $("authHint").hidden=m==="signup";$("aLegal").hidden=m!=="signup";
  $("aErr").hidden=true;
}
$("mLogin").addEventListener("click",()=>setMode("login"));
// v28 : œil pour afficher ou masquer un mot de passe pendant la saisie
const EYE_O=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_X=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18M10.6 5.1A9.9 9.9 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>`;
document.querySelectorAll("[data-pweyefor]").forEach(b=>b.innerHTML=EYE_O);
document.addEventListener("click",e=>{const b=e.target.closest("[data-pweyefor]");if(!b)return;e.preventDefault();const i=$(b.dataset.pweyefor);if(!i)return;
  const show=i.type==="password";i.type=show?"text":"password";b.innerHTML=show?EYE_X:EYE_O;b.setAttribute("aria-label",L(show?"Masquer le mot de passe":"Afficher le mot de passe"))});
// v28 : blocage après trop d'essais ratés sur cet appareil : 5 erreurs → 30 s d'attente, puis le double à chaque nouvelle erreur (15 min au plus)
const AUTH_LOCK="sidnote-auth-lock";
const authLock=()=>ls.get(AUTH_LOCK)||{n:0,until:0};
function authFailed(){const a=authLock();a.n++;if(a.n>=5)a.until=Date.now()+Math.min(900,30*2**(a.n-5))*1000;ls.set(AUTH_LOCK,a);return a}
let authTick=null;
function authWait(){const a=authLock(),left=Math.ceil((a.until-Date.now())/1000),btn=$("aBtn");clearTimeout(authTick);
  if(left>0){btn.disabled=true;btn.textContent=`${L("Trop d'essais : réessaie dans")} ${left>=60?Math.ceil(left/60)+" min":left+" s"}`;authTick=setTimeout(authWait,1000);return true}
  if(btn.disabled&&btn.textContent.startsWith(L("Trop d'essais"))){btn.disabled=false;setMode(authMode)}return false}
$("mSignup").addEventListener("click",()=>setMode("signup"));
const slug=n=>n.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,".").replace(/^\.+|\.+$/g,"");
function authError(e){
  const m=String(e&&e.message||"").toLowerCase();
  if(e instanceof TypeError||m.includes("failed to fetch")||m.includes("load failed"))return "Pas de connexion internet. Réessaie quand tu es connecté.";
  if(m.includes("already")||e.code==="user_already_exists"||e.code==="email_exists")return "Un compte existe déjà avec cet e-mail. Connecte-toi.";
  if(m.includes("invalid login")||e.code==="invalid_credentials")return "E-mail ou mot de passe incorrect.";
  if(m.includes("password")&&(m.includes("least")||m.includes("weak")||m.includes("short")))return "Le mot de passe doit faire au moins 8 caractères.";
  if(m.includes("email")&&(m.includes("invalid")||m.includes("valid")))return "Cette adresse e-mail n'est pas valide.";
  if(m.includes("signups not allowed")||m.includes("signup is disabled"))return "La création de comptes est désactivée pour le moment.";
  if(e.status===429)return "Trop d'essais. Attends une minute et réessaie.";
  return "Impossible de continuer : "+(e&&e.message||"erreur inconnue");
}
// après connexion : récupère (ou crée) les données du compte puis recharge l'app
async function finishLogin(j,name,{carry=null,stay=true,pwReset=false}={}){
  const display=(j.user&&j.user.user_metadata&&j.user.user_metadata.name)||name||(j.user.email||"").split("@")[0];
  const uidv=j.user.id;
  const row=await fetchRow(uidv,j.access_token);
  const existing=ls.get(cacheKey(uidv));
  let c;
  const isTest=TEST_EMAILS.includes(String(j.user.email||"").toLowerCase());
  if(isTest)c={data:blank(),rev:new Date().toISOString(),base:row?row.updated_at:"",dirty:true}; // repart de zéro
  else if(carry)c={data:carry,rev:new Date().toISOString(),dirty:true};
  else if(ls.get("sidnote-trial-carry")&&ls.get(cacheKey(TRIAL_ID))){
    // v34 : données de l'essai reprises dans le compte
    const td=JSON.parse(JSON.stringify(ls.get(cacheKey(TRIAL_ID)).data||{}));delete td.ui;
    if(row){const rd=row.data||{};
      // compte existant : ses coffres et sa phrase restent ; ceux de l'essai ne sont pas repris (illisibles avec la phrase du compte)
      if(rd.phx||rd.vault||rd.docVault||rd.noteVault){const sealed=isV2(td.docVault);["vault","docVault","noteVault","phx"].forEach(k=>delete td[k]);
        td.pwds=[];td.notes=(td.notes||[]).filter(n=>!n.secret);if(sealed)td.docs=[]}
      c={data:mergeData(rd,td),rev:new Date().toISOString(),base:row.updated_at,dirty:true}}
    else{c={data:td,rev:new Date().toISOString(),dirty:true};const mk=ls.get("sidnote-mk-"+TRIAL_ID);if(mk)ls.set("sidnote-mk-"+uidv,mk)}
    await idbRekey(TRIAL_ID,uidv);ls.del(cacheKey(TRIAL_ID));ls.del("sidnote-mk-"+TRIAL_ID);ls.del("sidnote-trial-carry")}
  else if(row){c={data:row.data,rev:row.updated_at,base:row.updated_at,dirty:false};
    if(existing&&existing.dirty)c={data:mergeData(existing.data,row.data,{base:baseGet(uidv,existing.base||"")}),rev:new Date().toISOString(),base:row.updated_at,dirty:true}}
  else{
    c={data:existing?existing.data:blank(),rev:new Date().toISOString(),dirty:true};
  }
  if(row&&!isTest)baseSet(uidv,row.updated_at,row.data); // v44.6 : version du serveur connue ici
  if(pwReset&&c.data&&c.data.phx&&c.data.phx.pw){c.data.phx={...c.data.phx,pwStale:Date.now()};c.dirty=true} // v48 : réenveloppé au prochain déverrouillage
  session=null;storeSession(j,display);session.eph=isTest||!stay;ls.set(SESSION_KEY,session);ssSet("sidnote-alive","1");
  if(isTest)idbClearUser(uidv);
  ls.set(cacheKey(uidv),c);
  if(isTest||!stay)ls.del(LAST_KEY);else ls.set(LAST_KEY,j.user.email&&!j.user.email.endsWith("@"+EMAIL_DOMAIN)?j.user.email:(name||""));
  location.reload();
}
$("authForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const err=$("aErr"),btn=$("aBtn"),ident=$("aEmail").value.trim(),pw=$("aPw").value,name=$("aName").value.trim().replace(/\s+/g," ");
  const fail=m=>{err.textContent=m;err.hidden=false;err.classList.remove("shake");void err.offsetWidth;err.classList.add("shake");if(navigator.vibrate)navigator.vibrate(60)};
  err.hidden=true;
  if(!CONFIGURED)return fail("L'app n'est pas encore reliée à son serveur.");
  if(authMode==="login"&&authWait())return;
  if(authMode==="signup"){
    if(!name)return fail("Choisis un pseudo.");
    if(!isEmail(ident))return fail("Écris une adresse e-mail valide.");
  }else if(!ident)return fail("Écris ton e-mail.");
  if(!pw)return fail("Écris ton mot de passe.");
  // v32 : 8 caractères pour un nouveau compte (les anciens mots de passe plus courts marchent toujours pour se connecter)
  if(authMode==="signup"&&pw.length<8)return fail("Le mot de passe doit faire au moins 8 caractères.");
  if(authMode==="signup"&&pw!==$("aPw2").value)return fail("Les deux mots de passe ne sont pas identiques.");
  // v43 : acceptation explicite des conditions (case non pré-cochée) ; la date et la version sont gardées avec le compte
  if(authMode==="signup"&&!$("aAgree").checked)return fail("Coche la case pour accepter les conditions d'utilisation.");
  // ancien compte : pseudo à la place de l'e-mail
  const email=ident.includes("@")?ident.toLowerCase():`${slug(ident)}@${EMAIL_DOMAIN}`;
  if(!ident.includes("@")&&!slug(ident))return fail("Écris ton e-mail.");
  btn.disabled=true;btn.textContent=authMode==="signup"?"Création…":"Connexion…";
  try{
    let j;
    if(authMode==="signup"){
      j=await api("/auth/v1/signup",{method:"POST",body:{email,password:pw,data:{name,terms_at:new Date().toISOString(),terms_v:"2026-10-22"}}});
      if(!j||!j.access_token)throw new Error("La confirmation par e-mail est activée sur le serveur.");
    }else j=await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email,password:pw}});
    ls.del(AUTH_LOCK);
    await finishLogin(j,authMode==="signup"?name:"",{stay:$("aStay").checked});
  }catch(ex){btn.disabled=false;setMode(authMode);
    const bad=authMode==="login"&&!(ex instanceof TypeError)&&ex.status!==429&&ex.status<500;let a=null;if(bad)a=authFailed();
    fail(authError(ex)+(a&&a.n>=3&&a.n<5?` ${L("Encore")} ${5-a.n} ${L(5-a.n>1?"essais avant une pause.":"essai avant une pause.")}`:""));
    $("aPw").value="";if(!authWait())$("aPw").focus()}
});

/* ---------- v28 : mot de passe oublié (lien par e-mail) et changement de mot de passe ---------- */
$("aForgot").addEventListener("click",()=>{$("fpEmail").value=$("aEmail").value.includes("@")?$("aEmail").value.trim():"";$("fpErr").hidden=true;$("fpOk").hidden=true;$("fpBtn").disabled=false;$("fpSheet").hidden=false;setTimeout(()=>$("fpEmail").focus(),60)});
$("fpClose").addEventListener("click",()=>$("fpSheet").hidden=true);
$("fpForm").addEventListener("submit",async e=>{e.preventDefault();const em=$("fpEmail").value.trim().toLowerCase(),er=$("fpErr"),btn=$("fpBtn");er.hidden=true;
  if(!isEmail(em)){er.textContent=L("Écris une adresse e-mail valide.");er.hidden=false;return}
  if(em.endsWith("@"+EMAIL_DOMAIN)){er.textContent=L("Ce compte utilise un pseudo, sans e-mail : demande à SidCorp de remettre ton mot de passe à zéro.");er.hidden=false;return}
  btn.disabled=true;btn.textContent=L("Envoi…");
  try{await api("/auth/v1/recover?redirect_to="+encodeURIComponent(location.origin+location.pathname),{method:"POST",body:{email:em}});
    $("fpOk").textContent=L("C'est envoyé. Si un compte existe avec cette adresse, tu vas recevoir un e-mail : ouvre le lien sur cet appareil (regarde aussi dans les spams).");$("fpOk").hidden=false;btn.textContent=L("Envoyé");}
  catch(ex){btn.disabled=false;btn.textContent=L("Envoyer le lien");er.textContent=ex.status===429?L("Trop de demandes. Attends quelques minutes et réessaie."):authError(ex);er.hidden=false}});
// les codes (mots de passe, notes, documents) peuvent être retrouvés avec le mot de passe du compte : on les rechiffre avec le nouveau
async function recRewrap(oldPw,newPw){let n=0;
  for(const v of [data.vault,data.noteVault,data.docVault,data.phx]){if(!v||!v.rec)continue; // v32 : la phrase secrète aussi
    try{const o=await decJ(await pinKey(oldPw,v.rec.salt,PIN_ITER),v.rec);const salt=b64e(crypto.getRandomValues(new Uint8Array(16)));
      v.rec={salt,...await encJ(await pinKey(newPw,salt,PIN_ITER),o)};n++}catch(e){}}
  // v48 : la clé maître enveloppée par le mot de passe du compte
  if(data.phx&&data.phx.pw){try{const o=await decJ(await pinKey(oldPw,data.phx.pw.salt,PIN_ITER),data.phx.pw),salt=rnd(16);
    const x={...data.phx,pw:{salt,...await encJ(await pinKey(newPw,salt,PIN_ITER),o)}};delete x.pwStale;data.phx=x;n++}catch(e){}}
  if(n)save();return n}
let npCtx=null; // {mode:"change"} ou {mode:"recovery",token}
function openNp(ctx){npCtx=ctx;const ch=ctx.mode==="change";$("npTitle").textContent=L(ch?"Changer mon mot de passe":"Nouveau mot de passe");
  $("npText").textContent=L(ch?"Entre ton mot de passe actuel, puis le nouveau (8 caractères minimum).":"Choisis ton nouveau mot de passe (8 caractères minimum).");
  $("npOldWrap").hidden=!ch;["npOld","npPw","npPw2"].forEach(i=>{$(i).value="";$(i).type="password"});$("npErr").hidden=true;$("npBtn").disabled=false;$("npBtn").textContent=L("Enregistrer");
  $("npSheet").hidden=false;setTimeout(()=>$(ch?"npOld":"npPw").focus(),60)}
$("npClose").addEventListener("click",()=>{$("npSheet").hidden=true;npCtx=null});
$("chPwBtn").addEventListener("click",()=>{if(!session)return;if(String(accEmail()).endsWith("@"+EMAIL_DOMAIN)){toast("Passe d'abord à la connexion par e-mail (plus bas)");return}openNp({mode:"change"})});
$("npForm").addEventListener("submit",async e=>{e.preventDefault();if(!npCtx)return;const er=$("npErr"),btn=$("npBtn"),pw=$("npPw").value,ch=npCtx.mode==="change";
  const fail=m=>{er.textContent=L(m);er.hidden=false};er.hidden=true;
  if(pw.length<8)return fail("Le mot de passe doit faire au moins 8 caractères.");
  if(pw!==$("npPw2").value)return fail("Les deux mots de passe ne sont pas identiques.");
  btn.disabled=true;btn.textContent=L("Enregistrement…");
  try{
    if(ch){const old=$("npOld").value;if(old===pw){btn.disabled=false;btn.textContent=L("Enregistrer");return fail("Le nouveau mot de passe doit être différent de l'actuel.")}
      let j;try{j=await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email:accEmail(),password:old}})}
      catch(ex){btn.disabled=false;btn.textContent=L("Enregistrer");return fail(ex instanceof TypeError?"Pas de connexion internet. Réessaie quand tu es connecté.":"Mot de passe actuel incorrect.")}
      await api("/auth/v1/user",{method:"PUT",token:j.access_token,body:{password:pw}});
      await recRewrap(old,pw);$("npSheet").hidden=true;npCtx=null;toast("Mot de passe changé");return}
    // lien reçu par e-mail : la session de récupération permet de changer le mot de passe, puis on se connecte normalement
    const u=await api("/auth/v1/user",{method:"PUT",token:npCtx.token,body:{password:pw}});
    const em=(u&&u.email)||npCtx.email;$("npSheet").hidden=true;npCtx=null;ls.del(AUTH_LOCK);
    if(session&&session.user&&u&&session.user.id===u.id){if(data.phx&&data.phx.pw){data.phx={...data.phx,pwStale:Date.now()};save()}toast("Mot de passe changé");return}
    if(session)await endSessionQuiet();
    const j=await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email:em,password:pw}});
    try{sessionStorage.setItem("sidnote-msg-ok","1")}catch(x){}
    await finishLogin(j,"",{stay:true,pwReset:true});
  }catch(ex){btn.disabled=false;btn.textContent=L("Enregistrer");fail(ex.status===401||ex.status===403?"Ce lien a expiré. Redemande un e-mail avec « Mot de passe oublié ? ».":authError(ex))}});
async function endSessionQuiet(){try{if(cache&&cache.dirty)await push()}catch(e){}ls.del(SESSION_KEY);session=null}
// retour depuis l'e-mail : l'adresse contient #access_token=…&type=recovery (ou une erreur si le lien a expiré)
function recoveryFromHash(){const h=new URLSearchParams(location.hash.slice(1));if(!h.get("type")&&!h.get("error"))return false;
  history.replaceState(null,"",location.pathname+location.search);
  if(h.get("error")){setTimeout(()=>toast(h.get("error_code")==="otp_expired"?"Ce lien a expiré : redemande-en un avec « Mot de passe oublié ? »":"Lien invalide : redemande-en un",6000),300);return false}
  if(h.get("type")!=="recovery"||!h.get("access_token"))return false;
  setTimeout(()=>openNp({mode:"recovery",token:h.get("access_token")}),200);return true}
/* ---------- compte dans Réglages ---------- */
document.addEventListener("click",e=>{if(e.target.closest("[data-trialacc]"))trialToAccount()});
$("logoutBtn").addEventListener("click",async e=>{
  const b=e.currentTarget;
  if(isTrial()){if(!b.dataset.armed){b.dataset.armed="1";b.textContent=L("Les données de l'essai seront effacées. Toucher encore pour confirmer");return}
    ls.del("sidnote-mk-"+TRIAL_ID);ls.del("sidnote-trial-carry");endSession("",false);return}
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent="Toucher encore pour confirmer";setTimeout(()=>{delete b.dataset.armed;b.textContent="Se déconnecter"},3500);return}
  if(cache&&cache.dirty){await push();
    if(cache.dirty&&b.dataset.armed!=="2"){b.dataset.armed="2";b.textContent="Modifs non envoyées : déconnecter quand même ?";return}}
  await dropSub().catch(()=>{});
  try{api("/auth/v1/logout",{method:"POST",token:session.access_token}).catch(()=>{})}catch(x){}
  endSession("",false);
});

/* ---------- changer de pseudo ---------- */
$("nameForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const name=$("newName").value.trim().replace(/\s+/g," "),btn=e.target.querySelector("button");
  if(!name)return;
  if(name===session.name){toast("C'est déjà ton pseudo");return}
  btn.disabled=true;btn.textContent="…";
  try{
    await api("/auth/v1/user",{method:"PUT",token:await token(),body:{data:{name}}});
    session.name=name;ls.set(SESSION_KEY,session);
    renderAccount();$("newName").value="";toast("Pseudo modifié");
  }catch(ex){toast(ex instanceof TypeError?"Pas de connexion internet":"Modification impossible : "+ex.message)}
  btn.disabled=false;btn.textContent="Modifier";
});
const isTestAcc=()=>!!session&&TEST_EMAILS.includes(String(session.email||"").toLowerCase());
const isLegacyAcc=()=>!session.email||session.email.endsWith("@"+EMAIL_DOMAIN);
function renderAccount(){
  $("accName").textContent=session.name;$("hello").textContent=`Salut ${session.name} !`;
  $("accEmail").textContent=isLegacyAcc()?"Compte sans e-mail (ancien système)":session.email;
  $("migrateSec").hidden=!isLegacyAcc();
  $("testBanner").hidden=!isTestAcc();$("delAccRow").hidden=$("delAccNote").hidden=isTrial()||isTestAcc();if(typeof renderConsent==="function")renderConsent();
  const tr=isTrial();$("trialBanner").hidden=!tr;$("nameForm").hidden=tr;$("chPwBtn").closest(".row").hidden=tr;$("rappelsSec").hidden=tr;
  $("logoutBtn").textContent=L(tr?"Quitter l'essai":"Se déconnecter");if(tr)$("accEmail").textContent=L("Sans compte");
}
// ancien compte (pseudo) -> nouveau compte avec e-mail, données transférées
$("migrateForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const email=$("mEmail").value.trim().toLowerCase(),pw=$("mPw").value,btn=$("mBtn");
  if(!isEmail(email)){toast("Écris une adresse e-mail valide");return}
  if(pw.length<8){toast("Le mot de passe doit faire au moins 8 caractères");return}
  btn.disabled=true;btn.textContent="Transfert…";
  try{
    await push();
    const j=await api("/auth/v1/signup",{method:"POST",body:{email,password:pw,data:{name:session.name}}});
    if(!j||!j.access_token)throw new Error("La confirmation par e-mail est activée sur le serveur.");
    const carry=JSON.parse(JSON.stringify(data));
    const old=session.user.id;
    await dropSub().catch(()=>{});
    ls.del(cacheKey(old));
    await finishLogin(j,session.name,{carry,stay:!session.eph});
  }catch(ex){toast(authError(ex));btn.disabled=false;btn.textContent="Passer à l'e-mail"}
});

/* ---------- rappels (notifications) ---------- */
const VAPID_PUBLIC="BIWx3Uk7vX6yeb6rht0Rpz4eW25rwCzuQWIfNWxdxUePx7XkmISBvtbY47jthl51PVJaY9QkrG5LRl8Whx1TjK4";
const pushOK=()=>"serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent);
const standalone=()=>window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
function b64u(s){const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from(b,c=>c.charCodeAt(0))}
async function currentSub(){if(!pushOK())return null;const r=await navigator.serviceWorker.ready;return r.pushManager.getSubscription()}
// le bloc « notifications » existe à deux endroits (Réglages et Planning) : même contenu, mêmes réglages
let nfState=/** @type {{kind:string,msg?:string}} */({kind:"off",msg:""}),nfCustom=false;
async function renderNotif(){
  if(!pushOK())nfState={kind:"na",msg:isIOS&&!standalone()?"Pour activer les notifications, ouvre Sid'Compagnon depuis l'icône de ton écran d'accueil.":"Ce navigateur ne gère pas les notifications."};
  else if(Notification.permission==="denied")nfState={kind:"na",msg:"Notifications bloquées. Autorise-les dans les réglages de ton smartphone (Notifications > Sid'Compagnon)."};
  else{const sub=await currentSub().catch(()=>null);nfState=sub&&Notification.permission==="granted"?{kind:"on"}:{kind:"off"}}
  renderLeads();
}
function renderLeads(){
  const cur=notifLeads(),on=nfState.kind==="on",ical=notifIcal(),all=[...new Set([...LEADS.map(x=>x[0]),...cur])].sort((a,b)=>a-b);
  if(shIsl("notifBox")){try{const p={kind:nfState.kind,msg:nfState.msg||"",leads:all.map(m=>({m,lbl:leadLbl(m),on:cur.includes(m)})),custom:nfCustom,cals:!!CALS().length,ical:!!ical,i18n:agI18n()}; // v68 (#3)
    document.querySelectorAll(".notif-box").forEach(b=>{window.SCIslands.notifBox(b,p);const c=b.querySelector('[data-nf="ical"]');if(c&&c.checked!==!!ical)c.checked=!!ical});
    renderRem("f");if(!$("sheet").hidden&&editing&&editing.kind==="task")renderRem("e");return}
    catch(e){reportErr("island notifBox: "+(e&&e.message));document.querySelectorAll(".notif-box").forEach(b=>{try{window.SCIslands.unmount(b)}catch(_){}})}}
  const html=`<div class="card">
      <div class="row"><div class="grow">${L("Sois prévenu avant chaque activité du planning.")}<div class="small muted">${nfState.kind==="na"?L(nfState.msg):on?`<span class="syncdot"></span>${L("Activés sur cet appareil")}`:L("Désactivés sur cet appareil.")}</div></div></div>
      ${nfState.kind==="na"?"":`<div class="row" style="gap:8px"><button type="button" class="btn ${on?"ghost":""}" data-nf="toggle" style="flex:1">${L(on?"Désactiver":"Activer les notifications")}</button>${on?`<button type="button" class="btn ghost" data-nf="test">${L("Tester")}</button>`:""}</div>`}
    </div>
    <div class="label" style="margin:12px 4px 6px">${L("Me prévenir")}</div>
    <div class="chips" style="flex-wrap:wrap;margin:0;padding-inline:0">${all.map(m=>m===1440?`<span class="pill lock" aria-pressed="true" title="${L("Toujours active")}">${leadLbl(m)} · ${L("toujours")}</span>`:`<button type="button" class="pill" data-lead="${m}" aria-pressed="${cur.includes(m)}">${leadLbl(m)}</button>`).join("")}<button type="button" class="pill add" data-nf="custom">${GI("plus")} ${L("Autre délai")}</button></div>
    ${nfCustom?`<form class="notif-lead-custom" data-nf="customf"><input type="text" inputmode="numeric" maxlength="3" name="n" placeholder="15" aria-label="${L("Durée")}" autocomplete="off"><select class="sel" name="u" aria-label="${L("Unité")}"><option value="1">${L("minutes")}</option><option value="60" selected>${L("heures")}</option><option value="1440">${L("jours")}</option></select><span class="small muted">${L("avant")}</span><button class="btn" type="submit" style="padding:8px 14px">OK</button></form>`:""}
    ${CALS().length?`<label class="nf-ical"><input type="checkbox" data-nf="ical" ${ical?"checked":""}> <span>${L("Cours du calendrier relié : mêmes rappels que tes activités")}</span></label>`:""}
    <p class="small muted" style="margin:8px 4px 0">${L("Tu peux en choisir plusieurs. Une activité sans heure compte pour 8 h. Sur smartphone, ouvre Sid'Compagnon depuis l'écran d'accueil (iOS 16.4 ou plus).")}</p>`;
  const ae=document.activeElement,typing=ae&&ae.matches&&ae.matches("input[type=text],select");
  document.querySelectorAll(".notif-box").forEach(b=>{if(!(typing&&b.contains(ae)))b.innerHTML=html});
  renderRem("f");if(!$("sheet").hidden&&editing&&editing.kind==="task")renderRem("e");
  const s=$("planNotifSum");if(s)s.textContent=on?`${L("Rappels")} · ${cur.map(leadLbl).join(", ")}${ical?` · ${L("cours")}`:""}`:L("Rappels : activer les notifications");
}
async function saveSub(sub){
  await api("/rest/v1/push_subscriptions?on_conflict=endpoint",{method:"POST",token:await token(),
    headers:{Prefer:"resolution=merge-duplicates,return=minimal"},body:{endpoint:sub.endpoint,user_id:session.user.id,subscription:sub.toJSON()}});
}
async function dropSub(){
  const sub=await currentSub().catch(()=>null);if(!sub)return;
  try{await api(`/rest/v1/push_subscriptions?endpoint=eq.${encodeURIComponent(sub.endpoint)}`,{method:"DELETE",token:await token()})}catch(e){}
  try{await sub.unsubscribe()}catch(e){}
}
async function notifToggle(btn){
  btn.disabled=true;
  try{
    const sub=await currentSub();
    if(sub&&Notification.permission==="granted"){await dropSub();toast("Notifications désactivées")}
    else{
      const perm=await Notification.requestPermission();
      if(perm!=="granted"){toast("Notifications refusées");renderNotif();return}
      const r=await navigator.serviceWorker.ready;
      const s=sub||await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID_PUBLIC)});
      await saveSub(s);toast("Notifications activées");
    }
  }catch(ex){toast(ex instanceof TypeError?"Pas de connexion internet":"Activation impossible : "+(ex.message||"erreur"))}
  renderNotif();
}
// délais choisis (minutes avant l'activité), synchronisés avec le compte : le serveur les lit
const LEADS=[[10,"10 min"],[30,"30 min"],[60,"1 h"],[120,"2 h"],[1440,"La veille"],[2880,"2 jours"]];
// v39 : la veille est toujours active (le serveur l'envoie de toute façon), en plus des délais choisis
const notifLeads=()=>{const n=data.prefs.notif,a=n&&Array.isArray(n.leads)?n.leads:[];return [...new Set([...a,1440])].sort((x,y)=>x-y)};
// cours de l'horaire iCal : prévenus 24 h avant (activé par défaut) ; le serveur lit data.icalSoon
const notifIcal=()=>!(data.prefs.notif&&data.prefs.notif.ical===false);
function leadLbl(m){const p=LEADS.find(x=>x[0]===m);if(p)return L(p[1]);
  if(m%1440===0)return `${m/1440} ${L(m/1440>1?"jours":"jour")}`;if(m%60===0)return `${m/60} h`;if(m>60)return `${Math.floor(m/60)} h ${two(m%60)}`;return `${m} min`}
const setNotif=o=>{data.prefs.notif={...(data.prefs.notif||{}),...o};save();renderLeads()};
document.addEventListener("click",async e=>{const box=e.target.closest(".notif-box");if(!box)return;
  const l=e.target.closest("[data-lead]");
  if(l){const m=+l.dataset.lead;let cur=notifLeads().slice();cur=cur.includes(m)?cur.filter(x=>x!==m):[...cur,m].sort((a,b)=>a-b);
    if(m===1440)return;setNotif({leads:cur});return}
  const b=e.target.closest("button[data-nf]");if(!b)return;
  if(b.dataset.nf==="toggle")notifToggle(b);
  else if(b.dataset.nf==="custom"){nfCustom=!nfCustom;renderLeads();const i=box.querySelector('[data-nf="customf"] input');if(i)i.focus()}
  else if(b.dataset.nf==="test"){try{await api("/functions/v1/rappels",{method:"POST",token:await token(),body:{test:true,lang:LANG}});toast("Notification de test envoyée")}
    catch(ex){toast("Test impossible : "+(ex.message||"erreur"))}}
});
document.addEventListener("change",e=>{const c=e.target.closest('.notif-box [data-nf="ical"]');if(!c)return;setNotif({ical:c.checked});icalSoonSync();
  toast(c.checked?"Cours : rappels activés":"Cours : plus de rappel")});
document.addEventListener("submit",e=>{const f=e.target.closest('.notif-box [data-nf="customf"]');if(!f)return;e.preventDefault();
  const n=Math.round(numIn(f.elements.n.value)),m=n*(+f.elements.u.value);if(!(m>=5&&m<=20160)){toast("Choisis entre 5 minutes et 14 jours");return}
  document.activeElement&&document.activeElement.blur();nfCustom=false;const cur=notifLeads();setNotif({leads:[...new Set([...cur,m])].sort((a,b)=>a-b)});toast(`${L("Rappel ajouté")} : ${leadLbl(m)}`)});
// --- rappel propre à une activité (formulaire du planning et fiche « Modifier ») : t.leads = délais choisis, t.remind = false = aucun rappel
const remSel={f:null,e:null},remCustom={f:false,e:false};
const remOf=t=>[...new Set([...(t&&t.remind!==false&&Array.isArray(t.leads)&&t.leads.length?t.leads:t&&t.remind===false?[]:notifLeads()),1440])].sort((a,b)=>a-b);
function renderRem(k){const box=$(k==="f"?"fRem":"eRem");if(!box)return;if(!remSel[k])remSel[k]=notifLeads().slice();
  const sel=remSel[k],on=nfState.kind==="on",all=[...new Set([...LEADS.map(x=>x[0]),...sel])].sort((a,b)=>a-b);
  if(shIsl("remBox")){try{window.SCIslands.remBox(box,{kind:nfState.kind,msg:nfState.msg||"",leads:all.map(m=>({m,lbl:leadLbl(m),on:sel.includes(m)})),custom:!!remCustom[k],bell:IC("bell"),i18n:agI18n()});return}
    catch(e){reportErr("island remBox: "+(e&&e.message));try{window.SCIslands.unmount(box)}catch(_){}}}
  box.innerHTML=`<div class="rem-h">${IC("bell")} ${L("Me prévenir")}</div>
    <div class="rem-chips">${all.map(m=>m===1440?`<span class="pill lock" aria-pressed="true">${leadLbl(m)} · ${L("toujours")}</span>`:`<button type="button" class="pill" data-rl="${m}" aria-pressed="${sel.includes(m)}">${leadLbl(m)}</button>`).join("")}<button type="button" class="pill add" data-rcustom="1">${GI("plus")} ${L("Autre")}</button></div>
    ${remCustom[k]?`<div class="notif-lead-custom"><input type="text" inputmode="numeric" maxlength="3" data-rn placeholder="15" aria-label="${L("Durée")}" autocomplete="off"><select class="sel" data-ru aria-label="${L("Unité")}"><option value="1">${L("minutes")}</option><option value="60" selected>${L("heures")}</option><option value="1440">${L("jours")}</option></select><span class="small muted">${L("avant")}</span><button type="button" class="btn" data-rok="1" style="padding:8px 14px">OK</button></div>`:""}
    ${on?`<div class="small muted">${L("Sans heure, l'activité compte pour 8 h.")}</div>`:nfState.kind==="na"?`<div class="small muted">${L(nfState.msg)}</div>`:`<button type="button" class="btn ghost rem-on" data-ron="1">${IC("bell")} ${L("Activer les notifications")}</button>`}`}
const remApply=(t,k)=>{const s=[...new Set([...(remSel[k]||notifLeads()),1440])],d=notifLeads();delete t.leads;delete t.remind;
  if(!s.length)t.remind=false;else if(s.length!==d.length||s.some(x=>!d.includes(x)))t.leads=s.slice().sort((a,b)=>a-b)};
["fRem","eRem"].forEach(id=>{const k=id[0];$(id).addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;e.preventDefault();
  if(b.dataset.rnone)remSel[k]=[];
  else if(b.dataset.rl){const m=+b.dataset.rl,s=remSel[k];remSel[k]=s.includes(m)?s.filter(x=>x!==m):[...s,m].sort((a,c)=>a-c)}
  else if(b.dataset.rcustom)remCustom[k]=!remCustom[k];
  else if(b.dataset.rok){const box=$(id),n=Math.round(numIn(box.querySelector("[data-rn]").value)),m=n*(+box.querySelector("[data-ru]").value);
    if(!(m>=5&&m<=10080)){toast("Choisis entre 5 minutes et 7 jours");return}remSel[k]=[...new Set([...remSel[k],m])].sort((a,c)=>a-c);remCustom[k]=false}
  else if(b.dataset.ron){await notifToggle(b)}
  renderRem(k);if(remCustom[k]){const i=$(id).querySelector("[data-rn]");if(i)i.focus()}})});
// garder l'abonnement à jour côté serveur (il peut changer)
async function refreshSub(){try{const s=await currentSub();if(s&&Notification.permission==="granted")await saveSub(s)}catch(e){}}

/* ---------- modifier une tâche ou une date ---------- */
let editing=null;
function openEdit(ref){
  const [kind,id]=ref.split(":");
  const item=(kind==="todo"?data.todos:data.tasks).find(x=>x.id===id);if(!item)return;
  editing={kind,item};
  $("sheetTitle").textContent=L(kind==="todo"?"Modifier la tâche":"Modifier l'activité");
  $("eTitle").value=item.title;$("eTask").hidden=kind!=="task";$("eTodoWrap").hidden=kind!=="todo";
  if(kind==="todo")$("eTodoCat").innerHTML=`<option value="">${L("Sans catégorie")}</option>`+TC().map(c=>`<option value="${c.id}" ${item.cat===c.id?"selected":""}>${esc(c.name)}</option>`).join("");
  if(kind==="task"){$("eDate").value=item.date;$("eEnd").value=item.end||"";$("eTime").value=item.time||"";$("eTimeEnd").value=item.timeEnd||"";$("eCat").value=item.cat||"";remSel.e=remOf(item);remCustom.e=false;renderRem("e")}
  const d=$("eDelete");d.classList.remove("armed");d.textContent="Supprimer";
  $("sheet").hidden=false;setTimeout(()=>$("eTitle").focus(),50);
}
function closeEdit(){$("sheet").hidden=true;editing=null}
document.addEventListener("click",e=>{const b=e.target.closest("[data-edit]");if(b){e.stopPropagation();openEdit(b.dataset.edit)}},true);
$("sheetClose").addEventListener("click",closeEdit);
$("sheet").addEventListener("click",e=>{if(e.target.id==="sheet")closeEdit()});
$("editForm").addEventListener("submit",e=>{
  e.preventDefault();if(!editing)return;
  const title=$("eTitle").value.trim();if(!title){toast("Le titre ne peut pas être vide");return}
  const it=editing.item;it.title=title;
  if(editing.kind==="todo"){const c=$("eTodoCat").value;if(c&&catOf(c)){if(it.cat!==c)delete it.ord;it.cat=c}else delete it.cat}
  if(editing.kind==="task"){
    if(!$("eDate").value){toast("Choisis une date");return}
    it.date=$("eDate").value;
    if($("eEnd").value&&$("eEnd").value>it.date)it.end=$("eEnd").value;else delete it.end;
    if($("eTime").value)it.time=$("eTime").value;else delete it.time;
    if(it.time&&$("eTimeEnd").value){if($("eTimeEnd").value<=it.time){toast("L'heure de fin doit être après l'heure de début");return}it.timeEnd=$("eTimeEnd").value}else delete it.timeEnd;
    it.cat=ensureType($("eCat").value);remApply(it,"e");
  }
  save();closeEdit();renderTodos();renderPlan();renderTypes();toast("Modifié");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("sheet").hidden)closeEdit()});
$("eDelete").addEventListener("click",e=>{
  const b=e.currentTarget;if(!editing)return;
  const {kind,item}=editing;
  closeEdit();if(kind==="todo")todoDel(item.id);else taskDel(item.id);
});

/* ---------- musculation ---------- */
// v44 : un seul format pour les séances libres, les programmes de Sid'Compagnon, ceux de Claude et ceux importés.
// data.muscu.sessions = [{id, name, upd, grp?:{id, name, src:"app"|"claude"|"import"}, ord?, exercises:[{id, name, sets:[{kg, reps}], reps?, rest?, rir?, note?, pat?}]}]
//   une séance sans grp est une séance libre ; un programme = les séances d'un même grp (ordre : ord).
// data.muscu.plan = {id, v:2, profile, at, upd, src, aiWait?} : le programme suivi (ses séances ont grp.id === plan.id) ; supprimé = {deleted, upd}.
// data.muscu.log = séances faites (day = id de la séance) : sert à la progression, quel que soit le type de séance.
data.muscu=data.muscu||{sessions:[]};
// v44 : chrono et minuteur retirés : leurs réglages enregistrés sur l'appareil aussi
if(data.ui&&["tmCfg","tmDur","restSlide"].some(k=>k in data.ui)){["tmCfg","tmDur","restSlide"].forEach(k=>delete data.ui[k]);saveUI()}
let msOpenId=null,msTimer=null;
const M=()=>data.muscu||(data.muscu={sessions:[]});
const msFind=id=>M().sessions.find(x=>x&&x.id===id);
const newSet=()=>({reps:"",kg:""});
const newEx=(name="",n=3)=>({id:uid(),name,ps:1,sets:Array.from({length:n},newSet)});
const seTouch=se=>{se.upd=Date.now();M().upd=Date.now()};
const GSRC={app:"Créé par Sid'Compagnon",claude:"Créé par Claude",import:"Importé",ia:"Composé avec Sid'Bot",archive:"Archivé : séances et historique conservés"};
// ancien programme (avant la v44 : plan.days, exercices avec un nombre de séries) → séances au format commun, sans rien perdre
function muMigrate(){const m=M(),p=m.plan;if(!Array.isArray(m.sessions))m.sessions=[];let ch=false;
  if(p&&!p.deleted&&Array.isArray(p.days)){const grp={id:p.id,name:L("Mon programme"),src:p.src==="ia"?"claude":"app"};
    p.days.forEach((d,i)=>{if(m.sessions.some(s=>s.id===d.id)||(data.del&&data.del[d.id]))return; // v44.6 : jamais une séance supprimée
      m.sessions.push({id:d.id,name:d.name||`${L("Séance")} ${"ABCDEFG"[i]||i+1}`,grp,ord:i,upd:Date.now(),
        exercises:(d.ex||[]).map(e=>({id:uid(),name:e.name||"",pat:e.pat||"",reps:e.reps||"",rest:+e.rest||120,rir:e.rir||"",note:e.note||"",...(e.int?{int:e.int}:{}),...(e.rpe?{rpe:e.rpe}:{}),...(e.tempo?{tempo:e.tempo}:{}),sets:Array.from({length:Math.max(1,Math.min(20,+e.sets||3))},newSet)}))})});
    delete p.days;p.v=2;p.upd=Date.now();ch=true}
  for(const se of m.sessions)if(se&&!Array.isArray(se.exercises)){se.exercises=[];ch=true}
  // v44.7 : retour à une ligne par série (kg puis répétitions). Un poids / un nombre de répétitions communs tapés en 44.6
  // (ex.kg, ex.reps) sont recopiés dans les séries seulement si toutes étaient vides ; la fourchette visée d'un programme (« 8–12 ») n'est jamais recopiée
  for(const se of m.sessions)for(const ex of (se&&se.exercises)||[]){if(!ex||ex.ps)continue;if(!Array.isArray(ex.sets)||!ex.sets.length)ex.sets=[newSet()];
    const kg=String(ex.kg==null?"":ex.kg).trim(),rp=String(ex.reps||"").trim(),empty=k=>ex.sets.every(x=>!x||String(x[k]==null?"":x[k]).trim()==="");
    if(kg&&empty("kg"))ex.sets.forEach(x=>{x.kg=kg});if(kg&&/^\d+$/.test(rp)&&empty("reps"))ex.sets.forEach(x=>{x.reps=rp}); // v74.3 : sans poids (programme de Claude), les répétitions visées restent visées
    delete ex.kg;ex.ps=1;ch=true}
  if(ch){m.upd=Date.now();save()}}
const PL=()=>{const p=M().plan;return p&&!p.deleted&&(p.v===2||Array.isArray(p.days))?p:null}; // supprimé = {deleted, upd} pour que la suppression gagne à la fusion
const grpSe=id=>M().sessions.filter(s=>s&&s.grp&&s.grp.id===id).sort((a,b)=>(a.ord||0)-(b.ord||0));
const PLD=()=>{const p=PL();return p?grpSe(p.id):[]}; // séances du programme suivi
// texte de partage commun (séance seule, ou programme entier) : c'est aussi le format d'import (et celui que Claude peut donner)
const exLine=(e,i)=>`${i+1}. ${e.name||L("Exercice")} : ${e.sets.length} ${e.sets.length>1?"séries":"série"}${e.reps?` × ${e.reps}`:""}${e.rest?`, repos ${restLbl(e.rest)}`:""}${e.note?` (${e.note})`:""}`;
const seTxt=se=>`Séance « ${se.name||"Séance"} »\n${se.exercises.map(exLine).join("\n")}`;
const shareTxt=(list,prog)=>prog?`Programme « ${prog} » (Sid'Compagnon)\n\n${list.map(seTxt).join("\n\n")}`:`${seTxt(list[0]).replace(/\n/," (Sid'Compagnon)\n")}`;
// lecture tolérante : texte de Sid'Compagnon (ancien et nouveau), ou programme écrit par Claude (titres « ## Séance … », puces, « 4 × 8–10 »)
function parseShared(txt){
  const lines=String(txt||"").split(/\r?\n/).map(l=>l.replace(/\*\*/g,"").trim()).filter(Boolean);if(!lines.length)return null;
  let prog="",cur=/** @type {any} */(null);const out=/** @type {any[]} */([]);
  // titre « Séance « Push » » (format de Sid'Compagnon : le nom est entre guillemets) ou « ## Séance A — Haut du corps » (on garde tout le titre)
  const head=(l,w)=>{const t=l.replace(/^#{1,4}\s*/,"").replace(/\s*\((?:sid'?(?:note|home|compagnon))\)\s*:?\s*$/i,"").replace(/\s*:\s*$/,"");
    if(!new RegExp(`^(?:${w})\\b`,"i").test(t))return null;const q=t.match(/[«"“]\s*(.+?)\s*[»"”]/);return q?q[1]:t};
  for(const l of lines){
    const pg=head(l,"programme|program|schema|schéma");if(pg!==null&&!/^\d/.test(l)){prog=pg||L("Programme importé");continue}
    const sh=head(l,"s[ée]ance|session|workout|training|jour|day|dag");
    if(sh!==null&&!/^(?:\d+\s*[.)-]|[-•*])/.test(l)){cur={id:uid(),name:sh||`${L("Séance")} ${out.length+1}`,exercises:[]};out.push(cur);continue}
    const r=l.match(/^(?:\d+\s*[.)-]|[-•*])\s*(.+?)(?:\s*:\s*|\s+[—–-]\s+)(\d+)\s*(?:s[ée]ries?|sets?|x|×)(.*)$/i);if(!r)continue;
    const rest=r[3]||"",rp=rest.match(/^\s*(?:[x×]|de|of)?\s*(\d+\s*(?:[–-]|à|to)\s*\d+|\d+)/i),rs=rest.match(/repos\s*:?\s*(\d+(?:[.,]\d+)?)\s*(min|s)/i)||rest.match(/rest\s*:?\s*(\d+(?:[.,]\d+)?)\s*(min|s)/i);
    const ex=newEx(r[1].replace(/\s*\(.*\)\s*$/,"").trim(),Math.min(20,Math.max(1,+r[2])));
    if(rp)ex.reps=rp[1].replace(/\s*(?:à|to|-)\s*/,"–").replace(/\s+/g,"");
    if(rs)ex.rest=Math.round(parseFloat(rs[1].replace(",","."))*(/min/i.test(rs[2])?60:1));
    {const kg=rest.match(/(\d+(?:[.,]\d+)?)\s*kg\b/i);if(kg)ex.sets.forEach(x=>{x.kg=kg[1].replace(",",".")})} // poids donné dans le texte (44.6)
    const nt=rest.match(/\(([^)]+)\)\s*$/);if(nt&&!/repos|rest/i.test(nt[1]))ex.note=nt[1].slice(0,160);
    if(!cur){cur={id:uid(),name:L("Séance importée"),exercises:[]};out.push(cur)}cur.exercises.push(ex)}
  const ses=out.filter(s=>s.exercises.length);if(!ses.length)return null;
  return{prog:prog||(ses.length>1?L("Programme importé"):""),ses}}
// une carte par séance, la même pour toutes (libre, programme de Sid'Compagnon, de Claude ou importé)
// v44.7 (demande de Sid) : une seule interface, modifiée directement ; pour chaque exercice, une ligne par série :
// « Série 1 : [kg] – [reps] », « + Ajouter une série », × pour retirer une série. Rien n'est pré-rempli.
// v73 : résumé d'une séance (exercices, séries, chrono en cours ou « faite aujourd'hui »)
function seSub(se,nS){const r=msRunGet(se.id);return `${se.exercises.length} ${L(se.exercises.length>1?"exercices":"exercice")} · ${nS} ${L(nS>1?"séries":"série")}`+
  (r?` · ${msRunMin(r)} min`:msDoneToday(se)?` · ${L("faite aujourd'hui")}`:"")}
const exKg=x=>String(x==null?"":x).replace(".",LANG==="en"?".":",");
// T16 B : état d'affichage dérivé des champs, sans nouvel état enregistré.
const muSetComplete=st=>!!st&&String(st.kg??"").trim()!==""&&Number(String(st.kg).replace(",","."))>=0&&Number(st.reps)>0;
function muSetState(ex,j,se){if(muSetComplete(ex.sets[j]))return "done";const first=(se?.exercises||[ex]).find(e=>e.sets.some(x=>!muSetComplete(x)));return first?.id===ex.id&&j===ex.sets.findIndex(x=>!muSetComplete(x))?"next":"later"}
function muSessionProgress(){const se=msFind(msOpenId)||msFind(msRunGet()?.se)||M().sessions.find(Boolean),sets=se?(se.exercises||[]).flatMap(x=>x.sets||[]):[];return {done:sets.filter(muSetComplete).length,total:sets.length}}
function muRefreshSetUI(se){if(!se)return;const d=$("msList").querySelector(`[data-ms="${se.id}"]`);if(d)for(const ex of se.exercises)for(let j=0;j<ex.sets.length;j++){const row=d.querySelector(`[data-ex="${ex.id}"] [data-si="${j}"]`);if(!row)continue;const state=muSetState(ex,j,se);row.dataset.setState=state;const mark=row.querySelector(".set-mark");if(mark)mark.hidden=state!=="done"}
 if(data.ui.view==="muscu"){const {done,total}=muSessionProgress(),prev=Number($("vhead").querySelector('[role="progressbar"]')?.getAttribute("aria-valuenow")||0);$("vhead").dataset.progressChange=total&&Math.round(done/total*100)>prev?"done":"adjust";renderVhead("muscu")}}
function seCard(se,letter){const run=msRunGet(se.id),nS=se.exercises.reduce((a,e)=>a+e.sets.length,0),ty=seType(se),T=ty&&SE_T[ty];
  // v47 (#14) : lettre de la séance dans son programme + type (poussée, tirage, jambes…) en couleur ; séance libre en pointillés
  const tag=letter||T?`<span class="se-tag">${letter?`<b>${letter}</b>`:""}${T?`<span>${L(T[0])}</span>`:""}</span>`:`<span class="se-tag se-free">${L("Libre")}</span>`;
  const shown=String(se.name||"").replace(/^(?:Séance|Session|Training)\s+[A-F]\s*·\s*/i,"")||L("Séance");
  return `<details class="ms${letter?"":" ms-free"}" data-ms="${se.id}" ${ty?`data-se="${ty}"`:""} ${se.id===msOpenId?"open":""}>
    <summary><span class="chev">${IC("chev")}</span><span class="grow"><span class="ms-name notr" data-user-label="" title="${esc(shown)}">${esc(shown)}</span><span class="ms-meta">${tag}<span class="small muted">${esc(seSub(se,nS))}</span></span></span><button type="button" class="x ms-del" data-msdel="1" aria-label="${L("Supprimer la séance")}">${IC("trash")}</button></summary>
    <div class="ms-body">
      <div class="ms-clock">${run?`<span class="notr" data-mselapsed>${msClockLabel(run)}</span><button type="button" class="mini" data-msclock="stop">${L("Arrêter le chrono")}</button><span class="small muted">${esc(msClockSince(run))}</span>`:
        `<button type="button" class="mini" data-msclock="start">${L(msRunGet()?"Changer de séance chronométrée":"Démarrer le chrono")}</button>`}</div>
      <label class="small muted" style="display:grid;gap:4px">${L("Nom de la séance")}<input data-f="msname" value="${esc(se.name)}" autocomplete="off"></label>
      ${se.exercises.map((ex,i)=>`<div class="ex ex3" data-ex="${ex.id}">
        <div class="ex-head"><span class="num">${i+1}</span><span class="ex-nm"><input data-f="exname" value="${esc(ex.name)}" placeholder="${L("Nom de l'exercice")}" aria-label="${L("Nom de l'exercice")}" autocomplete="off" list="exList"><span class="ex-n notr" aria-hidden="true">${esc(ex.name)}</span></span><button type="button" class="mini ex-help" data-exhelp="1" aria-label="${L("Voir comment effectuer cet exercice")}" title="${L("Voir comment effectuer cet exercice")}"${exHelpReady(ex.name,ex.ref)?"":" hidden"}>${IC("help")}</button><button type="button" class="linkbtn ex-link small" data-exlink="1"${ex.name&&String(ex.name).trim()&&!exHelpKey(ex.name,ex.ref)?"":" hidden"}>${L("Pas de fiche · associer")}</button><span class="small muted ex-prep"${exHelpKey(ex.name,ex.ref)&&!exHelpReady(ex.name,ex.ref)?"":" hidden"}>${L("Fiche en préparation")}</span><button type="button" class="x" data-msdelex="${ex.id}" aria-label="${L("Supprimer l'exercice")}">${IC("close")}</button></div>
        ${exAdvHtml(ex)}${exPrmHtml(ex)}${(p=>p?`<div class="ex-pro small">${IC("arrowup")} ${esc(p)}</div>`:"")(exProg(ex))}
        <div class="set-rows">${ex.sets.map((st,j)=>`<div class="set-row" data-si="${j}" data-set-state="${muSetState(ex,j,se)}"><span class="set-l"><span class="set-mark" ${muSetComplete(st)?"":"hidden"}>${IC("tick")}</span>${L("Série")} ${j+1}</span>
          <span class="set-field"><input class="set-in" data-f="setkg" value="${esc(exKg(st&&st.kg))}" placeholder="" aria-label="${L("Série")} ${j+1} : kg" autocomplete="off" inputmode="decimal"><span class="set-unit">kg</span></span>
          <span class="set-field"><input class="set-in" data-f="setreps" value="${esc(String((st&&st.reps)||""))}" placeholder="" aria-label="${L("Série")} ${j+1} : ${L("répétitions")}" autocomplete="off" inputmode="numeric"><span class="set-unit">${L("reps")}</span></span>
          <button type="button" class="set-del" data-msdelset="${j}" aria-label="${L("Retirer la série")} ${j+1}" ${ex.sets.length<=1?"disabled":""}>${IC("close")}</button></div>`).join("")}</div>
        <div class="set-acts"><button type="button" class="set-add" data-msaddset="1" ${ex.sets.length>=20?"disabled":""}>${IC("plus")} ${L("Ajouter une série")}</button>${ex.sets.length>1?`<button type="button" class="set-add set-copy" data-mscopy1="1" title="${L("Recopier le poids et les répétitions de la série 1 dans toutes les séries")}">${IC("copy")} ${L("Série 1 sur toutes")}</button>`:""}</div>
      </div>`).join("")}
      <button type="button" class="qbtn" data-msaddex="1">${IC("plus")} ${L("Ajouter un exercice")}</button>
      <div class="ms-actions">
        <button type="button" class="btn ghost" data-msshare="1">${L("Partager")}</button>
        <button type="button" class="btn stop" data-msdel="1">${L("Supprimer")}</button>
      </div>
    </div></details>`}
function renderMuscu(){muMigrate();try{renderCoach()}catch(e){}
  const S=M().sessions.filter(Boolean),pl=PL();
  const groups=[];const seen=new Set();
  if(pl){groups.push({id:pl.id,name:L("Mon programme"),src:pl.src==="ia"?"claude":(pl.src||"app"),ses:PLD(),plan:true});seen.add(pl.id)}
  for(const s of S)if(s.grp&&!seen.has(s.grp.id)){seen.add(s.grp.id);groups.push({id:s.grp.id,name:s.grp.name||L("Programme"),src:s.grp.src||"import",ses:grpSe(s.grp.id)})}
  const free=S.filter(s=>!s.grp||!seen.has(s.grp.id));
  // v55 (#3) : liste dessinée par React (app/src/Muscu.tsx) à partir de ce modèle ; ancien rendu en secours
  if(window.SCIslands&&window.SCIslands.muList&&!window.__noIslands){try{msIsland(groups,free);renderMuGoal();renderMuStats();const dl=$("exList");if(dl&&!dl.childElementCount)dl.innerHTML=EXDB.map(e=>`<option value="${esc(e.n)}"></option>`).join("");return}
    catch(e){reportErr("island muList: "+(e&&e.message))}}
  const gHtml=g=>`<section class="ms-grp" data-msgrp="${g.id}"><div class="ms-grp-h"><div class="grow"><span class="eyebrow notr">${esc(g.name)}</span><span class="small muted">${L(GSRC[g.src]||"Importé")} · ${g.ses.length} ${L(g.ses.length>1?"séances":"séance")}${g.plan?` · ${L("suivi")}`:""}</span></div><button type="button" class="pen" data-msgact="${g.id}" aria-label="${L("Actions du programme")}">${MORE}</button></div>
    ${g.ses.map((se,i)=>seCard(se,"ABCDEFGHIJ"[i]||"")).join("")||`<div class="small muted">${L("Aucune séance dans ce programme.")}</div>`}</section>`;
  $("msList").innerHTML=groups.map(gHtml).join("")+
    `<section class="ms-grp" data-msgrp=""><div class="ms-grp-h"><div class="grow"><span class="eyebrow">${L("Séances libres")}</span><span class="small muted">${free.length} ${L(free.length>1?"séances":"séance")}</span></div>${free.length?`<button type="button" class="pen" data-msgact="" aria-label="${L("Actions des séances libres")}">${MORE}</button>`:""}</div>
    ${free.map(se=>seCard(se)).join("")||`<div class="small muted">${L("Aucune séance libre. Crée-en une ci-dessous.")}</div>`}</section>`;
  renderMuGoal();renderMuStats();
  const dl=$("exList");if(dl&&!dl.childElementCount)dl.innerHTML=EXDB.map(e=>`<option value="${esc(e.n)}"></option>`).join("")}
// modèle de la liste pour React : mêmes textes et mêmes calculs que seCard / exAdvHtml
let msLast=null;
function msIsland(groups,free){msLast=[groups,free];
  const seVM=(se,letter)=>{const run=msRunGet(se.id),nS=se.exercises.reduce((a,e)=>a+e.sets.length,0),ty=seType(se),T=ty&&SE_T[ty];
    return{id:se.id,name:se.name||"",shown:String(se.name||"").replace(/^(?:Séance|Session|Training)\s+[A-F]\s*·\s*/i,"")||L("Séance"),letter:letter||"",ty:ty||"",tag:T?T[0]:"",open:se.id===msOpenId,
      sub:seSub(se,nS),done:msDoneToday(se),clock:run?"stop":"start",elapsed:run?msClockLabel(run):"",since:run?msClockSince(run):"",
      clockLabel:run?"Arrêter le chrono":msRunGet()?"Changer de séance chronométrée":"Démarrer le chrono",
      ex:se.exercises.map(ex=>{const a=exAdv(ex.name);return{id:ex.id,name:ex.name||"",help:exHelpReady(ex.name,ex.ref),link:!!(ex.name&&String(ex.name).trim())&&!exHelpKey(ex.name,ex.ref),prep:!!exHelpKey(ex.name,ex.ref)&&!exHelpReady(ex.name,ex.ref),
        adv:a?{txt:`${L("Conseillé")} (${L(MU_GOALS[muGoal()])}) : `,val:exAdvVal(a),same:exAdvSame(ex,a)}:null,
        prm:{reps:ex.reps||"",rest:+ex.rest?String(+ex.rest):"",int:ex.int||"",rpe:ex.rpe||"",tempo:ex.tempo||"",sum:exPrmSum(ex),open:msPrmOpen.has(ex.id)},pro:exProg(ex),
        sets:ex.sets.map((st,j)=>({kg:exKg(st&&st.kg),reps:String((st&&st.reps)||""),state:muSetState(ex,j,se)}))}})}};
  const G=groups.map(g=>({id:g.id,name:g.name,free:false,more:true,sub:`${L(GSRC[g.src]||"Importé")} · ${g.ses.length} ${L(g.ses.length>1?"séances":"séance")}${g.plan?` · ${L("suivi")}`:""}`,
    empty:"Aucune séance dans ce programme.",ses:g.ses.map((se,i)=>seVM(se,"ABCDEFGHIJ"[i]||""))}));
  G.push({id:"",name:"Séances libres",free:true,more:!!free.length,sub:`${free.length} ${L(free.length>1?"séances":"séance")}`,empty:"Aucune séance libre. Crée-en une ci-dessous.",ses:free.map(se=>seVM(se))});
  window.SCIslands.muList($("msList"),{groups:G,trash:IC("trash"),i18n:agI18n()});
  // un champ déjà touché garde son texte chez React : on remet la valeur enregistrée partout sauf dans le champ en cours de saisie (comme l'ancien rendu)
  $("msList").querySelectorAll("input[data-f]").forEach(i=>{if(i!==document.activeElement&&i.value!==i.defaultValue)i.value=i.defaultValue})}
// pendant la saisie : React redessine la liste sans recréer les champs (le clavier reste ouvert)
const msRedraw=()=>{if(msLast&&window.SCIslands&&window.SCIslands.muList&&!window.__noIslands){try{msIsland(...msLast);return true}catch(e){reportErr("island muList: "+(e&&e.message))}}return false};
function msSaveSoon(se){if(se)seTouch(se);clearTimeout(msTimer);msTimer=setTimeout(save,500)}
$("msForm").addEventListener("submit",e=>{e.preventDefault();const n=$("msName").value.trim();if(!n)return;
  const se={id:uid(),name:n,exercises:[newEx()],upd:Date.now()};M().sessions.push(se);msOpenId=se.id;save();renderMuscu();$("msName").value="";toast("Séance créée")});
$("msList").addEventListener("toggle",e=>{const t=e.target;if(t.matches&&t.matches("[data-prm]")){if(t.open)msPrmOpen.add(t.dataset.prm);else msPrmOpen.delete(t.dataset.prm);return}
  const d=t.closest("[data-ms]");if(d&&d.open){msOpenId=d.dataset.ms;muRefreshSetUI(msFind(msOpenId))}},true);
$("msList").addEventListener("input",e=>{
  const inp=e.target,f=inp.dataset.f;if(!f)return;
  const se=msFind(inp.closest("[data-ms]").dataset.ms);if(!se)return;msOpenId=se.id;
  if(f==="msname"){se.name=inp.value;if(!msRedraw()){const n=inp.closest("[data-ms]").querySelector(".ms-name");if(n)n.textContent=inp.value||L("Séance")}}
  else{const ex=se.exercises.find(x=>x.id===inp.closest("[data-ex]").dataset.ex);if(!ex)return;
    if(f==="exname"){ex.name=inp.value;const sp=inp.parentElement.querySelector(".ex-n");if(sp)sp.textContent=inp.value; // v74.5 : nom complet affiché sur plusieurs lignes
      if(msRedraw()){msSaveSoon(se);return}const hd=inp.closest(".ex-head"),h=hd.querySelector("[data-exhelp]"),lk=hd.querySelector("[data-exlink]"),pr=hd.querySelector(".ex-prep"),ok=exHelpReady(ex.name,ex.ref),kn=!!exHelpKey(ex.name,ex.ref);if(h)h.hidden=!ok;if(lk)lk.hidden=kn||!String(ex.name||"").trim();if(pr)pr.hidden=!(kn&&!ok);
      const av=inp.closest("[data-ex]").querySelector(".ex-adv");if(av)av.outerHTML=exAdvHtml(ex)}
    else if(/^x(reps|rest|int|rpe|tempo)$/.test(f)){const k=f.slice(1); // v73 : réglages propres à l'exercice
      if(k==="rest"){const v=parseInt(inp.value.replace(/[^0-9]/g,""));if(v)ex.rest=Math.min(900,v);else delete ex.rest}else{const v=inp.value.slice(0,16).trim();if(v)ex[k]=v;else delete ex[k]}
      if(!msRedraw()){const d=inp.closest("[data-prm]");if(d)d.querySelector("summary").textContent=exPrmSum(ex);const av=inp.closest("[data-ex]").querySelector(".ex-adv");if(av)av.outerHTML=exAdvHtml(ex)}}
    else if(f==="setkg"||f==="setreps"){const j=+inp.closest("[data-si]").dataset.si,st=ex.sets[j];if(!st)return;
      if(f==="setkg")st.kg=inp.value.replace(",",".").replace(/[^0-9.]/g,"").slice(0,7);else st.reps=inp.value.replace(/[^0-9]/g,"").slice(0,4);
      const was=msRunGet(se.id);if(String(st.kg||"").trim()||String(st.reps||"").trim()||was){msRunTouch(se,ex,j,!!String(st.reps||"").trim());msAutoLog(se);if(!was)msRedraw()}}}
  muRefreshSetUI(se);msSaveSoon(se)});
// v79 : fiche « ? » de chaque exercice. Correspondance stricte (nom exact, alias déclaré, identifiant du catalogue, ou association
// choisie par la personne : ex.ref) — jamais de rapprochement approximatif. Le « ? » n'apparaît que si la fiche est complète :
// exercice du catalogue sans help:false, conseils FR/EN (exercices-aide.js) et deux photos (exercices-photos.js, SOURCES.json).
function exCat(){const X=window.SIDFIT_EXERCICES,m=new Map();if(X&&X.groupes)for(const g of X.groupes)for(const e of g.exercices){
    for(const k of [e.nom,e.id,...(e.aliases||[])])if(k)m.set(fold(String(k).trim()),e)}return m}
let exCatMap=null;
function exHelpKey(name,ref){exCatMap=exCatMap||exCat();for(const k of [ref,name]){if(!k)continue;const e=exCatMap.get(fold(String(k).trim()));if(e)return e}return null}
const exAideNorm=v=>Array.isArray(v)?{mus:v[0]||"",setup:(v[1]||[])[0]||"",steps:(v[1]||[]).slice(1),breath:"",focus:[],errors:v[2]?[v[2]]:[]}:v;
function exAide(name,ref){const e=exHelpKey(name,ref);if(!e)return null;const A=window.SIDFIT_AIDE||{},a=A[e.nom];if(!a||!a.fr||!a.en)return null;
  return {name:e.nom,e,f:exAideNorm(a[LANG]||a.fr)}}
// fiche complète = conseils + deux photos déclarées ; sinon pas de bouton « ? » (jamais une fiche vide)
function exHelpReady(name,ref){const a=exAide(name,ref);return !!(a&&a.e.help!==false&&(window.SIDFIT_IMG||{})[a.name])}
function exHelpOpen(name,ref){const a=exAide(name,ref);if(!a||!exHelpReady(name,ref))return;const f=a.f,im=(window.SIDFIT_IMG||{})[a.name];
  $("exHelpTitle").textContent=L(a.name);
  // exercice statique : deux vues de la posture (libellés fournis avec les photos) au lieu de « départ / arrivée »
  const vl=((window.SIDFIT_PHOTO_LABELS||{})[a.name]||{})[LANG==="en"?"en":"fr"],cap=i=>vl&&vl[i]?vl[i]:L(i?"Arrivée":"Départ");
  // v80 : illustrations générées (jamais présentées comme des photos) : étiquette visible, alt et crédit explicites
  const ill=(window.SIDFIT_ILLUS||{})[a.name];
  const alt=i=>`${ill?L("Illustration")+" — ":""}${L(a.name)} : ${vl&&vl[i]?vl[i]:L(i?"position d'arrivée":"position de départ")}`;
  $("exHelpBody").innerHTML=`<div class="exh-pics">${[0,1].map(i=>`<figure${ill?' class="exh-ill"':""}><img src="exercices/${encodeURIComponent(im)}-${i}.jpg" alt="${esc(alt(i))}" loading="lazy" decoding="async" width="480" height="320">${ill?`<span class="exh-badge" aria-hidden="true">${L("Illustration")}</span>`:""}<figcaption>${esc(cap(i))}</figcaption></figure>`).join("")}</div>
    ${String(a.name)!==String(name||"").trim()?`<p class="small muted">${L("Fiche de")} « <span class="notr">${esc(L(a.name))}</span> »</p>`:""}
    <p class="exh-lbl">${L("Muscles travaillés")}</p><p class="notr">${esc(f.mus)}</p>
    <p class="exh-lbl">${L("Placement")}</p><p class="notr">${esc(f.setup)}</p>
    <p class="exh-lbl">${L("Exécution")}</p><ol class="exh-steps notr">${(f.steps||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
    ${f.breath?`<p class="exh-lbl">${L("Respiration")}</p><p class="notr">${esc(f.breath)}</p>`:""}
    ${(f.focus||[]).length?`<p class="exh-lbl">${L("Points d'attention")}</p><ul class="exh-list notr">${f.focus.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}
    <p class="exh-lbl">${L("Erreurs fréquentes")}</p><ul class="exh-list exh-err notr">${(f.errors||[]).map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <p class="small muted">${L("Ces conseils ne remplacent pas l'avis d'un professionnel ; arrête en cas de douleur.")}</p>
    <p class="small muted exh-src" id="exhSrc"></p>`;
  $("exHelpBody").querySelectorAll(".exh-pics img").forEach(img=>img.addEventListener("error",()=>{const fg=img.closest("figure");if(fg)fg.outerHTML=`<figure class="exh-miss" role="img" aria-label="${esc(img.alt)}"><span>${L("Photo indisponible pour l'instant")}</span></figure>`},{once:true}));
  // crédit propre à la paire (licence avec attribution, ex. CC BY-SA) ; sinon Free Exercise DB (Unlicense, domaine public)
  {const cr=(window.SIDFIT_PHOTO_CREDITS||{})[a.name],el=$("exhSrc"),lk=(u,t)=>/^https:\/\//.test(u||"")?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`:esc(t);
    if(el&&ill){el.textContent=`${L("Illustrations générées")} (${ill.tool||""}${ill.model?" · "+ill.model:""}) ${L("et vérifiées une à une ; ce ne sont pas des photos.")}`}
    else if(el)el.innerHTML=cr?`${L("Photos")} : ${lk(cr.url,cr.title||"")} · ${esc(cr.author||"")} · ${lk(cr.licenceUrl,cr.licence||"")}${cr.changes?` · ${L("Modifications")} : ${esc(cr.changes[LANG]||cr.changes.fr||"")}`:""}`:esc(L("Photos : Free Exercise DB (domaine public)"))}
  $("exHelpSheet").hidden=false}
// exercice non reconnu : association explicite à un exercice du catalogue (choisie par la personne, gardée sur l'exercice), sans renommer
function exLinkOpen(se,ex){const X=window.SIDFIT_EXERCICES;if(!X)return;const w=fold(ex.name||"").split(/[^a-z0-9]+/).filter(x=>x.length>=4);
  const all=X.groupes.flatMap(g=>g.exercices.filter(e=>e.help!==false&&exHelpReady(e.nom)).map(e=>({e,g:g.nom})));
  const hit=all.filter(x=>w.some(t=>fold(x.e.nom).includes(t)));const list=(hit.length?hit:all).slice(0,hit.length?8:60);
  openActions(L(hit.length?"Associer à un exercice proche":"Associer à un exercice du catalogue"),[...list.map(x=>({l:`${L(x.e.nom)} · ${L(x.g)}`,fn:()=>{ex.ref=x.e.nom;seTouch(se);save();renderMuscu();toast("Fiche associée : tes séries ne changent pas")}})),
    ...(ex.ref?[{l:"Retirer l'association",fn:()=>{delete ex.ref;seTouch(se);save();renderMuscu()}}]:[])])}
$("exHelpClose").addEventListener("click",()=>$("exHelpSheet").hidden=true);
$("exHelpSheet").addEventListener("click",e=>{if(e.target.id==="exHelpSheet")$("exHelpSheet").hidden=true});
async function copyText(txt,what){
  const ok=what==="prog"?"Programme copié : colle-le dans un message":"Séance copiée : colle-la dans un message";
  try{await navigator.clipboard.writeText(txt);toast(ok);return}catch(e){}
  try{if(navigator.share){await navigator.share({text:txt});return}}catch(e){if(e.name==="AbortError")return}
  const t=document.createElement("textarea");t.value=txt;document.body.appendChild(t);t.select();
  try{document.execCommand("copy");toast(ok)}catch(e){toast("Copie impossible")}t.remove()}
$("msList").addEventListener("click",e=>{
  const ga=e.target.closest("[data-msgact]");if(ga){grpActions(ga.dataset.msgact);return}
  const b=e.target.closest("button");if(!b)return;if(b.closest("summary"))e.preventDefault(); // bouton dans l'en-tête : n'ouvre/ferme pas la séance
  const box=b.closest("[data-ms]");if(!box)return;const se=msFind(box.dataset.ms);if(!se)return;if(!b.closest("summary"))msOpenId=se.id;
  const exOf=()=>se.exercises.find(x=>x.id===b.closest("[data-ex]").dataset.ex);
  if(b.dataset.msclock==="start"){msClockStart(se);renderMuscu()}
  else if(b.dataset.msclock==="stop")msClockStop(se);
  else if(b.dataset.msaddex){se.exercises.push(newEx());seTouch(se);save();renderMuscu();const ins=$("msList").querySelectorAll(`[data-ms="${se.id}"] [data-f=exname]`);ins[ins.length-1]?.focus()}
  else if(b.dataset.msdelex){armDelete(b,()=>{se.exercises=se.exercises.filter(x=>x.id!==b.dataset.msdelex);seTouch(se);save();renderMuscu();if(msTT(se.id))msAutoLog(se)})}
  else if(b.dataset.exhelp){const ex=exOf();if(ex)exHelpOpen(ex.name,ex.ref)} // n'ouvre qu'une fenêtre : séance, séries et minuteur intacts
  else if(b.dataset.exlink){const ex=exOf();if(ex)exLinkOpen(se,ex)}
  else if(b.dataset.msadv){const ex=exOf();if(ex)exAdvApply(se,ex)}
  else if(b.dataset.mscopy1){const ex=exOf();if(!ex||ex.sets.length<2)return;const f=ex.sets[0]||{};
    // v45 : la série 1 (poids et répétitions) est recopiée dans toutes les autres séries de l'exercice
    if(!String(f.kg||"").trim()&&!String(f.reps||"").trim()){toast("Remplis d'abord la série 1");return}
    const before=ex.sets.map(x=>({...x}));ex.sets.forEach((x,j)=>{if(j)ex.sets[j]={...x,kg:f.kg||"",reps:f.reps||""}});
    // v74.4 (relecture de Codex) : repères gardés pour « Annuler » (séries touchées ce jour-là, heures du chrono), avec la date de la copie
    const mine=o=>Object.fromEntries(Object.entries(o||{}).filter(([k])=>k.startsWith(ex.id+":")));
    const d0=iso(today()),t0={...((msTT(se.id)||{}).t||{})},tb=mine(t0),mb=mine((msRunGet(se.id)||{}).marks),sid=se.id,eid=ex.id;
    ex.sets.forEach((x,j)=>msRunTouch(se,ex,j,!!String(x.reps||"").trim()));msAutoLog(se);seTouch(se);save();renderMuscu();
    const kr=a=>JSON.stringify((a||[]).map(x=>[String(x&&x.kg||""),String(x&&x.reps||"")])),after=kr(ex.sets);
    toastAct("Série 1 recopiée sur toutes les séries","Annuler",()=>{
      // la synchronisation a pu remplacer les objets : séance et exercice relus par leur id ; modifiés depuis la copie → rien n'est écrasé
      const se2=msFind(sid),ex2=se2&&se2.exercises.find(x=>x.id===eid);if(!ex2)return;
      if(kr(ex2.sets)!==after){toast("Les séries ont changé depuis : rien n'a été annulé");return}
      ex2.sets=before;seTouch(se2);save();clearTimeout(msAutoT[sid]);delete msAutoT[sid];
      if(iso(today())!==d0){msDone(se2,true,{d:d0,t:t0});renderMuscu();return} // passé minuit : on corrige la séance du jour de la copie
      const put=(o,b)=>{if(!o)return;for(const k of Object.keys(o))if(k.startsWith(eid+":"))delete o[k];Object.assign(o,b)};
      put(msTT(sid,true).t,tb);msClockRead();const run=msRunGet(sid);if(run){put(run.marks,mb);msClockSave(run)}else saveUI();msDone(se2,true);renderMuscu()})}
  else if(b.dataset.msaddset){const ex=exOf();if(!ex||ex.sets.length>=20)return;ex.sets.push(newSet());seTouch(se);save();renderMuscu();
    const ins=document.querySelectorAll(`#msList [data-ex="${ex.id}"] [data-f="setkg"]`);ins[ins.length-1]?.focus()}
  else if(b.dataset.msdelset!==undefined){const ex=exOf();if(!ex||ex.sets.length<=1)return;const j=+b.dataset.msdelset;ex.sets.splice(j,1);msRunShift(se.id,ex.id,j);seTouch(se);save();renderMuscu();if(msTT(se.id))msAutoLog(se)}
  else if(b.dataset.msshare)copyText(shareTxt([se]),"se");
  else if(b.dataset.msdone)msDone(se);
  // v44.4 : aussi depuis l'en-tête de la séance (poubelle, 2 appuis)
  else if(b.dataset.msdel&&c2ok(b))undoable("Séance supprimée",[se.id],()=>{tomb(se.id);M().sessions=M().sessions.filter(x=>x!==se)},{after:renderMuscu});
});
// actions d'un programme (ou des séances libres) : partager, suivre, renommer, supprimer
function grpActions(id){
  if(!id){const free=M().sessions.filter(s=>s&&!s.grp);
    openActions(L("Séances libres"),[{l:"Partager toutes les séances libres",fn:()=>copyText(shareTxt(free,L("Séances libres")),"prog")}]);return}
  const ses=grpSe(id),pl=PL(),isPlan=pl&&pl.id===id,name=(ses[0]&&ses[0].grp&&ses[0].grp.name)||L("Mon programme");
  const it=/** @type {any[]} */([{l:"Partager le programme",fn:()=>copyText(shareTxt(ses,isPlan?L("Mon programme"):name),"prog")}]);
  if(!isPlan&&ses.length)it.push({l:"Suivre ce programme",fn:()=>{const old=M().plan;M().plan={id,v:2,profile:(old&&!old.deleted&&old.profile)||{},at:new Date().toISOString(),upd:Date.now(),src:ses[0].grp.src==="claude"?"ia":ses[0].grp.src||"import"};M().upd=Date.now();save();renderMuscu();toast("Programme suivi : la prochaine séance est proposée en haut")}});
  if(!isPlan)it.push({l:"Renommer",fn:()=>{const n=prompt(L("Nom du programme"),name);if(!n||!n.trim())return;ses.forEach(s=>{s.grp={...s.grp,name:n.trim().slice(0,80)};seTouch(s)});save();renderMuscu()}});
  it.push({l:"Supprimer le programme",danger:true,fn:()=>{const ids=ses.map(s=>s.id),oldPlan=M().plan;
    undoable("Programme supprimé",ids,()=>{ids.forEach(tomb);M().sessions=M().sessions.filter(s=>!ids.includes(s.id));if(isPlan)M().plan={deleted:true,upd:Date.now()}},
      {after:renderMuscu,revert:isPlan?()=>{M().plan={...oldPlan,upd:Date.now()}}:undefined})}});
  openActions(isPlan?L("Mon programme"):name,it)}
// importer une séance ou un programme (texte partagé depuis Sid'Compagnon, ou programme écrit par Claude) : même chemin pour tout
function importShared(txt){const r=parseShared(txt);if(!r)return null;
  const grp=r.prog?{id:uid(),name:r.prog.slice(0,80),src:"import"}:null;
  r.ses.forEach((s,i)=>{s.upd=Date.now();if(grp){s.grp=grp;s.ord=i}M().sessions.push(s)});M().upd=Date.now();return r}
$("msImportOpen").addEventListener("click",()=>{$("msImport").hidden=false;$("msImportOpen").hidden=true;$("msPaste").focus()});
$("msImportCancel").addEventListener("click",()=>{$("msImport").hidden=true;$("msImportOpen").hidden=false});
$("msImportBtn").addEventListener("click",()=>{
  const r=importShared($("msPaste").value);
  if(!r){toast("Texte non reconnu. Colle une séance ou un programme partagé depuis Sid'Compagnon.");return}
  msOpenId=r.ses[0].id;save();$("msPaste").value="";$("msImport").hidden=true;$("msImportOpen").hidden=false;renderMuscu();
  toast(r.prog?`${L("Programme importé")} : ${r.ses.length} ${L(r.ses.length>1?"séances":"séance")}`:`${L("Séance importée")} : ${r.ses[0].name}`)});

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
// v77 : tables et générateur déplacés dans 23b (moteur partagé avec Sid'Bot, lot M1 Codex) ; compatibilité pour les anciens appels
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
    ${pl.aiWait?`<div class="coach-wait" role="status"><span class="grow">${L("Une ancienne demande d'ajustement est en attente : tu peux l'annuler.")}</span><button type="button" class="linkbtn" data-coach="resend">${L("Renvoyer")}</button><button type="button" class="x" data-coach="unwait" aria-label="${L("Masquer")}"><span class="gi gi-close" aria-hidden="true"></span></button></div>`:""}
    <div class="coach-adj"><label for="coRemark" class="eyebrow">${L("Ta remarque sur ce programme")}</label><textarea id="coRemark" class="autogrow" rows="2" maxlength="600" placeholder="${L("Ex. remplace la 2e séance jambes par une séance haut du corps")}">${esc(pl.aiWait?"":rmk)}</textarea>
      <div class="coach-adj-b"><button type="button" class="btn" data-coach="adjust">${L("Demander conseil à Sid'Bot")}</button></div>
      ${(p.remarks||[]).length?`<details class="coach-rem"><summary class="small muted">${(p.remarks||[]).length} ${L((p.remarks||[]).length>1?"remarques envoyées":"remarque envoyée")}</summary><ul>${p.remarks.slice().reverse().map(r=>`<li class="small"><span class="notr">${esc(r.text)}</span> <span class="muted">· ${fmtWhen(Date.parse(r.at))}</span></li>`).join("")}</ul></details>`:""}</div></div>`}
let cfDraft={}; // v77 : ancien formulaire « 5 questions » remplacé par le parcours de 23a ; gardé vide pour coachPrompt
const restLbl=r=>r>=60?String(Math.round(r/60*10)/10).replace(".",",")+" min":r+" s";
function coachOpen(o){muqOpen(o)} // v77 : ouvre le parcours « Créer mon programme »
// v76 : demandes envoyées à Sid'Bot (le programme suivi part dans le contexte « Ton programme de musculation ») : il explique et propose, la personne décide
const GOALS={muscle:["prendre du muscle","build muscle"],force:["gagner en force","get stronger"],gras:["perdre du gras","lose fat"],forme:["être en forme","get fit"],endu:["gagner en endurance","build endurance"]};
function coachPrompt(kind,remark){const p=(PL()&&PL().profile)||cfDraft||{},li=LANG==="en"?1:0,g=(GOALS[p.goal]||GOALS.muscle)[li];
  const AV={shoulder:["épaules","shoulders"],back:["bas du dos","lower back"],knee:["genoux","knees"]};
  const av=[...(p.avoid||[]).map(x=>(AV[x]||[x,x])[li]),p.avoidTxt].filter(Boolean).join(", ");
  const extra=[p.notes&&T3(`Mes remarques : ${p.notes}`,`My wishes: ${p.notes}`),av&&T3(`À ménager : ${av}`,`Go easy on: ${av}`)].filter(Boolean).join(". ");
  if(kind==="improve")return T3("Regarde mon programme de musculation et dis-moi ce que tu améliorerais (exercices, volume, progression), avec tes raisons.","Look at my workout program and tell me what you would improve (exercises, volume, progression), with your reasons.");
  if(kind==="adjust")return T3(`Voici ma remarque sur mon programme de musculation : « ${remark} ». Que me conseilles-tu de changer, sans tout recommencer ?`,`Here is my remark on my workout program: "${remark}". What do you suggest I change, without starting over?`);
  return T3(`Je viens de créer mon programme de musculation : objectif ${g}, ${p.days} séances par semaine de ${p.dur} min.${extra?" "+extra+".":""} Explique-le moi simplement et dis-moi comment bien progresser.`,
    `I just created my workout program: goal ${g}, ${p.days} sessions a week of ${p.dur} min.${extra?" "+extra+".":""} Explain it simply and tell me how to progress well.`)}
async function coachAdjust(text){text=String(text||"").trim();if(!text){toast("Écris d'abord ta remarque");return}const pl=PL();if(!pl)return;
  if(!(await nuConsent()))return;
  const pr=pl.profile||(pl.profile={});pr.remarks=[...(pr.remarks||[]),{at:new Date().toISOString(),text:text.slice(0,600)}].slice(-10);pl.upd=Date.now();M().upd=Date.now();save();renderMuscu();
  aiHandoff(coachPrompt("adjust",text.slice(0,600)),"muscu",{send:true})}
/* ---------- v77 : « Créer mon programme » — parcours de questions, récapitulatif, aperçu, activation (lot M3, Claude Code) ---------- */
// Le moteur (muBuild, muAlternatives) est dans 23b (lot M1, Codex) ; la génération par Sid'Bot passe par la fonction « sidbot » (task "programme", lot M2).
// Réponses par compte : data.prefs.muDraft = {v:1, answers, step, at} (synchronisé avec le compte, donc séparé entre personnes).
// Rien n'est activé sans aperçu ni confirmation ; l'ancien programme est archivé (ses séances et leur historique restent dans « Mes séances »).
const MUQ_GOALS=[["muscle","Prendre du muscle"],["force","Gagner en force"],["gras","Perdre du gras"],["forme","Être en forme"],["endu","Gagner en endurance"]];
const MUQ_LEVELS=[["deb","Débutant","moins de 6 mois de pratique"],["inter","Intermédiaire","6 mois à 2 ans"],["conf","Confirmé","plus de 2 ans, technique sûre"]];
const MUQ_PLACES=[["home","À la maison"],["gym","En salle"],["outdoor","Dehors"]];
const MUQ_EQUIP=[["none","Rien (poids du corps)"],["bands","Élastiques"],["dumbbells","Haltères"],["kettlebell","Kettlebell"],["bench","Banc"],["pullup","Barre de traction"],["barbell","Barre et disques"],["machines","Machines guidées"],["cables","Poulies"]];
const MUQ_GYM=["dumbbells","kettlebell","bench","pullup","barbell","machines","cables","bands"];
const MUQ_ZONES=[["shoulder","Épaules"],["back","Bas du dos"],["knee","Genoux"],["wrist","Poignets"],["hip","Hanches"]];
const MUQ_PAIN=[["none","Non"],["some","Une gêne légère"],["yes","Oui, une douleur"]];
const MUQ_OTHER=[["run","Course à pied"],["bike","Vélo"],["swim","Natation"],["team","Sport collectif"],["combat","Sport de combat"],["walk","Beaucoup de marche"]];
const MUQ_DUR=[20,30,45,60,75,90];
const muqLbl=(list,v)=>{const x=list.find(a=>a[0]===v);return x?L(x[1]):""};
// étapes : id, titre, utilité (une phrase), requise ?, condition d'affichage
const MUQ_STEPS=[
  {id:"goal",t:"Quel est ton objectif principal ?",why:"Il règle les répétitions, les repos et la progression.",req:a=>!!a.goal},
  {id:"level",t:"Quelle est ton expérience en musculation ?",why:"Elle décide du nombre d'exercices et de la difficulté des mouvements.",req:a=>!!a.level},
  {id:"freq",t:"Combien de séances par semaine, et combien de temps ?",why:"Le programme tient dans ce temps-là, échauffement compris.",req:a=>!!a.days&&!!a.dur},
  {id:"place",t:"Où vas-tu t'entraîner ?",why:"On ne te propose que des exercices faisables là où tu es.",req:a=>!!a.place},
  {id:"equip",t:"Quel matériel as-tu ?",why:"Coche tout ce qui est disponible ; sans rien, le programme se fait au poids du corps.",req:a=>(a.equip||[]).length>0},
  {id:"prefs",t:"Des exercices à privilégier ou à éviter ?",why:"Facultatif : tes exclusions sont toujours respectées.",opt:true},
  {id:"body",t:"Des zones à ménager ?",why:"Facultatif. Sert seulement à éviter certains mouvements ; ce n'est pas un avis médical.",opt:true},
  {id:"other",t:"Pratiques-tu d'autres sports ?",why:"Facultatif. Avec beaucoup d'autres activités, le volume de musculation reste modéré pour laisser récupérer.",opt:true,req:a=>(a.other||[]).every(o=>Number.isInteger(o.perWeek)&&o.perWeek>=1&&o.perWeek<=14)},
  {id:"notes",t:"Une précision ?",why:"Facultatif. Utilisée seulement par Sid'Bot quand tu crées avec lui.",opt:true},
  {id:"recap",t:"Récapitulatif",why:"Vérifie, corrige une réponse si besoin, puis crée ton programme."}];
const muqSteps=a=>MUQ_STEPS.filter(s=>!s.show||s.show(a));
// réponses de départ : brouillon en cours, sinon profil du programme actuel (ancien format compris), sinon valeurs courantes
function muqFromProfile(p){p=p||{};const eq=p.equip;
  return {v:1,goal:p.goal||data.prefs.muGoal||"",level:p.level||"",days:+p.days||0,dur:+p.dur||0,
    place:p.place||(eq==="gym"?"gym":eq==="db"||eq==="bw"?"home":""),
    equip:Array.isArray(p.equip)?p.equip.slice():eq==="db"?["dumbbells"]:eq==="bw"?["none"]:[],
    prefer:(p.prefer||p.must||[]).slice(0,12),avoidEx:(p.avoidEx||p.never||[]).slice(0,20),avoidZones:(p.avoidZones||p.avoid||[]).slice(0,8),
    pain:p.pain||"",other:(p.other||[]).slice(0,6).map(o=>typeof o==="string"?{sport:o}:o),notes:typeof p.notes==="string"?p.notes.slice(0,600):""}}
let muq=null; // {answers, step, back:"recap"|null, preview:{plan,why,warnings,est,src}, busy, req}
function muqSave(){data.prefs.muDraft={v:1,answers:muq.answers,step:muq.step,at:new Date().toISOString()};save()}
function muqOpen(opt){opt=opt||{};const d=data.prefs.muDraft;
  const a=opt.fresh||!d||!d.answers?muqFromProfile(PL()&&PL().profile):d.answers;
  muq={uid:sbUid(),answers:JSON.parse(JSON.stringify(a)),step:opt.step||(!opt.fresh&&d&&d.step)||"goal",back:null,preview:null,busy:false,req:null,q:""};
  if(opt.step==="recap")muq.step="recap";
  $("coachSheet").hidden=false;muqRender()}
function muqClose(){if(muq&&!muq.preview)muqSave();$("coachSheet").hidden=true}
function muqGo(id){muq.step=id;muqSave();muqRender();const f=$("muqBody");if(f)f.scrollTop=0;setTimeout(()=>{const h=$("muqTitle");if(h)h.focus({preventScroll:true})},30)}
function muqNext(){const st=muqSteps(muq.answers),i=st.findIndex(s=>s.id===muq.step);if(muq.back==="recap"){muq.back=null;muqGo("recap");return}muqGo(st[Math.min(st.length-1,i+1)].id)}
function muqPrev(){const st=muqSteps(muq.answers),i=st.findIndex(s=>s.id===muq.step);if(i>0)muqGo(st[i-1].id)}
// ---- rendu ----
const muqChoice=(k,list,v,cols)=>`<div class="seg muq-seg" role="group" style="grid-template-columns:repeat(${cols||2},minmax(0,1fr))">${list.map(([id,lbl,sub])=>`<button type="button" data-muq="${k}" data-v="${id}" aria-pressed="${String(v)===String(id)}">${esc(L(lbl))}${sub?`<small>${esc(L(sub))}</small>`:""}</button>`).join("")}</div>`;
const muqMulti=(k,list,vals)=>`<div class="chips muq-chips">${list.map(([id,lbl])=>`<button type="button" class="pill" data-muqm="${k}" data-v="${id}" aria-pressed="${(vals||[]).includes(id)}">${esc(L(lbl))}</button>`).join("")}</div>`;
function muqExNames(){return ((window.SIDFIT_EXERCICES&&window.SIDFIT_EXERCICES.groupes)||[]).flatMap(g=>g.exercices.map(x=>x.nom))}
function muqPicker(k,label){const sel=muq.answers[k]||[],q=muq.q&&muq.qk===k?muq.q:"",n=norm(q);
  const hits=n?muqExNames().filter(x=>norm(x).includes(n)&&!sel.includes(x)).slice(0,8):[];
  return `<div class="muq-pick"><label class="eyebrow" for="muqQ-${k}">${L(label)}</label><input type="search" id="muqQ-${k}" class="search" data-muqq="${k}" value="${esc(q)}" placeholder="${L("Rechercher un exercice")}" autocomplete="off" enterkeyhint="search">
    ${hits.length?`<div class="muq-hits">${hits.map(h=>`<button type="button" class="muq-hit" data-muqadd="${k}" data-v="${esc(h)}">${esc(L(h))}</button>`).join("")}</div>`:n?`<div class="small muted">${L("Aucun exercice trouvé")}</div>`:""}
    <div class="chips">${sel.map(x=>`<span class="pill on"><span>${esc(L(x))}</span><button type="button" class="x" data-muqrm="${k}" data-v="${esc(x)}" aria-label="${L("Retirer")} ${esc(L(x))}"><span class="gi gi-close" aria-hidden="true"></span></button></span>`).join("")}</div></div>`}
function muqStepBody(id,a){
  if(id==="goal")return muqChoice("goal",MUQ_GOALS,a.goal,2);
  if(id==="level")return muqChoice("level",MUQ_LEVELS,a.level,1);
  if(id==="freq")return `<span class="eyebrow">${L("Séances par semaine")}</span>${muqChoice("days",[1,2,3,4,5,6].map(n=>[String(n),String(n)]),a.days,6)}
    <span class="eyebrow">${L("Durée d'une séance")}</span>${muqChoice("dur",MUQ_DUR.map(n=>[String(n),n+" min"]),a.dur,3)}`;
  if(id==="place")return muqChoice("place",MUQ_PLACES,a.place,3);
  if(id==="equip")return muqMulti("equip",MUQ_EQUIP,a.equip);
  if(id==="prefs")return muqPicker("prefer","À privilégier")+muqPicker("avoidEx","À éviter");
  if(id==="body")return `${muqMulti("avoidZones",MUQ_ZONES,a.avoidZones)}<span class="eyebrow">${L("As-tu une douleur en ce moment ?")}</span>${muqChoice("pain",MUQ_PAIN,a.pain,3)}
    ${a.pain==="yes"?`<p class="muq-warn" role="note">${IC("alert")||""}<span>${L("En cas de douleur, demande d'abord l'avis d'un médecin ou d'un kinésithérapeute. Le programme évitera les zones cochées, sans adaptation médicale.")}</span></p>`:""}`;
  if(id==="other")return muqMulti("other",MUQ_OTHER,(a.other||[]).map(o=>o.sport||o))+(a.other||[]).map(o=>`<div class="muq-freq"><span class="eyebrow">${esc(muqLbl(MUQ_OTHER,o.sport))} : ${L("combien de fois par semaine ?")}</span>${muqChoice("perWeek:"+o.sport,[1,2,3,4,5,6,7].map(n=>[String(n),String(n)]),o.perWeek,7)}</div>`).join("");
  if(id==="notes")return `<label class="eyebrow" for="muqNotes">${L("Ta précision")}</label><textarea id="muqNotes" rows="4" maxlength="600" placeholder="${L("Ex. je veux des abdos à chaque séance")}">${esc(a.notes||"")}</textarea>`;
  if(id==="recap"){const rows=[["goal","Objectif",muqLbl(MUQ_GOALS,a.goal)],["level","Expérience",muqLbl(MUQ_LEVELS,a.level)],["freq","Rythme",a.days&&a.dur?`${a.days} × ${a.dur} min ${L("par semaine")}`:""],
      ["place","Lieu",muqLbl(MUQ_PLACES,a.place)],["equip","Matériel",(a.equip||[]).map(e=>muqLbl(MUQ_EQUIP,e)).join(", ")],
      ["prefs","Préférences",[...(a.prefer||[]).map(x=>"+ "+x),...(a.avoidEx||[]).map(x=>"− "+x)].join(", ")],["body","Zones à ménager",[...(a.avoidZones||[]).map(z=>muqLbl(MUQ_ZONES,z)),a.pain&&a.pain!=="none"?muqLbl(MUQ_PAIN,a.pain):""].filter(Boolean).join(", ")],
      ["other","Autres sports",(a.other||[]).map(o=>`${muqLbl(MUQ_OTHER,o.sport||o)}${o.perWeek?` (${o.perWeek}×/${L("sem.")})`:""}`).join(", ")],["notes","Précision",a.notes||""]];
    const missing=muqSteps(a).filter(s=>s.req&&!s.req(a));
    return `<dl class="muq-recap">${rows.map(([s,k,v])=>`<div class="muq-rr"><dt>${L(k)}</dt><dd class="notr">${v?esc(v):`<span class="muted">${L("Non renseigné")}</span>`}</dd><button type="button" class="linkbtn" data-muqedit="${s}" aria-label="${L("Modifier")} : ${L(k)}">${L("Modifier")}</button></div>`).join("")}</dl>
      ${missing.length?`<p class="muq-warn" role="alert">${IC("alert")||""}<span>${L("Il manque une réponse")} : ${missing.map(s=>L(s.t)).join(" ; ")}</span></p>`:""}
      <div class="muq-gen">${sbReadyForProgram()?`<button type="button" class="btn" data-muqgen="ia" ${missing.length||muq.busy?"disabled":""}>${L("Créer avec Sid'Bot")}</button>`:""}
        <button type="button" class="btn ${sbReadyForProgram()?"ghost":""}" data-muqgen="app" ${missing.length||muq.busy?"disabled":""}>${L(sbReadyForProgram()?"Créer avec les règles de l'app":"Créer mon programme")}</button></div>
      <p class="small muted">${L("Sid'Bot compose à partir de tes réponses ; les règles de l'app fonctionnent sans connexion. Dans les deux cas, tu vois l'aperçu avant d'activer.")}</p>
      ${(()=>{const X=window.SIDFIT_EXERCICES,n=X?X.groupes.flatMap(g=>g.exercices).filter(e=>!exHelpReady(e.nom)).length:0;return n?`<p class="small muted" role="note">${n} ${L(n>1?"exercices du catalogue n'ont pas encore de fiche « ? » complète (photos et conseils) : s'ils sont choisis, ils apparaissent avec la mention « Fiche en préparation ».":"exercice du catalogue n'a pas encore de fiche « ? » complète (photos et conseils) : s'il est choisi, il apparaît avec la mention « Fiche en préparation ».")}</p>`:""})()}
      ${PL()?`<button type="button" class="linkbtn" data-muqsaveprefs="1">${L("Enregistrer mes réponses sans changer de programme")}</button>`:""}`}
  return ""}
function muqRender(){const box=$("muqBody");if(!box)return;
  if(muq.preview){muqRenderPreview();return}
  const st=muqSteps(muq.answers),i=Math.max(0,st.findIndex(s=>s.id===muq.step)),s=st[i];
  $("coachTitle").textContent=L("Créer mon programme");
  box.innerHTML=`<div class="muq-prog"><span class="small muted">${s.id==="recap"?L("Dernière étape"):`${L("Étape")} ${i+1} ${L("sur")} ${st.length-1}`}</span><span class="muq-bar" aria-hidden="true"><i style="width:${Math.round((i+1)/st.length*100)}%"></i></span></div>
    <h2 class="muq-t" id="muqTitle" tabindex="-1">${L(s.t)}</h2><p class="small muted muq-why">${L(s.why)}</p>
    <div class="muq-body">${muqStepBody(s.id,muq.answers)}</div>
    ${muq.busy?`<div class="muq-busy" role="status"><span class="spin" aria-hidden="true"></span>${L(muq.busy==="ia"?"Sid'Bot compose ton programme…":"Création du programme…")}</div>`:""}
    ${muq.err?`<p class="muq-warn" role="alert">${IC("alert")||""}<span>${esc(L(muq.err))}</span>${muq.errApp?`<button type="button" class="linkbtn" data-muqgen="app">${L("Créer avec les règles de l'app")}</button>`:""}</p>`:""}
    ${s.id!=="recap"?`<div class="muq-nav"><button type="button" class="btn ghost" data-muqprev="1" ${i?"":"disabled"}>${L("Retour")}</button>
      <button type="button" class="btn" data-muqnext="1" ${s.req&&!s.req(muq.answers)?"disabled":""}>${L(muq.back==="recap"?"Revenir au récapitulatif":s.opt&&!muqHas(s.id)?"Passer":"Suivant")}</button></div>`:`<div class="muq-nav"><button type="button" class="btn ghost" data-muqprev="1">${L("Retour")}</button></div>`}`}
function muqHas(id){const a=muq.answers;return id==="prefs"?(a.prefer||[]).length+(a.avoidEx||[]).length>0:id==="body"?(a.avoidZones||[]).length>0||!!a.pain:id==="other"?(a.other||[]).length>0:id==="notes"?!!String(a.notes||"").trim():true}
// ---- génération ----
const sbReadyForProgram=()=>!!(session&&!isTrial()&&navigator.onLine);
async function muqGenerate(mode){if(muq.busy)return;const a=muq.answers,reqId=uid();muq.req=reqId;muq.err="";muq.errApp=false;muq.busy=mode;muqRender();
  try{let r;
    if(mode==="ia"){if(!(await nuConsent())){muq.busy=false;muqRender();return}r=await muqAskSidbot(a,reqId)}
    else{if(typeof muBuild!=="function")throw Object.assign(new Error("Le créateur de programme n'est pas disponible dans cette version."),{fatal:true});r=muBuild(a,LANG==="en"?"en":"fr");r.src="app"}
    if(muq.req!==reqId)return; // une demande plus récente a pris le relais (double toucher, nouvel essai)
    if(!r||!r.plan||!Array.isArray(r.plan.days)||!r.plan.days.length)throw new Error("Le programme reçu est incomplet.");
    muq.preview={plan:r.plan,why:r.why||[],warnings:r.warnings||[],est:r.est||[],src:r.src||mode};muq.busy=false;muqRender()}
  catch(e){if(!muq||muq.req!==reqId||e&&e.stale)return;muq.busy=false;muq.err=e&&e.message?e.message:"Création impossible pour l'instant.";muq.errApp=mode==="ia"&&typeof muBuild==="function";muqRender()}}
// revue Codex : la réponse n'est appliquée que pour le compte qui a fait la demande (déconnexion ou changement de compte pendant l'appel)
async function muqAskSidbot(a,reqId,change,current){const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),60000),uid0=sbUid(),same=()=>sbUid()===uid0;
  try{const jwt=await token();if(!same())throw Object.assign(new Error("Compte changé : demande annulée."),{stale:true});
    const r=await fetch(SUPABASE_URL+"/functions/v1/sidbot",{method:"POST",signal:ctl.signal,headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",Authorization:"Bearer "+jwt},
      body:JSON.stringify({app:"forme",task:"programme",locale:LANG==="en"?"en":"fr",requestId:reqId,answers:a,...(change?{change:String(change).slice(0,600)}:{}),...(current?{currentPlan:current}:{})})});
    let j=null;try{j=await r.json()}catch(e){}
    if(!same())throw Object.assign(new Error("Compte changé : demande annulée."),{stale:true});
    if(j&&j.usage)sbUse=j.usage;
    if(!r.ok||!j||j.error){const code=(j&&j.error)||(r.status===429?"rate":r.status===401?"auth":"unavailable");throw new Error(SB_ERR[code]||(j&&typeof j.message==="string"?j.message.slice(0,200):SB_ERR.unavailable))}
    return {...j,src:"ia"}}
  catch(e){if(e&&e.name==="AbortError")throw new Error(SB_ERR.timeout);if(e instanceof TypeError)throw new Error(SB_ERR.offline);throw e}
  finally{clearTimeout(tm)}}
// ---- aperçu ----
const muqRest=s=>{s=+s||0;return s>=60?(Math.round(s/60*10)/10+"").replace(".",LANG==="en"?".":",")+" min":s+" s"};
const muqRir=r=>{const n=parseInt(r,10);return isFinite(n)?`${L("garde")} ${n} ${L(n>1?"répétitions en réserve":"répétition en réserve")}`:""};
function muqRenderPreview(){const pv=muq.preview,box=$("muqBody"),old=PL();$("coachTitle").textContent=L("Aperçu du programme");
  box.innerHTML=`<p class="small muted">${L(pv.src==="ia"?"Composé par Sid'Bot à partir de tes réponses, vérifié par l'app.":"Créé par les règles de l'app à partir de tes réponses.")} ${L("Rien n'est activé tant que tu n'as pas confirmé.")}</p>
    ${pv.why.length?`<div class="muq-why-box"><b>${L("Pourquoi cette organisation")}</b><ul>${pv.why.map(w=>`<li>${esc(w)}</li>`).join("")}</ul></div>`:""}
    ${pv.warnings.map(w=>`<p class="muq-warn" role="note">${IC("alert")||""}<span>${esc(w)}</span></p>`).join("")}
    <ol class="muq-days">${pv.plan.days.map((d,di)=>`<li class="muq-day"><div class="muq-dh"><b class="notr">${esc(d.name||L("Séance")+" "+(di+1))}</b>${pv.est[di]?`<span class="small muted">≈ ${pv.est[di]} min</span>`:""}</div>
      <ul class="muq-ex">${(d.ex||[]).map((e,ei)=>`<li><div class="grow"><span class="muq-exn">${esc(L(e.name))}${exHelpReady(e.name)?` <button type="button" class="mini ex-help" data-muqhelp="${esc(e.name)}" aria-label="${L("Voir comment effectuer cet exercice")} : ${esc(L(e.name))}">${IC("help")}</button>`:` <span class="small muted ex-prep">${L("Fiche en préparation")}</span>`}</span><span class="small muted">${esc([e.sets?`${e.sets} × ${e.reps||""}`.trim():"",e.rest?`${L("repos")} ${muqRest(e.rest)}`:"",muqRir(e.rir)].filter(Boolean).join(" · "))}</span>${e.note?`<span class="small muted notr">${esc(e.note)}</span>`:""}</div>
        <button type="button" class="linkbtn" data-muqalt="${di}:${ei}">${L("Remplacer")}</button>${muq.alt===di+":"+ei?muqAltList(e):""}</li>`).join("")}</ul></li>`).join("")}</ol>
    <p class="small muted">${L("Charges : commence léger, avec une charge que tu peux soulever 2 à 3 répétitions de plus que prévu ; augmente quand toutes les séries atteignent le haut de la fourchette.")} ${L("Ce programme n'est pas un avis médical.")}</p>
    ${sbReadyForProgram()?`<div class="muq-change"><label class="eyebrow" for="muqChange">${L("Demander une modification à Sid'Bot")}</label><textarea id="muqChange" rows="2" maxlength="600" placeholder="${L("Ex. remplace la séance jambes du vendredi par du haut du corps")}"></textarea><button type="button" class="btn ghost" data-muqchange="1" ${muq.busy?"disabled":""}>${L("Demander")}</button></div>`:""}
    ${muq.busy?`<div class="muq-busy" role="status"><span class="spin" aria-hidden="true"></span>${L("Sid'Bot modifie le programme…")}</div>`:""}
    ${muq.err?`<p class="muq-warn" role="alert">${IC("alert")||""}<span>${esc(L(muq.err))}</span></p>`:""}
    ${muq.confirm?`<div class="muq-confirm" role="alertdialog" aria-labelledby="muqCfT"><b id="muqCfT">${L("Remplacer ton programme actuel ?")}</b><p class="small">${L("Ton programme actuel")} « <span class="notr">${esc((old&&old.name)||L("Mon programme"))}</span> » ${L("sera rangé dans « Mes séances » comme programme précédent : ses séances et ton historique sont conservés. Le nouveau programme devient ton programme suivi.")}</p>
      <div class="two"><button type="button" class="btn ghost" data-muqcancel="1">${L("Annuler")}</button><button type="button" class="btn" data-muqactivate="2">${L("Oui, activer")}</button></div></div>`:""}
    <div class="muq-nav"><button type="button" class="btn ghost" data-muqback="1">${L("Modifier mes réponses")}</button><button type="button" class="btn" data-muqactivate="1" ${muq.busy?"disabled":""}>${L("Enregistrer et activer")}</button></div>`}
function muqAltList(e){const alts=typeof muAlternatives==="function"?muAlternatives(e.name,muq.answers):[];
  return `<div class="muq-alts" role="group" aria-label="${L("Remplacer par")}">${alts.length?alts.slice(0,6).map(n=>`<span class="muq-alt"><button type="button" class="pill" data-muqpick="${esc(n)}">${esc(L(n))}</button>${exHelpReady(n)?`<button type="button" class="mini ex-help" data-muqhelp="${esc(n)}" aria-label="${L("Voir comment effectuer cet exercice")} : ${esc(L(n))}">${IC("help")}</button>`:""}</span>`).join(""):`<span class="small muted">${L("Aucune alternative compatible avec ton matériel et tes exclusions.")}</span>`}</div>`}
// ---- activation : archive l'ancien programme, jamais de remplacement silencieux ----
function muqActivate(){const pv=muq.preview;if(!pv||muq.activating)return;if(muq.uid&&muq.uid!==sbUid()){muq=null;$("coachSheet").hidden=true;return}muq.activating=true;
  try{const a=muq.answers,pl={...pv.plan,id:pv.plan.id||uid(),v:undefined,profile:{...a},at:new Date().toISOString(),upd:Date.now(),src:pv.src==="ia"?"ia":"app"};delete pl.v;
    planApply(pl);data.prefs.muGoal=a.goal;delete data.prefs.muDraft;save();
    $("coachSheet").hidden=true;muq=null;renderMuscu();toast("Programme activé : tes anciennes séances restent dans « Mes séances »")}
  finally{if(muq)muq.activating=false}}
// ---- événements ----
$("muqBody").addEventListener("click",e=>{const t=e.target.closest("button");if(!t||!muq)return;const a=muq.answers,d=t.dataset;
  if(d.muqhelp){exHelpOpen(d.muqhelp);return} // fiche « ? » : n'altère ni l'aperçu ni les réponses
  if(d.muq&&d.muq.startsWith("perWeek:")){const sp=d.muq.slice(8),o=(a.other||[]).find(x=>x.sport===sp);if(o)o.perWeek=+d.v;muqSave();muqRender();return}
  if(d.muq){const k=d.muq,v=d.v;a[k]=k==="days"||k==="dur"?+v:v;if(k==="place"&&v==="gym"&&(!(a.equip||[]).length||(a.equip.length===1&&a.equip[0]==="none")))a.equip=MUQ_GYM.slice(); /* « rien » d'un lieu précédent ne suit pas en salle */if(k==="place"&&v!=="gym")a.equip=(a.equip||[]).filter(e=>e!=="machines"&&e!=="cables");muqSave();muqRender();return}
  if(d.muqm){const k=d.muqm,v=d.v;if(k==="other"){const cur=a.other||[];a.other=cur.some(o=>o.sport===v)?cur.filter(o=>o.sport!==v):[...cur,{sport:v}]}
    else{let cur=a[k]||[];if(k==="equip"&&v==="none")cur=cur.includes("none")?[]:["none"];else{cur=cur.filter(x=>x!=="none"||k!=="equip");cur=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v]}a[k]=cur}
    muqSave();muqRender();return}
  if(d.muqadd){const k=d.muqadd;a[k]=[...(a[k]||[]),d.v].slice(0,20);if(k==="prefer")a.avoidEx=(a.avoidEx||[]).filter(x=>x!==d.v);else a.prefer=(a.prefer||[]).filter(x=>x!==d.v);muq.q="";muqSave();muqRender();const i=$("muqQ-"+k);if(i)i.focus();return}
  if(d.muqrm){a[d.muqrm]=(a[d.muqrm]||[]).filter(x=>x!==d.v);muqSave();muqRender();return}
  if(d.muqnext){if(muq.step==="notes"){const n=$("muqNotes");if(n)a.notes=n.value.trim().slice(0,600)}muqNext();return}
  if(d.muqprev){if(muq.step==="notes"){const n=$("muqNotes");if(n)a.notes=n.value.trim().slice(0,600)}muq.back=null;muqPrev();return}
  if(d.muqedit){muq.back="recap";muqGo(d.muqedit);return}
  if(d.muqgen){muqGenerate(d.muqgen);return}
  if(d.muqsaveprefs){const pl=PL();if(pl){pl.profile={...(pl.profile||{}),...a};pl.upd=Date.now();M().upd=Date.now()}data.prefs.muGoal=a.goal;delete data.prefs.muDraft;save();$("coachSheet").hidden=true;muq=null;renderMuscu();toast("Préférences enregistrées");return}
  if(d.muqback){muq.preview=null;muq.confirm=false;muq.err="";muqGo("recap");return}
  if(d.muqalt){muq.alt=muq.alt===d.muqalt?null:d.muqalt;muqRender();return}
  if(d.muqpick){const [di,ei]=String(muq.alt||"").split(":").map(Number);muq.alt=null;
    try{const r=muReplace(muq.preview.plan,di,ei,d.muqpick,a,LANG==="en"?"en":"fr");muq.preview={...muq.preview,plan:r.plan,why:r.why||muq.preview.why,warnings:r.warnings||[],est:r.est||muq.preview.est};muq.err=""}
    catch(err){muq.err=err&&err.message?err.message:"Remplacement impossible."}muqRender();return}
  if(d.muqchange){const c=$("muqChange"),txt=c?c.value.trim():"";if(!txt){toast("Écris d'abord ta demande");return}if(muq.busy)return;const reqId=uid();muq.req=reqId;muq.busy="ia";muq.err="";muqRender();
    muqAskSidbot(a,reqId,txt,muq.preview&&muq.preview.plan).then(r=>{if(muq.req!==reqId)return;if(!r.plan||!Array.isArray(r.plan.days)||!r.plan.days.length)throw new Error("Le programme reçu est incomplet.");muq.preview={plan:r.plan,why:r.why||[],warnings:r.warnings||[],est:r.est||[],src:"ia"};muq.busy=false;muqRender()})
      .catch(err=>{if(muq.req!==reqId)return;muq.busy=false;muq.err=err.message||"Modification impossible pour l'instant.";muqRender()});return}
  if(d.muqactivate){if(PL()&&d.muqactivate==="1"){muq.confirm=true;muqRender();setTimeout(()=>{const b=document.querySelector('[data-muqactivate="2"]');if(b)b.focus()},30);return}muqActivate();return}
  if(d.muqcancel){muq.confirm=false;muqRender();return}});
$("muqBody").addEventListener("input",e=>{const i=e.target.closest("[data-muqq]");if(!i||!muq)return;muq.q=i.value;muq.qk=i.dataset.muqq;const pos=i.selectionStart;muqRender();const n=$("muqQ-"+muq.qk);if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}});
$("muqBody").addEventListener("change",e=>{if(e.target.id==="muqNotes"&&muq){muq.answers.notes=e.target.value.trim().slice(0,600);muqSave()}});
// ---- carte « Mon programme » sur l'écran principal (remplace le bloc permanent « Mon objectif ») ----
function muCoachCard(box){box.hidden=false;const pl=PL(),ds=PLD(),d=data.prefs.muDraft;
  if(!pl){box.innerHTML=`<div class="card coach-card muq-card"><div class="grow"><b>${L("Ton programme sur mesure")}</b><div class="small muted">${L("Quelques questions rapides, un aperçu, puis tes séances sont prêtes. Tu peux t'arrêter et reprendre plus tard.")}</div></div>
    <div class="muq-card-acts"><button type="button" class="btn" data-coach="new">${L(d&&d.answers?"Reprendre mon programme":"Créer mon programme")}</button>${d&&d.answers?`<button type="button" class="linkbtn" data-coach="restart">${L("Recommencer")}</button>`:""}</div></div>`;return}
  const p=pl.profile||{},nx=coachNext();
  box.innerHTML=`<div class="card coach-card coach-on muq-card"><div class="coach-top"><div class="grow"><span class="eyebrow">${L("Mon programme")}</span><b>${esc(muqLbl(MUQ_GOALS,p.goal)||L("Sur mesure"))}</b>
      <div class="small muted">${[p.level?muqLbl(MUQ_LEVELS,p.level):"",`${ds.length} ${L(ds.length>1?"séances":"séance")}`,p.days&&p.dur?`${p.days} × ${p.dur} min`:""].filter(Boolean).map(esc).join(" · ")}</div></div>
      <button type="button" class="pen" data-coach="more" aria-label="${L("Plus d'actions")}">${MORE}</button></div>
    ${nx?`<div class="muq-next"><span class="small muted">${L("Prochaine séance")}</span><b class="notr">${esc(nx.name||"")}</b><button type="button" class="btn" data-coach="go" data-se="${esc(nx.id)}">${L("Ouvrir la séance")}</button></div>`:""}
    <div class="muq-card-acts"><button type="button" class="linkbtn" data-coach="prefs">${L("Objectif et préférences")}</button><button type="button" class="linkbtn" data-coach="new">${L(d&&d.answers?"Reprendre mon nouveau programme":"Créer un nouveau programme")}</button></div></div>`}
// revue Codex : à la déconnexion ou au changement de compte, le parcours en cours est fermé et ses demandes ignorées
let muqUid=null;setInterval(()=>{const u=sbUid();if(muqUid!==null&&u!==muqUid&&muq){muq.req=null;muq=null;$("coachSheet").hidden=true}muqUid=u},1000);

// Generated by node app/scripts/build-muscu-engine.mjs; edit supabase/functions/_shared/muscu-programme.js.
// v77. Pure rules shared by browser and Edge; no account, DOM, network or storage access.
// app/src/shell/23b-programme-moteur.js is generated from this file, never maintained separately.
/** @param {any} catalogue @param {any} [deps] */
function createMuscuEngine(catalogue, deps={}) {
  const tr=(locale,fr,en)=>locale==='en'?en:fr;
  const obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
  const fail=()=>{throw new Error('bad_request')};
  const fold=s=>String(s||'').replace(/œ/gi,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const id=deps.id||(()=>globalThis.crypto.randomUUID());
  const now=deps.now||(()=>Date.now());
  const equipment=['none','bands','dumbbells','kettlebell','bench','pullup','barbell','machines','cables'];
  const zones={shoulder:'s',back:'b',knee:'k',wrist:'w',hip:'h'};
  const db=(catalogue.groupes||[]).flatMap(g=>(g.exercices||[]).map(e=>({...e,m:g.muscle,pat:g.muscle+':'+e.schema})));
  const byName=new Map(db.map(e=>[e.nom,e]));
  const roles={
    fullA:['quads:squat','chest:hpress','back:hrow','hams:hinge','abs:brace','calves:calf','shoulders:lat'],
    fullB:['hams:curl','back:vpull','chest:ipress','quads:squat','glutes:thrust','shoulders:rear','abs:flex'],
    fullC:['quads:squat','chest:hpress','back:hrow','hams:hinge','shoulders:lat','biceps:curl','abs:brace'],
    upper:['chest:hpress','back:vpull','shoulders:ohp','back:hrow','biceps:curl','triceps:push','shoulders:rear'],
    lower:['quads:squat','hams:curl','glutes:thrust','calves:calf','abs:brace','glutes:abd','adductors:add'],
    push:['chest:hpress','shoulders:ohp','triceps:push','shoulders:lat','chest:fly'],
    pull:['back:vpull','back:hrow','biceps:curl','shoulders:rear','traps:shrug'],
    legs:['quads:squat','hams:hinge','glutes:thrust','calves:calf','abs:brace','glutes:abd']
  };
  const splits={1:['fullA'],2:['fullA','fullB'],3:['fullA','fullB','fullC'],4:['upper','lower','upper','lower'],5:['upper','lower','push','pull','legs'],6:['push','pull','legs','push','pull','legs']};
  const daysOfWeek={1:[0],2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,3,4,5],6:[0,1,2,3,4,5]};
  const labels={fullA:['Corps complet A','Full body A'],fullB:['Corps complet B','Full body B'],fullC:['Corps complet C','Full body C'],upper:['Haut du corps','Upper body'],lower:['Bas du corps','Lower body'],push:['Poussée','Push'],pull:['Tirage','Pull'],legs:['Jambes','Legs']};
  const string=(x,max)=>typeof x==='string'&&x.length<=max;
  const finite=(x,min,max)=>typeof x==='number'&&Number.isFinite(x)&&x>=min&&x<=max;
  /** Accept legacy profiles at the client boundary, but return only the versioned public contract. */
  function muAnswers(raw) {
    if(!obj(raw))return fail();const a={...raw};
    if(a.v===undefined){a.v=1;a.place=a.place||(a.equip==='gym'?'gym':'home');a.avoidZones=a.avoidZones||a.avoid||[];a.avoidEx=a.avoidEx||a.never||[];a.prefer=a.prefer||a.must||[];
      if(typeof a.equip==='string')a.equip=a.equip==='gym'?['dumbbells','bench','barbell','machines','cables','pullup']:a.equip==='db'?['dumbbells']:['none']}
    if(a.v!==1||!['muscle','force','gras','forme','endu'].includes(a.goal)||!['deb','inter','conf'].includes(a.level)||!Number.isInteger(a.days)||!finite(a.days,1,6)||!Number.isInteger(a.dur)||!finite(a.dur,20,120)||!['home','gym','outdoor'].includes(a.place))return fail();
    function arr(value,max,allowed){if(value===undefined)return [];if(!Array.isArray(value)||value.length>max||!value.every(x=>string(x,160)&&(!allowed||allowed.includes(x))))return fail();return [...new Set(value)]}
    const equip=arr(a.equip,9,equipment);if(!equip.length||equip.includes('none')&&equip.length>1)return fail();
    const avoidZones=arr(a.avoidZones,5,Object.keys(zones)),avoidEx=arr(a.avoidEx,40),prefer=arr(a.prefer,20);
    if(a.pain!==undefined&&a.pain!==''&&!['none','some','yes'].includes(a.pain)||a.notes!==undefined&&!string(a.notes,600))return fail();
    if(a.other!==undefined&&(!Array.isArray(a.other)||a.other.length>7))return fail();
    const other=(a.other||[]).map(o=>{if(!obj(o)||!string(o.sport,80)||!o.sport.trim()||!Number.isInteger(o.perWeek)||!finite(o.perWeek,0,14))return fail();return {sport:o.sport.trim(),perWeek:o.perWeek}});
    return {v:1,goal:a.goal,level:a.level,days:a.days,dur:a.dur,place:a.place,equip,avoidZones,avoidEx,prefer,...(a.pain?{pain:a.pain}:{}),other,notes:(a.notes||'').trim()}
  }
  function compatible(e,a){return !!e&&!a.avoidEx.includes(e.nom)&&!a.avoidZones.some(z=>(e.zones||'').includes(zones[z]))&&Array.isArray(e.needs)&&e.needs.some(req=>req.every(k=>a.equip.includes(k)))}
  const easy=e=>e.difficulty==='easy';
  const levelRank=(e,a)=>a.level==='deb'?Number(!easy(e)):Number(easy(e));
  function trainingPool(a){const available=db.filter(e=>compatible(e,a));
    return available.filter(e=>a.level==='deb'||!easy(e)||a.prefer.includes(e.nom)||!available.some(x=>!easy(x)&&x.m===e.m&&x.schema===e.schema))
  }
  function muAllowed(raw){return trainingPool(muAnswers(raw)).map(e=>({name:e.nom,pat:e.pat,help:e.help===true}))}
  function muAlternatives(name,raw){const a=muAnswers(raw),e=byName.get(name);if(!e)return [];
    return trainingPool(a).filter(x=>x.nom!==name&&x.m===e.m).sort((x,y)=>Number(y.schema===e.schema)-Number(x.schema===e.schema)||Number(a.prefer.includes(y.nom))-Number(a.prefer.includes(x.nom))||levelRank(x,a)-levelRank(y,a)||x.nom.localeCompare(y.nom)).map(x=>x.nom)}
  function parameters(e,a,locale){const compound=e.type!=='I',other=a.other.reduce((s,x)=>s+x.perWeek,0),sets=a.level==='deb'||other>=4?2:a.level==='conf'&&a.goal==='muscle'?4:3;
    const strength=a.goal==='force'&&a.level!=='deb',endurance=a.goal==='endu',hold=e.nom==='Planche sur les avant-bras';
    const reps=hold?'20–30 s':strength&&compound?'4–6':endurance?'12–18':compound?'8–12':'10–15';
    const rest=hold?60:strength&&compound?150:endurance?45:compound?90:60,rir=a.level==='deb'?'3':'2';
    const note=hold?tr(locale,'Respire régulièrement et arrête avant de perdre la posture.','Breathe steadily and stop before losing posture.'):
      e.note?tr(locale,e.note,e.note_en||(e.note==='Seulement si sans douleur'?'Only if pain-free':e.note)):'';
    return {name:e.nom,pat:e.pat,help:e.help===true,sets,reps,rest,rir,rpe:a.level==='deb'?'6–7':'7–8',note}
  }
  const progression=locale=>tr(locale,'Commence léger. Quand toutes les séries atteignent le haut de la fourchette avec une technique stable, augmente progressivement la résistance. Pour les exercices chronométrés, augmente progressivement la durée sans perdre la posture.','Start light. When every set reaches the top of the range with steady technique, gradually increase resistance. For timed exercises, gradually increase the hold without losing posture.');

  function repSeconds(x){const nums=String(x.reps).match(/\d+/g)||[];const max=Math.max(1,...nums.map(Number));return /\bs\b/.test(x.reps)?max:max*3}
  function muEstimate(ex){return Math.ceil((300+ex.reduce((s,x)=>s+x.sets*repSeconds(x)+Math.max(0,x.sets-1)*x.rest+30,0))/60)}
  function noExercises(locale){throw Object.assign(new Error(tr(locale,'Aucun programme compatible avec ce matériel et ces exclusions. Modifie tes réponses ou demande conseil.','No program fits this equipment and these exclusions. Review your answers or ask for guidance.')),{code:'no_compatible_exercises'})}
  const helpWarnings=(days,locale)=>{const names=[...new Set(days.flatMap(d=>d.ex).filter(e=>e.help!==true).map(e=>locale==='en'?(byName.get(e.name)?.en||e.name):e.name))];return names.length?[tr(locale,'Fiche en préparation : ','Help in preparation: ')+names.join(', ')]:[]};
  function commonWarnings(a,locale){const w=[];
    if(a.avoidZones.length)w.push(tr(locale,'Les zones sont filtrées selon le catalogue ; ce filtre ne garantit pas une adaptation à une blessure.','Zones are filtered using catalogue tags; this does not guarantee suitability for an injury.'));
    if(a.pain==='some'||a.pain==='yes')w.push(tr(locale,'Une douleur signalée ne peut pas être évaluée ici. Ne fais pas un mouvement douloureux et demande un avis professionnel avant de suivre ce programme.','Pain cannot be assessed here. Do not perform a painful movement and seek professional advice before following this program.'));
    if(a.days===1)w.push(tr(locale,'Une séance est un point de départ ; elle ne couvre pas la recommandation générale de renforcement sur au moins deux jours par semaine.','One session is a starting point; it does not meet the general recommendation of strength activity on at least two days per week.'));
    if(a.equip.every(x=>x==='none'||x==='bench'))w.push(tr(locale,'Sans résistance de tirage, le travail du dos reste limité : les mouvements au sol ne remplacent pas un véritable tirage chargé.','Without pulling resistance, back training is limited: floor movements do not replace a loaded pulling exercise.'));
    if(db.some(e=>e.help!==true))w.push(tr(locale,'Certaines fiches sont en préparation ; les exercices concernés sont signalés dans le programme.','Some exercise help is still in preparation; the affected exercises are marked in the program.'));
    return w
  }
  function muBuild(raw,locale='fr') {
    if(!['fr','en'].includes(locale))return fail();const a=muAnswers(raw),warnings=commonWarnings(a,locale),pool=trainingPool(a),used=new Map(),selected=new Set();
    if(!pool.length)noExercises(locale);
    const activeOther=a.other.reduce((s,x)=>s+x.perWeek,0)>=4;
    const volumeCaps=activeOther?muBuild({...a,other:[]},locale).plan.days.map(d=>d.ex.reduce((s,x)=>s+x.sets,0)):null;
    const split=splits[a.days],days=split.map((kind,di)=>{
      const ex=[],pats=new Set(),scope=new Set(roles[kind].map(r=>r.split(':')[0]));
      function add(e){if(pats.has(e.pat))return false;const x=parameters(e,a,locale);if(muEstimate([...ex,x])>a.dur||volumeCaps&&ex.reduce((s,v)=>s+v.sets,0)+x.sets>volumeCaps[di])return false;ex.push(x);pats.add(e.pat);selected.add(e.nom);used.set(e.nom,(used.get(e.nom)||0)+1);return true}
      const ordered=roles[kind].slice();if(di%2&&kind==='upper')ordered.splice(0,2,'back:vpull','chest:ipress');
      for(const role of ordered){const [m,pat]=role.split(':');const candidates=pool.filter(e=>e.m===m&&!pats.has(e.pat));
        candidates.sort((x,y)=>Number(a.prefer.includes(y.nom))-Number(a.prefer.includes(x.nom))||Number(y.schema===pat)-Number(x.schema===pat)||levelRank(x,a)-levelRank(y,a)||(used.get(x.nom)||0)-(used.get(y.nom)||0)||Number(!!y.p)-Number(!!x.p)||x.nom.localeCompare(y.nom));
        if(candidates.length)add(candidates[0])}
      // Fill spare time only with distinct movement patterns from this session's scope.
      for(const e of pool.filter(e=>scope.has(e.m)).sort((x,y)=>Number(a.prefer.includes(y.nom))-Number(a.prefer.includes(x.nom))||levelRank(x,a)-levelRank(y,a)||(used.get(x.nom)||0)-(used.get(y.nom)||0)||x.nom.localeCompare(y.nom))){if(ex.length>=8)break;add(e)}
      if(!ex.length)noExercises(locale);
      const required=kind.startsWith('full')?['quads','chest','back','hams']:kind==='upper'?['chest','back']:kind==='lower'||kind==='legs'?['quads','hams']:[];
      if(required.some(m=>!ex.some(x=>byName.get(x.name).m===m)))warnings.push(tr(locale,`Séance ${di+1} : certains mouvements ne rentrent pas dans la durée ou les exclusions. Vérifie les groupes couverts.`,`Session ${di+1}: some movements do not fit the time or exclusions. Review the muscle groups covered.`));
      const li=locale==='en'?1:0;return {id:id(),name:tr(locale,'Séance','Session')+' '+(di+1)+' · '+labels[kind][li],ex}
    });
    const missed=a.prefer.filter(n=>!selected.has(n));if(missed.length)warnings.push(tr(locale,'Préférences non retenues (matériel, exclusions ou temps) : ','Preferences not included (equipment, exclusions or time): ')+missed.join(', '));
    const levelLabel={deb:['débutant','beginner'],inter:['intermédiaire','intermediate'],conf:['confirmé','experienced']}[a.level][locale==='en'?1:0];
    const why=[tr(locale,`Programme local par règles : ${a.days} séance(s), niveau ${levelLabel}, plafond de ${a.dur} min par séance.`,`Local rules program: ${a.days} session(s), ${levelLabel} level, maximum ${a.dur} minutes per session.`),
      progression(locale),
      tr(locale,'Le matériel et les exclusions sont des limites strictes ; aucune charge de départ n’est inventée.','Equipment and exclusions are strict limits; no starting weight is invented.'),
      tr(locale,'Répartis les séances sur la semaine avec des jours de récupération ; les jours proposés sont des repères, pas des rendez-vous créés.','Spread sessions across the week with recovery days; suggested days are guides, not scheduled events.')];
    if(a.other.length)why.push(tr(locale,'Tes autres activités sont prises en compte dans le volume ; leurs jours précis ne sont pas connus ici.','Your other activities are considered in the volume; their exact days are not known here.'));
    if(a.other.reduce((s,x)=>s+x.perWeek,0)>=4)why.push(tr(locale,'Volume réduit à deux séries pour tenir compte de tes autres activités.','Volume reduced to two sets to account for your other activities.'));
    const at=now();return {plan:{id:id(),name:tr(locale,'Mon programme sur mesure','My tailored program'),profile:a,days,at:new Date(at).toISOString(),upd:at,src:'app',schedule:daysOfWeek[a.days].slice()},why,warnings:[...new Set([...warnings,...helpWarnings(days,locale)])],est:days.map(d=>muEstimate(d.ex))}
  }
  // Validate model output against the same catalogue, answers, time budget and coverage as the local baseline.
  function muValidate(raw,answers,locale='fr') {
    const a=muAnswers(answers),base=muBuild(a,locale);if(!obj(raw)||!obj(raw.plan)||!string(raw.plan.name,160)||!raw.plan.name.trim()||!Array.isArray(raw.plan.days)||raw.plan.days.length!==a.days)throw new Error('invalid_programme');
    const invalid=()=>{throw new Error('invalid_programme')};
    const freeText=(v,max)=>string(v,max)&&!/(?:\b\d+(?:[.,]\d+)?\s*(?:kg|lbs?)\b)|https?:\/\//i.test(v);
    if(!freeText(raw.plan.name,160))return invalid();
    const allowed=new Set(trainingPool(a).map(e=>e.nom));
    const otherBase=a.other.reduce((s,x)=>s+x.perWeek,0)>=4?muBuild({...a,other:[]},locale):null;
    const days=raw.plan.days.map((d,i)=>{
      if(!obj(d)||!freeText(d.name,160)||!d.name.trim()||!Array.isArray(d.ex)||!d.ex.length||d.ex.length>8)return invalid();
      const pats=new Set(),scope=new Set(roles[splits[a.days][i]].map(r=>r.split(':')[0]));
      const ex=d.ex.map(x=>{
        if(!obj(x)||!string(x.name,160)||!byName.has(x.name))return invalid();const e=byName.get(x.name);
        if(!allowed.has(e.nom)||!scope.has(e.m)||pats.has(e.pat)||x.pat!==e.pat||!Number.isInteger(x.sets)||!finite(x.sets,1,a.level==='deb'?3:4)||!Number.isInteger(x.rest)||!finite(x.rest,45,240))return invalid();pats.add(e.pat);
        if(!string(x.reps,24)||!/^\d{1,2}(?:[–-]\d{1,2})?(?: s)?$/.test(x.reps))return invalid();const reps=x.reps.match(/\d+/g).map(Number);if(reps.some(n=>n<3||n>60)||reps[0]>reps.at(-1))return invalid();
        if(!string(x.rir,8)||!/^\d(?:[–-]\d)?$/.test(x.rir))return invalid();const rir=x.rir.match(/\d/g).map(Number);if(rir.some(n=>n<(a.level==='deb'?2:1)||n>4)||rir[0]>rir.at(-1))return invalid();
        if(['kg','weight','load','charges'].some(k=>x[k]!==undefined)||!freeText(x.note||'',1000)||x.int!==undefined&&!freeText(x.int,100)||x.rpe!==undefined&&(!string(x.rpe,8)||!(/^[6-8](?:[–-][6-8])?$/.test(x.rpe))))return invalid();
        return {name:e.nom,pat:e.pat,help:e.help===true,sets:x.sets,reps:x.reps,rest:x.rest,rir:x.rir,...(x.rpe?{rpe:x.rpe}:{}),note:x.note||parameters(e,a,locale).note}
      });
      if(muEstimate(ex)>a.dur||otherBase&&ex.reduce((s,x)=>s+x.sets,0)>otherBase.plan.days[i].ex.reduce((s,x)=>s+x.sets,0))return invalid();
      for(const muscle of new Set(base.plan.days[i].ex.map(x=>byName.get(x.name).m)))if(!ex.some(x=>byName.get(x.name).m===muscle))return invalid();
      return {id:id(),name:d.name,ex}
    });
    const chosen=new Set(days.flatMap(d=>d.ex.map(x=>x.name)));for(const preferred of a.prefer)if(base.plan.days.some(d=>d.ex.some(x=>x.name===preferred))&&!chosen.has(preferred))return invalid();
    const texts=(x,max)=>{if(!Array.isArray(x)||x.length>max||!x.every(s=>freeText(s,1200)&&s.trim()))return invalid();return x};
    const why=texts(raw.why,8);if(!why.length)return invalid();const warnings=raw.warnings===undefined?[]:texts(raw.warnings,8);
    return {...base,plan:{...base.plan,name:raw.plan.name,days,src:'ia'},why:[...new Set([...why,progression(locale)])],warnings:[...new Set([...base.warnings.filter(w=>!w.startsWith('Fiche en préparation : ')&&!w.startsWith('Help in preparation: ')),...warnings,...helpWarnings(days,locale)])],est:days.map(d=>muEstimate(d.ex))}
  }
  // Preview-only replacement: atomic and immutable; keeps equipment, pattern uniqueness and time constraints.
  function muReplace(plan,di,ei,name,answers,locale='fr'){
    const a=muAnswers(answers),old=plan&&plan.days&&plan.days[di]&&plan.days[di].ex&&plan.days[di].ex[ei];
    if(!old||!muAlternatives(old.name,a).includes(name))throw Object.assign(new Error(tr(locale,'Cette alternative ne respecte pas tes réponses.','This alternative does not match your answers.')),{code:'invalid_replacement'});
    const e=byName.get(name),replacement=parameters(e,a,locale);
    const days=plan.days.map((d,i)=>({...d,ex:d.ex.map((x,j)=>i===di&&j===ei?replacement:{...x})}));
    try{const result=muValidate({plan:{...plan,days},why:[tr(locale,'Alternative choisie selon ton matériel et tes exclusions.','Alternative chosen for your equipment and exclusions.')]},a,locale);
      result.plan.src=plan.src==='ia'?'ia':'app';return result}
    catch{throw Object.assign(new Error(tr(locale,'Cette alternative crée un doublon ou dépasse le temps disponible. Choisis-en une autre.','This alternative duplicates a movement or exceeds the available time. Choose another.')),{code:'invalid_replacement'})}
  }
  return {muAnswers,muBuild,muAlternatives,muEstimate,muValidate,muReplace,muAllowed};
}

const {muAnswers,muBuild,muAlternatives,muEstimate,muValidate,muReplace}=createMuscuEngine(window.SIDFIT_EXERCICES);

/* ---------- v47 : objectif visible, séries conseillées, types de séances, demande à Sid'Bot (#13, #14, #17) ---------- */
// objectif d'entraînement (data.prefs.muGoal, synchronisé ; repris du programme suivi s'il n'est pas réglé)
const MU_GOALS={force:"Force",muscle:"Prise de masse",gras:"Sèche",endu:"Endurance",forme:"Forme"};
// v73 (demande de Sid du 30 oct. 2026) : paramètres de référence par objectif. H = polyarticulaire (squat, développé, rowing, tractions…),
// I = isolation (curl, extensions, élévations…). sets = nombre appliqué, setsTxt = fourchette affichée, rest = repos appliqué (s).
// Ce sont des points de départ : chaque exercice garde ses propres réglages (ex.reps, ex.rest, ex.int, ex.rpe, ex.tempo), modifiables à la main ou par Claude.
const MU_PARAMS={
  force:{H:{sets:5,setsTxt:"4–5",reps:"3–6",rest:240,restTxt:"3–5 min"},I:{sets:3,setsTxt:"2–3",reps:"6–10",rest:120,restTxt:"2 min"},
    int:"80–90 %",rpe:"8–9",tempo:"2-0-X",tempoTxt:"descente contrôlée 2 s, montée explosive",
    prog:"Quand toutes les séries sont réussies au haut de la fourchette : +2,5 kg (haut du corps) ou +5 kg (bas du corps).",stat:"Charge maximale et max estimé (1RM)"},
  muscle:{H:{sets:4,setsTxt:"3–4",reps:"6–10",rest:150,restTxt:"2–3 min"},I:{sets:3,setsTxt:"3–4",reps:"10–15",rest:75,restTxt:"60–90 s"},
    int:"65–80 %",rpe:"7–9",tempo:"3-0-1",tempoTxt:"descente lente 3 s, pause 0, montée 1 s",
    prog:"Double progression : monte les répétitions jusqu'au haut de la fourchette sur toutes les séries, puis augmente la charge et repars du bas.",stat:"Volume total et séries par muscle sur la semaine"},
  gras:{H:{sets:3,setsTxt:"3",reps:"6–10",rest:105,restTxt:"90 s – 2 min"},I:{sets:3,setsTxt:"3",reps:"10–15",rest:60,restTxt:"45–60 s"},
    int:"",intTxt:"charges habituelles",rpe:"7–8",tempo:"2-0-1",tempoTxt:"descente contrôlée 2 s, montée 1 s",
    prog:"Garde tes charges lourdes : c'est le déficit calorique qui fait sécher. L'objectif est de maintenir les charges.",stat:"Maintien de la force et durée de la séance"},
  endu:{H:{sets:3,setsTxt:"2–3",reps:"15–25",rest:45,restTxt:"30–60 s"},I:{sets:3,setsTxt:"2–3",reps:"15–25",rest:45,restTxt:"30–60 s"},
    int:"40–60 %",rpe:"6–7",tempo:"1-0-1",tempoTxt:"régulier, 1 s descente, 1 s montée",
    prog:"D'abord plus de répétitions, puis moins de repos, et seulement ensuite plus de charge.",stat:"Répétitions totales et temps de repos moyen"}};
MU_PARAMS.forme=MU_PARAMS.muscle;
const muGoal=()=>{const g=data.prefs.muGoal||(PL()&&PL().profile&&PL().profile.goal);return MU_PARAMS[g]?g:"muscle"};
const HEAVY_RE=/squat|souleve|developpe|rowing|traction|presse|dips|hip thrust|fente|military|bench|deadlift|\brow\b|press|pull-?up|lunge/;
const LOWER_RE=/squat|souleve|deadlift|fente|lunge|presse a cuisses|leg press|hip thrust|mollet|calf|ischio|leg curl|leg extension|adducteur|abducteur|fessier|glute/;
const exKind=name=>{const n=String(name||"").trim();if(!n)return null;const e=EXN(n)||EXDB.find(x=>fold(x.n)===fold(n));
  return e?(e.t==="I"?"I":"H"):(HEAVY_RE.test(fold(n))?"H":"I")};
// muscle principal d'un exercice : d'après la liste d'exercices, sinon d'après son nom (pour les statistiques par muscle)
const MUS_RE=/** @type {[RegExp,string][]} */([[/curl|biceps/,"biceps"],[/triceps|extension (?:verticale|horizontale|nuque)|barre au front|kick ?back|dips? (?:entre|sur banc)/,"triceps"],
  [/couche|pec|bench|ecarte|fly|pompe|push-?up|dips/,"chest"],[/militaire|military|overhead|elevation|epaule|shoulder|oiseau|face pull|arnold/,"shoulders"],
  [/shrug|trap/,"traps"],[/rowing|row|traction|pull-?up|chin-?up|tirage|pull-?down|lat/,"back"],[/mollet|calf/,"calves"],
  [/hip thrust|fessier|glute|kickback/,"glutes"],[/souleve|deadlift|ischio|leg curl|good morning/,"hams"],[/adducteur|adductor/,"adductors"],
  [/squat|fente|lunge|presse|leg press|leg extension|step-?up/,"quads"],[/abdo|crunch|gainage|plank|planche|releve de jambes/,"abs"]]);
function exMus(name){const n=String(name||"").trim();if(!n)return "";const e=EXN(n)||EXDB.find(x=>fold(x.n)===fold(n));if(e&&e.m)return e.m;
  const f=fold(n),r=MUS_RE.find(([re])=>re.test(f));return r?r[1]:""}
const exLower=name=>{const e=EXN(String(name||"").trim());return e?["quads","hams","glutes","adductors","calves"].includes(e.m):LOWER_RE.test(fold(name))};
// paramètres conseillés pour un exercice selon l'objectif
function exAdv(name){const k=exKind(name);if(!k)return null;const P=MU_PARAMS[muGoal()],x=P[k];
  return{k,sets:x.sets,setsTxt:x.setsTxt,reps:x.reps,rest:x.rest,restTxt:x.restTxt,int:P.int,intTxt:P.intTxt||P.int,rpe:P.rpe,tempo:P.tempo}}
const exAdvSame=(ex,a)=>ex.sets.length===a.sets&&ex.reps===a.reps&&(+ex.rest||0)===a.rest&&(ex.int||"")===a.int&&(ex.rpe||"")===a.rpe&&(ex.tempo||"")===a.tempo;
// repos lisible : 45 s, 2 min, 2 min 30
const restFmt=r=>{r=Math.round(+r||0);if(r<60)return r+" s";const m=Math.floor(r/60),x=r%60;return x?`${m} min ${String(x).padStart(2,"0")}`:`${m} min`};
const exAdvVal=a=>`${a.sets} × ${a.reps} · RPE ${a.rpe} · ${restFmt(a.rest)}`;
function exAdvHtml(ex){const a=exAdv(ex.name);if(!a)return `<div class="ex-adv" hidden></div>`;
  return `<div class="ex-adv"><span class="grow">${L("Conseillé")} (${L(MU_GOALS[muGoal()])}) : <b>${exAdvVal(a)}</b></span>${exAdvSame(ex,a)?`<span class="ok">${IC("tick")}</span>`:`<button type="button" class="linkbtn" data-msadv="1">${L("Appliquer")}</button>`}</div>`}
// applique le conseil : séries (seules des séries vides sont retirées), répétitions visées, repos, intensité, RPE, tempo ; annulable
function exAdvApply(se,ex){const a=exAdv(ex.name);if(!a)return;const K=["reps","rest","int","rpe","tempo"],before={sets:ex.sets.map(x=>({...x}))};K.forEach(k=>before[k]=ex[k]);
  while(ex.sets.length<a.sets)ex.sets.push(newSet());
  for(let j=ex.sets.length-1;j>=a.sets;j--){const x=ex.sets[j];if(!String(x.kg||"").trim()&&!String(x.reps||"").trim())ex.sets.splice(j,1)}
  ex.reps=a.reps;ex.rest=a.rest;ex.int=a.int;ex.rpe=a.rpe;ex.tempo=a.tempo;seTouch(se);save();renderMuscu();
  toastAct(`${a.sets} ${L("séries")} × ${a.reps}`,"Annuler",()=>{ex.sets=before.sets;K.forEach(k=>{if(before[k]===undefined)delete ex[k];else ex[k]=before[k]});seTouch(se);save();renderMuscu()})}
// réglages propres à l'exercice (panneau « Réglages » sous le conseil) : résumé affiché quand il est replié
const msPrmOpen=new Set();
function exPrmSum(ex){const p=[];if(ex.reps)p.push(`${ex.reps} reps`);if(+ex.rest)p.push(`${L("repos")} ${restFmt(+ex.rest)}`);if(ex.int)p.push(ex.int);if(ex.rpe)p.push(`RPE ${ex.rpe}`);if(ex.tempo)p.push(`${L("tempo")} ${ex.tempo}`);
  return p.length?`${L("Réglages")} : ${p.join(" · ")}`:L("Réglages de l'exercice")}
function exPrmHtml(ex){const v=k=>esc(String(ex[k]==null?"":ex[k]));
  return `<details class="ex-prm" data-prm="${ex.id}"${msPrmOpen.has(ex.id)?" open":""}><summary class="small">${esc(exPrmSum(ex))}</summary><div class="ex-prm-g">
    <label><span>${L("Répétitions visées")}</span><input data-f="xreps" value="${v("reps")}" placeholder="8–12" maxlength="9" autocomplete="off"></label>
    <label><span>${L("Repos (secondes)")}</span><input data-f="xrest" value="${+ex.rest||""}" placeholder="120" inputmode="numeric" maxlength="3" autocomplete="off"></label>
    <label><span>${L("Intensité")}</span><input data-f="xint" value="${v("int")}" placeholder="70 %" maxlength="16" autocomplete="off"></label>
    <label><span>RPE</span><input data-f="xrpe" value="${v("rpe")}" placeholder="8" maxlength="9" autocomplete="off"></label>
    <label><span>${L("Tempo")}</span><input data-f="xtempo" value="${v("tempo")}" placeholder="3-0-1" maxlength="9" autocomplete="off"></label></div></details>`}
// progression (v73) : d'après la dernière séance faite qui contient cet exercice
const repTop=r=>{const m=String(r||"").match(/(\d+)\s*$/);return m?+m[1]:0};
function exLastLog(name){const k=fold(String(name||"").trim());if(!k)return null;
  const L0=ML().filter(l=>l&&!(data.del&&data.del[l.id])&&(l.ex||[]).some(x=>fold(x.name)===k)).sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.upd||0)-(a.upd||0));
  return L0.length?(L0[0].ex||[]).find(x=>fold(x.name)===k):null}
function exProg(ex){const top=repTop(ex.reps),last=exLastLog(ex.name),g=muGoal();if(!top||!last||!last.sets||!last.sets.length)return "";
  if(last.sets.length<(ex.sets||[]).length||!last.sets.every(s=>(+s.reps||0)>=top))return ""; // v74.3 : toutes les séries prévues, pas une seule
  if(g==="force")return `${L("Toutes les séries réussies au haut de la fourchette")} : +${exLower(ex.name)?"5":LANG==="en"?"2.5":"2,5"} kg`;
  if(g==="endu")return L("Haut de la fourchette atteint : réduis le repos, puis augmente la charge");
  if(g==="gras")return "";
  return L("Haut de la fourchette atteint : augmente la charge et repars du bas")}
function renderMuGoal(){const box=$("muGoal");if(!box)return;box.hidden=true;box.innerHTML="";return; // v77 (demande de Sid) : plus de bloc permanent « Mon objectif » ; objectif dans « Objectif et préférences » (data.prefs.muGoal gardé)
const g=muGoal(),keys=["force","muscle","gras","endu"].concat(g==="forme"?["forme"]:[]);
  // v52 (ticket #3) : dessiné par React (app/src/Small.tsx) ; ancien rendu en secours
  if(window.SCIslands&&window.SCIslands.muGoal&&!window.__noIslands){try{window.SCIslands.muGoal(box,{keys,goal:g,names:MU_GOALS,i18n:{L,MOL,MO,DOWL}});return}catch(e){reportErr("island muGoal: "+(e&&e.message))}}
  box.innerHTML=`<span class="eyebrow">${L("Mon objectif")}</span><div class="seg mu-goal-seg" role="group" aria-label="${L("Mon objectif")}" style="grid-template-columns:repeat(${keys.length},minmax(0,1fr))">${keys.map(k=>`<button type="button" data-mugoal="${k}" aria-pressed="${k===g}">${L(MU_GOALS[k])}</button>`).join("")}</div>
    <div class="small muted">${L("Les séries et répétitions conseillées de chaque exercice suivent cet objectif.")}</div>`}
$("muGoal").addEventListener("click",e=>{const b=e.target.closest("[data-mugoal]");if(!b)return;const g=b.dataset.mugoal;if(g===muGoal()&&data.prefs.muGoal)return;
  data.prefs.muGoal=g;const pl=PL();if(pl){pl.profile=pl.profile||{};pl.profile.goal=g;pl.upd=Date.now();M().upd=Date.now()}save();renderMuscu();
  toast(`${L("Objectif")} : ${L(MU_GOALS[g])}`)});
/* ---- v73 : séance faite (« Séance terminée »), chrono automatique, statistiques par objectif ---- */
// L’horloge utilise l’heure de départ absolue. Un état arrêté est conservé pour la fusion entre appareils.
function msRunGet(id){
  const r=data.muscuClock?.run;
  if(r&&iso(new Date(r.t0))!==iso(today())){msClockSave(null);return null}
  return r&&msFind(r.se)&&(!id||r.se===id)?r:null;
}
function msClockSave(run){
  data.muscuClock={run,upd:Math.max(Date.now(),(data.muscuClock?.upd||0)+1)};
  save();
}
function msClockMigrate(){
  const old=data.ui?.msRun;
  if(!old)return;
  msTT(old.se);
  delete data.ui.msRun;
  if(!data.muscuClock&&msFind(old.se)&&Number.isFinite(old.t0)){
    data.muscuClock={run:{se:old.se,t0:old.t0,marks:old.marks||{}},upd:old.last||old.t0};
    save();
  }else saveUI();
}
function msClockRead(){
  const saved=session&&ls.get(cacheKey(session.user.id))?.data;
  if(!saved||(data.wipe||"")>(saved.wipe||""))return false;
  const disk=saved.muscuClock,current=data.muscuClock;
  if(!disk||(current&&(disk.upd<current.upd||(disk.upd===current.upd&&(disk.run||!current.run)))))return false;
  data.muscuClock=disk;
  return true;
}
function msClockStart(se){
  msClockRead();
  const current=msRunGet();
  if(current?.se===se.id)return;
  if(current)msClockStop(msFind(current.se));
  msClockSave({se:se.id,t0:Date.now(),marks:{}});
}
function msRunTouch(se,ex,j,done){
  msClockRead();
  const k=ex.id+":"+j,run=msRunGet(),now=Date.now();
  const touched=msTT(se.id,true).t,first=!touched[k];
  touched[k]=1;
  if(first&&run&&run.se!==se.id)toast(`${L("Chrono en cours sur")} ${msFind(run.se).name||L("une autre séance")}`);
  if(!run)msClockSave({se:se.id,t0:now,marks:done?{[k]:now}:{}});
  else if(run.se===se.id&&done&&!run.marks[k])msClockSave({...run,marks:{...run.marks,[k]:now}});
  else saveUI();
}
function msClockStop(se){
  msClockRead();
  const run=msRunGet(se.id);
  if(!run)return;
  clearTimeout(msAutoT[se.id]);delete msAutoT[se.id];
  msDone(se,true);
  const date=iso(today());
  const log=iso(new Date(run.t0))===date&&ML().find(l=>l?.day===se.id&&l.date===date&&l.upd>=run.t0&&!(data.del&&data.del[l.id]));
  if(log){log.min=msRunMin(run);M().upd=log.upd=Date.now()}
  msClockSave(null);renderMuscu();
}
// v74.4 : séries touchées aujourd'hui, par séance (data.ui.msT = {séance: {d: date, t: {"exId:série": 1}}}), indépendantes du chrono :
// passer à une autre séance puis revenir ne fait plus oublier les séries déjà faites ; « Annuler » peut les remettre comme avant
function msTT(id,make){const u=data.ui.msT||(data.ui.msT={}),d=iso(today()),r=data.ui.msRun;
  // séance commencée avant la mise à jour : les repères de l'ancien chrono (msRun.t) sont repris s'ils datent d'aujourd'hui
  if(r&&r.t){if(iso(new Date(r.t0||0))===d){const x=u[r.se]&&u[r.se].d===d?u[r.se]:(u[r.se]={d,t:{}});Object.assign(x.t,r.t)}delete r.t;saveUI()}
  for(const k of Object.keys(u))if(!u[k]||u[k].d!==d)delete u[k];
  if(!u[id]&&make)u[id]={d,t:{}};return u[id]||null}
// une série retirée : les repères des séries suivantes de l'exercice reculent d'un rang
function msRunShift(seId,exId,j){msClockRead();const r=msRunGet(seId),x=msTT(seId);for(const o of [r&&r.marks,x&&x.t]){if(!o)continue;const nw={};
  for(const[k,v]of Object.entries(o)){const[e,s]=k.split(":");const n=+s;if(e!==exId||n<j)nw[k]=v;else if(n>j)nw[e+":"+(n-1)]=v}
  Object.keys(o).forEach(k=>delete o[k]);Object.assign(o,nw)}if(r)msClockSave(r);else saveUI()}
function msRunRest(r){const t=Object.values(r.marks||{}).map(Number).sort((a,b)=>a-b),g=[];
  for(let i=1;i<t.length;i++){const d=(t[i]-t[i-1])/1000;if(d>=10&&d<=900)g.push(d)}return g.length?Math.round(g.reduce((a,b)=>a+b,0)/g.length):0}
const msRunMin=r=>Math.max(1,Math.round((Date.now()-r.t0)/60000));
function msClockSince(run){
  const start=new Date(run.t0);
  return iso(start)===iso(today())?"":`${L("Depuis le")} ${fmtDay(run.t0)} · ${two(start.getHours())}:${two(start.getMinutes())}`;
}
function msClockLabel(run){
  const seconds=Math.max(0,Math.floor((Date.now()-run.t0)/1000)),hours=Math.floor(seconds/3600);
  const rest=`${two(Math.floor(seconds/60)%60)}:${two(seconds%60)}`;
  return hours?`${hours}:${rest}`:rest;
}
setInterval(()=>{
  if(data.ui.view!=="muscu"||document.hidden)return;
  const elapsed=document.querySelector("[data-mselapsed]"),run=msRunGet();
  if(elapsed&&run)elapsed.textContent=msClockLabel(run);
},1000);
const msDoneToday=se=>ML().some(l=>l&&l.day===se.id&&l.date===iso(today())&&!(data.del&&data.del[l.id]));
// les séries remplies partent dans l'historique (data.muscu.log), avec la durée et le repos moyen mesurés.
// v74.1 (demande de Sid) : plus de bouton « Séance terminée » : l'enregistrement se fait tout seul (quiet), 1,5 s après la dernière série saisie
// at = {d, t} : corrige la séance d'un jour passé (« Annuler » après minuit), sans le chrono en cours
function msDone(se,quiet,at){const r=at?null:msRunGet(se.id),tx=at||msTT(se.id);if(quiet&&!tx)return;const tt=quiet?tx.t:null; // v74.3 : en automatique, seulement les séries touchées aujourd'hui
  const ex=se.exercises.map(x=>({name:String(x.name||"").trim(),sets:(x.sets||[]).filter((s,j)=>(!tt||tt[x.id+":"+j])&&(String(s.kg||"").trim()||String(s.reps||"").trim())).map(s=>({kg:String(s.kg||""),reps:String(s.reps||"")}))})).filter(x=>x.name&&x.sets.length);
  const now=Date.now(),date=at?at.d:iso(today()),L0=ML(),old=L0.find(l=>l&&l.day===se.id&&l.date===date&&!(data.del&&data.del[l.id]));
  if(!ex.length){if(quiet&&old){tomb(old.id);M().log=L0.filter(l=>l!==old);M().upd=now;save();renderMuStats();return}if(!quiet)toast("Remplis au moins une série avant de terminer");return}
  const ent={id:old?old.id:uid(),date,day:se.id,name:se.name||"",ex,goal:muGoal(),upd:now};
  if(r&&iso(new Date(r.t0))===date){ent.min=msRunMin(r);const rest=msRunRest(r);if(rest)ent.rest=rest}else if(old&&old.min){ent.min=old.min;if(old.rest)ent.rest=old.rest}
  const before=old?JSON.parse(JSON.stringify(old)):null;
  if(old){Object.keys(old).forEach(k=>delete old[k]);Object.assign(old,ent)}else L0.push(ent);
  if(quiet){M().upd=now;save();renderMuStats();return}
  if(r)msClockSave(null);M().upd=now;save();renderMuscu();
  toastAct(old?"Séance mise à jour":"Séance enregistrée","Annuler",()=>{const i=ML().findIndex(l=>l&&l.id===ent.id);
    if(before&&i>=0){ML()[i]=before}else{tomb(ent.id);M().log=ML().filter(l=>l&&l.id!==ent.id)}M().upd=Date.now();save();renderMuscu()})}
// un minuteur par séance (avant : un seul pour toutes, remplir une autre séance dans la seconde et demie annulait l'enregistrement de la première)
/** @type {Record<string, any>} */ const msAutoT={};
function msAutoLog(se){const id=se.id;clearTimeout(msAutoT[id]);msAutoT[id]=setTimeout(()=>{delete msAutoT[id];try{const x=msFind(id);if(x)msDone(x,true)}catch(e){reportErr("msAutoLog: "+(e&&e.message))}},1500)}
// statistiques mises en avant selon l'objectif, calculées sur l'historique (8 dernières semaines ; « cette semaine » = depuis lundi)
const kgOf=s=>parseFloat(String(s&&s.kg||"").replace(",","."))||0,repsOf=s=>parseInt(String(s&&s.reps||""))||0;
const fmtKg=v=>{const r=Math.round(v*10)/10;return LANG==="en"?String(r):String(r).replace(".",",")};
const daysAgo=n=>{const d=today();d.setDate(d.getDate()-n);return iso(d)};
const wkStart=()=>{const d=today();d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d)};
function muStatsVM(){const g=muGoal(),P=MU_PARAMS[g],logs=ML().filter(l=>l&&l.date&&!(data.del&&data.del[l.id])).sort((a,b)=>a.date.localeCompare(b.date)||(a.upd||0)-(b.upd||0)),rows=/** @type {{l:string,v:string,u?:boolean,warn?:boolean}[]} */([]);
  const recent=logs.filter(l=>l.date>=daysAgo(56)),week=logs.filter(l=>l.date>=wkStart());
  if(g==="force"){ // par exercice : meilleure charge et max estimé (formule d'Epley, séries de 12 répétitions au plus)
    const by=new Map();for(const l of recent)for(const x of l.ex||[]){const k=fold(x.name);if(!k)continue;const o=by.get(k)||{n:x.name,best:0,orm:0,c:0};o.c++;
      for(const s of x.sets||[]){const kg=kgOf(s),r=repsOf(s);if(!kg||!r)continue;o.best=Math.max(o.best,kg);if(r<=12)o.orm=Math.max(o.orm,kg*(1+r/30))}by.set(k,o)}
    [...by.values()].filter(o=>o.best).sort((a,b)=>b.c-a.c||b.orm-a.orm).slice(0,5).forEach(o=>rows.push({l:o.n,u:true,v:`${fmtKg(o.best)} kg · ${L("max estimé")} ${fmtKg(Math.round((o.orm||o.best)*2)/2)} kg`}))}
  else if(g==="endu"){const reps=week.reduce((a,l)=>a+(l.ex||[]).reduce((b,x)=>b+(x.sets||[]).reduce((c,s)=>c+repsOf(s),0),0),0),rs=recent.filter(l=>+l.rest>0).slice(-8);
    if(week.length)rows.push({l:L("Répétitions cette semaine"),v:String(reps)});
    if(rs.length)rows.push({l:L("Repos moyen entre les séries"),v:`${Math.round(rs.reduce((a,l)=>a+(+l.rest),0)/rs.length)} s`})}
  else if(g==="gras"){ // maintien : charge de la dernière séance / meilleure charge des séances précédentes ; alerte après 2 baisses d'affilée
    const by=new Map();for(const l of recent)for(const x of l.ex||[]){const k=fold(x.name),top=Math.max(0,...(x.sets||[]).map(kgOf));if(!k||!top)continue;const o=by.get(k)||{n:x.name,h:[]};o.h.push(top);by.set(k,o)}
    [...by.values()].sort((a,b)=>b.h.length-a.h.length).slice(0,5).forEach(o=>{const cur=o.h[o.h.length-1],ref=Math.max(cur,...o.h.slice(0,-1)),h=o.h.slice(-3),down=h.length===3&&h[1]<h[0]&&h[2]<h[1];
      rows.push({l:o.n,u:true,v:`${fmtKg(cur)} / ${fmtKg(ref)} kg${down?` · ⚠ ${L("en baisse")}`:""}`,warn:down})});
    const dm=recent.filter(l=>+l.min>0).slice(-8);if(dm.length)rows.push({l:L("Durée moyenne d'une séance"),v:`${Math.round(dm.reduce((a,l)=>a+(+l.min),0)/dm.length)} min`})}
  else{ // prise de masse (et forme) : volume de la semaine (séries × répétitions × poids) et séries par muscle (cible : 10 à 20)
    let vol=0;const mus=new Map();
    for(const l of week)for(const x of l.ex||[]){const m=MUS[exMus(x.name)]||"Autres";for(const s of x.sets||[]){vol+=kgOf(s)*repsOf(s);if(repsOf(s))mus.set(m,(mus.get(m)||0)+1)}}
    if(week.length){rows.push({l:L("Volume cette semaine"),v:`${fmtFull(vol)} kg`});
      [...mus.entries()].sort((a,b)=>b[1]-a[1]).forEach(([m,n])=>rows.push({l:L(m),v:`${n} ${L(n>1?"séries":"série")}${n<10?` · ${L("objectif")} 10–20`:n>20?` · ${L("plus de 20")}`:" ✓"}`,warn:n>20}))}}
  return{title:L(P.stat),prog:L(P.prog),rows,empty:L("Remplis les séries de tes séances pour voir tes statistiques ici.")}}
function renderMuStats(){const box=$("muStats");if(!box)return;const vm=muStatsVM();
  if(shIsl("muStats")){try{window.SCIslands.muStats(box,{vm,i18n:agI18n()});return}catch(e){reportErr("island muStats: "+(e&&e.message));try{window.SCIslands.unmount(box)}catch(_){}}}
  box.innerHTML=`<div class="mu-st-h"><span class="eyebrow">${L("Mes statistiques")}</span><span class="small muted">${esc(vm.title)}</span></div>`+
    (vm.rows.length?`<div class="mu-st-rows">${vm.rows.map(r=>`<div class="row"><span class="grow${r.u?" notr":""}">${esc(r.l)}</span><b${r.warn?' class="warn"':""}>${esc(r.v)}</b></div>`).join("")}</div>`:`<p class="small muted">${esc(vm.empty)}</p>`)+
    `<p class="small muted mu-st-prog"><b>${L("Progression")}</b> : ${esc(vm.prog)}</p>`}
// chrono visible : la ligne de la séance en cours est redessinée chaque minute (jamais pendant une saisie)
setInterval(()=>{if(data&&data.ui&&data.ui.view==="muscu"&&msRunGet()&&!(document.activeElement&&document.activeElement.matches("input,textarea")))renderMuscu()},60e3);
// type d'une séance : d'après son nom, sinon d'après les muscles de ses exercices
const SE_T={push:["Poussée"],pull:["Tirage"],legs:["Jambes"],upper:["Haut du corps"],lower:["Bas du corps"],full:["Corps complet"]};
function seType(se){const n=fold(se.name||"");
  if(/\bpush\b|pouss|\bpecs?\b/.test(n))return "push";if(/\bpull\b|tirage/.test(n))return "pull";
  if(/bas du corps|\blower\b/.test(n))return "lower";if(/haut du corps|\bupper\b/.test(n))return "upper";
  if(/jambe|\blegs?\b|cuisse/.test(n))return "legs";if(/corps complet|full ?body|\bfull\b/.test(n))return "full";
  const c={push:0,pull:0,legs:0},G={chest:"push",shoulders:"push",triceps:"push",back:"pull",biceps:"pull",traps:"pull",quads:"legs",hams:"legs",glutes:"legs",calves:"legs",adductors:"legs"};
  for(const x of se.exercises||[]){const e=EXN(String(x.name||"").trim());if(e&&G[e.m])c[G[e.m]]++}
  const up=c.push+c.pull;if(!up&&!c.legs)return null;
  if(c.legs&&up)return c.legs>=2&&up>=2?"full":c.legs>up?"legs":"upper";
  if(c.legs)return "legs";return c.push&&c.pull?(c.push>=c.pull*3?"push":c.pull>=c.push*3?"pull":"upper"):c.push?"push":"pull"}
// v47 (#17) : un champ en haut de Musculation et de Notes, comme « Planifier ». v76 : la demande part chez Sid'Bot (dans l'app), telle qu'écrite
const muPrompt=q=>q,ntPrompt=q=>q;
for(const[k,topic,mk,health]of/** @type {[string,string,(q:string)=>string,boolean][]} */([["mu","muscu",muPrompt,true],["nt","note",ntPrompt,false]])){const f=$(k+"AskForm"),t=$(k+"Ask");
  $(k+"Mic").addEventListener("click",e=>dictate(e.currentTarget,t));t.addEventListener("input",()=>grow(t));
  t.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();f.requestSubmit()}});
  f.addEventListener("submit",async e=>{e.preventDefault();const q=t.value.trim();if(!q)return;dictStop();
    if(health&&!(await nuConsent()))return;aiHandoff(mk(q.slice(0,1500)),topic,{send:true});t.value="";grow(t)})}
$("coachClose").addEventListener("click",()=>muqClose());
$("coachSheet").addEventListener("click",e=>{if(e.target.id==="coachSheet")muqClose()});
$("coachBox").addEventListener("click",e=>{
  const b=e.target.closest("[data-coach]");if(!b)return;const k=b.dataset.coach;
  if(k==="new")muqOpen();
  else if(k==="restart"){delete data.prefs.muDraft;save();muqOpen({fresh:true})}
  else if(k==="prefs")muqOpen({fresh:true,step:"recap"});
  else if(k==="go"){const el=document.querySelector(`#msList [data-ms="${CSS.escape(b.dataset.se||"")}"]`);if(el){if(el.tagName==="DETAILS")el.open=true;el.scrollIntoView({block:"start",behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});const f=el.querySelector("summary,button,input");if(f)f.focus({preventScroll:true})}}
  else if(k==="adjust")coachAdjust($("coRemark").value);
  else if(k==="resend"){const pl=PL(),rm=pl&&pl.profile&&(pl.profile.remarks||[]).slice(-1)[0];aiHandoff(rm&&rm.text!==pl.profile.notes?coachPrompt("adjust",rm.text):coachPrompt("new"),"muscu")}
  else if(k==="unwait"){const pl=PL();if(pl){delete pl.aiWait;pl.upd=Date.now();save();renderMuscu()}}
  else if(k==="more")openActions(L("Mon programme"),[{l:"Objectif et préférences",fn:()=>muqOpen({fresh:true,step:"recap"})},
    {l:"Demander conseil à Sid'Bot",fn:async()=>{if(!(await nuConsent()))return;aiHandoff(coachPrompt("improve"),"muscu",{send:true})}},
    {l:"Partager le programme",fn:()=>copyText(shareTxt(PLD(),L("Mon programme")),"prog")},
    {l:"Supprimer le programme",danger:true,fn:()=>grpActions(PL().id)}])});
// v43 : au retour de veille, on resynchronise les sons programmés du Focus (l'horloge audio a pu être suspendue)
addEventListener("pageshow",()=>{if(P.run)pomoPlan()});

/* ---------- musique (Spotify) ---------- */
const SPOT_DEFAULT="playlist/37i9dQZF1DWZeKCadgRdKQ"; // Deep Focus
let spotShown=null;
function parseSpot(v){
  v=String(v||"").trim();
  let m=v.match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?(playlist|album|track|artist|show|episode)\/([A-Za-z0-9]+)/);
  if(!m)m=v.match(/^spotify:(playlist|album|track|artist|show|episode):([A-Za-z0-9]+)$/);
  return m?`${m[1]}/${m[2]}`:null;
}
// v43 (RGPD / cookies) : le lecteur Spotify est un contenu tiers (Spotify reçoit l'adresse IP et peut déposer ses cookies).
// Il n'est chargé qu'après un accord donné sur cet appareil (data.ui.spotOk), retirable à tout moment.
function renderSpotify(){
  const ref=(data.prefs&&data.prefs.spotify)||SPOT_DEFAULT;
  $("spotOpen").href=`https://open.spotify.com/${ref}`;$("spotName").textContent=ref===SPOT_DEFAULT?"Playlist par défaut : Deep Focus":"Ta musique";
  if(shIsl("spotEmbed")){try{if(data.ui.spotOk&&spotShown===ref)return;spotShown=data.ui.spotOk?ref:null;
    window.SCIslands.spotEmbed($("spotEmbed"),{ok:!!data.ui.spotOk,src:`https://open.spotify.com/embed/${ref}?utm_source=generator`,i18n:agI18n()});return}catch(e){reportErr("island spotEmbed: "+(e&&e.message));try{window.SCIslands.unmount($("spotEmbed"))}catch(_){}}}
  if(!data.ui.spotOk){spotShown=null;$("spotEmbed").innerHTML=`<div class="spot-gate"><p class="small">${L("Le lecteur est fourni par Spotify. En le chargeant, Spotify reçoit ton adresse IP et peut déposer ses propres cookies sur cet appareil.")} <button type="button" class="linkbtn" data-openlegal="cookies">${L("En savoir plus")}</button></p><button type="button" class="btn" data-spotok="1">${L("Charger le lecteur Spotify")}</button></div>`;return}
  if(spotShown===ref)return;spotShown=ref;
  $("spotEmbed").innerHTML=`<div class="small spot-off"><button type="button" class="linkbtn" data-spotno="1">${L("Ne plus charger Spotify sur cet appareil")}</button></div><iframe title="Lecteur Spotify" src="https://open.spotify.com/embed/${ref}?utm_source=generator" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
}
$("spotEmbed").addEventListener("click",e=>{if(e.target.closest("[data-spotok]")){data.ui.spotOk=Date.now();saveUI();renderSpotify()}
  else if(e.target.closest("[data-spotno]")){delete data.ui.spotOk;saveUI();renderSpotify();toast("Spotify n'est plus chargé")}});
$("spotForm").addEventListener("submit",e=>{
  e.preventDefault();const v=$("spotIn").value.trim();
  if(!v){data.prefs.spotify=null;save();spotShown=null;renderSpotify();toast("Playlist par défaut");return}
  const ref=parseSpot(v);
  if(!ref){toast("Ce lien Spotify n'est pas reconnu. Copie le lien depuis Spotify > Partager.");return}
  data.prefs.spotify=ref;save();$("spotIn").value="";renderSpotify();toast("Musique mise à jour");
});

/* ---------- documents (PDF) ---------- */
const PDFJS="lib/pdfjs/"; // v43 : pdf.js 3.11.174 hébergé sur le site (vérifié avec les empreintes officielles de cdnjs), plus d'appel à un tiers
const docsArr=()=>data.docs||(data.docs=[]);
// petit coffre local (IndexedDB) : les PDF restent lisibles hors connexion
const idb={db:null,
  open(){return this.db||(this.db=new Promise((res,rej)=>{const r=indexedDB.open("sidnote-docs",1);r.onupgradeneeded=()=>r.result.createObjectStore("files");r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))},
  async run(mode,fn){const db=await this.open();return new Promise((res,rej)=>{const tx=db.transaction("files",mode),st=tx.objectStore("files"),q=fn(st);tx.oncomplete=()=>res(q&&q.result);tx.onerror=()=>rej(tx.error)})},
  get(k){return this.run("readonly",s=>s.get(k)).catch(()=>null)},
  put(k,v){return this.run("readwrite",s=>s.put(v,k))},
  del(k){return this.run("readwrite",s=>s.delete(k)).catch(()=>{})}};
async function idbClearUser(u){try{const db=await idb.open();const tx=db.transaction("files","readwrite"),st=tx.objectStore("files");
  st.openCursor().onsuccess=e=>{const c=e.target.result;if(!c)return;if(String(c.key).startsWith(u+":"))c.delete();c.continue()}}catch(e){}}
const docKey=d=>session.user.id+":"+d.id;
const docPath=d=>`${session.user.id}/${d.id}.pdf`;
async function stor(method,path,body,type){
  const r=await fetch(SUPABASE_URL+"/storage/v1/object/"+path,{method,body,
    headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+await token(),...(body?{"Content-Type":type||"application/pdf","x-upsert":"true"}:{})}});
  if(!r.ok){let m="";try{const j=await r.json();m=j.message||j.error||""}catch(e){}const er=new Error(m||"Erreur "+r.status);er.status=r.status;throw er}
  return r;
}
// v22 : les documents sont chiffrés sur l'appareil avec la clé du code des documents avant l'envoi.
// En ligne, il n'y a que du contenu illisible (« SNE1 » + iv + chiffré) : ni l'administrateur ni Supabase ne peuvent les ouvrir.
const ENC_MAGIC=[83,78,69,49]; // "SNE1"
const isEnc=u=>u.length>16&&ENC_MAGIC.every((c,i)=>u[i]===c);
const blobIsEnc=async b=>b.size>16&&isEnc(new Uint8Array(await b.slice(0,17).arrayBuffer()));
// v60 (#3, coquille étape 2) : briques de chiffrement en TypeScript (app/src/core/crypto.ts, window.SCCore.crypto) ; mêmes formats,
// l'ancien code ci-dessous sert si core.js manque (test croisé : tests/crypto.test.js)
const CC=()=>window.SCCore&&window.SCCore.crypto&&!window.__noCore?window.SCCore.crypto:null;
async function docDecrypt(u,key){if(!key)throw new Error(L("Déverrouille tes documents pour ouvrir ce fichier."));
  try{return new Blob([CC()?await CC().docDecryptBytes(u,key):await crypto.subtle.decrypt({name:"AES-GCM",iv:u.slice(4,16)},key,u.slice(16))],{type:"application/pdf"})}
  catch(e){throw new Error(L("Ce document a été protégé avec un ancien code : ouvre-le sur l'appareil où tu l'as ajouté."))}}
// contenu lisible d'un document (copie de l'appareil, sinon version en ligne) ; key : autre clé que celle du coffre ouvert (passage au coffre renforcé)
async function docBlob(d,key){
  let b=await idb.get(docKey(d));
  if(b){if(!(await blobIsEnc(b)))return b;try{return await docDecrypt(new Uint8Array(await b.arrayBuffer()),key)}catch(e){if(!d.up)throw e}}
  if(!d.up)throw new Error("Ce document n'a pas encore été envoyé en ligne : ouvre-le sur l'appareil où tu l'as ajouté.");
  const r=await stor("GET","authenticated/documents/"+(d.path||docPath(d))),u=new Uint8Array(await r.arrayBuffer());
  return isEnc(u)?await docDecrypt(u,key):new Blob([u],{type:"application/pdf"});
}
// v74.5 : partage d'un PDF commun aux Documents et au lecteur PDF de Sid'note : partage natif du fichier, sinon téléchargement
const pdfName=t=>(String(t||"").replace(/\.pdf$/i,"").replace(/[\\/:*?"<>|]+/g," ").trim()||"document")+".pdf";
async function fileShare(b,title){const name=pdfName(title),f=new File([b],name,{type:"application/pdf"});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:String(title||name)});return}}catch(e){if(e&&e.name==="AbortError")return}
  const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
// recherche tolérante : sans accents, un seul mot suffit, fautes de frappe acceptées
const fold=s=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const words=s=>fold(s).split(/[^a-z0-9]+/).filter(Boolean);
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;let p=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
function tokScore(t,ws){let best=0;
  for(const w of ws){let s=0;
    if(w===t)s=3;else if(w.startsWith(t))s=2.5;else if(t.length>=3&&w.includes(t))s=2;
    else if(t.length>=4){const al=t.length>=7?2:1,d=Math.min(lev(t,w),lev(t,w.slice(0,t.length)));if(d<=al)s=1.5-d*.3}
    best=Math.max(best,s)}
  return best}
function fuzzyScore(title,q){
  const ts=words(q);if(!ts.length)return 1;const ws=words(title);
  const sc=ts.map(t=>tokScore(t,ws)),hit=sc.filter(x=>x>0).length;if(!hit)return 0;
  return sc.reduce((a,b)=>a+b,0)+(hit===ts.length?10:0)+(fold(title).includes(fold(q).trim())?5:0);
}
const fmtDay=s=>{const d=new Date(s);return `${d.getDate()} ${MO[d.getMonth()]} ${d.getFullYear()}`};
const SEC_K=["notes"],secAway={};
// v41 : par défaut (-1), le coffre reste ouvert jusqu'à la fermeture complète de l'app (demande de Sid)
const lockDelay=()=>{const v=data.ui&&data.ui.lockDelay;return v===undefined||v===null||+v<0?Infinity:Math.max(0,+v)*60000};
const secLockOne=()=>{if(nsKey)nsLock()};
function secLeave(k){const d=lockDelay();if(d===Infinity)return;if(!d){secLockOne();return}if(!secAway[k])secAway[k]=Date.now()}
function secCheck(){const d=lockDelay(),now=Date.now();for(const k of SEC_K){const t=secAway[k];if(t&&now-t>=d){delete secAway[k];secLockOne()}}}
document.addEventListener("visibilitychange",()=>{if(document.hidden)SEC_K.forEach(secLeave);else{secCheck();delete secAway[data.ui.view]}});
setInterval(secCheck,15000);
/* lecteur de PDF */
let pdfjsP=null;
function loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve(window.pdfjsLib);
  return pdfjsP||(pdfjsP=new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=PDFJS+"pdf.min.js";
    sc.onload=()=>{window.pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+"pdf.worker.min.js";res(window.pdfjsLib)};
    sc.onerror=()=>{pdfjsP=null;sc.remove();rej(new Error("pdfjs"))};document.head.appendChild(sc)}));
}

/* ---------- récupération d'un code oublié, grâce au mot de passe du compte ---------- */
// Quand on choisit un code (mots de passe, notes secrètes, documents), on le garde aussi chiffré avec le mot de passe
// du compte Sid'note (v.rec). Code oublié → on redemande le mot de passe du compte → le code est retrouvé, rien n'est effacé.
let recRes=null,recCheck=null;const recAsked=new Set();
function askAccountPw(title,text,check,laterLabel){return new Promise(res=>{
  recRes=res;recCheck=check;$("recTitle").textContent=L(title);$("recText").textContent=L(text);$("recPw").value="";$("recErr").hidden=true;
  $("recLater").textContent=L(laterLabel||"Annuler");$("recOk").disabled=false;$("recSheet").hidden=false;setTimeout(()=>$("recPw").focus(),80)})}
function recEnd(v){$("recSheet").hidden=true;$("recPw").value="";const r=recRes;recRes=null;if(r)r(v)}
$("recForm").addEventListener("submit",async e=>{e.preventDefault();const pw=$("recPw").value;if(!pw)return;
  $("recOk").disabled=true;const err=await recCheck(pw);$("recOk").disabled=false;
  if(err){$("recErr").textContent=L(err);$("recErr").hidden=false;$("recPw").select();return}recEnd(pw)});
$("recLater").addEventListener("click",()=>recEnd(null));$("recClose").addEventListener("click",()=>recEnd(null));
const accEmail=()=>session.email||`${slug(session.name||"")}@${EMAIL_DOMAIN}`;
// active la récupération pour un coffre (après création du code, ou plus tard)
async function recEnable(v,code){
  if(v&&v.id)recAsked.add(v.id); // une seule proposition par session, même si on répond « Plus tard »
  const pw=await askAccountPw("Ne perds jamais ton code","Entre le mot de passe de ton compte Sid'Compagnon : si tu oublies ce code un jour, il te suffira de ce mot de passe pour le retrouver.",
    async pw=>{try{await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email:accEmail(),password:pw}});return null}
      catch(ex){return ex instanceof TypeError?"Pas de connexion internet. Réessaie quand tu es connecté.":"Mot de passe incorrect."}},"Plus tard");
  if(!pw)return false;
  const salt=b64e(crypto.getRandomValues(new Uint8Array(16))),key=await pinKey(pw,salt,PIN_ITER);
  v.rec={salt,...await encJ(key,{pin:code})};save();toast("Récupération du code activée");return true;
}
function recOffer(v,code){if(v&&!isV2(v)&&!v.rec&&!recAsked.has(v.id)){recAsked.add(v.id);recEnable(v,code)}}
// retrouve le code oublié (null si annulé)
async function recRecover(v){let code=null;
  await askAccountPw("Code oublié","Entre le mot de passe de ton compte Sid'Compagnon pour retrouver ton code.",
    async pw=>{try{const key=await pinKey(pw,v.rec.salt,PIN_ITER);code=(await decJ(key,v.rec)).pin;return null}catch(e){return "Mot de passe incorrect."}});
  if(code)toast(`${L("Ton code est")} ${code}`,6000);return code}

/* ---------- claviers de code : appui instantané, sans zoom au double appui ---------- */
// Sur iPhone, deux appuis rapides sur le même chiffre déclenchent le zoom : on gère le toucher nous-mêmes
// (touchend + preventDefault annule le zoom et le clic simulé), la souris passe par click.
function padTap(pad,key,press){
  pad.addEventListener("touchend",e=>{const b=e.target.closest(`[data-${key}]`);if(!b)return;e.preventDefault();press(b.dataset[key])},{passive:false});
  pad.addEventListener("click",e=>{const b=e.target.closest(`[data-${key}]`);if(b)press(b.dataset[key])});
}

/* ---------- notes libres (+ notes secrètes) ---------- */
const NT=()=>data.notes||(data.notes=[]);
/* v39 : notes « façon Word » : texte mis en forme (n.html, nettoyé) + texte brut (n.body, pour la recherche, l'aperçu et le connecteur).
   Dossiers et sous-dossiers : data.noteFolders = [{id, name, parent}] ; note.folder = id du dossier. */
const NF=()=>data.noteFolders||(data.noteFolders=[]);
let noteDir=null,nfRen=null; // dossier ouvert (en mémoire : tout se referme quand on revient), dossier en cours de renommage
const nfOf=id=>id?NF().find(f=>f.id===id):null;
const nfPath=id=>{const p=[];let f=nfOf(id),g=0;while(f&&g++<30){p.unshift(f);f=nfOf(f.parent)}return p};
const nfKids=id=>NF().filter(f=>(nfOf(f.parent)?f.parent:null)===(id||null)).sort((a,b)=>a.name.localeCompare(b.name));
const noteDirOf=n=>nfOf(n.folder)?n.folder:null;
const nfSub=id=>{const s=new Set([id]);let add=true;while(add){add=false;for(const f of NF())if(!s.has(f.id)&&s.has(f.parent)){s.add(f.id);add=true}}return s};
const nfCount=id=>{const s=nfSub(id);return NT().filter(n=>s.has(n.folder)).length};
const RT_DROP=new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","SVG","MATH","IMG","PICTURE","VIDEO","AUDIO","CANVAS","TEMPLATE","FORM","INPUT","BUTTON","TEXTAREA","SELECT","LINK","META","TITLE","HEAD"]);
const RT_KEEP=new Set(["B","STRONG","I","EM","U","S","STRIKE","DEL","MARK","SPAN","H2","H3","P","DIV","BR","UL","OL","LI","BLOCKQUOTE","HR","A"]);
const RT_HL=["y","g","b","p"],RT_TC=["r","o","g","b","v"]; // v41 : surligneur et couleur du texte (data-hl, data-tc)
// garde seulement la mise en forme autorisée (rien d'exécutable, pas de style) : sert à l'enregistrement et au collage
// v85 : sens d'écriture par bloc (jamais sur toute la liste) : une ligne en arabe se lit de droite à gauche, sa voisine en français reste à gauche
const RT_DIR=new Set(["P","DIV","LI","H2","H3","BLOCKQUOTE"]);
const rtDir=el=>{for(const b of el.querySelectorAll("p:not([dir]),div:not([dir]),li:not([dir]),h2:not([dir]),h3:not([dir]),blockquote:not([dir])"))b.setAttribute("dir","auto")};
function rtClean(html){const t=document.createElement("template");t.innerHTML=String(html||"");
  const walk=n=>{for(const c of [...n.childNodes]){if(c.nodeType===3)continue;if(c.nodeType!==1){c.remove();continue}
    let tag=c.tagName;if(RT_DROP.has(tag)){c.remove();continue}
    if(tag==="H1"||tag==="H4"||tag==="H5"||tag==="H6"){const h=document.createElement(tag==="H1"?"h2":"h3");h.append(...c.childNodes);c.replaceWith(h);walk(h);continue}
    walk(c);if(!RT_KEEP.has(tag)){c.replaceWith(...c.childNodes);continue}
    const hl=tag==="MARK"&&RT_HL.includes(c.getAttribute("data-hl"))?c.getAttribute("data-hl"):null,tc=tag==="SPAN"&&RT_TC.includes(c.getAttribute("data-tc"))?c.getAttribute("data-tc"):null;
    if(tag==="SPAN"&&!tc){c.replaceWith(...c.childNodes);continue}
    const href=tag==="A"&&/^https?:\/\//i.test(c.getAttribute("href")||"")?c.getAttribute("href"):null,chk=tag==="UL"&&c.classList.contains("chk"),dc=tag==="LI"?c.getAttribute("data-c"):null;
    for(const a of [...c.attributes])c.removeAttribute(a.name);
    if(href){c.setAttribute("href",href);c.setAttribute("target","_blank");c.setAttribute("rel","noopener")}else if(tag==="A"){c.replaceWith(...c.childNodes);continue}
    if(RT_DIR.has(tag))c.setAttribute("dir","auto");
    if(chk)c.className="chk";if(dc==="1"||dc==="0")c.setAttribute("data-c",dc);if(hl)c.setAttribute("data-hl",hl);if(tc)c.setAttribute("data-tc",tc)}};
  walk(t.content);return t.innerHTML.trim()}
const rtFromText=b=>String(b||"").split("\n").map(l=>`<div dir="auto">${l?esc(l):"<br>"}</div>`).join("");
const rtText=el=>String(el.innerText||"").replace(/\u00a0/g," ").replace(/\n{3,}/g,"\n\n").trim();
const rtSet=v=>{$("noteBody").innerHTML=v.html?rtClean(v.html):rtFromText(v.body);rtEmpty()};
const rtEmpty=()=>{
  const body=$("noteBody");
  body.classList.toggle("is-empty",!rtText(body)&&!body.querySelector("li,hr"));
  notePagesSchedule();
};
let notePagesFrame=0,notePageCount=1,notePagesComposing=false;
// A CSS float reserves the space between sheets. The browser wraps individual lines
// around it, including inside long paragraphs, without changing the editable DOM.
function notePagesSchedule(){
  if(notePagesFrame||notePagesComposing)return;
  notePagesFrame=requestAnimationFrame(()=>{
    notePagesFrame=0;
    if(notePagesComposing)return;
    const body=$("noteBody"),pages=$("notePages");
    if(!pages.clientWidth)return;
    const editor=$("noteEdit"),scrollTop=editor.scrollTop;
    const style=getComputedStyle(pages),height=parseFloat(style.getPropertyValue("--page-height"))||pages.clientWidth*1.4;
    const gap=parseFloat(style.getPropertyValue("--page-gap"))||16,inset=24,step=height+gap;
    const shape=count=>{
      const points=["0 0","1px 0"];
      for(let i=1;i<count;i++){
        const end=i*step-gap-2*inset,next=i*step;
        points.push(`1px ${end}px`,`100% ${end}px`,`100% ${next}px`,`1px ${next}px`);
      }
      const total=count*step-gap-2*inset;
      points.push(`1px ${total}px`,`0 ${total}px`);
      body.style.setProperty("--note-flow-shape",`polygon(${points.join(",")})`);
      body.style.setProperty("--note-flow-height",`${total}px`);
      body.style.minHeight=`${count*step-gap}px`;
    };
    // Start without gaps so deletion/resize can reduce the number of sheets, then
    // account for the lines displaced by each gap until the page count stabilises.
    let count=1;
    for(let pass=0;pass<20;pass++){
      shape(count);
      const range=document.createRange();range.selectNodeContents(body);
      const top=body.getBoundingClientRect().top;
      const bottom=Math.max(0,...Array.from(range.getClientRects(),r=>r.bottom-top));
      const next=Math.max(1,Math.ceil((bottom+inset+gap)/step));
      if(next===count)break;
      count=next;
    }
    notePageCount=count;shape(count);
    pages.style.setProperty("--note-page-step",`${step}px`);
    pages.style.setProperty("--note-sheet-height",`${height}px`);
    pages.dataset.pages=String(count);
    // v85 : une feuille par page, avec son numéro « 1 / 4 » ; reconstruites seulement si le nombre ou la taille change
    const sheets=$("notePageSheets"),key=count+":"+step+":"+height;
    if(sheets.dataset.key!==key){sheets.dataset.key=key;sheets.innerHTML=Array.from({length:count},(_,k)=>`<div class="note-sheet" style="top:${k*step}px;height:${height}px"><span class="note-sheet-n">${k+1} / ${count}</span></div>`).join("")}
    // Measuring the unfragmented flow must not move the scroll anchor. Native
    // caret scrolling happens before reflow, so reveal it again if a new sheet grew.
    editor.scrollTop=scrollTop;
    const selection=getSelection();
    if(document.activeElement===body&&selection?.isCollapsed&&selection.rangeCount&&body.contains(selection.focusNode)){
      const caret=selection.getRangeAt(0).getBoundingClientRect(),view=editor.getBoundingClientRect();
      const chrome=editor.querySelector(".coffre-editor-chrome").getBoundingClientRect();
      const top=Math.max(view.top,chrome.bottom)+8,bottom=Math.min(innerHeight,view.bottom)-16;
      if(caret.height&&caret.bottom>bottom)editor.scrollTop+=caret.bottom-bottom;
      else if(caret.height&&caret.top<top)editor.scrollTop-=top-caret.top;
    }
  });
}
if(window.ResizeObserver)new ResizeObserver(notePagesSchedule).observe($("notePages"));
document.fonts?.ready.then(notePagesSchedule);
$("noteBody").addEventListener("compositionstart",()=>{notePagesComposing=true});
$("noteBody").addEventListener("compositionend",()=>{notePagesComposing=false;notePagesSchedule()});
let noteOpenId=null,noteQ="",noteSaveT=null,notePend=null;
const noteFind=id=>NT().find(n=>n.id===id);
const fmtWhen=t=>{const d=new Date(t),n=new Date();
  if(d.toDateString()===n.toDateString())return `${two(d.getHours())}:${two(d.getMinutes())}`;
  return `${d.getDate()} ${MO[d.getMonth()]}${d.getFullYear()!==n.getFullYear()?" "+d.getFullYear():""}`};
// notes secrètes : titre et texte chiffrés avec un code à 5 chiffres propre aux notes (même méthode que le coffre)
// note secrète = {id, secret:true, vid, iv, ct, createdAt, upd} ; le texte clair ne vit qu'en mémoire (nsPlain)
let nsKey=null,nsVid=null,nsPlain=new Map(),nsLoading=false;
const nsOn=()=>!!(data.noteVault&&data.noteVault.chk);
const noteView=n=>!n?null:n.secret?(nsKey&&n.vid===nsVid&&nsPlain.get(n.id))||null:n; // null = verrouillée
// enregistrement différé (le chiffrement d'une note secrète est asynchrone)
function noteQueue(fn){clearTimeout(noteSaveT);notePend=fn;noteSaveT=setTimeout(noteFlush,600)}
async function noteFlush(){clearTimeout(noteSaveT);noteSaveT=null;const f=notePend;notePend=null;if(f)await f()}
function renderNotes(){
  if(!$("noteList"))return;elanRefreshCoffreMetric();if(typeof pvRefresh==="function")pvRefresh();
  // coffre des notes remis à zéro ou recréé ailleurs : on reverrouille
  if(nsKey&&(!nsOn()||data.noteVault.id!==nsVid)){nsKey=null;nsVid=null;nsPlain=new Map()}
  // notes secrètes arrivées d'un autre appareil : on les déchiffre puis on réaffiche
  if(nsKey&&!nsLoading&&NT().some(n=>n.secret&&n.vid===nsVid&&(nsPlain.get(n.id)||{})._iv!==n.iv)){nsLoading=true;nsLoad().finally(()=>{nsLoading=false;renderNotes()})}
  const n=noteOpenId&&noteFind(noteOpenId),v=noteView(n);
  if(noteOpenId&&!v)noteOpenId=null; // supprimée ailleurs, ou verrouillée
  $("notesList").hidden=!!noteOpenId;$("noteEdit").hidden=!noteOpenId;document.body.classList.toggle("note-full",data.ui.view==="notes"&&!!noteOpenId);if(data.ui.view==="notes")$("vhead").hidden=!!noteOpenId;
  if(noteOpenId){
    $("noteAppHead").innerHTML=`<div class="elan-head-row"><button type="button" class="ah-home" data-go="home" aria-label="${L("Toutes les apps")}"><span class="ah-grid">${GRIDIC}</span></button><span class="ah-brand">${LOGO("note","ah-logo")}<span class="ah-names"><b>Sid'Note</b><small>${L(APP_ROLES.note)}</small></span></span>${ahBotBtn()}</div><h1 class="elan-title">${L("Notes")}</h1>`;
    if(document.activeElement!==$("noteTitle"))$("noteTitle").value=v.title||"";
    noteTitleGrow();
    if(document.activeElement!==$("noteBody"))rtSet(v);
    $("noteWhen").textContent=fmtWhen(n.upd||Date.parse(n.createdAt));
    $("noteSecBar").hidden=!n.secret;
    // v65 : les photos s'affichent aussi en rouvrant la note (avant : seulement juste après l'ajout)
    const pk=n.id+":"+(n.secret?"":(n.photos||[]).map(p=>p.id).join());if(renderNotes.phk!==pk){renderNotes.phk=pk;renderNotePhotos(n.secret?null:n)}
    $("noteLock").setAttribute("aria-label",L(n.secret?"Verrouiller la note":"Rendre la note secrète"));$("noteLock").title=$("noteLock").getAttribute("aria-label");
    return}
  renderNotes.phk=null;
  const q=noteQ.trim(),secN=NT().filter(x=>x.secret).length;
  $("nsBar").hidden=!(nsKey&&secN);
  if(shIsl("nsBar")){try{window.SCIslands.nsBar($("nsBar"),{unlock:IC("unlock"),lock:IC("lock"),i18n:agI18n()})}catch(e){reportErr("island nsBar: "+(e&&e.message))}}
  else $("nsBar").innerHTML=`<span class="grow">${IC("unlock")} ${L("Notes secrètes déverrouillées")}</span><button type="button" class="mini" data-nslock="1">${IC("lock")} ${L("Verrouiller")}</button>`;
  let list=NT().slice().sort((a,b)=>(b.upd||0)-(a.upd||0));
  if(noteDir&&!nfOf(noteDir))noteDir=null;$("nfNew").innerHTML=IC("plus")+" "+L(noteDir?"Sous-dossier":"Dossier");
  const path=nfPath(noteDir);$("nfPath").hidden=!!q||!noteDir;
  // v41 : dans un dossier, un vrai bouton retour (vers le dossier parent) + le chemin complet ; on peut y déposer une note ou un dossier
  const up=path.length>1?path[path.length-2]:null;
  const isl=window.SCIslands&&window.SCIslands.notes&&!window.__noIslands;
  if(isl){}else $("nfPath").innerHTML=noteDir?`<button type="button" class="back nf-back" data-nfgo="${up?up.id:""}">${IC("chev")}<span class="notr">${esc(up?up.name:L("Notes"))}</span></button>
    <div class="nf-crumbs"><button type="button" class="nf-crumb" data-nfgo="">${L("Notes")}</button>`+path.map((f,i)=>`<span aria-hidden="true">${IC("chev")}</span>${i===path.length-1?`<b class="notr">${esc(f.name)}</b>`:`<button type="button" class="nf-crumb notr" data-nfgo="${f.id}">${esc(f.name)}</button>`}`).join("")+`</div>`:"";
  $("notesList").classList.toggle("in-dir",!!noteDir&&!q);const h1=$("notesList").querySelector("h1");if(h1){h1.textContent=noteDir&&!q?path[path.length-1].name:L("Notes");h1.classList.toggle("notr",!!noteDir)}
  // v42 : les dossiers en tuiles (section « Dossiers »), bien distincts des notes en lignes (section « Notes »)
  const kids=q?[]:nfKids(noteDir);
  const dirs=kids.length?`<h2 class="nl-h">${L(noteDir?"Sous-dossiers":"Dossiers")}</h2><div class="nf-grid">`+kids.map(f=>`<div class="nf-row nf-tile"><span class="ngrip" data-fgrip="${f.id}" aria-hidden="true" title="${L("Maintenir et glisser")}">${GRIP}</span><button type="button" class="nf-open" data-nfopen="${f.id}"><span class="nf-ic">${IC("folder")}</span><b class="grow notr">${esc(f.name)}</b><span class="nf-n">${nfCount(f.id)?`${nfCount(f.id)} ${L(nfCount(f.id)===1?"note":"notes")}`:L("Vide")}</span></button><button type="button" class="pen" data-nfmore="${f.id}" aria-label="${L("Plus d'actions")}">${MORE}</button></div>`).join("")+`</div>`:"";
  if(!q)list=list.filter(x=>noteDirOf(x)===noteDir);
  if(q)list=list.filter(x=>noteView(x)).map(x=>{const w=noteView(x);return{x,s:Math.max(fuzzyScore(w.title||"",q),fold(w.body).includes(fold(q))?11:0)}}).filter(o=>o.s>0).sort((a,b)=>b.s-a.s).map(o=>o.x);
  // v57 (#3) : chemin et liste dessinés par React (app/src/Notes.tsx) ; les notes secrètes arrivent déchiffrées (en mémoire) ou « locked »
  if(isl){try{const ic={folder:IC("folder"),lock:IC("lock"),camera:IC("camera")};
    window.SCIslands.notes({path:$("nfPath"),list:$("noteList")},{path:noteDir?path.map(f=>({id:f.id,name:f.name,count:0})):[],dirs:kids.map(f=>({id:f.id,name:f.name,count:nfCount(f.id)})),inDir:!!noteDir,search:!!q,
      empty:q?"Aucune note ne correspond.":noteDir?"Ce dossier est vide. Touche « + Note » pour y écrire.":"Aucune note pour l'instant. Touche « + Note » pour écrire.",icons:ic,i18n:agI18n(),
      notes:list.map(x=>{const w=noteView(x),when=fmtWhen(x.upd||Date.parse(x.createdAt));
        if(!w)return{id:x.id,locked:true,secret:true,title:"",prev:"",path:"",photos:0,pdf:null,when};
        const lines=String(w.body||"").trim().split("\n").filter(Boolean),t=w.title&&w.title.trim()?w.title:(lines.shift()||L("Nouvelle note"));
        return{id:x.id,locked:false,secret:!!x.secret,title:t,prev:lines.join(" · ")||"",path:q&&noteDirOf(x)?nfPath(x.folder).map(f=>f.name).join(" › "):"",
          photos:x.photos&&x.photos.length||0,pdf:x.pdf?{pages:x.pdf.pages||0,anns:pvAnns(x.id).length}:null,when}})});return}
    catch(e){reportErr("island notes: "+(e&&e.message))}}
  $("noteList").innerHTML=dirs+(list.length&&dirs?`<h2 class="nl-h">${L("Notes")}</h2>`:"")+(list.length?`<div class="nl-notes">`+list.map(x=>{const w=noteView(x),when=`<span class="when">${fmtWhen(x.upd||Date.parse(x.createdAt))}</span>`;
    const more=`<button type="button" class="pen note-more" data-nmore="${x.id}" aria-label="${L("Plus d'actions")}">${MORE}</button>`;
    if(!w)return `<div class="note-row"><button class="note note-lock" data-note="${x.id}"><b>${IC("lock")} ${L("Note secrète")}</b><span class="prev">${L("Touche pour l'ouvrir avec ton code")}</span>${when}</button>${more}</div>`;
    const lines=String(w.body||"").trim().split("\n").filter(Boolean);
    const t=w.title&&w.title.trim()?w.title:(lines.shift()||L("Nouvelle note"));
    const fp=q&&noteDirOf(x)?`<span class="small muted nf-in">${IC("folder")} ${esc(nfPath(x.folder).map(f=>f.name).join(" › "))}</span>`:"";
    return `<div class="note-row"><span class="ngrip" data-ngrip="${x.id}" aria-hidden="true" title="${L("Maintenir et glisser")}">${GRIP}</span><button class="note" data-note="${x.id}"><b class="notr">${x.secret?IC("lock")+" ":""}${esc(t)}</b>${fp}<span class="prev notr">${esc(lines.join(" · ")||"")}</span>${x.photos&&x.photos.length?`<span class="np-count">${IC("camera")} ${x.photos.length} ${L(x.photos.length>1?"photos":"photo")}</span>`:""}${x.pdf?`<span class="np-count pdf-badge">PDF${x.pdf.pages?` · ${x.pdf.pages} ${L(x.pdf.pages>1?"pages":"page")}`:""}${(()=>{const k=pvAnns(x.id).length;return k?` · ${k} ${L(k>1?"annotations":"annotation")}`:""})()}</span>`:""}${when}</button>${more}</div>`}).join("")+`</div>`
    :dirs?"":`<div class="empty">${L(q?"Aucune note ne correspond.":noteDir?"Ce dossier est vide. Touche « + Note » pour y écrire.":"Aucune note pour l'instant. Touche « + Note » pour écrire.")}</div>`);
}
/** @type {any} */ renderNotes.phk=undefined; // déclaré pour TypeScript (même valeur de départ)
function openNote(id){noteOpenId=id;renderNotes();window.scrollTo(0,0)}
async function closeNote(){
  await noteFlush();const n=noteOpenId&&noteFind(noteOpenId),v=noteView(n);
  // une note laissée vide n'est pas gardée
  if(n&&v&&!String(v.title||"").trim()&&!String(v.body||"").trim()&&!(n.photos&&n.photos.length)){tomb(n.id);data.notes=NT().filter(x=>x!==n);nsPlain.delete(n.id)}
  save();noteOpenId=null;renderNotes();
}
$("noteNew").addEventListener("click",()=>{const n={id:uid(),title:"",body:"",createdAt:new Date().toISOString(),upd:Date.now()};if(noteDir)n.folder=noteDir;NT().push(n);openNote(n.id);$("noteTitle").focus()});
// --- dossiers de notes ---
function nfFormOpen(f){nfRen=f||null;$("nfForm").hidden=false;$("nfIn").value=f?f.name:"";$("nfForm").querySelector("[type=submit]").textContent=L(f?"Renommer":"Créer");setTimeout(()=>$("nfIn").focus(),30)}
$("nfNew").addEventListener("click",()=>nfFormOpen(null));
$("nfCancel").addEventListener("click",()=>{$("nfForm").hidden=true;nfRen=null});
$("nfForm").addEventListener("submit",e=>{e.preventDefault();const v=$("nfIn").value.trim().replace(/\s+/g," ").slice(0,60);if(!v)return;
  if(nfRen){nfRen.name=v;toast("Dossier renommé")}else{NF().push({id:uid(),name:v,parent:noteDir||null,createdAt:new Date().toISOString()});toast(`${L("Dossier créé")} : ${v}`)}
  $("nfForm").hidden=true;nfRen=null;save();renderNotes()});
function nfDelete(f){const kids=NF().filter(x=>x.parent===f.id).map(x=>x.id),ns=NT().filter(n=>n.folder===f.id).map(n=>n.id),up=f.parent||null;
  undoable("Dossier supprimé, son contenu est gardé",[f.id],()=>{tomb(f.id);NF().forEach(x=>{if(x.parent===f.id)x.parent=up});NT().forEach(n=>{if(n.folder===f.id){if(up)n.folder=up;else delete n.folder}});data.noteFolders=NF().filter(x=>x!==f);if(noteDir===f.id)noteDir=up},
    {after:renderNotes,revert:()=>{NF().forEach(x=>{if(kids.includes(x.id))x.parent=f.id});NT().forEach(n=>{if(ns.includes(n.id))n.folder=f.id})}})}
// liste des dossiers (arbre aplati) pour ranger une note ou un dossier
function nfChoices(cur,skip,set){const out=[{l:L("Notes (aucun dossier)"),on:!cur,fn:()=>set(null)}];
  const add=(pid,depth)=>nfKids(pid).forEach(f=>{if(skip&&skip.has(f.id))return;out.push({l:`${"   ".repeat(depth)}${depth?"└ ":""}${f.name}`,on:cur===f.id,fn:()=>set(f.id)});add(f.id,depth+1)});
  add(null,0);return out}
function nfActions(id){const f=nfOf(id);if(!f)return;
  openActions(f.name,[{l:"Renommer",fn:()=>nfFormOpen(f)},
    {l:"Déplacer",fn:()=>openActions(L("Déplacer vers"),nfChoices(f.parent||null,nfSub(f.id),pid=>{f.parent=pid;save();renderNotes();toast("Dossier déplacé")}))},
    {l:"Supprimer",danger:true,fn:()=>nfDelete(f)}])}
$("nfPath").addEventListener("click",e=>{const b=e.target.closest("[data-nfgo]");if(b){noteDir=b.dataset.nfgo||null;renderNotes();window.scrollTo(0,0)}});
// v41 : glisser une note ou un dossier (poignée ⠿) sur un dossier pour l'y ranger, ou sur le bouton retour / le chemin pour le remonter
$("noteList").addEventListener("pointerdown",e=>{const g=e.target.closest("[data-ngrip],[data-fgrip]");if(!g)return;e.preventDefault();
  const isF=!!g.dataset.fgrip,id=g.dataset.ngrip||g.dataset.fgrip,item=isF?nfOf(id):noteFind(id);if(!item)return;
  const w=noteView(item)||{},label=isF?item.name:(w.title||String(w.body||"").split("\n")[0]||L("Note secrète"));
  const row=g.closest(".nf-row,.note-row"),ghost=document.createElement("div");ghost.className="doc-ghost";ghost.textContent=label;document.body.appendChild(ghost);row.classList.add("dragging");
  try{g.setPointerCapture(e.pointerId)}catch(x){}if(navigator.vibrate)navigator.vibrate(10);
  const bad=isF?nfSub(id):new Set();let over=null;
  const pos=ev=>{ghost.style.left=(ev.clientX+12)+"px";ghost.style.top=(ev.clientY-20)+"px";
    const el=document.elementFromPoint(ev.clientX,ev.clientY);let c=el&&el.closest("#noteList [data-nfopen],#nfPath [data-nfgo]");
    if(c&&bad.has(c.dataset.nfopen||c.dataset.nfgo))c=null;
    if(c!==over){if(over)over.classList.remove("drop");over=c;if(over)over.classList.add("drop")}
    if(ev.clientY<90)window.scrollBy(0,-12);else if(ev.clientY>innerHeight-120)window.scrollBy(0,12)};pos(e);
  const up=()=>{g.removeEventListener("pointermove",pos);g.removeEventListener("pointerup",up);g.removeEventListener("pointercancel",up);ghost.remove();row.classList.remove("dragging");
    if(over){const to=(over.dataset.nfopen||over.dataset.nfgo)||null,f=nfOf(to);over.classList.remove("drop");
      if(isF){if((item.parent||null)!==to){item.parent=to;save();toast(f?`${L("Dossier rangé dans")} « ${f.name} »`:"Dossier remis dans Notes")}}
      else if((noteDirOf(item)||null)!==to){if(to)item.folder=to;else delete item.folder;item.upd=Date.now();save();toast(f?`${L("Rangée dans")} « ${f.name} »`:"Rangée dans Notes")}}
    renderNotes()};
  g.addEventListener("pointermove",pos);g.addEventListener("pointerup",up);g.addEventListener("pointercancel",up)});
$("noteMove").addEventListener("click",()=>{const n=noteFind(noteOpenId);if(!n)return;
  if(!NF().length){toast("Crée d'abord un dossier dans la liste des notes");return}
  openActions(L("Ranger dans"),nfChoices(noteDirOf(n),null,fid=>{if(fid)n.folder=fid;else delete n.folder;n.upd=Date.now();save();toast(fid?`${L("Rangée dans")} « ${nfOf(fid).name} »`:"Rangée dans Notes")}))});
$("noteList").addEventListener("click",async e=>{
  const fo=e.target.closest("[data-nfopen]");if(fo){noteDir=fo.dataset.nfopen;renderNotes();window.scrollTo(0,0);return}
  const fm=e.target.closest("[data-nfmore]");if(fm){nfActions(fm.dataset.nfmore);return}
  const nm=e.target.closest("[data-nmore]");if(nm){noteActions(nm.dataset.nmore);return}
  const b=e.target.closest("[data-note]");if(!b)return;const n=noteFind(b.dataset.note);if(!n)return;
  if(n.pdf){pdfOpen(n.id);return} // v44.7 : une note PDF s'ouvre dans le lecteur-annoteur
  if(n.secret&&!noteView(n)){if(!(await nsUnlock()))return;await nsLoad();if(!noteView(n))return}
  openNote(n.id)});
$("nsBar").addEventListener("click",e=>{if(e.target.closest("[data-nslock]")){nsLock();toast("Notes secrètes verrouillées")}});
$("noteBack").addEventListener("click",closeNote);
$("noteSearch").addEventListener("input",e=>{noteQ=e.target.value;renderNotes()});
function noteInput(){
  const n=noteFind(noteOpenId),v=noteView(n);if(!v)return;
  const el=$("noteBody");rtDir(el);v.title=$("noteTitle").value;v.body=rtText(el);v.html=el.innerHTML;n.upd=Date.now();$("noteWhen").textContent=fmtWhen(n.upd);rtEmpty();
  if(!n.secret){noteQueue(async()=>{v.html=rtClean(el.innerHTML);save()});return}
  const k=nsKey;noteQueue(async()=>{v.html=rtClean(v.html);const e=await encJ(k,{title:v.title,body:v.body,html:v.html});n.iv=e.iv;n.ct=e.ct;v._iv=e.iv;save()});
}
$("noteTitle").addEventListener("input",noteInput);$("noteBody").addEventListener("input",noteInput);
$("noteTitle").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("noteBody").focus()}});
// les photos (et le PDF) ne sont effacés qu'une fois l'annulation impossible
function noteRemove(n){undoable("Note supprimée",[n.id],()=>{tomb(n.id);data.notes=NT().filter(x=>x!==n)},{after:renderNotes,later:()=>{if(!noteFind(n.id)){npDropAll(n);nsPlain.delete(n.id)}}})}
$("noteDel").addEventListener("click",async()=>{if(!c2ok($("noteDel")))return;await noteFlush();const n=noteFind(noteOpenId);noteOpenId=null;if(!n){renderNotes();return}
  noteRemove(n)});
// v44.7 : « ⋯ » sur chaque note de la liste : la ranger ou la supprimer sans l'ouvrir (suppression annulable 5 s)
function noteActions(id){const n=noteFind(id);if(!n)return;const w=noteView(n);
  const t=w?(w.title&&w.title.trim()?w.title:String(w.body||"").trim().split("\n")[0]||(n.pdf&&n.pdf.name)||L("Nouvelle note")):L("Note secrète");
  const items=[];
  if(NF().length)items.push({l:"Ranger dans un dossier",fn:()=>openActions(L("Ranger dans"),nfChoices(noteDirOf(n),null,fid=>{if(fid)n.folder=fid;else delete n.folder;n.upd=Date.now();save();renderNotes();toast(fid?`${L("Rangée dans")} « ${nfOf(fid).name} »`:"Rangée dans Notes")}))});
  if(w&&!n.pdf)items.push({l:"Exporter en PDF",fn:()=>noteExportPdf(n)});
  items.push({l:"Supprimer",danger:true,fn:()=>noteRemove(n)});
  openActions(t,items)}
// cadenas : rend la note secrète (ou la verrouille si elle l'est déjà), puis la ferme
$("noteLock").addEventListener("click",async()=>{
  const n=noteFind(noteOpenId);if(!n)return;dictStop();
  if(n.secret){await noteFlush();nsLock();toast("Note verrouillée");return}
  const plain={title:$("noteTitle").value,body:rtText($("noteBody")),html:rtClean($("noteBody").innerHTML)};
  if(!plain.title.trim()&&!plain.body.trim()){toast("Écris d'abord quelque chose");return}
  if(!(await nsUnlock()))return;
  await noteFlush();
  const e=await encJ(nsKey,plain);
  Object.assign(n,{secret:true,vid:nsVid,iv:e.iv,ct:e.ct,upd:Date.now()});delete n.title;delete n.body;delete n.html;
  save();nsLock();toast("Note secrète verrouillée");
});
$("noteUnsecret").addEventListener("click",async()=>{
  const n=noteFind(noteOpenId),v=noteView(n);if(!n||!v)return;await noteFlush();
  n.title=v.title||"";n.body=v.body||"";if(v.html)n.html=v.html;["secret","vid","iv","ct"].forEach(k=>delete n[k]);n.upd=Date.now();nsPlain.delete(n.id);
  save();renderNotes();toast("La note n'est plus secrète");
});
// --- photos dans les notes (v24) : n.photos = [{id, up}] ; l'image (réduite, JPEG) est gardée sur l'appareil (IndexedDB)
// et copiée dans l'espace privé Supabase (bucket « documents », dossier <uid>/notes/). Pas de photo dans une note secrète.
const npKey=id=>session.user.id+":np:"+id,npPath=id=>`${session.user.id}/notes/${id}.jpg`;
const npCache=new Map();let npBusy=new Set(),lbCur=null;
const dataToBlob=u=>fetch(u).then(r=>r.blob());
const blobToData=b=>new Promise((res,rej)=>{const f=new FileReader();f.onload=()=>res(f.result);f.onerror=rej;f.readAsDataURL(b)});
async function npGet(id){if(npCache.has(id))return npCache.get(id);let u=await idb.get(npKey(id));
  if(!u){try{const r=await stor("GET","authenticated/documents/"+npPath(id));u=await blobToData(new Blob([await r.arrayBuffer()],{type:"image/jpeg"}));idb.put(npKey(id),u).catch(()=>{})}catch(e){return null}}
  npCache.set(id,u);return u}
async function npUpload(n,p){if(p.up||npBusy.has(p.id))return;const u=await idb.get(npKey(p.id));if(!u)return;npBusy.add(p.id);
  try{const b=await dataToBlob(u);await stor("POST","documents/"+npPath(p.id),b,"image/jpeg"); // v32 : le stockage accepte les photos (plus de détour par le type PDF)
    p.up=true;save()}catch(e){}
  npBusy.delete(p.id)}
function notesPhotosPending(){if(!session)return;NT().forEach(n=>{(n.photos||[]).forEach(p=>{if(!p.up)npUpload(n,p)});if(n.pdf&&!n.pdf.up)pdfUpload(n)})}
function renderNotePhotos(n){const box=$("notePhotos");if(!box)return;const ps=(n&&n.photos)||[];box.hidden=!ps.length;
  if(shIsl("notePhotos")){try{const tk=renderNotePhotos.tk=(renderNotePhotos.tk||0)+1,got={};ps.forEach(p=>{if(npCache.has(p.id))got[p.id]=npCache.get(p.id)});
    const draw=()=>{if(tk===renderNotePhotos.tk)window.SCIslands.notePhotos(box,{photos:ps.map(p=>({id:p.id,u:got[p.id]})),i18n:agI18n()})};draw(); // v65 (#3)
    ps.forEach(async p=>{if(p.id in got)return;got[p.id]=(await npGet(p.id))||null;draw()});return}
    catch(e){reportErr("island notePhotos: "+(e&&e.message));try{window.SCIslands.unmount(box)}catch(_){}}}
  box.innerHTML=ps.map(p=>`<button type="button" class="np" data-np="${p.id}" aria-label="${L("Voir la photo")}"><span class="np-load"></span></button>`).join("");
  ps.forEach(async p=>{const u=await npGet(p.id),el=box.querySelector(`[data-np="${p.id}"]`);if(el)el.innerHTML=u?`<img src="${u}" alt="">`:`<span class="small muted">${L("Indisponible")}</span>`})}
/** @type {any} */ renderNotePhotos.tk=undefined; // déclaré pour TypeScript (même valeur de départ)
$("notePhotoIn").addEventListener("change",async e=>{const files=[...e.target.files];e.target.value="";const n=noteFind(noteOpenId);if(!n||!files.length)return;
  if(n.secret){toast("Pas de photo dans une note secrète");return}
  n.photos=n.photos||[];
  for(const f of files.slice(0,10)){try{const u=await shrink(f,1600,.82),id=uid();await idb.put(npKey(id),u);npCache.set(id,u);const p={id,up:false};n.photos.push(p);n.upd=Date.now();save();renderNotePhotos(n);npUpload(n,p)}
    catch(ex){toast("Photo illisible")}}
  toast(files.length>1?"Photos ajoutées":"Photo ajoutée")});
// --- v44.7 : PDF de cours dans sid'note (demande de Sid) : une « note PDF » = {id, title, body (mes notes), pdf:{name, size, pages, up}}.
// Le fichier est gardé sur l'appareil (IndexedDB) et copié dans l'espace privé (documents/<uid>/notes/<id>.pdf, pas chiffré, comme les notes).
// Annotations : data.pdfAnns = [{id, note, page, t:"text"|"hl", x, y, w, h?, txt?, upd}] (positions en fraction de la page),
// fusionnées par id entre appareils comme les notes. Outils : Lire, Texte (zone de texte posée sur la page), Surligner (au doigt), Mes notes.
const pdfKey=id=>session.user.id+":npdf:"+id,pdfPath=id=>`${session.user.id}/notes/${id}.pdf`;
const PA=()=>data.pdfAnns||(data.pdfAnns=[]);
const pdfBusy=new Set();
async function pdfUpload(n){if(!n.pdf||n.pdf.up||pdfBusy.has(n.id))return;const b=await idb.get(pdfKey(n.id));if(!b)return;pdfBusy.add(n.id);
  try{await stor("POST","documents/"+pdfPath(n.id),b,"application/pdf");n.pdf.up=true;save()}catch(e){}pdfBusy.delete(n.id)}
async function pdfBlob(n){let b=await idb.get(pdfKey(n.id));if(b)return b;
  const r=await stor("GET","authenticated/documents/"+pdfPath(n.id));b=new Blob([await r.arrayBuffer()],{type:"application/pdf"});idb.put(pdfKey(n.id),b).catch(()=>{});return b}
$("pdfIn").addEventListener("change",async e=>{const files=[...e.target.files];e.target.value="";let k=0,last=null;
  for(const f of files.slice(0,10)){if(!/pdf$/i.test(f.type||f.name)){toast(`${f.name} : ${L("ce n'est pas un PDF")}`);continue}
    if(f.size>50*1024*1024){toast(`${f.name} : ${L("trop lourd (50 Mo maximum)")}`);continue}
    const id=uid(),n={id,title:f.name.replace(/\.pdf$/i,"").slice(0,120),body:"",createdAt:new Date().toISOString(),upd:Date.now(),pdf:{name:f.name.slice(0,120),size:f.size,up:false}};
    if(noteDir)n.folder=noteDir;
    try{await idb.put(pdfKey(id),f)}catch(ex){toast("Enregistrement impossible sur cet appareil");continue}
    NT().push(n);k++;last=n;pdfUpload(n)}
  if(!k)return;save();renderNotes();toast(k>1?`${k} ${L("PDF ajoutés")}`:L("PDF ajouté"));if(k===1&&last)pdfOpen(last.id)});
let pv={note:null,tok:0,tool:"read",io:null,draw:null,sel:null,/** @type {any[]} */ hist:[],scan:false,/** @type {Blob|null} */ blob:null,/** @type {string|null} */ blobNote:null};
const pvAnns=(nid,pg)=>PA().filter(a=>a&&a.note===nid&&(pg===undefined||a.page===pg)&&!(data.del&&data.del[a.id]));
async function pdfOpen(id){const n=noteFind(id);if(!n||!n.pdf)return;const tok=++pv.tok;pv.note=n.id;pv.blob=null;pv.blobNote=null;pv.hist=[];pv.scan=false;pvTool("read");pvUndoBtn();
  $("pvTitle").value=n.title||"";$("pvNoteTxt").value=n.body||"";$("pvNotes").hidden=true;$("pdfv").hidden=false;document.body.style.overflow="hidden";
  const body=$("pvBody");body.innerHTML=`<p class="muted pv-wait">${L("Ouverture…")}</p>`;
  let blob;try{blob=await pdfBlob(n);if(tok===pv.tok){pv.blob=blob;pv.blobNote=n.id}}catch(ex){if(tok===pv.tok)body.innerHTML=`<p class="muted pv-wait">${esc(ex instanceof TypeError?L("Pas de connexion internet"):L("PDF introuvable sur cet appareil et en ligne"))}</p>`;return}
  try{const lib=await loadPdfJs(),pdf=await lib.getDocument({data:new Uint8Array(await blob.arrayBuffer())}).promise;if(tok!==pv.tok)return;
    pv.pdf=pdf;body.innerHTML="";if(pv.io)pv.io.disconnect();
    pv.io=new IntersectionObserver(es=>es.forEach(en=>{const w=en.target;if(en.isIntersecting)pvRender(w,tok);else if(w._c&&Math.abs(en.boundingClientRect.top)>innerHeight*3){w._c.remove();w._c=null}}),{root:body,rootMargin:"120% 0px"});
    for(let i=1;i<=pdf.numPages;i++){if(tok!==pv.tok)return;const pg=await pdf.getPage(i),v=pg.getViewport({scale:1});
      const w=document.createElement("div");w.className="pv-page";w.dataset.pg=String(i);w.style.aspectRatio=`${v.width} / ${v.height}`;w.innerHTML=`<div class="pv-ov" data-pg="${i}"></div><span class="pv-num">${i}</span>`;
      body.appendChild(w);pvOverlay(w);pv.io.observe(w)}
    if(n.pdf.pages!==pdf.numPages){n.pdf.pages=pdf.numPages;save();renderNotes()}
    pvScanCheck(pdf,tok);
  }catch(ex){if(tok===pv.tok)body.innerHTML=`<p class="muted pv-wait">${L("Ce PDF ne peut pas être affiché.")}</p>`}}
async function pvRender(w,tok){if(w._c||w._busy||!pv.pdf)return;w._busy=true;
  try{const pg=await pv.pdf.getPage(+w.dataset.pg),v0=pg.getViewport({scale:1}),W=w.clientWidth||600,dpr=Math.min(2,window.devicePixelRatio||1),vp=pg.getViewport({scale:W/v0.width*dpr});
    const c=document.createElement("canvas");c.width=vp.width;c.height=vp.height;await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
    if(tok!==pv.tok)return;w.prepend(c);w._c=c;if(!w._tl)await pvTextLayer(w,pg,v0,tok)}catch(e){}w._busy=false}
// v83 : couche de texte sélectionnable (texte transparent posé sur l'image de la page, sous le calque d'annotations).
// Tout est en fraction de la page (% et cqw) : la couche suit la page quand elle change de largeur. Une page sans texte (scan) n'en a pas.
async function pvTextLayer(w,pg,v0,tok){const tc=await pg.getTextContent();if(tok!==pv.tok||w._tl)return;
  const tl=document.createElement("div");tl.className="pv-tl notr";const U=window.pdfjsLib.Util,W=v0.width,H=v0.height;
  for(const it of tc.items){if(!it||typeof it.str!=="string")continue;
    if(!it.str){if(it.hasEOL)tl.appendChild(document.createElement("br"));continue}
    const m=U.transform(v0.transform,it.transform),fh=Math.hypot(m[2],m[3]);if(!(fh>0))continue;const ang=Math.atan2(m[1],m[0]);
    const sp=document.createElement("span");sp.textContent=it.str;sp._w=it.width/W;sp._rot=ang?`rotate(${ang.toFixed(4)}rad) `:"";
    const asc=fh*.8; // ligne de base → haut de la boîte
    sp.style.cssText=`left:${((m[4]+asc*Math.sin(ang))/W*100).toFixed(3)}%;top:${((m[5]-asc*Math.cos(ang))/H*100).toFixed(3)}%;font-size:${(fh/W*100).toFixed(3)}cqw${sp._rot?`;transform:${sp._rot}`:""}`;
    tl.appendChild(sp);if(it.hasEOL)tl.appendChild(document.createElement("br"))}
  const spans=[...tl.querySelectorAll("span")];if(!spans.length)return;w._tl=tl;w.insertBefore(tl,w.querySelector(".pv-ov"));
  // largeur réelle de chaque ligne mesurée une fois dans la page, puis étirée à la largeur du texte du PDF (lectures puis écritures)
  const pw=tl.clientWidth||1,nat=spans.map(sp=>sp.offsetWidth);
  spans.forEach((sp,i)=>{if(nat[i]>0&&sp._w>0)sp.style.transform=`${sp._rot}scaleX(${(sp._w*pw/nat[i]).toFixed(4)})`})}
// aucun texte sur AUCUNE page (toutes sont vérifiées, en tâche de fond) : on le dit clairement, sans reconnaissance de texte dans l'app
async function pvScanCheck(pdf,tok){try{for(let i=1;i<=pdf.numPages;i++){const tc=await (await pdf.getPage(i)).getTextContent();if(tok!==pv.tok)return;
    if(tc.items.some(it=>it&&typeof it.str==="string"&&it.str.trim()))return}
  pv.scan=true;if(pv.tool==="read")pvTool("read")}catch(e){}}
// v83 : bouton Annuler : défait la dernière action faite sur les annotations depuis l'ouverture, une par clic, dans l'ordre inverse.
// Une action = un ajout (trait entier, surlignage, zone de texte), un effacement (gomme, suppression) ou un déplacement / redimensionnement.
// Ajout annulé → pierre tombale (il ne revient pas par la synchro) ; effacement annulé → data.res, comme undoable().
const pvHas=id=>PA().some(a=>a.id===id&&a.note===pv.note);
// une action n'est jouable que si son annotation est encore là (ou, pour un effacement, encore absente) ; les autres sont sautées.
// Elles restent dans la pile : un ajout redevient annulable quand l'effacement qui le suit a été annulé.
const pvUsable=h=>h.k==="del"?h.anns.some(a=>!pvHas(a.id)):pvHas(h.id);
const pvHistDel=anns=>{pv.hist.push({k:"del",anns:anns.map(a=>JSON.parse(JSON.stringify(a)))})};
function pvUndoBtn(){const b=$("pvUndo");if(!b)return;b.disabled=!pv.hist.some(pvUsable);b.textContent=T3("Annuler","Undo");b.title=T3("Annuler la dernière action sur le PDF","Undo the last action on the PDF")}
function pvUndo(){pvFlushTxt();let h;do{h=pv.hist.pop()}while(h&&!pvUsable(h));if(!h){pvUndoBtn();return}const now=Date.now();
  if(h.k==="add"){const a=PA().find(x=>x.id===h.id),act=document.activeElement;if(act&&act.closest&&act.closest(`.pv-txt[data-ann="${h.id}"]`))act.blur();
    if(pv.sel===h.id)pv.sel=null;tomb(h.id);data.pdfAnns=PA().filter(x=>x!==a)}
  else if(h.k==="del"){data.res=data.res||{};h.anns.forEach(a=>{if(pvHas(a.id))return;data.res[a.id]=now;if(data.del)delete data.del[a.id];PA().push({...a,upd:now})})}
  else{const a=PA().find(x=>x.id===h.id);["x","y","w","h"].forEach(k=>{if(h.prev[k]===undefined)delete a[k];else a[k]=h.prev[k]});a.upd=now}
  save();pvRefresh();pvUndoBtn()}
function pvClose(){pvFlushTxt();pv.tok++;pv.note=null;pv.pdf=null;pv.blob=null;pv.blobNote=null;if(pv.io)pv.io.disconnect();$("pdfv").hidden=true;
  if(window.SCIslands)document.querySelectorAll("#pvBody .pv-ov").forEach(ov=>{try{window.SCIslands.unmount(ov)}catch(_){}});$("pvBody").innerHTML="";document.body.style.overflow="";renderNotes()}
// annotations placées en fraction de la page (même rendu sur iPhone et sur PC). v45 : zones de texte déplaçables et
// redimensionnables (× pour supprimer), traits libres au stylo et au surligneur ({t:"ink", pts:[[x,y]…], c, w, hl}), gomme.
const pct=v=>(Math.round(v*10000)/100)+"%";
const PV_COL={hl:["#FFD400","#7CE07C","#6EC6FF","#FF8AD0","#FFA94D"],pen:["#1C1A17","#D62828","#1D4ED8","#2F7A3A","#7C3AED"]};
const pvPen=k=>{const u=(data.ui.pvPen=data.ui.pvPen||{});return u[k]=u[k]||{c:PV_COL[k][0],s:k==="hl"?4:3}};
const pvW=(k,s)=>k==="hl"?.008+s*.005:.0015+s*.0012; // épaisseur en fraction de la largeur de la page (réglage 1 à 10)
const pvRatio=w=>{const m=String(w.style.aspectRatio||"1 / 1.4").split("/").map(Number);return m[1]/m[0]||1.4};
const pvPath=(pts,r)=>pts.map((p,i)=>(i?"L":"M")+(p[0]*1000).toFixed(1)+" "+(p[1]*1000*r).toFixed(1)).join(" ")+(pts.length===1?" l0.1 0":"");
// v65 (#3) : calque dessiné par React (PdfView.tsx) ; la zone de texte qui a le focus est gardée, les autres reprennent le texte enregistré
const pvVM=(a,r)=>a.t==="ink"&&Array.isArray(a.pts)&&a.pts.length?{id:a.id,t:"ink",cls:a.hl?"ink-hl":"ink-pen",d:pvPath(a.pts,r),stroke:/^#[0-9a-f]{6}$/i.test(a.c||"")?a.c:"#1C1A17",sw:((a.w||.004)*1000).toFixed(1)}
  :a.t==="hl"?{id:a.id,t:"hl",style:{left:pct(a.x),top:pct(a.y),width:pct(a.w),height:pct(a.h)}}
  :a.t==="text"?{id:a.id,t:"text",on:pv.sel===a.id,style:{left:pct(a.x),top:pct(a.y),width:pct(a.w||.4),...(a.h?{height:pct(a.h)}:{})},txt:a.txt||""}:null;
function pvOverlay(w){const ov=w.querySelector(".pv-ov"),pg=+w.dataset.pg,act=document.activeElement,keep=act&&ov.contains(act)?act.closest("[data-ann]"):null,r=pvRatio(w);
  if(shIsl("pvOverlay")){try{window.SCIslands.pvOverlay(ov,{anns:pvAnns(pv.note,pg).map(a=>pvVM(a,r)).filter(Boolean),viewBox:`0 0 1000 ${(1000*r).toFixed(1)}`,grip:GRIP,i18n:agI18n()});
    ov.querySelectorAll(".pv-txt textarea").forEach(t=>{if(t!==act){const a=PA().find(x=>x.id===t.parentElement.dataset.ann),v=a&&a.txt||"";if(t.value!==v)t.value=v}pvGrow(t)});return}
    catch(e){reportErr("island pvOverlay: "+(e&&e.message));try{window.SCIslands.unmount(ov)}catch(_){}}}
  ov.querySelectorAll("[data-ann]").forEach(el=>{if(el!==keep)el.remove()});
  let svg=ov.querySelector("svg.pv-ink");if(!svg){ov.insertAdjacentHTML("afterbegin",`<svg class="pv-ink" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"></svg>`);svg=ov.querySelector("svg.pv-ink")}
  svg.setAttribute("viewBox",`0 0 1000 ${(1000*r).toFixed(1)}`);
  for(const a of pvAnns(pv.note,pg)){if(keep&&keep.dataset.ann===a.id)continue;
    if(a.t==="ink"&&Array.isArray(a.pts)&&a.pts.length)svg.insertAdjacentHTML("beforeend",`<path data-ann="${a.id}" class="${a.hl?"ink-hl":"ink-pen"}" d="${pvPath(a.pts,r)}" stroke="${esc(/^#[0-9a-f]{6}$/i.test(a.c||"")?a.c:"#1C1A17")}" stroke-width="${((a.w||.004)*1000).toFixed(1)}"/>`);
    else if(a.t==="hl")ov.insertAdjacentHTML("beforeend",`<button type="button" class="pv-hl" data-ann="${a.id}" style="left:${pct(a.x)};top:${pct(a.y)};width:${pct(a.w)};height:${pct(a.h)}" aria-label="${L("Surlignage")}"></button>`);
    else if(a.t==="text")ov.insertAdjacentHTML("beforeend",`<div class="pv-txt${pv.sel===a.id?" pv-on":""}" data-ann="${a.id}" style="left:${pct(a.x)};top:${pct(a.y)};width:${pct(a.w||.4)}${a.h?`;height:${pct(a.h)}`:""}"><textarea rows="1" class="notr" aria-label="${L("Texte sur le PDF")}" placeholder="${L("Écris ici…")}">${esc(a.txt||"")}</textarea><button type="button" class="pv-txt-x" data-pvdel="${a.id}" aria-label="${L("Supprimer ce texte")}">${IC("close")}</button><span class="pv-txt-mv" data-pvmv="${a.id}" title="${L("Déplacer")}" aria-hidden="true">${GRIP}</span><span class="pv-txt-rs" data-pvrs="${a.id}" title="${L("Agrandir ou rétrécir")}" aria-hidden="true"></span></div>`)}
  ov.querySelectorAll(".pv-txt textarea").forEach(pvGrow)}
const pvGrow=t=>{t.style.height="auto";const box=t.parentElement,h=box&&box.style.height?box.clientHeight:0;t.style.height=Math.max(t.scrollHeight,h)+"px"};
function pvRefresh(){if(!pv.note||$("pdfv").hidden)return;if(!noteFind(pv.note)){pvClose();return}document.querySelectorAll("#pvBody .pv-page").forEach(pvOverlay);pvUndoBtn()}
const PV_HINT={text:"Touche la page à l'endroit où tu veux écrire. Tu restes en mode Texte jusqu'à ce que tu changes d'outil.",hl:"Fais glisser ton doigt (ou la souris) sur ce que tu veux surligner.",pen:"Écris ou dessine au doigt, au stylet ou à la souris.",erase:"Passe sur un trait, un surlignage ou une zone de texte pour l'effacer.",read:""};
function pvTool(t){if(t==="notes"){const op=$("pvNotes").hidden;$("pvNotes").hidden=!op;document.querySelector('[data-pvt="notes"]').setAttribute("aria-pressed",op);if(op&&matchMedia("(min-width:900px)").matches)$("pvNoteTxt").focus();return}
  pv.tool=t;$("pdfv").dataset.tool=t;document.querySelectorAll("[data-pvt]").forEach(b=>{if(b.dataset.pvt!=="notes")b.setAttribute("aria-pressed",b.dataset.pvt===t)});
  const hint=t==="read"&&pv.scan?"Ce PDF n'a pas de texte sélectionnable : rien ne peut y être copié.":PV_HINT[t];
  const h=$("pvHint");h.hidden=!hint;h.textContent=L(hint||"");pvOpts()}
// couleurs et épaisseur du surligneur et du stylo (gardées sur l'appareil)
const pvDot=(k,st)=>({"--d":Math.round(pvW(k,st.s)*360)+"px","--sw":st.c,...(k==="hl"?{opacity:.55}:{})});
function pvOpts(){const o=$("pvOpts"),k=pv.tool==="hl"||pv.tool==="pen"?pv.tool:null;o.hidden=!k;if(!k)return;const st=pvPen(k);
  if(shIsl("pvOpts")){try{window.SCIslands.pvOpts(o,{cols:PV_COL[k],cur:st.c,size:st.s,dot:pvDot(k,st),i18n:agI18n()});const sz=$("pvSize");if(sz&&document.activeElement!==sz&&+sz.value!==st.s)sz.value=st.s;return}
    catch(e){reportErr("island pvOpts: "+(e&&e.message));try{window.SCIslands.unmount(o)}catch(_){}}}
  o.innerHTML=`<div class="pv-sw" role="group" aria-label="${L("Couleur")}">${PV_COL[k].map(c=>`<button type="button" data-pvc="${c}" style="--sw:${c}" aria-pressed="${st.c===c}" aria-label="${L("Couleur")} ${c}"></button>`).join("")}</div>
    <label class="pv-size"><span>${L("Épaisseur")}</span><input type="range" id="pvSize" min="1" max="10" step="1" value="${st.s}" aria-label="${L("Épaisseur")}"><i class="pv-dot" style="--d:${Math.round(pvW(k,st.s)*360)}px;--sw:${st.c}${k==="hl"?";opacity:.55":""}"></i></label>`}
$("pvOpts").addEventListener("click",e=>{const b=e.target.closest("[data-pvc]");if(!b)return;const k=pv.tool;if(!PV_COL[k])return;pvPen(k).c=b.dataset.pvc;saveUI();pvOpts()});
$("pvOpts").addEventListener("input",e=>{if(e.target.id!=="pvSize")return;const k=pv.tool;if(!PV_COL[k])return;pvPen(k).s=+e.target.value;saveUI();if(shIsl("pvOpts")){pvOpts();return}
  const d=$("pvOpts").querySelector(".pv-dot");if(d)d.style.setProperty("--d",Math.round(pvW(k,+e.target.value)*360)+"px")});
document.querySelector(".pv-tools").addEventListener("click",e=>{if(e.target.closest("#pvUndo")){pvUndo();return}const b=e.target.closest("[data-pvt]");if(b)pvTool(b.dataset.pvt)});
$("pvNotesClose").addEventListener("click",()=>pvTool("notes"));
$("pvBack").addEventListener("click",pvClose);
$("pvMore").innerHTML=MORE;
$("pvMore").addEventListener("click",()=>{const n=noteFind(pv.note);if(!n)return;
  openActions(n.title||L("PDF"),[{l:"Partager",fn:pvShare},{l:"Ranger dans un dossier",fn:()=>openActions(L("Ranger dans"),nfChoices(noteDirOf(n),null,fid=>{if(fid)n.folder=fid;else delete n.folder;n.upd=Date.now();save();toast(fid?`${L("Rangée dans")} « ${nfOf(fid).name} »`:"Rangée dans Notes")}))},
    {l:"Supprimer ce PDF",danger:true,fn:()=>{const id=n.id;pvClose();undoable("PDF supprimé",[id],()=>{tomb(id);data.notes=NT().filter(x=>x!==n)},{after:renderNotes,later:()=>{if(!noteFind(id))npDropAll(n)}})}}])});
// v74.5 (demande de Sid) : « Partager » le PDF ouvert ; le fichier déjà chargé à l'ouverture (pv.blob) est partagé tout de suite,
// pendant le toucher (sinon iOS refuse le partage) ; il n'est accessible qu'une fois le PDF ouvert, donc déverrouillé
async function pvShare(){const n=noteFind(pv.note);if(!n)return;
  try{await fileShare(pv.blob&&pv.blobNote===n.id?pv.blob:await pdfBlob(n),n.title||(n.pdf&&n.pdf.name)||"")}catch(ex){toast(ex instanceof TypeError?"Pas de connexion internet":L("PDF introuvable sur cet appareil et en ligne"))}}
// titre et notes liées au PDF (texte simple, enregistré au fur et à mesure)
$("pvTitle").addEventListener("input",()=>{const n=noteFind(pv.note);if(!n)return;n.title=$("pvTitle").value.slice(0,120);n.upd=Date.now();msSaveSoon()});
$("pvNoteTxt").addEventListener("input",()=>{const n=noteFind(pv.note);if(!n)return;n.body=$("pvNoteTxt").value;n.html=rtFromText(n.body);n.upd=Date.now();msSaveSoon()});
// zones de texte : enregistrées pendant la saisie ; une zone laissée vide disparaît
let pvTxtT=null,pvTxtEl=null;
function pvFlushTxt(){clearTimeout(pvTxtT);const el=pvTxtEl;pvTxtEl=null;if(!el)return;const a=PA().find(x=>x.id===el.closest("[data-ann]").dataset.ann);if(!a)return;
  const v=el.value.slice(0,2000);if(a.txt!==v){a.txt=v;a.upd=Date.now();save()}}
$("pvBody").addEventListener("input",e=>{const ta=e.target.closest(".pv-txt textarea");if(!ta)return;pvGrow(ta);pvTxtEl=ta;clearTimeout(pvTxtT);pvTxtT=setTimeout(pvFlushTxt,500)});
$("pvBody").addEventListener("focusin",e=>{const t=e.target.closest(".pv-txt");if(t)pvSelect(t.dataset.ann)});
$("pvBody").addEventListener("focusout",e=>{const ta=e.target.closest(".pv-txt textarea");if(!ta)return;pvTxtEl=ta;pvFlushTxt();
  if(!ta.value.trim()){const id=ta.closest("[data-ann]").dataset.ann;setTimeout(()=>{if(document.activeElement===ta)return;const a=PA().find(x=>x.id===id);if(a&&!String(a.txt||"").trim()){tomb(id);data.pdfAnns=PA().filter(x=>x!==a);save();pvRefresh()}},150)}});
function pvSelect(id){pv.sel=id||null;if(shIsl("pvOverlay")){if(!$("pdfv").hidden)document.querySelectorAll("#pvBody .pv-page").forEach(pvOverlay);return}document.querySelectorAll("#pvBody .pv-txt").forEach(t=>t.classList.toggle("pv-on",t.dataset.ann===pv.sel))}
function pvDel(id,msg){const a=PA().find(x=>x.id===id);if(!a)return;if(pv.sel===id)pv.sel=null;pvHistDel([a]);undoable(msg,[id],()=>{tomb(id);data.pdfAnns=PA().filter(x=>x!==a)},{after:pvRefresh})}
const PV_DELMSG={text:"Texte supprimé",hl:"Surlignage supprimé",ink:"Trait supprimé"};
// les poignées des zones de texte ne prennent pas le focus (sinon la zone se ferme avant le clic)
$("pvBody").addEventListener("mousedown",e=>{if(e.target.closest(".pv-txt-x,.pv-txt-mv,.pv-txt-rs"))e.preventDefault()});
$("pvBody").addEventListener("click",e=>{
  const d=e.target.closest("[data-pvdel]");if(d){pvDel(d.dataset.pvdel,"Texte supprimé");return}
  if(e.target.closest(".pv-txt-mv,.pv-txt-rs"))return;
  if(pv.tool==="read"){const hl=e.target.closest(".pv-hl,path[data-ann]");
    if(hl){const a=PA().find(x=>x.id===hl.dataset.ann);if(!a)return;pv.sel=a.id;openActions(L(a.t==="hl"||a.hl?"Surlignage":"Trait"),[{l:a.t==="hl"||a.hl?"Supprimer le surlignage":"Supprimer le trait",danger:true,fn:()=>pvDel(a.id,PV_DELMSG[a.t==="ink"&&!a.hl?"ink":a.t==="ink"?"hl":a.t])}]);return}
    if(!e.target.closest(".pv-txt"))pvSelect(null);return}
  if(pv.tool!=="text"||e.target.closest(".pv-txt"))return;const ov=e.target.closest(".pv-ov");if(!ov)return;
  const r=ov.getBoundingClientRect(),x=Math.min(.75,Math.max(0,(e.clientX-r.left)/r.width)),y=Math.min(.97,Math.max(0,(e.clientY-r.top)/r.height));
  const a={id:uid(),note:pv.note,page:+ov.dataset.pg,t:"text",x,y,w:Math.min(.45,1-x),txt:"",upd:Date.now()};PA().push(a);pv.hist.push({k:"add",id:a.id});save();pvUndoBtn();pv.sel=a.id;pvOverlay(ov.closest(".pv-page"));
  const ta=ov.querySelector(`[data-ann="${a.id}"] textarea`);if(ta)ta.focus()}); // v45 : on reste en mode Texte
// déplacer / redimensionner une zone de texte (poignées ⠿ et coin bas droit)
$("pvBody").addEventListener("pointerdown",e=>{const h=e.target.closest("[data-pvmv],[data-pvrs]");if(!h)return;e.preventDefault();e.stopPropagation();
  const box=h.closest(".pv-txt"),ov=box.closest(".pv-ov"),a=PA().find(x=>x.id===box.dataset.ann);if(!a)return;pvSelect(a.id);
  const r=ov.getBoundingClientRect(),mv=!!h.dataset.pvmv,x0=e.clientX,y0=e.clientY,s={x:a.x,y:a.y,w:a.w||.4,h:a.h||box.offsetHeight/r.height},prev={x:a.x,y:a.y,w:a.w,h:a.h};
  try{h.setPointerCapture(e.pointerId)}catch(_){}
  const move=ev=>{const dx=(ev.clientX-x0)/r.width,dy=(ev.clientY-y0)/r.height;
    if(mv){a.x=Math.min(1-s.w,Math.max(0,s.x+dx));a.y=Math.min(.98,Math.max(0,s.y+dy));box.style.left=pct(a.x);box.style.top=pct(a.y)}
    else{a.w=Math.min(1-a.x,Math.max(.08,s.w+dx));a.h=Math.min(1-a.y,Math.max(.025,s.h+dy));box.style.width=pct(a.w);box.style.height=pct(a.h);pvGrow(box.querySelector("textarea"))}};
  const up=()=>{h.removeEventListener("pointermove",move);h.removeEventListener("pointerup",up);h.removeEventListener("pointercancel",up);if(["x","y","w","h"].some(k=>a[k]!==prev[k])){pv.hist.push({k:"geo",id:a.id,prev});pvUndoBtn()}a.upd=Date.now();save()};
  h.addEventListener("pointermove",move);h.addEventListener("pointerup",up);h.addEventListener("pointercancel",up)},true);
// stylo, surligneur (trait libre) et gomme : on glisse sur la page (elle ne défile pas pendant ce temps)
const pvPt=(r,ev)=>[Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(ev.clientY-r.top)/r.height))];
$("pvBody").addEventListener("pointerdown",e=>{if(!["hl","pen","erase"].includes(pv.tool)||e.target.closest(".pv-txt"))return;const ov=e.target.closest(".pv-ov");if(!ov)return;e.preventDefault();
  const w=ov.closest(".pv-page"),r=ov.getBoundingClientRect(),rat=pvRatio(w);try{ov.setPointerCapture(e.pointerId)}catch(_){}
  if(pv.tool==="erase"){pv.draw={erase:true,ov,r,rat,hit:new Set()};pvErase(e);return}
  const k=pv.tool,st=pvPen(k),svg=ov.querySelector("svg.pv-ink"),el=document.createElementNS("http://www.w3.org/2000/svg","path");
  el.setAttribute("class",k==="hl"?"ink-hl":"ink-pen");el.setAttribute("stroke",st.c);el.setAttribute("stroke-width",(pvW(k,st.s)*1000).toFixed(1));svg.appendChild(el);
  pv.draw={ov,r,rat,el,k,c:st.c,w:pvW(k,st.s),pts:[pvPt(r,e)]};el.setAttribute("d",pvPath(pv.draw.pts,rat))});
function pvErase(ev){const d=pv.draw,[x,y]=pvPt(d.r,ev),pg=+d.ov.dataset.pg,rad=.018;
  for(const a of pvAnns(pv.note,pg)){if(d.hit.has(a.id))continue;let hit=false;
    if(a.t==="ink")hit=(a.pts||[]).some(p=>Math.hypot(p[0]-x,(p[1]-y)*d.rat)<rad+(a.w||0)/2);
    else if(a.t==="hl")hit=x>=a.x-rad&&x<=a.x+a.w+rad&&y>=a.y-rad&&y<=a.y+a.h+rad;
    else if(a.t==="text"){const el=d.ov.querySelector(`.pv-txt[data-ann="${a.id}"]`),hh=el?el.offsetHeight/d.r.height:(a.h||.04);hit=x>=a.x&&x<=a.x+(a.w||.4)&&y>=a.y&&y<=a.y+hh}
    if(hit){d.hit.add(a.id);d.ov.querySelectorAll(`[data-ann="${a.id}"]`).forEach(el=>el.classList.add("pv-gone"))}}}
$("pvBody").addEventListener("pointermove",e=>{const d=pv.draw;if(!d)return;if(d.erase){pvErase(e);return}
  const p=pvPt(d.r,e),l=d.pts[d.pts.length-1];if(Math.hypot(p[0]-l[0],(p[1]-l[1])*d.rat)<.003)return;d.pts.push(p);d.el.setAttribute("d",pvPath(d.pts,d.rat))});
const pvDrawEnd=()=>{const d=pv.draw;if(!d)return;pv.draw=null;
  if(d.erase){const ids=[...d.hit];if(!ids.length)return;const gone=PA().filter(a=>ids.includes(a.id));pvHistDel(gone);
    undoable(ids.length>1?"Éléments effacés":"Élément effacé",ids,()=>{ids.forEach(tomb);data.pdfAnns=PA().filter(a=>!gone.includes(a))},{after:pvRefresh});return}
  d.el.remove();if(d.pts.length>1200)d.pts=d.pts.filter((_,i)=>i%2===0);
  const r4=v=>Math.round(v*10000)/10000;
  const nid=uid();PA().push({id:nid,note:pv.note,page:+d.ov.dataset.pg,t:"ink",hl:d.k==="hl",c:d.c,w:r4(d.w),pts:d.pts.map(p=>[r4(p[0]),r4(p[1])]),upd:Date.now()});pv.hist.push({k:"add",id:nid});save();pvOverlay(d.ov.closest(".pv-page"));pvUndoBtn()};
$("pvBody").addEventListener("pointerup",pvDrawEnd);$("pvBody").addEventListener("pointercancel",pvDrawEnd);
// clavier : Échap ferme ; Suppr / Retour arrière efface la zone de texte sélectionnée (vide ou pas en cours d'écriture)
addEventListener("keydown",e=>{if($("pdfv").hidden||!$("actSheet").hidden)return;
  if(e.key==="Escape"&&!e.target.closest(".pv-txt")){pvClose();return}
  if((e.key==="Delete"||e.key==="Backspace")&&pv.sel){const ta=e.target.closest&&e.target.closest(".pv-txt textarea");
    if(ta&&ta.value)return;e.preventDefault();const id=pv.sel,a=PA().find(x=>x.id===id);if(!a)return;if(ta)ta.blur();pvDel(id,PV_DELMSG[a.t==="ink"&&a.hl?"hl":a.t])}});
$("notePhotos").addEventListener("click",async e=>{const b=e.target.closest("[data-np]");if(!b)return;const u=await npGet(b.dataset.np);if(!u)return;
  lbCur=b.dataset.np;$("lbImg").src=u;$("lightbox").hidden=false;const d=$("lbDel");d.classList.remove("armed");d.textContent=L("Supprimer la photo")});
$("lbClose").addEventListener("click",()=>{$("lightbox").hidden=true;lbCur=null});
$("lightbox").addEventListener("click",e=>{if(e.target.id==="lightbox"){$("lightbox").hidden=true;lbCur=null}});
$("lbDel").addEventListener("click",e=>{const b=e.currentTarget,n=noteFind(noteOpenId);if(!n||!lbCur)return;
  if(!b.classList.contains("armed")){b.classList.add("armed");b.textContent=L("Confirmer la suppression");return}
  const id=lbCur;n.photos=(n.photos||[]).filter(p=>p.id!==id);n.upd=Date.now();save();idb.del(npKey(id));npCache.delete(id);stor("DELETE","documents/"+npPath(id)).catch(()=>{});
  $("lightbox").hidden=true;lbCur=null;renderNotePhotos(n);toast("Photo supprimée")});
const npDropAll=n=>{(n&&n.photos||[]).forEach(p=>{idb.del(npKey(p.id));npCache.delete(p.id);stor("DELETE","documents/"+npPath(p.id)).catch(()=>{})});
  if(n&&n.pdf){idb.del(pdfKey(n.id));stor("DELETE","documents/"+pdfPath(n.id)).catch(()=>{});(data.pdfAnns||[]).filter(a=>a.note===n.id).forEach(a=>tomb(a.id));data.pdfAnns=(data.pdfAnns||[]).filter(a=>a.note!==n.id);save()}};
async function nsLoad(){
  if(!nsKey)return;const k=nsKey,m=new Map();
  for(const n of NT()){if(!n.secret||n.vid!==nsVid)continue;const o=nsPlain.get(n.id);
    if(o&&o._iv===n.iv){m.set(n.id,o);continue}
    try{m.set(n.id,{...await decJ(k,n),_iv:n.iv})}catch(e){}}
  if(k===nsKey)nsPlain=m;
}
async function nsTry(code){
  try{const v=data.noteVault,key=await vOpen(v,code,"notes");nsKey=key;nsVid=v.id;await nsLoad();return true}
  catch(e){return false}
}
// ouvre les notes secrètes : crée le code la première fois, sinon le demande
async function nsUnlock(){
  if(nsKey)return true;
  if(!nsOn()){
    const code=await askPin({mode:"new",head:"Notes secrètes",sub:"Choisis le code de tes notes secrètes (5 chiffres). Il les ouvre sur cet appareil."});
    if(!code)return false;
    const mk=await mkNeed();if(!mk)return false;
    const n=await v2Make(mk,"sidnote-notes");data.noteVault=n.v;await mkWrap("notes",code,mk);
    nsKey=n.key;nsVid=n.v.id;nsPlain=new Map();save();toast("Code enregistré");return true}
  const v=data.noteVault;
  if(isV2(v)&&!mkHas("notes")){const code=await devSetup("notes","Notes secrètes");return !!code&&await nsTry(code)}
  let code=await askPin({mode:"unlock",ctx:"notes",head:"Notes secrètes",sub:"Entre le code de tes notes secrètes.",verify:nsTry,forgot:nsReset,rec:isV2(v)?null:v.rec,phrase:isV2(v)});
  if(code==="forgot"){code=await devSetup("notes","Notes secrètes",true);if(code&&!(await nsTry(code)))code=null}
  if(code&&nsKey&&!isV2(v)){const nk=await v2Upgrade(code,nsKey);if(nk){nsKey=nk;nsVid=data.noteVault.id;await nsLoad()}}
  return !!code&&!!nsKey;
}
function nsLock(){
  if(notePend&&noteOpenId){const n=noteFind(noteOpenId);if(n&&n.secret)noteFlush()} // la dernière frappe est enregistrée (clé déjà capturée)
  nsKey=null;nsVid=null;nsPlain=new Map();renderNotes();
}
function nsReset(){
  NT().filter(n=>n.secret).forEach(n=>tomb(n.id));data.notes=NT().filter(n=>!n.secret);data.noteVault=null;
  nsKey=null;nsVid=null;nsPlain=new Map();save();renderNotes();toast("Notes secrètes effacées");
}


// T16 C : accès clavier aux sélecteurs natifs de fichiers ; aucun changement d'import.
for(const id of ["pdfNew","notePhotoBtn"]){$(id).addEventListener("keydown",e=>{if(e.target!==e.currentTarget||!["Enter"," "].includes(e.key))return;e.preventDefault();$(id).querySelector("input[type=file]").click()})}

// Hauteur visuelle du titre ; Entrée garde son action historique vers le corps.
function noteTitleGrow(){const e=$("noteTitle");e.style.height="auto";e.style.height=Math.min(97,Math.max(48,e.scrollHeight+3))+"px"}
$("noteTitle").addEventListener("input",()=>{$("noteTitle").value=$("noteTitle").value.replace(/[\r\n]/g,"");noteTitleGrow()},true);

/* ---------- v78 : « Exporter en PDF » une note (texte mis en forme ; générateur pur notePdf de 29b, lot P1 Codex) ---------- */
// La note est convertie en blocs simples (titres, paragraphes, listes, gras/italique) ; les photos ne sont pas incluses (le pied le dit).
// Note secrète : seulement déverrouillée, et après confirmation (le PDF n'est pas protégé). Rien n'est envoyé à un serveur.
function noteBlocks(v){const t=document.createElement("template");t.innerHTML=v.html?rtClean(v.html):rtFromText(v.body);const out=[];
  const runs=(node,st)=>{const r=[];const go=(n,s)=>{for(const c of n.childNodes){if(c.nodeType===3){const x=c.nodeValue.replace(/\s+/g," ");if(x)r.push({text:x,...(s.b?{b:true}:{}),...(s.i?{i:true}:{})})}
      else if(c.nodeType===1){const tg=c.tagName;if(tg==="BR"){r.push({text:"\n"});continue}go(c,{b:s.b||tg==="B"||tg==="STRONG",i:s.i||tg==="I"||tg==="EM"})}}};go(node,st||{});
    // fusion des morceaux voisins de même style, espaces de bord nettoyés
    const m=[];for(const x of r){const l=m[m.length-1];if(l&&!!l.b===!!x.b&&!!l.i===!!x.i&&x.text!=="\n"&&l.text!=="\n")l.text+=x.text;else m.push({...x})}
    if(m.length){m[0].text=m[0].text.replace(/^ +/,"");m[m.length-1].text=m[m.length-1].text.replace(/ +$/,"")}return m.filter(x=>x.text!=="")};
  const block=el=>{const tg=el.tagName;
    if(tg==="H2"||tg==="H3"){out.push({t:"h",runs:runs(el)});return}
    if(tg==="UL"||tg==="OL"){let k=0;const chk=el.classList.contains("chk");for(const li of el.children){if(li.tagName!=="LI")continue;k++;const rr=runs(li);
        if(chk)rr.unshift({text:li.getAttribute("data-c")==="1"?"[x] ":"[ ] "});out.push({t:tg==="OL"?"oli":"li",n:k,runs:rr})}return}
    if(tg==="HR"){out.push({t:"hr",runs:[]});return}
    if(tg==="BLOCKQUOTE"||tg==="DIV"||tg==="P"){if([...el.children].some(c=>/^(UL|OL|H2|H3|DIV|P|BLOCKQUOTE|HR)$/.test(c.tagName))){for(const c of el.childNodes){if(c.nodeType===1)block(c);else if(c.nodeType===3&&c.nodeValue.trim())out.push({t:"p",runs:[{text:c.nodeValue.trim()}]})}return}
      out.push({t:"p",runs:runs(el)});return}
    out.push({t:"p",runs:runs({childNodes:[el]})})};
  for(const c of t.content.childNodes){if(c.nodeType===1)block(c);else if(c.nodeType===3&&c.nodeValue.trim())out.push({t:"p",runs:[{text:c.nodeValue.trim()}]})}
  return out}
const notePdfName=s=>(String(s||"").replace(/[\\/:*?"<>|\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim().slice(0,60)||L("Note"))+".pdf";
let npdfOk=false;
// renvoie true seulement si le PDF a été partagé ou son téléchargement lancé (revue Codex)
async function noteExportPdf(n){n=n||noteFind(noteOpenId);if(!n)return false;if(n.id===noteOpenId&&typeof noteFlush==="function")await noteFlush();
  const v=noteView(n);if(!v){toast("Déverrouille d'abord la note");return false}
  if(n.secret&&!npdfOk){openActions(L("Cette note est secrète : le PDF ne sera pas protégé par ton code."),[{l:"Exporter quand même",fn:()=>{npdfOk=true;noteExportPdf(n).finally(()=>{npdfOk=false})}}]);return false}
  if(typeof notePdf!=="function"){toast("L'export PDF n'est pas disponible dans cette version.");return false}
  const title=String(v.title||"").trim()||String(v.body||"").trim().split("\n")[0]||L("Note");
  let bytes;try{bytes=notePdf({title,date:new Date(n.upd||Date.now()).toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"long",year:"numeric"}),
      blocks:noteBlocks(v),locale:LANG==="en"?"en":"fr",photosOmitted:!!((n.photos||[]).length)})}
  catch(e){reportErr("notePdf: "+(e&&e.message));toast("Création du PDF impossible");return false}
  const file=new File([bytes],notePdfName(title),{type:"application/pdf"});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title});return true}}
  catch(e){if(e&&e.name==="AbortError")return false}
  const u=URL.createObjectURL(file),a=document.createElement("a");a.href=u;a.download=file.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast("PDF enregistré");return true}
$("notePdf").addEventListener("click",()=>noteExportPdf());

/* v78 — Pure note PDF writer. No DOM, network, external dependency or data write.
 * Helvetica advances (1/1000 em) from Adobe AFM distributed in foliojs/pdfkit/lib/font/data/.
 * AFM notice: Copyright (c) 1985, 1987, 1989, 1990, 1997 Adobe Systems Incorporated. All Rights Reserved.
 * Glyph names mapped via the Adobe Glyph List. Only numeric metric facts are included, not font programs.
 * Sources and limits: docs/refonte/relais-codex-13.md.
 */
const NOTE_PDF_WIDTHS=[[556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,556,556,556,222,556,333,1000,556,556,333,1000,667,333,1000,556,611,556,556,222,222,333,333,350,556,1000,556,1000,500,333,944,556,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,556,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,611,556,611,278,556,500,1000,556,556,333,1000,667,333,1000,611,611,611,611,278,278,500,500,350,556,1000,611,1000,556,333,944,611,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,611,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556],[556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,556,278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,556,556,556,222,556,333,1000,556,556,333,1000,667,333,1000,556,611,556,556,222,222,333,333,350,556,1000,556,1000,500,333,944,556,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,556,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,611,278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,611,556,611,278,556,500,1000,556,556,333,1000,667,333,1000,611,611,611,611,278,278,500,500,350,556,1000,611,1000,556,333,944,611,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,611,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556]];
/** @param {any} input @returns {Uint8Array} */
function notePdf(input){
  const locale=input&&input.locale==='en'?'en':'fr',en=locale==='en';
  const error=(large=false)=>{throw Object.assign(new Error(large?(en?'This note is too large to export as a PDF.':"Cette note est trop volumineuse pour l'export PDF."):(en?'The note content cannot be exported.':"Le contenu de la note ne peut pas être exporté.")),{code:large?'note_pdf_too_large':'note_pdf_invalid'})};
  if(!input||!Array.isArray(input.blocks)||input.blocks.length>5000)return error(!!input&&Array.isArray(input.blocks));
  if(input.photosOmitted!==undefined&&typeof input.photosOmitted!=='boolean'||input.locale!==undefined&&!['fr','en'].includes(input.locale))return error();
  const extras=[0x20ac,0,0x201a,0x192,0x201e,0x2026,0x2020,0x2021,0x2c6,0x2030,0x160,0x2039,0x152,0,0x17d,0,0,0x2018,0x2019,0x201c,0x201d,0x2022,0x2013,0x2014,0x2dc,0x2122,0x161,0x203a,0x153,0,0x17e,0x178];
  const enc=new Map(extras.flatMap((v,i)=>v?[[v,128+i]]:[]));
  const byte=ch=>{const c=ch.codePointAt(0);return c>=32&&c<=126||c>=160&&c<=255?c:enc.get(c)};
  let total=0;
  const clean=value=>{if(typeof value!=='string')return error();total+=value.length;if(total>250000)return error(true);
    let out='';for(const ch of value.normalize('NFC').replace(/\r\n?/g,'\n').replace(/\t/g,'    ').replace(/\u202f/g,'\u00a0')){
      if(ch==='\n')out+=ch;else if(ch==='\u200d'||ch==='\ufe0f')continue;else out+=byte(ch)!==undefined?ch:'?'}return out};
  const title=clean(input.title==null?'':input.title);if(title.length>2000)return error(true);
  const date=clean(input.date==null?'':input.date);if(date.length>200)return error(true);
  const W=595.2756,H=841.8898,M=56.6929,contentWidth=W-2*M;
  const width=(s,f,size)=>Array.from(s).reduce((sum,ch)=>sum+(NOTE_PDF_WIDTHS[f][byte(ch)]||0)*size/1000,0);
  const hex=s=>Array.from(s,ch=>byte(ch).toString(16).padStart(2,'0')).join('');
  const utf16=s=>{let h='feff';for(let i=0;i<s.length;i++)h+=s.charCodeAt(i).toString(16).padStart(4,'0');return '<'+h+'>'};
  const num=n=>Number(n.toFixed(3)).toString();
  const streams=[''];let page=0,y=H-M;
  const put=s=>{streams[page]+=s+'\n'};
  const space=h=>{if(y-h<M){if(streams.length>=500)return error(true);streams.push('');page++;y=H-M}};
  const text=(s,x,baseline,font,size)=>{if(s)put(`BT /F${font+1} ${num(size)} Tf 1 0 0 1 ${num(x)} ${num(baseline)} Tm <${hex(s)}> Tj ET`)};
  function wrap(runs,limit,size){const chars=[];for(const r of runs)for(const ch of r.text)chars.push({ch,font:(r.b?1:0)+(r.i?2:0)});
    const tokens=[];for(const c of chars){const type=c.ch==='\n'?'nl':c.ch===' '?'space':'word',last=tokens[tokens.length-1];if(type!=='nl'&&last&&last.type===type)last.chars.push(c);else tokens.push({type,chars:[c]})}
    const result=[];let line=[],used=0,pending=[];
    const measure=a=>a.reduce((s,c)=>s+width(c.ch,c.font,size),0);
    const emit=()=>{result.push(line);line=[];used=0;pending=[]};
    for(const t of tokens){if(t.type==='nl'){emit();continue}if(t.type==='space'){pending=t.chars;continue}
      const w=measure(t.chars),p=line.length?measure(pending):0;
      if(line.length&&used+p+w>limit)emit();
      if(line.length&&pending.length){line.push(...pending);used+=p}pending=[];
      // Long URLs/words wrap by glyph, never overflow the margin.
      for(const c of t.chars){const cw=width(c.ch,c.font,size);if(line.length&&used+cw>limit)emit();line.push(c);used+=cw}
    }
    if(line.length||!result.length)result.push(line);return result
  }
  function draw(runs,size,lineHeight,indent=0,prefix=''){
    const lines=wrap(runs,contentWidth-indent,size);
    lines.forEach((line,i)=>{space(lineHeight);const base=y-size;let x=M+indent;
      if(i===0&&prefix)text(prefix,M,base,0,size);
      let segment='',font=-1;
      const flush=()=>{if(segment){text(segment,x,base,font,size);x+=width(segment,font,size);segment=''}};
      for(const c of line){if(font!==c.font){flush();font=c.font}segment+=c.ch}flush();y-=lineHeight})
  }
  if(title){draw([{text:title,b:true}],20,26);y-=7}
  if(date){draw([{text:date}],10,14);y-=10}
  let ordinal=0;
  for(const block of input.blocks){
    if(!block||!['h','p','li','oli','hr'].includes(block.t)||block.runs!==undefined&&!Array.isArray(block.runs))return error();
    if(block.t==='hr'){space(14);put(`0.65 G 0.5 w ${num(M)} ${num(y-6)} m ${num(W-M)} ${num(y-6)} l S 0 G`);y-=14;ordinal=0;continue}
    if((block.runs||[]).length>5000)return error(true);
    const runs=(block.runs||[]).map(r=>{if(!r||typeof r.text!=='string'||r.b!==undefined&&typeof r.b!=='boolean'||r.i!==undefined&&typeof r.i!=='boolean')return error();return {text:clean(r.text),b:block.t==='h'||!!r.b,i:!!r.i}});
    const size=block.t==='h'?15:11,lineHeight=block.t==='h'?21:16;let prefix='',indent=0;
    if(block.t==='li')prefix='• ';
    if(block.t==='oli'){if(block.n!==undefined&&(!Number.isInteger(block.n)||Math.abs(block.n)>999999))return error();ordinal=block.n===undefined?ordinal+1:block.n;prefix=ordinal+'. '}
    else ordinal=0;
    if(prefix)indent=Math.max(18,width(prefix,0,size)+5);
    if(block.t==='h'){space(lineHeight+6);y-=4}
    draw(runs,size,lineHeight,indent,prefix);y+=block.t==='li'||block.t==='oli'?-3:-7;
  }
  streams.forEach((s,i)=>{const footer="Sid'Compagnon · page "+(i+1)+' / '+streams.length+(input.photosOmitted?(en?' · Photos not included':' · Photos non incluses'):'');
    page=i;text(footer,(W-width(footer,0,8.5))/2,28.346,0,8.5)});
  // One explicit ToUnicode map shared by all four WinAnsi base fonts.
  const mappings=[];for(let b=32;b<256;b++){const u=b<127||b>=160?b:extras[b-128];if(u)mappings.push('<'+b.toString(16).padStart(2,'0')+'> <'+u.toString(16).padStart(4,'0')+'>')}
  let cmap='/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /SidNoteWinAnsi def\n/CMapType 2 def\n1 begincodespacerange\n<00> <FF>\nendcodespacerange\n';
  for(let i=0;i<mappings.length;i+=100){const group=mappings.slice(i,i+100);cmap+=group.length+' beginbfchar\n'+group.join('\n')+'\nendbfchar\n'}cmap+='endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend';
  const objects=[''],add=s=>{objects.push(s);return objects.length-1},catalog=add(''),pages=add('');
  const unicode=add(`<< /Length ${cmap.length} >>\nstream\n${cmap}\nendstream`);
  const fonts=['Helvetica','Helvetica-Bold','Helvetica-Oblique','Helvetica-BoldOblique'].map(name=>add(`<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding /ToUnicode ${unicode} 0 R >>`));
  const info=add(`<< /Title ${utf16(title)} /Producer ${utf16("Sid'Compagnon")} >>`),kids=[];
  for(const s of streams){const content=add(`<< /Length ${s.length} >>\nstream\n${s}endstream`);kids.push(add(`<< /Type /Page /Parent ${pages} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << ${fonts.map((f,i)=>'/F'+(i+1)+' '+f+' 0 R').join(' ')} >> >> /Contents ${content} 0 R >>`))}
  objects[catalog]=`<< /Type /Catalog /Pages ${pages} 0 R /Lang (${en?'en':'fr'}) >>`;objects[pages]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.map(n=>n+' 0 R').join(' ')}] >>`;
  let pdf='%PDF-1.4\n% Sid\'Note text export\n';const offsets=[0];
  for(let i=1;i<objects.length;i++){offsets.push(pdf.length);pdf+=i+' 0 obj\n'+objects[i]+'\nendobj\n'}const xref=pdf.length;
  pdf+='xref\n0 '+objects.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objects.length} /Root ${catalog} 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Uint8Array.from(pdf,c=>c.charCodeAt(0));
}

/* ---------- séances Focus de Sid’Note ----------
   v82 (demande de Sid) : la rubrique Projets est retirée (écran, onglet, liens). Les données restent pour ne rien perdre :
   data.noteProjects (synchronisé, gardé dans les sauvegardes sans être affiché) et le champ project des notes et des séances Focus.
   Les notes restent dans Notes et les séances Focus dans l'historique de Focus. */
const noteProjects=()=>data.noteProjects||(data.noteProjects=[]);
const focusSessions=()=>data.focusSessions||(data.focusSessions=[]);

function recordFocusSession(id,startAt,workMs){
  if(workMs<=0||focusSessions().some(s=>s.id===id))return;
  focusSessions().push({id,startAt,workMs,upd:Date.now()});
}

/* ---------- v87 : feuille de temps (Sid'Note → Temps) ----------
   Plan validé par Sid le 17 nov. 2026 : savoir et retracer combien de temps on a vraiment travaillé sur un projet.
   Données synchronisées (fusion : docs/v87/contrat-temps.md) :
   data.timeProjects = [{id, name, arch?, upd}]
   data.timeLog      = [{id, proj, start, end, manual?, src?:"focus", upd}]   (start / end en ms)
   data.timeRun      = {proj, start, upd, ack?}   arrêté = {proj:null, start:0, upd}
   Un seul chrono à la fois. Le chrono vit dans les données (il continue app fermée et passe d'un appareil à l'autre). */
const TP=()=>Array.isArray(data.timeProjects)?data.timeProjects:(data.timeProjects=[]);
const TL=()=>Array.isArray(data.timeLog)?data.timeLog:(data.timeLog=[]);
const TR=()=>{const r=data.timeRun;return r&&r.proj&&r.start?r:null};
const TM_LATE=10*3600e3; // au-delà : on demande l'heure réelle d'arrêt
let tmOpen=null,tmTick=0,tmEditId=null,tmLateShown=0;
const tmProj=id=>TP().find(p=>p.id===id);
const tmDur=s=>Math.max(0,(+s.end||0)-(+s.start||0));
// « 1 h 28 », « 45 min », « 0 min » (espace insécable entre nombre et unité, comme le reste de l'app)
function tmFmt(ms){const m=Math.round(Math.max(0,ms)/60000),h=Math.floor(m/60),r=m%60;return h?`${h} h${r?" "+String(r).padStart(2,"0"):""}`:`${r} min`}
function tmClock(ms){const s=Math.floor(Math.max(0,ms)/1000),h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=s%60;return `${h}:${String(m).padStart(2,"0")}:${String(x).padStart(2,"0")}`}
const tmHM=t=>{const d=new Date(t);return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`};
const tmDay=t=>iso(new Date(t));
function tmWeekStart(t){const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return +d}
function tmMonthStart(t){const d=new Date(t);return +new Date(d.getFullYear(),d.getMonth(),1)}
// temps d'un projet (ou de tous) entre deux instants ; le chrono en cours compte jusqu'à maintenant
function tmSum(proj,from,to){let ms=0;const now=Date.now();
  for(const s of TL()){if(proj&&s.proj!==proj)continue;const a=Math.max(+s.start,from||0),b=Math.min(+s.end,to||Infinity);if(b>a)ms+=b-a}
  const r=TR();if(r&&(!proj||r.proj===proj)){const a=Math.max(r.start,from||0),b=Math.min(now,to||Infinity);if(b>a)ms+=b-a}
  return ms}
const tmToday=proj=>{const d=new Date();d.setHours(0,0,0,0);return tmSum(proj,+d,+d+864e5)};
const tmLast=p=>Math.max(+p.upd||0,...TL().filter(s=>s.proj===p.id).map(s=>+s.end||0),TR()&&TR().proj===p.id?Date.now():0);
const tmList=()=>TP().filter(p=>!p.arch).sort((a,b)=>tmLast(b)-tmLast(a));

/* ---------- démarrer, arrêter ---------- */
function tmLogAdd(proj,start,end,extra){if(!(end>start)||!proj)return null;const s={id:uid(),proj,start:Math.round(start),end:Math.round(end),...(extra||{}),upd:Date.now()};TL().push(s);return s}
function tmStop(at){const r=TR();if(!r)return null;const end=Math.min(Date.now(),Math.max(r.start,+at||Date.now()));
  const s=end-r.start>=1000?tmLogAdd(r.proj,r.start,end):null;data.timeRun={proj:null,start:0,upd:Date.now()};return s}
function tmStart(proj){if(!tmProj(proj))return;const r=TR();if(r&&r.proj===proj)return;tmStop();data.timeRun={proj,start:Date.now(),upd:Date.now()};save();renderTime()}
function tmStopNow(){const r=TR();if(!r)return;const s=tmStop();save();renderTime();if(s)toast(`${L("Session enregistrée")} · ${tmFmt(tmDur(s))}`)}
// Focus (v87) : une séance Focus faite pour un projet devient une session (id stable « f-… » : jamais en double entre appareils)
function tmFromFocus(focusId,startAt,workMs,proj){if(!proj||!tmProj(proj)||workMs<60000)return;const id="f-"+focusId;if(TL().some(s=>s.id===id))return;
  TL().push({id,proj,start:Math.round(startAt),end:Math.round(startAt+workMs),src:"focus",upd:Date.now()})}

/* ---------- projets ---------- */
function tmAddProject(name){name=String(name||"").trim().slice(0,80);if(!name)return null;
  const old=TP().find(p=>p.name.toLowerCase()===name.toLowerCase());if(old){if(old.arch){old.arch=false;old.upd=Date.now()}return old}
  const p={id:uid(),name,upd:Date.now()};TP().push(p);return p}
function tmProjActions(p){openActions(p.name,[
  {l:L("Renommer"),fn:()=>{const box=$("tmRenameIn");$("tmRename").hidden=false;box.value=p.name;box.dataset.id=p.id;box.focus()}},
  {l:L("Partager le relevé"),fn:()=>tmShare(p)},
  {l:L("Archiver (caché, rien n'est supprimé)"),fn:()=>{if(TR()&&TR().proj===p.id)tmStop();p.arch=true;p.upd=Date.now();tmOpen=null;save();renderTime();toast(L("Projet archivé"))}},
  {l:L("Supprimer le projet et ses sessions"),danger:true,fn:()=>{const ids=[p.id,...TL().filter(s=>s.proj===p.id).map(s=>s.id)];
    undoable(L("Projet supprimé"),ids,()=>{if(TR()&&TR().proj===p.id)data.timeRun={proj:null,start:0,upd:Date.now()};ids.forEach(tomb);data.timeProjects=TP().filter(x=>x.id!==p.id);data.timeLog=TL().filter(s=>s.proj!==p.id);tmOpen=null},{after:renderTime})}}])}

/* ---------- relevé à partager (rapport, facture) ---------- */
function tmShare(p){const ss=TL().filter(s=>s.proj===p.id).sort((a,b)=>a.start-b.start);const now=Date.now();
  const lines=[`${L("Feuille de temps")} · ${p.name}`,`${L("Cette semaine")} : ${tmFmt(tmSum(p.id,tmWeekStart(now)))}`,`${L("Ce mois-ci")} : ${tmFmt(tmSum(p.id,tmMonthStart(now)))}`,`${L("Total")} : ${tmFmt(tmSum(p.id))}`,""];
  let day="";for(const s of ss){const d=tmDay(s.start);if(d!==day){day=d;lines.push(new Date(s.start).toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{weekday:"long",day:"numeric",month:"long",year:"numeric"}))}
    lines.push(`  ${tmHM(s.start)} – ${tmHM(s.end)}  ${tmFmt(tmDur(s))}${s.src==="focus"?" · Focus":s.manual?" · "+L("ajoutée à la main"):""}`)}
  const text=lines.join("\n");
  if(navigator.share)navigator.share({title:p.name,text}).catch(()=>{});else{try{navigator.clipboard.writeText(text).then(()=>toast(L("Relevé copié")),()=>toast(L("Copie impossible")))}catch(e){toast(L("Copie impossible"))}}}

/* ---------- fenêtre « session » : ajouter du temps / corriger ---------- */
function tmSheet(id,proj){tmEditId=id||null;const s=id?TL().find(x=>x.id===id):null,now=Date.now();
  const start=s?s.start:now-3600e3,end=s?s.end:now,list=TP().filter(p=>!p.arch||(s&&p.id===s.proj));
  $("tmSheetTitle").textContent=L(s?"Modifier la session":"Ajouter du temps");
  $("tmSProj").innerHTML=list.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");
  $("tmSProj").value=s?s.proj:(proj||tmOpen||(TR()&&TR().proj)||(list[0]&&list[0].id)||"");
  $("tmSDay").value=tmDay(start);$("tmSFrom").value=tmHM(start);$("tmSTo").value=tmHM(end);
  $("tmSDel").hidden=!s;$("tmSErr").hidden=true;$("tmSNote").textContent=s&&s.src==="focus"?L("Session venue du Focus : temps de travail, pauses exclues."):s&&s.manual?L("Session ajoutée à la main."):"";
  $("tmSheet").hidden=false}
function tmSheetSave(){const proj=$("tmSProj").value,day=$("tmSDay").value,a=$("tmSFrom").value,b=$("tmSTo").value,err=m=>{$("tmSErr").textContent=L(m);$("tmSErr").hidden=false};
  if(!tmProj(proj))return err("Choisis un projet.");
  if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||!/^\d{2}:\d{2}$/.test(a)||!/^\d{2}:\d{2}$/.test(b))return err("Indique le jour, l'heure de début et l'heure de fin.");
  const start=+new Date(day+"T"+a);let end=+new Date(day+"T"+b);if(end<=start)end+=864e5; // fin après minuit : le lendemain
  if(end-start>24*3600e3)return err("Une session dure moins de 24 heures.");
  if(end>Date.now()+60000)return err("La fin est dans le futur.");
  const s=tmEditId?TL().find(x=>x.id===tmEditId):null;
  if(s){Object.assign(s,{proj,start,end,upd:Date.now()})}else tmLogAdd(proj,start,end,{manual:true});
  $("tmSheet").hidden=true;save();renderTime();toast(L(s?"Session modifiée":"Temps ajouté"))}
function tmSheetDel(){const s=TL().find(x=>x.id===tmEditId);if(!s)return;$("tmSheet").hidden=true;
  undoable(L("Session supprimée"),[s.id],()=>{tomb(s.id);data.timeLog=TL().filter(x=>x!==s)},{after:renderTime})}

/* ---------- chrono oublié (plus de 10 h) ---------- */
function tmLateCheck(){const r=TR();if(!r||!$("tmLateSheet").hidden)return;const now=Date.now();
  if(now-r.start<TM_LATE||(r.ack&&now-r.ack<TM_LATE)||now-tmLateShown<60000)return;tmLateShown=now;const p=tmProj(r.proj);
  $("tmLateTxt").textContent=`${L("Le chrono de")} « ${p?p.name:"?"} » ${L("tourne depuis")} ${tmFmt(now-r.start)}. ${L("À quelle heure as-tu vraiment arrêté ?")}`;
  const guess=Math.min(now,r.start+4*3600e3);$("tmLateDay").value=tmDay(guess);$("tmLateAt").value=tmHM(guess);$("tmLateErr").hidden=true;$("tmLateSheet").hidden=false}
function tmLateSave(){const r=TR();if(!r){$("tmLateSheet").hidden=true;return}const day=$("tmLateDay").value,at=$("tmLateAt").value;
  const end=+new Date(day+"T"+at);if(!(end>r.start)||end>Date.now()+60000){$("tmLateErr").textContent=L("L'heure d'arrêt doit être après le début et pas dans le futur.");$("tmLateErr").hidden=false;return}
  const s=tmStop(end);$("tmLateSheet").hidden=true;save();renderTime();if(s)toast(`${L("Session enregistrée")} · ${tmFmt(tmDur(s))}`)}
function tmLateKeep(){const r=TR();if(r){data.timeRun={...r,ack:Date.now(),upd:Date.now()};save()}$("tmLateSheet").hidden=true}

/* ---------- affichage ---------- */
function tmRunHtml(){const r=TR(),p=r&&tmProj(r.proj);
  if(!r||!p)return `<div class="tm-run idle"><div class="tm-run-l"><span class="tm-k">${L("Aucun chrono en cours")}</span><span class="tm-today">${L("Aujourd'hui")} · <b>${tmFmt(tmToday())}</b></span></div></div>`;
  return `<div class="tm-run on"><div class="tm-run-l"><span class="tm-k">${L("En cours")} · <span class="notr">${esc(p.name)}</span></span><span class="tm-clock" id="tmClock" role="timer" aria-live="off">${tmClock(Date.now()-r.start)}</span><span class="tm-today">${L("Depuis")} ${tmHM(r.start)} · ${L("aujourd'hui")} <b>${tmFmt(tmToday())}</b></span></div><button type="button" class="btn" data-tmstop="1">${IC("check")}<span>${L("Arrêter")}</span></button></div>`}
function tmProjRow(p){const r=TR(),on=!!(r&&r.proj===p.id),now=Date.now();
  return `<div class="tm-row${on?" on":""}"><button type="button" class="tm-open" data-tmopen="${esc(p.id)}"><b class="notr">${esc(p.name)}</b><small>${tmFmt(tmSum(p.id))} ${L("depuis le début")}</small></button><span class="tm-wk" title="${L("Cette semaine")}"><span class="sr">${L("Cette semaine")} </span>${tmFmt(tmSum(p.id,tmWeekStart(now)))}</span>`+
    (on?`<button type="button" class="mini tm-go on" data-tmstop="1" aria-label="${L("Arrêter")} ${esc(p.name)}">${L("Arrêter")}</button>`:`<button type="button" class="mini tm-go" data-tmstart="${esc(p.id)}" aria-label="${L("Démarrer")} ${esc(p.name)}">${L("Démarrer")}</button>`)+`</div>`}
function tmDetailHtml(p){const now=Date.now(),ss=TL().filter(s=>s.proj===p.id).sort((a,b)=>b.start-a.start),r=TR(),on=!!(r&&r.proj===p.id);
  const days=[];for(const s of ss){const d=tmDay(s.start);let g=days.find(x=>x.d===d);if(!g)days.push(g={d,list:[]});g.list.push(s)}
  return `<div class="tm-dhead"><button type="button" class="back" data-tmback="1">${IC("chevleft")} ${L("Projets")}</button><button type="button" class="mini" data-tmmore="${esc(p.id)}" aria-label="${L("Options du projet")}">${L("Options")}</button></div>
  <h2 class="tm-ptitle notr">${esc(p.name)}</h2>
  <div class="tm-stats"><div><b>${tmFmt(tmSum(p.id,tmWeekStart(now)))}</b><span>${L("cette semaine")}</span></div><div><b>${tmFmt(tmSum(p.id,tmMonthStart(now)))}</b><span>${L("ce mois-ci")}</span></div><div><b>${tmFmt(tmSum(p.id))}</b><span>${L("au total")}</span></div></div>
  <div class="tm-acts">${on?`<button type="button" class="btn" data-tmstop="1">${L("Arrêter")}</button>`:`<button type="button" class="btn" data-tmstart="${esc(p.id)}">${L("Démarrer")}</button>`}<button type="button" class="btn ghost" data-tmadd="${esc(p.id)}">${IC("plus")}<span>${L("Ajouter du temps")}</span></button><button type="button" class="btn ghost" data-tmshare="${esc(p.id)}">${IC("upload")}<span>${L("Partager")}</span></button></div>
  <h2>${L("Historique")}</h2>`+
  (days.length?days.map(g=>`<div class="tm-day"><div class="tm-dayh"><span>${new Date(g.d+"T12:00").toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{weekday:"long",day:"numeric",month:"long"})}</span><b>${tmFmt(g.list.reduce((t,s)=>t+tmDur(s),0))}</b></div>`+
    g.list.map(s=>`<button type="button" class="tm-sess" data-tmedit="${esc(s.id)}"><span class="tm-span">${tmHM(s.start)} – ${tmHM(s.end)}</span><span class="tm-tag">${s.src==="focus"?"Focus":s.manual?L("ajoutée à la main"):""}</span><b>${tmFmt(tmDur(s))}</b></button>`).join("")+`</div>`).join("")
   :`<p class="muted tm-empty">${L("Aucune session pour l'instant. Touche « Démarrer » quand tu commences à travailler, ou « Ajouter du temps » pour une session oubliée.")}</p>`)}
function renderTime(){const host=$("tmBody");if(!host)return;
  if(tmOpen&&!tmProj(tmOpen))tmOpen=null;const p=tmOpen&&tmProj(tmOpen);
  $("tmRunBox").innerHTML=tmRunHtml();
  if(p){host.innerHTML=tmDetailHtml(p);$("tmListBox").hidden=true}
  else{host.innerHTML="";$("tmListBox").hidden=false;const list=tmList();
    $("tmList").innerHTML=list.length?list.map(tmProjRow).join(""):`<p class="muted tm-empty">${L("Crée ton premier projet (par exemple « Stage » ou « Mémoire »), puis touche « Démarrer » quand tu commences à travailler.")}</p>`;
    const n=TP().filter(x=>x.arch).length;$("tmArchived").hidden=!n;$("tmArchived").textContent=`${n} ${L(n>1?"projets archivés":"projet archivé")}`}
  tmTickSet();renderPomoProj();if(data.ui.view==="time"){tmLateCheck();if(typeof elanRefreshCoffreMetric==="function")elanRefreshCoffreMetric()}}
// seconde par seconde, seulement l'horloge (rien n'est redessiné : un champ en saisie garde le clavier)
function tmTickSet(){const need=!!TR()&&data.ui.view==="time"&&!document.hidden;if(need&&!tmTick)tmTick=setInterval(()=>{const r=TR(),c=$("tmClock");if(!r||data.ui.view!=="time"){clearInterval(tmTick);tmTick=0;return}if(c)c.textContent=tmClock(Date.now()-r.start)},1000);else if(!need&&tmTick){clearInterval(tmTick);tmTick=0}}
document.addEventListener("visibilitychange",()=>{if(document.hidden){tmTickSet();return}if(data.ui&&data.ui.view==="time")renderTime()});

/* ---------- Focus : projet choisi avant de lancer un Focus ---------- */
function renderPomoProj(){const box=$("pomoProjRow"),sel=$("pomoProj");if(!box||!sel)return;const list=tmList();box.hidden=!list.length;if(!list.length)return;
  const cur=data.pomo&&data.pomo.cfg&&data.pomo.cfg.proj;sel.innerHTML=`<option value="">${L("Aucun projet")}</option>`+list.map(p=>`<option value="${esc(p.id)}">${esc(p.name)}</option>`).join("");sel.value=cur&&tmProj(cur)?cur:""}

/* ---------- événements ---------- */
$("v-time").addEventListener("click",e=>{const t=e.target;let b;
  if((b=t.closest("[data-tmstart]")))return tmStart(b.dataset.tmstart);
  if(t.closest("[data-tmstop]"))return tmStopNow();
  if((b=t.closest("[data-tmopen]"))){tmOpen=b.dataset.tmopen;renderTime();window.scrollTo(0,0);return}
  if(t.closest("[data-tmback]")){tmOpen=null;renderTime();return}
  if((b=t.closest("[data-tmmore]"))){const p=tmProj(b.dataset.tmmore);if(p)tmProjActions(p);return}
  if((b=t.closest("[data-tmadd]")))return tmSheet(null,b.dataset.tmadd||null);
  if((b=t.closest("[data-tmshare]"))){const p=tmProj(b.dataset.tmshare);if(p)tmShare(p);return}
  if((b=t.closest("[data-tmedit]")))return tmSheet(b.dataset.tmedit);
  if(t.closest("#tmArchived")){openActions(L("Projets archivés"),TP().filter(p=>p.arch).map(p=>({l:`${L("Réafficher")} « ${p.name} »`,fn:()=>{p.arch=false;p.upd=Date.now();save();renderTime()}})));return}});
$("tmNewForm").addEventListener("submit",e=>{e.preventDefault();const p=tmAddProject($("tmNewIn").value);if(!p)return;$("tmNewIn").value="";save();renderTime();toast(`${L("Projet")} « ${p.name} » ${L("prêt")}`)});
$("tmRename").addEventListener("submit",e=>{e.preventDefault();const box=$("tmRenameIn"),p=tmProj(box.dataset.id),n=box.value.trim().slice(0,80);if(p&&n){p.name=n;p.upd=Date.now();save()}$("tmRename").hidden=true;renderTime()});
$("tmRenameNo").addEventListener("click",()=>{$("tmRename").hidden=true});
$("tmAddBtn").addEventListener("click",()=>tmSheet(null));
$("tmSSave").addEventListener("click",tmSheetSave);$("tmSDel").addEventListener("click",tmSheetDel);$("tmSClose").addEventListener("click",()=>$("tmSheet").hidden=true);
$("tmLateSave").addEventListener("click",tmLateSave);$("tmLateKeep").addEventListener("click",tmLateKeep);$("tmLateClose").addEventListener("click",tmLateKeep);
$("pomoProj").addEventListener("change",e=>{data.pomo.cfg.proj=e.target.value||null;save()});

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
    callback:r=>{if(r&&r.error){gmErr=L(r.error==="access_denied"?"Google a refusé l'accès. Si Google a affiché « Accès bloqué », ta boîte n'est pas encore autorisée : fais une demande d'accès, puis réessaie quand elle est acceptée.":"Connexion refusée ou incomplète. Réessaie, et accepte l'accès à Gmail.");gmState=gmTok?"on":"off";renderMail();return}
      if(!r||!r.access_token||!String(r.scope||GM_SCOPE).includes("gmail.modify")){gmErr=L("Connexion refusée ou incomplète. Réessaie, et accepte l'accès à Gmail.");gmState=gmTok?"on":"off";renderMail();return}
      gmTok={t:r.access_token,exp:Date.now()+Math.max(60,+r.expires_in||3600)*1000};gmState="on";gmErr="";data.prefs.mailUsed=1;save();gmList()},
    error_callback:e=>{gmErr=L(e&&e.type==="popup_closed"?"Fenêtre Google fermée avant la fin. Si Google a affiché « Accès bloqué », ta boîte n'est pas encore autorisée : fais une demande d'accès, puis réessaie quand elle est acceptée.":"La fenêtre Google n'a pas pu s'ouvrir. Autorise les fenêtres pour Sid'Compagnon, puis réessaie.");renderMail()}});return gmTc})}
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
  $("mbLog").innerHTML=mbHtml();$("mbSend").disabled=mbBusy;$("mbBusy").hidden=!mbBusy;$("mlBusy").hidden=!gmBusy}
/* ---------- événements ---------- */
$("v-mail").addEventListener("click",e=>{const t=e.target;let b;
  if(t.closest("#mlConnect"))return gmConnect();
  if(t.closest("#mlAsk"))return maOpen();
  if(t.closest("#mlHave")){maTry=true;renderMail();return}
  if(t.closest("#mlBackAsk")){maTry=false;renderMail();return}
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
$("mailAskForm").addEventListener("submit",e=>{e.preventDefault();maSend()});
$("mailAskClose").addEventListener("click",()=>{$("mailAsk").hidden=true});
// le jeton expire tout seul : au retour dans l'app, on le constate (message « Reconnecte ta boîte Gmail »)
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&gmTok&&!gmOk())gmExpire()});

/* ---------- fenêtre de code à 5 chiffres (réutilisable) ---------- */
// askPin({mode:"new"}) → code choisi et confirmé ; askPin({mode:"unlock", verify}) → code vérifié ; null si annulé
let ps=null;
function askPin(o){return new Promise(res=>{
  if(ps)psEnd(null);
  ps={...o,step:o.mode,buf:"",first:"",fails:0,wait:0,busy:false,resolve:res};
  if(!$("psPad").children.length&&shIsl("keypad")){try{window.SCIslands.keypad($("psPad"),{attr:"ps",del:agI18n().tr(L("Effacer"))})}catch(e){reportErr("island keypad: "+(e&&e.message))}} // v63 (#3) : clavier dessiné par React
  if(!$("psPad").children.length)$("psPad").innerHTML=[1,2,3,4,5,6,7,8,9].map(d=>`<button type="button" data-ps="${d}">${d}</button>`).join("")+
    `<button type="button" class="blank" tabindex="-1" aria-hidden="true"></button><button type="button" data-ps="0">0</button><button type="button" class="del" data-ps="del">${L("Effacer")}</button>`;
  $("psErr").textContent="";psRender();
  $("pinSheet").hidden=false})}
function psRender(){
  if(!ps)return;
  const T={new:["Choisis ton code",ps.sub],confirm:["Confirme ton code","Tape à nouveau les 5 chiffres."],unlock:["Entre ton code",ps.sub]}[ps.step];
  $("psHead").textContent=L(ps.head||"Code");$("psTitle").textContent=L(T[0]);$("psSub").textContent=L(T[1]||"");
  $("psForgot").hidden=!(ps.step==="unlock"&&(ps.forgot||ps.rec||ps.phrase));
  $("psBio").hidden=!(ps.step==="unlock"&&ps.ctx&&bioHas(ps.ctx));$("psBio").textContent=bioUse();
  if(ps.step==="unlock"&&ps.ctx&&!ps.autoDone){ps.autoDone=true;bioAuto(ps.ctx,()=>$("psBio").click())}
  [...$("psDots").children].forEach((d,i)=>d.classList.toggle("on",i<ps.buf.length));
}
function psFail(msg){const d=$("psDots");$("psErr").textContent=L(msg);d.classList.remove("shake");void d.offsetWidth;d.classList.add("shake");if(navigator.vibrate)navigator.vibrate(60);ps.buf="";psRender()}
function psEnd(v){if(!ps)return;const r=ps.resolve;ps=null;$("pinSheet").hidden=true;
const f=$("psForgot");delete f.dataset.armed;f.textContent=L("Code oublié ?");r(v)}
async function psDone(){
  const code=ps.buf;
  if(ps.step==="new"){ps.first=code;ps.buf="";ps.step="confirm";$("psErr").textContent="";psRender();return}
  if(ps.step==="confirm"){if(code!==ps.first){ps.first="";ps.step="new";psFail("Les deux codes ne sont pas identiques. Recommence.");return}psEnd(code);return}
  if(Date.now()<ps.wait){psFail("Trop d'essais. Attends 30 secondes.");return}
  ps.busy=true;$("psErr").textContent="";const ok=await ps.verify(code);if(!ps)return;ps.busy=false;
  if(ok){const cx=ps.ctx;psEnd(code);if(cx)bioOffer(cx,code);return}
  ps.fails++;if(ps.fails>=5){ps.fails=0;ps.wait=Date.now()+30000;psFail("Trop d'essais. Attends 30 secondes.")}else psFail("Code incorrect.");
}
function psPress(k){
  if(!ps||ps.busy)return;
  if(k==="del"){ps.buf=ps.buf.slice(0,-1);psRender();return}
  if(ps.buf.length>=PIN_LEN)return;ps.buf+=k;psRender();if(ps.buf.length===PIN_LEN)setTimeout(psDone,120);
}
padTap($("psPad"),"ps",psPress);
$("psClose").addEventListener("click",()=>psEnd(null));
$("pinSheet").addEventListener("click",e=>{if(e.target.id==="pinSheet")psEnd(null)});
document.addEventListener("keydown",e=>{if(!ps||$("pinSheet").hidden)return;if(/^[0-9]$/.test(e.key))psPress(e.key);else if(e.key==="Backspace")psPress("del");else if(e.key==="Escape")psEnd(null)});
$("psForgot").addEventListener("click",async e=>{const b=e.currentTarget;if(!ps)return;
  if(ps.phrase){psEnd("forgot");return} // coffre renforcé : on rouvre avec la phrase secrète (devSetup)
  if(ps.rec){const cur=ps,code=await recRecover({rec:cur.rec});if(code&&ps===cur&&await cur.verify(code))psEnd(code);return}
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent=L(ps.forgotText||"La récupération n'était pas activée. Effacer toutes les notes secrètes et choisir un nouveau code ? Touche encore pour confirmer.");return}
  const f=ps.forgot;psEnd(null);f()});

/* ---------- v76 : Sid'Bot, l'assistant intégré aux trois apps (remplace Claude : liens claude.ai, conversations reliées, assistant de branchement) ---------- */
// Tout se passe dans Sid'Compagnon : la fonction Supabase « sidbot » relaie la demande vers le fournisseur choisi côté serveur (clé jamais dans le site).
// Ce qui part : la question et un résumé de l'app ouverte, que la personne voit et peut retirer (puces « Partagé avec Sid'Bot »).
// Jamais : mots de passe, documents, notes secrètes. Une note n'est jointe que si la personne le demande.
// Sid'Bot ne modifie rien seul : il propose des actions (ajouter une activité, une note, un repas) que la personne valide d'un toucher.
// Historique : les 20 derniers messages par app, sur cet appareil seulement (localStorage, par compte).
const SB_NAME=MARQUES.bot;
const SB_APPS={journee:{label:MARQUES.journee,app:"agenda",hint:"Ex. : ajoute « réviser chimie » jeudi à 14 h"},
  forme:{label:MARQUES.forme,app:"fit",hint:"Ex. : propose-moi un dîner riche en protéines"},
  note:{label:MARQUES.note,app:"note",hint:"Ex. : résume la note ouverte en 5 points"}};
const SB_TOPIC={agenda:"journee",nutri:"forme",muscu:"forme",note:"note"};
const SB_MAX=20,SB_TIMEOUT=50000,SB_IMG_MAX=1100000,SB_HIST_CHARS=20000; // délai > auth + quota + fournisseur côté serveur ; historique borné sous la limite serveur (24 000)
const SB_ERR={invalid_menu:"Le menu proposé ne respecte pas encore tes repas, leur budget ou la pesée demandée. Précise ta demande puis réessaie. Rien n’a été enregistré.",auth:"Reconnecte-toi pour utiliser Sid'Bot.",quota:"Le quota gratuit de Sid'Bot est épuisé pour aujourd'hui. Il revient demain : rien n'est facturé.",
  rate:"Trop de demandes d'un coup. Réessaie dans un instant.",timeout:"Sid'Bot met trop de temps à répondre. Réessaie.",
  unavailable:"Sid'Bot est indisponible pour l'instant. Réessaie plus tard.",not_configured:"Sid'Bot n'est pas encore activé sur ce serveur.",
  bad_request:"Cette demande n'a pas pu être envoyée. Raccourcis-la ou retire la photo.",offline:"Pas de connexion internet : Sid'Bot a besoin du réseau.",
  trial:"Mode essai : crée ton compte pour utiliser Sid'Bot."};
// compatibilité : plus aucune IA externe à brancher (anciennes préférences ai / aiOk / aiConv laissées telles quelles dans les données)
const AIS={},aiCur=()=>null;
let sbApp="journee",sbBusy=false,sbImg=null,sbCtl=null,sbUse={},sbShare={},sbMenuRequest=null;
const sbUid=()=>(session&&session.user&&session.user.id)||"anon",sbKey=u=>"sidnote-sidbot-"+(u||sbUid());
function sbHist(u){try{const h=JSON.parse(ls.get(sbKey(u))||"{}");return h&&typeof h==="object"?h:{}}catch(e){return {}}}
function sbSave(h,u){try{ls.set(sbKey(u),JSON.stringify(h))}catch(e){}}
function sbMsgs(app,u){const h=sbHist(u);return Array.isArray(h[app])?h[app]:[]}
function sbPush(app,m,u){const h=sbHist(u),a=Array.isArray(h[app])?h[app]:[];a.push(m);h[app]=a.slice(-SB_MAX);sbSave(h,u)}
function sbClear(app){const h=sbHist();delete h[app];sbSave(h)}
const sbAppOfView=v=>{const a=appOf(v);return a==="agenda"?"journee":a==="note"?"note":a==="fit"?"forme":"journee"};
// ---- contexte par app : un résumé court, jamais de secrets ----
function sbCtxParts(app){
  const t=iso(today()),end=new Date(today());end.setDate(end.getDate()+7);const e7=iso(end);
  if(app==="journee"){const tasks=(data.tasks||[]).filter(x=>x&&x.date>=t&&x.date<=e7&&!x.canc).sort((a,b)=>(a.date+(a.time||"")).localeCompare(b.date+(b.time||""))).slice(0,40)
      .map(x=>({title:String(x.title||"").slice(0,120),date:x.date,time:x.time||"",status:x.status==="fait"?"done":"todo"}));
    const todos=(data.todos||[]).filter(x=>x&&!x.done).slice(0,20).map(x=>({title:String(x.title||"").slice(0,120),day:x.day||""}));
    return [{k:"agenda",label:"Ton agenda des 7 prochains jours",on:true,v:{tasks,todos}}]}
  if(app==="forme"){const n=NU(),day=n.log.filter(x=>x&&x.day===t),tot={kcal:0,p:0,c:0,f:0};
    day.forEach(x=>{for(const k in tot)tot[k]+=+x[k]||0});
    const meals=day.slice(0,30).map(x=>({name:String(x.name||"").slice(0,80),qty:String(x.qty||"").slice(0,40),kcal:Math.round(+x.kcal||0)}));
    const goal=n.plan&&n.plan.kcal?Math.round(+n.plan.kcal):null;
    const weights=n.weights.filter(w=>w&&w.day&&+w.kg).sort((a,b)=>a.day.localeCompare(b.day)).slice(-5).map(w=>({date:w.day,kg:+w.kg}));
    const pl=typeof PL==="function"?PL():null,pr=(pl&&pl.profile)||{};
    return [{k:"nutrition",label:"Ta nutrition du jour",on:true,v:{goal,totals:{kcal:Math.round(tot.kcal),p:Math.round(tot.p),c:Math.round(tot.c),f:Math.round(tot.f)},meals}},
      {k:"weights",label:"Tes 5 dernières pesées",on:false,v:weights},
      {k:"muscu",label:"Ton programme de musculation",on:true,v:{goal:pr.goal||"",days:pr.days||null,minutes:pr.dur||null,name:pl&&pl.name?String(pl.name).slice(0,80):""}},...(sbMenuRequest&&n.menuRequest?.id===sbMenuRequest.id?[{k:"menu_request",label:"Le menu demandé",on:true,v:sbMenuRequest}]:[])]}
  if(app==="note"){const n=typeof noteOpenId!=="undefined"&&noteOpenId&&typeof noteFind==="function"?noteFind(noteOpenId):null;
    // une note secrète n'est jamais jointe, même déverrouillée
    if(n&&!n.secret&&!$("noteEdit").hidden)return [{k:"note",sk:"note:"+n.id,label:"La note ouverte",on:false,v:(()=>{const ti=String(n.title||""),bo=String(n.body||""),complete=ti.length<=200&&bo.length<=8000;return {title:ti.slice(0,200),body:bo.slice(0,complete?8000:6000),complete}})()}]; // v78 : complete=true seulement si la note entière part (sinon pas de modification possible)
    return []}
  return []}
// choix « partager » : par compte, par app et (pour une note) par note : joindre une note ne joint pas la suivante
const sbSK=(app,p)=>sbUid()+":"+app+":"+(p.sk||p.k);
function sbContext(app){const out={today:iso(today())};for(const p of sbCtxParts(app))if(sbShare[sbSK(app,p)]??p.on)out[p.k]=p.v;return out}
// ---- ouverture ----
function sbOpen(app,opt){opt=opt||{};if(app==="note"){ncOpen(opt.prompt);return} // v81 : Sid'Note → Claude (connecteur), sans la clé de Sid'Bot
  sbMenuRequest=opt.menuRequest||null;sbApp=SB_APPS[app]?app:"journee";sbImg=opt.img||null;
  $("sbSheet").hidden=false;sbRender();
  if(sbApp==="forme"){const u=sbUid();ciqualFoods().then(()=>{if(sbUid()===u&&sbApp==="forme"&&!$("sbSheet").hidden)sbRender()}).catch(()=>{})}
  const i=$("sbIn");if(opt.prompt){i.value=opt.prompt;grow(i);if(opt.send){sbSend();return}}
  setTimeout(()=>{if(!matchMedia("(pointer:coarse)").matches)i.focus({preventScroll:true})},80)}
function sbClose(){$("sbSheet").hidden=true;if(sbCtl){try{sbCtl.abort()}catch(e){}}}
// anciens points d'entrée (Agenda, Musculation, Nutrition, Notes) : la demande arrive dans Sid'Bot, déjà écrite, envoyée d'un toucher
function aiHandoff(prompt,topic,opt){sbOpen(SB_TOPIC[topic]||sbAppOfView(data.ui.view),{prompt,img:opt&&opt.img,send:!!(opt&&opt.send),menuRequest:opt&&opt.menuRequest})}
function aiGo(topic,prompt,quiet){aiHandoff(prompt,topic);return ""}
const convUrl=()=>"",convTabs=()=>{},renderConv=()=>{};
function aiWizard(){sbOpen(sbAppOfView(data.ui.view))}
function renderAiCards(){const c=$("nuAiCard");if(c)c.hidden=true;const st=$("sbState");if(st)st.textContent=sbUse.limit?`${L("Aujourd'hui")} : ${sbUse.used} / ${sbUse.limit} ${L("demandes")}`:""}
// ---- affichage ----
// v85 : repas ou menu proposé = d'abord le tableau (aliment, quantité, kcal, macros), puis la ligne « Total », puis la question et le bouton
const sbNum=v=>String(Math.round((+v||0)*10)/10).replace(".",LANG==="en"?".":",");
function sbNutriRows(name,items,steps){
  return `<div class="sb-nt"><div class="sb-nt-h notr">${esc(name)} · ${Math.round(items.reduce((t,x)=>t+(+x.kcal||0),0))} kcal</div>
    <table><thead><tr><th scope="col">${L("Aliment")}</th><th scope="col">${L("Quantité")}</th><th scope="col">kcal</th><th scope="col">${L("P · G · L")}</th></tr></thead><tbody>${items.map(x=>
    `<tr><th scope="row" class="notr">${esc(x.name)}${x.estimated?` <i>${L("estimé")}</i>`:""}</th><td class="notr">${esc(qtyTxt(x))}</td><td>${Math.round(+x.kcal||0)}</td><td>${sbNum(x.p)} · ${sbNum(x.c)} · ${sbNum(x.f)}</td></tr>`).join("")}</tbody></table>
    ${steps&&steps.length?`<details class="sb-nt-steps"><summary>${L("Étapes")}</summary><ol class="notr">${steps.map(t=>`<li>${esc(t)}</li>`).join("")}</ol></details>`:""}</div>`}
function sbNutriTable(a){const p=a.payload||{};return a.type==="save_menu"?(p.meals||[]).map(m=>sbNutriRows(m.name,m.items||[],m.steps)).join(""):sbNutriRows(p.name||"",p.items||[])}
const sbIsNutri=a=>a.type==="save_menu"||a.type==="log_meal";
function sbBubble(m){if(m.role==="user")return `<div class="sb-msg me notr">${esc(m.content)}${m.img?`<span class="sb-att">${IC("image")||""} ${L("Photo jointe")}</span>`:""}</div>`;
  if(m.role==="error")return `<div class="sb-msg err" role="alert">${IC("alert")||""}<span>${esc(L(m.content))}</span>${m.retry?`<button type="button" class="linkbtn" data-sbretry="1">${L("Réessayer")}</button>`:""}</div>`;
  const acts=(m.actions||[]).map((a,i)=>`<div class="sb-act" data-done="${a.done?1:0}"><span class="grow notr">${esc(sbIsNutri(a)?sbActShort(a):a.label||sbActLabel(a))}</span>${a.done?`<span class="sb-ok">${IC("tick")||""}${L(a.type==="save_menu"?"Menu enregistré":a.type==="edit_note"?"Note modifiée":a.type==="share_note_pdf"?"Exporté":"Ajouté")}</span>`:`<button type="button" class="btn ghost sm" data-sbact="${m.id}:${i}">${L(sbActVerb(a))}</button>`}</div>${sbOpenDiff===m.id+":"+i&&!a.done?sbDiff(m,a,i):""}`).join("");
  return `<div class="sb-msg bot">${(m.actions||[]).filter(sbIsNutri).map(sbNutriTable).join("")}<div class="notr">${esc(m.content).replace(/\n/g,"<br>")}</div>${acts?`<div class="sb-acts">${acts}</div>`:""}${sbFoodButtons(m)}</div>`}
function sbFoodChoices(choices){return Array.isArray(choices)?choices.slice(0,30).filter(c=>c&&typeof c.missing==="string"&&Array.isArray(c.names)).map(c=>({missing:c.missing.slice(0,300),names:c.names.filter(n=>typeof n==="string"&&nutritionTable.find(n)).slice(0,3)})):[]}
function sbFoodButtons(m){const choices=sbFoodChoices(m.choices);if(!choices.length)return "";
  return `<div class="sb-acts">${choices.map((c,i)=>c.names.map((name,j)=>`<button type="button" class="btn ghost notr" style="min-height:44px;white-space:normal" data-sbfood="${esc(m.id)}:${i}:${j}">${esc(name)}</button>`).join("")).join("")}<button type="button" class="btn ghost" style="min-height:44px" data-sbsearch="${esc(m.id)}">${L("Rechercher un aliment")}</button></div>`}
function sbChoiceText(source,missing,name){const norm=t=>nutritionTable.fold(t).replace(/[’]/g,"'");const at=norm(source).indexOf(norm(missing));return at<0?null:source.slice(0,at)+name+source.slice(at+missing.length)}
function sbChooseFood(mid,i,j){const m=sbMsgs(sbApp).find(m=>m.id===mid),c=m&&sbFoodChoices(m.choices)[i],name=c&&c.names[j];if(!name||!nutritionTable.find(name))return;
  const text=sbChoiceText(m.sourceText||"",c.missing,name);if(!text)return;if(typeof sbMenuRequest!=="undefined"&&sbMenuRequest){for(const k of ["must_include","notes"]){const v=sbChoiceText(sbMenuRequest[k]||"",c.missing,name);if(v)sbMenuRequest[k]=v}if(NU().menuRequest)NU().menuRequest=sbMenuRequest}$("sbIn").value=text;sbSend()}
function sbFoodSearch(mid){const m=sbMsgs(sbApp).find(m=>m.id===mid);sbClose();show("nutri");$("nuMealAdd").click();$("foodCatalog").open=true;$("foodCatalogQuery").value=m?.choices?.[0]?.missing||"";$("foodCatalogQuery").focus()}
const sbActShort=a=>a.type==="save_menu"?L("Menu prévu"):String((a.payload||{}).name||"").slice(0,80);
function sbRender(){const A=SB_APPS[sbApp],msgs=sbMsgs(sbApp);
  $("sbTitle").textContent=SB_NAME;$("sbSub").textContent=`${L("Avec")} ${A.label}`;
  document.querySelectorAll("[data-sbapp]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.sbapp===sbApp)));
  const parts=sbCtxParts(sbApp);
  $("sbCtx").innerHTML=parts.length?`<span class="small muted">${L("Partagé avec Sid'Bot :")}</span>`+parts.map(p=>{const on=sbShare[sbSK(sbApp,p)]??p.on;
    return `<button type="button" class="sb-chip" data-sbctx="${p.k}" aria-pressed="${on}">${on?(IC("tick")||""):""}${L(p.label)}</button>`}).join(""):
    `<span class="small muted">${L(sbApp==="note"?"Ouvre une note pour pouvoir la joindre. Tes mots de passe, documents et notes secrètes ne sont jamais envoyés.":"Rien d'autre que ta question n'est envoyé.")}</span>`;
  const list=$("sbList");
  list.innerHTML=msgs.length?msgs.map(sbBubble).join(""):`<div class="sb-empty"><b>${L("Pose ta question")}</b><span class="small muted">${L(A.hint)}</span>
    <div class="sb-sugg">${sbSuggest(sbApp).map(s=>`<button type="button" class="sb-chip" data-sbsugg="1">${L(s)}</button>`).join("")}</div></div>`;
  if(sbBusy)list.insertAdjacentHTML("beforeend",`<div class="sb-msg bot sb-wait" aria-live="polite"><span class="spin" aria-hidden="true"></span>${L("Sid'Bot réfléchit…")}</div>`);
  list.scrollTop=list.scrollHeight;
  $("sbImg").hidden=!sbImg;if(sbImg)$("sbImg").innerHTML=`<img src="${sbImg}" alt="${L("Photo de ton plat")}"><button type="button" class="linkbtn" id="sbImgDel">${L("Retirer la photo")}</button>`;
  $("sbSend").disabled=sbBusy;$("sbClear").hidden=!msgs.length;renderAiCards()}
function sbSuggest(app){return app==="journee"?["Qu'est-ce que j'ai de prévu cette semaine ?","Aide-moi à organiser ma journée"]:
  app==="forme"?["Que manger ce soir pour compléter ma journée ?","Explique-moi mon programme"]:["Corrige les fautes de la note ouverte","Résume la note ouverte","Exporte la note ouverte en PDF"]}
const sbActVerb=a=>a.type==="add_task"?"Ajouter à l'agenda":a.type==="add_note"?"Créer la note":a.type==="save_menu"?"Enregistrer le menu":a.type==="log_meal"?"Ajouter au repas":a.type==="edit_note"?"Voir la modification":a.type==="share_note_pdf"?"Exporter en PDF":"Appliquer";
const sbActLabel=a=>{const p=a.payload||{};if(a.type==="save_menu")return (p.meals||[]).map(m=>m.name+" : "+(m.items||[]).map(x=>`${x.name} ${qtyTxt(x)} (${x.kcal} kcal)`).join(", ")+" · "+Math.round((m.items||[]).reduce((t,x)=>t+x.kcal,0))+" kcal").join(" ; ");return a.type==="add_task"?`${p.title||""} · ${p.date||""}${p.time?" "+p.time:""}`:a.type==="add_note"?String(p.title||""):a.type==="edit_note"?L("Modifier la note ouverte"):a.type==="share_note_pdf"?L("La note ouverte, en PDF"):a.type==="log_meal"?`${p.name||""} · ${Math.round((p.items||[]).reduce((t,x)=>t+(+x.kcal||0),0))} kcal`:String(p.name||p.title||"")};
// ---- envoi ----
async function sbSend(retry){if(sbBusy)return;const i=$("sbIn");let text=i.value.trim();const app=sbApp,uid0=sbUid(),same=()=>sbUid()===uid0;
  if(retry){const last=sbMsgs(app,uid0).filter(m=>m.role==="user").pop();if(!last)return;text=last.content}
  if(!text)return;
  const fail=(code,again)=>{sbBusy=false;if(!same())return;sbPush(app,{id:uid(),role:"error",content:SB_ERR[code]||SB_ERR.unavailable,retry:!!again},uid0);sbRender()};
  if(!retry){sbPush(app,{id:uid(),role:"user",content:text.slice(0,4000),img:!!sbImg},uid0);i.value="";grow(i)}
  // v85 : Sid'Bot ne demande jamais les calories. Aliments tous connus de la table : proposition immédiate, sans réseau ni quota.
  if(app==="forme"&&!sbImg){sbBusy=true;try{await ciqualFoods()}catch{}sbBusy=false;if(!same())return;const local=sbLocalMeal(text);
    if(local){sbMenuRequest=null;sbPush(app,{id:uid(),role:"assistant",content:local.reply,actions:local.actions.filter(sbActOk),choices:local.choices||[],sourceText:text},uid0);sbRender();return}
    // « que manger ce soir », « fais-moi un dîner à 983 kcal » : vraie demande de menu, calée sur les kcal restantes et les réglages
    if(!sbMenuRequest&&session&&!isTrial()){const want=sbMenuIntent(text);
      if(want&&want.error){sbPush(app,{id:uid(),role:"assistant",content:want.error,actions:[]},uid0);sbRender();return}
      if(want)sbMenuRequest=want}}
  if(!session){fail("auth");return}if(isTrial()){fail("trial");return}if(!navigator.onLine){fail("offline",true);return}
  if(app==="forme"&&!(await nuConsent())){sbBusy=false;sbRender();return}
  if(!same())return;
  // les derniers échanges, du plus récent au plus ancien, tant que le total reste sous SB_HIST_CHARS
  const hist=/** @type {{role:string,content:string,image?:string}[]} */([]);let tot=0;
  for(const m of sbMsgs(app,uid0).filter(m=>m.role==="user"||m.role==="assistant").slice(-10).reverse()){const c=String(m.content).slice(0,4000);if(hist.length&&tot+c.length>SB_HIST_CHARS)break;tot+=c.length;hist.unshift({role:m.role,content:c})}
  if(sbImg&&hist.length){if(sbImg.length>SB_IMG_MAX){fail("bad_request");return}hist[hist.length-1].image=sbImg}
  sbBusy=true;sbRender();const ctl=sbCtl=new AbortController();const tm=setTimeout(()=>{try{ctl.abort()}catch(e){}},sbMenuRequest?80000:SB_TIMEOUT);
  try{// revue Codex : jeton et contexte figés pour le même compte que l'historique, vérifiés avant l'envoi
    const jwt=await token();if(!same()){clearTimeout(tm);sbBusy=false;return}const ctx=sbContext(app);
    const noteRef=ctx.note&&typeof noteOpenId!=="undefined"&&noteOpenId?noteOpenId:null,noteN=noteRef?noteFind(noteRef):null,noteVer=noteN?noteN.upd||0:0; // v78 : seule la note jointe, dans sa version envoyée
    const r=await fetch(SUPABASE_URL+"/functions/v1/sidbot",{method:"POST",signal:ctl.signal,
      headers:{apikey:SUPABASE_KEY,"Content-Type":"application/json",Authorization:"Bearer "+jwt},
      body:JSON.stringify({app,task:ctx.menu_request?"menu":"chat",locale:LANG==="en"?"en":"fr",messages:hist,context:ctx})});
    clearTimeout(tm);let j=null;try{j=await r.json()}catch(e){}
    if(!same()){sbBusy=false;return} // compte changé pendant la demande : la réponse est ignorée
    if(j&&j.usage)sbUse=j.usage;
    if(!r.ok||!j||j.error){const code=j&&j.error||(r.status===401?"auth":r.status===429?"rate":r.status===504?"timeout":"unavailable");
      fail(code,code==="rate"||code==="timeout"||code==="unavailable");return}
    sbImg=null;
    const actions=(Array.isArray(j.actions)?j.actions:[]).filter(sbActOk).slice(0,5).map(a=>({type:a.type,payload:a.payload,label:String(a.label||"").slice(0,160)}));
    sbPush(app,{id:uid(),role:"assistant",content:String(j.reply||"").slice(0,8000),actions,choices:sbFoodChoices(j.choices),sourceText:text,...(noteRef?{noteRef,noteVer,noteFull:!!(ctx.note&&ctx.note.complete)}:{})},uid0);sbBusy=false;sbRender()}
  catch(e){clearTimeout(tm);fail(e&&e.name==="AbortError"&&!$("sbSheet").hidden?"timeout":navigator.onLine?"unavailable":"offline",true)}}
function sbLocalMeal(text){
  if(typeof nutritionTable==="undefined")return null;let t=String(text),day=iso(today());
  const d=t.match(/\b(\d{4}-\d{2}-\d{2})\b/); // « C'était le … : note-le à la date AAAA-MM-JJ » (jour passé choisi dans Nutrition)
  if(d){if(d[1]>day||isNaN(Date.parse(d[1]+"T12:00:00Z")))return null;day=d[1];t=t.replace(/\s*(?:C'était le|It was on)[^.]*\.\s*$/i,"");if(/\d{4}-\d{2}-\d{2}/.test(t))return null}
  const hint=t.includes("·")?nutritionMenu.inferState(t.slice(t.indexOf("·"))):"unspecified",mode=hint!=="unspecified"?hint:NU().foodWeighingMode==="raw"?"raw":"cooked";
  return nutritionTable.mealProposal(t.replace(/\s*·.*$/,""),{date:day,locale:LANG==="en"?"en":"fr",prefer:mode})}
function sbMenuIntent(text){
  const s=nutritionTable.fold(text).replace(/['’`-]/g," ");
  if(/\b(j ai|je viens de|on a|i ve|i have|i)\s+(mange|pris|bu|ate|had|drank|eaten)\b/.test(s))return null;
  const food=/\b(menu|menus|repas|plat|plats|diner|dejeuner|collation|gouter|manger|meal|meals|dinner|lunch|breakfast|snack|dish|eat)\b/.test(s);
  const ask=/\b(propose|proposes|suggere|compose|prepare|genere|fais|donne|idee|idees|que manger|quoi manger|je veux|je voudrais|j aimerais|il me faut|plan|planifie|suggest|make|give|what (?:can|should|could) i eat|i want|i need)\b/.test(s);
  if(!food||!(ask||/\bmenu\b/.test(s)||/\d{3,4}\s*k?cal/.test(s)))return null;
  return typeof nuMenuRequestFromText==="function"?nuMenuRequestFromText(text):null}
// ---- actions proposées : validées ici, appliquées seulement après un toucher ----
const SB_D=/^\d{4}-\d{2}-\d{2}$/,SB_T=/^([01]\d|2[0-3]):[0-5]\d$/;
function sbActOk(a){if(!a||typeof a!=="object"||!a.payload||typeof a.payload!=="object")return false;const p=a.payload;
  if(a.type==="save_menu"){try{if(!NU().menuRequest)return false;const meals=p.meals.map(m=>({...m,items:nutritionTable.referenceItems(m.items,{prefer:NU().menuRequest.weighing_mode})}));if(meals.some(m=>!m.items))return false;nutritionMenu.menu({...p,meals},NU().menuRequest);p.meals=meals;return true}catch{return false}}
  if(a.type==="add_task")return typeof p.title==="string"&&p.title.trim()&&SB_D.test(p.date||"")&&(!p.time||SB_T.test(p.time));
  if(a.type==="add_note")return typeof p.title==="string"&&typeof (p.body??"")==="string";
  if(a.type==="edit_note")return typeof p.body==="string"&&p.body.length<=8000&&(p.title===undefined||(typeof p.title==="string"&&p.title.length<=300));
  if(a.type==="share_note_pdf")return true;
  // contrat figé avec Codex (v76) : {date,time?,name,items:[{name,qty,kcal,p,c,f,g?,unit_g?,unit_label?}]} ; kcal/p/c/f = totaux de la quantité
  if(a.type==="log_meal"){const items=nutritionTable.referenceItems(p.items);if(!items)return false;p.items=items;return typeof nuLogFromBot==="function"&&SB_D.test(p.date||"")&&(!p.time||SB_T.test(p.time))&&typeof p.name==="string"&&p.name.trim()!==""&&
    Array.isArray(p.items)&&p.items.length>0&&p.items.length<=30&&p.items.every(x=>x&&typeof x.name==="string"&&x.name.trim()&&["kcal","p","c","f"].every(k=>Number.isFinite(+x[k])&&+x[k]>=0&&+x[k]<1e4));}
  return false}
function sbApply(a){const p=a.payload;
  if(a.type==="save_menu"){const ok=nuSaveMenu(p);if(ok){sbMenuRequest=null;toast(L("Menu enregistré"))}return ok}
  if(a.type==="add_task"){const t={id:uid(),title:p.title.trim().slice(0,200),date:p.date,status:"à faire",tbc:false,cat:""};if(p.time)t.time=p.time;
    data.tasks.push(t);save();renderPlan();toast(`${L("Ajouté à l'agenda")} : ${t.title}`);return true}
  if(a.type==="add_note"){const n={id:uid(),title:p.title.trim().slice(0,200),body:String(p.body||"").slice(0,20000),createdAt:new Date().toISOString(),upd:Date.now()};
    if(p.folder&&typeof p.folder==="string")n.folder=p.folder.slice(0,80);NT().push(n);save();renderNotes();toast(`${L("Note créée")} : ${n.title}`);return true}
  if(a.type==="log_meal"){const ok=nuLogFromBot(p);if(ok)toast(`${L("Ajouté au repas")} : ${p.name}`);return !!ok}
  return false}
// v78 : modification de la note jointe — aperçu avant / après, puis « Remplacer » (annulable) ; jamais une note secrète, jamais une autre note
let sbOpenDiff=null;
function sbNoteOf(m){const n=m&&m.noteRef&&typeof noteFind==="function"?noteFind(m.noteRef):null;return n&&!n.secret?n:null}
const sbFmtRich=h=>/<(b|strong|i|em|u|s|mark|span|h2|h3|ul|ol|blockquote|a)\b/i.test(String(h||""));
// Markdown léger proposé par Sid'Bot → HTML de note (nettoyé ensuite par rtClean)
function sbMdToHtml(md){const inl=t=>esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g,"$1<i>$2</i>");
  const out=[];let list=null;const close=()=>{if(list){out.push(`</${list}>`);list=null}};
  for(const raw of String(md||"").split("\n")){const l=raw.replace(/\s+$/,"");let mm;
    if((mm=l.match(/^\s*[-*•]\s+(.*)$/))){if(list!=="ul"){close();out.push("<ul>");list="ul"}out.push(`<li>${inl(mm[1])}</li>`);continue}
    if((mm=l.match(/^\s*\d+[.)]\s+(.*)$/))){if(list!=="ol"){close();out.push("<ol>");list="ol"}out.push(`<li>${inl(mm[1])}</li>`);continue}
    close();if((mm=l.match(/^#{1,3}\s+(.*)$/))){out.push(`<h3>${inl(mm[1])}</h3>`);continue}
    out.push(l?`<div>${inl(l)}</div>`:"<div><br></div>")}
  close();return rtClean(out.join(""))}
// texte brut d'une note (recherche, aperçu) sans dépendre de l'affichage : innerText d'un élément hors page ne donne pas les retours à la ligne
function sbPlain(h){const d=document.createElement("div");d.innerHTML=h;d.querySelectorAll("br").forEach(b=>b.replaceWith("\n"));
  d.querySelectorAll("ol").forEach(o=>[...o.children].forEach((li,i)=>li.prepend(`${i+1}. `)));d.querySelectorAll("ul>li").forEach(li=>li.prepend("- "));
  d.querySelectorAll("div,p,li,h2,h3,blockquote").forEach(e=>e.append("\n"));return d.textContent.replace(/[ \t]+\n/g,"\n").replace(/\n{3,}/g,"\n\n").trim()}
function sbDiff(m,a,i){const n=sbNoteOf(m);if(!n)return `<p class="small muted">${L("La note jointe n'est plus disponible.")}</p>`;
  const nt=a.payload.title!==undefined?String(a.payload.title):n.title||"",nh=sbMdToHtml(a.payload.body);
  return `<div class="sb-diff" role="group" aria-label="${L("Modification proposée")}"><div class="sb-dcol"><span class="eyebrow">${L("Avant")}</span><b class="notr">${esc(n.title||"")}</b><div class="sb-dtxt note-rt notr">${n.html?rtClean(n.html):rtFromText(n.body)}</div></div>
    <div class="sb-dcol"><span class="eyebrow">${L("Après")}</span><b class="notr">${esc(nt)}</b><div class="sb-dtxt note-rt notr">${nh}</div></div>
    ${sbFmtRich(n.html)?`<p class="small muted">${L("La mise en forme actuelle (couleurs, surlignages) sera remplacée par celle proposée.")}</p>`:""}
    <div class="two"><button type="button" class="btn ghost" data-sbdiffno="1">${L("Garder ma note")}</button><button type="button" class="btn" data-sbdiffok="${m.id}:${i}">${L("Remplacer la note")}</button></div></div>`}
function sbEditApply(m,a){const n=sbNoteOf(m);if(!n){toast("La note jointe n'est plus disponible.");return false}
  if(!m.noteFull){toast("La note était trop longue pour être envoyée en entier : Sid'Bot ne peut pas la remplacer.");return false}
  if((n.upd||0)!==m.noteVer){toast("La note a changé depuis ta demande : redemande à Sid'Bot.");return false}
  const old={title:n.title||"",body:n.body||"",html:n.html},nh=sbMdToHtml(a.payload.body),nt=a.payload.title!==undefined?String(a.payload.title).slice(0,300):old.title;
  undoable("Note modifiée",[n.id],()=>{n.title=nt;n.html=nh;n.body=sbPlain(nh);n.upd=Date.now()},
    {after:()=>{if(noteOpenId===n.id&&typeof rtSet==="function"){$("noteTitle").value=n.title;rtSet(n)}renderNotes()},revert:()=>{n.title=old.title;n.body=old.body;if(old.html===undefined)delete n.html;else n.html=old.html;n.upd=Date.now()}});
  return true}
// ---- évènements ----
$("sbForm").addEventListener("submit",e=>{e.preventDefault();sbSend()});
$("sbIn").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!matchMedia("(pointer:coarse)").matches){e.preventDefault();sbSend()}});
$("sbIn").addEventListener("input",e=>grow(e.target));
$("sbClose").addEventListener("click",sbClose);
$("sbSheet").addEventListener("click",e=>{if(e.target.id==="sbSheet"){sbClose();return}
  const ap=e.target.closest("[data-sbapp]");if(ap){if(ap.dataset.sbapp==="note"){sbClose();ncOpen();return}sbApp=ap.dataset.sbapp;sbImg=null;sbRender();return}
  const cx=e.target.closest("[data-sbctx]");if(cx){const p=sbCtxParts(sbApp).find(x=>x.k===cx.dataset.sbctx);if(!p)return;const k=sbSK(sbApp,p);sbShare[k]=!(sbShare[k]??p.on);sbRender();return}
  const food=e.target.closest("[data-sbfood]");if(food){const [mid,i,j]=food.dataset.sbfood.split(":");sbChooseFood(mid,+i,+j);return}
  const search=e.target.closest("[data-sbsearch]");if(search){sbFoodSearch(search.dataset.sbsearch);return}
  const sg=e.target.closest("[data-sbsugg]");if(sg){$("sbIn").value=sg.textContent;sbSend();return}
  if(e.target.closest("[data-sbretry]")){const h=sbHist();h[sbApp]=sbMsgs(sbApp).filter(m=>m.role!=="error");sbSave(h);sbSend(true);return}
  if(e.target.closest("#sbImgDel")){sbImg=null;sbRender();return}
  if(e.target.closest("#sbClear")){sbClear(sbApp);sbRender();toast("Conversation effacée de cet appareil");return}
  const ac=e.target.closest("[data-sbact]");if(ac){const [mid,ix]=ac.dataset.sbact.split(":"),h=sbHist(),m=(h[sbApp]||[]).find(x=>x.id===mid),a=m&&m.actions&&m.actions[+ix];
    if(!a||a.done||!sbActOk(a))return;
    if(a.type==="edit_note"){sbOpenDiff=sbOpenDiff===mid+":"+ix?null:mid+":"+ix;sbRender();return}
    if(a.type==="share_note_pdf"){const n=sbNoteOf(m);if(!n){toast("La note jointe n'est plus disponible.");return}const u0=sbUid(),app0=sbApp;
      noteExportPdf(n).then(ok=>{if(!ok||sbUid()!==u0)return;const h2=sbHist(u0),m2=(h2[app0]||[]).find(x=>x.id===mid),a2=m2&&m2.actions&&m2.actions[+ix];if(a2){a2.done=true;sbSave(h2,u0)}sbRender()});return} // revue Codex : compte figé, « Exporté » seulement si réussi
    if(sbApply(a)){a.done=true;sbSave(h);sbRender()}return}
  if(e.target.closest("[data-sbdiffno]")){sbOpenDiff=null;sbRender();return}
  const dk=e.target.closest("[data-sbdiffok]");if(dk){const [mid,ix]=dk.dataset.sbdiffok.split(":"),h=sbHist(),m=(h[sbApp]||[]).find(x=>x.id===mid),a=m&&m.actions&&m.actions[+ix];
    if(!a||a.done||!sbActOk(a))return;if(sbEditApply(m,a)){a.done=true;sbOpenDiff=null;sbSave(h);sbRender()}}});
// le bouton Sid'Bot du bandeau (même place dans les trois apps)
document.addEventListener("click",e=>{const b=e.target.closest("[data-sidbot]");if(b){e.preventDefault();sbOpen(b.dataset.sidbot||sbAppOfView(data.ui.view))}});
// v76 : anciennes adresses du connecteur (créées avant Sid'Bot) : on peut encore les voir et les retirer, plus en créer
let mcpRows=[];
async function mcpLoad(){const sec=$("mcpOld");if(!sec)return;if(!session||isTrial()){sec.hidden=true;return}
  try{mcpRows=await api("/rest/v1/mcp_tokens?select=hash,created_at,last_used&order=created_at",{token:await token()})||[]}catch(e){mcpRows=[]}
  sec.hidden=!mcpRows.length;const d=v=>v?new Date(v).toLocaleDateString(LANG==="en"?"en-GB":"fr-BE",{day:"numeric",month:"short",year:"numeric"}):"";
  $("mcpList").innerHTML=mcpRows.map(r=>`<div class="row mcp-it"><div class="grow"><b>${esc(L("Adresse du"))} ${esc(d(r.created_at))}</b><span class="small muted">${r.last_used?`${esc(L("Utilisée le"))} ${esc(d(r.last_used))}`:esc(L("Pas encore utilisée"))}</span></div><button type="button" class="btn ghost sm" data-mcpdel="${esc(r.hash)}">${L("Retirer")}</button></div>`).join("")}
$("mcpList").addEventListener("click",async e=>{const b=e.target.closest("[data-mcpdel]");if(!b)return;
  if(!b.dataset.armed){b.dataset.armed="1";b.textContent=L("Confirmer");return}
  try{await api("/rest/v1/mcp_tokens?hash=eq."+encodeURIComponent(b.dataset.mcpdel),{method:"DELETE",token:await token()});toast("Adresse retirée");mcpLoad()}
  catch(ex){toast("Impossible pour l'instant")}});
// v76 (revue Codex) : à la déconnexion ou au changement de compte, la demande en cours est annulée et les choix de partage oubliés
let sbLastUid=null;setInterval(()=>{const u=sbUid();if(sbLastUid!==null&&u!==sbLastUid){if(sbCtl){try{sbCtl.abort()}catch(e){}}sbBusy=false;sbShare={};sbMenuRequest=null;sbUse={};if(!$("sbSheet").hidden)sbClose();ncClose();ncReset()}sbLastUid=u},1000);

/* ---------- v81 (demande de Sid) : depuis Sid'Note, Sid'Bot redirige vers Claude, comme avant la v76 ----------
   Plus aucun appel à la fonction « sidbot » (ni à sa clé API) depuis Sid'Note. Claude lit et modifie les notes par le connecteur
   Sid'Note (fonction « mcp », adresse personnelle sidcompagnon.com/mcp/<clé>, empreinte dans mcp_tokens) ; les PDF et photos joints sont lus
   par lire_note. Raccourci d'origine (v40) : la fenêtre « Ajouter un connecteur personnalisé » de Claude s'ouvre déjà remplie.
   Branchement confirmé quand Claude a utilisé l'adresse (mcp_tokens.last_used → data.prefs.aiOk). Jamais de note secrète dans le lien. */
const NC_MCP="https://sidcompagnon.com/mcp/";
const NC={ask:q=>"https://claude.ai/new"+(q?"?q="+encodeURIComponent(q):""),
  add:u=>"https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName="+encodeURIComponent(MARQUES.note)+"&connectorUrl="+encodeURIComponent(u)};
let ncW={uid:"",url:"",hash:"",busy:false,err:"",poll:null,prompt:"",linked:null};
// relecture Codex : tout l'état du raccourci appartient à un compte ; il est oublié au changement de compte ou à la déconnexion
function ncReset(){if(ncW.poll)clearInterval(ncW.poll);$("ncBody")?.replaceChildren();ncW={uid:sbUid(),url:"",hash:"",busy:false,err:"",poll:null,prompt:"",linked:null}}
const ncHex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
const ncKey=()=>{const a=crypto.getRandomValues(new Uint8Array(32));let s="";for(const x of a)s+=String.fromCharCode(x);return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")};
async function ncCreate(){
  const owner=sbUid(),key=ncKey(),hash=ncHex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(key)));
  const access=await token();
  if(sbUid()!==owner)throw new Error("Compte changé");
  await api("/rest/v1/mcp_tokens",{method:"POST",token:access,headers:{Prefer:"return=minimal"},body:{hash,user_id:owner,label:"Claude"}});
  return {url:NC_MCP+key,hash}}
// note ouverte (jamais secrète) : Claude la lira par le connecteur, avec ses pièces jointes
function ncNotePrompt(){if(data.ui.view!=="notes"||$("noteEdit").hidden)return "";const n=typeof noteOpenId!=="undefined"&&noteOpenId&&typeof noteFind==="function"?noteFind(noteOpenId):null;
  if(!n||n.secret)return "";const t=String(n.title||"").trim().slice(0,120)||L("Note sans titre");
  return T3(`Ouvre ma note « ${t} » (id ${n.id}) dans ${MARQUES.note} avec lire_note (pièces jointes comprises). `,`Open my note “${t}” (id ${n.id}) in ${MARQUES.note} with lire_note (attachments included). `)}
function ncSheet(){let el=$("ncSheet");if(el)return el;el=document.createElement("div");el.className="sheet-bg";el.id="ncSheet";el.hidden=true;
  el.innerHTML=`<div class="sheet card nc-sheet" role="dialog" aria-modal="true" aria-labelledby="ncTitle"><div class="sheet-head"><b id="ncTitle" class="notr"></b><button type="button" class="x" id="ncClose" aria-label="${esc(L("Fermer"))}"><span class="gi gi-close" aria-hidden="true"></span></button></div><div id="ncBody"></div></div>`;
  document.body.appendChild(el);
  el.addEventListener("click",e=>{if(e.target===el||e.target.closest("#ncClose")){ncClose();return}
    if(e.target.closest("[data-ncadd]")){setTimeout(()=>{if(!ncW.poll)ncW.poll=setInterval(ncCheck,3000)},800);return}
    if(e.target.closest("[data-ncnew]")){ncW.url="";ncW.hash="";ncW.linked=false;ncNew();return}
    if(e.target.closest("[data-nccopy]")){navigator.clipboard.writeText(ncW.url).then(()=>toast("Adresse copiée"),()=>toast("Copie impossible : sélectionne-la et copie-la"));return}});
  return el}
function ncClose(){const el=$("ncSheet");if(el)el.hidden=true;if(ncW.poll){clearInterval(ncW.poll);ncW.poll=null}}
function ncNew(){if(ncW.busy||!session||isTrial())return;const w=ncW,u=sbUid();w.busy=true;w.err="";ncRender();
  ncCreate().then(r=>{if(ncW===w&&sbUid()===u){w.url=r.url;w.hash=r.hash;w.linked=false;if(!w.poll)w.poll=setInterval(ncCheck,3000)}})
    .catch(ex=>{if(ncW===w)w.err=ex instanceof TypeError?"Pas de connexion internet":"Création impossible pour l'instant"}).finally(()=>{w.busy=false;if(ncW===w)ncRender()})}
function ncRender(){const b=$("ncBody");if(!b)return;const ok=ncW.linked===true,q=ncW.prompt;
  $("ncTitle").textContent=`${MARQUES.bot} · Claude`;
  const conn=ok?`<div class="ai-wait"><b class="ok">${GI("tick")} ${esc(L("Connecteur Sid'Note branché sur Claude"))}</b></div><button type="button" class="btn ghost" data-ncnew="1" style="width:100%;margin-top:8px">${esc(L("Rebrancher le connecteur"))}</button>`
    :ncW.linked===null?`<button type="button" class="btn ghost" disabled style="width:100%;margin-top:8px">${esc(L("Vérification…"))}</button>`
    :ncW.url?`<a class="btn ghost" href="${esc(NC.add(ncW.url))}" target="_blank" rel="noopener" data-ncadd="1" style="width:100%;margin-top:8px">${esc(L("Ajouter le connecteur Sid'Note à Claude"))}</a>
      <div class="small muted" style="margin-top:6px">${esc(L("Claude s'ouvre avec Sid'Note déjà rempli : touche simplement « Ajouter », puis reviens ici."))}</div>
      <details class="ai-more"><summary class="small">${esc(L("Voir mon adresse (si besoin)"))}</summary><div class="mcp-url notr">${esc(ncW.url)}</div><button type="button" class="btn ghost" data-nccopy="1" style="width:100%;margin-top:8px">${esc(L("Copier l'adresse"))}</button></details>`
    :`<button type="button" class="btn ghost" disabled style="width:100%;margin-top:8px">${esc(L(ncW.err||"Préparation du raccourci…"))}</button>${ncW.err?`<button type="button" class="btn ghost" data-ncnew="1" style="width:100%;margin-top:8px">${esc(L("Réessayer"))}</button>`:""}`;
  b.innerHTML=`<p class="small muted">${esc(L("Pour tes notes, Sid'Bot passe la main à Claude. Claude lit tes notes et leurs PDF par le connecteur Sid'Note ; les notes secrètes ne sont jamais accessibles."))}</p>
    ${q?`<div class="ai-prompt notr">${esc(q)}</div>`:""}
    <a class="btn" href="${esc(NC.ask(q))}" target="_blank" rel="noopener" id="ncGo" style="width:100%;margin-top:8px">${esc(L("Ouvrir Claude"))}</a>
    <div class="ai-step" style="margin-top:14px"><b>${esc(L("Raccourci du connecteur Sid'Note"))}</b>${conn}</div>`}
// branché = une adresse de ce compte a déjà été utilisée par Claude (mcp_tokens.last_used), vérifié à chaque ouverture
async function ncCheck(){const w=ncW,u=sbUid();if(!$("ncSheet")||$("ncSheet").hidden){if(w.poll){clearInterval(w.poll);w.poll=null}return}
  try{const r=await api(`/rest/v1/mcp_tokens?select=last_used${w.hash?`&hash=eq.${w.hash}`:""}&last_used=not.is.null&limit=1`,{token:await token()});
    if(ncW!==w||sbUid()!==u)return;const on=Array.isArray(r)&&r.length>0;
    if(on){if(w.poll){clearInterval(w.poll);w.poll=null}if(w.hash){data.prefs.aiOk=new Date().toISOString();data.prefs.ai="claude";save()}w.hash="";w.url=""}
    const first=w.linked===null;w.linked=on;ncRender();if(first&&!on&&!w.url)ncNew()}catch(e){if(ncW===w&&w.linked===null){w.linked=false;ncRender();if(!w.url)ncNew()}}}
function ncOpen(prompt){if(ncW.uid!==sbUid())ncReset();const el=ncSheet();ncW.prompt=String(prompt||"")||ncNotePrompt();el.hidden=false;ncRender();
  if(ncW.url){if(!ncW.poll)ncW.poll=setInterval(ncCheck,3000)}else{ncW.linked=null;ncRender();ncCheck()}}

/* ---------- v38 : Face ID / Touch ID (WebAuthn + extension PRF) ---------- */
// Une clé d'accès (passkey) propre à Sid'note donne, après Face ID, un secret (PRF) qui chiffre le code à 5 chiffres sur cet appareil.
// Rien ne part sur le serveur : localStorage « sidnote-bio-<uid> » = {cred, salt, main?, notes?} (main = mots de passe + documents).
// Face ID ne fait que retrouver le code : tout le reste (phrase secrète, coffres) ne change pas, et le code marche toujours.
const bioLsKey=()=>"sidnote-bio-"+session.user.id;
const bioStore=()=>session&&ls.get(bioLsKey())||null;
// v39 : seulement si l'appareil a vraiment Face ID / Touch ID (capteur de l'appareil, pas une clé USB)
let bioPlat=false;try{PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().then(v=>{bioPlat=!!v;try{renderBio()}catch(e){}}).catch(()=>{})}catch(e){}
const bioOk=()=>!!(window.PublicKeyCredential&&navigator.credentials&&window.isSecureContext&&session&&!isTrial()&&bioPlat);
const bioHas=ctx=>{const s=bioStore();return !!(s&&s[ctx])};
const bioName=()=>/iPhone|iPad|Macintosh/.test(navigator.userAgent)?"Face ID":L("l'empreinte");
const bioUse=()=>`${L("Utiliser")} ${bioName()}`;
async function bioKey(first){if(CC())return CC().bioKey(first);const hk=await crypto.subtle.importKey("raw",first,"HKDF",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"HKDF",hash:"SHA-256",salt:new Uint8Array(0),info:new TextEncoder().encode("sidnote-bio")},hk,{name:"AES-GCM",length:256},false,["encrypt","decrypt"])}
// Face ID → clé tirée du secret de la passkey
async function bioPrf(s){
  const r=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rpId:location.hostname,timeout:60000,userVerification:"required",
    allowCredentials:[{type:"public-key",id:b64d(s.cred)}],extensions:{prf:{eval:{first:b64d(s.salt)}}}}});
  const p=r.getClientExtensionResults().prf,first=p&&p.results&&p.results.first;if(!first)throw new Error("noprf");return bioKey(first)}
// code retrouvé par Face ID (null si annulé ou impossible)
// v39 : erreurs Face ID relevées (table client_errors) pour comprendre ce qui bloque sur un iPhone donné
const bioErr=(where,e)=>{try{reportErr(`bio ${where}: ${e&&e.name||""} ${e&&e.message||e}`.slice(0,400),"")}catch(x){}};
const bioMsg=e=>e&&e.name==="NotAllowedError"?"Face ID annulé":e&&e.message==="noprf"?"Ton appareil ne permet pas le déverrouillage biométrique ici (iOS 18 ou plus, ou un Android récent)":`${L("Face ID indisponible")} (${e&&e.name||"?"})`;
async function bioCode(ctx){const s=bioStore();if(!s||!s[ctx])return null;try{return (await decJ(await bioPrf(s),s[ctx])).c}catch(e){if(!(e&&e.name==="NotAllowedError"))bioErr("get",e);return null}}
function bioDrop(ctx){const s=bioStore();if(!s)return;delete s[ctx];if(!s.main&&!s.notes)ls.del(bioLsKey());else ls.set(bioLsKey(),s);renderBio()}
// le code qui ouvre chaque coffre de cet appareil (vérifié avant d'être gardé)
const bioCtxs=()=>[...((vaultOn()||(data.docVault&&data.docVault.chk))?["main"]:[]),...(nsOn()?["notes"]:[])];
async function bioCheck(ctx,code){try{const v=ctx==="notes"?data.noteVault:(vaultOn()?data.vault:data.docVault);await vOpen(v,code,ctx);return true}catch(e){return false}}
// ajoute un coffre à Face ID quand la passkey existe déjà (un seul Face ID) ; sinon activation complète
async function bioAdd(ctx,code){const s=bioStore();
  if(!(s&&s.cred))return bioEnable({[ctx]:code});
  try{s[ctx]=await encJ(await bioPrf(s),{c:code});ls.set(bioLsKey(),s);renderBio();toast(`${bioName()} ${L("est activé")}`)}catch(e){bioErr("add",e);toast(bioMsg(e))}}
// v39 : proposé tout seul juste après avoir tapé (ou choisi) le bon code, une fois ; « Plus tard » → reproposé dans 30 jours
let bioOffered=new Set();
let bioDiagSent=false;
function bioOffer(ctx,code){
  // v41 : si Face ID n'est pas proposé alors qu'on vient de taper le bon code, on envoie la raison (pour comprendre sur l'iPhone de Sid)
  if(!bioOk()&&session&&!isTrial()&&!bioDiagSent){bioDiagSent=true;bioErr("diag",{name:"pas proposé",message:`pkc=${!!window.PublicKeyCredential} plat=${bioPlat} secure=${!!window.isSecureContext} standalone=${typeof standalone==="function"?standalone():"?"}`})}
  if(!bioOk()||!code||bioHas(ctx)||bioOffered.has(ctx))return;
  const no=ls.get("sidnote-bio-no-"+session.user.id)||0;if(Date.now()-no<30*864e5)return;bioOffered.add(ctx);
  setTimeout(()=>openActions(`${L("Ouvrir avec")} ${bioName()} ?`,[{l:`${L("Activer")} ${bioName()}`,fn:()=>bioAdd(ctx,code)},{l:"Plus tard",fn:()=>ls.set("sidnote-bio-no-"+session.user.id,Date.now())}]),350)}
// v39 : en arrivant sur un coffre verrouillé, Face ID se lance tout seul (pendant le toucher : Safari l'exige)
const bioAutoAt={};
function bioAuto(ctx,go){if(!bioHas(ctx)||Date.now()-(bioAutoAt[ctx]||0)<4000)return;bioAutoAt[ctx]=Date.now();go()}
async function bioEnable(pre){
  if(!bioOk())return toast("Ce navigateur ne permet pas Face ID");
  const ctxs=pre?Object.keys(pre):bioCtxs();if(!ctxs.length)return toast("Choisis d'abord un code (Mots de passe ou Documents)");
  // 1) la passkey (tout de suite, pendant le toucher : Safari l'exige)
  let cred,first;const salt=crypto.getRandomValues(new Uint8Array(32));
  const opts=/** @type {(ev:boolean)=>any} */(ev=>({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:MARQUES.compagnon,id:location.hostname},
      user:{id:crypto.getRandomValues(new Uint8Array(16)),name:accEmail()||MARQUES.compagnon,displayName:MARQUES.compagnon},pubKeyCredParams:[{type:"public-key",alg:-7},{type:"public-key",alg:-257}],
      authenticatorSelection:{authenticatorAttachment:"platform",residentKey:"preferred",userVerification:"required"},timeout:60000,attestation:"none",extensions:{prf:ev?{eval:{first:salt}}:{}}}}));
  try{let c;try{c=await navigator.credentials.create(opts(true))}catch(e){if(e&&e.name==="NotAllowedError")throw e;bioErr("create-eval",e);c=await navigator.credentials.create(opts(false))}
    const p=c.getClientExtensionResults().prf||{};if(!p.enabled&&!(p.results&&p.results.first))throw new Error("noprf");
    cred=b64e(c.rawId);first=p.results&&p.results.first}
  catch(e){if(!(e&&e.name==="NotAllowedError"))bioErr("create",e);toast(bioMsg(e));return}
  const s={cred,salt:b64e(salt)};
  // 2) les codes de cet appareil (déjà connus quand Face ID est proposé juste après le code)
  const codes={...(pre||{})};
  for(const ctx of pre?[]:ctxs){const isN=ctx==="notes";
    if(isV2(isN?data.noteVault:(vaultOn()?data.vault:data.docVault))&&!mkHas(ctx))continue; // coffre pas encore ouvert sur cet appareil
    const code=await askPin({mode:"unlock",head:bioName(),sub:isN?"Entre le code de tes notes secrètes.":"Entre ton code (mots de passe et documents).",verify:c=>bioCheck(ctx,c)});
    if(code)codes[ctx]=code}
  if(!Object.keys(codes).length)return toast("Face ID n'a pas été activé");
  // 3) chiffrés avec le secret de la passkey (si l'appareil ne l'a pas donné à la création, on le redemande par Face ID)
  const fin=async k=>{for(const ctx in codes)s[ctx]=await encJ(k,{c:codes[ctx]});ls.set(bioLsKey(),s);renderBio();toast(`${bioName()} ${L("est activé")}`)};
  if(first)return fin(await bioKey(first));
  openActions(bioName(),[{l:`${L("Confirmer avec")} ${bioName()}`,fn:async()=>{try{await fin(await bioPrf(s))}catch(e){if(!(e&&e.name==="NotAllowedError"))bioErr("confirm",e);toast(bioMsg(e))}}}]);
}
function renderBio(){const c=$("bioCard");if(!c)return;const on=bioOk()&&bioCtxs().length>0;c.hidden=!on;if(!on)return;
  const s=bioStore(),act=!!(s&&(s.main||s.notes));$("bioT").textContent=bioName();$("bioBtn").textContent=L(act?"Désactiver":"Activer");
  $("bioS").textContent=L(act?"Activé sur cet appareil : touche le bouton sous le clavier du code pour ouvrir tes notes secrètes. Le code marche toujours.":"Ouvre tes notes secrètes sans taper ton code. Le code reste toujours possible. Propre à cet appareil.")}
$("bioBtn").addEventListener("click",()=>{if(bioHas("main")||bioHas("notes")){ls.del(bioLsKey());renderBio();toast(`${bioName()} ${L("est désactivé")}`)}else bioEnable()});
// bouton sous le clavier de la fenêtre de code (documents, notes secrètes)
$("psBio").addEventListener("click",async()=>{const cur=ps;if(!cur||!cur.ctx||cur.busy)return;
  const code=await bioCode(cur.ctx);if(!code||ps!==cur)return;
  cur.busy=true;const ok=await cur.verify(code);if(ps!==cur)return;cur.busy=false;
  if(ok){psEnd(code);return}bioDrop(cur.ctx);psFail("Ton code a changé : tape-le, puis réactive Face ID dans Réglages.")});

/* ---------- mots de passe (coffre chiffré par un code à 5 chiffres) ---------- */
// Le code ne quitte jamais l'appareil : il sert à fabriquer une clé (PBKDF2) qui chiffre chaque entrée (AES-GCM).
// Le serveur ne reçoit que du texte chiffré. Sans le code, impossible de relire les mots de passe.
const PIN_LEN=5,PIN_ITER=600000;
const PW=()=>data.pwds||(data.pwds=[]);
const b64e=u=>{let s="";const a=new Uint8Array(u);for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s)};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pinKey(pin,salt,iter){if(CC())return CC().pinKey(pin,salt,iter);
  const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(pin),"PBKDF2",false,["deriveKey"]);
  return crypto.subtle.deriveKey({name:"PBKDF2",salt:b64d(salt),iterations:iter,hash:"SHA-256"},base,{name:"AES-GCM",length:256},false,["encrypt","decrypt"]);
}
async function encJ(key,obj){if(CC())return CC().encJ(key,obj);const iv=crypto.getRandomValues(new Uint8Array(12));
  const ct=await crypto.subtle.encrypt({name:"AES-GCM",iv},key,new TextEncoder().encode(JSON.stringify(obj)));return{iv:b64e(iv),ct:b64e(ct)}}
async function decJ(key,e){if(CC())return CC().decJ(key,e);const pt=await crypto.subtle.decrypt({name:"AES-GCM",iv:b64d(e.iv)},key,b64d(e.ct));return JSON.parse(new TextDecoder().decode(pt))}
const vaultOn=()=>!!(data.vault&&data.vault.chk);

/* ---------- v32 : coffre renforcé (phrase secrète + code de l'appareil) ---------- */
// Avant : la clé venait du code à 5 chiffres seul (100 000 possibilités, faciles à essayer avec les données du serveur).
// Maintenant : la vraie clé vient d'une phrase secrète (10 caractères ou plus) qui ne quitte jamais l'appareil.
// - data.phx = {id, salt, iter, chk, at, rec?} : de quoi vérifier la phrase ; clé maître MK = PBKDF2(phrase, salt).
// - coffre v2 = {id, v:2, wk, chk, at, uni?} : clé aléatoire VK, rangée chiffrée par MK (wk) ; les éléments sont chiffrés avec VK.
// - sur chaque appareil, MK est gardée chiffrée par le code à 5 chiffres (localStorage « sidnote-mk-<uid> »),
//   une entrée par usage : main = mots de passe + documents, notes = notes secrètes.
// Le code ne sert donc qu'à déverrouiller sur l'appareil : sans l'appareil, le deviner ne sert à rien.
// Nouvel appareil ou code oublié : on entre la phrase (ou le mot de passe du compte si la récupération est activée), puis on choisit le code.
// Les anciens coffres (code seul) passent au nouveau format au déverrouillage (v2Upgrade), sans perte.
const PH_MIN=10;
let phMem=null; // clé maître en mémoire le temps que l'app est ouverte (effacée dès qu'on la quitte)
const isV2=v=>!!(v&&v.v===2&&v.wk);
const phOn=()=>!!(data.phx&&data.phx.chk);
const rnd=n=>b64e(crypto.getRandomValues(new Uint8Array(n)));
const rawKey=raw=>CC()?CC().rawKey(raw):crypto.subtle.importKey("raw",b64d(raw),"AES-GCM",false,["encrypt","decrypt"]);
const mkLsKey=()=>"sidnote-mk-"+session.user.id;
const mkStore=()=>{const s=ls.get(mkLsKey());return s&&data.phx&&s.phx===data.phx.id?s:{}};
const mkHas=ctx=>!!mkStore()[ctx];
const ctxOf=v=>v&&data.noteVault&&v.id===data.noteVault.id?"notes":"main";
async function phDerive(ph,salt,iter){if(CC())return CC().phDerive(ph,salt,iter||PIN_ITER);
  const base=await crypto.subtle.importKey("raw",new TextEncoder().encode(String(ph).normalize("NFC")),"PBKDF2",false,["deriveBits"]);
  const raw=b64e(await crypto.subtle.deriveBits({name:"PBKDF2",salt:b64d(salt),iterations:iter||PIN_ITER,hash:"SHA-256"},base,256));
  return {raw,key:await rawKey(raw)}}
async function phCheck(ph){const x=data.phx,mk=await phDerive(ph,x.salt,x.iter);await decJ(mk.key,x.chk);return mk} // erreur si la phrase est fausse
async function mkWrap(ctx,code,mk){const s=mkStore(),salt=rnd(16);s.phx=data.phx.id;s[ctx]={salt,...await encJ(await pinKey(code,salt,PIN_ITER),{k:mk.raw})};ls.set(mkLsKey(),s);
  if(bioHas(ctx))bioDrop(ctx);bioOffer(ctx,code)} // nouveau code sur cet appareil : Face ID est (re)proposé avec ce code
async function mkUnwrap(ctx,code){const w=mkStore()[ctx];if(!w)throw new Error("nodev");const raw=(await decJ(await pinKey(code,w.salt,PIN_ITER),w)).k;return {raw,key:await rawKey(raw)}}
async function v2Make(mk,ok,extra){const raw=rnd(32),key=await rawKey(raw),now=Date.now();
  return {v:{id:uid(),v:2,wk:await encJ(mk.key,{k:raw}),chk:await encJ(key,{ok}),createdAt:new Date(now).toISOString(),at:now,...(extra||{})},key}}
async function v2Key(v,mk){const key=await rawKey((await decJ(mk.key,v.wk)).k);await decJ(key,v.chk);return key}
// clé d'un coffre à partir du code tapé ; erreur si le code est faux (ou si cet appareil n'a pas encore la phrase)
async function vOpen(v,code,ctx){
  if(!isV2(v)){const k=await pinKey(code,v.salt,v.iter||PIN_ITER);await decJ(k,v.chk);return k}
  const mk=await mkUnwrap(ctx||ctxOf(v),code),k=await v2Key(v,mk);phMem=mk;setTimeout(phPwOffer,1500);return k}
document.addEventListener("visibilitychange",()=>{if(document.hidden)phMem=null});

// fenêtre de la phrase secrète : mode "new" (choisir, deux fois) ou "enter" ; renvoie {mk, ph} ou null
let phRes=null,phMode="enter",phOpt={};
function askPhrase(o){return new Promise(res=>{
  if(phRes)phEnd(null);
  phRes=res;phOpt=o;delete $("phForgot").dataset.armed;$("phForgot").textContent=L("Phrase oubliée ?");phMode=o.mode==="new"&&!phOn()?"new":"enter";const nw=phMode==="new";
  $("phTitle").textContent=L(o.title||(nw?"Ta phrase secrète":"Phrase secrète"));
  $("phText").textContent=L(o.text||(nw?"Choisis une phrase d'au moins 10 caractères, facile à retenir pour toi (par exemple trois mots et un chiffre). C'est elle qui protège vraiment tes coffres : elle ne quitte jamais ton appareil, même le serveur ne la connaît pas.":"Entre ta phrase secrète."));
  $("ph2Wrap").hidden=!nw;["phIn","ph2In"].forEach(i=>{$(i).value="";$(i).type="password"});$("phErr").hidden=true;
  $("phLater").textContent=L(o.later||"Annuler");$("phOk").disabled=false;$("phOk").textContent=L("Valider");
  $("phForgot").hidden=nw;$("phSheet").hidden=false;setTimeout(()=>$("phIn").focus(),80)})}
function phEnd(v){$("phSheet").hidden=true;["phIn","ph2In"].forEach(i=>$(i).value="");const r=phRes;phRes=null;if(r)r(v)}
const phFail=m=>{$("phErr").textContent=L(m);$("phErr").hidden=false;$("phOk").disabled=false;$("phOk").textContent=L("Valider")};
$("phForm").addEventListener("submit",async e=>{e.preventDefault();if(!phRes)return;const ph=$("phIn").value;
  if(phMode==="new"){
    if(ph.trim().length<PH_MIN)return phFail("La phrase doit faire au moins 10 caractères.");
    if(/^\d+$/.test(ph.trim()))return phFail("Pas seulement des chiffres : ajoute des mots.");
    if(ph!==$("ph2In").value)return phFail("Les deux phrases ne sont pas identiques.");
  }else if(!ph)return;
  $("phOk").disabled=true;$("phOk").textContent=L("Vérification…");
  try{
    if(phMode==="new"){
      // une phrase a peut-être déjà été choisie sur un autre appareil : on vérifie avant d'en créer une
      try{await pull()}catch(x){}
      if(phOn()){phMode="enter";$("ph2Wrap").hidden=true;$("phForgot").hidden=false;$("phIn").value="";$("ph2In").value="";
        return phFail("Une phrase secrète a déjà été choisie sur un autre appareil : entre-la.")}
      const salt=rnd(16),now=Date.now(),mk=await phDerive(ph,salt,PIN_ITER);
      data.phx={id:uid(),salt,iter:PIN_ITER,chk:await encJ(mk.key,{ok:"sidnote-phrase"}),createdAt:new Date(now).toISOString(),at:now};save();
      phMem=mk;phEnd({mk,ph,created:true});return}
    const mk=await phCheck(ph);phMem=mk;phEnd({mk,ph});
  }catch(ex){phFail(phMode==="new"?"Ce navigateur ne permet pas de chiffrer les données.":"Phrase incorrecte.")}});
["phIn","ph2In"].forEach(i=>$(i).addEventListener("input",()=>{$("phErr").hidden=true}));
$("phLater").addEventListener("click",()=>phEnd(null));$("phClose").addEventListener("click",()=>phEnd(null));
$("phForgot").addEventListener("click",async()=>{if(!phRes||!phOn())return;const x=data.phx;
  if(!x.rec){
    if((isV2(data.vault)&&PW().length)||(isV2(data.docVault)&&docsArr().length)){
      phFail("La phrase secrète est nécessaire pour récupérer les données de l’ancien coffre.");
      return;
    }
    const b=$("phForgot");
    if(!b.dataset.armed){b.dataset.armed="1";phFail("La récupération par le mot de passe du compte n'était pas activée : sans ta phrase, tes coffres ne peuvent pas être rouverts.");
      b.textContent=L("Tout effacer et recommencer ? Touche encore pour confirmer");return}
    phEnd(null);vaultsReset();return}
  let ph=null;await askAccountPw("Phrase oubliée","Entre le mot de passe de ton compte Sid'Compagnon pour retrouver ta phrase secrète.",
    async pw=>{try{ph=(await decJ(await pinKey(pw,x.rec.salt,PIN_ITER),x.rec)).ph;return ph?null:"Mot de passe incorrect."}catch(e){return "Mot de passe incorrect."}});
  if(!ph)return;
  try{const mk=await phCheck(ph);phMem=mk;toast(`${L("Ta phrase secrète est")} « ${ph} »`,8000);phEnd({mk,ph})}catch(e){phFail("Phrase incorrecte.")}});
// récupération de la phrase grâce au mot de passe du compte (proposée quand la phrase est choisie)
async function phRecOffer(ph){if(!data.phx||data.phx.rec||isTrial())return;
  const pw=await askAccountPw("Ne perds jamais ta phrase","Entre le mot de passe de ton compte Sid'Compagnon : si tu oublies ta phrase secrète un jour, ce mot de passe suffira pour la retrouver.",
    async pw=>{try{await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email:accEmail(),password:pw}});return null}
      catch(ex){return ex instanceof TypeError?"Pas de connexion internet. Réessaie quand tu es connecté.":"Mot de passe incorrect."}},"Plus tard");
  if(!pw||!data.phx)return;const salt=rnd(16);
  data.phx.rec={salt,...await encJ(await pinKey(pw,salt,PIN_ITER),{ph})};save();toast("Récupération de la phrase activée")}
// v48 (option A choisie par Sid, #18) : le mot de passe du compte remplace la phrase secrète, le chiffrement ne change pas.
// data.phx.pw = {salt, iv, ct} : la clé maître MK, chiffrée dans le navigateur avec une clé tirée du mot de passe du compte (PBKDF2).
// - nouveau coffre : MK aléatoire, aucune phrase ; nouvel appareil ou code oublié : le mot de passe du compte suffit ;
// - ancienne phrase : toujours valable en secours (phx.salt / chk gardés) ; MK reçoit seulement cette enveloppe en plus (rien n'est rechiffré) ;
// - mot de passe changé : l'enveloppe suit (recRewrap) ; remis à zéro par e-mail : phx.pwStale, réenveloppé au prochain déverrouillage.
// Mode essai (sans compte) : phrase comme avant.
const phPw=()=>!!(data.phx&&data.phx.pw);
async function pwWrap(mk,pw){const salt=rnd(16);return {salt,...await encJ(await pinKey(pw,salt,PIN_ITER),{k:mk.raw})}}
async function pwUnwrap(pw){const w=data.phx.pw,raw=(await decJ(await pinKey(pw,w.salt,PIN_ITER),w)).k,mk={raw,key:await rawKey(raw)};await decJ(mk.key,data.phx.chk);return mk}
const pwCheckSrv=async pw=>{try{await api("/auth/v1/token?grant_type=password",{method:"POST",body:{email:accEmail(),password:pw}});return null}
  catch(ex){return ex instanceof TypeError?"Pas de connexion internet. Réessaie quand tu es connecté.":"Mot de passe incorrect."}};
// nouvelle clé maître, protégée par le mot de passe du compte
async function mkCreate(o){try{await pull()}catch(x){}
  if(phOn())return null; // une clé a été créée entre-temps sur un autre appareil
  const pw=await askAccountPw(o.title||"Protège tes notes secrètes",o.ptext||"Entre le mot de passe de ton compte Sid'Compagnon : il protège tes notes secrètes. Sur un nouvel appareil, il suffira pour les rouvrir.",pwCheckSrv,o.later||"Annuler");
  if(!pw||phOn())return null;
  const raw=rnd(32),mk={raw,key:await rawKey(raw)},now=Date.now();
  data.phx={id:uid(),chk:await encJ(mk.key,{ok:"sidnote-phrase"}),pw:await pwWrap(mk,pw),createdAt:new Date(now).toISOString(),at:now};save();phMem=mk;return mk}
// clé maître retrouvée avec le mot de passe du compte (repli : l'ancienne phrase, si elle existe)
async function mkFromPw(o){o=o||{};let mk=null;
  const pw=await askAccountPw(o.title||"Mot de passe du compte",o.ptext||"Entre le mot de passe de ton compte Sid'Compagnon pour ouvrir tes notes secrètes sur cet appareil.",
    async pw=>{try{mk=await pwUnwrap(pw);return null}catch(e){return data.phx.pwStale?"Ton mot de passe a été réinitialisé : ouvre d'abord tes notes secrètes sur un appareil où elles sont déjà ouvertes (ou annule pour utiliser ta phrase secrète, si tu en avais une).":data.phx.salt?"Mot de passe incorrect. Tu peux aussi annuler et utiliser ta phrase secrète.":"Mot de passe incorrect."}},"Annuler");
  if(pw&&mk){phMem=mk;setTimeout(phPwOffer,1500);return mk}
  if(data.phx&&data.phx.salt){const r=await askPhrase({mode:"enter",title:o.title});return r&&r.mk||null}
  return null}
// coffre ouvert avec la phrase (anciens comptes) ou mot de passe réinitialisé : on ajoute l'enveloppe du mot de passe, une fois
let pwOfferDone=false;
async function phPwOffer(){if(pwOfferDone||!phMem||isTrial()||!data.phx||(data.phx.pw&&!data.phx.pwStale))return;
  if(document.querySelector(".sheet-bg:not([hidden])")){setTimeout(phPwOffer,2500);return}
  pwOfferDone=true;const mk=phMem,stale=!!data.phx.pwStale;
  const pw=await askAccountPw(stale?"Ton mot de passe a changé":"Plus besoin de phrase secrète",
    stale?"Entre ton nouveau mot de passe une fois : il rouvrira tes coffres sur tes autres appareils.":"Entre le mot de passe de ton compte une fois : sur un nouvel appareil, il suffira pour rouvrir tes coffres. Ta phrase secrète reste valable en secours.",pwCheckSrv,"Plus tard");
  if(!pw||!data.phx)return;try{await decJ(mk.key,data.phx.chk)}catch(e){return} // la clé en mémoire doit être celle de ces coffres
  const x={...data.phx,pw:await pwWrap(mk,pw)};delete x.pwStale;data.phx=x;save();toast("C'est fait : ton mot de passe suffit désormais")}
// clé maître : en mémoire, sinon mot de passe du compte (ou phrase pour les anciens coffres et l'essai) ; nouvelle clé si aucune
async function mkNeed(o){if(phMem)return phMem;o=o||{mode:"new"};
  if(!isTrial()){if(!phOn()){const mk=await mkCreate(o);if(mk||!phOn())return mk}if(phPw())return await mkFromPw(o)}
  const r=await askPhrase(o);if(!r)return null;if(r.created)await phRecOffer(r.ph);return r.mk}
// nouvel appareil, ou code oublié : phrase (ou mot de passe du compte), puis code à 5 chiffres pour cet appareil ; renvoie le code
async function devSetup(ctx,head,forgot){
  const mk=phMem&&!forgot?phMem:phPw()&&!isTrial()?await mkFromPw({title:head,ptext:forgot?"Code oublié : entre le mot de passe de ton compte, puis choisis un nouveau code pour cet appareil.":"Première ouverture sur cet appareil : entre le mot de passe de ton compte. Ensuite, choisis le code à 5 chiffres qui l'ouvrira ici."})
    :(await askPhrase({mode:"enter",title:head,text:forgot?"Code oublié : entre ta phrase secrète, puis choisis un nouveau code pour cet appareil.":"Première ouverture sur cet appareil : entre ta phrase secrète. Ensuite, choisis le code à 5 chiffres qui l'ouvrira ici."})||{}).mk;
  if(!mk)return null;
  const code=await askPin({mode:"new",head,sub:"Le code qui déverrouillera ce contenu sur cet appareil. Tu peux reprendre ton code habituel."});
  if(!code||code==="forgot")return null;
  await mkWrap(ctx,code,mk);phMem=mk;toast("Code enregistré sur cet appareil");return code}
// phrase perdue sans récupération : les coffres renforcés sont illisibles, on repart de zéro (mots de passe, notes secrètes, code des documents)
function vaultsReset(){
  NT().filter(n=>n.secret).forEach(n=>tomb(n.id));data.notes=NT().filter(n=>!n.secret);data.noteVault=null;
  if(isV2(data.docVault))data.docVault=null;if(isV2(data.vault))data.vault=null;data.phx=null;phMem=null;ls.del(mkLsKey());ls.del(bioLsKey());
  nsKey=null;nsVid=null;nsPlain=new Map();
  save();renderAllSafe();toast("Coffres remis à zéro : choisis un nouveau code et une nouvelle phrase")}
// ancien coffre (code seul) → coffre v2, au déverrouillage. Renvoie la nouvelle clé, ou null (plus tard / impossible).
const upAsked=new Set();
async function v2Upgrade(code,oldKey){
  const old=data.noteVault;
  if(!old||isV2(old)||upAsked.has(old.id))return null;upAsked.add(old.id);
  const r=phMem?{mk:phMem}:{mk:await mkNeed({mode:"new",title:"Renforce ta protection",later:"Plus tard",
    ptext:"Ton code à 5 chiffres seul est trop facile à deviner pour quelqu'un qui volerait les données du serveur. Entre le mot de passe de ton compte : il protégera vraiment tes coffres. Ton code reste le même sur cet appareil.",
    text:phOn()?"Ton coffre passe à la protection renforcée : entre ta phrase secrète. Ton code reste le même.":"Ton code à 5 chiffres seul est trop facile à deviner pour quelqu'un qui volerait les données du serveur. Choisis une phrase secrète d'au moins 10 caractères : elle protégera vraiment tes coffres. Ton code reste le même pour ouvrir l'app sur cet appareil."})};
  if(!r.mk)return null;const mk=r.mk;
  const ctx="notes",n=await v2Make(mk,"sidnote-notes"),nk=n.key,now=Date.now();
  for(const e of NT()){if(!e.secret||e.vid!==old.id)continue;try{const p=await decJ(oldKey,e),x=await encJ(nk,p);Object.assign(e,{iv:x.iv,ct:x.ct,vid:n.v.id,upd:now})}catch(x){}}
  data.noteVault=n.v;if(nsKey){nsKey=nk;nsVid=n.v.id}
  if(!mkHas(ctx))await mkWrap(ctx,code,mk);
  else{try{await mkUnwrap(ctx,code)}catch(e){await mkWrap(ctx,code,mk)}} // le dernier code tapé ouvre ce coffre sur cet appareil
  save();toast("Protection renforcée");if(r.created)await phRecOffer(r.ph);return nk}
async function copyTxt(t){try{await navigator.clipboard.writeText(t);return true}catch(e){
  const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();
  let ok=false;try{ok=document.execCommand("copy")}catch(x){}a.remove();return ok}}

/* ---------- export de l’ancien coffre ---------- */
function renderVaultExport(){
  const docs=docsArr().length,passwords=PW().length;
  $("vaultExport").hidden=!docs&&!passwords;
  $("exportVaultDocs").hidden=!docs;
  $("exportVaultPasswords").hidden=!passwords;
}

async function vaultExportKey(v,head){
  if(!v||!v.chk)throw new Error(L("Le code de ce coffre est indisponible."));
  if(isV2(v)&&!mkHas("main")){
    const mk=await mkNeed({mode:"enter",title:head});
    return mk?await v2Key(v,mk):null;
  }
  let key=null;
  const code=await askPin({mode:"unlock",ctx:"main",head,sub:"Entre ton code.",rec:isV2(v)?null:v.rec,phrase:isV2(v),verify:async c=>{
    try{key=await vOpen(v,c,"main");return true}catch(e){return false}
  }});
  if(code==="forgot"&&isV2(v)){
    const newCode=await devSetup("main",head,true);
    return newCode?await vOpen(v,newCode,"main"):null;
  }
  return code?key:null;
}

const vaultZipCrc=Uint32Array.from({length:256},(_,i)=>{
  for(let bit=0;bit<8;bit++)i=(i>>>1)^((i&1)?0xedb88320:0);
  return i;
});
async function vaultZip(files){
  const enc=new TextEncoder(),body=[],directory=[];
  let offset=0,directorySize=0;
  if(files.length>65535)throw new Error(L("Le coffre est trop volumineux pour un seul fichier ZIP."));
  for(const {name,blob} of files){
    const label=enc.encode(name),size=blob.size;
    const local=new Uint8Array(30),central=new Uint8Array(46);
    const a=new DataView(local.buffer),b=new DataView(central.buffer);
    let crc=0xffffffff;
    for(const byte of new Uint8Array(await blob.arrayBuffer()))crc=(crc>>>8)^vaultZipCrc[(crc^byte)&255];
    crc^=0xffffffff;
    a.setUint32(0,0x04034b50,true);a.setUint16(4,20,true);a.setUint16(6,0x800,true);
    a.setUint16(12,33,true);a.setUint32(14,crc,true);a.setUint32(18,size,true);
    a.setUint32(22,size,true);a.setUint16(26,label.length,true);
    b.setUint32(0,0x02014b50,true);b.setUint16(4,20,true);
    central.set(local.subarray(4,30),6);
    b.setUint32(42,offset,true);
    body.push(local,label,blob);directory.push(central,label);
    offset+=local.length+label.length+size;
    directorySize+=central.length+label.length;
    if(offset+directorySize+22>0xffffffff)throw new Error(L("Le coffre est trop volumineux pour un seul fichier ZIP."));
  }
  const end=new Uint8Array(22),c=new DataView(end.buffer);
  c.setUint32(0,0x06054b50,true);c.setUint16(8,files.length,true);c.setUint16(10,files.length,true);
  c.setUint32(12,directorySize,true);c.setUint32(16,offset,true);
  return new Blob([...body,...directory,end],{type:"application/zip"});
}

async function exportLegacyVault(kind){
  const status=$("vaultExportStatus"),buttons=[$("exportVaultDocs"),$("exportVaultPasswords")];
  if(buttons.some(b=>b.disabled))return;
  const account=session?.user.id;
  if(!account)return;
  const docs=kind==="docs",vault=docs?data.docVault:data.vault;
  const entries=[...(docs?docsArr():PW())];
  if(!entries.length)return;
  buttons.forEach(b=>b.disabled=true);
  status.hidden=true;
  try{
    const key=docs&&!vault?null:await vaultExportKey(vault,docs?"Documents":"Mots de passe");
    if(vault&&!key)return;
    const checkAccount=()=>{
      if(session?.user.id!==account||(docs?data.docVault:data.vault)?.id!==vault?.id)
        throw new Error(L("Le coffre a changé. Relance l’export."));
    };
    checkAccount();
    if(docs){
      const files=[],documents=[];
      for(const entry of entries){
        checkAccount();
        const title=pdfName(entry.title).replace(/[\u0000-\u001f]/g," ");
        const name=`${files.length+1} - ${title}`;
        files.push({name,blob:await docBlob(entry,key)});
        documents.push({file:name,title:entry.title,folder:entry.folder,createdAt:entry.createdAt});
      }
      const folders=(data.docFolders||[]).map(({id,name})=>({id,name}));
      files.push({name:"documents.json",blob:new Blob([JSON.stringify({documents,folders},null,2)],{type:"application/json"})});
      const archive=await vaultZip(files);
      checkAccount();
      downloadFile(archive,"sidcompagnon-documents.zip");
    }else{
      const rows=["name,url,username,password,note"];
      const csv=value=>'"'+String(value??"").replace(/"/g,'""')+'"';
      for(const entry of entries){
        if(entry.vid!==vault.id)throw new Error(L("Une entrée est protégée par un ancien code."));
        const value=await decJ(key,entry);
        rows.push([value.site,/^https?:\/\//i.test(value.site||"")?value.site:"",value.user,value.pw,value.note].map(csv).join(","));
      }
      checkAccount();
      downloadFile(new Blob([rows.join("\r\n")+"\r\n"],{type:"text/csv;charset=utf-8"}),"sidcompagnon-mots-de-passe.csv");
    }
    status.textContent=L("Vérifie le fichier téléchargé.");
    status.hidden=false;
  }catch(e){
    status.textContent=L("L’export a échoué. Vérifie le code et la disponibilité des données.");
    status.hidden=false;
  }finally{
    buttons.forEach(b=>b.disabled=false);
  }
}
$("exportVaultDocs").addEventListener("click",()=>exportLegacyVault("docs"));
$("exportVaultPasswords").addEventListener("click",()=>exportLegacyVault("passwords"));

/* ---------- apparence : couleur et thème ---------- */
// v29 : ambiances (couleur d'accent de toute l'app) ; [nom, accent clair, fond clair, accent sombre, fond sombre]
const PALETTES={or:["Noir & or","#9C7A3C","#F4F4F2","#C9B48A","#0E0F11"],saphir:["Saphir","#2F5DA8","#F3F5F9","#8FB3EA","#0D1017"],
  emeraude:["Émeraude","#2F7A5B","#F2F5F3","#86C6A4","#0C110F"],bordeaux:["Bordeaux","#9B3550","#F7F3F4","#E0A3B4","#120D0F"],platine:["Platine","#55585F","#F4F4F4","#C9CCD3","#0F1012"]};
function applyLook(){
  const p=(session&&data.prefs)||{},look=ls.get("sidnote-look")||{};
  // v42 : direction « Éditorial de précision » : clair ivoire ou graphite ; les anciennes ambiances ne sont plus appliquées (le choix reste dans les données)
  const pal=PALETTES[p.palette||look.palette]?(p.palette||look.palette):"or";
  document.documentElement.removeAttribute("data-palette");document.documentElement.dataset.ds="elan";
  // v45 : sombre par défaut pour tout le monde (avant : clair) ; seul un choix fait par la personne (prefs.theme) est gardé
  const theme=p.theme||(session?"dark":look.theme)||"dark";
  if(theme==="auto")document.documentElement.removeAttribute("data-theme");else document.documentElement.setAttribute("data-theme",theme);
  const dark=theme==="dark"||(theme==="auto"&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>m.setAttribute("content",dark?"#121212":"#F7F7F7"));
  ls.set("sidnote-look",{theme,palette:pal}); // pour l'écran de connexion
  // T13 (décision de Sid) : les identités par fonction sont retirées ; on efface l'ancien attribut s'il reste
  document.documentElement.removeAttribute("data-fx");
}
function renderLook(){
  const th=data.prefs.theme||"dark",dark=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);
  document.querySelectorAll("#themeSel button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.theme===th));
  document.querySelectorAll("#fxSel button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.fx===(data.prefs.fx===false?"0":"1"))));
  const pal=data.prefs.palette||"or";
  $("palSel").innerHTML=Object.entries(PALETTES).map(([k,a])=>`<button type="button" class="pal" data-pal="${k}" aria-pressed="${k===pal}"><span class="pal-dot" style="--pa:${dark?a[3]:a[1]};--pb:${dark?a[4]:a[2]}">${k===pal?CHECK:""}</span><span class="pal-n">${L(a[0])}</span></button>`).join("");
}
$("palSel").addEventListener("click",e=>{const b=e.target.closest("[data-pal]");if(!b)return;data.prefs.palette=b.dataset.pal;save();applyLook();renderLook()});
$("themeSel").addEventListener("click",e=>{const b=e.target.closest("[data-theme]");if(!b)return;data.prefs.theme=b.dataset.theme;save();applyLook();renderLook()});
applyLook();
// sections des réglages : on se souvient de celles qui sont ouvertes (sur cet appareil)
// v39 : les sections de Réglages s'ouvrent fermées à chaque lancement (demande de Sid : « quand je reviens, tout est fermé »)
data.ui.setOpen={};

/* ---------- v39 : tout se referme quand on revient (lancement, ou retour après 10 min ailleurs) ---------- */
function closeAll(){
  document.querySelectorAll(".sheet-bg:not([hidden])").forEach(sb=>{const x=sb.querySelector(".sheet-head .x,[data-esc]");if(x)x.click();else sb.hidden=true});
  ["lightbox"].forEach(id=>{const v=$(id);if(v&&!v.hidden){const c=v.querySelector("#lbClose,.x");if(c)c.click();else v.hidden=true}});
  document.querySelectorAll("details.setsec[open],details[open]").forEach(d=>d.open=false);
  ["nfForm","catForm"].forEach(id=>{const f=$(id);if(f)f.hidden=true});
  if(noteOpenId)closeNote();noteDir=null;if(typeof qOpen!=="undefined")qOpen=false;
  if(calMode==="day"){calMode="month";renderCal()}
  if(typeof syncScrollLock==="function")syncScrollLock()}
let awayAt=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){awayAt=Date.now();return}
  if(awayAt&&Date.now()-awayAt>10*60000&&session)closeAll();awayAt=0});

/* ---------- dictée vocale ---------- */
// Reconnaissance vocale du navigateur (Safari iOS 14.5+). Sinon, le micro du clavier de l'iPhone marche toujours.
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
let dict=null;
function dictStop(){if(dict){try{dict.rec.stop()}catch(e){}dict.btn.classList.remove("on");dict=null}}
function dictate(btn,field,onChange){
  if(dict){const same=dict.btn===btn;dictStop();if(same)return}
  if(!SR){toast("Dictée indisponible ici : touche le micro du clavier de ton smartphone.");field.focus();return}
  const rec=new SR();rec.lang=LANG==="en"?"en-US":"fr-FR";rec.continuous=true;rec.interimResults=true;
  // le texte dicté s'insère à l'endroit du curseur
  const start=field.selectionStart??field.value.length,before=field.value.slice(0,start),after=field.value.slice(field.selectionEnd??start);
  const sep=before&&!/\s$/.test(before)?" ":"";let finals="";
  rec.onresult=ev=>{let interim="";for(let i=ev.resultIndex;i<ev.results.length;i++){const r=ev.results[i];if(r.isFinal)finals+=r[0].transcript;else interim+=r[0].transcript}
    field.value=before+sep+(finals+interim).trimStart()+after;onChange&&onChange()};
  rec.onerror=ev=>{if(ev.error==="not-allowed"||ev.error==="service-not-allowed")toast("Micro refusé : autorise-le dans les réglages de ton smartphone.");else if(ev.error!=="aborted"&&ev.error!=="no-speech")toast("Dictée interrompue")};
  rec.onend=()=>{if(dict&&dict.rec===rec){btn.classList.remove("on");dict=null}};
  try{rec.start();dict={rec,btn};btn.classList.add("on");toast("Parle, je t'écoute…")}catch(e){toast("Dictée indisponible ici : touche le micro du clavier de ton smartphone.")}
}
$("noteMic").addEventListener("click",e=>{const el=$("noteBody"),btn=e.currentTarget;if(dict){dictate(btn,null);return}
  // le texte dicté arrive dans un petit repère posé à l'endroit du curseur (l'éditeur n'est pas un champ texte)
  el.focus();const sel=getSelection();let r=sel.rangeCount&&el.contains(sel.anchorNode)?sel.getRangeAt(0):null;
  if(!r){r=document.createRange();r.selectNodeContents(el);r.collapse(false)}
  const sp=document.createElement("span");sp.className="dict-tmp";r.deleteContents();r.insertNode(sp);
  const field={get value(){return sp.textContent},set value(x){sp.textContent=x},selectionStart:0,selectionEnd:0,focus(){el.focus()}};
  dictate(btn,field,()=>{noteInput()});
  // v44.7 : le bouton est gardé dans « btn » (e.currentTarget est vide après le clic : le repère était retiré au bout de 0,5 s et la dictée se perdait)
  const stopWatch=setInterval(()=>{if(!dict||dict.btn!==btn){clearInterval(stopWatch);if(sp.isConnected)sp.replaceWith(...sp.childNodes);noteInput()}},500)});
// --- barre de mise en forme ---
function rtBlock(){const s=getSelection();let n=s.rangeCount?s.anchorNode:null;while(n&&n!==$("noteBody")){if(n.nodeType===1&&/^(H2|H3|BLOCKQUOTE|LI|DIV|P)$/.test(n.tagName))return n;n=n.parentNode}return null}
function rtCmd(k){const el=$("noteBody");el.focus();const ex=(c,v)=>document.execCommand(c,false,v===undefined?null:v);
  const b=rtBlock(),tag=b&&b.tagName;
  if(k==="h2"||k==="h3")ex("formatBlock",tag===k.toUpperCase()?"div":k);
  else if(k==="p")ex("formatBlock","div");
  else if(/^(hl|tc):/.test(k)){const[t,v]=k.split(":");rtWrap(t==="hl"?"mark":"span",t==="hl"?"data-hl":"data-tc",v==="none"?"":v)}
  else if(k==="link"){const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast("Sélectionne d'abord du texte");return}
    const r=s.getRangeAt(0).cloneRange(),u=prompt(L("Adresse du lien (https://…)"),"https://");if(!u||!/^https?:\/\/\S+$/i.test(u.trim())){if(u)toast("Adresse non valable");return}
    el.focus();s.removeAllRanges();s.addRange(r);ex("createLink",u.trim())}
  else if(k==="date")ex("insertText",new Date().toLocaleDateString(LANG==="fr"?"fr-BE":"en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"}));
  else if(k==="quote")ex("formatBlock",b&&b.closest("blockquote")?"div":"blockquote");
  else if(k==="ul"||k==="ol")ex(k==="ul"?"insertUnorderedList":"insertOrderedList");
  else if(k==="chk"){const ul0=b&&b.closest("ul");if(ul0&&ul0.classList.contains("chk")){ul0.classList.remove("chk");ex("insertUnorderedList")}
    else{if(!ul0)ex("insertUnorderedList");const s=getSelection(),n=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentNode),ul=n&&n.closest&&n.closest("ul");
      if(ul){ul.className="chk";ul.querySelectorAll(":scope>li").forEach(li=>{if(!li.hasAttribute("data-c"))li.setAttribute("data-c","0")})}}}
  else if(k==="hr")ex("insertHorizontalRule");
  else if(k==="mark"){const s=getSelection();const n=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentNode),m=n&&n.closest&&n.closest("mark");
    if(m)m.replaceWith(...m.childNodes);else if(s.rangeCount&&!s.isCollapsed){const t=s.toString();ex("insertHTML",`<mark>${esc(t).replace(/\n/g,"<br>")}</mark>`)}else toast("Sélectionne d'abord du texte")}
  else if(k==="clear"){ex("removeFormat");if(tag&&tag!=="DIV"&&tag!=="LI")ex("formatBlock","div");const m=b&&b.querySelectorAll("mark");if(m)m.forEach(x=>x.replaceWith(...x.childNodes))}
  else ex(k);
  noteInput();rtState()}
// entoure la sélection d'une couleur (surligneur ou texte) ; valeur vide = retire cette couleur
function rtWrap(tag,attr,val){const s=getSelection();if(!s.rangeCount||s.isCollapsed){toast("Sélectionne d'abord du texte");return}
  const r=s.getRangeAt(0),box=document.createElement("div");box.appendChild(r.cloneContents());
  box.querySelectorAll(`${tag}[${attr}]`).forEach(x=>x.replaceWith(...x.childNodes));
  let anc=r.commonAncestorContainer;anc=anc.nodeType===1?anc:anc.parentNode;const outer=anc&&anc.closest&&anc.closest(`${tag}[${attr}]`);
  if(outer&&$("noteBody").contains(outer)){r.selectNode(outer);s.removeAllRanges();s.addRange(r)}
  document.execCommand("insertHTML",false,val?`<${tag} ${attr}="${val}">${box.innerHTML}</${tag}>`:box.innerHTML)}
// v41 : menus déroulants de la barre (comme Word) ; la sélection est gardée pendant le choix
const RT_MENUS={style:[["h2","Titre"],["h3","Sous-titre"],["p","Texte normal"],["quote","Citation"],["strikeThrough","Barré"]],
  hl:[["hl:y","Jaune"],["hl:g","Vert"],["hl:b","Bleu"],["hl:p","Rose"],["hl:none","Sans surlignage"]],
  tc:[["tc:none","Automatique"],["tc:r","Rouge"],["tc:o","Orange"],["tc:g","Vert"],["tc:b","Bleu"],["tc:v","Violet"]],
  ul:[["ul","Liste à puces"],["chk","Cases à cocher"]],
  ins:[["hr","Séparateur"],["link","Lien"],["date","Date du jour"]],
  edit:[["clear","Retirer la mise en forme"],["undo","Annuler"],["redo","Rétablir"]]};
let rtRange=null;
function rtMenu(btn){const pop=$("rtPop"),k=btn.dataset.rtm;if(!pop.hidden&&pop.dataset.for===k){pop.hidden=true;return}
  const s=getSelection();rtRange=s.rangeCount&&$("noteBody").contains(s.anchorNode)?s.getRangeAt(0).cloneRange():null;
  pop.dataset.for=k;let isl=false;if(shIsl("rtMenu")){try{window.SCIslands.rtMenu(pop,{items:RT_MENUS[k].map(([c,l])=>({c,l,sw:/^(hl|tc):/.test(c)})),i18n:agI18n()});isl=true}catch(e){reportErr("island rtMenu: "+(e&&e.message));try{window.SCIslands.unmount(pop)}catch(_){}}}
  if(!isl)pop.innerHTML=RT_MENUS[k].map(([c,l])=>`<button type="button" role="menuitem" data-rtc="${c}"${/^(hl|tc):/.test(c)?` data-sw="${c}"`:""}>${/^(hl|tc):/.test(c)?`<i class="rt-sw"></i>`:""}${esc(L(l))}</button>`).join("");
  const b=btn.getBoundingClientRect();pop.hidden=false;const w=pop.offsetWidth;pop.style.left=Math.max(8,Math.min(innerWidth-w-8,b.left))+"px";pop.style.top=(b.bottom+6)+"px"}
$("rtPop").addEventListener("pointerdown",e=>e.preventDefault());$("rtPop").addEventListener("mousedown",e=>e.preventDefault());
$("rtPop").addEventListener("click",e=>{const b=e.target.closest("[data-rtc]");if(!b)return;$("rtPop").hidden=true;
  if(rtRange){$("noteBody").focus();const s=getSelection();s.removeAllRanges();s.addRange(rtRange)}rtCmd(b.dataset.rtc)});
document.addEventListener("pointerdown",e=>{if(!$("rtPop").hidden&&!e.target.closest("#rtPop,[data-rtm]"))$("rtPop").hidden=true});
function rtState(){const q=c=>{try{return document.queryCommandState(c)}catch(e){return false}},b=rtBlock(),tag=b&&b.tagName;
  document.querySelectorAll("#rtBar [data-rt]").forEach(x=>{const k=x.dataset.rt;let on=false;
    if(["bold","italic","underline","strikeThrough"].includes(k))on=q(k);else if(k==="h2"||k==="h3")on=tag===k.toUpperCase();else if(k==="quote")on=!!(b&&b.closest("blockquote"));
    else if(k==="ul")on=!!(b&&b.closest("ul:not(.chk)"));else if(k==="ol")on=!!(b&&b.closest("ol"));else if(k==="chk")on=!!(b&&b.closest("ul.chk"));
    x.setAttribute("aria-pressed",String(on))});
  const st=document.querySelector('#rtBar [data-rtm="style"]');if(st)st.setAttribute("aria-pressed",String(tag==="H2"||tag==="H3"||!!(b&&b.closest("blockquote"))));
  const ul=document.querySelector('#rtBar [data-rtm="ul"]');if(ul)ul.setAttribute("aria-pressed",String(!!(b&&b.closest("ul"))))}
// les boutons ne prennent pas le focus : la sélection et le clavier restent dans la note
$("rtBar").addEventListener("pointerdown",e=>{if(e.target.closest("[data-rt]"))e.preventDefault()});
$("rtBar").addEventListener("mousedown",e=>{if(e.target.closest("[data-rt]"))e.preventDefault()});
$("rtBar").addEventListener("pointerdown",e=>{if(e.target.closest("[data-rtm]"))e.preventDefault()});$("rtBar").addEventListener("mousedown",e=>{if(e.target.closest("[data-rtm]"))e.preventDefault()});
$("rtBar").addEventListener("click",e=>{const m=e.target.closest("[data-rtm]");if(m){rtMenu(m);return}const b=e.target.closest("[data-rt]");if(b){$("rtPop").hidden=true;rtCmd(b.dataset.rt)}});
document.addEventListener("selectionchange",()=>{if(noteOpenId&&$("noteBody").contains(document.activeElement||null)||document.activeElement===$("noteBody"))rtState()});
// cases à cocher : toucher la case coche ou décoche
$("noteBody").addEventListener("click",e=>{const li=e.target.closest("li");if(!li||!li.matches("ul.chk>li"))return;const r=li.getBoundingClientRect();
  // v85 : la case est au début de la première ligne seulement (pas tout le retrait d'une ligne longue, pas une sous-liste)
  if(e.clientY-r.top<30&&(getComputedStyle(li).direction==="rtl"?r.right-e.clientX<30:e.clientX-r.left<2)){e.preventDefault();li.setAttribute("data-c",li.getAttribute("data-c")==="1"?"0":"1");noteInput()}});
// collage : mise en forme nettoyée (rien d'exécutable, pas de couleurs ni de polices)
$("noteBody").addEventListener("paste",e=>{const cd=e.clipboardData;if(!cd)return;const h=cd.getData("text/html"),t=cd.getData("text/plain");e.preventDefault();
  document.execCommand("insertHTML",false,h?rtClean(h):rtFromText(t));noteInput()});
// Entrée sur une case vide d'une liste de cases : nouvelle case non cochée
$("noteBody").addEventListener("keyup",e=>{if(e.key==="Enter"){const b=rtBlock(),li=b&&b.closest("ul.chk>li");if(li&&li.getAttribute("data-c")==="1"&&!li.textContent.trim())li.setAttribute("data-c","0")}});
$("nuMic").addEventListener("click",e=>dictate(e.currentTarget,$("nuAsk")));
document.addEventListener("visibilitychange",()=>{if(document.hidden)dictStop()});

// bouton 🎤 ajouté à côté des champs de saisie principaux
function micFor(inp){if(!inp||inp.dataset.mic)return;inp.dataset.mic="1";
  const b=document.createElement("button");b.type="button";b.className="mini nu-mic";b.innerHTML=IC("mic");b.setAttribute("aria-label",L("Dicter"));
  const par=inp.parentElement;
  if(par.classList.contains("addbar")||par.classList.contains("pw-field"))inp.after(b);
  else{const w=document.createElement("span");w.className="mic-field";inp.before(w);w.append(inp,b)}
  b.addEventListener("click",()=>dictate(b,inp,()=>inp.dispatchEvent(new Event("input",{bubbles:true}))));
}
["todoIn","fTitle","eTitle","msName","catIn","pwNote"].forEach(id=>micFor($(id)));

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
// v85 : « 50 g de flocons d'avoine », « 2 œufs et une banane » → résultat direct depuis la table de référence (même calcul que Sid'Bot)
function nuTableMeal(text){
  const t=String(text),hint=t.includes("·")?nutritionMenu.inferState(t.slice(t.indexOf("·"))):"unspecified",mode=hint!=="unspecified"?hint:NU().foodWeighingMode==="raw"?"raw":"cooked";
  const r=nutritionTable.parseFoodText(t.replace(/\s*·.*$/,""),{prefer:mode});if(r.unknown.length||!r.items.length)return null;
  const notes=nutritionTable.mealText(r.items,LANG==="en"?"en":"fr").split("\n").slice(1,-1).join(" ");
  return {_src:"table",dish:r.items.map(x=>x.name).join(", "),note:notes||L("Table de référence (Ciqual, USDA)"),items:r.items.map(x=>({name:x.name,quantity:x.qty,grams:x.g,weight_state:x.weight_state,source:"table",
    ...(x.unit_g?{unit_g:x.unit_g}:{}),kcal:x.kcal,protein_g:x.p,carbs_g:x.c,fat_g:x.f}))}}
function aiNeed(kind,p){aiHandoff(aiPrompt(kind,p),"nutri",{img:p&&p.image?"data:image/jpeg;base64,"+p.image:null,menuRequest:p&&p.menuRequest});const e=new Error(L("Sid'Bot a reçu ta demande : vérifie sa proposition avant de l’ajouter."));e.ai=true;return e}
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
  if(kind==="aliment"&&p.image)return T3("Voici la photo de mon assiette : identifie les aliments sans estimer les quantités ni les valeurs.","Here is a photo of my plate: identify foods without estimating quantities or values.");
  if(kind==="aliment")return T3(`J'ai mangé : ${p.text}`,`I ate: ${p.text}`);
  if(kind==="menu"&&p.menuRequest)return nutritionMenu.prompt(p.menuRequest,LANG==="en");
  if(kind==="recette"){const f=(d.foods||[]).map(x=>`${x.food}${x.grams?` ${x.grams} g`:""}`).join(", ");
    return T3(`donne-moi la recette de « ${d.name} » (${f}), avec exactement ces aliments et ces quantités, puis ajoute les étapes à ce repas dans mon menu après confirmation.`,`give me the recipe for "${d.name}" (${f}) with exactly these foods and amounts, then add the steps to this meal in my menu after confirmation.`)}
  if(kind==="bilan")return p.scope==="week"?T3("fais le bilan nutrition de ma semaine (calories, macros, poids) : ce qui va bien, ce qui peut s'améliorer, et 2 ou 3 conseils concrets. Puis enregistre ce commentaire après ma confirmation pour que je le voie dans l'app.","review my nutrition week (calories, macros, weight): what went well, what could improve, and 2 or 3 concrete tips. Then save this review after my confirmation so I can see it in the app.")
    :T3("commente ma journée nutrition d'aujourd'hui et donne-moi 1 ou 2 conseils pour la suite. Puis enregistre ce commentaire après ma confirmation pour que je le voie dans l'app.","comment on my nutrition today and give me 1 or 2 tips for the rest of the day. Then save this comment after my confirmation so I can see it in the app.");
  return T3("aide-moi pour ma nutrition.","help me with my nutrition.")}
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
// photo du plat : réduite (768 px depuis la v76 : moins de quota Sid'Bot par photo) pour l'envoi, et une vignette gardée sur l'appareil
function shrink(file,max,q){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();
  // v74.5 : une erreur du canevas (image trop grande, mémoire) rejette la promesse au lieu de la laisser en attente
  im.onload=()=>{try{const k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement("canvas");c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
    const g=c.getContext("2d");if(!g)throw new Error("canvas");g.imageSmoothingQuality="high";g.drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",q))}catch(e){rej(e)}finally{URL.revokeObjectURL(u)}};
  im.onerror=()=>{URL.revokeObjectURL(u);rej(new Error("image"))};im.src=u})}
// Photos remain on the device until explicit submission to Sid'Bot.
const nuDirect=()=>!!(session&&navigator.onLine);
const nuPhotoDrop=ph=>{if(ph)ph.cancelled=true};
let nuPhotoSeq=0,nuSending=null;
function nuAskLbl(){$("nuAskBtn").textContent=T3(nuPhoto?"Envoyer à Sid'Bot":"Analyser",nuPhoto?"Send to Sid'Bot":"Analyse")}
// v74.5 : chaque choix de photo a son numéro : une photo lente à préparer ne remplace plus une plus récente, ni ne revient après la croix
// v74.5 : deux boutons, « Photo » (appareil photo, capture) et « Galerie » (sans capture : iOS ouvre alors la photothèque)
const nuPhotoPick=async e=>{const f=e.target.files[0];e.target.value="";if(!f)return;const seq=++nuPhotoSeq;
  try{const [big,small]=await Promise.all([shrink(f,768,.8),shrink(f,240,.7)]);if(seq!==nuPhotoSeq)return;
    const ph={big,small};if(nuPhoto&&nuPhoto!==nuSending)nuPhotoDrop(nuPhoto);nuPhoto=ph;nuPhotoPrevSet(ph.small);nuAskLbl();
    nuAskLbl()}
  catch(ex){if(seq===nuPhotoSeq)toast("Photo illisible")}};
$("nuPhoto").addEventListener("change",nuPhotoPick);$("nuPhotoLib").addEventListener("change",nuPhotoPick);
// v68 (#3) : vignette de la photo du plat (React, ancien rendu en secours)
function nuPhotoPrevSet(src){const el=$("nuPhotoPrev");el.hidden=!src;
  if(shIsl("nuPhotoPrev")){try{window.SCIslands.nuPhotoPrev(el,{src:src||"",i18n:agI18n()});return}catch(e){reportErr("island nuPhotoPrev: "+(e&&e.message));try{window.SCIslands.unmount(el)}catch(_){}}}
  el.innerHTML=src?`<img src="${src}" alt="${L("Photo du plat")}"><button type="button" aria-label="${L("Retirer la photo")}" data-nuphrm="1">${IC("close")}</button>`:""}
$("nuPhotoPrev").addEventListener("click",e=>{if(e.target.closest("[data-nuphrm]")){++nuPhotoSeq;nuPhotoDrop(nuPhoto);nuPhoto=null;nuPhotoPrevSet(null);nuAskLbl()}});
// Retained for shared legacy callers while their panels migrate.
function extOpen(u){const w=window.open(u,"_blank","noopener,noreferrer");return w}
$("nuAiLink").addEventListener("click",e=>{e.preventDefault();aiGo("nutri",T3("Aide-moi à noter ce repas : ","Help me log this meal: ")+$("nuAsk").value.trim()+nuDayNote())});
function nuPhotoSend(q){const ph=nuPhoto;if(!ph||ph.cancelled)return;
  if(ph.big.length>Math.ceil(1024*1024*4/3)+40){toast(T3("Photo trop volumineuse : choisis une image plus petite.","Photo too large: choose a smaller image."));return}
  aiHandoff(T3("Estime les aliments et les quantités de cette assiette, puis propose un repas à confirmer.","Estimate the foods and portions on this plate, then propose a meal for confirmation.")+(q?" "+q:"")+nuDayNote(),"nutri",{img:ph.big});
}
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

// Only called after the person confirms a Sid'Bot proposal. Never apply model objects directly.
function nuLogFromBot(p){
  if(!p||!/^\d{4}-\d{2}-\d{2}$/.test(p.date||"")||isNaN(Date.parse(p.date+"T12:00:00Z"))||new Date(p.date+"T12:00:00Z").toISOString().slice(0,10)!==p.date||
    p.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(p.time)||typeof p.name!=="string"||!p.name.trim()||!Array.isArray(p.items)||!p.items.length||p.items.length>30)return false;
  if(!p.items.every(x=>x&&typeof x.name==="string"&&x.name.trim()&&typeof x.qty==="string"&&["kcal","p","c","f"].every(k=>typeof x[k]==="number"&&isFinite(x[k])&&x[k]>=0&&x[k]<=20000)&&
    (x.g===undefined||typeof x.g==="number"&&isFinite(x.g)&&x.g>=0&&x.g<=20000)&&(x.unit_g===undefined||typeof x.unit_g==="number"&&isFinite(x.unit_g)&&x.unit_g>0&&x.unit_g<=20000)))return false;
  const refs=nutritionTable.referenceItems(p.items);if(!refs)return false;
  const previous=nuDay;try{nuDay=p.date;nuAddItems(refs.map(x=>({name:x.name.slice(0,300),qty:x.qty.slice(0,120),kcal:x.kcal,p:x.p,c:x.c,f:x.f,
    ...nutritionMenu.weightMeta(x),...(x.g!==undefined?{g:x.g}:{}),...(x.unit_g!==undefined?{unit_g:x.unit_g}:{}),...(typeof x.unit_label==="string"?{unit_label:x.unit_label.slice(0,160)}:{})})),p.time,{name:p.name.slice(0,300)})}
  finally{nuDay=previous}renderNutri();return true
}

/* ---------- recherche d’aliments Sid’Nutrition ---------- */
const CIQUAL_SOURCE="Anses. 2025. Table de composition nutritionnelle des aliments Ciqual";
let ciqualRequest=null,catalogSearch=0,catalogItems=[],catalogFood=null;

function ciqualFoods(){
  return ciqualRequest||(ciqualRequest=fetch("./ciqual-2025.json").then(response=>{
    if(!response.ok)throw new Error("Ciqual");
    return response.json();
  }).then(data=>{nutritionTable.setCatalogue(data.foods);return data.foods.map(([code,name,kcal,p,c,f])=>({
    code,name,kcal,p,c,f,weight_state:nutritionMenu.inferState(name),basis:"100g",source:CIQUAL_SOURCE,key:nz(name).replace(/œ/g,"oe")
  }))}).catch(error=>{ciqualRequest=null;throw error}));
}

async function ciqualSearch(query){
  const foods=await ciqualFoods(),names=nutritionTable.search(query);
  return names.map(name=>foods.find(f=>f.name===name)).filter(Boolean);
}

async function offCatalog(body){
  if(isTrial())return {};
  const result=await api("/functions/v1/aliments",{method:"POST",token:await token(),body:{...body,lang:LANG}});
  if(result?.error&&!["introuvable","incomplet"].includes(result.error))throw new Error(result.error);
  return result||{};
}

function catalogStatus(text){$("foodCatalogStatus").textContent=L(text)}
function catalogShowOff(result){
  if(result.product){catalogShowPortion({...result.product,source:"Open Food Facts"});return}
  catalogStatus(result.error==="incomplet"?"Les valeurs nutritionnelles de cet aliment sont incomplètes.":"Aucun aliment trouvé.");
}
function catalogReset(){
  ++catalogSearch;catalogItems=[];catalogFood=null;
  $("foodCatalogList").replaceChildren();$("foodCatalogPortion").hidden=true;
  catalogStatus("");
}
function catalogUnit(food){return food.basis==="100ml"?"ml":"g"}
function catalogShowPortion(food){
  if(!food||!["100g","100ml"].includes(food.basis)||!["kcal","p","c","f"].every(k=>Number.isFinite(food[k])&&food[k]>=0)){
    catalogStatus("Les valeurs nutritionnelles de cet aliment sont incomplètes.");return
  }
  catalogFood=food;
  const unit=catalogUnit(food),serving=unit==="ml"?food.servingMl:food.servingGrams;
  $("foodCatalogName").textContent=food.name;
  $("foodCatalogSource").textContent=food.source;
  $("foodCatalogSource").href=food.source===CIQUAL_SOURCE?"https://doi.org/10.57745/RDMHWY":
    "https://world.openfoodfacts.org/product/"+encodeURIComponent(food.code);
  $("foodCatalogUnit").textContent=unit;
  $("foodCatalogAmount").value="100";
  $("foodCatalogServing").hidden=!(Number.isFinite(serving)&&serving>0);
  $("foodCatalogServing").textContent=`${L("Portion indiquée")} · ${fmtN(serving||0)} ${unit}`;
  $("foodCatalogServing").dataset.amount=String(serving||0);
  $("foodCatalogPortion").hidden=false;catalogStatus("");
}

$("foodCatalogSearch").addEventListener("submit",async e=>{
  e.preventDefault();
  const query=$("foodCatalogQuery").value.trim();
  if(!query||!nutriAllowed())return;
  catalogReset();
  const seq=catalogSearch,barcode=/^\d{8,14}$/.test(query);
  catalogStatus("Recherche en cours…");
  try{
    if(barcode){
      const result=await offCatalog({code:query});
      if(seq!==catalogSearch)return;
      catalogShowOff(result);return;
    }
    const [local,online]=await Promise.allSettled([ciqualSearch(query),offCatalog({query})]);
    if(seq!==catalogSearch)return;
    const brands=online.status==="fulfilled"&&Array.isArray(online.value.items)?online.value.items:[];
    catalogItems=[...(local.status==="fulfilled"?local.value:[]),
      ...brands.filter(item=>typeof item.name==="string"&&/^\d{8,14}$/.test(item.code)).slice(0,6).map(item=>({...item,source:"Open Food Facts"}))];
    const list=$("foodCatalogList");
    catalogItems.forEach((item,i)=>{
      const button=document.createElement("button");
      button.type="button";button.className="btn ghost notr";button.dataset.foodCatalog=String(i);
      button.textContent=[item.name,item.brand,item.source===CIQUAL_SOURCE?"Ciqual":"Open Food Facts"].filter(Boolean).join(" · ");
      list.appendChild(button);
    });
    catalogStatus(local.status==="rejected"||online.status==="rejected"?"Une source est momentanément indisponible.":
      catalogItems.length?"":"Aucun aliment trouvé.");
  }catch(e){if(seq===catalogSearch)catalogStatus("La recherche est momentanément indisponible.")}
});

$("foodCatalogList").addEventListener("click",async e=>{
  const button=e.target.closest("[data-food-catalog]");
  if(!button)return;
  const item=catalogItems[Number(button.dataset.foodCatalog)];
  if(!item)return;
  const seq=++catalogSearch;
  catalogFood=null;$("foodCatalogPortion").hidden=true;
  if(item.source===CIQUAL_SOURCE){catalogShowPortion(item);return}
  catalogStatus("Recherche en cours…");
  try{
    const result=await offCatalog({code:item.code});
    if(seq!==catalogSearch)return;
    catalogShowOff(result);
  }catch(e){if(seq===catalogSearch)catalogStatus("La recherche est momentanément indisponible.")}
});
$("foodCatalogServing").addEventListener("click",()=>$("foodCatalogAmount").value=$("foodCatalogServing").dataset.amount);
$("foodCatalogPortion").addEventListener("submit",e=>{
  e.preventDefault();
  const food=catalogFood,amount=$("foodCatalogAmount").valueAsNumber;
  if(!food||!Number.isFinite(amount)||amount<=0||nuBusy)return;
  const ratio=amount/100,unit=catalogUnit(food);
  const item={...nutritionMenu.weightMeta(food),name:food.name,qty:`${amount} ${unit}`,kcal:r0(food.kcal*ratio),p:r1(food.p*ratio),
    c:r1(food.c*ratio),f:r1(food.f*ratio),source:food.source,basis:food.basis,
    per100:{kcal:food.kcal,p:food.p,c:food.c,f:food.f}};
  nuPending={title:food.name,items:[item],note:food.source};
  $("foodCatalog").open=false;
  renderNuResult();
  $("nuResult").scrollIntoView({block:"nearest"});
});

// Explicit, single-food weighed requests prefer the matching Ciqual cooking state.
// No raw/cooked conversion and no guessed water or fat loss.
async function nuLocalWeighed(text){
  const state=nutritionMenu.inferState(text);if(state==="unspecified")return null;
  const clean=String(text).replace(/^(?:j['’]ai\s+pesé|i\s+weighed)\s+/i,"");
  const match=clean.match(/^(\d+(?:[.,]\d+)?)\s*(kg|g)\s+(?:de\s+|du\s+|of\s+)?(.+)$/i);
  if(!match||/[,;+&]| et | and | avec | with /i.test(match[3]))return null;
  const grams=+match[1].replace(",",".")*(match[2].toLowerCase()==="kg"?1000:1);if(!(grams>0&&grams<=20000))return null;
  const query=match[3].replace(/\s*·.*$/,"").replace(/\b(?:après|avant) cuisson.*$/i,"").trim();
  try{const choices=await ciqualSearch(query),food=choices.find(f=>f.weight_state===state);if(!food)return null;
    const ratio=grams/100;return {dish:food.name,items:[{name:food.name,quantity:grams+" g",grams,
      weight_state:state,source:food.source,basis:food.basis,per100:{kcal:food.kcal,p:food.p,c:food.c,f:food.f},
      kcal:r0(food.kcal*ratio),protein_g:r1(food.p*ratio),carbs_g:r1(food.c*ratio),fat_g:r1(food.f*ratio)}],note:food.source};
  }catch{return null}
}

// @ts-nocheck
// Generated: edit supabase/functions/_shared/nutrition-menu.js.
// Shared, pure browser/Edge contract. Nutrients are totals for the displayed edible mass.
function createNutritionMenu() {
  const states=['raw','cooked','unspecified'], slots=['breakfast','lunch','snack','dinner','meal'];
  const fail=()=>{throw Error('invalid_menu')}, str=(v,n=300)=>{if(typeof v!=='string'||!v.trim()||v.length>n)fail();return v.trim()}, num=(v,max=20000)=>{if(typeof v!=='number'||!Number.isFinite(v)||v<0||v>max)fail();return v};
  function weightMeta(x){
    let state=x.weight_state===undefined?'unspecified':x.weight_state;if(state==='unspecified')state=inferState(x.name||x.food);if(!states.includes(state))fail();
    const out={weight_state:state};
    for(const k of ['cooking_method','source','yield_source'])if(x[k]!==undefined)out[k]=str(x[k],800);
    if(x.yield_factor!==undefined){if(!num(x.yield_factor,10))fail();if(!x.yield_source||x.estimated!==true||state!=='cooked')fail();
      const name=String(x.name||x.food).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),method=String(x.cooking_method||'');
      const url='https://www.fao.org/uploads/media/bognar_bfe-r-02-03.pdf';
      const rice=/riz|rice/.test(name)&&/blanc|white|poli|polished/.test(name)&&/long/.test(name)&&!/(complet|brown|unpolished|parboil|etuv)/.test(name)&&x.yield_factor===2.98&&x.yield_source===url+'#page=38';
      const pasta=/pasta|pates|noodles/.test(name)&&/durum|ble dur/.test(name)&&/sans oeuf|egg.free/.test(name)&&x.yield_factor===2.1&&x.yield_source===url+'#page=39';
      if(!/boil|bouilli|eau/i.test(method)||!(rice||pasta))fail();out.yield_factor=x.yield_factor;out.estimated=true}
    if(x.estimated!==undefined){if(typeof x.estimated!=='boolean')fail();out.estimated=x.estimated}
    return out;
  }
  function request(v){
    if(!v||!Array.isArray(v.meals)||!v.meals.length||v.meals.length>6)fail();
    const id=str(v.id,80);if(!/^[\w-]+$/.test(id))fail();
    const date=str(v.date,10);if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||new Date(date+'T12:00:00Z').toISOString().slice(0,10)!==date)fail();
    const mode=v.weighing_mode||'unspecified';if(!states.includes(mode))fail();
    const meals=v.meals.map(m=>{if(!slots.includes(m.slot)||!num(m.kcal,10000))fail();return {slot:m.slot,name:str(m.name,100),kcal:m.kcal}});
    const out={id,date,weighing_mode:mode,meals,budget_kind:['day','meal','remaining'].includes(v.budget_kind)?v.budget_kind:'meal'};
    for(const k of ['must_include','avoid','notes'])out[k]=v[k]===undefined?'':(typeof v[k]==='string'&&v[k].length<=2000?v[k]:fail());
    return out;
  }
  function item(x){
    if(!x||typeof x!=='object')fail();const g=num(x.g===undefined?x.grams:x.g);if(!g)fail();
    return {name:str(x.name||x.food),g,qty:g+' g',kcal:num(x.kcal),p:num(x.p===undefined?x.protein_g:x.p),c:num(x.c===undefined?x.carbs_g:x.c),f:num(x.f===undefined?x.fat_g:x.f),...weightMeta(x)};
  }
  function menu(v,r){
    r=r?request(r):null;if(!v||!Array.isArray(v.meals)||!v.meals.length||v.meals.length>6)fail();
    if(r&&(v.request_id!==r.id||v.meals.length!==r.meals.length))fail();
    const meals=v.meals.map((m,i)=>{
      if(!slots.includes(m.slot)||r&&m.slot!==r.meals[i].slot||!Array.isArray(m.items)||!m.items.length||m.items.length>30)fail();
      const items=m.items.map(item),kcal=items.reduce((s,x)=>s+x.kcal,0),target=r?r.meals[i].kcal:m.target;
      // A target is a budget, not an instruction to replace it with the daily allowance.
      if(target!==undefined){num(target,10000);if(Math.abs(kcal-target)>Math.max(30,target*.05))fail()}
      if(r&&r.weighing_mode!=='unspecified'&&items.some(x=>x.weight_state!=='unspecified'?x.weight_state!==r.weighing_mode:/riz|rice|p[aâ]tes|pasta|pomme de terre|potato|frites|viande|boeuf|bœuf|beef|poulet|chicken|poisson|fish/i.test(x.name)))fail();
      return {slot:m.slot,name:str(m.name),em:'',items,...(target!==undefined?{target}:{}),steps:Array.isArray(m.steps)?m.steps.slice(0,12).map(s=>str(s,500)):null};
    });
    return {meals,tips:typeof v.tips==='string'?v.tips.slice(0,2000):'',...(r?{request_id:r.id,weighing_mode:r.weighing_mode,date:r.date}:{})};
  }
  function inferState(name){const s=String(name).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();return /\b(cru|crue|crus|crues|raw|sec|seche|secs|seches)\b/.test(s)?'raw':/\b(cuit|cuite|cuits|cuites|cooked|grille|grillee|grilles|grillees|poele|poelee|bouilli|bouillie|roti|rotie|rotis|roties)\b/.test(s)?'cooked':'unspecified'}
  // v85 : message court, visible dans la conversation. Les consignes techniques sont dans le prompt système du serveur (une seule fois).
  function prompt(r,english=false){
    r=request(r);const total=r.meals.reduce((t,m)=>t+m.kcal,0),meals=r.meals.map(m=>m.name+' ('+m.kcal+' kcal)').join(', '),notes=r.notes.split(' Références de composition')[0].split(' Composition references')[0].trim();
    const kind=english?{remaining:'what is left of my day',day:'my daily target',meal:'this meal only'}[r.budget_kind]:{remaining:'le reste de ma journée',day:'mon objectif du jour',meal:'ce repas seulement'}[r.budget_kind];
    const mode=english?(r.weighing_mode==='cooked'?'Weights AFTER cooking (cooked).':'Weights BEFORE cooking (raw).'):(r.weighing_mode==='cooked'?'Poids APRÈS cuisson (cuits).':'Poids AVANT cuisson (crus).');
    return english?`Plan ${r.meals.length} meal(s): ${meals}. Budget: ${total} kcal (${kind}). ${mode}${r.must_include?' Include: '+r.must_include+'.':''}${r.avoid?' Never: '+r.avoid+'.':''}${notes?' '+notes:''}`:
      `Prépare ${r.meals.length} repas : ${meals}. Budget : ${total} kcal (${kind}). ${mode}${r.must_include?' À inclure : '+r.must_include+'.':''}${r.avoid?' Jamais : '+r.avoid+'.':''}${notes?' '+notes:''}`;
  }
  return {weightMeta,request,item,menu,inferState,prompt};
}

const nutritionMenu=createNutritionMenu();

// @ts-nocheck
// Generated: edit supabase/functions/_shared/nutrition-table.js.
// Shared, pure browser/Edge module (v85). Reference nutrition table and the arithmetic Sid'Bot must never delegate to a model.
// Values per 100 g of edible food. Base: Ciqual 2025 (Anses) where a matching entry exists, USDA FoodData Central otherwise.
// Row: [name, aliases "a|b", state (r = raw/dry before cooking, c = cooked, "" = eaten as is), kcal, protein, carbs, fat, role, unit g, standard portion g, spoon g].
// role: starch | protein | fat | veg | fruit | dairy | sauce | sweet | other. unit g: mass of one piece (0 = none). spoon g: one tablespoon (0 = n/a).
function createNutritionTable(ciqualRows=[]) {
  const ROWS=[
    // céréales et féculents
    ["Flocons d'avoine","flocon avoine|avoine|oat|rolled oat|oatmeal","",374,13.4,60,7,"starch",0,40,10],
    ["Riz blanc cru","riz|riz blanc|riz long|white rice|rice","r",350,7,77.5,0.8,"starch",0,75,0],
    ["Riz blanc cuit","riz|riz blanc|riz long|white rice|rice","c",143,3.2,31.4,0.7,"starch",0,180,0],
    ["Riz basmati cru","riz basmati|basmati|riz thai|basmati rice","r",351,7.1,78.4,0.6,"starch",0,75,0],
    ["Riz basmati cuit","riz basmati|basmati|riz thai|basmati rice","c",148,3.2,32.4,0.4,"starch",0,180,0],
    ["Riz complet cru","riz complet|riz brun|brown rice","r",350,7,71.4,2.8,"starch",0,75,0],
    ["Riz complet cuit","riz complet|riz brun|brown rice","c",187,3.9,37.6,1.8,"starch",0,180,0],
    ["Pâtes crues","pate|pates|spaghetti|penne|tagliatelle|macaroni|coquillette|fusilli|pasta|nouille","r",364,12,72.7,1.6,"starch",0,80,0],
    ["Pâtes cuites","pate|pates|spaghetti|penne|tagliatelle|macaroni|coquillette|fusilli|pasta|nouille","c",167,6.1,31.4,1.1,"starch",0,200,0],
    ["Pâtes complètes crues","pate complete|pates completes|spaghetti complet|wholewheat pasta","r",353,11.8,67.6,2.2,"starch",0,80,0],
    ["Pâtes complètes cuites","pate complete|pates completes|spaghetti complet|wholewheat pasta","c",179,7.4,31.3,1.4,"starch",0,200,0],
    ["Semoule de blé crue","semoule|couscous|graine couscous","r",360,12.5,72,1.3,"starch",0,70,0],
    ["Semoule de blé cuite","semoule|couscous|graine couscous","c",164,5.8,31,0.9,"starch",0,180,0],
    ["Quinoa cru","quinoa","r",358,13.2,58.1,6.1,"starch",0,70,0],
    ["Quinoa cuit","quinoa","c",149,4.4,27.9,1.1,"starch",0,180,0],
    ["Boulgour cru","boulgour|bulgur","r",347,11.7,65.8,1.4,"starch",0,70,0],
    ["Boulgour cuit","boulgour|bulgur","c",131,4.3,24.1,1,"starch",0,180,0],
    ["Pomme de terre crue","pomme terre|patate|potato","r",80,2,16.2,0.1,"starch",150,250,0],
    ["Pomme de terre cuite à l'eau","pomme terre|patate|potato|pomme terre vapeur|pomme terre bouillie","c",81,1.8,16.8,0.3,"starch",150,250,0],
    ["Pomme de terre cuite au four","pomme terre four|pomme terre rotie|baked potato","c",91,2.5,19,0.1,"starch",150,250,0],
    ["Purée de pommes de terre","puree|puree pomme terre|mashed potato","",92,2,13.5,3.7,"starch",0,200,0],
    ["Patate douce crue","patate douce|sweet potato","r",81,1.6,17.1,0.1,"starch",200,250,0],
    ["Patate douce cuite","patate douce|sweet potato","c",79,1.7,16.3,0.2,"starch",200,250,0],
    ["Frites surgelées pour four, crues","frite|frites|frite four|frites four|oven fries|fries|french fries","r",142,2.4,21,4.7,"starch",0,200,0],
    ["Frites cuites au four","frite|frites|frite four|frites four|oven fries|fries|french fries","c",213,3.8,32.6,6.6,"starch",0,150,0],
    ["Frites cuites en friteuse","frite friteuse|frites friteuse|frite huile|frites frites|deep fried fries","c",258,3.3,32.7,11.9,"starch",0,150,0],
    ["Baguette","baguette|pain|pain blanc|bread","",277,8.9,55.4,1.4,"starch",0,60,0],
    ["Pain complet","pain complet|pain cereale|pain cereales|wholemeal bread","",247,9,44,1.7,"starch",35,70,0],
    ["Pain de mie","pain mie|toast|pain toaste|sandwich bread","",274,8,50,4,"starch",28,56,0],
    ["Pain de campagne","pain campagne|pain levain","",253,7.5,50,1.3,"starch",40,80,0],
    ["Pain pita","pita|pain pita","",249,7.5,48.8,1.5,"starch",60,60,0],
    ["Pain burger","pain burger|bun|pain hamburger","",272,9,48,4.5,"starch",55,55,0],
    ["Biscotte","biscotte|rusk","",394,10,73.2,5.4,"starch",8,24,0],
    ["Wrap de blé","wrap|tortilla|tortilla ble|galette ble|wrap ble","",320,8,53,7.5,"starch",62,62,0],
    ["Tortilla de maïs","tortilla mais|wrap mais|corn tortilla","",316,6.1,58,5.6,"starch",30,60,0],
    ["Muesli","muesli","",375,9.5,63,7.5,"starch",0,45,10],
    ["Corn flakes","corn flake|cornflake|cereale petit dejeuner|cereales petit dejeuner","",378,7,84,0.9,"starch",0,35,5],
    ["Galette de riz","galette riz|rice cake","",387,8,81,3,"starch",9,18,0],
    ["Farine de blé","farine|farine ble|flour","",348,10,72,1,"starch",0,30,10],
    ["Lentilles sèches","lentille|lentilles|lentille verte|lentil","r",327,25.1,44.5,1.8,"starch",0,70,0],
    ["Lentilles cuites","lentille|lentilles|lentille verte|lentil","c",125,10.1,16.2,0.6,"starch",0,200,0],
    ["Lentilles corail sèches","lentille corail|lentilles corail|red lentil","r",328,27.7,44.9,0.8,"starch",0,70,0],
    ["Lentilles corail cuites","lentille corail|lentilles corail|red lentil","c",123,10.6,15,0.5,"starch",0,200,0],
    ["Pois chiches secs","pois chiche|pois chiches|chickpea","r",350,20.5,47.5,6,"starch",0,70,0],
    ["Pois chiches cuits","pois chiche|pois chiches|chickpea|pois chiche conserve","c",148,8.3,17.7,3,"starch",0,180,0],
    ["Haricots rouges secs","haricot rouge|haricots rouges|kidney bean","r",314,22.5,46.1,1.1,"starch",0,70,0],
    ["Haricots rouges cuits","haricot rouge|haricots rouges|kidney bean","c",115,9.6,13,0.6,"starch",0,180,0],
    ["Haricots blancs cuits","haricot blanc|haricots blancs|white bean","c",118,7,12,1.1,"starch",0,180,0],
    // viandes
    ["Bœuf haché 5 % MG cru","boeuf hache 5|viande hachee 5|steak hache 5|hache 5","r",130,21.9,0.3,4.6,"protein",125,125,0],
    ["Bœuf haché 5 % MG cuit","boeuf hache 5|viande hachee 5|steak hache 5|hache 5","c",155,25.5,0,5.9,"protein",100,100,0],
    ["Bœuf haché 10 % MG cru","boeuf hache|viande hachee|steak hache|hache|boeuf hache 10|viande hachee 10|steak hache 10|ground beef|minced beef|haché","r",170,20,0,10,"protein",125,125,0],
    ["Bœuf haché 10 % MG cuit","boeuf hache|viande hachee|steak hache|hache|boeuf hache 10|viande hachee 10|steak hache 10|ground beef|minced beef","c",205,25,0,11.5,"protein",100,100,0],
    ["Bœuf haché 15 % MG cru","boeuf hache 15|viande hachee 15|steak hache 15|hache 15","r",209,18.5,0,15,"protein",125,125,0],
    ["Bœuf haché 15 % MG cuit","boeuf hache 15|viande hachee 15|steak hache 15|hache 15","c",250,25,0,16.5,"protein",100,100,0],
    ["Bœuf haché 20 % MG cru","boeuf hache 20|viande hachee 20|steak hache 20|hache 20","r",251,17.5,0,20,"protein",125,125,0],
    ["Steak de bœuf cru","steak|steak boeuf|bifteck|boeuf|rumsteck|beef steak","r",148,21.6,0,6.8,"protein",150,150,0],
    ["Steak de bœuf grillé","steak|steak boeuf|bifteck|boeuf|rumsteck|beef steak","c",171,27.6,0,6.7,"protein",120,120,0],
    ["Filet de poulet cru","poulet|filet poulet|blanc poulet|escalope poulet|chicken|chicken breast","r",110,23.4,0,1.5,"protein",150,150,0],
    ["Filet de poulet cuit","poulet|filet poulet|blanc poulet|escalope poulet|chicken|chicken breast","c",141,30.1,0,2,"protein",120,120,0],
    ["Cuisse de poulet crue","cuisse poulet|pilon poulet|chicken thigh","r",183,17.5,0,12.5,"protein",150,150,0],
    ["Cuisse de poulet rôtie","cuisse poulet|pilon poulet|chicken thigh|poulet roti","c",226,26,0,13.5,"protein",120,120,0],
    ["Escalope de dinde crue","dinde|escalope dinde|filet dinde|turkey","r",108,23.7,0,1.5,"protein",150,150,0],
    ["Escalope de dinde cuite","dinde|escalope dinde|filet dinde|turkey","c",124,28.5,0,1.1,"protein",120,120,0],
    ["Filet mignon de porc cru","porc|filet mignon|filet porc|pork","r",120,21.5,0,3.7,"protein",150,150,0],
    ["Filet mignon de porc cuit","porc|filet mignon|filet porc|pork","c",172,27,0,7.1,"protein",120,120,0],
    ["Côte de porc crue","cote porc|pork chop","r",164,19.8,0.4,9.3,"protein",150,150,0],
    ["Gigot d'agneau rôti","agneau|gigot|gigot agneau|lamb","c",169,26,0,6.9,"protein",120,120,0],
    ["Jambon blanc","jambon|jambon blanc|jambon cuit|ham","",113,20.5,0.9,3,"protein",40,80,0],
    ["Jambon cru","jambon cru|jambon sec|jambon serrano|jambon parme|jambon bayonne|prosciutto","",239,25.9,4.3,13.2,"protein",15,45,0],
    ["Blanc de poulet en tranches","blanc poulet tranche|blanc dinde|blanc dinde tranche|charcuterie poulet","",105,21,1.5,1.7,"protein",30,60,0],
    ["Lardons fumés crus","lardon|lardons","r",272,16.7,0.4,22.6,"protein",0,50,0],
    ["Merguez crue","merguez","r",301,13.8,1.2,26.8,"protein",55,110,0],
    ["Chipolata crue","chipolata|saucisse|sausage","r",266,14.9,0.8,22.6,"protein",55,110,0],
    // poissons, œufs, végétal
    ["Saumon cru","saumon|pave saumon|filet saumon|salmon","r",201,19.7,0,13.5,"protein",130,130,0],
    ["Saumon cuit","saumon|pave saumon|filet saumon|salmon","c",214,22.1,1,13.5,"protein",110,110,0],
    ["Saumon fumé","saumon fume|smoked salmon","",185,22.4,0.1,10.5,"protein",30,60,0],
    ["Cabillaud cru","cabillaud|dos cabillaud|poisson blanc|cod","r",76,17.6,0,0.6,"protein",150,150,0],
    ["Cabillaud cuit","cabillaud|dos cabillaud|poisson blanc|cod","c",95,21.5,0,0.9,"protein",120,120,0],
    ["Colin cru","colin|merlu|lieu|hake|pollock","r",83,17.6,0,1.4,"protein",150,150,0],
    ["Thon au naturel égoutté","thon|thon naturel|thon boite|thon conserve|tuna","",143,26.8,0,3.9,"protein",0,100,0],
    ["Thon cru","thon rouge|steak thon|thon frais","r",155,24,2.7,5.4,"protein",150,150,0],
    ["Crevettes cuites","crevette|crevettes|shrimp|prawn","c",91,20.5,0.2,0.8,"protein",0,100,0],
    ["Sardines à l'huile égouttées","sardine|sardines|sardine huile","",210,24,0,12.5,"protein",0,90,0],
    ["Maquereau cru","maquereau|mackerel","r",198,18.1,0.9,13.5,"protein",130,130,0],
    ["Poisson pané cuit","poisson pane|fish stick|baton poisson","c",194,12.5,13.5,10,"protein",30,120,0],
    ["Œuf entier","oeuf|oeufs|oeuf entier|egg|oeuf cru","",140,12.7,0.3,9.8,"protein",55,110,0],
    ["Œuf dur","oeuf dur|oeuf cuit|oeuf mollet|oeuf coque|boiled egg","c",134,13.5,0.5,8.6,"protein",55,110,0],
    ["Œuf au plat","oeuf plat|oeuf frit|oeuf poele|fried egg","c",196,13.6,0.8,15,"protein",50,100,0],
    ["Omelette","omelette|oeuf brouille|oeufs brouilles|scrambled egg","c",196,13.8,0.9,15.3,"protein",0,120,0],
    ["Blanc d'œuf","blanc oeuf|blancs oeuf|egg white","",48,10.8,0.7,0.2,"protein",33,100,0],
    ["Tofu nature","tofu","",147,13.4,2.9,8.5,"protein",0,125,0],
    ["Seitan","seitan","",134,20.6,6.7,2.5,"protein",0,100,0],
    ["Steak de soja","steak soja|steak vegetal|galette soja","",252,17,8.5,14.7,"protein",100,100,0],
    ["Protéine en poudre (whey)","whey|proteine poudre|proteine|shaker proteine|protein powder","",380,78,6,6,"protein",0,30,10],
    // laitages
    ["Lait demi-écrémé","lait|lait demi ecreme|milk","",48,3.5,5,1.6,"dairy",0,250,15],
    ["Lait entier","lait entier|whole milk","",65,3.5,4.8,3.6,"dairy",0,250,15],
    ["Lait écrémé","lait ecreme|skimmed milk","",34,3.6,5,0,"dairy",0,250,15],
    ["Boisson au soja nature","lait soja|boisson soja|soy milk","",39,3.3,1.9,2,"dairy",0,250,15],
    ["Boisson à l'avoine","lait avoine|boisson avoine|oat milk","",41,0.3,7.8,1.1,"dairy",0,250,15],
    ["Boisson à l'amande","lait amande|boisson amande|almond milk","",36,1.1,0.7,3.2,"dairy",0,250,15],
    ["Yaourt nature","yaourt|yaourt nature|yogourt|yoghurt|yogurt","",50,3.8,4.3,1.7,"dairy",125,125,20],
    ["Yaourt à la grecque","yaourt grec|yaourt grecque|greek yogurt","",103,3,3.7,8.2,"dairy",150,150,20],
    ["Skyr nature","skyr","",62,10.6,3.9,0.2,"protein",150,150,20],
    ["Fromage blanc 0 %","fromage blanc 0|fromage blanc maigre|quark maigre","",50,7.6,4.8,0.1,"protein",0,150,20],
    ["Fromage blanc 3 %","fromage blanc|quark|fromage blanc 3","",76,7.3,3.9,3.2,"dairy",0,150,20],
    ["Cottage cheese","cottage|cottage cheese","",98,11.1,3.4,4.3,"protein",0,150,20],
    ["Emmental","emmental|gruyere|fromage rape","",368,27.6,0.6,28.2,"fat",0,30,8],
    ["Comté","comte","",414,27,0,34,"fat",0,30,0],
    ["Mozzarella","mozzarella|mozza","",227,16.5,0.7,17.7,"fat",125,60,0],
    ["Cheddar","cheddar","",399,24.7,1.2,32.6,"fat",20,30,0],
    ["Parmesan","parmesan","",411,31.1,1.1,31,"fat",0,15,6],
    ["Feta","feta","",264,15.3,0.7,22.1,"fat",0,50,0],
    ["Camembert","camembert|brie","",275,19.2,1.3,21.5,"fat",0,30,0],
    ["Fromage de chèvre","chevre|fromage chevre|buche chevre","",290,20.7,1.2,24,"fat",0,30,0],
    ["Fromage frais à tartiner","fromage frais|fromage tartiner|cream cheese","",225,5.5,3,20.7,"fat",0,30,15],
    ["Crème fraîche 30 %","creme|creme fraiche|creme entiere|cream","",292,2.3,1.4,30,"fat",0,30,15],
    ["Crème légère 15 %","creme legere|creme 15|creme allegee","",162,2.6,4,15,"fat",0,30,15],
    // matières grasses, oléagineux
    ["Huile d'olive","huile olive|olive oil","",900,0,0,100,"fat",0,10,13.5],
    ["Huile végétale","huile|huile tournesol|huile colza|huile arachide|huile coco|huile vegetale|oil","",900,0,0,100,"fat",0,10,13.5],
    ["Beurre","beurre|butter","",753,0.6,0.7,83,"fat",0,10,14],
    ["Beurre de cacahuète","beurre cacahuete|beurre cacahuetes|pate arachide|peanut butter","",643,22.2,17.3,51.4,"fat",0,20,16],
    ["Amandes","amande|amandes|almond","",634,21.4,8.8,52.5,"fat",1.2,30,0],
    ["Noix","noix|cerneau noix|walnut","",709,13.3,6.9,67.3,"fat",5,30,0],
    ["Noisettes","noisette|noisettes|hazelnut","",683,13.9,7,63,"fat",1.2,30,0],
    ["Cacahuètes grillées","cacahuete|cacahuetes|arachide|peanut","",623,24.5,14.8,50,"fat",0,30,0],
    ["Noix de cajou","noix cajou|cajou|cashew","",605,18,26,46,"fat",0,30,0],
    ["Graines de chia","chia|graine chia|graines chia","",486,16.5,8,31,"fat",0,15,12],
    ["Avocat","avocat|avocado","",205,1.6,0.8,20.6,"fat",140,70,0],
    ["Houmous","houmous|hummus","",258,8.1,9,19.9,"fat",0,40,20],
    // fruits
    ["Banane","banane|banana","",90,1.1,19.7,0.3,"fruit",120,120,0],
    ["Pomme","pomme|apple","",54,0.3,11.6,0.3,"fruit",150,150,0],
    ["Poire","poire|pear","",57,0.4,12.3,0.3,"fruit",160,160,0],
    ["Orange","orange","",46,0.9,8,0.4,"fruit",150,150,0],
    ["Clémentine","clementine|mandarine","",47,0.8,9.2,0.2,"fruit",60,120,0],
    ["Fraises","fraise|fraises|strawberry","",33,0.7,6,0.3,"fruit",0,150,0],
    ["Raisin","raisin|grape","",70,0.6,16,0.2,"fruit",0,120,0],
    ["Kiwi","kiwi","",61,0.9,11,0.6,"fruit",75,75,0],
    ["Myrtilles","myrtille|myrtilles|blueberry","",58,0.9,10.6,0.3,"fruit",0,100,0],
    ["Mangue","mangue|mango","",64,0.7,13.5,0.3,"fruit",0,150,0],
    ["Ananas","ananas|pineapple","",53,0.5,11.7,0.2,"fruit",0,150,0],
    ["Dattes","datte|dattes|date","",287,1.8,65,0.4,"fruit",8,24,0],
    ["Raisins secs","raisin sec|raisins secs","",322,3,73.2,0.9,"fruit",0,25,10],
    ["Compote de pomme sans sucre ajouté","compote|compote pomme|applesauce","",56,1.1,11.6,0.3,"fruit",100,100,20],
    ["Jus d'orange","jus orange|orange juice|jus fruit","",44,0.7,9.6,0.1,"fruit",0,200,15],
    // légumes
    ["Tomate","tomate|tomates|tomato","",19,0.9,2.5,0.3,"veg",120,120,0],
    ["Tomates cerises","tomate cerise|tomates cerises|cherry tomato","",19,0.9,2.5,0.3,"veg",15,100,0],
    ["Framboises","framboise|framboises|raspberry","",49,1.4,4.3,0.8,"fruit",0,125,0],
    ["Yaourt grec 0 %","yaourt grec 0|yaourt grec maigre","",57,10,3.6,0.2,"protein",150,150,20],
    ["Thon à l'huile égoutté","thon huile","",198,26,0,10.5,"protein",0,100,0],
    ["Protéines de soja texturées sèches","proteine soja texturee|pst","r",350,50,20,3,"protein",0,40,0],
    ["Tempeh","tempeh","",170,19,2,10,"protein",0,100,0],
    ["Concombre","concombre|cucumber","",17,0.6,2.9,0.1,"veg",0,100,0],
    ["Carotte","carotte|carottes|carrot","",36,0.8,6.6,0.3,"veg",80,100,0],
    ["Courgette","courgette|zucchini","",17,1.2,1.8,0.3,"veg",0,150,0],
    ["Brocoli","brocoli|broccoli","",30,2.9,2.2,0.4,"veg",0,150,0],
    ["Haricots verts","haricot vert|haricots verts|green bean","",30,2,3,0.2,"veg",0,150,0],
    ["Épinards","epinard|epinards|spinach","",33,2.7,3.1,0.4,"veg",0,100,0],
    ["Poivron","poivron|bell pepper","",23,0.8,3.5,0.3,"veg",150,100,0],
    ["Oignon","oignon|onion|echalote","",39,1.1,6.3,0.6,"veg",100,50,0],
    ["Champignons","champignon|champignons|mushroom","",22,2.6,2.3,0.3,"veg",0,100,0],
    ["Salade verte","salade|laitue|salade verte|mache|roquette|lettuce","",15,1.4,1.2,0.2,"veg",0,50,0],
    ["Chou-fleur","chou fleur|cauliflower","",25,1.8,2.1,0.7,"veg",0,150,0],
    ["Aubergine","aubergine|eggplant","",27,1.2,4.2,0.3,"veg",0,150,0],
    ["Maïs doux égoutté","mais|mais doux|sweetcorn|corn","",103,2.9,17.7,1.8,"veg",0,70,0],
    ["Petits pois","petit pois|petits pois|pea","",73,5.8,9.5,0.6,"veg",0,120,0],
    ["Poireau","poireau|leek","",30,1.5,4.6,0.3,"veg",0,150,0],
    ["Potiron","potiron|courge|butternut|potimarron|pumpkin","",26,1,4.5,0.1,"veg",0,200,0],
    ["Betterave cuite","betterave|beetroot","",42,1.4,7.1,0.4,"veg",0,100,0],
    ["Légumes variés","legume|legumes|poelee legumes|crudite|crudites|vegetable","",40,2,6,0.6,"veg",0,150,0],
    // sauces, condiments, sucré
    ["Ketchup","ketchup","",108,1.2,23.7,0.2,"sauce",0,15,15],
    ["Mayonnaise","mayonnaise|mayo","",690,1.2,3.4,75,"sauce",0,15,15],
    ["Moutarde","moutarde|mustard","",151,6.9,4.3,11.2,"sauce",0,10,15],
    ["Sauce soja","sauce soja|soy sauce","",62,7.7,6.4,0.1,"sauce",0,10,15],
    ["Sauce tomate","sauce tomate|coulis tomate|tomato sauce","",55,1.6,8,1.5,"sauce",0,100,15],
    ["Pesto","pesto","",370,3.9,6.6,35.4,"sauce",0,20,15],
    ["Vinaigrette","vinaigrette|dressing","",460,0.6,2.9,49,"sauce",0,15,12],
    ["Sauce barbecue","sauce barbecue|barbecue|bbq","",136,0.6,30.3,0.6,"sauce",0,20,17],
    ["Sauce blanche","sauce blanche|sauce yaourt|sauce kebab|sauce ail","",250,2,6,24,"sauce",0,25,15],
    ["Miel","miel|honey","",331,0.7,82.1,0,"sweet",0,15,21],
    ["Sucre","sucre|sugar","",399,0,99.7,0,"sweet",5,5,12],
    ["Confiture","confiture|jam","",247,0.4,60,0.1,"sweet",0,20,20],
    ["Sirop d'érable","sirop erable|maple syrup","",269,0,67.2,0.1,"sweet",0,15,20],
    ["Chocolat noir 70 %","chocolat noir|dark chocolate","",572,9.4,26.9,42,"sweet",5,20,0],
    ["Pâte à tartiner","pate tartiner|nutella","",539,5.4,57.3,31.6,"sweet",0,15,15],
    // divers
    ["Pizza","pizza","",234,10,27.4,8.9,"other",0,300,0],
    ["Croissant","croissant","",420,6.6,43,24,"other",60,60,0],
    ["Pain au chocolat","pain chocolat|chocolatine","",423,7.5,45.4,22.5,"other",70,70,0],
    ["Soda sucré","soda|coca|cola|limonade","",42,0,10.5,0,"other",330,330,0],
    ["Café ou thé sans sucre","cafe|the|expresso|coffee|tea|eau","",1,0.1,0,0,"other",0,150,0],
  ];
  const fold=s=>String(s==null?"":s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/Œ/g,"oe").toLowerCase();
  const STOP=new Set(["de","d","du","des","la","le","les","l","au","aux","a","en","un","une","et","mon","ma","mes","ce","cette","sans","peau","of","some","nature","bio","maison","petit","petite","gros","grosse","mg","pour","surgele","surgelee","egoutte","egouttee","sale","doux"]);
  const RAW=/^(cru|crue|crus|crues|sec|seche|secs|seches|raw|dry|uncooked)$/,COOKED=/^(cuit|cuite|cuits|cuites|cooked|bouilli|bouillie|bouillis|bouillies|grille|grillee|grilles|grillees|poele|poelee|poeles|poelees|roti|rotie|rotis|roties|saute|sautee|sautes|sautees|frit|frits|boiled|grilled|roasted|baked|fried|steamed)$/;
  const METHOD=[["four",/^(four|oven|baked|roti|rotie|rotis|roties|roasted)$/],["friteuse",/^(friteuse|frit|frits|fried|airfryer)$/],["vapeur",/^(vapeur|steamed)$/],["poele",/^(poele|poelee|poeles|poelees|saute|sautee|grille|grillee|grilled|plancha)$/],["eau",/^(bouilli|bouillie|bouillis|bouillies|boiled)$/]];
  const sing=t=>t.length>3&&/[sx]$/.test(t)&&!/(ss|us|is|as|os)$/.test(t)?t.slice(0,-1):t;
  // analyse("Frites au four crues") → {tokens:["frite"], state:"r", method:"four"} : mots utiles au singulier, état et cuisson lus à part ; « 5 % » devient le jeton « 5 »
  function analyse(text){
    // « jambon cru » et « raisins secs » sont des aliments à part entière, pas un état de pesée
    const words=fold(text).replace(/jambons? (?:cru|sec)s?/g,"jambonsec").replace(/raisins? secs?/g,"raisinsec").replace(/(\d+)\s*%/g," $1 ").replace(/['’`]/g," ").replace(/[^a-z0-9 ]+/g," ").split(/\s+/).filter(Boolean);
    let raw=false,cooked=false,method="";const tokens=[];
    for(const w of words){
      if(RAW.test(w)){raw=true;continue}
      const m=METHOD.find(x=>x[1].test(w));if(m)method=method||m[0];
      if(COOKED.test(w)){cooked=true;continue}
      if(m)continue;
      const t=sing(w);if(STOP.has(w)||STOP.has(t))continue;tokens.push(t)}
    return {tokens,state:raw?"r":cooked?"c":"",method};
  }
  const INDEX=ROWS.map((r,i)=>({i,name:r[0],state:r[2],n:[r[3],r[4],r[5],r[6]],role:r[7],unit:r[8],portion:r[9],spoon:r[10],
    alias:[...new Set(r[1].split("|").concat([r[0]]).map(a=>analyse(a).tokens.sort().join(" ")).filter(Boolean))],rowMethod:analyse(r[0]).method}));
  // Exact catalogue names resolve to the same record as “Search for a food”.
  const catalogueKey=name=>fold(name).replace(/['’`]/g," ").replace(/\s+/g," ").trim();
  let catalogue=new Map(ciqualRows.map(([code,name,kcal,p,c,f])=>[catalogueKey(name),{name,kcal,p,c,f,
    state:analyse(name).state==="r"?"raw":analyse(name).state==="c"?"cooked":"unspecified",role:"other",unit_g:0,portion_g:100,spoon_g:0}]));
  // find(name, {prefer:"raw"|"cooked"}) → fiche ou null. Tous les mots utiles de la demande doivent être couverts par un alias (sinon : demander un ajout à la table).
  function find(name,opt={}){
    const literal=fold(name).trim().replace(/[’]/g,"'");
    const fixed=ROWS.filter(r=>[r[0],...r[1].split("|")].some(n=>catalogueKey(n)===catalogueKey(name)));
    const exact=catalogue.get(catalogueKey(name));if(!fixed.length&&exact)return {...exact};
    const q=analyse(name);if(!q.tokens.length)return null;const key=[...new Set(q.tokens)].sort().join(" ");
    if(!fixed.length&&/\b(petit|petite|sans|nature|doux)\b/.test(literal))return null;
    const want=q.state||(opt.prefer==="raw"?"r":opt.prefer==="cooked"?"c":""),explicit=!!q.state;
    let best=null,score=-1;
    for(const e of INDEX){if(fixed.length?!fixed.includes(ROWS[e.i]):!e.alias.includes(key))continue;
      if(explicit&&e.state&&e.state!==q.state)continue;
      let s=0;if(!e.state)s+=explicit?3:4;else if(e.state===want)s+=explicit?4:3;else if(!want&&e.state==="c")s+=1; // sans état dit : la fiche « telle quelle » d'abord (œuf), sinon l'état préféré
      if(q.method&&e.rowMethod===q.method)s+=2;else if(q.method&&e.rowMethod)s-=1;else if(!q.method&&e.rowMethod)s-=1;
      if(s>score){score=s;best=e}}
    if(!best)return null;
    return {name:best.name,state:best.state==="r"?"raw":best.state==="c"?"cooked":"unspecified",kcal:best.n[0],p:best.n[1],c:best.n[2],f:best.n[3],role:best.role,unit_g:best.unit,portion_g:best.portion,spoon_g:best.spoon,
      assumed_state:!!best.state&&!explicit,method:q.method||""};
  }
  const r1=v=>Math.round(v*10)/10;
  // compute(fiche, g) → valeurs pour la quantité (kcal entier, macros au dixième)
  function compute(e,g){return {kcal:Math.round(e.kcal*g/100),p:r1(e.p*g/100),c:r1(e.c*g/100),f:r1(e.f*g/100)}}
  const NUM={un:1,une:1,deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,dix:10,demi:.5,demie:.5,a:1,an:1,one:1,two:2,three:3,four:4,half:.5};
  const LEAD=/^(?:.*?\b(?:j ai|je viens de|on a|i|i ve|i have|we)\s+(?:mange|pris|bu|avale|consomme|eu|pese|ate|had|drank|eaten|weighed)\b|(?:note|ajoute|enregistre|log|add)(?:\s+(?:moi|me))?\b)\s*/;
  const TAIL=/\s+(?:ce matin|ce midi|ce soir|aujourd hui|au petit dejeuner|au dejeuner|au diner|au gouter|a midi|pour le diner|pour le dejeuner|this morning|today|tonight|for lunch|for dinner|for breakfast)\s*$/;
  // parseFoodText("j'ai mangé 50 g de flocons d'avoine et 2 œufs", {prefer}) → {statement, items:[…], unknown:[…]}
  // statement : la phrase annonce un repas pris (« j'ai mangé… ») ou n'est qu'une liste quantité + aliment.
  function parseFoodText(text,opt={}){
    let s=" "+fold(text).replace(/['’`]/g," ").replace(/(\d),(\d)/g,"$1.$2").replace(/[.!?;:]+(\s|$)/g," $1").replace(/\s+/g," ").trim();
    s=s.trim();const lead=LEAD.test(s);if(lead)s=s.replace(LEAD,"");s=s.replace(TAIL,"").trim();
    if(!s)return {statement:false,items:[],unknown:[]};
    const whole=s.replace(/^\d+(?:\.\d+)?\s*(?:kg|g|ml|cl|l)\s+(?:de |d |of )?/,"");
    const parts=find(whole,opt)?[s]:s.split(/\s*(?:,|\+|\bet\b|\band\b|\bavec\b|\bwith\b|\bpuis\b)\s*/).map(x=>x.trim()).filter(Boolean);
    const items=[],unknown=[];let allQty=true;
    for(const part of parts){
      let m=part.match(/^(\d+(?:\.\d+)?)\s*(kg|kilo|kilos|g|gr|grammes?|grams?|ml|cl|l|litres?|cas|cs|cac|cc|c a s(?:oupe)?|c a c(?:afe)?|cuilleres? a soupe|cuilleres? a cafe|tbsp|tsp|tranches?|slices?|portions?|bols?|verres?|tasses?|poignees?|pieces?|x)?(?![a-z0-9])\s*(?:de |d |of )?(.+)$/),n=null,unit="",food=part;
      const end=m?null:part.match(/^(.+?)\s+(\d+(?:\.\d+)?)\s*(kg|g|gr|grammes?|grams?|ml|cl|l)$/); // « lait entier 250 ml »
      if(end){n=+end[2];unit=end[3];food=end[1]}
      else if(m){n=+m[1];unit=m[2]||"";food=m[3]}
      else{const w=part.match(/^(un|une|deux|trois|quatre|cinq|six|sept|huit|dix|demi|demie|a|an|one|two|three|four|half)\s+(?:(tranches?|slices?|portions?|bols?|verres?|tasses?|poignees?|cuilleres? a soupe|cuilleres? a cafe|c a s|c a c)\s+)?(?:de |d |of )?(.+)$/);
        if(w){n=NUM[w[1]];unit=w[2]||"";food=w[3]}else{food=part.replace(/^(?:du|de la|de l|des|de|d|some)\s+/,"");allQty=false}}
      const e=find(food,opt);
      if(!e){unknown.push({text:part,name:food,...(n&&/^(kg|kilo|kilos|g|gr|gramme|grammes|gram|grams)$/.test(unit)?{g:/^k/.test(unit)?n*1000:n}:{})});continue}
      let g,assumed=false,qty;
      if(n==null){g=e.portion_g;assumed=true;qty=g+" g"}
      else if(/^(kg|kilo|kilos)$/.test(unit)){g=n*1000;qty=g+" g"}
      else if(/^(g|gr|grammes?|grams?)$/.test(unit)){g=n;qty=g+" g"}
      else if(/^(ml)$/.test(unit)){g=n;qty=n+" ml"}
      else if(unit==="cl"){g=n*10;qty=n+" cl"}
      else if(/^(l|litres?)$/.test(unit)){g=n*1000;qty=n+" l"}
      else if(/^(cas|cs|c a s|cuilleres? a soupe|tbsp)/.test(unit)){g=n*(e.spoon_g||15);qty=n+" c. à soupe"}
      else if(/^(cac|cc|c a c|cuilleres? a cafe|tsp)/.test(unit)){g=n*(e.spoon_g||15)/3;qty=n+" c. à café"}
      else if(/^(bols?|verres?|tasses?|portions?|poignees?)$/.test(unit)){g=n*e.portion_g;assumed=true;qty=n+" "+unit}
      else if(e.unit_g){g=n*e.unit_g;qty=unit&&unit!=="x"?n+" "+unit:String(n)}
      else{g=n*e.portion_g;assumed=true;qty=unit&&unit!=="x"?n+" "+unit:String(n)}
      g=Math.round(g*10)/10;if(!(g>0)||g>5000){unknown.push({text:part,name:food});continue}
      items.push({name:e.name,qty,g,...compute(e,g),weight_state:e.state,source:"table",...(e.unit_g&&n!=null&&g===Math.round(n*e.unit_g*10)/10?{unit_g:e.unit_g}:{}),...(assumed?{assumed_qty:true}:{}),...(e.assumed_state?{assumed_state:true}:{})});
    }
    return {statement:lead||(allQty&&items.length+unknown.length>0),items,unknown};
  }
  // recalc(items, {prefer}) → mêmes ingrédients, valeurs recalculées depuis la table quand l'aliment y est ; sinon aucune valeur nutritionnelle conservée.
  function recalcItem(x,opt={}){
    const g=typeof x.g==="number"?x.g:typeof x.grams==="number"?x.grams:0;
    const prefer=x.weight_state==="raw"||x.weight_state==="cooked"?x.weight_state:opt.prefer;
    const e=Number.isFinite(g)&&g>0&&g<=20000?find(x.name||x.food||"",{prefer}):null;
    if(!e||x.weight_state==="raw"&&e.state==="cooked"||x.weight_state==="cooked"&&e.state==="raw"){
      // Never trust a caller-supplied source flag or nutrition values for an unknown food.
      const {kcal,p,c,f,source,estimated,per100,...rest}=x;return {...rest,source:"missing"};
    }
    const out={...x,...compute(e,g),weight_state:e.state,source:"table",role:e.role};
    for(const k of ["estimated","per100","unit_g","unit_label","yield_factor","yield_source"])delete out[k];
    if(e.unit_g&&Math.abs(g/e.unit_g-Math.round(g/e.unit_g))<.15&&g>=e.unit_g*.85)out.unit_g=e.unit_g; // pièces entières (wrap, œuf) : jamais ajustées au gramme
    if(e.state!=="unspecified")out.name=e.name; // le nom de la fiche dit toujours « cru » ou « cuit »
    return out;
  }
  const total=items=>({kcal:Math.round(items.reduce((t,x)=>t+(+x.kcal||0),0)),p:r1(items.reduce((t,x)=>t+(+x.p||0),0)),c:r1(items.reduce((t,x)=>t+(+x.c||0),0)),f:r1(items.reduce((t,x)=>t+(+x.f||0),0))});
  // fit(items, target) → ajuste les grammages (féculent et protéine ensemble, puis le féculent seul, puis le reste) pour viser la cible ; pas de 5 g ; pièces entières gardées.
  // Renvoie {items, kcal, ok} ; ok = écart ≤ tol (5 % par défaut). Les bornes évitent une assiette absurde : au-delà, il faut redemander un menu.
  function fit(items,target,tol=.05){
    const out=items.map(x=>({...x})),sum=()=>out.reduce((t,x)=>t+x.kcal,0),within=()=>Math.abs(sum()-target)<=Math.max(10,target*tol);
    const scale=(x,g)=>{const k=g/x.g;x.kcal=Math.round(x.kcal*k);for(const m of ["p","c","f"])x[m]=r1(x[m]*k);x.g=g;x.qty=g+" g"};
    const step=(roles,lo,hi)=>{
      const pool=out.filter(x=>roles(x)&&x.g>0&&x.kcal>0&&!x.unit_g);if(!pool.length)return;
      const base=pool.reduce((t,x)=>t+x.kcal,0),want=base+(target-sum()),k=Math.min(hi,Math.max(lo,want/base));
      for(const x of pool){const g=Math.min(Math.floor(x.g0*1.8/5)*5,Math.max(5,Math.ceil(x.g0*.5/5)*5,Math.round(x.g*k/5)*5));if(g!==x.g)scale(x,g)}
      // dernier réglage fin sur l'ingrédient le plus calorique du groupe (pas de 5 g)
      const main=pool.sort((a,b)=>b.kcal-a.kcal)[0],per=main.kcal/main.g,d=Math.round((target-sum())/per/5)*5,g=main.g+d;
      if(d&&g>=5&&g>=main.g0*.5&&g<=main.g0*1.8)scale(main,g)};
    for(const x of out)x.g0=x.g;
    if(Math.abs(sum()-target)>Math.max(5,target*.015)){
      step(x=>x.role==="starch"||x.role==="protein",.6,1.6);
      if(!within())step(x=>x.role==="starch",.5,1.8);
      if(!within())step(x=>x.role!=="starch"&&x.role!=="protein",.5,1.6);
      if(!within())step(()=>true,.8,1.25)}
    for(const x of out)delete x.g0;
    return {items:out,kcal:Math.round(sum()),ok:within()};
  }
  const dec=(v,en)=>en?String(v):String(v).replace(".",",");
  // mealText(items, locale) → « Total : … » puis les hypothèses (estimé, portion standard, état de pesée) puis « Je l'enregistre ? »
  function mealText(items,locale="fr"){
    const en=locale==="en",t=total(items),out=[en?`Total: ${t.kcal} kcal · P ${t.p} g · C ${t.c} g · F ${t.f} g`:`Total : ${t.kcal} kcal · P ${dec(t.p)} g · G ${dec(t.c)} g · L ${dec(t.f)} g`];
    const est=items.filter(x=>x.estimated).map(x=>x.name),qty=items.filter(x=>x.assumed_qty).map(x=>`${x.name} (${dec(x.g,en)} g)`),st=items.filter(x=>x.assumed_state).map(x=>x.name);
    if(est.length)out.push((en?"Estimated: ":"Estimé : ")+est.join(", ")+".");
    if(qty.length)out.push((en?"Quantity not given, standard portion used: ":"Quantité non précisée, portion standard retenue : ")+qty.join(", ")+".");
    if(st.length)out.push((en?"Cooking state not given, counted as: ":"État de pesée non précisé, compté comme : ")+st.join(", ")+".");
    out.push(en?"Shall I save it?":"Je l'enregistre ?");return out.join("\n");
  }
  const strip=items=>items.map(({assumed_state,assumed_qty,role,...x})=>x);
  // Suggestions are names only: never substituted or counted without the person's choice.
  function missingProposal(names,locale="fr"){
    const en=locale==="en",list=[...new Set(names.map(String))];
    const choices=list.map(missing=>{let found=search(missing,3);if(!found.length){const terms=analyse(missing).tokens;const score=name=>{const words=new Set(analyse(name).tokens);return terms.filter(t=>words.has(t)).length};found=[...new Set(terms.flatMap(t=>search(t,catalogue.size)))].sort((a,b)=>score(b)-score(a)).slice(0,3)}return {missing,names:found}});
    const close=[...new Set(choices.flatMap(c=>c.names))].slice(0,3);
    return {reply:(en?"Not in the reference table: ":"Absent de la table de référence : ")+list.join(", ")+".\n"+(close.length?(en?"Nearby references (choose one): ":"Références proches (à choisir) : ")+close.join(" ; ")+".\n":"")+
      (en?'Open “Search for a food” to choose a nearby reference, or add this food with its verified values. No estimate has been made.':
      'Ouvre « Rechercher un aliment » pour choisir une référence proche, ou ajoute cet aliment avec ses valeurs vérifiées. Aucune estimation effectuée.'),actions:[],choices};
  }
  function setCatalogue(rows){catalogue=new Map(rows.map(([code,name,kcal,p,c,f])=>[catalogueKey(name),{name,kcal,p,c,f,state:analyse(name).state==="r"?"raw":analyse(name).state==="c"?"cooked":"unspecified",role:"other",unit_g:0,portion_g:100,spoon_g:0}]))}
  // Same normalization/filter/order as the food-search screen (no automatic substitution).
  function search(query,limit=6){const key=fold(query),terms=key.match(/[a-z0-9]+/g)||[];if(!terms.length)return [];
    return [...catalogue.values()].filter(f=>terms.every(t=>fold(f.name).includes(t))).sort((a,b)=>Number(fold(b.name).startsWith(key))-Number(fold(a.name).startsWith(key))||a.name.length-b.name.length).slice(0,limit).map(f=>f.name)}
  function referenceItems(items,opt={}){
    if(!Array.isArray(items)||!items.length)return null;
    const out=items.map(x=>x&&typeof x.name==="string"?recalcItem(x,opt):null);
    return out.every(x=>x&&x.source==="table")?strip(out):null;
  }
  // mealProposal("j'ai mangé 50 g de flocons d'avoine", {date, locale, prefer}) → {reply, actions:[log_meal]} quand TOUT est dans la table, sinon une demande d’ajout sans chiffres.
  function mealProposal(text,opt={}){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(opt.date||"")||String(text).length>600)return null;
    // un autre jour que la date donnée (« hier », « lundi »…) : au modèle de lire la date, jamais noté aujourd'hui par défaut
    if(/\b(hier|avant hier|yesterday|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|monday|tuesday|wednesday|thursday|friday|saturday|sunday|semaine derniere|last week)\b/.test(fold(text).replace(/['’`-]/g," ")))return null;
    if(/[?]|\b(est ce|trop de|is it|too much)\b/.test(fold(text).replace(/-/g," ")))return null;
    const r=parseFoodText(text,{prefer:opt.prefer||"cooked"});if(!r.statement)return null;
    if(r.unknown.length)return missingProposal(r.unknown.map(x=>x.name),opt.locale);
    if(!r.items.length)return null;
    const items=strip(r.items),name=items.map(x=>x.name).join(", ").slice(0,300);
    return {reply:mealText(r.items,opt.locale),actions:[{type:"log_meal",label:`${name} · ${total(items).kcal} kcal`.slice(0,120),payload:{date:opt.date,name,items}}]};
  }
  return {rows:ROWS,fold,analyse,find,compute,parseFoodText,recalcItem,total,fit,mealText,mealProposal,missingProposal,referenceItems,setCatalogue,search,strip};
}

const nutritionTable=createNutritionTable();

/* ---------- v47 : vues semaine / mois / année de la nutrition (#16) et copie d'un repas sur d'autres jours (#15) ---------- */
// mêmes grilles que l'agenda (monthGrid / yearGrid, mêmes classes .day, .ym)
let nuRange=null,nuRY=0,nuRM=0,nuRW="";
const dowHead=()=>[1,2,3,4,5,6,0].map(i=>`<span>${esc(String(DOWL[i]||"").slice(0,1).toUpperCase())}</span>`).join("");
// état d'un jour : dans l'objectif (90 à 105 %), en dessous, au-dessus ; rien si aucun repas
function nuDays(){const m={};for(const x of NU().log||[]){if(!x||!x.day)continue;m[x.day]=(m[x.day]||0)+(+x.kcal||0)}return m}
function nuSt(by,k){if(by[k]==null)return "";const t=dayTarget(k).kcal||1,r=by[k]/t;return r>1.05?"over":r>=.9?"ok":"under"}
function nuCalOpen(mode){const d=parse(nuDay);nuRange=mode;nuRY=d.getFullYear();nuRM=d.getMonth();nuRW=wKey(nuDay);renderNuCal()}
function renderNuCal(){const box=$("nuCal"),btn=$("nuDayBtn");if(!box)return;box.hidden=!nuRange;if(btn)btn.setAttribute("aria-expanded",String(!!nuRange));if(!nuRange)return;
  // v50 (ticket #3) : premier écran migré en TypeScript + React (app/src/NutritionCalendar.tsx, build site/react/islands.js) ;
  // même rendu, mêmes data-* (les clics restent gérés ici). Si le module n'est pas chargé, l'ancien rendu ci-dessous sert de secours.
  if(window.SCIslands&&window.SCIslands.nuCal&&!window.__noIslands){try{window.SCIslands.nuCal(box,{range:nuRange,year:nuRY,month:nuRM,weekStart:nuRW,today:iso(today()),selected:nuDay,byDay:nuDays(),target:k=>dayTarget(k).kcal||0,i18n:{L,MOL,MO,DOWL,lang:LANG}});return}catch(e){reportErr&&reportErr("island nuCal: "+(e&&e.message))}}
  const tIso=iso(today()),by=nuDays();let title="",body="",tot=0,nd=0,start="";
  const sum=()=>`<div class="small muted nu-cal-sum">${nd?`${nd} ${L(nd>1?"jours notés":"jour noté")} · ${L("moyenne")} ${fmtFull(r0(tot/nd))} kcal`:L("Aucun repas noté sur cette période.")}</div>`;
  const leg=`<div class="nu-leg small muted"><span><i class="nu-st ok"></i>${L("Dans l'objectif")}</span><span><i class="nu-st under"></i>${L("En dessous")}</span><span><i class="nu-st over"></i>${L("Au-dessus")}</span></div>`;
  if(nuRange==="week"){const m=parse(nuRW),e=new Date(m);e.setDate(e.getDate()+6);start=nuRW;
    title=`${m.getDate()} ${MO[m.getMonth()]} – ${e.getDate()} ${MO[e.getMonth()]} ${e.getFullYear()}`;
    let rows="";for(let i=0;i<7;i++){const d=new Date(m);d.setDate(d.getDate()+i);const k=iso(d),st=nuSt(by,k),tg=dayTarget(k).kcal||0,v=by[k];if(v!=null){tot+=v;nd++}
      rows+=`<button type="button" class="nwk-row ${k===nuDay?"on":""} ${st}" data-nuday="${k}" ${k>tIso?"disabled":""}><span class="nwk-d"><b>${esc(DOWL[d.getDay()])}</b><small>${d.getDate()} ${MO[d.getMonth()]}</small></span><span class="nwk-bar"><i style="width:${tg&&v?Math.min(100,v/tg*100):0}%"></i></span><span class="nwk-k">${v!=null?r0(v):"–"}${v!=null&&tg?`<small> / ${fmtFull(tg)}</small>`:""}</span></button>`}
    body=`<div class="nwk">${rows}</div>`+leg+sum()}
  else if(nuRange==="month"){title=`${MOL[nuRM]} ${nuRY}`;start=iso(new Date(nuRY,nuRM,1));
    const g=monthGrid(nuRY,nuRM,(k,d)=>{const st=nuSt(by,k);if(st){tot+=by[k];nd++}
      return `<button type="button" class="day ${k===tIso?"today":""} ${k===nuDay?"sel":""} ${k<tIso?"past":""}" data-nuday="${k}" ${k>tIso?"disabled":""} aria-label="${d} ${MOL[nuRM]}${st?" · "+r0(by[k])+" kcal":""}"><span class="num">${d}</span><span class="marks">${st?`<span class="dots"><i class="nu-st ${st}"></i></span>`:""}</span></button>`});
    body=`<div class="cal-grid cal-dow">${dowHead()}</div><div class="cal-grid nu-mgrid">${g}</div>`+leg+sum()}
  else{title=String(nuRY);start=iso(new Date(nuRY,0,1));
    for(const k in by)if(k.startsWith(nuRY+"-")){tot+=by[k];nd++}
    body=`<div class="yr-grid nu-ygrid">${yearGrid(nuRY,k=>{const st=nuSt(by,k);return `${k===tIso?"td":st?"ev nu-"+st:""} ${k<tIso?"past":""}`})}</div><p class="small muted" style="text-align:center;margin:8px 0 0">${L("Touche un mois pour l'ouvrir.")}</p>`+sum()}
  // période suivante seulement si elle a déjà commencé
  const nx=nuRange==="week"?(()=>{const d=parse(nuRW);d.setDate(d.getDate()+7);return iso(d)})():nuRange==="month"?iso(new Date(nuRY,nuRM+1,1)):iso(new Date(nuRY+1,0,1));
  box.innerHTML=`<div class="seg nu-cal-seg" role="group" aria-label="${L("Vue")}">${["week","month","year"].map(m=>`<button type="button" data-nurange="${m}" aria-pressed="${m===nuRange}">${L({week:"Semaine",month:"Mois",year:"Année"}[m])}</button>`).join("")}</div>
    <div class="cal-head"><button type="button" class="cal-nav" data-nurn="-1" aria-label="${L("Période précédente")}">${IC("chev")}</button><b class="nu-cal-t">${esc(title)}</b><button type="button" class="cal-nav" data-nurn="1" aria-label="${L("Période suivante")}" ${nx>tIso?"disabled":""}>${IC("chev")}</button></div>
    ${body}<button type="button" class="linkbtn nu-cal-x" data-nurange="">${L("Fermer le calendrier")}</button>`}
$("nuDayBtn").addEventListener("click",()=>{if(nuRange){nuRange=null;renderNuCal()}else nuCalOpen("month")});
window.addEventListener("sc-islands",()=>{if(nuRange)renderNuCal();if(data&&data.ui&&data.ui.view==="graph")renderGraph();if(data&&data.ui&&data.ui.view==="pomo")renderPomo();if(data&&data.ui&&data.ui.view==="muscu")renderMuscu();if(session&&data&&data.tasks){renderPlan();renderTodos();renderHome();try{setSync();renderCals()}catch(e){}}if(session&&data&&data.ui){const v=data.ui.view||"home";renderNav(v);renderVhead(v);renderSide(v)}
  // v63 : claviers de code dessinés au démarrage par l'ancien code (avant le module) : React les reprend (touches gérées par padTap sur le conteneur)
  if(!session&&$("authFeats")&&$("authFeats").children.length)renderAuthFeats();
  for(const [id,attr] of [["pinPad","pin"],["psPad","ps"]]){const el=$(id);if(el&&el.children.length&&!Object.keys(el).some(k=>k.startsWith("__reactContainer"))){const old=el.innerHTML;try{el.innerHTML="";window.SCIslands.keypad(el,{attr,del:attr==="ps"?agI18n().tr(L("Effacer")):agI18n().tr("Effacer")})}catch(e){el.innerHTML=old;reportErr("island keypad: "+(e&&e.message))}}}}); // en cas d'erreur, l'ancien clavier revient // module React chargé après coup : on redessine avec lui
$("nuCal").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled)return;
  if(b.dataset.nurange!==undefined){if(b.dataset.nurange)nuCalOpen(b.dataset.nurange);else{nuRange=null;renderNuCal()}return}
  if(b.dataset.nurn){const s=+b.dataset.nurn;if(nuRange==="week"){const d=parse(nuRW);d.setDate(d.getDate()+7*s);nuRW=iso(d)}
    else if(nuRange==="month"){nuRM+=s;if(nuRM<0){nuRM=11;nuRY--}if(nuRM>11){nuRM=0;nuRY++}}else nuRY+=s;renderNuCal();return}
  if(b.dataset.ym){nuRM=+b.dataset.ym;nuRange="month";renderNuCal();return}
  if(b.dataset.nuday){const w=nuRange==="week";if(!w)nuRange=null;nuSetDay(b.dataset.nuday);if(!w)$("nuDayBtn").scrollIntoView({block:"nearest"})}});
// copier un repas (tout le plat) sur un ou plusieurs autres jours ; annulable
let nuCp=null;
function nuCopyOpen(g){const items=NU().log.filter(x=>(x.grp||x.id)===g);if(!items.length)return;const d=parse(items[0].day||nuDay);
  nuCp={g,y:d.getFullYear(),m:d.getMonth(),sel:new Set(),src:items[0].day};$("nuCopyTitle").textContent=`${L("Copier")} « ${items[0].gname||items[0].name} »`;renderNuCopy();$("nuCopySheet").hidden=false}
function renderNuCopy(){if(!nuCp)return;const tIso=iso(today()),mx=(()=>{const d=today();d.setDate(d.getDate()+14);return iso(d)})(),n=nuCp.sel.size;
  // v59 (#3) : fenêtre dessinée par React (app/src/NuExtra.tsx)
  if(nuIsl("nuCopy")){try{window.SCIslands.nuCopy($("nuCopyBody"),{MOL,i18n:agI18n(),c:{y:nuCp.y,m:nuCp.m,sel:[...nuCp.sel],src:nuCp.src,today:tIso,max:mx,nextOff:iso(new Date(nuCp.y,nuCp.m+1,1))>mx,
    dow:[1,2,3,4,5,6,0].map(i=>String(DOWL[i]||"").slice(0,1).toUpperCase())}});return}catch(e){reportErr("island nuCopy: "+(e&&e.message))}}
  $("nuCopyBody").innerHTML=`<p class="small muted" style="margin:0 0 8px">${L("Touche les jours où tu as mangé (ou mangeras) la même chose.")}</p>
    <div class="cal-head"><button type="button" class="cal-nav" data-nucpn="-1" aria-label="${L("Mois précédent")}">${IC("chev")}</button><b>${MOL[nuCp.m]} ${nuCp.y}</b><button type="button" class="cal-nav" data-nucpn="1" aria-label="${L("Mois suivant")}" ${iso(new Date(nuCp.y,nuCp.m+1,1))>mx?"disabled":""}>${IC("chev")}</button></div>
    <div class="cal-grid cal-dow">${dowHead()}</div>
    <div class="cal-grid nu-cpgrid">${monthGrid(nuCp.y,nuCp.m,(k,d)=>`<button type="button" class="day ${k===tIso?"today":""} ${nuCp.sel.has(k)?"sel":""} ${k===nuCp.src?"nu-cp-src":""}" data-nucpd="${k}" aria-pressed="${nuCp.sel.has(k)}" ${k>mx||k===nuCp.src?"disabled":""} aria-label="${d} ${MOL[nuCp.m]}"><span class="num">${d}</span></button>`)}</div>
    <button type="button" class="btn" id="nuCopyGo" ${n?"":"disabled"} style="width:100%;margin-top:12px">${n?`${L("Copier sur")} ${n} ${L(n>1?"jours":"jour")}`:L("Choisis au moins un jour")}</button>`}
function nuCopyDo(){const src=NU().log.filter(x=>(x.grp||x.id)===nuCp.g);if(!src.length||!nuCp.sel.size)return;const ids=[],now=Date.now(),days=[...nuCp.sel].sort();
  for(const k of days){const grp=src.length>1||src[0].grp?uid():null;
    for(const x of src){const at=parse(k),t=new Date(x.at||Date.now());at.setHours(t.getHours(),t.getMinutes());const id=uid();ids.push(id);
      const y={...x,id,day:k,at:at.toISOString(),upd:now};if(grp)y.grp=grp;else delete y.grp;NU().log.push(y)}}
  NU().upd=now;save();$("nuCopySheet").hidden=true;nuCp=null;renderNutri();
  toastAct(`${L("Repas copié sur")} ${days.length} ${L(days.length>1?"jours":"jour")}`,"Annuler",()=>{ids.forEach(tomb);NU().log=NU().log.filter(x=>!ids.includes(x.id));save();renderNutri();toast("Annulé")})}
$("nuCopyBody").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.disabled||!nuCp)return;
  if(b.dataset.nucpn){nuCp.m+= +b.dataset.nucpn;if(nuCp.m<0){nuCp.m=11;nuCp.y--}if(nuCp.m>11){nuCp.m=0;nuCp.y++}renderNuCopy();return}
  if(b.dataset.nucpd){const k=b.dataset.nucpd;nuCp.sel.has(k)?nuCp.sel.delete(k):nuCp.sel.add(k);renderNuCopy();return}
  if(b.id==="nuCopyGo")nuCopyDo()});
$("nuCopyClose").addEventListener("click",()=>{$("nuCopySheet").hidden=true;nuCp=null});
$("nuCopySheet").addEventListener("click",e=>{if(e.target.id==="nuCopySheet"){$("nuCopySheet").hidden=true;nuCp=null}});
// saisie ou correction à la main
function nuOpenSheet(id){
  const x=id?NU().log.find(e=>e.id===id):null;nuEditId=x?x.id:null;
  $("nuSheetTitle").textContent=L(x?"Modifier":"Ajouter à la main");$("nuEDel").hidden=!x;$("nuEDel").classList.remove("armed");$("nuEDel").textContent=L("Supprimer");
  const d=x?new Date(x.at):null;
  $("nuEName").value=x?x.name:($("nuAsk").value.trim());$("nuEQty").value=x?nuQtyEditValue(x):"";$("nuETime").value=d?`${two(d.getHours())}:${two(d.getMinutes())}`:"";
  $("nuEKcal").value=x?x.kcal:"";$("nuEP").value=x?x.p:"";$("nuEC").value=x?x.c:"";$("nuEF").value=x?x.f:"";
  nuEBase=x?{...x}:null;$("nuEHint").hidden=true;
  nuEHelp();$("nuSheet").hidden=false;
}
$("nuManual").addEventListener("click",()=>nuOpenSheet(null));
// quantité lue dans un texte : « 1/3 de baguette » → 0,333 ; « 150 g » → 150 ; « ½ » → 0,5 ; « 2 oeufs » → 2
function qtyNum(t){t=String(t||"").replace(/½/g,"1/2").replace(/¼/g,"1/4").replace(/¾/g,"3/4").replace(",",".");
  let m=t.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);if(m&&+m[2])return +m[1]/+m[2];m=t.match(/\d+(?:\.\d+)?/);return m?+m[0]:0}
let nuEBase=null;
function nuEHelp(){let h=$("nuEUnitHelp");if(!h){h=document.createElement("small");h.id="nuEUnitHelp";h.className="muted";$("nuEQty").parentElement.after(h)}
  const x={...(nuEBase||{}),name:$("nuEName").value};h.textContent=nuQtyHelp(x);h.hidden=!h.textContent;
  if(!nuEditId&&!$("nuEQty").value&&nuUnitRef(x))$("nuEQty").value=T3("1 pièce","1 piece")
}
$("nuEName").addEventListener("input",nuEHelp);
$("nuEQty").addEventListener("input",()=>{if(!nuEBase)return;const k=nuQtyRatio(nuEBase,$("nuEQty").value),h=$("nuEHint");
  if(k>0){$("nuEKcal").value=r0(nuEBase.kcal*k);$("nuEP").value=r1(nuEBase.p*k);$("nuEC").value=r1(nuEBase.c*k);$("nuEF").value=r1(nuEBase.f*k);
    h.hidden=k===1;nuEHintSet("ok")}
  else{h.hidden=false;nuEHintSet("none")}});
// v69 (#3) : aide du recalcul (React, ancien rendu en secours)
function nuEHintSet(st){const h=$("nuEHint");if(shIsl("nuEHint")){try{window.SCIslands.nuEHint(h,{st,i18n:agI18n()});return}catch(e){reportErr("island nuEHint: "+(e&&e.message));try{window.SCIslands.unmount(h)}catch(_){}}}
  h.innerHTML=st==="ok"?`${GI("tick")} ${L("Calories recalculées selon la quantité")}`:`${L("Quantité sans chiffre : je ne peux pas recalculer seul.")}<button type="button" class="mini" id="nuERecalc">${st==="busy"?`<span class="spin"></span>`:`${GI("refresh")} ${L("Recalculer")}`}</button>`}
$("nuEHint").addEventListener("click",async e=>{if(!e.target.closest("#nuERecalc")||nuBusy)return;const q=`${$("nuEQty").value.trim()} ${$("nuEName").value.trim()}`.trim();if(!q)return;
  nuBusy="recalc";nuEHintSet("busy");
  try{const r=await nuCall("aliment",{text:q}),t=(r.items||[]).reduce((s,x)=>({k:s.k+(+x.kcal||0),p:s.p+(+x.protein_g||0),c:s.c+(+x.carbs_g||0),f:s.f+(+x.fat_g||0)}),{k:0,p:0,c:0,f:0});
    $("nuEKcal").value=r0(t.k);$("nuEP").value=r1(t.p);$("nuEC").value=r1(t.c);$("nuEF").value=r1(t.f);nuEHintSet("ok")}
  catch(ex){toast(nuErrMsg(ex));nuEHintSet("none")}nuBusy=""});
$("nuSheetClose").addEventListener("click",()=>{$("nuSheet").hidden=true});
$("nuSheet").addEventListener("click",e=>{if(e.target.id==="nuSheet")$("nuSheet").hidden=true});
$("nuEntryForm").addEventListener("submit",e=>{
  e.preventDefault();const name=$("nuEName").value.trim(),num=id=>Math.max(0,numIn($(id).value));
  if(!name){toast("Indique l'aliment");return}
  const v={name,qty:$("nuEQty").value.trim(),kcal:num("nuEKcal"),p:num("nuEP"),c:num("nuEC"),f:num("nuEF")};
  if(nuEBase&&v.name===nuEBase.name&&v.qty!==nuEBase.qty&&!nuQtyRatio(nuEBase,v.qty)&&["kcal","p","c","f"].every(k=>v[k]===nuEBase[k])){toast(T3("Unité inconnue : garde la même unité ou corrige aussi les nutriments.","Unknown unit: keep the same unit or update the nutrients too."));return}
  Object.assign(v,nuQtyMeta({...nuEBase,...v}));
  if(nuEditId){const x=NU().log.find(e=>e.id===nuEditId);if(x){
      if(x.source&&["name","qty","kcal","p","c","f"].some(k=>x[k]!==v[k])){
        delete x.source;delete x.basis;delete x.per100;
      }
      Object.assign(x,{...v,kcal:r0(v.kcal),p:r1(v.p),c:r1(v.c),f:r1(v.f),upd:Date.now()});
      if($("nuETime").value){const d=parse(x.day),[h,m]=$("nuETime").value.split(":").map(Number);d.setHours(h,m);NU().log.filter(y=>(y.grp||y.id)===(x.grp||x.id)).forEach(y=>y.at=d.toISOString())}save()}}
  else nuAddItems([v],$("nuETime").value,{name:v.name,em:"✍️"});
  $("nuSheet").hidden=true;renderNutri();toast("Enregistré");
});
$("nuEDel").addEventListener("click",e=>{const b=e.currentTarget;if(!nuEditId)return;
  if(!b.classList.contains("armed")){b.classList.add("armed");b.textContent=L("Confirmer la suppression");return}
  tomb(nuEditId);NU().log=NU().log.filter(x=>x.id!==nuEditId);save();$("nuSheet").hidden=true;renderNutri();toast("Supprimé")});
// --- menus sur mesure : journée complète ou un seul repas, calories précises par repas, menu modifiable ---
// « meal » = repas unique de la journée (OMAD)
const SLOT={breakfast:["Petit-déjeuner","sunrise",25],lunch:["Déjeuner","sun",35],snack:["Collation","apple",10],dinner:["Dîner","moon",30],meal:["Repas unique (OMAD)","utensils",100]};
const MAINS=["breakfast","lunch","dinner"];
// repas choisis : petit-déj / déjeuner / dîner (oui ou non) + nombre de collations, placées entre les repas
function mpSlots(){const mp=nuMP(),on=MAINS.filter(s=>mp.pick[s]),sn=mp.snacks||0;
  if(on.length===1&&!sn)return["meal"];
  if(!on.length)return Array(Math.max(1,sn)).fill("snack");
  const out=[];let left=sn;on.forEach((s,i)=>{out.push(s);if(left&&i<on.length-1){out.push("snack");left--}});while(left-->0)out.push("snack");return out}
const slotsFor=n=>({1:["meal"],2:["lunch","dinner"],3:["breakfast","lunch","dinner"],4:["breakfast","lunch","snack","dinner"],5:["breakfast","snack","lunch","snack","dinner"]})[n]||["breakfast","snack","lunch","snack","dinner",...Array(n-5).fill("snack")];
const slotName=s=>SLOT[s]?SLOT[s][0]:"Repas";
const splitKcal=(total,slots)=>{const w=slots.map(s=>SLOT[s][2]),t=w.reduce((a,b)=>a+b,0);return w.map(x=>Math.round(total*x/t/10)*10)};
// v31 : « à inclure » et « à éviter » sont propres à chaque type de repas (journée, petit-déj, déjeuner…) : rien n'est recopié d'un repas à l'autre
const mpPref=(mp,type,k)=>{const p=mp.pp&&mp.pp[type];if(p&&p[k]!=null)return p[k];return type==="day"&&["include","exclude"].includes(k)?(k==="include"?mp.include:mp.exclude)||"":""};
const mpSet=(mp,type,k,v)=>{mp.pp=mp.pp||{};mp.pp[type]={...(mp.pp[type]||{}),[k]:v}};
// v74.5 (demande de Sid) : une fois le menu généré, « à inclure » et « à éviter » sont vidés pour TOUS les types de menu
// (journée, petit-déjeuner, déjeuner…) et l'ancien format ; avant, seul le type affiché l'était et l'ancien texte revenait ailleurs
// v85 : réglages durables des menus (jamais vidés après une demande) : menuPrefs.always = {avoid:[…], include:[…]}
// Chaque entrée est {id, t} : la fusion à 3 voies réunit les ajouts faits sur deux appareils et propage les retraits.
const mpAlwaysRaw=k=>{const mp=nuMP(),a=mp.always&&typeof mp.always==="object"?mp.always:{};return (Array.isArray(a[k])?a[k]:[]).map(x=>typeof x==="string"?{id:uid(),t:x}:x).filter(x=>x&&typeof x.t==="string"&&x.t.trim()&&x.id).slice(0,40)};
const mpAlways=()=>({avoid:mpAlwaysRaw("avoid").map(x=>x.t),include:mpAlwaysRaw("include").map(x=>x.t)});
const mpJoin=(text,list)=>[String(text||"").trim(),...list].filter(Boolean).join(", ").slice(0,2000);
function mpAlwaysSet(kind,list){const mp=nuMP(),old=mpAlwaysRaw(kind),seen=new Set(),out=[];
  for(const v of list){const t=String(v).trim().slice(0,60),k=t.toLowerCase();if(!t||seen.has(k))continue;seen.add(k);out.push(old.find(x=>x.t.toLowerCase()===k)||{id:uid(),t})}
  for(const x of old)if(!out.includes(x))tomb(x.id);
  mp.always={avoid:mpAlwaysRaw("avoid"),include:mpAlwaysRaw("include"),[kind]:out.slice(0,40)};NU().upd=Date.now();save()}
function renderMenuAlways(){
  let box=$("nuAlways");if(!box){box=document.createElement("div");box.id="nuAlways";box.className="nu-always";$("nuExclude").parentElement.after(box);
    box.addEventListener("click",e=>{const b=e.target.closest("[data-nual]");if(!b)return;const [k,i]=b.dataset.nual.split(":");mpAlwaysSet(k,mpAlways()[k].filter((_,j)=>j!==+i));renderMenuAlways()});
    box.addEventListener("submit",e=>{e.preventDefault();const f=e.target,k=f.dataset.nualf,inp=f.querySelector("input"),v=inp.value.split(/[,;]/).map(x=>x.trim()).filter(Boolean);if(!v.length)return;
      mpAlwaysSet(k,[...mpAlways()[k],...v]);inp.value="";renderMenuAlways();const again=$("nuAlways").querySelector(`[data-nualf="${k}"] input`);if(again)again.focus({preventScroll:true})})}
  if(box.contains(document.activeElement)&&document.activeElement.tagName==="INPUT"&&document.activeElement.value)return;
  const a=mpAlways(),part=(k,title,ph)=>`<div class="nu-al"><span class="nu-al-t">${L(title)}</span><div class="nu-al-chips">${a[k].map((x,i)=>`<span class="pill nu-al-chip"><span class="notr">${esc(x)}</span><button type="button" data-nual="${k}:${i}" aria-label="${L("Retirer")} ${esc(x)}">${IC("close")||"×"}</button></span>`).join("")}</div>
    <form class="addbar nu-al-form" data-nualf="${k}"><input placeholder="${L(ph)}" aria-label="${L(title)}" autocomplete="off" maxlength="60" enterkeyhint="done"><button class="btn ghost" type="submit">${L("Ajouter")}</button></form></div>`;
  box.innerHTML=part("avoid","Je n'aime pas (jamais dans mes menus)","Ex. champignons")+part("include","À inclure souvent","Ex. riz, poulet")}
// v85 : demande de menu écrite à Sid'Bot (« que manger ce soir », « dîner 983 kcal avec… ») → repas et kcal lus dans la journée et les réglages
function nuMenuRequestFromText(text){
  const s=nutritionTable.fold(text).replace(/['’`-]/g," "),day=iso(today()),mp=nuMP(),target=Math.round(dayTarget(day).kcal||0);
  const eaten=NU().log.filter(x=>x.day===day).reduce((t,x)=>t+(+x.kcal||0),0),left=Math.round(target-eaten),num=s.match(/(\d{3,4})\s*k?cal/),asked=num?+num[1]:0;
  if(!target&&!asked)return {error:L("Calcule d'abord ton objectif dans Nutrition : je pourrai alors viser exactement tes calories.")};
  const named=/\b(petit dej|petit dejeuner|breakfast)\b/.test(s)?"breakfast":/\b(dejeuner|midi|lunch)\b/.test(s)?"lunch":/\b(collation|gouter|snack)\b/.test(s)?"snack":/\b(diner|ce soir|souper|dinner|tonight)\b/.test(s)?"dinner":null;
  const conf=mpSlots().map(x=>x==="meal"?"lunch":x),hour=new Date().getHours(),after={breakfast:10,lunch:15,snack:18,dinner:24};
  let slots,kcals,kind;
  if(named||asked){const slot=named||"meal";slots=[slot];kind="meal";
    const rest=conf.filter(x=>hour<after[x]),share=rest.includes(slot)&&rest.length>1?fitKcals(rest.map(x=>SLOT[x][2]*left/rest.reduce((t,y)=>t+SLOT[y][2],0)),left)[rest.indexOf(slot)]:left;
    kcals=[asked||share]}
  else if(eaten>0){slots=conf.filter(x=>hour<after[x]);if(!slots.length)slots=[conf[conf.length-1]||"dinner"];kind="remaining";kcals=fitKcals(slots.map(x=>SLOT[x][2]*left/slots.reduce((t,y)=>t+SLOT[y][2],0)),left)}
  else{slots=mpSlots();kind="day";kcals=fitKcals(slots.map(x=>SLOT[x][2]*target/slots.reduce((t,y)=>t+SLOT[y][2],0)),target)}
  if(kcals.some(k=>!(k>=100)))return {error:`${L("Il te reste")} ${Math.max(0,left)} kcal ${L("aujourd'hui : pas assez pour composer un repas.")}`};
  const ty=named||"day",a=mpAlways();
  try{const request=nutritionMenu.request({id:uid(),date:day,weighing_mode:/\b(cru|crus|avant cuisson|raw)\b/.test(s)?"raw":mpPref(mp,ty,"weighing_mode")==="cooked"||/\b(cuit|cuits|apres cuisson|cooked)\b/.test(s)?"cooked":"raw",budget_kind:kind,
      meals:slots.map((slot,i)=>({slot,name:L(slotName(slot)),kcal:kcals[i]})),must_include:a.include.join(", "),avoid:a.avoid.join(", "),
      notes:(String(NU().profile?.notes||"")+" "+L("Demande")+" : "+String(text)).trim().slice(0,2000)});
    NU().menuRequest=request;NU().upd=Date.now();save();return request}catch{return null}}
const mpWipe=mp=>{for(const t of Object.keys(mp.pp||{}))mp.pp[t]={...mp.pp[t],include:"",exclude:""};delete mp.include;delete mp.exclude};
const nuMP=()=>{const n=NU();n.menuPrefs=n.menuPrefs||{};const m=n.menuPrefs;m.type=m.type||"day";m.one=m.one||{};
  // ancien réglage « repas par jour » → choix des repas
  if(!m.pick){const sl=slotsFor(m.meals||3);m.pick={breakfast:sl.includes("breakfast"),lunch:sl.includes("lunch")||sl.includes("meal"),dinner:sl.includes("dinner")};m.snacks=sl.filter(s=>s==="snack").length}
  return m};
function mpBudget(){const tg=dayTarget(iso(today())).kcal;return nuMP().budget_kind==="remaining"?Math.max(0,tg-NU().log.filter(x=>x.day===iso(today())).reduce((t,x)=>t+(+x.kcal||0),0)):tg}
// calories par repas : toujours ramenées à l'objectif du jour, en gardant la répartition choisie
const mpKcals=()=>{const mp=nuMP(),sl=mpSlots(),tg=mpBudget();
  if(!(mp.kcals&&mp.kcals.length===sl.length&&mp.kcalsFor===sl.join()))return splitKcal(tg,sl);
  const tot=mp.kcals.reduce((a,b)=>a+b,0);if(!tot||Math.abs(tot-tg)<=20)return mp.kcals;
  return fitKcals(mp.kcals.map(x=>x*tg/tot),tg)};
// arrondit à 10 kcal et corrige le dernier repas pour que le total tombe juste
function fitKcals(arr,tg){const out=arr.map(x=>Math.max(0,Math.round(x/10)*10));const d=tg-out.reduce((a,b)=>a+b,0);
  for(let i=out.length-1;i>=0&&d;i--){if(out[i]+d>=0){out[i]+=d;break}}return out}
// un repas change : les autres s'adaptent, proportionnellement à leur part actuelle
function rebalance(k,i,v,tg){v=Math.max(0,Math.min(tg,v));const rest=tg-v,others=k.reduce((a,x,j)=>j===i?a:a+x,0),n=k.length-1;
  const out=k.map((x,j)=>j===i?v:Math.round((others>0?x*rest/others:rest/n)/10)*10);
  let big=-1;out.forEach((x,j)=>{if(j!==i&&(big<0||x>out[big]))big=j});
  if(big>=0)out[big]=Math.max(0,out[big]+tg-out.reduce((a,b)=>a+b,0));return out}
const oneKcal=slot=>{const mp=nuMP();return mp.one[slot]||splitKcal(dayTarget(iso(today())).kcal,slotsFor(4))[["breakfast","lunch","snack","dinner"].indexOf(slot)]};
let nuMkForce=false; // v64 : redessiner les calories par repas même pendant la saisie (après un changement de répartition)
const nuMkClear=()=>{if(Object.keys($("nuMealKcal")).some(k=>k.startsWith("__reactContainer")))nuMkForce=true;else $("nuMealKcal").innerHTML=""};
function renderMenuForm(){
  const mp=nuMP(),day=mp.type==="day";
  let wm=$("nuWeighingMode");if(!wm){const label=document.createElement("label");label.innerHTML=`${L("Pesée des ingrédients")}<select id="nuWeighingMode"><option value="raw">${L("Avant cuisson (cru)")}</option><option value="cooked">${L("Après cuisson (cuit)")}</option></select>`;$("nuInclude").parentElement.before(label);wm=$("nuWeighingMode");wm.addEventListener("change",()=>{mpSet(nuMP(),nuMP().type,"weighing_mode",wm.value);NU().upd=Date.now();save()})}
  let bk=$("nuMenuBudget");if(!bk){const label=document.createElement("label");label.innerHTML=`${L("Budget du menu")}<select id="nuMenuBudget"><option value="day">${L("Objectif de la journée")}</option><option value="remaining">${L("Reste de la journée")}</option></select>`;$("nuMDay").prepend(label);bk=$("nuMenuBudget");bk.addEventListener("change",()=>{nuMP().budget_kind=bk.value;nuMP().kcals=null;NU().upd=Date.now();save();renderMenuForm()})}
  bk.value=mp.budget_kind||"day";
  let resume=$("nuResumeMenu");if(!resume){resume=document.createElement("button");resume.id="nuResumeMenu";resume.type="button";resume.className="btn ghost";resume.textContent=L("Reprendre le menu à confirmer");$("nuMenuBtn").after(resume);resume.addEventListener("click",()=>{const r=NU().menuRequest;if(r)aiHandoff(nutritionMenu.prompt(r,LANG==="en"),"nutri",{menuRequest:r})})}resume.hidden=!NU().menuRequest;
  wm.value=mpPref(mp,mp.type,"weighing_mode")==="cooked"?"cooked":"raw";
  document.querySelectorAll("#nuMType button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.mtype===mp.type));
  $("nuMDay").hidden=!day;$("nuMOne").hidden=day;$("nuSnacks").textContent=mp.snacks||0;
  if(shIsl("nuSlots")){try{window.SCIslands.nuSlots($("nuSlots"),{i18n:agI18n(),slots:MAINS.map(s=>({k:s,on:!!mp.pick[s],icon:IC(SLOT[s][1]),name:SLOT[s][0]}))})}catch(e){reportErr("island nuSlots: "+(e&&e.message))}}
  else $("nuSlots").innerHTML=MAINS.map(s=>`<button type="button" class="pill meal-tg" data-pick="${s}" aria-pressed="${!!mp.pick[s]}"><span class="tg-box" aria-hidden="true">${mp.pick[s]?IC("tick"):""}</span>${IC(SLOT[s][1])} ${L(SLOT[s][0])}</button>`).join("");
  const sl=mpSlots();
  $("nuMenuBtn").textContent=L(day?(sl.length===1&&sl[0]==="meal"?"Générer mon repas unique":"Générer ma journée"):{breakfast:"Générer un petit-déjeuner",lunch:"Générer un déjeuner",snack:"Générer une collation",dinner:"Générer un dîner"}[mp.type]);
  if(day){const k=mpKcals(),tot=k.reduce((a,b)=>a+b,0),tg=mpBudget();
    const mkIsl=shIsl("nuMealKcal");
    if(mkIsl&&(nuMkForce||!$("nuMealKcal").contains(document.activeElement))){nuMkForce=false;try{window.SCIslands.nuMealKcal($("nuMealKcal"),{i18n:agI18n(),rows:sl.map((s,i)=>({icon:IC(SLOT[s][1]),name:slotName(s),kcal:k[i]}))});
      $("nuMealKcal").querySelectorAll("input").forEach(i=>{if(i!==document.activeElement&&i.value!==i.defaultValue)i.value=i.defaultValue})}catch(e){reportErr("island nuMealKcal: "+(e&&e.message))}}
    else if(!mkIsl&&!$("nuMealKcal").contains(document.activeElement))$("nuMealKcal").innerHTML=sl.map((s,i)=>`<div class="row"><span class="em">${IC(SLOT[s][1])}</span><span class="grow">${L(slotName(s))}</span><span class="nu-in"><input data-mk="${i}" type="text" inputmode="numeric" maxlength="4" value="${k[i]}" aria-label="${L("Calories")} ${L(slotName(s))}"><i>kcal</i></span></div>`).join("");
    if(shIsl("nuMkTot")){try{window.SCIslands.nuMkTot($("nuMkTot"),{tot:fmtFull(tot),tg:fmtFull(tg),reset:!!mp.kcals,i18n:agI18n()})}catch(e){reportErr("island nuMkTot: "+(e&&e.message))}}
    else $("nuMkTot").innerHTML=`${L("Total")} <b>${fmtFull(tot)}</b> / ${fmtFull(tg)} kcal ${GI("tick")}${mp.kcals?` <button type="button" class="mini" data-mkreset="1">${L("Répartition conseillée")}</button>`:""}`;
    document.querySelector(".nu-mk-note").hidden=sl.length<2}
  else if(document.activeElement!==$("nuOneKcal"))$("nuOneKcal").value=oneKcal(mp.type);
  // v74.5 (relu par Codex) : un NOUVEAU menu (menu.at a changé, par exemple enregistré par Claude puis reçu par la synchro) remet les deux
  // champs à jour même s'ils ont le focus ; sinon un champ focalisé garde sa saisie en cours
  const mAt=String((NU().menu&&NU().menu.at)||""),fresh=nuMenuSeen!==null&&mAt!==nuMenuSeen;nuMenuSeen=mAt;
  renderMenuAlways();
  if(fresh||document.activeElement!==$("nuInclude"))$("nuInclude").value=mpPref(mp,mp.type,"include");if(fresh||document.activeElement!==$("nuExclude"))$("nuExclude").value=mpPref(mp,mp.type,"exclude");autoGrow($("nuInclude"));autoGrow($("nuExclude"));
}
/** @type {string|null} */ var nuMenuSeen=null; // var : lisible même si renderMenuForm est appelé avant cette ligne
$("nuMType").addEventListener("click",e=>{const b=e.target.closest("[data-mtype]");if(!b)return;nuMP().type=b.dataset.mtype;NU().upd=Date.now();save();renderMenuForm()});
$("nuMenuSec").addEventListener("click",e=>{const b=e.target.closest("[data-pick],[data-snacks],[data-mkreset]");if(!b)return;const mp=nuMP();
  if(b.dataset.mkreset)mp.kcals=null;
  else if(b.dataset.pick){const s=b.dataset.pick;mp.pick[s]=!mp.pick[s];if(!MAINS.some(x=>mp.pick[x])&&!mp.snacks){mp.pick[s]=true;toast("Garde au moins un repas");return}mp.kcals=null}
  else{mp.snacks=Math.min(4,Math.max(0,(mp.snacks||0)+ +b.dataset.snacks));if(!MAINS.some(x=>mp.pick[x])&&!mp.snacks)mp.snacks=1;mp.kcals=null}
  NU().upd=Date.now();save();nuMkClear();renderMenuForm()});
$("nuMealKcal").addEventListener("change",e=>{const i=e.target.dataset.mk;if(i===undefined)return;const mp=nuMP(),tg=mpBudget(),k=mpKcals().slice();
  const v=Math.round(numIn(e.target.value)/10)*10;if(v>tg)toast(`${L("Maximum")} ${fmtFull(tg)} kcal`);
  mp.kcals=k.length>1?rebalance(k,+i,v,tg):[tg];mp.kcalsFor=mpSlots().join();NU().upd=Date.now();save();nuMkClear();renderMenuForm()});
$("nuOneKcal").addEventListener("change",e=>{const mp=nuMP();mp.one[mp.type]=Math.max(0,Math.round(numIn(e.target.value)));NU().upd=Date.now();save()});
["nuInclude","nuExclude"].forEach(id=>$(id).addEventListener("change",e=>{const mp=nuMP();mpSet(mp,mp.type,id==="nuInclude"?"include":"exclude",e.target.value.trim());NU().upd=Date.now();save()}));
// champs qui grandissent avec le texte
function autoGrow(t){if(!t||t.tagName!=="TEXTAREA")return;t.style.height="auto";t.style.height=Math.min(t.scrollHeight+2,220)+"px"}
document.addEventListener("input",e=>{if(e.target.classList&&e.target.classList.contains("autogrow"))autoGrow(e.target)});
// huiles, beurre, miel, sauces… : exprimés en cuillères plutôt qu'en grammes
const SPOONS=/** @type {[RegExp,number,number][]} */([[/huile|oil/i,13.5,4.5],[/beurre de cacahu|peanut butter|pur[ée]e d'amande|tahin|tahini/i,16,5],[/beurre|butter|margarine|ghee/i,14,5],
  [/miel|honey|sirop|syrup|confiture|jam/i,21,7],[/vinaigre|vinegar|sauce soja|soy sauce|moutarde|mustard|ketchup|mayonnaise|mayo|pesto|cr[eè]me fra[iî]che/i,15,5]]);
function spoonQty(name,g){if(!(g>0)||g>80)return"";const s=SPOONS.find(([re])=>re.test(name||""));if(!s)return"";
  const half=x=>Math.max(.5,Math.round(x*2)/2),fr=x=>String(x).replace(".",LANG==="en"?".":",");
  const tb=g/s[1];if(tb>=.75)return `${fr(half(tb))} ${L("c. à soupe")}`;return `${fr(half(g/s[2]))} ${L("c. à café")}`}
const qtyTxt0=x=>{const m=String(x.qty||"").trim().match(/^(\d+(?:[.,]\d+)?)\s*g$/i),g=x.g||(m?+m[1].replace(",","."):0),ref=nuUnitRef(x);
  if(ref&&g>0)return `${fmtN(g/ref.g)} ${T3(g/ref.g===1?"pièce":"pièces",g/ref.g===1?"piece":"pieces")} (≈ ${fmtN(g)} g)`;
  const sp=g?spoonQty(x.name,g):"";return sp?`${sp} (${fmtFull(r0(g))} g)`:(x.qty||"")};
const qtyTxt=x=>qtyTxt0(x)+(x.weight_state==="cooked"?" · "+L("cuit"):x.weight_state==="raw"?" · "+L("cru"):"")+(x.estimated?" · "+L("estimation"):"");
// le serveur connaît les créneaux classiques : le repas unique part comme un déjeuner, avec son propre nom
const srvSlot=s=>s==="meal"?"lunch":s;
// la toute première génération peut échouer (serveur qui démarre, réponse vide) : on réessaie une fois tout seul
async function nuRetry(fn,ok){let last;for(let a=0;a<2;a++){try{const r=await fn();if(!ok||ok(r))return r;last=new Error(L("Réponse vide, réessaie."))}
  catch(ex){last=ex;if(ex.ai||ex instanceof TypeError||(ex.status&&ex.status<500&&![422,429].includes(ex.status)))throw ex}
  if(a===0)await new Promise(r=>setTimeout(r,1200))}throw last}
// demande à Claude un ou plusieurs repas (calories précises par repas)
async function genMeals(slots,kcals){
  const mp=JSON.parse(JSON.stringify(nuMP())),ty=mp.type,account=sbUid();
  if(account!==sbUid())throw new Error(L("Reconnecte-toi pour utiliser Sid'Bot."));
  // v85 : poids crus par défaut ; les réglages durables (« je n'aime pas », « à inclure souvent ») s'ajoutent à la demande ponctuelle
  const request=nutritionMenu.request({id:uid(),date:iso(today()),weighing_mode:mpPref(mp,ty,"weighing_mode")==="cooked"?"cooked":"raw",
    budget_kind:ty==="day"?(mp.budget_kind||"day"):"meal",meals:slots.map((slot,i)=>({slot,name:L(slotName(slot)),kcal:kcals[i]})),
    must_include:mpJoin(mpPref(mp,ty,"include"),mpAlways().include),avoid:mpJoin(mpPref(mp,ty,"exclude"),mpAlways().avoid),notes:String(NU().profile?.notes||"").slice(0,2000)});
  // Durable until confirmation; clearing the form never changes this snapshot.
  NU().menuRequest=request;NU().upd=Date.now();save();
  throw aiNeed("menu",{menuRequest:request});
}
function nuSaveMenu(p){
  try{const n=NU(),r=n.menuRequest;if(!r)return false;const meals=p.meals.map(m=>{const items=nutritionTable.referenceItems(m.items,{prefer:r.weighing_mode});if(!items)throw Error("reference");return {...m,items}});const g=nutritionMenu.menu({...p,meals},r),at=new Date().toISOString();
    if(r.budget_kind!=="meal"||!n.menu?.meals)n.menu={meals:g.meals,tips:g.tips,at};
    else{for(const m of g.meals){const i=n.menu.meals.findIndex(x=>x.slot===m.slot);if(i<0)n.menu.meals.push(m);else n.menu.meals[i]=m}n.menu.at=at;n.menu.tips=g.tips}
    delete n.menuRequest;mpWipe(nuMP());n.upd=Date.now();save();renderNuMenu();return true;
  }catch{return false}
}
// étapes de recette : liste, ou texte « 1. … 2. … » découpé
function recipeSteps(v){if(!v)return null;if(Array.isArray(v))return v.map(x=>String(x&&x.text||x).trim()).filter(Boolean);
  const s=String(v).split(/\n+|(?:^|\s)(?=\d{1,2}[.)]\s)/).map(x=>x.replace(/^\s*(?:\d{1,2}[.)]|[-•])\s*/,"").trim()).filter(x=>x.length>2);return s.length?s:null}
// recette d'un repas déjà généré : demande « recette » du serveur (v23) ; ancien serveur : on redemande le repas avec ses étapes dans « tips »
async function getRecipe(ml){
  const n=NU(),list=ml.items.map(x=>`${qtyTxt(x)} ${x.name}`).join(", ");
  try{const r=await nuRetry(()=>nuCall("recette",{data:{name:ml.name,kcal:ml.kcal,foods:ml.items.map(x=>({food:x.name,grams:x.g||null,quantity:x.qty}))}}),r=>r&&Array.isArray(r.steps)&&r.steps.length);
    const st=recipeSteps(r.steps);if(st){const t=[r.prep_min?`${L("Préparation")} ${fmtFull(r0(r.prep_min))} min`:"",r.cook_min?`${L("Cuisson")} ${fmtFull(r0(r.cook_min))} min`:""].filter(Boolean).join(" · ");
      if(t)st.unshift(L("Temps")+" : "+t);if(r.tips)st.push(L("Astuce")+" : "+r.tips);return st}}
  catch(ex){if(ex.status!==400)throw ex}
  const r=await nuRetry(()=>nuCall("menu",{data:{meal_type:srvSlot(ml.slot||"lunch"),meals:[{slot:srvSlot(ml.slot||"lunch"),name:ml.name,kcal:ml.kcal}],target_kcal:ml.kcal,protein_g:r0(ml.p),carbs_g:r0(ml.c),fat_g:r0(ml.f),
    must_include:list,avoid:"",goal:n.profile&&n.profile.goal,want_recipe:true,
    notes:`RECETTE DEMANDÉE pour ce repas exact : « ${ml.name} » avec ${list}. Garde exactement ces aliments et ces quantités. Écris la préparation pas à pas (4 à 8 étapes numérotées « 1. … », avec temps de cuisson) dans le champ tips, et aussi dans « steps » si possible.`}}),
    r=>r&&(r.tips||(r.meals&&r.meals[0]&&(r.meals[0].steps||r.meals[0].recipe))));
  const m=r.meals&&r.meals[0]||{};return recipeSteps(m.steps||m.recipe||m.instructions)||recipeSteps(r.tips)}
$("nuMenuBtn").addEventListener("click",async()=>{
  if(nuBusy||!nutriAllowed())return;const mp=nuMP();mpSet(mp,mp.type,"include",$("nuInclude").value.trim());mpSet(mp,mp.type,"exclude",$("nuExclude").value.trim());
  if(mp.type!=="day")mp.one[mp.type]=Math.max(0,Math.round(numIn($("nuOneKcal").value)))||oneKcal(mp.type);
  const slots=mp.type==="day"?mpSlots():[mp.type],kcals=mp.type==="day"?mpKcals():[mp.one[mp.type]];
  nuBusy="menu";const btn=$("nuMenuBtn");btn.disabled=true;nuMenuFree();const stop=nuLoading($("nuMenu"),["Préparation du menu…","Choix des recettes…","Calcul des grammages…","Équilibrage des macros…"]);
  // v43 (demande de Sid) : « à inclure » / « à éviter » ne servent qu'à cette demande ; ils repartent vides ensuite
  // v74.5 (relu par Codex) : après l'attente, la synchro a pu remplacer data.nutri : on relit toujours NU() / nuMP() au moment d'écrire
  const ty=mp.type,mpClear=()=>{mpWipe(nuMP());$("nuInclude").value="";$("nuExclude").value="";autoGrow($("nuInclude"));autoGrow($("nuExclude"));NU().upd=Date.now();save()};
  try{await genMeals(slots,kcals)}catch(ex){toast(nuErrMsg(ex));if(ex.ai)mpClear()}
  stop();nuBusy="";btn.disabled=false;renderNuMenu();
  const f=$("nuMenu").querySelector(".dish");if(f)f.scrollIntoView({behavior:"smooth",block:"start"});
});
let meEdit=null,meAdd=null,meRecipe=null,meRegen=null;
function renderNuMenu(){
  if(nuBusy==="menu")return;
  // v58 (#3) : menu dessiné par React (app/src/NuMenu.tsx) ; pendant la génération, #nuMenu est rendu à l'ancien code (animation)
  if(nuIsl("nuMenu")){try{const m=NU().menu,ok=m&&m.meals&&m.meals.length;
      if(ok)m.meals.forEach(ml=>{const s=sumOf(ml.items);Object.assign(ml,{kcal:r0(s.kcal),p:r1(s.p),c:r1(s.c),f:r1(s.f)})});
      const el=$("nuMenu");if(!el._isl){el.innerHTML="";el._isl=true}
      window.SCIslands.nuMenu(el,{mac:NU_MAC(),icons:{book:IC("book")},i18n:agI18n(),m:ok?{total:sumOf(m.meals),tips:m.tips||"",edit:meEdit,add:meAdd,recipe:meRecipe,recipeBusy:nuBusy==="recipe",regen:meRegen,
        meals:m.meals.map(ml=>({name:ml.name,mono:mono(ml.name),icon:IC(SLOT[ml.slot]?.[1]||"utensils"),slot:slotName(ml.slot),target:ml.target||0,kcal:ml.kcal,sum:{kcal:ml.kcal,p:ml.p,c:ml.c,f:ml.f},ate:ml.ate===iso(today()),steps:ml.steps||null,
          items:ml.items.map(x=>({name:x.name,g:x.g||0,qty:nuQtyEditValue(x),qtyLbl:qtyTxt(x),help:nuQtyHelp(x),kcal:x.kcal}))}))}:null});
      if(meEdit){const i=$("meQtyIn");if(i){i.focus();i.select()}}if(meAdd!==null){const i=$("meAddIn");if(i)i.focus()}return}
    catch(e){reportErr("island nuMenu: "+(e&&e.message))}}
  nuMenuFree();
  const m=NU().menu;if(!m||!m.meals||!m.meals.length){$("nuMenu").innerHTML=`<div class="card"><div class="empty">${L("Choisis tes repas, puis touche « Générer ».")}</div></div>`;return}
  m.meals.forEach(ml=>{const s=sumOf(ml.items);Object.assign(ml,{kcal:r0(s.kcal),p:r1(s.p),c:r1(s.c),f:r1(s.f)})});
  const T=sumOf(m.meals),td=iso(today());
  $("nuMenu").innerHTML=`<h2 style="margin-top:16px">${L("Ton menu")}</h2>`+boxes([[r0(T.kcal),"kcal"],[r1(T.p)+" g","Protéines","--m-p"],[r1(T.c)+" g","Glucides","--m-c"],[r1(T.f)+" g","Lipides","--m-f"]])+
    m.meals.map((ml,i)=>`<div class="dish"><div class="dish-h"><span class="dish-ic">${IC(SLOT[ml.slot]?.[1]||"utensils")}</span><span class="dish-t"><b class="notr" data-user-label="" title="${esc(ml.name)}">${esc(ml.name)}</b><span class="small muted">${L(slotName(ml.slot))}${ml.target?` · ${L("objectif")} ${fmtFull(ml.target)}\u00a0kcal`:""}</span></span><span class="dish-kcal">${fmtFull(ml.kcal)}<small>\u00a0kcal</small></span><button type="button" class="x" data-medel="${i}" aria-label="${L("Retirer ce repas")}"><span class="gi gi-close" aria-hidden="true"></span></button></div>
      ${macroHtml(ml)}<div class="dish-items">${ml.items.map((x,j)=>`<div class="dish-it"><span class="em">·</span><div class="grow"><b class="notr">${esc(x.name)}</b>${meEdit===`${i}:${j}`?`<span class="me-qty"><input type="text" inputmode="decimal" id="meQtyIn" value="${esc(nuQtyEditValue(x))}" aria-label="${L("Quantité")}"> <button type="button" class="mini" data-meqok="${i}:${j}">OK</button></span>`:x.g?`<button type="button" class="qty-ed notr" data-meq="${i}:${j}" aria-label="${L("Changer la quantité")}">${esc(qtyTxt(x))}</button>`:`<span class="small muted notr">${esc(x.qty)}</span>`}</div><span class="k">${fmtFull(x.kcal)}\u00a0kcal</span>${x.g?`<button class="pen" data-meq="${i}:${j}" aria-label="${L("Changer la quantité")}">${PEN}</button>`:""}<button class="x" data-merm="${i}:${j}" aria-label="${L("Retirer")}"><span class="gi gi-close" aria-hidden="true"></span></button></div>`).join("")}</div>
      ${meAdd===i?`<form class="me-add" data-meaddf="${i}"><input id="meAddIn" placeholder="${L("Ex. 30 g d'amandes")}" autocomplete="off"><button class="btn" type="submit">OK</button></form>`:""}
      ${meRecipe===i?`<div class="recipe"><b>${IC("book")} ${L("Recette")}</b>${nuBusy==="recipe"?`<div class="small muted" style="margin-top:6px"><span class="spin"></span> ${L("Préparation de la recette…")}</div>`:ml.steps&&ml.steps.length?`<ol class="notr">${ml.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`:`<div class="small muted">${L("Recette indisponible pour le moment.")}</div>`}</div>`:""}
      <div class="me-act"><button type="button" class="mini" data-meadd="${i}">${GI("plus")} ${L("Aliment")}</button><button type="button" class="mini" data-merec="${i}">${IC("book")} ${L(meRecipe===i?"Cacher la recette":"Recette")}</button><button type="button" class="mini" data-meregen="${i}">${GI("refresh")} ${L("Autre idée")}</button>
        ${ml.ate===td?`<span class="me-done">${GI("tick")} ${L("Dans ta journée")}</span>`:`<button type="button" class="mini" data-numeal="${i}" style="background:var(--accent);color:var(--on-accent)">${GI("plus")} ${L("Ajouter à ma journée")}</button>`}</div></div>`).join("")+
    (m.tips?`<p class="small muted notr" style="margin:6px 4px">${esc(m.tips)}</p>`:"");
  if(meEdit){const i=$("meQtyIn");if(i){i.focus();i.select()}}if(meAdd!==null){const i=$("meAddIn");if(i)i.focus()}
}
// rend #nuMenu à l'ancien code (animation de chargement, ancien rendu)
function nuMenuFree(){const el=$("nuMenu");if(el._isl){window.SCIslands.unmount(el);el._isl=false}}
// bandeau du menu : ce qu'il reste à manger aujourd'hui
function renderMenuLeft(){const el=$("nuMenuLeft");if(!el||!NU().plan)return;const t=dayTarget(iso(today())),s=sumOf(dayLog(iso(today()))),left=r0(t.kcal-s.kcal);
  el.innerHTML=`${IC("target")}<span class="grow">${left>=0?`${L("Il te reste")} <b>${fmtFull(left)}\u00a0kcal</b> ${L("à manger aujourd'hui")}`:`${L("Objectif dépassé de")} <b>${fmtFull(-left)}\u00a0kcal</b>`} <span class="muted">(${L("objectif")} ${fmtFull(t.kcal)})</span></span>`}
// changer la quantité d'un aliment du menu : calories et macros suivent
function nuQtyEditValue(x){const ref=nuUnitRef(x);const count=ref&&x.g?x.g/ref.g:0;return count&&Math.abs(count*100-Math.round(count*100))<1e-8?`${Math.round(count*100)/100} ${T3("pièce","piece")}`:x.qty||(x.g?`${x.g} g`:"")}
function meScale(i,j,q){const it=NU().menu.meals[i].items[j];if(!scaleQty(it,q))return;NU().upd=Date.now();save()}
$("nuMenu").addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;const n=NU(),M=n.menu;
  if(b.dataset.numeal){const ml=M.meals[+b.dataset.numeal],d0=nuDay;nuDay=iso(today());
    nuAddItems(ml.items,null,{name:ml.name,em:ml.em});nuDay=d0;ml.ate=iso(today());n.upd=Date.now();save();renderNutri();toast(`${L("Ajouté à ta journée")} · ${fmtFull(ml.kcal)} kcal`);return}
  if(b.dataset.merec){const i=+b.dataset.merec,ml=M.meals[i];if(meRecipe===i){meRecipe=null;renderNuMenu();return}
    meRecipe=i;if(ml.steps&&ml.steps.length||nuBusy){renderNuMenu();return}
    nuBusy="recipe";renderNuMenu();
    try{const st=await getRecipe(ml);if(st){ml.steps=st;n.upd=Date.now();save()}else toast("Recette indisponible pour le moment.")}catch(ex){toast(nuErrMsg(ex))}
    nuBusy="";renderNuMenu();return}
  if(b.dataset.meq){meEdit=b.dataset.meq;meAdd=null;renderNuMenu();return}
  if(b.dataset.meqok){const[i,j]=b.dataset.meqok.split(":").map(Number);meScale(i,j,$("meQtyIn").value);meEdit=null;renderNuMenu();return}
  if(b.dataset.merm){const[i,j]=b.dataset.merm.split(":").map(Number);M.meals[i].items.splice(j,1);if(!M.meals[i].items.length)M.meals.splice(i,1);n.upd=Date.now();save();renderNuMenu();return}
  if(b.dataset.medel){armDelete(b,()=>{M.meals.splice(+b.dataset.medel,1);n.upd=Date.now();save();renderNuMenu()});return}
  if(b.dataset.meadd){meAdd=+b.dataset.meadd;meEdit=null;renderNuMenu();return}
  if(b.dataset.meregen&&!nuBusy){const i=+b.dataset.meregen,ml=M.meals[i];nuBusy="regen";meRegen=i;if(nuIsl("nuMenu")&&$("nuMenu")._isl)renderNuMenu();else b.innerHTML=`<span class="spin"></span>`;
    // v74.5 : comme pour le menu, « à inclure » / « à éviter » sont vidés une fois l'idée générée (ou confiée à Claude)
    const wipe=()=>{mpWipe(nuMP());["nuInclude","nuExclude"].forEach(id=>{$(id).value="";autoGrow($(id))});NU().upd=Date.now();save()};
    try{await genMeals([ml.slot||"lunch"],[ml.target||ml.kcal])}catch(ex){toast(nuErrMsg(ex));if(ex.ai)wipe()}
    nuBusy="";meRegen=null;renderNuMenu()}
});
$("nuMenu").addEventListener("keydown",e=>{if(e.target.id==="meQtyIn"&&e.key==="Enter"){e.preventDefault();const[i,j]=meEdit.split(":").map(Number);meScale(i,j,e.target.value);meEdit=null;renderNuMenu()}});
// ajouter un aliment à un repas du menu (mémoire ou analyse)
$("nuMenu").addEventListener("submit",async e=>{const f=e.target.closest("[data-meaddf]");if(!f)return;e.preventDefault();const q=$("meAddIn").value.trim();if(!q||nuBusy)return;
  const i=+f.dataset.meaddf;nuBusy="add";f.querySelector("button").innerHTML=`<span class="spin"></span>`;
  try{const r=await nuCall("aliment",{text:q});(r.items||[]).forEach(x=>NU().menu.meals[i].items.push({name:String(x.name||q),em:String(x.emoji||""),g:r0(x.grams),qty:String(x.quantity||r0(x.grams)+" g"),kcal:r0(x.kcal),p:r1(x.protein_g),c:r1(x.carbs_g),f:r1(x.fat_g)}));
    NU().upd=Date.now();save();meAdd=null}catch(ex){toast(nuErrMsg(ex))}
  nuBusy="";renderNuMenu()});
// minuit passé : la journée suivante commence
// retour sur Nutrition : on revient à aujourd'hui seulement après une longue absence (v44.4 : pas au retour de Claude, pour un repas d'un jour passé)
{let nuAway=0;document.addEventListener("visibilitychange",()=>{if(document.hidden){nuAway=Date.now();return}
  if(data.ui.view==="nutri"&&nuDay<iso(today())&&!nuPending&&Date.now()-nuAway>30*60e3){nuDay=iso(today());renderNutri()}})}

/* ---------- graphiques (macros, poids, calories) + bilans ---------- */
// Couleurs validées (outil de la charte dataviz) : protéines bleu, glucides orange, lipides vert d'eau ; calories en couleurs d'état + icône.
let grRange=7,grTipT=null;
const cssv=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function grDays(n){const out=[],t=today();for(let i=n-1;i>=0;i--){const d=new Date(t);d.setDate(d.getDate()-i);out.push(iso(d))}return out}
const dLbl=(k,long)=>{const d=parse(k);return long?`${DOW[d.getDay()]} ${d.getDate()} ${MO[d.getMonth()]}`:`${d.getDate()}/${d.getMonth()+1}`};
function niceStep(v){if(!(v>0))return 1;const p=Math.pow(10,Math.floor(Math.log10(v))),f=v/p;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function niceMax(v){const st=niceStep(v/4);return Math.max(st,Math.ceil(v/st)*st)}
const fmtFull=v=>new Intl.NumberFormat(LANG==="en"?"en-US":"fr-FR",{maximumFractionDigits:0}).format(v).replace(/\u202f/g,"\u00a0");
const fmtN=v=>new Intl.NumberFormat(LANG==="en"?"en-US":"fr-FR",{maximumFractionDigits:1}).format(v).replace(/\u202f/g,"\u00a0");
function grTipShow(ev,html){const t=$("grTip");t.innerHTML=html;t.hidden=false;const x=ev.clientX,y=ev.clientY,w=t.offsetWidth,h=t.offsetHeight;
  t.style.left=Math.min(innerWidth-w-8,Math.max(8,x-w/2))+"px";t.style.top=Math.max(8,y-h-14)+"px";clearTimeout(grTipT)}
function grTipHide(){$("grTip").hidden=true;document.querySelectorAll("#v-graph .gr-x").forEach(x=>x.setAttribute("visibility","hidden"))}
// v44.7 : sur téléphone, l'infobulle reste tant qu'on est sur le graphique ; elle disparaît dès qu'on fait défiler la page
// (le navigateur annule alors le toucher : pointercancel) ou qu'on touche ailleurs
addEventListener("scroll",()=>{if(!$("grTip").hidden)grTipHide()},{passive:true,capture:true});
document.addEventListener("pointerdown",e=>{if(!$("grTip").hidden&&!e.target.closest("#v-graph svg"))grTipHide()},true);
document.addEventListener("pointercancel",e=>{if(e.target.closest&&e.target.closest("#v-graph svg"))grTipHide()},true);
document.addEventListener("touchmove",e=>{if(!$("grTip").hidden&&!(e.target.closest&&e.target.closest("#v-graph svg")))grTipHide()},{passive:true,capture:true});
// courbe(s) : 2px, points d'extrémité, réticule + bulle sur toutes les séries
function lineChart(el,days,series,opt={}){
  const W=Math.max(240,el.clientWidth||320),H=170,ml=34,mr=14,mt=12,mb=24,pw=W-ml-mr,ph=H-mt-mb;
  const all=series.flatMap(s=>s.vals.filter(v=>v!=null));if(opt.ref)all.push(opt.ref.v);
  if(!series.some(s=>s.vals.some(v=>v!=null))){el.innerHTML=`<div class="gr-empty">${L(opt.empty||"Pas encore de données sur cette période.")}</div>`;return}
  let lo=opt.zero?0:Math.min(...all),hi=Math.max(...all);if(!opt.zero){const pad=Math.max(1,(hi-lo)*.15);lo=Math.floor(lo-pad);hi=hi+pad}
  const top=opt.zero?niceMax(hi):Math.ceil(hi),step=opt.zero?niceStep(hi/4):(top-lo)/4,X=i=>ml+(days.length<2?pw/2:i*pw/(days.length-1)),Y=v=>mt+ph-(v-lo)/(top-lo||1)*ph;
  let g="";for(let v=lo;v<=top+1e-9;v+=step){const y=Y(v);g+=`<line class="grid" x1="${ml}" x2="${W-mr}" y1="${y}" y2="${y}"/><text class="ax" x="${ml-6}" y="${y+4}" text-anchor="end">${fmtN(v)}</text>`}
  const every=days.length>10?7:W<300?2:1;days.forEach((k,i)=>{if((days.length-1-i)%every===0)g+=`<text class="ax" x="${X(i)}" y="${H-6}" text-anchor="middle">${dLbl(k)}</text>`});
  if(opt.ref){const y=Y(opt.ref.v);g+=`<line x1="${ml}" x2="${W-mr}" y1="${y}" y2="${y}" stroke="var(--muted)" stroke-width="1"/><text class="lbl" x="${W-mr}" y="${y-5}" text-anchor="end">${esc(opt.ref.label)}</text>`}
  series.forEach(s=>{let d="",on=false;s.vals.forEach((v,i)=>{if(v==null){if(!opt.connectGaps)on=false;return}d+=(on?"L":"M")+X(i).toFixed(1)+" "+Y(v).toFixed(1);on=true});
    g+=`<path d="${d}" fill="none" stroke="var(${s.c})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
    s.vals.forEach((v,i)=>{if(v!=null&&(opt.dots||i===s.vals.length-1||s.vals[i+1]==null&&(i===0||s.vals[i-1]==null)))g+=`<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="var(${s.c})" stroke="var(--surface)" stroke-width="2"/>`})});
  g+=`<line class="gr-x" x1="0" x2="0" y1="${mt}" y2="${mt+ph}" stroke="var(--muted)" stroke-width="1" visibility="hidden"/><rect class="gr-hit" x="${ml}" y="0" width="${pw}" height="${H}" fill="transparent"/>`;
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opt.aria||"")}" style="touch-action:pan-y">${g}</svg>`;
  const svg=el.querySelector("svg"),xl=svg.querySelector(".gr-x");
  const move=ev=>{const r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)*W/r.width,i=Math.max(0,Math.min(days.length-1,Math.round((x-ml)/(pw/(Math.max(1,days.length-1))))));
    xl.setAttribute("x1",X(i));xl.setAttribute("x2",X(i));xl.setAttribute("visibility","visible");
    const rows=series.map(s=>s.vals[i]==null?"":`<div><b>${fmtN(s.vals[i])}${opt.unit?"\u202f"+opt.unit.trim():""}</b> <span class="k" style="--c:var(${s.c})"></span>${esc(L(s.label))}</div>`).join("");
    grTipShow(ev,`<div style="opacity:.75;margin-bottom:2px">${dLbl(days[i],true)}</div>${rows||L("Pas de données")}`)};
  svg.addEventListener("pointermove",move);svg.addEventListener("pointerdown",move);
  svg.addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch"){grTipHide();xl.setAttribute("visibility","hidden")}});
}
// colonnes des calories : couleur d'état (✓ dans l'objectif, ↓ pas assez, ↑ trop) + trait de l'objectif
const KST=v=>v.k==null?null:v.k<v.t*.9?"low":v.k>v.t*1.1?"high":"ok";
const KLAB={ok:["","Dans l'objectif","--st-good"],low:["","Pas assez","--st-warn"],high:["","Trop","--st-bad"]};
function colChart(el,days,vals){
  if(!vals.some(v=>v.k!=null)){el.innerHTML=`<div class="gr-empty">${L("Pas encore de données sur cette période.")}</div>`;return}
  const W=Math.max(240,el.clientWidth||320),H=170,ml=38,mr=8,mt=14,mb=24,pw=W-ml-mr,ph=H-mt-mb,n=days.length,band=pw/n,bw=Math.min(24,band*.62);
  const top=niceMax(Math.max(...vals.map(v=>Math.max(v.k||0,v.t||0)))*1.05),Y=v=>mt+ph-v/top*ph;
  const kst=niceStep(top/4);let g="";for(let v=0;v<=top+1e-9;v+=kst){const y=Y(v);g+=`<line class="grid" x1="${ml}" x2="${W-mr}" y1="${y}" y2="${y}"/><text class="ax" x="${ml-6}" y="${y+4}" text-anchor="end">${fmtN(v)}</text>`}
  const every=n>10?7:W<300?2:1;
  vals.forEach((v,i)=>{const cx=ml+band*i+band/2;if((n-1-i)%every===0)g+=`<text class="ax" x="${cx}" y="${H-6}" text-anchor="middle">${dLbl(days[i])}</text>`;
    if(v.k==null||v.k<=0)return;const st=KST(v),y=Y(v.k),h=mt+ph-y,r=Math.min(4,h,bw/2),x0=cx-bw/2;
    g+=`<path d="M${x0} ${mt+ph}V${y+r}Q${x0} ${y} ${x0+r} ${y}H${x0+bw-r}Q${x0+bw} ${y} ${x0+bw} ${y+r}V${mt+ph}Z" fill="var(${KLAB[st][2]})"/>
      <rect class="gr-bar" data-i="${i}" x="${ml+band*i}" y="${mt}" width="${band}" height="${ph}" fill="transparent"/>`});
  const t=vals[vals.length-1].t;if(t){const y=Y(t);g+=`<line x1="${ml}" x2="${W-mr}" y1="${y}" y2="${y}" stroke="var(--ink)" stroke-width="1" opacity=".55"/><text class="lbl" x="${W-mr}" y="${y-5}" text-anchor="end">${L("Objectif")} ${fmtFull(t)}\u00a0kcal</text>`}
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${L("Calories par jour")}" style="touch-action:pan-y">${g}</svg>`;
  el.querySelector("svg").addEventListener("pointermove",ev=>{const b=ev.target.closest(".gr-bar");if(!b){grTipHide();return}const v=vals[+b.dataset.i],st=KLAB[KST(v)];
    grTipShow(ev,`<div style="opacity:.75;margin-bottom:2px">${dLbl(days[+b.dataset.i],true)}</div><b>${r0(v.k)}\u00a0kcal</b> / ${r0(v.t)}<div>${st[0]} ${L(st[1])}</div>`)});
  el.querySelector("svg").addEventListener("pointerdown",ev=>ev.target.dispatchEvent(new PointerEvent("pointermove",ev)));
  el.querySelector("svg").addEventListener("pointerleave",ev=>{if(ev.pointerType!=="touch")grTipHide()});
}
function grData(days){const n=NU(),pl=n.plan||{},W=new Map(n.weights.map(w=>[w.day,w.kg]));
  return days.map(k=>{const l=dayLog(k),s=sumOf(l);return{k,has:l.length>0,kcal:s.kcal,p:s.p,c:s.c,f:s.f,t:pl.kcal?dayTarget(k).kcal:0,kg:W.has(k)?W.get(k):null}})}
function renderGraph(){
  if(!$("grMacros"))return;applySoon();
  grRange=data.ui.grRange||7;document.querySelectorAll("#grRange button").forEach(b=>b.setAttribute("aria-pressed",+b.dataset.range===grRange));
  const days=grDays(grRange),D=grData(days),n=NU(),pl=n.plan||{};
  // v51 (ticket #3) : courbes, colonnes, légendes et tableau dessinés par React (app/src/Charts.tsx) ; ancien rendu en secours
  if(window.SCIslands&&window.SCIslands.graph&&!window.__noIslands){try{
    window.SCIslands.graph({macros:$("grMacros"),weight:$("grWeight"),kcal:$("grKcal"),table:$("grTable"),macroLeg:$("grMacroLeg"),kcalLeg:$("grKcalLeg")},
      {days,D,macros:MAC.map(([k,l,v])=>({k,label:l,c:v,goal:pl[k]||undefined})),targetWeight:(n.profile&&n.profile.target)||null,
       widths:{macros:$("grMacros").clientWidth,weight:$("grWeight").clientWidth,kcal:$("grKcal").clientWidth},
       i18n:{L,MOL,MO,DOWL,DOW,lang:LANG},tip:{show:grTipShow,hide:grTipHide}});
    const tw=n.profile&&n.profile.target;$("grWeightSub").textContent=tw?`${L("en kg")} · ${L("objectif")} ${fmtN(tw)}\u00a0kg`:L("en kg");
    const tk=D.find(d=>d.k===iso(today()));if(document.activeElement!==$("grWIn"))$("grWIn").value=tk&&tk.kg!=null?String(tk.kg).replace(".",LANG==="en"?".":","):"";
    renderReviews();return}catch(e){reportErr("island graph: "+(e&&e.message))}}
  $("grMacroLeg").innerHTML=MAC.map(([k,l,v])=>`<span><i style="--c:var(${v})"></i>${L(l)}${pl[k]?` <span>(${L("objectif")} ${pl[k]} g)</span>`:""}</span>`).join("");
  lineChart($("grMacros"),days,MAC.map(([k,l,v])=>({label:l,c:v,vals:D.map(d=>d.has?r1(d[k]):null)})),{zero:true,unit:" g",aria:L("Macros par jour")});
  const tw=n.profile&&n.profile.target;$("grWeightSub").textContent=tw?`${L("en kg")} · ${L("objectif")} ${fmtN(tw)}\u00a0kg`:L("en kg");
  lineChart($("grWeight"),days,[{label:"Poids",c:"--m-p",vals:D.map(d=>d.kg)}],{connectGaps:true,dots:true,unit:" kg",ref:tw?{v:tw,label:`${L("Objectif")} ${fmtN(tw)}\u00a0kg`}:null,empty:"Entre ton poids ci-dessus pour suivre son évolution.",aria:L("Poids")});
  const tk=D.find(d=>d.k===iso(today()));if(document.activeElement!==$("grWIn"))$("grWIn").value=tk&&tk.kg!=null?String(tk.kg).replace(".",LANG==="en"?".":","):"";
  $("grKcalLeg").innerHTML=Object.values(KLAB).map(([ic,l,v])=>`<span><i class="box" style="--c:var(${v})"></i>${ic} ${L(l)}</span>`).join("");
  colChart($("grKcal"),days,D.map(d=>({k:d.has?d.kcal:null,t:d.t})));
  $("grTable").innerHTML=`<table class="gr-tbl"><thead><tr><th>${L("Jour")}</th><th>kcal</th><th>P</th><th>G</th><th>L</th><th>kg</th></tr></thead><tbody>${D.slice().reverse().map(d=>`<tr><td>${dLbl(d.k,true)}</td><td>${d.has?r0(d.kcal):"–"}</td><td>${d.has?r0(d.p):"–"}</td><td>${d.has?r0(d.c):"–"}</td><td>${d.has?r0(d.f):"–"}</td><td>${d.kg!=null?fmtN(d.kg):"–"}</td></tr>`).join("")}</tbody></table>`;
  renderReviews();
}
$("grRange").addEventListener("click",e=>{const b=e.target.closest("[data-range]");if(!b)return;data.ui.grRange=+b.dataset.range;saveUI();renderGraph()});
$("grWForm").addEventListener("submit",e=>{e.preventDefault();const kg=numIn($("grWIn").value);if(!(kg>=25&&kg<=300)){toast("Indique ton poids en kg.");return}
  const n=NU(),k=iso(today()),w=n.weights.find(x=>x.day===k);if(w){w.kg=kg;w.upd=Date.now()}else n.weights.push({id:uid(),day:k,kg,upd:Date.now()});
  save();$("grWIn").blur();renderGraph();toast("Poids enregistré")});
addEventListener("resize",()=>{if(data.ui.view==="graph")renderGraph()});
// --- bilans : commentaire du jour, de la semaine, et suivi semaine par semaine ---
const weekKey=d=>iso(mondayOf(d||new Date()));
function grPayload(days){const D=grData(days),n=NU(),pl=n.plan||{};
  return{targets:{kcal:pl.kcal,protein_g:pl.p,carbs_g:pl.c,fat_g:pl.f},goal:n.profile&&n.profile.goal,target_weight_kg:n.profile&&n.profile.target||null,
    days:D.map(d=>({date:d.k,logged:d.has,kcal:r0(d.kcal),protein_g:r0(d.p),carbs_g:r0(d.c),fat_g:r0(d.f),weight_kg:d.kg,foods:dayLog(d.k).map(x=>x.name).slice(0,20)}))}}
let revBusy="";
function revHtml(r,scope){
  const head=scope==="day"?L("Commentaire du jour"):`${L("Commentaire de la semaine")}`;
  if(revBusy===scope)return `<h3>${head}</h3><div id="revLoad-${scope}"></div>`;
  if(!r)return `<h3>${head}</h3><p class="muted">${L(scope==="day"?"Un résumé de ta journée : macros, poids et calories.":"Ce que tu as bien fait cette semaine, ce qui reste à améliorer, et des pistes concrètes.")}</p><button type="button" class="btn" data-rev="${scope}">${L("Générer")}</button>`;
  const li=a=>a&&a.length?`<ul>${a.map(x=>`<li class="notr">${esc(x)}</li>`).join("")}</ul>`:"";
  return `<h3>${head}<button type="button" class="mini" data-rev="${scope}">${GI("refresh")} ${L("Actualiser")}</button></h3><p class="notr">${esc(r.summary)}</p>
    ${r.good&&r.good.length?`<div class="lab">${GI("tick")} ${L("Bien joué")}</div>${li(r.good)}`:""}${r.improve&&r.improve.length?`<div class="lab">↓ ${L("À améliorer")}</div>${li(r.improve)}`:""}${r.tips&&r.tips.length?`<div class="lab">→ ${L("Pistes")}</div>${li(r.tips)}`:""}
    <span class="small muted">${L("Mis à jour")} ${fmtWhen(Date.parse(r.at))}</span>`;
}
function renderReviews(){
  const n=NU(),rv=n.rev||{},dk=iso(today()),wk=weekKey();
  // v52 (ticket #3) : commentaires et historique dessinés par React (app/src/Reviews.tsx) ; l'animation de chargement reste celle de l'app
  if(window.SCIslands&&window.SCIslands.reviews&&!window.__noIslands){try{
    window.SCIslands.reviews({day:$("grDay"),week:$("grWeek"),weeks:$("grWeeks")},{day:rv.day&&rv.day.key===dk?rv.day:null,week:rv.week&&rv.week.key===wk?rv.week:null,
      weeks:n.weeks.slice().sort((a,b)=>b.id.localeCompare(a.id)),busy:revBusy,i18n:{L,MOL,MO,DOWL}});
    ["day","week"].forEach(sc=>{const el=$("revLoad-"+sc);if(el)revStops[sc]=nuLoading(el,sc==="day"?["Lecture de ta journée…","Analyse des macros…","Rédaction du commentaire…"]:["Lecture de ta semaine…","Analyse des tendances…","Recherche de pistes d'amélioration…"])});
    return}catch(e){reportErr("island reviews: "+(e&&e.message))}}
  $("grDay").innerHTML=revHtml(rv.day&&rv.day.key===dk?rv.day:null,"day");
  $("grWeek").innerHTML=revHtml(rv.week&&rv.week.key===wk?rv.week:null,"week");
  ["day","week"].forEach(sc=>{const el=$("revLoad-"+sc);if(el)revStops[sc]=nuLoading(el,sc==="day"?["Lecture de ta journée…","Analyse des macros…","Rédaction du commentaire…"]:["Lecture de ta semaine…","Analyse des tendances…","Recherche de pistes d'amélioration…"])});
  const past=n.weeks.slice().sort((a,b)=>b.id.localeCompare(a.id));
  $("grWeeks").innerHTML=past.length?past.map(w=>{const m=parse(w.id),s=new Date(m);s.setDate(s.getDate()+6);
    return `<details class="setsec gr-wk"><summary><span>${L("Semaine du")} ${m.getDate()} ${MO[m.getMonth()]} ${L("au")} ${s.getDate()} ${MO[s.getMonth()]}</span><svg class="chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></summary><div class="setsec-in gr-rev" style="padding-top:0">${revHtml(w,"past").replace(/<h3>.*?<\/h3>/,"")}</div></details>`}).join("")
    :`<div class="card"><div class="empty">${L("Génère le commentaire de la semaine : chaque semaine sera gardée ici pour suivre tes progrès.")}</div></div>`;
}
const revStops={};
document.addEventListener("click",async e=>{const b=e.target.closest("[data-rev]");if(!b||revBusy||!nutriAllowed())return;const scope=b.dataset.rev;
  revBusy=scope;renderReviews();
  try{const days=scope==="day"?grDays(7):grDays(7),r=await nuCall("bilan",{scope,data:{...grPayload(days),today:iso(today())}});
    const n=NU(),rec={key:scope==="day"?iso(today()):weekKey(),summary:String(r.summary||""),good:(r.good||[]).map(String),improve:(r.improve||[]).map(String),tips:(r.tips||[]).map(String),at:new Date().toISOString()};
    n.rev=n.rev||{};n.rev[scope]=rec;
    if(scope==="week"){const w=n.weeks.find(x=>x.id===rec.key);if(w)Object.assign(w,rec,{upd:Date.now()});else n.weeks.push({id:rec.key,...rec,upd:Date.now()})}
    n.upd=Date.now();save();
  }catch(ex){toast(nuErrMsg(ex))}
  (revStops[scope]||(()=>{}))();revBusy="";renderReviews();
});

/* ---------- onglet Appli ---------- */
function renderApp(){
  const ok=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
  if(shIsl("appStatus")){try{window.SCIslands.appStatus($("appStatus"),{ok,i18n:agI18n()})}catch(e){reportErr("island appStatus: "+(e&&e.message))}}else
  $("appStatus").innerHTML=ok?'<span class="syncdot"></span><span>Tu utilises déjà Sid\'compagnon comme application.</span>'
    :'<span class="syncdot wait"></span><span>Tu es dans le navigateur. Suis les étapes ci-dessous pour installer l\'app.</span>';
  const ai=$("authInstall");if(ai)ai.hidden=ok;
}
renderApp();

/* ---------- langue, présentation, page d'accueil ---------- */
// v64 (#3) : atouts de l'écran de connexion (React quand le module est là ; repris à son arrivée)
const AUTH_FEATS=[["plan","Organise tes journées","Agenda, tâches du jour et tri de tes mails Gmail."],
  ["notes","Écris et concentre-toi","Notes, PDF et séances Focus."],
  ["muscu","Ta santé","Programme de musculation sur mesure, nutrition et graphiques."],
  ["app","Partout avec toi","Sur smartphone et sur ordinateur, même sans connexion."]];
function renderAuthFeats(){const pl=document.querySelector('.auth-links a[href^="confidentialite"],.auth-links a[href^="privacy"]');if(pl)pl.setAttribute("href",LANG==="en"?"privacy.html":"confidentialite.html"); // v89.1 : page anglaise pour la validation Google
  const el=$("authFeats");if(!el)return;
  if(shIsl("authFeats")){const old=el.innerHTML;try{if(!Object.keys(el).some(k=>k.startsWith("__reactContainer")))el.innerHTML="";window.SCIslands.authFeats(el,{i18n:agI18n(),items:AUTH_FEATS.map(([k,t,d])=>({icon:ICON(k)||"",t,d}))});return}catch(e){el.innerHTML=old;reportErr("island authFeats: "+(e&&e.message))}}
  el.innerHTML=AUTH_FEATS.map(([k,t,d])=>`<li><span class="af-ic">${ICON(k)}</span><span><b>${L(t)}</b><span class="small muted">${L(d)}</span></span></li>`).join("")}
function setLang(v){LANG=v;ls.set("sidnote-lang",v);if(session){data.prefs.lang=v;save()}location.reload()}
// traduction de l'interface : on remplace les textes français affichés par leur version anglaise
const NOTR=".ttl,.ms-name,.doc-open b,#vwTitle,.blk b,.next .t,.notr,#accName,textarea,input,select option[data-user]";
function trStr(raw){
  const t=raw.trim();if(!t||!/[A-Za-zÀ-ÿ]/.test(t))return raw;
  let r=DICT[t];
  if(r===undefined){for(const[re,f]of PATS){const m=t.match(re);if(m){r=typeof f==="function"?f(...m.slice(1)):t.replace(re,f);break}}}
  if(r===undefined||r===t)return raw;
  return raw.replace(t,r);
}
function trNode(n){
  if(n.nodeType===3){const p=n.parentElement;if(!p||p.closest(NOTR)||p.closest("script,style"))return;const v=trStr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
  if(n.nodeType!==1||n.matches("script,style"))return;
  for(const a of ["placeholder","aria-label","title"]){const v=n.hasAttribute("data-user-label")?null:n.getAttribute(a);if(v){const w=trStr(v);if(w!==v)n.setAttribute(a,w)}}
  if(n.closest(NOTR)&&!n.matches("input,select,textarea"))return;
  const w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let x;
  while((x=w.nextNode()))if(x.nodeType===3)trNode(x);else for(const a of ["placeholder","aria-label","title"]){const v=x.hasAttribute("data-user-label")?null:x.getAttribute(a);if(v){const u=trStr(v);if(u!==v)x.setAttribute(a,u)}}
}
function startTranslate(){
  document.documentElement.lang=LANG;document.title="Sid'Compagnon";
  MO.splice(0,12,"Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec");
  MOL.splice(0,12,"January","February","March","April","May","June","July","August","September","October","November","December");
  DOW.splice(0,7,"Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday");
  DOWL.splice(0,7,"Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday");
  const dw=document.querySelector(".cal-dow");if(dw)dw.innerHTML="<span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>";
  trNode(document.body);
  new MutationObserver(ms=>{for(const m of ms){
    if(m.type==="characterData")trNode(m.target);
    else if(m.type==="attributes")trNode(m.target);
    else m.addedNodes.forEach(trNode)}}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:["placeholder","aria-label","title"]});
}
// v31 : choix de la langue sur l'écran de connexion (français, anglais ; néerlandais retiré en v76)
{const LN={fr:"Français",en:"English"},el=$("authLang");el.outerHTML=`<span class="auth-langs">${Object.entries(LN).map(([k,v])=>`<button type="button" class="linkbtn" data-alang="${k}" aria-pressed="${k===(LANG||"fr")}">${v}</button>`).join("")}</span>`;
  document.addEventListener("click",e=>{const b=e.target.closest("[data-alang]");if(b&&b.dataset.alang!==LANG)setLang(b.dataset.alang)})}
$("langSel").value=LANG;
$("langSel").addEventListener("change",e=>setLang(e.target.value));
// page d'accueil
function renderHomeSel(){
  const cur=(data.prefs&&data.prefs.home)||"home";
  $("homeSel").innerHTML=`<option value="home">${L("Aujourd'hui")}</option><option value="last">${L("Dernière page ouverte")}</option>`+
    [...TABS.filter(([k])=>tabAllowed(k)&&tabOn(k)),["more","Réglages"]].map(([k,l])=>`<option value="${k}">${L(l)}</option>`).join("");
  $("homeSel").value=[...$("homeSel").options].some(o=>o.value===cur)?cur:"home";
}
$("homeSel").addEventListener("change",e=>{data.prefs.home=e.target.value;data.prefs.homeV=1;save();toast("Page d'accueil enregistrée")});
// v76 : affichage de la page Aujourd'hui (simple par défaut) et premiers pas relançables
$("homeViewSel").value=homeDetail()?"detail":"simple";
$("homeViewSel").addEventListener("change",e=>setHomeView(e.target.value));
$("tourAgain").addEventListener("click",()=>{delete data.prefs.tour;save();renderHome();show("home");toast("Premiers pas affichés sur la page Aujourd'hui")});
// présentation au premier lancement
const ONB_DESC={
  lists:"Une liste de courses ou de choses à faire, partagée avec tes proches : chacun la voit et la coche.",
  plan:"Ton calendrier : examens, rendez-vous, événements. Tu peux aussi y relier ton horaire de cours.",
  todo:"Tes tâches, rangées par catégories pour regrouper tout ce qu'il faut faire pour un projet.",
  notes:"Tes notes libres : idées, listes, brouillons, à écrire comme tu veux.",
  projects:"Regroupe tes notes et tes séances Focus.",
  pomo:"Travaille concentré : sessions et pauses s'enchaînent toutes seules, avec ta musique.",
  graph:"Tes macros, ton poids et tes calories en graphiques, avec un bilan du jour et de la semaine.",
  nutri:"Tes calories et tes macros du jour, et des menus faits pour toi.",
  muscu:"Tes séances et tes programmes, tes charges et tes répétitions, avec la progression d'une fois à l'autre.",
  app:"Les étapes pour installer Sid'Compagnon sur ton écran d'accueil."};
let onbSel={};
const ONB_GROUP={orga:["agenda","Organise tes journées","Ton agenda et tes tâches du jour."],
  sport:["fit","Bouge et mange bien","Ton programme de musculation, ta nutrition et tes progrès en graphiques."],
  perso:["note","Écris et concentre-toi","Tes notes et tes séances Focus."]};
function openOnb(){
  onbSel={};TABS.forEach(([k])=>{if(!OFF_TABS.includes(k))onbSel[k]=tabOn(k)});
  document.querySelectorAll("#onbLang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.lang===LANG));
  onbRenderGroups();onbAllLbl();onbLook();$("onb").hidden=false;document.body.style.overflow="hidden";onbGoTo(0);
}
// v63 (#3) : diapositives des apps dessinées par React (app/src/Onboarding.tsx) à partir de onbSel ; ancien rendu en secours
const onbIsl=()=>shIsl("onbGroups");
function onbRenderGroups(){
  const sub=g=>g.k==="sport"&&!tabAllowed("nutri")?"Tes séances, ton chrono et ton minuteur.":ONB_GROUP[g.k][2];
  if(onbIsl()){try{window.SCIslands.onbGroups($("onbGroups"),{i18n:agI18n(),groups:GROUPS.filter(g=>ONB_GROUP[g.k]).map(g=>({k:g.k,app:ONB_GROUP[g.k][0],label:g.label,title:ONB_GROUP[g.k][1],sub:sub(g),
    tabs:TABS.filter(([k])=>g.tabs.includes(k)&&tabAllowed(k)).map(([k,l])=>({k,icon:ICON(k)||"",label:l,desc:ONB_DESC[k]||"",on:!!onbSel[k]}))}))});return}
    catch(e){reportErr("island onb: "+(e&&e.message))}}
  const it=([k,l])=>`<label class="onb-it ${onbSel[k]?"":"off"}" data-onb="${k}"><span class="ic">${ICON(k)}</span><span class="grow"><b>${L(l)}</b><span class="small muted">${L(ONB_DESC[k])}</span></span><input type="checkbox" class="switch" data-onbk="${k}" ${onbSel[k]?"checked":""} aria-label="${L("Garder")} ${L(l)}"></label>`;
  $("onbGroups").innerHTML=GROUPS.filter(g=>ONB_GROUP[g.k]).map(g=>{const ts=TABS.filter(([k])=>g.tabs.includes(k)&&tabAllowed(k)),[em,t,sub0]=ONB_GROUP[g.k],sub=g.k==="sport"&&!tabAllowed("nutri")?"Tes séances, ton chrono et ton minuteur.":sub0;
    // v43 : une diapositive par app, dans sa couleur : à gauche l'app (logo, nom, promesse), à droite ses fonctions à garder
    return `<section class="onb-slide onb-app" data-app="${em}"><div class="onb-box onb-split">
      <div class="onb-hero"><div class="onb-logo" data-app="${em}">${LOGO(em)}</div><div class="onb-grp">${esc(g.label)}</div><h1>${L(t)}</h1><p class="sub">${L(sub)}</p>
        <p class="onb-count">${ts.length} ${L(ts.length>1?"fonctions":"fonction")}</p></div>
      <div class="onb-pick"><div class="onb-pick-h"><span class="eyebrow">${L("Ce que tu gardes")}</span>${ts.length>1?`<button type="button" class="linkbtn onb-all" data-onball="${g.k}"></button>`:""}</div>
        <div class="onb-list">${ts.map(it).join("")}</div><p class="small muted onb-hint">${L("Touche une ligne pour la garder ou la masquer. Tout reste modifiable dans Réglages.")}</p></div>
    </div></section>`}).join("");
}
const onbSlides=()=>[...document.querySelectorAll("#onbTrack .onb-slide")];
// v43 : diapositive affichée selon son numéro, jamais selon la position de défilement
let onbI=0;const onbIdx=()=>onbI;
function onbStep(){const sl=onbSlides(),i=Math.min(sl.length-1,onbIdx());sl.forEach((x,j)=>{x.classList.toggle("on",j===i);x.inert=j!==i});const ap=sl[i]&&sl[i].dataset.app;if(ap)$("onb").dataset.app=ap;else delete $("onb").dataset.app;
  if(shIsl("onbDots")){try{window.SCIslands.onbDots($("onbDots"),{n:sl.length,cur:i})}catch(e){$("onbDots").innerHTML=sl.map((_,j)=>`<i class="${j===i?"on":""}"></i>`).join("")}}
  else $("onbDots").innerHTML=sl.map((_,j)=>`<i class="${j===i?"on":""}"></i>`).join("");$("onbPrev").style.visibility=i?"visible":"hidden";$("onbNext").hidden=i===sl.length-1}
function onbGoTo(i){const sl=onbSlides();onbI=Math.max(0,Math.min(sl.length-1,i));const t=$("onbTrack");t.scrollLeft=0;t.style.setProperty("--i",onbI);onbStep();const s=sl[onbI];if(s)s.scrollTop=0}
$("onbTrack").addEventListener("scroll",()=>{if($("onbTrack").scrollLeft)$("onbTrack").scrollLeft=0});
$("onbNext").addEventListener("click",()=>onbGoTo(onbIdx()+1));$("onbPrev").addEventListener("click",()=>onbGoTo(onbIdx()-1));
// thème appliqué tout de suite
function onbLook(){const th=data.prefs.theme||"dark";document.querySelectorAll("#onbTheme button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.otheme===th));
  // v36 : les couleurs (ambiances) se choisissent aussi ici
  const pal=data.prefs.palette||"or",dark=document.documentElement.dataset.theme==="dark"||(!document.documentElement.dataset.theme&&matchMedia("(prefers-color-scheme: dark)").matches);
  if(shIsl("onbPal")){try{window.SCIslands.onbPal($("onbPal"),{check:CHECK,i18n:agI18n(),pals:Object.entries(PALETTES).map(([k,a])=>({k,name:a[0],a:dark?a[3]:a[1],b:dark?a[4]:a[2],on:k===pal}))});return}catch(e){reportErr("island onbPal: "+(e&&e.message))}}
  $("onbPal").innerHTML=Object.entries(PALETTES).map(([k,a])=>`<button type="button" class="pal" data-opal="${k}" aria-pressed="${k===pal}"><span class="pal-dot" style="--pa:${dark?a[3]:a[1]};--pb:${dark?a[4]:a[2]}">${k===pal?CHECK:""}</span><span class="pal-n">${L(a[0])}</span></button>`).join("")}
$("onbPal").addEventListener("click",e=>{const b=e.target.closest("[data-opal]");if(!b)return;data.prefs.palette=b.dataset.opal;applyLook();onbLook()});
$("onbTheme").addEventListener("click",e=>{const b=e.target.closest("[data-otheme]");if(!b)return;data.prefs.theme=b.dataset.otheme;applyLook();onbLook()});
$("onbGroups").addEventListener("change",e=>{const c=e.target.closest("[data-onbk]");if(!c)return;onbSel[c.dataset.onbk]=c.checked;
  if(onbIsl()&&Object.keys($("onbGroups")).some(x=>x.startsWith("__reactContainer"))){onbRenderGroups();onbStep()} // React redessine (classe « off », « Tout cocher »), puis la diapositive affichée est remise
  const card=c.closest(".onb-it");card.classList.toggle("off",!c.checked);card.classList.remove("bump");void card.offsetWidth;card.classList.add("bump");if(navigator.vibrate)navigator.vibrate(8)});
// v36 : « Tout décocher » / « Tout cocher » sur chaque diapositive de modules
function onbAllLbl(){if(onbIsl())return;document.querySelectorAll("#onbGroups [data-onball]").forEach(b=>{const ks=[...b.closest(".onb-slide").querySelectorAll("[data-onbk]")];
  b.textContent=L(ks.some(c=>c.checked)?"Tout décocher":"Tout cocher")})}
$("onbGroups").addEventListener("click",e=>{const b=e.target.closest("[data-onball]");if(!b)return;const ks=[...b.closest(".onb-slide").querySelectorAll("[data-onbk]")],on=!ks.some(c=>c.checked);
  ks.forEach(c=>{c.checked=on;onbSel[c.dataset.onbk]=on;c.closest(".onb-it").classList.toggle("off",!on)});onbAllLbl();if(onbIsl()){onbRenderGroups();onbStep()}});
$("onbGroups").addEventListener("change",()=>setTimeout(onbAllLbl));
$("onbLang").addEventListener("click",e=>{const b=e.target.closest("[data-lang]");if(!b||b.dataset.lang===LANG)return;data.prefs.onbPending=true;setLang(b.dataset.lang)});
function onbFinish(){
  if(!Object.values(onbSel).some(Boolean)){toast("Garde au moins un onglet");return}
  Object.assign(data.prefs.tabs,onbSel);data.prefs.onboarded=true;delete data.prefs.onbPending;save();
  $("onb").hidden=true;document.body.style.overflow="";applyTabs();renderHomeSel();
  show("home");
}
$("onbGo").addEventListener("click",onbFinish);$("onbSkip").addEventListener("click",onbFinish);
$("replayOnb").addEventListener("click",openOnb);

/* ---------- proposition des notifications (v27) : une fois par appareil ---------- */
function maybeAskNotif(){if(!session||isTrial()||data.ui.notifAsked||!$("onb").hidden)return;
  const can=pushOK();if(can&&(Notification.permission!=="default"))return;
  if(!can&&!(isIOS&&!standalone()))return; // navigateur sans notifications : rien à proposer
  $("naTitle").textContent=L("Ne rate plus rien");
  $("naText").textContent=L(can?"Active les notifications : Sid'Compagnon te prévient avant tes rendez-vous, tes cours et tes échéances. Tu choisis quand, dans Agenda ou Réglages."
    :"Pour recevoir des rappels avant tes rendez-vous et tes cours, installe d'abord Sid'Compagnon sur ton écran d'accueil, puis ouvre-le depuis son icône.");
  $("naYes").textContent=L(can?"Activer les notifications":"Voir comment l'installer");$("notifAsk").hidden=false}
const naDone=()=>{data.ui.notifAsked=Date.now();saveUI();$("notifAsk").hidden=true};
$("naYes").addEventListener("click",async e=>{if(pushOK()){await notifToggle(e.currentTarget);naDone()}else{naDone();show("app")}});
$("naNo").addEventListener("click",naDone);
/* ---------- v29 : quand une fenêtre (feuille) est ouverte, la page derrière est figée ---------- */
// sur iPhone, overflow:hidden ne suffit pas : on fige le corps de la page à sa position et on la rétablit à la fermeture
let lockY=0;
function syncScrollLock(){const open=[...document.querySelectorAll(".sheet-bg")].some(x=>!x.hidden),on=document.documentElement.classList.contains("modal-open");
  if(open&&!on){lockY=window.scrollY;document.body.style.top=`-${lockY}px`;document.documentElement.classList.add("modal-open")}
  else if(!open&&on){document.documentElement.classList.remove("modal-open");document.body.style.top="";window.scrollTo(0,lockY)}}
{const mo=new MutationObserver(syncScrollLock);document.querySelectorAll(".sheet-bg").forEach(x=>mo.observe(x,{attributes:true,attributeFilter:["hidden"]}))}
// v35 : fenêtres accessibles : annoncées comme fenêtres, le focus y entre (et y reste au clavier), revient où il était à la fermeture, Échap ferme
// v36 : sur iPhone, quand le clavier s'ouvre, la fenêtre suit la partie visible de l'écran (sinon les touchers tombent à côté)
let kbUser=false;addEventListener("keydown",e=>{if(e.key==="Tab")kbUser=true},true);addEventListener("pointerdown",()=>{kbUser=false},true);
// v44.4 : pendant la saisie (clavier ouvert), la barre du bas est masquée (html.kb-open) ; à la fermeture du clavier, iOS est forcé
// à se recaler (sinon les éléments « fixes » peuvent rester à la hauteur du clavier). v44.5 : la barre n'utilise plus --vvt/--vvh.
if(window.visualViewport){const vv=visualViewport,de=document.documentElement,st=de.style,maxH={};
  const editing=()=>{const a=document.activeElement;return !!a&&(a.isContentEditable||a.tagName==="TEXTAREA"||(a.tagName==="INPUT"&&!/^(button|checkbox|radio|range|color|file|submit|reset|image)$/.test(a.type)))};
  const f=()=>{st.setProperty("--vvh",vv.height+"px");st.setProperty("--vvt",vv.offsetTop+"px");
    const o=innerWidth>innerHeight?"l":"p";if(!editing()||!maxH[o])maxH[o]=Math.max(maxH[o]||0,vv.height*vv.scale);
    de.classList.toggle("kb-open",editing()&&vv.height*vv.scale<maxH[o]-120)};
  vv.addEventListener("resize",f);vv.addEventListener("scroll",f);addEventListener("orientationchange",()=>{for(const k in maxH)delete maxH[k];setTimeout(f,400)});
  addEventListener("focusin",()=>setTimeout(f,350));
  addEventListener("focusout",()=>setTimeout(()=>{f();if(!editing()&&!de.classList.contains("modal-open"))window.scrollTo(window.scrollX,window.scrollY)},350));f()}
{const sheets=[...document.querySelectorAll(".sheet-bg")],FOC='a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])';
  const vis=el=>!!(el.offsetWidth||el.offsetHeight||el.getClientRects().length);
  const top=()=>sheets.filter(x=>!x.hidden).pop()||null;
  sheets.forEach(bg=>{const d=bg.querySelector(".sheet")||bg;d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.tabIndex=-1;
    const t=d.querySelector(".sheet-head b,.na-t");if(t){if(!t.id)t.id=bg.id+"-t";d.setAttribute("aria-labelledby",t.id)}
    new MutationObserver(()=>{
      if(!bg.hidden){if(!bg._back)bg._back=document.activeElement;setTimeout(()=>{if(bg.hidden||!kbUser||d.contains(document.activeElement))return;
        d.focus({preventScroll:true})},60)} // la fenêtre elle-même (pas un champ : le clavier de l'iPhone ne s'ouvre pas tout seul)
      else{const b=bg._back;bg._back=null;if(b&&document.contains(b)&&!top())try{b.focus({preventScroll:true})}catch(e){}}
    }).observe(bg,{attributes:true,attributeFilter:["hidden"]})});
  window.addEventListener("keydown",e=>{const bg=top();if(!bg)return;
    if(e.key==="Escape"){e.preventDefault();e.stopPropagation();const c=bg.querySelector(".sheet-head .x,[data-esc]");if(c)c.click();else bg.hidden=true;return}
    if(e.key==="Tab"){const f=[...bg.querySelectorAll(FOC)].filter(vis);if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(!bg.contains(document.activeElement)){e.preventDefault();a.focus();return}
      if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}},true)}
// Fondu fonctionnel : il indique uniquement les commandes restant hors du cadre.
{const rows=[...document.querySelectorAll('[data-elan-scroll]')];let frame=0;
 const update=()=>{frame=0;rows.forEach(e=>{const max=e.scrollWidth-e.clientWidth;e.classList.toggle('scroll-more-start',max>1&&e.scrollLeft>1);e.classList.toggle('scroll-more-end',max>1&&e.scrollLeft<max-1)})};
 const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
 rows.forEach(e=>{e.addEventListener('scroll',schedule,{passive:true});new MutationObserver(schedule).observe(e,{childList:true,subtree:true,characterData:true});if(window.ResizeObserver)new ResizeObserver(schedule).observe(e)});
 addEventListener('resize',schedule);document.fonts.ready.then(schedule);schedule();}

/* ---------- démarrage ---------- */
hydrateIcons();document.querySelectorAll(".onb-floats [data-fn]").forEach(e=>e.innerHTML=ICON(e.dataset.fn));
document.addEventListener("focusin",e=>{if(e.target.matches&&e.target.matches('input[list="typeList"]'))typeChipsFor(e.target)});
typeChipsFor($("fCat"));typeChipsFor($("eCat"));
if(LANG==="en")startTranslate();
recoveryFromHash();
if(ephExpired){
  // l'app a été fermée sans « Rester connecté » : on envoie les dernières modifs puis on déconnecte
  document.body.classList.add("locked");
  Promise.race([push(),new Promise(r=>setTimeout(r,4000))]).catch(()=>{}).finally(()=>endSession("",false));
}else if(!session){
  document.body.classList.add("locked");$("auth").hidden=false;
  $("aEmail").value=ls.get(LAST_KEY)||"";
  // v34 : nouveau visiteur → « Créer un compte » en premier ; on montre ce que fait l'app
  setMode(ls.get(LAST_KEY)&&!ls.get("sidnote-trial-carry")?"login":"signup");authWait();
  renderAuthFeats();
  $("aTrial").addEventListener("click",startTrial);if(ls.get("sidnote-trial-carry")){$("aTrial").textContent=L("Revenir à l'essai");$("authSub").textContent=L("Crée ton compte : les données de ton essai seront reprises.")}
  if(!CONFIGURED){$("authSub").textContent="L'app n'est pas encore reliée à son serveur.";}
  try{const m=sessionStorage.getItem("sidnote-msg");if(m){$("aErr").textContent=m;$("aErr").hidden=false;sessionStorage.removeItem("sidnote-msg")}}catch(e){}
}else{
  // anciens utilisateurs : pas de présentation, ils connaissent déjà l'app
  if(!data.prefs.onboarded&&(data.todos.length||data.tasks.length||(data.muscu&&data.muscu.sessions.length)||(data.pomo&&Object.keys(data.pomo.log||{}).length))){data.prefs.onboarded=true;save()}
  msClockMigrate();
  renderAccount();
  icalLoadCache();renderCals();
  renderAll();applyTabs();icalState();icalFetch(false);renderHomeSel();
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)icalFetch(false)});
  // v32 : page d'ouverture choisie dans Réglages (« Aujourd'hui » par défaut, ou la dernière page ouverte)
  // v36 : un ancien choix caché (d'avant la v32) ne doit plus faire ouvrir l'app ailleurs qu'Aujourd'hui : on repart d'Aujourd'hui une fois
  if(!data.prefs.homeV){data.prefs.home="home";data.prefs.homeV=1;save()}
  // v43 : toujours Aujourd'hui, en haut (demande de Sid) ; l'ancien réglage « Page d'accueil » est gardé dans les données mais n'est plus proposé
  show("home");introReady=true;bootTop();[120,500,1200,2600].forEach(t=>setTimeout(bootTop,t));
  try{document.fonts&&document.fonts.ready.then(bootTop)}catch(e){}
  addEventListener("pageshow",e=>{if(e.persisted){bootFresh=true;bootTop()}});
  if(ls.get("sidnote-join")&&!isTrial())show("lists"); // v37 : arrivé par un lien d'invitation à une liste partagée
  if(!data.prefs.onboarded)openOnb();
  // e-mail et fonctions réservées relus au lancement (un accès ouvert ou retiré s'applique sans se reconnecter)
  if(!isTrial())token().then(t=>api("/auth/v1/user",{token:t})).then(u=>{if(!u||!session)return;if(u.email)session.email=u.email;const f=userFeat(u)||[],ch=String(f)!==String(session.feat||[]);
    session.feat=f;ls.set(SESSION_KEY,session);renderAccount();if(ch){applySoon();applyTabs();renderAll()}}).catch(()=>{});
  setSync();pull();if(!isTrial()){renderNotif();refreshSub();notesPhotosPending()}
  window.addEventListener("online",()=>{setSync();push();pull()});
  window.addEventListener("offline",setSync);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)pull();else if(session&&session.eph&&cache&&cache.dirty){clearTimeout(pushTimer);push()}});
}
document.addEventListener("visibilitychange",()=>{if(!document.hidden){renderPlan();renderStats()}});

if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
// une nouvelle version est en ligne (CACHE de sw.js) → l'app se recharge toute seule au retour, si rien n'est en cours
// (sinon un iPhone garde l'ancien programme en mémoire tant que l'app n'est pas fermée complètement)
const BUILD="sidnote-v90";
async function updCheck(){try{const t=await (await fetch("sw.js",{cache:"no-store"})).text(),m=/CACHE = "([^"]+)"/.exec(t);
  if(!m||m[1]===BUILD)return;const busy=document.querySelector(".sheet-bg:not([hidden])")||document.body.classList.contains("note-full")||(P&&P.run)||nuBusy||
    (document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))||document.activeElement?.isContentEditable;
  if(busy||sessionStorage.getItem("sidnote-upd")===m[1])return; // une seule fois par version : jamais de boucle
  sessionStorage.setItem("sidnote-upd",m[1]);if(data&&cache&&cache.dirty)await push().catch(()=>{});location.reload()}catch(e){}}
if(!window.__noIntro)setTimeout(updCheck,3000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)updCheck()});
setInterval(()=>{if(!document.hidden&&!window.__noIntro)updCheck()},20*60e3); // v44.6 : un onglet resté ouvert (ordinateur) se met aussi à jour
