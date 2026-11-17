// v87 : feuille de temps (Sid'Note → Temps). Parcours complet dans l'app : projet, démarrer / arrêter, historique,
// ajout à la main, correction, suppression annulable, chrono oublié, Focus rattaché à un projet, partage, anglais.
// Smartphone (390, 320) et ordinateur (1280), clair et sombre, version React et version de secours.
// Faux Supabase : tests/serve.js (SID_SITE_PORT). Captures : tests/out/v87-temps-*.png.
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
const port=process.env.SID_SITE_PORT||8766,shots=process.env.TEMPS_SHOTS||'tests/out';
const H=3600e3,BASE=new Date('2026-11-17T09:00:00').getTime();
(async()=>{const browser=await chromium.launch();try{
 for(const [w,h,theme,fallback,lang] of [[390,844,'light',false,'fr'],[390,844,'dark',false,'fr'],[1280,800,'light',false,'fr'],[1280,800,'dark',true,'fr'],[320,640,'dark',false,'fr'],[390,844,'light',false,'en']]){
  const tag=`${w}-${theme}-${fallback?'secours':'react'}-${lang}`;
  const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:w<1000}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.clock.setFixedTime(new Date(BASE));
  await p.addInitScript(({fallback,lang})=>{window.__noIntro=true;window.__noIslands=fallback;localStorage.setItem('sidnote-lang',JSON.stringify(lang))},{fallback,lang});
  await p.goto('http://localhost:'+port);
  await p.fill('#aName','Temps');await p.fill('#aEmail',`temps-${tag}-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
  await p.evaluate(t=>{data.prefs.theme=t;applyLook();show('notes')},theme);
  // l'onglet Temps est dans la barre de Sid'Note, à côté de Notes et Focus
  const tabs=await p.evaluate(()=>[...document.querySelectorAll('#navIn [data-go]')].map(b=>b.dataset.go));
  assert.ok(tabs.includes('time')&&tabs.includes('notes')&&tabs.includes('pomo'),'onglet Temps dans Sid\'Note : '+tabs);
  await p.locator('[data-go="time"]:visible').first().click();await p.waitForSelector('#v-time:not([hidden])');
  assert.match(await p.textContent('#tmList'),lang==='en'?/Create your first project/:/Crée ton premier projet/,'liste vide expliquée');
  // créer deux projets
  for(const n of ['Stage','Mémoire']){await p.fill('#tmNewIn',n);await p.click('#tmNewForm button[type=submit]')}
  assert.deepEqual(await p.evaluate(()=>TP().map(x=>x.name)),['Stage','Mémoire']);assert.equal(await p.inputValue('#tmNewIn'),'');
  // démarrer « Stage », 1 h 25 plus tard l'horloge avance sans redessiner
  const stageId=await p.evaluate(()=>TP().find(x=>x.name==='Stage').id),memId=await p.evaluate(()=>TP().find(x=>x.name==='Mémoire').id);
  await p.click(`[data-tmstart="${stageId}"]`);
  assert.equal(await p.evaluate(()=>TR()&&TR().proj),stageId);
  await p.clock.setFixedTime(new Date(BASE+85*60000));await p.evaluate(()=>renderTime());
  assert.match(await p.textContent('#tmClock'),/^1:25:0\d$/);
  assert.match(await p.textContent('#vhead'),lang==='en'?/Today · 1 h 25/:/Aujourd'hui · 1 h 25/,'bandeau : temps du jour');
  if(w===390&&lang==='fr')await p.screenshot({path:`${shots}/v87-temps-${tag}-en-cours.png`});
  // démarrer « Mémoire » arrête « Stage » (un seul chrono) et enregistre la session
  await p.click(`[data-tmstart="${memId}"]`);
  assert.equal(await p.evaluate(()=>TL().length),1);assert.equal(await p.evaluate(()=>tmDur(TL()[0])),85*60000);
  await p.clock.setFixedTime(new Date(BASE+115*60000));await p.click('#tmRunBox [data-tmstop]');
  assert.equal(await p.evaluate(()=>TR()),null);assert.equal(await p.evaluate(()=>TL().length),2);assert.equal(await p.evaluate(()=>data.timeRun.upd>0&&data.timeRun.proj===null),true,'arrêt gardé avec upd');
  // ajouter du temps à la main dans « Stage » (oubli d'hier 14:00 → 16:30)
  await p.click(`[data-tmopen="${stageId}"]`);await p.waitForSelector('.tm-ptitle');
  await p.click('[data-tmadd]');await p.waitForSelector('#tmSheet:not([hidden])');
  assert.equal(await p.inputValue('#tmSProj'),stageId,'projet ouvert pré-choisi');
  await p.fill('#tmSDay','2026-11-16');await p.fill('#tmSFrom','14:00');await p.fill('#tmSTo','16:30');await p.click('#tmSSave');
  assert.equal(await p.isHidden('#tmSheet'),true);
  const man=await p.evaluate(()=>TL().find(s=>s.manual));assert.ok(man&&man.end-man.start===2.5*H,'session manuelle de 2 h 30');
  assert.match(await p.textContent('#tmBody'),lang==='en'?/added by hand/:/ajoutée à la main/);
  // erreur claire : fin dans le futur
  await p.click('[data-tmadd]');await p.fill('#tmSDay','2026-11-17');await p.fill('#tmSFrom','10:00');await p.fill('#tmSTo','23:00');await p.click('#tmSSave');
  assert.equal(await p.isVisible('#tmSErr'),true);await p.click('#tmSClose');
  // totaux : semaine = 1 h 25 + 2 h 30 (lundi 16 et mardi 17 nov. dans la même semaine)
  const stats=await p.locator('.tm-stats b').allTextContents();assert.equal(stats[0],'3 h 55');assert.equal(stats[2],'3 h 55');
  if(w!==320&&lang==='fr')await p.screenshot({path:`${shots}/v87-temps-${tag}-projet.png`,fullPage:true});
  // corriger une session : 09:00 → 10:00 au lieu de 10:25
  const first=await p.evaluate(()=>TL().find(s=>!s.manual&&TP().find(x=>x.id===s.proj).name==='Stage').id);
  await p.click(`[data-tmedit="${first}"]`);await p.waitForSelector('#tmSheet:not([hidden])');assert.equal(await p.isVisible('#tmSDel'),true);
  await p.fill('#tmSTo','10:00');await p.click('#tmSSave');assert.equal(await p.evaluate(id=>tmDur(TL().find(s=>s.id===id)),first),H);
  // supprimer puis annuler
  await p.click(`[data-tmedit="${first}"]`);await p.click('#tmSDel');assert.equal(await p.evaluate(id=>TL().some(s=>s.id===id),first),false);
  await p.locator('#toast button').click();assert.equal(await p.evaluate(id=>TL().some(s=>s.id===id),first),true,'Annuler rend la session');
  // chrono oublié : démarré à 18:00, on revient le lendemain à 07:00
  await p.click('[data-tmback]');await p.clock.setFixedTime(new Date(BASE+9*H));await p.click(`[data-tmstart="${memId}"]`);
  await p.clock.setFixedTime(new Date(BASE+22*H));await p.evaluate(()=>{show('notes');show('time')});
  await p.waitForSelector('#tmLateSheet:not([hidden])');
  if(w===390&&lang==='fr'&&theme==='light')await p.screenshot({path:`${shots}/v87-temps-${tag}-oubli.png`});
  await p.fill('#tmLateDay','2026-11-17');await p.fill('#tmLateAt','20:15');await p.click('#tmLateSave');
  const late=await p.evaluate(()=>TL().at(-1));assert.equal(late.end-late.start,2.25*H,'arrêt corrigé à 20:15');assert.equal(await p.evaluate(()=>TR()),null);
  // Focus rattaché à un projet : 25 min de travail comptées dans « Stage », une seule fois
  await p.evaluate(id=>{show('pomo');$('pomoProj').value=id;$('pomoProj').dispatchEvent(new Event('change'))},stageId);
  assert.equal(await p.isVisible('#pomoProjRow'),true);assert.equal(await p.evaluate(()=>data.pomo.cfg.proj),stageId);
  await p.evaluate(()=>{P.cfg.total=25;P.cfg.work=25;startPomo()});await p.clock.setFixedTime(new Date(BASE+22*H+26*60000));
  await p.evaluate(()=>{tickPomo();if(P.run)finishPomo(true)});
  const f=await p.evaluate(()=>TL().filter(s=>s.src==='focus'));assert.equal(f.length,1);assert.equal(f[0].proj,stageId);assert.ok(f[0].id.startsWith('f-'));assert.equal(f[0].end-f[0].start,25*60000);
  // partager sans navigator.share : relevé copié
  await p.evaluate(()=>{show('time');Object.defineProperty(navigator,'share',{value:undefined,configurable:true});window.__copied='';navigator.clipboard.writeText=t=>{window.__copied=t;return Promise.resolve()}});
  await p.click(`[data-tmopen="${stageId}"]`);await p.click('[data-tmshare]');await p.waitForTimeout(100);
  assert.match(await p.evaluate(()=>window.__copied),lang==='en'?/Timesheet · Stage[\s\S]*Focus/:/Feuille de temps · Stage[\s\S]*Focus/);
  // archiver : caché de la liste, rien de supprimé, réaffichable
  await p.click('[data-tmmore]');await p.locator('#actList [data-act]').nth(2).click();
  assert.equal(await p.evaluate(()=>tmList().some(x=>x.name==='Stage')),false);assert.ok(await p.evaluate(()=>TL().length)>=4);assert.equal(await p.isVisible('#tmArchived'),true);
  await p.click('#tmArchived');await p.locator('#actList [data-act]').first().click();assert.equal(await p.evaluate(()=>tmList().some(x=>x.name==='Stage')),true);
  if(w!==320&&lang==='fr')await p.screenshot({path:`${shots}/v87-temps-${tag}-liste.png`,fullPage:true});
  if(lang==='en')await p.screenshot({path:`${shots}/v87-temps-${tag}-liste.png`,fullPage:true});
  // mise en page : pas de débordement, cibles ≥ 44 px
  const lay=await p.evaluate(()=>({over:document.documentElement.scrollWidth>innerWidth+1,small:[...document.querySelectorAll('#v-time button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<43.5).map(b=>b.className+':'+b.textContent.trim())}));
  assert.equal(lay.over,false,'aucun débordement horizontal');assert.deepEqual(lay.small,[],'cibles tactiles ≥ 44 px');
  assert.deepEqual(errors,[]);console.log('OK',tag);await ctx.close()}
 console.log('temps OK');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
