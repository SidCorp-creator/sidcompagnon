// v90 : Sid'Mail sur invitation (contrat memoire/Relais/contrat-acces-mail.md). Fonction mail-access simulée.
// Vérifie : verrou pour un nouveau compte, demande (adresse vérifiée, mise en minuscules, JWT envoyé), état « envoyée »,
// déverrouillage quand la demande est acceptée, refus, limite, aucun verrou pour qui a déjà utilisé Sid'Mail,
// lien « déjà autorisée », page de décision (jeton lu puis effacé de l'adresse, rien sans toucher un bouton).
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
const port=process.env.SID_SITE_PORT||8766,shots=process.env.MAIL_SHOTS||'tests/out';
(async()=>{const browser=await chromium.launch();try{
 for(const [w,h,theme,lang] of [[390,844,'light','fr'],[390,844,'dark','en'],[320,640,'light','fr'],[1280,800,'light','fr'],[1280,800,'dark','en']]){
  const tag=`${w}-${theme}-${lang}`,ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:w<1000}),p=await ctx.newPage(),errors=[],calls=[];
  let srv={status:'none'},fail=null;
  p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(l=>{window.__noIntro=true;localStorage.setItem('sidnote-lang',JSON.stringify(l))},lang);
  await p.route('https://accounts.google.com/**',r=>r.abort());
  await ctx.route('**/functions/v1/mail-access',async r=>{const b=r.request().postDataJSON(),auth=r.request().headers().authorization||'';calls.push({...b,auth:!!auth});
    if(r.request().method()!=='POST')return r.fulfill({status:405,json:{error:'method'}});
    if(b.action==='decide'){assert.equal(auth,'','décision : sans compte, jeton seul');return r.fulfill({json:{ok:b.token==='T'.repeat(43),gmail:'ami@gmail.com',decision:b.decision},status:b.token==='T'.repeat(43)?200:400})}
    assert.ok(auth.startsWith('Bearer '),'statut / demande : avec le compte');
    if(fail)return r.fulfill({status:fail[0],json:{error:fail[1]}});
    if(b.action==='status')return r.fulfill({json:srv});
    if(b.action==='request'){srv={status:'pending',gmail:b.gmail,requested_at:new Date().toISOString()};return r.fulfill({json:{status:'pending'}})}
    return r.fulfill({status:400,json:{error:'bad_request'}})});
  await p.goto('http://localhost:'+port);
  await p.fill('#aName','Acces');await p.fill('#aEmail',`acces-${tag}-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
  await p.evaluate(t=>{data.prefs.theme=t;applyLook();show('mail')},theme);await p.waitForSelector('#mlLock:not([hidden])');
  // 1. nouveau compte : verrouillé
  assert.equal(await p.isVisible('#mlIntro'),false,'le bouton Google est caché tant que l\'accès n\'est pas accepté');assert.equal(await p.isVisible('#mlAsk'),true);
  if(w===390)await p.screenshot({path:`${shots}/v90-acces-${tag}-verrou.png`,fullPage:true});
  // 2. demande : adresse vérifiée
  await p.click('#mlAsk');await p.waitForSelector('#mailAsk:not([hidden])');assert.equal(await p.inputValue('#mailAskIn'),'','compte non Gmail : champ vide');
  await p.fill('#mailAskIn','pas-une-adresse');await p.click('#mailAskOk');assert.equal(await p.isVisible('#mailAskErr'),true);assert.equal(calls.filter(c=>c.action==='request').length,0,'adresse invalide : rien n\'est envoyé');
  if(w===390&&theme==='light')await p.screenshot({path:`${shots}/v90-acces-${tag}-demande.png`});
  fail=[429,'rate_limited'];await p.fill('#mailAskIn','Ami.Test@Gmail.com');await p.click('#mailAskOk');await p.waitForTimeout(200);
  assert.match(await p.textContent('#mailAskErr'),lang==='en'?/just sent/:/vient déjà de partir/);fail=null;
  await p.click('#mailAskOk');await p.waitForSelector('#mailAsk',{state:'hidden'});
  const req=calls.filter(c=>c.action==='request').at(-1);assert.deepEqual(Object.keys(req).sort(),['action','auth','gmail']);assert.equal(req.gmail,'ami.test@gmail.com','adresse en minuscules, rien d\'autre');
  assert.match(await p.textContent('#mlLockState'),lang==='en'?/Request sent[\s\S]*ami\.test@gmail\.com/:/Demande envoyée[\s\S]*ami\.test@gmail\.com/);assert.equal(await p.isVisible('#mlAsk'),false,'en attente : pas de 2e demande');
  // 2b. demande ancienne (mail peut-être pas parti) : « Renvoyer la demande »
  await p.evaluate(()=>{maState.at=new Date(Date.now()-11*60e3).toISOString();renderMail()});assert.equal(await p.isVisible('#mlAsk'),true);assert.match(await p.textContent('#mlAsk'),lang==='en'?/again/:/Renvoyer/);
  // 3. Sid accepte : déverrouillé à la prochaine ouverture
  srv={status:'approved',gmail:'ami.test@gmail.com'};await p.evaluate(()=>{show('plan');show('mail')});await p.waitForSelector('#mlIntro:not([hidden])');
  assert.equal(await p.isVisible('#mlLock'),false);assert.equal(await p.evaluate(()=>data.prefs.mailAccess),'approved');
  // 4. refus, puis nouvelle demande possible
  srv={status:'refused'};await p.evaluate(()=>{delete data.prefs.mailAccess;maState={status:'unknown'};show('plan');show('mail')});await p.waitForSelector('#mlLock:not([hidden])');await p.waitForTimeout(150);
  assert.match(await p.textContent('#mlLockState'),lang==='en'?/not accepted/:/n'a pas été acceptée/);assert.equal(await p.isVisible('#mlAsk'),true);
  // 5. « Mon adresse est déjà autorisée » puis retour
  await p.click('#mlHave');assert.equal(await p.isVisible('#mlConnect'),true);await p.click('#mlBackAsk');assert.equal(await p.isVisible('#mlLock'),true);
  // 6. déjà utilisé Sid'Mail avant la v90 : jamais verrouillé, même si le serveur ne répond pas
  fail=[500,'boom'];await p.evaluate(()=>{data.prefs.mailUsed=1;maState={status:'unknown'};show('plan');show('mail')});await p.waitForTimeout(200);
  assert.equal(await p.isVisible('#mlLock'),false,'personne qui utilisait déjà Sid\'Mail : pas de verrou');fail=null;
  // mise en page
  await p.evaluate(()=>{delete data.prefs.mailUsed;maState={status:'none'};renderMail()});
  const lay=await p.evaluate(()=>({over:document.documentElement.scrollWidth>innerWidth+1,small:[...document.querySelectorAll('#v-mail button')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<43.5).map(b=>b.id||b.className)}));
  assert.equal(lay.over,false);assert.deepEqual(lay.small,[],'cibles ≥ 44 px');
  // 7. page de décision
  const d=await ctx.newPage();d.on('pageerror',e=>errors.push(e.message));const n0=calls.length;
  await d.goto(`http://localhost:${port}/acces-mail.html#t=${'T'.repeat(43)}`);await d.waitForTimeout(300);
  assert.equal(new URL(d.url()).hash,'','jeton effacé de l\'adresse');assert.equal(calls.length,n0,'rien sans toucher un bouton');
  if(w===390&&theme==='light')await d.screenshot({path:`${shots}/v90-acces-${tag}-decision.png`});
  await d.click('#ok');await d.waitForTimeout(300);const dc=calls.at(-1);assert.deepEqual([dc.action,dc.decision,dc.token],['decide','approve','T'.repeat(43)]);
  assert.match(await d.textContent('#out'),lang==='en'?/access granted for ami@gmail\.com/:/accès donné à ami@gmail\.com/);
  assert.equal(await d.isDisabled('#ok'),true,'un seul envoi');
  await d.goto(`http://localhost:${port}/acces-mail.html`);await d.waitForTimeout(200);assert.equal(await d.isDisabled('#ok'),true,'sans jeton : boutons inactifs');
  await d.goto('about:blank');await d.goto(`http://localhost:${port}/acces-mail.html#t=${'X'.repeat(43)}`);await d.click('#no');await d.waitForTimeout(300);assert.match(await d.textContent('#out'),lang==='en'?/invalid/:/pas valable/);
  assert.deepEqual(errors,[]);console.log('OK',tag);await ctx.close()}
 console.log('mail-acces OK');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
