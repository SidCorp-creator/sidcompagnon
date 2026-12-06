// v91 : retour au connecteur Claude « Sid'note » (Sid'Bot retiré). Faux Supabase (tests/serve.js), window.open simulé pour lire les adresses.
// Vérifie, en FR et en EN : bouton Claude de l'en-tête → fenêtre #ncSheet ; demande d'agenda (ajouter_activite, claude.ai/new?q=) ;
// onglet « Conversation Claude » (lien de conversation → « reliée » puis [data-ncconv] ; lien de projet → claude.ai/new?project=… ;
// lien de partage refusé) ; Réglages (#mcpSec, plus de #sbSec / #sbSheet) ; Sid'Mail sans #mbForm ; musculation (enregistrer_programme) ;
// nutrition (aliment inconnu → noter_repas, aliment connu calculé sur place) ; aucun texte « Sid'Bot » dans l'app ; aucun appel à sidbot.
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
const BASE=process.env.SID_BASE_URL||'http://localhost:'+(process.env.SID_SITE_PORT||8766);
const until=async(p,fn,label,arg)=>{for(let i=0;i<100;i++){if(await p.evaluate(fn,arg))return;await p.waitForTimeout(100)}throw Error('Attente dépassée : '+label)};
(async()=>{const b=await chromium.launch(),errors=[];try{
 for(const lang of ['fr','en']){const fr=lang==='fr';
  const c=await b.newContext({locale:fr?'fr-BE':'en-GB',timezoneId:'Europe/Brussels',viewport:{width:390,height:844}});
  await c.addInitScript(l=>{window.__noIntro=true;localStorage.setItem('sidnote-lang',JSON.stringify(l));
    window.__opened=[];window.open=u=>{window.__opened.push(String(u));return {closed:false,close(){},opener:null}}},lang);
  const bot=[];await c.route(/\/functions\/v1\/sidbot/,rt=>{bot.push(rt.request().url());rt.fulfill({status:410,body:'{}'})});
  const p=await c.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(lang+': '+e.message));
  await p.goto(BASE);await p.fill('#aName','Camille');await p.fill('#aEmail',`cc-${Date.now()}-${lang}@test.be`);await p.fill('#aPw','secret11');await p.fill('#aPw2','secret11');await p.check('#aAgree');await p.click('#aBtn');
  await p.waitForSelector('#onb:not([hidden])');await p.click('#onbSkip');if(await p.isVisible('#notifAsk'))await p.click('#naNo');
  const prompt=()=>p.locator('#ncBody .ai-prompt').innerText(),start=fr?/^Avec Sid'note/:/^With Sid'note/;
  const opened=()=>p.evaluate(()=>window.__opened.splice(0));
  // 1. bouton « Claude » de l'en-tête (plus « Sid'Bot ») → fenêtre Claude, message qui nomme Sid'note
  await p.evaluate(()=>show('plan'));const hb=p.locator('#vhead .ah-claude[data-app-claude]');
  assert.match(await hb.innerText(),/Claude/);assert.doesNotMatch(await hb.innerText(),/Sid.?Bot/i);
  await hb.click();await p.waitForSelector('#ncSheet:not([hidden])');assert.equal(await p.textContent('#ncTitle'),'Claude');
  assert.match(await prompt(),/Sid'note/);assert.equal(await p.locator('#sbSheet').count(),0,'plus de feuille Sid\'Bot');
  assert.equal(await p.locator('#ncBody [data-ncmsg]').count(),1,'« Copier le message »');assert.equal(await p.locator('#ncBody [data-ncconvset]').count(),1,'lien « Relier une conversation »');
  // raccourci du connecteur : adresse personnelle créée (mcp_tokens), fenêtre « Ajouter un connecteur » pré-remplie avec Sid'note
  await p.waitForSelector('#ncBody [data-ncadd]');const add=new URL(await p.getAttribute('#ncBody [data-ncadd]','href'));
  assert.equal(add.origin+add.pathname,'https://claude.ai/customize/connectors');assert.equal(add.searchParams.get('connectorName'),"Sid'note");
  assert.match(add.searchParams.get('connectorUrl'),/^https:\/\/sidcompagnon\.com\/mcp\/[A-Za-z0-9_-]{40,}$/);
  await p.click('#ncClose');assert.deepEqual(await opened(),[],'rien ne s\'ouvre sans toucher');
  // #plAskForm est dans un bloc masqué de site/index.html (déjà avant la v91) : la demande est soumise par script
  const agendaAsk=t=>p.evaluate(t=>{$('plAsk').value=t;$('plAskForm').requestSubmit()},t);
  // 2. demande d'agenda, sans conversation reliée → nouvelle conversation pré-remplie (titre de l'app en tête)
  const ask=fr?'Réviser chimie jeudi à 14 h':'Chemistry revision Thursday 2pm';
  await agendaAsk(ask);await p.waitForSelector('#ncSheet:not([hidden])');
  let q=await prompt();assert.match(q,start);assert.match(q,/ajouter_activite/);assert.ok(q.includes(ask));
  const go=await p.getAttribute('#ncGo','href');assert.ok(go.startsWith('https://claude.ai/new?q='),go);
  const goQ=new URL(go).searchParams.get('q');assert.ok(goQ.endsWith(q.trim())&&goQ.length>q.trim().length,'titre de l\'app ajouté en tête d\'une nouvelle conversation');
  assert.equal(await p.locator('#ncBody [data-ncconv]').count(),0);
  await p.click('#ncGo');await until(p,()=>window.__opened.length>0,'ouverture de Claude');const op=await opened();assert.equal(op.length,1);assert.equal(new URL(op[0]).searchParams.get('q'),goQ,'Claude ouvert avec le message');
  if(!(await p.isHidden('#ncSheet')))await p.click('#ncClose');
  // 3. onglet « Conversation Claude » d'agenda : lien de partage refusé, lien de conversation enregistré (« reliée »)
  const tab=p.locator('[data-convtab="agenda"]');await tab.evaluate(d=>{d.open=true;d.scrollIntoView()});
  const st=tab.locator('[data-convst="agenda"]');assert.equal((await st.innerText()).trim(),fr?'aucune':'none');
  await tab.locator('[data-convin]').fill('https://claude.ai/share/x');await tab.locator('.conv-f button[type=submit]').click();
  assert.equal(await p.evaluate(()=>(data.prefs.aiConv||{}).agenda||null),null,'lien de partage refusé');assert.equal((await st.innerText()).trim(),fr?'aucune':'none');
  await tab.locator('[data-convin]').fill('https://claude.ai/chat/abc-123');await tab.locator('.conv-f button[type=submit]').click();
  assert.equal(await p.evaluate(()=>data.prefs.aiConv.agenda),'https://claude.ai/chat/abc-123');assert.equal((await st.innerText()).trim(),fr?'reliée':'linked');
  assert.equal(await tab.locator('[data-convdel]').isVisible(),true);
  await agendaAsk(ask);await p.waitForSelector('#ncSheet:not([hidden])');
  const conv=p.locator('#ncBody [data-ncconv]');assert.equal(await conv.count(),1);assert.match(await conv.innerText(),fr?/Ouvrir la conversation/:/Open the conversation/);
  await conv.click();await until(p,()=>window.__opened.length>0,'ouverture de la conversation');assert.deepEqual(await opened(),['https://claude.ai/chat/abc-123']);
  if(!(await p.isHidden('#ncSheet')))await p.click('#ncClose');
  // 4. lien de projet → la demande ouvre une nouvelle discussion dans le projet, message déjà écrit
  await tab.evaluate(d=>{d.open=true});await tab.locator('[data-convin]').fill('https://claude.ai/project/proj-42');await tab.locator('.conv-f button[type=submit]').click();
  assert.equal(await p.evaluate(()=>data.prefs.aiConv.agenda),'https://claude.ai/project/proj-42');
  await agendaAsk(ask);await p.waitForSelector('#ncSheet:not([hidden])');
  assert.match(await p.locator('#ncBody [data-ncconv]').innerText(),fr?/Ouvrir dans le projet/:/project/i);q=await prompt();
  await p.click('#ncBody [data-ncconv]');await until(p,()=>window.__opened.length>0,'ouverture du projet');
  const pu=new URL((await opened())[0]);assert.equal(pu.origin+pu.pathname,'https://claude.ai/new');assert.equal(pu.searchParams.get('project'),'proj-42');assert.equal(pu.searchParams.get('q'),q.trim());
  if(!(await p.isHidden('#ncSheet')))await p.click('#ncClose');
  // retirer le lien : retour à « aucune »
  await tab.evaluate(d=>{d.open=true});await tab.locator('[data-convdel]').click();assert.equal(await p.evaluate(()=>(data.prefs.aiConv||{}).agenda||null),null);assert.equal((await st.innerText()).trim(),fr?'aucune':'none');
  // 5. Réglages : section Claude (connecteur), plus de section ni de feuille Sid'Bot
  assert.equal(await p.locator('details#mcpSec[data-sec="claude"]').count(),1);for(const id of ['aiState','aiMain','mcpOld','mcpList'])assert.equal(await p.locator('#'+id).count(),1,'#'+id);
  assert.equal(await p.locator('#aiMain[data-aiwiz]').count(),1);assert.equal(await p.locator('#sbSec').count(),0);assert.equal(await p.locator('#sbSheet').count(),0);
  await p.evaluate(()=>renderAiCards());assert.match(await p.locator('#aiMain').textContent(),fr?/Brancher Claude/:/Claude/);
  await p.evaluate(()=>aiWizard());await p.waitForSelector('#ncSheet:not([hidden])');await p.click('#ncClose');
  // 6. Sid'Mail : la boîte Sid'Bot a disparu
  await p.evaluate(()=>show('mail'));await p.waitForSelector('#v-mail:not([hidden])');
  for(const id of ['mbForm','mbLog','mbIn','mbBusy'])assert.equal(await p.locator('#'+id).count(),0,'#'+id+' retiré');
  // 7. musculation : la demande d'ajustement nomme muscu_programme / enregistrer_programme
  await p.evaluate(()=>{show('muscu');aiHandoff(coachPrompt('adjust','moins de jambes'),'muscu')});await p.waitForSelector('#ncSheet:not([hidden])');
  q=await prompt();assert.match(q,start);assert.match(q,/muscu_programme/);assert.match(q,/enregistrer_programme/);assert.match(q,/moins de jambes/);await p.click('#ncClose');
  // 8. nutrition : aliment connu calculé sur place (table locale, Claude ne s'ouvre pas) ; aliment inconnu → Claude (noter_repas), rien noté
  await p.evaluate(()=>{data.nutri={consent:new Date().toISOString(),profile:{notes:'',goal:'maintain'},plan:{kcal:2400,p:140,c:280,f:80,bmr:1700,tdee:2400,warn:[]},log:[]};data.ui.nuTab='day';show('nutri');renderNutri()});
  await p.click('#nuMealAdd');await p.fill('#nuAsk',"50 g de flocons d'avoine");await p.click('#nuAskBtn');await until(p,()=>nuPending&&nuPending.items.length,'aperçu local');
  assert.deepEqual(await p.evaluate(()=>[nuPending.items[0].kcal,$('ncSheet').hidden]),[187,true],'flocons : 187 kcal sans Claude');
  await p.click('#nuResult [data-nuadd]');assert.equal(await p.evaluate(()=>NU().log.length),1);
  await p.click('#nuMealAdd');await p.fill('#nuAsk','30 g de kombucha aux météorites');await p.click('#nuAskBtn');await p.waitForSelector('#ncSheet:not([hidden])');
  q=await prompt();assert.match(q,start);assert.match(q,/noter_repas/);assert.match(q,/kombucha aux météorites/);
  assert.equal(await p.evaluate(()=>nuPending),null);assert.equal(await p.evaluate(()=>NU().log.length),1,'rien noté sans Claude');await p.click('#ncClose');
  // 9. aucun texte « Sid'Bot » dans l'app (textes, libellés, infobulles), vue par vue
  for(const v of ['home','plan','todo','mail','muscu','nutri','graph','notes','pomo','more']){await p.evaluate(x=>{try{if(!$('nuMealSheet').hidden)nuMealClose(false)}catch(e){}show(x)},v);await p.waitForTimeout(80);
    const hits=await p.evaluate(()=>{const out=[],re=/Sid.?Bot/i,w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
      while((n=w.nextNode()))if(!/^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentElement.tagName)&&re.test(n.nodeValue))out.push(n.parentElement.tagName+': '+n.nodeValue.trim().slice(0,80));
      for(const e of document.querySelectorAll('[aria-label],[title],[placeholder],[alt]'))for(const a of ['aria-label','title','placeholder','alt'])if(re.test(e.getAttribute(a)||''))out.push(e.tagName+'@'+a+': '+e.getAttribute(a));
      if(re.test(document.title))out.push('title');return out});
    assert.deepEqual(hits,[],`texte Sid'Bot (${lang}, ${v})`)}
  assert.equal(bot.length,0,'aucun appel à la fonction sidbot');
  console.log(`ok ${lang} : en-tête Claude, agenda → Claude, conversation/projet/partage, Réglages, Mail, Musculation, Nutrition, aucun Sid'Bot`);
  await c.close()}
 assert.deepEqual(errors,[],errors.join(' | '));console.log('claude-connecteur : OK');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
