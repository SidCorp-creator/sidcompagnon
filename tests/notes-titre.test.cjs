// v86 : le titre d'une note n'a plus de cadre (« carré noir » pendant la saisie) : fond de la feuille, filet fin dessous, focus visible sans anneau.
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch();try{
 for(const [w,h,theme] of [[390,844,'light'],[390,844,'dark'],[320,640,'light'],[1280,800,'dark']]){
  const p=await browser.newPage({viewport:{width:w,height:h}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{window.__noIntro=true});await p.goto('http://localhost:'+(process.env.SID_SITE_PORT||8766));
  await p.fill('#aName','Titre');await p.fill('#aEmail',`titre-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
  await p.evaluate(t=>{data.prefs.theme=t;applyLook();show('notes');const n={id:'t1',title:'Un titre de note assez long pour passer sur deux lignes au téléphone',body:'',html:'<p>Texte</p>',upd:Date.now()};NT().push(n);openNote(n.id)},theme);
  await p.waitForSelector('.note-sheet');
  const read=()=>p.evaluate(()=>{const e=$('noteTitle'),c=getComputedStyle(e),ink=getComputedStyle(document.documentElement).getPropertyValue('--ink').trim(),probe=document.createElement('i');probe.style.color=ink;document.body.append(probe);const inkRgb=getComputedStyle(probe).color;probe.remove();
   return {bg:c.backgroundColor,top:parseFloat(c.borderTopWidth),left:parseFloat(c.borderLeftWidth),right:parseFloat(c.borderRightWidth),bottom:parseFloat(c.borderBottomWidth),bc:c.borderBottomColor,shadow:c.boxShadow,outline:c.outlineStyle,fs:parseFloat(c.fontSize),inkRgb,over:document.documentElement.scrollWidth>innerWidth}});
  const rest=await read();
  assert.equal(rest.bg,'rgba(0, 0, 0, 0)','le titre garde le fond de la feuille');
  assert.deepEqual([rest.top,rest.left,rest.right],[0,0,0],'aucun cadre autour du titre');assert.equal(rest.bottom,1,'un filet fin sous le titre');
  assert.equal(rest.shadow,'none');assert.ok(rest.fs>=16,'champ ≥ 16 px');assert.equal(rest.over,false,'aucun débordement');
  await p.click('#noteTitle');await p.keyboard.type(' !');const foc=await read();
  assert.deepEqual([foc.top,foc.left,foc.right],[0,0,0],'toujours aucun cadre pendant la saisie');
  assert.equal(foc.bc,foc.inkRgb,'focus visible : le filet passe en --ink');assert.match(foc.shadow,/0px 1px 0px 0px$/,'filet de 2 px au focus, sans anneau');
  assert.equal(foc.bg,'rgba(0, 0, 0, 0)');assert.match(await p.inputValue('#noteTitle'),/ !/);
  // le texte de la note : ni cadre ni anneau non plus
  await p.click('#noteBody');const b=await p.evaluate(()=>{const c=getComputedStyle($('noteBody'));return [c.outlineStyle,c.boxShadow,parseFloat(c.borderTopWidth),c.backgroundColor]});
  assert.deepEqual(b,['none','none',0,'rgba(0, 0, 0, 0)']);
  if(w===390)await p.screenshot({path:`tests/out/v86-titre-${theme}.png`});assert.deepEqual(errors,[]);await p.close()}
 console.log('notes-titre OK');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
