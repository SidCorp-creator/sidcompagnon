// v78 : Sid'Note — « Exporter en PDF » (bouton de l'éditeur, menu « ⋯ », note secrète verrouillée).
// v91 : Sid'Bot retiré (ex-note-sidbot-pdf) ; le bouton Claude de la note ouverte passe la main à Claude (lire_note, id de la note),
// sans jamais envoyer le texte de la note ni une note secrète, et aucun appel à la fonction sidbot.
const {chromium,devices}=require('../app/node_modules/playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const OUT=path.resolve(__dirname,'out');fs.mkdirSync(OUT,{recursive:true});
const BASE=process.env.NOTE_BASE_URL||'http://localhost:8766';
(async()=>{const b=await chromium.launch();const errors=[];
 for(const [lang,vp] of [['fr',{...devices['iPhone 13']}],['en',{viewport:{width:1280,height:900}}]]){
  const c=await b.newContext({...vp,locale:lang==='fr'?'fr-BE':'en-GB',acceptDownloads:true}),p=await c.newPage();p.setDefaultTimeout(8000);
  await c.addInitScript(l=>{window.__noIntro=true;localStorage.setItem('sidnote-lang',JSON.stringify(l))},lang);p.on('pageerror',e=>errors.push(lang+': '+e.message));
  const sent=[];await c.route(/\/functions\/v1\/sidbot/,rt=>{sent.push(rt.request().url());rt.fulfill({status:410,body:'{}'})});
  await p.goto(BASE);await p.fill('#aName','Camille');await p.fill('#aEmail',`np-${Date.now()}-${lang}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');
  await p.waitForSelector('#onb:not([hidden])');await p.click('#onbSkip');if(await p.isVisible('#notifAsk'))await p.click('#naNo');
  await p.evaluate(()=>{NT().push({id:'n1',title:'Courses',body:'pian\nlait',html:'<div><b>pian</b></div><div>lait</div>',createdAt:new Date().toISOString(),upd:1000},
    {id:'n2',title:'Autre',body:'ne pas toucher',createdAt:new Date().toISOString(),upd:1000});save();show('notes');openNote('n1')});await p.waitForTimeout(250);
  // 1) bouton Claude de la note ouverte : message qui nomme la note (titre, id, lire_note), jamais son texte
  assert.match(await p.locator('#noteAppHead [data-app-claude]').innerText(),/Claude/);
  await p.click('#noteAppHead [data-app-claude]');await p.waitForSelector('#ncSheet:not([hidden])');
  const q=await p.locator('#ncBody .ai-prompt').innerText();assert.match(q,lang==='fr'?/^Avec Sid'note/:/^With Sid'note/);assert.match(q,/Courses/);assert.match(q,/n1/);assert.match(q,/lire_note/);assert.doesNotMatch(q,/pian|lait/);
  const go=new URL(await p.getAttribute('#ncGo','href'));assert.equal(go.origin+go.pathname,'https://claude.ai/new');assert.ok(go.searchParams.get('q').includes(q.trim()));
  await p.screenshot({path:path.join(OUT,`note-claude-${lang}.png`)});await p.click('#ncClose');
  // 2) note secrète ouverte : ni son id ni son contenu dans le message
  await p.evaluate(()=>{NT().push({id:'s1',secret:true,vid:'v',iv:'x',ct:'y',createdAt:new Date().toISOString(),upd:1});save();noteOpenId='s1';ncOpen('','note')});
  assert.doesNotMatch(await p.locator('#ncBody .ai-prompt').innerText(),/s1|"ct"/);await p.click('#ncClose');await p.evaluate(()=>{noteOpenId='n1'});
  // 5) export PDF : bouton de l'éditeur
  if(await p.evaluate(()=>typeof notePdf==='function')){
   const [dl]=await Promise.all([p.waitForEvent('download'),p.click('#notePdf')]);const f=await dl.path();const head=fs.readFileSync(f).subarray(0,5).toString();
   assert.equal(head,'%PDF-');assert.match(dl.suggestedFilename(),/\.pdf$/);
   // menu « ⋯ » de la liste
   await p.evaluate(()=>{closeNote&&closeNote();renderNotes()});await p.evaluate(()=>noteActions('n2'));
   const [dl3]=await Promise.all([p.waitForEvent('download'),p.locator('#actSheet button',{hasText:lang==='fr'?'Exporter en PDF':'Export as PDF'}).click()]);assert.match(dl3.suggestedFilename(),/^Autre\.pdf$/);
   // note secrète : confirmation avant export
   await p.evaluate(()=>noteActions('s1'));assert.equal(await p.locator('#actSheet button',{hasText:lang==='fr'?'Exporter en PDF':'Export as PDF'}).count(),0,'note secrète verrouillée : pas d\'export');
   await p.keyboard.press('Escape');
  } else console.log('  (notePdf absent : partie PDF non testée)');
  assert.equal(sent.length,0,'aucun appel à Sid\'Bot');
  await c.close();console.log('OK note → Claude + PDF',lang)}
 await b.close();if(errors.length){console.error(errors.join('\n'));process.exitCode=1}
})().catch(e=>{console.error(e);process.exit(1)});
