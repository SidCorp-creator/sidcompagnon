// v92 (choix A de Sid) : une note est UNE feuille continue, qui s'arrête juste après le texte.
// Le début de chaque page suivante (format A4) est marqué par un trait pointillé « page N », placé entre deux lignes,
// jamais au travers d'une ligne ; il ne fait pas partie du texte de la note. Plus de vide entre des feuilles séparées.
// (v85 : une feuille par page, « 1 / N » en bas, vide de 76 px entre deux feuilles.)
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
// CSP stricte (script-src 'self') : waitForFunction doit évaluer une chaîne dès qu'il attend ; on interroge la page à intervalles (comme nutrition-v85)
const until=async(page,fn,arg)=>{for(let i=0;i<150;i++){if(await page.evaluate(fn,arg))return;await page.waitForTimeout(100)}throw Error('Attente dépassée')};
const measure=()=>{const sheets=[...document.querySelectorAll('.note-sheet')],s=sheets[0].getBoundingClientRect(),b=$('noteBody').getBoundingClientRect();
  const texts=[];const w=document.createTreeWalker($('noteBody'),NodeFilter.SHOW_TEXT);let t;while(t=w.nextNode()){const g=document.createRange();g.selectNodeContents(t);for(const r of g.getClientRects())if(r.width)texts.push([r.top,r.bottom,r.left,r.right])}
  const marks=[...document.querySelectorAll('.note-break')].map(m=>{const sp=m.querySelector('span'),q=sp&&sp.getBoundingClientRect();return {y:m.getBoundingClientRect().top,label:m.textContent,box:q&&[q.top,q.bottom,q.left,q.right]}});
  return {n:Number($('notePages').dataset.pages),sheets:sheets.length,top:s.top,bottom:s.bottom,bodyBottom:b.bottom,pad:parseFloat(getComputedStyle($('noteBody')).paddingBottom),texts,marks,
    hidden:$('notePageSheets').getAttribute('aria-hidden'),shadow:getComputedStyle(sheets[0]).boxShadow,overflow:document.documentElement.scrollWidth>innerWidth+1}};
(async()=>{const browser=await chromium.launch();try{
 const p=await browser.newPage({viewport:{width:390,height:844}});const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.__noIntro=true});await p.goto('http://localhost:'+(process.env.SID_SITE_PORT||8766));
 await p.fill('#aName','Pages');await p.fill('#aEmail',`pages-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
 const long='<h2>Titre</h2>'+Array.from({length:40},(_,i)=>`<p>Paragraphe ${i+1}. `+'Texte de la note. '.repeat(12)+'</p>').join('')+'<ul><li>Puce</li></ul>';
 await p.evaluate(h=>{show('notes');const n={id:'long',title:'Longue',body:'',html:h,upd:Date.now()};NT().push(n);openNote(n.id)},long);
 for(const [w,h] of [[390,844],[320,600],[1280,844]]){
  await p.setViewportSize({width:w,height:h});await until(p,()=>Number($('notePages').dataset.pages)>1&&document.querySelectorAll('.note-break').length>0);await p.waitForTimeout(150);
  const m=await p.evaluate(measure);
  assert.equal(m.sheets,1,w+' : une seule feuille');assert.equal(m.hidden,'true','repères décoratifs, hors lecture d\'écran');assert.equal(m.shadow,'none','pas d\'ombre décorative (charte)');
  assert.ok(!m.overflow,w+' : pas de débordement horizontal');
  const last=Math.max(...m.texts.map(x=>x[1]));assert.ok(m.bottom-last<=m.pad+40,w+' : la feuille s\'arrête juste après le texte ('+Math.round(m.bottom-last)+' px)');
  for(const [a,z] of m.texts)assert.ok(a>=m.top&&z<=m.bottom,w+' : chaque ligne est dans la feuille');
  assert.ok(m.marks.length<=m.n-1&&m.marks.filter(k=>k.label).length>=1,w+' : repères de page présents');let prev=0;
  for(const k of m.marks){if(k.label){const n=+k.label.replace('page ','');assert.match(k.label,/^page \d+$/);assert.ok(n>prev,'numéros croissants');prev=n;
    const [bt,bb,bl,br]=k.box;for(const [a,z,l,r] of m.texts)assert.ok(bb<=a+1||bt>=z-1||br<=l||bl>=r,w+` : l'étiquette « ${k.label} » ne recouvre aucun texte`)}
   for(const [a,z] of m.texts)assert.ok(!(k.y>a+1&&k.y<z-1),w+' : le trait ne coupe aucune ligne')}
  // les pages font environ la proportion A4 de la feuille
  {const width=await p.evaluate(()=>$('notePages').clientWidth),first=m.marks[0].y-m.top;assert.ok(first<=width*Math.SQRT2+30&&first>=width*Math.SQRT2*0.75,w+' : premier repère vers une page A4 ('+Math.round(first)+')')}
 }
 await p.setViewportSize({width:390,height:844});
 assert.doesNotMatch(await p.evaluate(()=>rtText($('noteBody'))+noteView(noteFind('long')).body),/page \d/,'le repère ne fait pas partie du texte de la note');
 // écrire en bas : le curseur reste visible, la feuille grandit avec le texte
 const before=await p.evaluate(()=>document.querySelector('.note-sheet').getBoundingClientRect().height);
 await p.focus('#noteBody');await p.keyboard.press('Control+End');for(let i=0;i<6;i++){await p.keyboard.press('Enter');await p.keyboard.insertText('Nouvelle ligne '+i)}
 await p.waitForTimeout(150);
 const after=await p.evaluate(()=>({h:document.querySelector('.note-sheet').getBoundingClientRect().height,caret:getSelection().getRangeAt(0).getBoundingClientRect().bottom,lim:Math.min(innerHeight,visualViewport.offsetTop+visualViewport.height)}));
 assert.ok(after.h>before+100,'la feuille grandit');assert.ok(after.caret<=after.lim,'curseur visible');
 // une note courte : une feuille, aucun repère ; supprimer du texte retire les repères
 await p.evaluate(()=>{$('noteBody').innerHTML='<p>Courte</p>';noteInput()});await until(p,()=>document.querySelectorAll('.note-break').length===0&&$('notePages').dataset.pages==='1');
 // longue note sans paragraphes (un seul bloc) : trait entre deux lignes, sans étiquette, jamais deux repères au même endroit
 await p.evaluate(()=>{$('noteBody').innerHTML='<p>'+'Bloc continu sans retour. '.repeat(900)+'</p>';noteInput()});await until(p,()=>document.querySelectorAll('.note-break').length>0);
 {const m=await p.evaluate(measure);const ys=m.marks.map(k=>k.y);assert.equal(new Set(ys).size,ys.length,'pas de repères superposés');for(const k of m.marks)for(const [a,z] of m.texts)assert.ok(!(k.y>a+1&&k.y<z-1),'bloc continu : le trait passe entre deux lignes')}
 await p.screenshot({path:'tests/out/v92-pages.png'});assert.deepEqual(errors,[]);console.log('notes-pages OK (feuille continue, repères de page, 390/320/1280)');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
