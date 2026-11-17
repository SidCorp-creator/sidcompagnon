// v86 : zone de texte posée sur un PDF (retour de Sid : « carré noir »). Fond transparent, contour d'un pixel, encre sombre dans les deux thèmes,
// poignées claires au trait, cibles tactiles de 44 px gardées. Faux Supabase : tests/serve.js (SID_SITE_PORT).
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
const port=process.env.SID_SITE_PORT||8766;
(async()=>{const browser=await chromium.launch();try{
 for(const [w,h,theme,touch] of [[390,844,'light',true],[390,844,'dark',true],[320,640,'dark',true],[1280,800,'light',false],[1280,800,'dark',false]]){
  const ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(()=>{window.__noIntro=true});await p.goto('http://localhost:'+port);
  await p.fill('#aName','Zone');await p.fill('#aEmail',`zone-${w}-${theme}-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
  const bytes=await p.evaluate(t=>{data.prefs.theme=t;applyLook();show('notes');const blocks=[];for(let i=0;i<40;i++)blocks.push({t:'p',runs:[{text:'Ligne de cours numéro '+i+' sur la photosynthèse.'}]});return Array.from(notePdf({title:'Cours',date:'',blocks}))},theme);
  await p.locator('#pdfIn').setInputFiles({name:'Cours.pdf',mimeType:'application/pdf',buffer:Buffer.from(bytes)});
  await p.waitForSelector('#pvBody .pv-tl span',{timeout:15000});await p.click('[data-pvt=text]');
  const b=await p.locator('#pvBody canvas').first().boundingBox(),x=b.x+b.width*.2,y=b.y+Math.min(b.height*.3,240);
  if(touch)await p.touchscreen.tap(x,y);else await p.mouse.click(x,y);
  await p.waitForSelector('#pvBody .pv-txt textarea');await p.locator('#pvBody .pv-txt textarea').first().pressSequentially('À revoir');
  const read=()=>p.evaluate(()=>{const z=document.querySelector('#pvBody .pv-txt'),e=z.querySelector('textarea'),c=getComputedStyle(e),dot=k=>{const q=z.querySelector(k),s=getComputedStyle(q,'::before'),r=q.getBoundingClientRect();return {bg:s.backgroundColor,bw:parseFloat(s.borderTopWidth),w:r.width,h:r.height,shown:getComputedStyle(q).display!=='none'}};
   return {bg:c.backgroundColor,color:c.color,bw:parseFloat(c.borderTopWidth),bs:c.borderTopStyle,bc:c.borderTopColor,shadow:c.boxShadow,outline:c.outlineStyle,fs:parseFloat(c.fontSize),x:dot('.pv-txt-x'),mv:dot('.pv-txt-mv'),rs:dot('.pv-txt-rs'),over:document.documentElement.scrollWidth>innerWidth+1}});
  const on=await read();
  assert.equal(on.bg,'rgba(0, 0, 0, 0)',`${w} ${theme} : la page reste visible derrière la zone`);
  assert.equal(on.color,'rgb(26, 26, 26)','encre sombre dans les deux thèmes (la page d\'un PDF est claire)');
  assert.equal(on.bw,1,'contour d\'un seul pixel');assert.equal(on.bs,'solid');assert.equal(on.bc,'rgb(101, 39, 207)','zone active : contour à la couleur de Sid\'Note');
  assert.equal(on.shadow,'none','aucun anneau épais');assert.equal(on.outline,'none');assert.ok(on.fs>=16,'saisie ≥ 16 px (pas de zoom iOS)');
  for(const k of ['x','mv','rs']){assert.equal(on[k].shown,true,'poignée visible pendant la saisie');assert.equal(on[k].bg,'rgb(255, 255, 255)','poignée claire, plus de pastille noire');assert.equal(on[k].bw,1);assert.ok(on[k].w>=44&&on[k].h>=44,'cible tactile de 44 px gardée')}
  assert.equal(on.over,false,'aucun débordement horizontal');
  // en lecture : le texte seul, sans contour ; l'annotation est bien enregistrée
  await p.click('[data-pvt=read]');await p.locator('#pvTitle').click();await p.waitForTimeout(250);
  const rest=await p.evaluate(()=>{const z=document.querySelector('#pvBody .pv-txt'),c=getComputedStyle(z.querySelector('textarea'));return {on:z.classList.contains('pv-on'),bc:c.borderTopColor,bg:c.backgroundColor,color:c.color,txt:PA().filter(a=>a.t==='text').map(a=>a.txt)}});
  if(!rest.on)assert.equal(rest.bc,'rgba(0, 0, 0, 0)','en lecture : aucun contour');
  assert.equal(rest.bg,'rgba(0, 0, 0, 0)');assert.equal(rest.color,'rgb(26, 26, 26)');assert.deepEqual(rest.txt,['À revoir'],'texte enregistré');
  assert.deepEqual(errors,[]);await ctx.close()}
 console.log('pdf-zone-texte OK');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
