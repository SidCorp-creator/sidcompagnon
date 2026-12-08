// v92 : Annuler / Rétablir dans l'éditeur de notes (demande de Sid, « comme dans Word »).
// Vérifie : boutons toujours visibles et grisés quand il n'y a rien à annuler ; frappe, mise en forme, liste,
// collage, case à cocher et dictée annulables, plusieurs fois d'affilée ; Rétablir ; Ctrl+Z / Ctrl+Maj+Z / Ctrl+Y ;
// la note enregistrée suit l'annulation (synchro) ; historique remis à zéro en changeant de note ; FR et EN.
// En anglais, « Bonjour » doit rester « Bonjour » : le texte d'une note n'est jamais traduit (bogue corrigé en v92).
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
const port=process.env.SID_SITE_PORT||8766;
(async()=>{const browser=await chromium.launch();try{
 for(const [lang,w] of [['fr',390],['en',1280]]){
  const c=await browser.newContext({viewport:{width:w,height:844},locale:lang==='fr'?'fr-BE':'en-GB'});
  await c.addInitScript(l=>{window.__noIntro=true;localStorage.setItem('sidnote-lang',JSON.stringify(l))},lang);
  const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://localhost:'+port);
  await p.fill('#aName','Annuler');await p.fill('#aEmail',`annuler-${lang}-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
  if(await p.isVisible('#notifAsk'))await p.click('#naNo');
  await p.evaluate(()=>{show('notes');NT().push({id:'a',title:'A',body:'Bonjour',html:'<div dir="auto">Bonjour</div>',upd:Date.now()},{id:'b',title:'B',body:'Autre',html:'<div dir="auto">Autre</div>',upd:Date.now()});openNote('a')});
  const st=()=>p.evaluate(()=>({html:$('noteBody').innerHTML,saved:noteFind('a').html,u:$('rtUndo').disabled,r:$('rtRedo').disabled}));
  const lbl=await p.evaluate(()=>[$('rtUndo').getAttribute('aria-label'),$('rtRedo').getAttribute('aria-label')]);
  assert.deepEqual(lbl,lang==='fr'?['Annuler la dernière action',"Rétablir l'action annulée"]:['Undo last action','Redo'],'libellés '+lang);
  assert.ok(await p.isVisible('#rtUndo')&&await p.isVisible('#rtRedo'),'flèches visibles dans la barre');
  let s=await st();assert.ok(s.u&&s.r,'rien à annuler à l\'ouverture : grisés');
  // 1. frappe : une suite de lettres = un pas
  await p.click('#noteBody');await p.keyboard.press('End');await p.keyboard.type(' le monde',{delay:20});
  s=await st();assert.match(s.html,/Bonjour le monde/);assert.ok(!s.u&&s.r,'Annuler actif après frappe');
  // 2. pause puis gras sur une sélection
  await p.waitForTimeout(1100);await p.keyboard.down('Shift');for(let i=0;i<5;i++)await p.keyboard.press('ArrowLeft');await p.keyboard.up('Shift');
  await p.click('#rtBar [data-rt="bold"]');assert.match((await st()).html,/<b>monde<\/b>/);
  // 3. liste à puces
  await p.evaluate(()=>rtCmd('ul'));assert.match((await st()).html,/<ul>/);
  // 4. collage
  await p.keyboard.press('End');await p.evaluate(()=>{const d=new DataTransfer();d.setData('text/plain','collé');$('noteBody').dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))});
  assert.match((await st()).html,/collé/);
  // annuler 3 fois d'affilée (bouton) : collage, liste, gras
  await p.click('#rtUndo');s=await st();assert.doesNotMatch(s.html,/collé/);assert.ok(!s.r,'Rétablir actif');
  await p.click('#rtUndo');assert.doesNotMatch((await st()).html,/<ul>/);
  await p.click('#rtUndo');s=await st();assert.doesNotMatch(s.html,/<b>/);assert.match(s.html,/Bonjour le monde/);
  // la note enregistrée suit (sauvegarde différée)
  await p.waitForFunction(()=>!/<b>/.test(noteFind('a').html||''));
  // Rétablir puis Ctrl+Z / Ctrl+Maj+Z / Ctrl+Y
  await p.click('#rtRedo');assert.match((await st()).html,/<b>monde<\/b>/);
  await p.focus('#noteBody');await p.keyboard.press('Control+z');assert.doesNotMatch((await st()).html,/<b>/);
  await p.keyboard.press('Control+Shift+z');assert.match((await st()).html,/<b>/);
  await p.keyboard.press('Control+z');await p.keyboard.press('Control+y');assert.match((await st()).html,/<b>/);
  // jusqu'au début : la frappe disparaît, puis grisé
  for(let i=0;i<10;i++)await p.keyboard.press('Control+z');
  s=await st();assert.match(s.html,/^<div dir="auto">Bonjour<\/div>$/);assert.ok(s.u&&!s.r,'plus rien à annuler : grisé');
  await p.waitForFunction(()=>noteFind('a').html==='<div dir="auto">Bonjour</div>');
  // nouvelle action après des annulations : Rétablir est vidé
  await p.keyboard.press('End');await p.keyboard.type('!');s=await st();assert.ok(s.r,'Rétablir vidé après une nouvelle frappe');
  // 5. case à cocher (modification hors execCommand) et dictée simulée
  await p.evaluate(()=>{rtCmd('chk')});await p.waitForTimeout(50);
  const li=p.locator('#noteBody ul.chk>li').first();const bx=await li.boundingBox();await p.mouse.click(bx.x+1,bx.y+5);
  assert.equal(await p.evaluate(()=>$('noteBody').querySelector('ul.chk>li').getAttribute('data-c')),'1');
  await p.click('#rtUndo');assert.equal(await p.evaluate(()=>$('noteBody').querySelector('ul.chk>li').getAttribute('data-c')),'0','cocher est annulable');
  await p.evaluate(()=>{const sp=document.createElement('span');$('noteBody').append(sp);rtHistDict();sp.textContent='dic';rtHistKind='dict';noteInput();sp.textContent='dictée complète';rtHistKind='dict';noteInput();sp.replaceWith(...sp.childNodes);rtHistKind='dict';noteInput()});
  assert.match((await st()).html,/dictée complète/);await p.click('#rtUndo');assert.doesNotMatch((await st()).html,/dic/,'la dictée part en un seul pas');
  // modification venue d'un autre appareil (note non en cours de saisie) : Annuler ne doit jamais remettre l'ancienne version
  await p.keyboard.type(' local');await p.evaluate(()=>{$('noteBody').blur();const n=noteFind('a');n.html='<div dir="auto">Version distante</div>';n.upd=Date.now();renderNotes()});
  s=await st();assert.match(s.html,/Version distante/);assert.ok(s.u,'après une mise à jour distante : rien à annuler');
  await p.evaluate(()=>rtCmd('undo'));assert.match((await st()).html,/Version distante/);
  // changer de note : historique propre à chaque note
  await p.evaluate(()=>{$('noteBody').blur();noteOpenId=null;renderNotes();openNote('b')});await p.waitForTimeout(50);
  s=await p.evaluate(()=>({u:$('rtUndo').disabled,html:$('noteBody').innerHTML}));assert.ok(s.u,'autre note : rien à annuler');assert.match(s.html,/Autre/);
  await p.focus('#noteBody');await p.keyboard.press('Control+z');assert.match(await p.evaluate(()=>$('noteBody').innerHTML),/Autre/);
  assert.deepEqual(errors,[]);console.log('ok '+lang+' : Annuler/Rétablir (frappe, gras, liste, collage, case, dictée), Ctrl+Z/Maj+Z/Y, grisé, sauvegarde, par note');
  await c.close()}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
