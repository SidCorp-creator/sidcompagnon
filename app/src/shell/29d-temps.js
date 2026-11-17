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
