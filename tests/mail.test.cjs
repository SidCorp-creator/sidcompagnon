// v88 : Sid'Mail (Gmail dans Sid'Journée). Exigences de Sid vérifiées ici :
//  1. jamais d'envoi, de brouillon ni de suppression définitive (liste fermée GM_ALLOW, refus avant tout appel réseau) ;
//  2. spam / archive / important / corbeille seulement après un VRAI toucher sur « Confirmer » (un clic simulé par script ne fait rien) ;
//  3. autorisation expirée → « Reconnecte ta boîte Gmail », jamais une erreur ;
//  4. le jeton Google et la discussion avec Sid'Bot ne sont gardés nulle part (ni data, ni localStorage) ;
//  5. vers Sid'Bot : 20 extraits au plus, champs limités ; actions proposées par Sid'Bot filtrées (ids inventés, envoi) et soumises à confirmation.
// Google est simulé (aucun appel réel). Faux Supabase : tests/serve.js (SID_SITE_PORT).
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict'),fs=require('node:fs');
const core=require('./sidbot-loader.cjs'); // vrai code serveur de Sid'Bot (Codex) : la demande du client doit y passer telle quelle
const port=process.env.SID_SITE_PORT||8766,shots=process.env.MAIL_SHOTS||'tests/out',TOK='tok-'+Math.random().toString(36).slice(2);
// --- 1. contrôle du code source : aucune adresse d'envoi / brouillon / suppression définitive, gmRun appelé à un seul endroit ---
const src=fs.readFileSync(require('node:path').join(__dirname,'../app/src/shell/29e-mail.js'),'utf8');
const code=src.split('\n').filter(l=>!/^\s*(\/\/|\/\*|\*)/.test(l)).join('\n').replace(/\/\/[^\n"'`]*$/gm,'');
for(const bad of [/messages\/send/,/["'`/]send["'`]/,/drafts/,/batchDelete/,/"DELETE"/,/\/import\b/,/\/insert\b/,/settings\/(forwarding|filters|sendAs)/])assert.doesNotMatch(code,bad,'appel Gmail interdit dans le code : '+bad);
assert.equal((code.match(/\bgmRun\(/g)||[]).length,2,'gmRun : sa définition et le seul appel, dans « Confirmer »');
assert.match(code,/\$\("mailConfirmOk"\)\.addEventListener\("click",e=>\{if\(!e\.isTrusted/,'« Confirmer » refuse un clic simulé');
const MAILS=[['m1aaaaa','Banque <alerte@banque.be>','Votre relevé est disponible',['INBOX','UNREAD']],['m2bbbbb','Gagnez un iPhone <promo@spam.example>','Félicitations, vous avez gagné',['INBOX','UNREAD']],
 ['m3ccccc','Maman <maman@example.be>','Photos du week-end',['INBOX']],['m4ddddd','Secrétariat UMons <secretariat@umons.ac.be>','Horaire des examens de janvier',['INBOX','UNREAD','IMPORTANT']]];
(async()=>{const browser=await chromium.launch();try{
 for(const [w,h,theme] of [[390,844,'light'],[390,844,'dark'],[1280,800,'light'],[1280,800,'dark'],[320,640,'light']]){
  const tag=`${w}-${theme}`,ctx=await browser.newContext({viewport:{width:w,height:h},hasTouch:w<1000}),p=await ctx.newPage(),errors=[],gm=[],bot=[];let gmStatus=200;
  p.on('pageerror',e=>errors.push(e.message));
  // Google Identity Services simulé : la « fenêtre Google » répond tout de suite
  await p.addInitScript(t=>{window.__noIntro=true;window.__gisAsks=0;window.google={accounts:{oauth2:{initTokenClient:cfg=>(window.__gisCfg=cfg,{requestAccessToken(){window.__gisAsks++;setTimeout(()=>cfg.callback({access_token:t,expires_in:3600,scope:cfg.scope}),10)}}),revoke(){}}}}},TOK);
  await p.route('https://accounts.google.com/**',r=>r.abort());
  await p.route('**/functions/v1/mail-access',r=>r.fulfill({json:{status:'approved',gmail:'ami@gmail.com'}})); // v90 : accès déjà accepté (le parcours de demande est dans mail-acces.test.cjs)
  await p.route('https://gmail.googleapis.com/**',async r=>{const u=new URL(r.request().url()),path=u.pathname.replace('/gmail/v1/users/me/',''),m=r.request().method();gm.push(m+' '+path+(u.search||''));
    assert.equal(r.request().headers().authorization,'Bearer '+TOK);
    if(gmStatus!==200)return r.fulfill({status:gmStatus,json:{error:{code:gmStatus}}});
    if(m==='GET'&&path==='messages')return r.fulfill({json:{messages:MAILS.map(x=>({id:x[0]}))}});
    const one=MAILS.find(x=>path.startsWith('messages/'+x[0]));
    if(m==='GET'&&one)return r.fulfill({json:{id:one[0],labelIds:one[3],internalDate:String(Date.now()-3600e3),snippet:'Extrait du mail '+one[0]+' '.repeat(5)+'x'.repeat(400),payload:{headers:[{name:'From',value:one[1]},{name:'Subject',value:one[2]},{name:'Date',value:new Date().toUTCString()}]}}});
    if(m==='POST')return r.fulfill({json:{}});return r.fulfill({status:404,json:{}})});
  // Sid'Bot simulé : propose un spam (dont un id inventé), une corbeille, et une action d'envoi qui doit être ignorée
  await p.route('**/functions/v1/sidbot',async r=>{const b=r.request().postDataJSON();bot.push(b);const v=core.validateRequest(b); // lève bad_request si le client envoie trop ou mal
    const model={reply:'Un mail ressemble à une arnaque : « Gagnez un iPhone ». Le mail important vient du secrétariat UMons.',actions:[
      {type:'mail_spam',label:'Spam',payload:{ids:['m2bbbbb','zzinvente']}},{type:'mail_send',label:'Envoyer',payload:{to:'x@y.z',body:'hello'}},{type:'mail_spam',label:'Spam',payload:{ids:['m2bbbbb']}}]};
    const out=core.validateResult(model,'journee',v.context,v.locale);assert.ok(out.actions.every(a=>a.type.startsWith('mail_')&&a.type!=='mail_send'),'serveur : aucune action d\'envoi');
    bot.serverActions=out.actions;
    await r.fulfill({json:{reply:'Un mail ressemble à une arnaque : « Gagnez un iPhone ». Le mail important vient du secrétariat UMons.',actions:[
      {type:'mail_spam',label:'Spam',payload:{ids:['m2bbbbb','zzinvente']}},{type:'mail_send',label:'Envoyer',payload:{to:'x@y.z',body:'hello'}},{type:'mail_trash',payload:{ids:['inventeseul']}}]}})});
  await p.goto('http://localhost:'+port);
  await p.fill('#aName','Mail');await p.fill('#aEmail',`mail-${tag}-${Date.now()}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');await p.click('#onbSkip');
  await p.evaluate(t=>{data.prefs.theme=t;applyLook();show('plan')},theme);
  // l'onglet Mails est masqué par défaut (projet Google en mode Test), on l'affiche comme dans Réglages
  assert.equal(await p.evaluate(()=>visibleTabs().includes('mail')),true,'v88.1 : Mails affiché pour tout le monde');
  await p.evaluate(()=>show('mail'));await p.waitForSelector('#v-mail:not([hidden])');
  // --- liste fermée : refus avant le réseau ---
  const forb=await p.evaluate(async()=>{const out=[];for(const [m,u] of [['POST','messages/send'],['POST','drafts'],['POST','drafts/send'],['POST','messages/batchDelete'],['DELETE','messages/m1aaaaa'],['POST','messages/import'],['GET','messages/m1aaaaa?format=full'],['POST','settings/forwardingAddresses']]){
    out.push(gmAllowed(m,u));try{await gmFetch(m,u,{});out.push('passé')}catch(e){out.push(e.message)}}return out});
  assert.deepEqual(forb,Array(8).fill([false,'gm:forbidden']).flat(),'envoi, brouillon, suppression définitive, corps complet : refusés');
  assert.equal(gm.length,0,'aucun appel réseau pour une adresse interdite');
  // --- connexion : accord une fois, puis la fenêtre Google ---
  await p.click('#mlConnect');await p.waitForSelector('#mailConsent:not([hidden])');
  if(w===390&&theme==='light')await p.screenshot({path:`${shots}/v88-mail-${tag}-accord.png`});
  await p.click('#mailConsentOk');
  // boîte non autorisée dans le projet Google (mode Test) : message clair, pas d'erreur technique
  for(let i=0;i<50&&!(await p.evaluate(()=>!!window.__gisCfg));i++)await p.waitForTimeout(100);
  await p.evaluate(()=>window.__gisCfg.callback({error:'access_denied'}));
  assert.match(await p.textContent('#mlErr'),/Accès bloqué[\s\S]*demande d'accès/);assert.equal(await p.isVisible('#mlOff'),true);
  await p.evaluate(()=>window.__gisCfg.error_callback({type:'popup_closed'}));assert.match(await p.textContent('#mlErr'),/Fenêtre Google fermée[\s\S]*demande d'accès/);
  await p.click('#mlConnect');await p.waitForSelector('#mlOn:not([hidden])');await p.waitForSelector('.ml-row');
  assert.equal(await p.locator('.ml-row').count(),4);
  assert.ok(gm.every(x=>/^GET messages(\?|\/[a-z0-9]+\?format=metadata)/.test(x)),'lecture : liste et en-têtes seulement');
  // expéditeur important en tête
  await p.locator('[data-mlvip="secretariat@umons.ac.be"]').click();
  assert.match(await p.locator('.ml-row').first().textContent(),/Secrétariat UMons/);assert.deepEqual(await p.evaluate(()=>data.prefs.mailVip),['secretariat@umons.ac.be']);
  if(w!==320)await p.screenshot({path:`${shots}/v88-mail-${tag}-liste.png`,fullPage:true});
  // --- v89 : sélection multiple ; lu / non lu tout de suite (vrai toucher), le reste avec confirmation ---
  const bodies=[];p.on('request',q=>{if(q.method()==='POST'&&q.url().endsWith('/batchModify'))bodies.push(q.postDataJSON())});
  const ALL=MAILS.map(x=>x[0]).sort(),ck=()=>p.locator('[data-mlsel]:checked').count();
  await p.locator('[data-mlsel="m1aaaaa"]').check();assert.equal(await p.evaluate(()=>$('mlAll').indeterminate),true,'sélection partielle : case « tout » à moitié');
  await p.locator('#mlAll').check();assert.equal(await ck(),4);assert.match(await p.textContent('#mlSelN'),/^4 /);
  if(w===390&&theme==='light')await p.screenshot({path:`${shots}/v89-mail-${tag}-selection.png`});
  let n9=gm.length;await p.evaluate(()=>document.querySelector('[data-mlmark="read"]').click());await p.waitForTimeout(150);
  assert.equal(gm.length,n9,'lu : un clic simulé par un script ne fait rien');
  await p.click('[data-mlmark="read"]');await p.waitForTimeout(300);
  assert.deepEqual(gm.slice(n9),['POST messages/batchModify'],'un seul appel pour tous les mails');
  assert.deepEqual({...bodies.at(-1),ids:bodies.at(-1).ids.slice().sort()},{ids:ALL,addLabelIds:[],removeLabelIds:['UNREAD']},'lu : seule l\'étiquette UNREAD est retirée');
  assert.equal(await p.locator('.ml-row.unread').count(),0);assert.equal(await ck(),0,'sélection vidée après l\'action');assert.equal(await p.isVisible('#mlActs'),false);
  await p.locator('[data-mlsel="m3ccccc"]').check();await p.click('[data-mlmark="unread"]');await p.waitForTimeout(300);
  assert.deepEqual(bodies.at(-1),{ids:['m3ccccc'],addLabelIds:['UNREAD'],removeLabelIds:[]},'non lu : un seul mail');assert.equal(await p.locator('.ml-row.unread').count(),1);
  await p.locator('#mlAll').check();await p.locator('#mlAll').uncheck();assert.equal(await ck(),0,'tout désélectionner');
  // archiver / important / spam / corbeille sur plusieurs mails : toujours la fenêtre, « Annuler » ne fait rien
  for(const k of ['archive','important','spam','trash']){await p.locator('#mlAll').check();n9=gm.length;
    await p.click(`[data-mlact="${k}"]`);await p.waitForSelector('#mailConfirm:not([hidden])');assert.equal(await p.locator('#mailConfirmList li').count(),4);
    await p.click('#mailConfirmNo');await p.waitForTimeout(100);assert.equal(gm.length,n9,k+' : rien sans « Confirmer »')}
  await p.locator('#mlAll').check();await p.click('[data-mlact="archive"]');await p.waitForSelector('#mailConfirm:not([hidden])');await p.click('#mailConfirmOk');await p.waitForTimeout(300);
  assert.deepEqual({...bodies.at(-1),ids:bodies.at(-1).ids.slice().sort()},{ids:ALL,addLabelIds:[],removeLabelIds:['INBOX']},'archiver les 4 en un appel');
  assert.equal(await ck(),0);
  // --- corbeille : rien ne part avant le vrai toucher sur « Confirmer » ---
  await p.locator('[data-mlsel="m2bbbbb"]').check();await p.locator('[data-mlsel="m3ccccc"]').check();
  await p.click('[data-mlact="trash"]');await p.waitForSelector('#mailConfirm:not([hidden])');
  assert.equal(await p.locator('#mailConfirmList li').count(),2);assert.match(await p.textContent('#mailConfirmList'),/Gagnez un iPhone[\s\S]*Maman/);
  if(w===390&&theme==='light')await p.screenshot({path:`${shots}/v88-mail-${tag}-confirmer.png`});
  const n0=gm.length;await p.evaluate(()=>$('mailConfirmOk').click());await p.waitForTimeout(150); // clic par script : isTrusted faux
  assert.equal(gm.slice(n0).filter(x=>x.startsWith('POST')).length,0,'aucune action sans un vrai toucher');assert.equal(await p.isVisible('#mailConfirm'),true);
  await p.click('#mailConfirmOk');await p.waitForTimeout(300);
  assert.deepEqual(gm.slice(n0).filter(x=>x.startsWith('POST')).sort(),['POST messages/m2bbbbb/trash','POST messages/m3ccccc/trash']);
  // --- Sid'Bot : extraits limités, propositions filtrées, confirmation obligatoire ---
  await p.fill('#mbIn','Trouve les spams et dis-moi ce qui est important');await p.click('#mbSend');await p.waitForSelector('.mb-msg.bot');
  const sent=bot.at(-1);assert.equal(sent.app,'journee');assert.ok(sent.context.mail.items.length<=20);
  for(const it of sent.context.mail.items){assert.deepEqual(Object.keys(it).sort(),['date','from','id','snippet','subject']);assert.ok(it.snippet.length<=300)}
  assert.ok(!JSON.stringify(sent).includes(TOK),'le jeton Google ne part jamais vers Sid\'Bot');
  const acts=await p.locator('[data-mbact]').allTextContents();
  assert.equal(acts.length,1,'seule la proposition de spam valide reste (envoi et ids inventés retirés)');assert.match(acts[0],/\(1\)$/);
  const n1=gm.length;await p.locator('[data-mbact]').click();await p.waitForSelector('#mailConfirm:not([hidden])');
  assert.equal(gm.length,n1,'Sid\'Bot ne fait rien seul');assert.equal(await p.locator('#mailConfirmList li').count(),1);
  await p.click('#mailConfirmOk');await p.waitForTimeout(300);
  assert.deepEqual(gm.slice(n1).filter(x=>x.startsWith('POST')),['POST messages/batchModify']);
  if(w===390)await p.screenshot({path:`${shots}/v88-mail-${tag}-sidbot.png`,fullPage:true});
  // --- rien n'est gardé : ni le jeton, ni la discussion ---
  const kept=await p.evaluate(()=>JSON.stringify(localStorage)+JSON.stringify(forServer(data)));
  assert.ok(!kept.includes(TOK),'jeton Google jamais enregistré');assert.ok(!kept.includes('Trouve les spams'),'discussion sur les mails jamais enregistrée');assert.ok(!kept.includes('Votre relevé'),'aucun mail enregistré');
  // --- expiration : message clair, sans erreur ---
  gmStatus=401;await p.click('#mlRefresh');await p.waitForSelector('#mlOff:not([hidden])');
  assert.equal(await p.textContent('#mlConnect'),'Reconnecte ta boîte Gmail');assert.equal(await p.isVisible('#mlExpired'),true);assert.equal(await p.isVisible('#mlErr'),false);
  if(w===390&&theme==='dark')await p.screenshot({path:`${shots}/v88-mail-${tag}-expire.png`});
  gmStatus=200;await p.click('#mlConnect');await p.waitForSelector('.ml-row');
  await p.evaluate(()=>{gmTok.exp=Date.now()-1000;document.dispatchEvent(new Event('visibilitychange'))});await p.waitForSelector('#mlOff:not([hidden])');
  assert.equal(await p.textContent('#mlConnect'),'Reconnecte ta boîte Gmail');
  // mise en page
  await p.click('#mlConnect');await p.waitForSelector('.ml-row');
  const lay=await p.evaluate(()=>({over:document.documentElement.scrollWidth>innerWidth+1,small:[...document.querySelectorAll('#v-mail button,#v-mail .ml-sel,#v-mail .ml-vip')].filter(b=>b.offsetParent&&b.getBoundingClientRect().height<43.5).map(b=>b.id||b.className)}));
  assert.equal(lay.over,false,'aucun débordement horizontal');assert.deepEqual(lay.small,[],'cibles ≥ 44 px');
  assert.deepEqual(errors,[]);console.log('OK',tag);await ctx.close()}
 console.log('mail OK');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
