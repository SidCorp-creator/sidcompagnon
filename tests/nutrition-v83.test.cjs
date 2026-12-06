// Nutrition v83 in the real UI (fake Supabase): cooked weighing, 983 kcal dinner request, two-meal remaining budget, cooked Ciqual foods.
// v91: Sid'Bot removed. Menu requests are stored durably (NU().menuRequest, checked server-side by the Sid'note connector) and handed
// to Claude (#ncSheet); foods missing from the local tables go to Claude too, never with an app-side estimate.
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
async function until(page,check,label){const end=Date.now()+15000;while(Date.now()<end){if(await page.evaluate(check))return;await new Promise(r=>setTimeout(r,100))}
 const state=await page.evaluate(()=>({view:data.ui.view,nutritionBusy:nuBusy,pending:!!nuPending,request:!!NU().menuRequest}));
 throw Error('Timed out waiting for '+label+': '+JSON.stringify(state));}
const prompt=page=>page.locator('#ncBody .ai-prompt').innerText();
(async()=>{const browser=await chromium.launch();try{for(const [width,fallback,lang] of [[390,false,"fr"],[1280,true,"fr"],[390,false,"en"]]){
 const page=await browser.newPage({viewport:{width,height:900}}),errors=[];page.on('pageerror',e=>(errors.push(e.message),console.error(e.stack)));
 await page.addInitScript(({fallback,lang})=>{window.__noIntro=true;window.__noIslands=fallback;localStorage.setItem('sidnote-lang',JSON.stringify(lang))},{fallback,lang});
 const bot=[];await page.route('**/functions/v1/nutrition',r=>r.fulfill({json:{result:null}}));
 await page.route('**/functions/v1/sidbot',r=>{bot.push(r.request().url());r.fulfill({json:{}})});
 await page.goto('http://localhost:'+(process.env.SID_SITE_PORT||8766));
 await page.fill('#aName','Nutrition v83');await page.fill('#aEmail',`v83-${width}-${Date.now()}@test.be`);await page.fill('#aPw','secret11');await page.fill('#aPw2','secret11');await page.check('#aAgree');await page.click('#aBtn');await page.click('#onbSkip');
 await page.evaluate(()=>{data.nutri={consent:new Date().toISOString(),profile:{notes:'',goal:'maintain'},plan:{kcal:2400,p:140,c:280,f:80,bmr:1700,tdee:2400,warn:[]},log:[]};data.ui.nuTab='menu';show('nutri')});
 await page.click('[data-mtype="dinner"]');await page.evaluate(()=>{nuMP().one.dinner=983;renderMenuForm()});await page.selectOption('#nuWeighingMode','cooked');
 await page.fill('#nuInclude','wrap, viande hachée cuite au four, frites au four');await page.click('#nuMenuBtn');await page.waitForSelector('#ncSheet:not([hidden])');
 let q=await prompt(page);assert.match(q,lang==='en'?/AFTER cooking/:/APRÈS cuisson/);assert.match(q,/983/);assert.match(q,lang==='en'?/^With Sid'note/:/^Avec Sid'note/);assert.match(q,/nutrition_journee/);assert.match(q,/enregistrer_menu/);
 const req=await page.evaluate(()=>NU().menuRequest);assert.equal(req.weighing_mode,'cooked');assert.deepEqual(req.meals.map(m=>[m.slot,m.kcal]),[['dinner',983]]);assert.match(req.must_include,/wrap/);assert.ok(q.includes(req.id),'request_id in the prompt');
 assert.match(await page.getAttribute('#ncGo','href'),/^https:\/\/claude\.ai\/new\?q=/);
 assert.equal(await page.evaluate(()=>NU().menu?.meals?.length||0),0);assert.equal(await page.evaluate(()=>NU().log.length),0);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'no horizontal overflow');
 await page.screenshot({path:`tests/out/v83-menu-${width}-${lang}.png`});
 // Closing the sheet saves nothing; the request and weighing preference stay durable across a reload and can be resumed.
 await page.click('#ncClose');await page.reload();await until(page,()=>typeof NU==='function'&&NU().menuRequest,'persisted menu request');
 assert.equal(await page.evaluate(()=>NU().menuRequest.weighing_mode),'cooked');assert.equal(await page.evaluate(()=>NU().menuRequest.id),req.id);
 await page.evaluate(()=>{data.ui.nuTab='menu';show('nutri');renderNutri()});await page.click('#nuResumeMenu');await page.waitForSelector('#ncSheet:not([hidden])');
 assert.ok((await prompt(page)).includes(req.id),'resume: same request');await page.click('#ncClose');
 assert.equal(await page.evaluate(()=>NU().menu?.meals?.length||0),0);
 assert.deepEqual(await page.evaluate(()=>{const oil={name:"Huile d'olive",qty:'10 g',g:10,kcal:90,p:0,c:0,f:10};scaleQty(oil,'20 g');return [oil.g,oil.kcal]}),[20,180]);
 // Two meals share the remaining allowance, never the whole daily target each.
 await page.evaluate(async()=>{NU().log=[{id:uid(),day:iso(today()),kcal:1000}];const mp=nuMP();mp.type='day';mp.pick={breakfast:false,lunch:true,dinner:true};mp.snacks=0;mp.kcals=null;mp.budget_kind='remaining';mpSet(mp,'day','weighing_mode','cooked');data.ui.nuTab='menu';NU().upd=Date.now();show('nutri');renderNutri();save();await push()});
 await page.click('#nuMenuBtn');await page.waitForSelector('#ncSheet:not([hidden])');
 const two=await page.evaluate(()=>NU().menuRequest);assert.notEqual(two.id,req.id);assert.equal(two.budget_kind,'remaining');assert.equal(two.meals.length,2);assert.equal(two.meals.reduce((s,m)=>s+m.kcal,0),1400);
 assert.ok((await prompt(page)).includes(two.id));await page.click('#ncClose');assert.equal(await page.evaluate(()=>NU().log.length),1);
 // Single food natural text uses actual cooked Ciqual composition, no yield guess.
 await page.evaluate(async()=>{NU().log=[];data.ui.nuTab='day';renderNutri()});await page.click('#nuMealAdd');
 await page.fill('#nuAsk',"j'ai pesé 180 g de riz basmati cuit");await page.click('#nuAskBtn');await until(page,()=>nuPending?.items?.length,'cooked food preview');
 assert.equal(await page.evaluate(()=>nuPending.items[0].kcal),266);assert.equal(await page.evaluate(()=>nuPending.items[0].weight_state),'cooked');await page.click('#nuResult [data-nuadd]');
 await page.click('#nuMealAdd');await page.fill('#nuAsk','180 g de poulet filet sans peau grillé');await page.click('#nuAskBtn');await until(page,()=>nuPending?.items?.length,'cooked food preview');
 assert.equal(await page.evaluate(()=>nuPending.items[0].kcal),254);await page.click('#nuResult [data-nuadd]');
 assert.ok(await page.evaluate(()=>NU().log.every(x=>x.weight_state==='cooked'&&x.source.includes('Anses'))));
 // Pintade cooked is absent (only raw references exist): keep the cooked wording and supplied mass in the handoff to Claude,
 // never substitute a raw reference or an app-side estimate.
 const pintadeBefore=await page.evaluate(()=>JSON.stringify(NU().log));
 await page.evaluate(()=>{ciqualSearch=async()=>[]});await page.click('#nuMealAdd');await page.fill('#nuAsk','180 g de pintade cuite');await page.click('#nuAskBtn');await page.waitForSelector('#ncSheet:not([hidden])');
 q=await prompt(page);assert.match(q,/180 g de pintade cuite/);assert.match(q,/noter_repas/);assert.equal(await page.evaluate(()=>nuPending),null);
 assert.equal(await page.evaluate(()=>JSON.stringify(NU().log)),pintadeBefore,'cooked pintade without reference not saved');
 assert.equal(bot.length,0,'no Sid\'Bot call');
 assert.deepEqual(errors,[]);await page.close();console.log(`nutrition v83 ${width}/${fallback?'fallback':'React'}/${lang}: cooked rice + meat, 983 kcal request to Claude/reload/resume, 2-meal remaining budget, unknown food to Claude OK`);
 }}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
