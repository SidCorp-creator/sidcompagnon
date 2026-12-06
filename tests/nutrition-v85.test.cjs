// v85 : parcours Nutrition dans l'app (faux Supabase). v91 : Sid'Bot retiré ; les aliments connus sont chiffrés par la table locale,
// une demande de menu est gardée (NU().menuRequest) et part chez Claude (fenêtre #ncSheet, connecteur Sid'note).
const {chromium}=require('../app/node_modules/playwright'),assert=require('node:assert/strict');
// CSP stricte : pas de waitForFunction (évaluation de chaîne refusée), on interroge la page à intervalles
const until=async(page,fn,label)=>{for(let i=0;i<150;i++){if(await page.evaluate(fn))return;await page.waitForTimeout(100)}throw Error('Attente dépassée : '+label)};
(async()=>{const browser=await chromium.launch();try{for(const fallback of [false,true]){
 const page=await browser.newPage({viewport:{width:390,height:844}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(f=>{window.__noIntro=true;window.__noIslands=f},fallback);
 const calls=[];
 await page.route('**/functions/v1/nutrition',r=>r.fulfill({json:{result:null}}));
 await page.route('**/functions/v1/sidbot',r=>{calls.push(r.request().url());r.fulfill({json:{}})});
 await page.goto('http://localhost:'+(process.env.SID_SITE_PORT||8766));
 await page.fill('#aName','Nutrition v85');await page.fill('#aEmail',`v85-${fallback}-${Date.now()}@test.be`);await page.fill('#aPw','secret11');await page.fill('#aPw2','secret11');await page.check('#aAgree');await page.click('#aBtn');await page.click('#onbSkip');
 await page.evaluate(()=>{data.nutri={consent:new Date().toISOString(),profile:{notes:'',goal:'maintain'},plan:{kcal:2400,p:140,c:280,f:80,bmr:1700,tdee:2400,warn:[]},log:[{id:'a',day:iso(today()),name:'Déjeuner',kcal:1417,p:60,c:150,f:50}]};
   const mp=nuMP();mp.pick={breakfast:false,lunch:true,dinner:true};mp.snacks=0;data.ui.nuTab='menu';show('nutri')});
 // réglage durable « Je n'aime pas » : pastille ajoutée, champ vidé après envoi
 await page.fill('#nuAlways [data-nualf="avoid"] input','champignons');await page.press('#nuAlways [data-nualf="avoid"] input','Enter');
 assert.equal(await page.inputValue('#nuAlways [data-nualf="avoid"] input'),'','champ vidé après ajout');assert.deepEqual(await page.evaluate(()=>nuMP().always.avoid.map(x=>x.t)),['champignons']);assert.ok(await page.evaluate(()=>!!nuMP().always.avoid[0].id),'entrée avec identifiant (fusion entre appareils)');
 assert.match(await page.locator('#nuAlways .nu-al-chips').first().innerText(),/champignons/);
 // 1. « 50 g de flocons d'avoine » (formulaire) → table locale, aucun appel réseau, rien d'enregistré avant « Ajouter »
 await page.evaluate(()=>{data.ui.nuTab='day';renderNutri()});await page.click('#nuMealAdd');await page.fill('#nuAsk',"50 g de flocons d'avoine");await page.click('#nuAskBtn');await until(page,()=>nuPending&&nuPending.items.length,'aperçu local');
 assert.equal(await page.evaluate(()=>NU().log.length),1,'rien noté avant le toucher');assert.ok(await page.evaluate(()=>!$('ncSheet')||$('ncSheet').hidden),'Claude ne s\'ouvre pas pour un aliment connu');
 await page.click('#nuResult [data-nuadd]');assert.deepEqual(await page.evaluate(()=>{const x=NU().log.at(-1);return [x.name,x.kcal,x.p,x.c,x.f,x.day===iso(today())]}),["Flocons d'avoine",187,6.7,30,3.5,true]);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'pas de débordement horizontal');
 // 2. menu du soir : demande gardée (kcal restantes exactes, poids crus, « je n'aime pas » joint) puis Claude, sans aucun menu écrit ici
 const left=await page.evaluate(()=>Math.round(dayTarget(iso(today())).kcal-NU().log.filter(x=>x.day===iso(today())).reduce((t,x)=>t+x.kcal,0)));
 await page.evaluate(l=>{data.ui.nuTab='menu';renderNutri();const mp=nuMP();mp.type='dinner';mp.one.dinner=l;renderMenuForm()},left);
 await page.fill('#nuInclude','viande hachée au four, frites au four et wrap');await page.click('#nuMenuBtn');await page.waitForSelector('#ncSheet:not([hidden])');
 const r=await page.evaluate(()=>NU().menuRequest);assert.deepEqual(r.meals.map(m=>[m.slot,m.kcal]),[['dinner',left]]);assert.equal(r.weighing_mode,'raw');assert.equal(r.avoid,'champignons');assert.match(r.must_include,/viande hachée au four/);
 const q=await page.locator('#ncBody .ai-prompt').innerText();assert.match(q,/^Avec Sid'note/);assert.match(q,/nutrition_journee/);assert.match(q,/enregistrer_menu/);assert.ok(q.includes(r.id),'request_id dans le message');assert.ok(q.includes(String(left)));
 assert.equal(await page.evaluate(()=>NU().menu?.meals?.length||0),0,'aucun menu écrit par l\'app');assert.equal(await page.evaluate(()=>NU().log.length),2,'un menu demandé ne va pas au journal');
 assert.deepEqual(await page.evaluate(()=>mpAlways().avoid),['champignons'],'le réglage durable survit à la demande');await page.click('#ncClose');
 // 3. formulaire « Ajouter ce que tu manges » : « 50 g de flocons d'avoine et 2 œufs » → résultat direct, sans ouvrir Claude
 await page.evaluate(()=>{data.ui.nuTab='day';renderNutri()});await page.click('#nuMealAdd');await page.fill('#nuAsk',"50 g de flocons d'avoine et 2 œufs");await page.click('#nuAskBtn');await until(page,()=>nuPending&&nuPending.items.length,'état attendu');
 assert.deepEqual(await page.evaluate(()=>[nuPending.items[0].name,nuPending.items[0].kcal,nuPending.items[0].weight_state,$('ncSheet').hidden]),["Flocons d'avoine",187,'unspecified',true]);assert.equal(calls.length,0,'aucun appel à Sid\'Bot');
 assert.deepEqual(await page.evaluate(()=>[nuPending.items[1].name,nuPending.items[1].kcal,!!nuPending.items[1].extra]),['Œuf entier',154,false]);
 assert.deepEqual(errors,[]);await page.screenshot({path:`tests/out/v85-nutrition-${fallback?'secours':'react'}.png`});await page.close();console.log('nutrition v85',fallback?'secours':'React','OK')}
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
