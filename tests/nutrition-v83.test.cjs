// Offline model transport; real UI, shared Edge validation, catalogue and persistence.
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
const core=require('./sidbot-loader.cjs');
// Host-side polling uses Runtime.callFunctionOn through evaluate, avoiding waitForFunction's
// string evaluation under the site's strict CSP. Keep the CSP intact and report the actual app state on timeout.
async function until(page,check,label){const end=Date.now()+15000;while(Date.now()<end){if(await page.evaluate(check))return;await new Promise(r=>setTimeout(r,100))}
 const state=await page.evaluate(()=>({view:data.ui.view,busy:sbBusy,nutritionBusy:nuBusy,assistant:sbMsgs('forme').filter(x=>x.role==='assistant').length,lastRole:sbMsgs('forme').at(-1)?.role,lastError:sbMsgs('forme').at(-1)?.role==='error'?sbMsgs('forme').at(-1).content:null,pending:!!nuPending}));
 throw Error('Timed out waiting for '+label+': '+JSON.stringify(state));}
(async()=>{const browser=await chromium.launch();try{for(const [width,fallback,lang] of [[390,false,"fr"],[1280,true,"fr"],[390,false,"en"]]){
 const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>(errors.push(e.message),console.error(e.stack)));
 await page.addInitScript(({fallback,lang})=>{window.__noIntro=true;window.__noIslands=fallback;localStorage.setItem('sidnote-lang',JSON.stringify(lang))},{fallback,lang});
 let sent,badMenu=false;
 await page.route('**/functions/v1/nutrition',r=>r.fulfill({json:{result:null}}));
 await page.route('**/functions/v1/sidbot',async route=>{
  sent=route.request().postDataJSON();const b=core.validateRequest(sent),r=b.context.menu_request;
  if(!r){const out=core.finalizeMeal(core.validateResult({reply:'Aperçu du repas cuit',actions:[{type:'log_meal',label:'Pintade',payload:{date:b.context.today,name:'Pintade cuite',items:[{name:'Pintade cuite',qty:'180 g',g:180,kcal:254,p:54,c:0,f:4,weight_state:'cooked'}]}}]},'forme',b.context),b.locale,false,b.messages.at(-1).content);await route.fulfill({json:out});return}
  if(badMenu){
   // Structurally valid stale/hostile response: the client must still reject the unknown reference.
   const meals=r.meals.map(m=>({slot:m.slot,name:m.name,items:[{name:'Ragoût de météorites cuit',g:200,kcal:m.kcal,p:10,c:80,f:10,weight_state:'cooked',estimated:true}]}));
   const out=core.validateResult({reply:'Proposition à vérifier.',actions:[{type:'save_menu',label:'Menu',payload:{request_id:r.id,meals}}]},'forme',b.context);
   await route.fulfill({json:out});return;
  }
  const meals=r.meals.map(m=>({slot:m.slot,name:m.name,items:r.meals.length===1?[
   {name:'Wrap de blé',g:62},
   {name:'Bœuf haché 10 % MG cuit',g:150,method:'four'},
   {name:'Frites cuites au four',g:180,method:'four'},
   {name:"Huile d'olive",g:10}
  ]:[{name:'Riz basmati cuit',g:Math.round(m.kcal/1.48)}]}));
  const out=core.validateResult(core.finalizeMenu({meals},r,b.locale),'forme',b.context,b.locale);
  await route.fulfill({json:out});
 });
 await page.goto('http://localhost:'+(process.env.SID_SITE_PORT||8766));
 await page.fill('#aName','Nutrition v83');await page.fill('#aEmail',`v83-${width}-${Date.now()}@test.be`);await page.fill('#aPw','secret11');await page.fill('#aPw2','secret11');await page.check('#aAgree');await page.click('#aBtn');await page.click('#onbSkip');
 await page.evaluate(()=>{data.nutri={consent:new Date().toISOString(),profile:{notes:'',goal:'maintain'},plan:{kcal:2400,p:140,c:280,f:80,bmr:1700,tdee:2400,warn:[]},log:[]};data.ui.nuTab='menu';show('nutri')});
 await page.click('[data-mtype="dinner"]');await page.evaluate(()=>{nuMP().one.dinner=983;renderMenuForm()});await page.selectOption('#nuWeighingMode','cooked');
 await page.fill('#nuInclude','wrap, viande hachée cuite au four, frites au four');await page.click('#nuMenuBtn');await page.waitForSelector('#sbSheet:not([hidden])');
 assert.match(await page.inputValue('#sbIn'),lang==='en'?/AFTER cooking/:/APRÈS cuisson/);assert.match(await page.inputValue('#sbIn'),/983/);
 assert.equal(await page.evaluate(()=>NU().menu?.meals?.length||0),0);assert.equal(await page.evaluate(()=>NU().log.length),0);
 await page.click('#sbSend');await page.waitForSelector('[data-sbact]');
 assert.equal(sent.task,'menu');assert.equal(sent.context.menu_request.meals.length,1);assert.equal(sent.context.menu_request.meals[0].kcal,983);
 assert.match(await page.locator('.sb-msg.bot .sb-nt').last().innerText(),lang==='en'?/150 g · cooked\s+308/:/150 g · cuit\s+308/);
 // v85 : le tableau vient avant le texte, et le bouton après
 assert.ok(await page.evaluate(()=>{const b=[...document.querySelectorAll('.sb-msg.bot')].pop(),k=[...b.children].map(x=>x.className.split(' ')[0]);return k.indexOf('sb-nt')<k.indexOf('notr')&&k.indexOf('notr')<k.indexOf('sb-acts')}),'tableau, texte, puis bouton');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
 await page.screenshot({path:`tests/out/v83-menu-${width}-${lang}.png`});
 const preview=await page.evaluate(()=>sbMsgs('forme').filter(x=>x.role==='assistant').at(-1).actions[0].payload.meals.map(m=>m.items.map(x=>[x.g,x.kcal,x.weight_state])));
 assert.equal(await page.evaluate(()=>NU().menu?.meals?.length||0),0);
 // Closing/reopening the bot does not save; snapshot and weighing preference remain durable.
 await page.evaluate(()=>{sbClose();save()});await page.reload();await until(page,()=>typeof NU==='function'&&NU().menuRequest,'persisted menu request');
 assert.equal(await page.evaluate(()=>NU().menuRequest.weighing_mode),'cooked');
 await page.evaluate(()=>sbOpen('forme'));await page.locator('[data-sbact]').last().click();
 assert.equal(await page.evaluate(()=>NU().menu.meals.length),1);assert.equal(await page.evaluate(()=>NU().log.length),0);
 assert.deepEqual(await page.evaluate(()=>NU().menu.meals.map(m=>m.items.map(x=>[x.g,x.kcal,x.weight_state]))),preview);
 assert.deepEqual(await page.evaluate(()=>{const oil=JSON.parse(JSON.stringify(NU().menu.meals[0].items.find(x=>x.name==="Huile d'olive")));const before=[oil.g,oil.kcal];scaleQty(oil,'20 g');return [before,oil.g,oil.kcal]}),[[10,90],20,180]);
 assert.equal(await page.evaluate(()=>NU().menu.meals[0].items[1].weight_state),'cooked');
 assert.equal(await page.evaluate(()=>NU().menuRequest||null),null);
 // Two meals share the remaining allowance, never the whole daily target each.
 await page.evaluate(async()=>{sbClose();NU().log=[{id:uid(),day:iso(today()),kcal:1000}];const mp=nuMP();mp.type='day';mp.pick={breakfast:false,lunch:true,dinner:true};mp.snacks=0;mp.kcals=null;mp.budget_kind='remaining';mpSet(mp,'day','weighing_mode','cooked');data.ui.nuTab='menu';NU().upd=Date.now();show('nutri');renderNutri();save();await push()});
 await page.click('#nuMenuBtn');await page.waitForSelector('#sbSheet:not([hidden])');await page.click('#sbSend');await until(page,()=>sbMsgs('forme').filter(x=>x.role==='assistant').length===2,'second menu proposal');
 assert.equal(sent.context.menu_request.budget_kind,'remaining');assert.equal(sent.context.menu_request.meals.length,2);assert.equal(sent.context.menu_request.meals.reduce((s,m)=>s+m.kcal,0),1400);
 const twoPreview=await page.evaluate(()=>sbMsgs('forme').filter(x=>x.role==='assistant').at(-1).actions[0].payload.meals.map(m=>m.items.reduce((t,x)=>t+x.kcal,0)));
 await page.locator('[data-sbact]').last().click();assert.deepEqual(await page.evaluate(()=>NU().menu.meals.map(m=>m.items.reduce((t,x)=>t+x.kcal,0))),twoPreview);assert.equal(await page.evaluate(()=>NU().menu.meals.length),2);assert.equal(await page.evaluate(()=>NU().log.length),1);
 // Single food natural text uses actual cooked Ciqual composition, no yield guess.
 await page.evaluate(async()=>{sbClose();NU().log=[];data.ui.nuTab='day';renderNutri()});await page.click('#nuMealAdd');
 await page.fill('#nuAsk',"j'ai pesé 180 g de riz basmati cuit");await page.click('#nuAskBtn');await until(page,()=>nuPending?.items?.length,'cooked food preview');
 assert.equal(await page.evaluate(()=>nuPending.items[0].kcal),266);assert.equal(await page.evaluate(()=>nuPending.items[0].weight_state),'cooked');await page.click('#nuResult [data-nuadd]');
 await page.click('#nuMealAdd');await page.fill('#nuAsk','180 g de poulet filet sans peau grillé');await page.click('#nuAskBtn');await until(page,()=>nuPending?.items?.length,'cooked food preview');
 assert.equal(await page.evaluate(()=>nuPending.items[0].kcal),254);await page.click('#nuResult [data-nuadd]');
 assert.ok(await page.evaluate(()=>NU().log.every(x=>x.weight_state==='cooked'&&x.source.includes('Anses'))));
 // Pintade cooked is absent (only raw references exist): keep the cooked wording and
 // supplied mass through handoff, never substitute a raw reference or a model estimate.
 const pintadeBefore=await page.evaluate(()=>JSON.stringify(NU().log));
 await page.evaluate(()=>{ciqualSearch=async()=>[]});await page.click('#nuMealAdd');await page.fill('#nuAsk','180 g de pintade cuite');await page.click('#nuAskBtn');await page.waitForSelector('#sbSheet:not([hidden])');
 assert.match(await page.inputValue('#sbIn'),/180 g de pintade cuite/);assert.equal(await page.evaluate(()=>nuPending),null);
 await page.click('#sbSend');await until(page,()=>sbMsgs('forme').filter(x=>x.role==='assistant').length===3,'cooked pintade refusal after local miss');
 const pintade=await page.evaluate(()=>({user:sbMsgs('forme').filter(x=>x.role==='user').at(-1).content,answer:sbMsgs('forme').filter(x=>x.role==='assistant').at(-1)}));
 assert.match(pintade.user,/180 g de pintade cuite/);assert.deepEqual(pintade.answer.actions,[]);assert.doesNotMatch(pintade.answer.content,/\d.{0,20}(?:kcal|kj|g de prot)/is);
 assert.equal(await page.locator('.sb-msg.bot').last().locator('[data-sbact]').count(),0);assert.equal(await page.evaluate(()=>JSON.stringify(NU().log)),pintadeBefore,'pintade cuite sans référence enregistrée');
 assert.ok(await page.locator('.sb-msg.bot').last().locator('[data-sbsearch]').count(),'pintade : recherche proposée');
 // An out-of-table menu cannot expose save_menu or mutate a previously confirmed menu.
 await page.evaluate(()=>{sbClose();nuMealClose(false);data.ui.nuTab='menu';show('nutri');const mp=nuMP();mp.type='dinner';mp.one.dinner=983;mpSet(mp,'dinner','weighing_mode','cooked');renderMenuForm()});
 const badBefore=await page.evaluate(()=>JSON.stringify({menu:NU().menu,log:NU().log}));badMenu=true;
 await page.click('#nuMenuBtn');await page.waitForSelector('#sbSheet:not([hidden])');await page.click('#sbSend');await until(page,()=>sbMsgs('forme').filter(x=>x.role==='assistant').length===4,'unknown menu rejection');
 const refused=await page.evaluate(()=>sbMsgs('forme').filter(x=>x.role==='assistant').at(-1));assert.deepEqual(refused.actions,[]);assert.equal(await page.locator('.sb-msg.bot').last().locator('[data-sbact]').count(),0);
 assert.equal(await page.evaluate(()=>JSON.stringify({menu:NU().menu,log:NU().log})),badBefore,'menu hors table enregistré');
 assert.deepEqual(errors,[]);await page.close();console.log(`nutrition v83 ${width}/${fallback?'fallback':'React'}/${lang}: cooked rice + meat, 983 kcal preview/confirmation/reload, 2-meal remaining budget OK`);
 }}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
