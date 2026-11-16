// v85 : Sid'Bot et la nutrition, de bout en bout sur le vrai gestionnaire (fournisseur simulé).
// Il ne demande jamais les calories ; les valeurs viennent de la table ; un menu aux totaux faux n'est jamais renvoyé.
const assert=require('node:assert/strict');
const core=require('./sidbot-loader.cjs');
const config={SUPABASE_URL:'https://db.test',SUPABASE_SERVICE_ROLE_KEY:'test',SIDBOT_PROVIDER:'groq',SIDBOT_FREE_PLAN_CONFIRMED:'true',SIDBOT_API_KEY:'test'};
const EMOJI=/\p{Extended_Pictographic}/u;
async function run(body,answers){let calls=0,quotas=0;const sent=[];
  const handler=core.createHandler(k=>config[k],async(url,opt)=>{
    if(url.endsWith('/auth/v1/user'))return Response.json({id:'test'});
    if(url.includes('/rpc/')){quotas++;return Response.json({used:1,limit:20})}
    const a=answers[Math.min(calls,answers.length-1)];calls++;sent.push(JSON.parse(opt.body));
    return typeof a==='number'?Response.json({error:{code:'bad'}},{status:a}):Response.json({choices:[{message:{content:JSON.stringify(a)}}]})});
  const res=await handler(new Request('https://test',{method:'POST',headers:{Authorization:'Bearer test'},body:JSON.stringify({app:'forme',locale:'fr',context:{today:'2026-11-13'},...body})}));
  return {status:res.status,out:await res.json(),calls,quotas,sent}}
const user=content=>({messages:[{role:'user',content}]});
const meal=(items,extra={})=>({reply:'Combien de calories fait ce repas ? 😋',actions:[{type:'log_meal',label:'Repas',payload:{date:'2026-11-13',name:'Repas',items,...extra}}]});
(async()=>{
  // 1. « j'ai mangé 50 g de flocons d'avoine » : aucune question, aucun appel au modèle, aucun quota consommé
  {const r=await run(user("j'ai mangé 50 g de flocons d'avoine"),[{reply:'x',actions:[]}]);assert.equal(r.status,200);assert.equal(r.calls,0);assert.equal(r.quotas,0);
   const x=r.out.actions[0].payload.items[0];assert.deepEqual([x.kcal,x.p,x.c,x.f,x.qty],[187,6.7,30,3.5,'50 g']);assert.equal(r.out.reply,"Total : 187 kcal · P 6,7 g · G 30 g · L 3,5 g\nJe l'enregistre ?");
   assert.equal(core.validateResult(r.out,'forme',{}).actions.length,1,'proposition conforme au contrat des actions')}
  // 2. « 150 g de riz cru » (texte venu du formulaire Nutrition) : 525 kcal, fiche crue
  {const r=await run(user("J'ai mangé : 150 g de riz cru"),[{reply:'x',actions:[]}]);assert.equal(r.calls,0);assert.deepEqual([r.out.actions[0].payload.items[0].name,r.out.actions[0].payload.items[0].kcal],['Riz blanc cru',525])}
  // 3. quantité absente : portion standard, dite, sans question
  {const r=await run(user("j'ai mangé une banane et du riz"),[{reply:'x',actions:[]}]);assert.equal(r.calls,0);assert.match(r.out.reply,/portion standard retenue : Riz blanc cuit \(180 g\)/);assert.equal(r.out.actions[0].payload.items.length,2)}
  // Unknown and mixed meals block locally: no model, quota, partial totals or save action.
  for(const text of ["j'ai mangé 30 g de kombucha de yuzu","ce midi j'ai mangé 150 g de riz cru avec une sauce maison au yuzu"]){
    const r=await run(user(text),[meal([{name:'Kombucha de yuzu',qty:'30 g',g:30,kcal:12,p:0,c:3,f:0}])]);
    assert.equal(r.calls,0);assert.equal(r.quotas,0);assert.deepEqual(r.out.actions,[]);assert.match(r.out.reply,/Rechercher un aliment/);assert.doesNotMatch(r.out.reply,/kcal|Total/);
  }
  // Model/finalizer path: known values overwritten, missing references rejected, forged source ignored.
  {const r=core.finalizeMeal(meal([{name:'Riz cru',qty:'150 g',g:999,kcal:9999,p:1,c:1,f:1}]),'fr',false,"j'ai mangé 150 g de riz cru");
   assert.equal(r.actions[0].payload.items[0].kcal,525);
   for(const x of [{name:'Yuzu spécial',qty:'30 g',g:30,kcal:12,p:0,c:3,f:0,source:'table'}]){
     const out=core.finalizeMeal(meal([x]),'fr');assert.deepEqual(out.actions,[]);assert.doesNotMatch(out.reply,/kcal|Total/);
   }
  }
  {const r=core.finalizeMeal(meal([{name:'Riz basmati, cuit, sans sel ajouté',qty:'150 g',g:150,kcal:999,p:1,c:1,f:1}]),'fr',false,"j'ai mangé 150 g de Riz basmati, cuit, sans sel ajouté");assert.equal(r.actions[0].payload.items[0].kcal,222);
   const r2=core.finalizeMeal({reply:'Ce repas fait environ 900 kcal.',actions:[]},'fr');assert.doesNotMatch(r2.reply,/900|kcal/);}
  // Review: no model quantity is accepted as a person's measurement.
  {const out=core.finalizeMeal(meal([{name:'Riz cuit',qty:'150 g',g:150,kcal:1,p:1,c:1,f:1}]),'fr',false,"j'ai mangé du riz");
   assert.equal(out.actions[0].payload.items[0].g,180);assert.match(out.reply,/portion standard/);assert.doesNotMatch(out.reply,/Absent/);
   for(const reply of ['environ 70 cal','300 kJ','30 g de protéine','Protéines :\n30 g']){const x=core.finalizeMeal({reply,actions:[]});assert.doesNotMatch(x.reply,/\d/)}
  }
  // 7. une question générale reste une réponse du modèle, sans emoji
  {const r=await run(user('Explique-moi mes besoins'),[{reply:'Tes besoins dépendent de ton activité 💪.',actions:[]}]);assert.equal(r.out.reply,'Tes besoins dépendent de ton activité.');assert.equal(r.calls,1);assert.equal(r.sent[0].model,'openai/gpt-oss-120b');assert.equal(r.sent[0].response_format.type,'json_object')}
  // 8. menu : dîner 983 kcal, poids crus, viande hachée au four + frites au four + wrap. Le modèle ne donne que noms, grammes, cuisson, étapes.
  const request={id:'m983',date:'2026-11-13',weighing_mode:'raw',budget_kind:'meal',meals:[{slot:'dinner',name:'Dîner',kcal:983}],must_include:'viande hachée au four, frites au four, wrap',avoid:'champignons',notes:''};
  const dish=(extra=[])=>({meals:[{slot:'dinner',name:'Wrap bœuf et frites au four 🌯',items:[{name:'Wrap de blé',g:62,method:null,per100:null},{name:'Bœuf haché 5 % MG cru',g:150,method:'au four',per100:null},{name:'Frites surgelées pour four, crues',g:250,method:'au four',per100:null},{name:"Huile d'olive",g:5,method:null,per100:null},...extra],steps:['Cuire la viande hachée au four 15 min.','Cuire les frites au four.','Garnir le wrap.']}]});
  {const r=await run({task:'menu',...user('Prépare 1 repas : Dîner (983 kcal).'),context:{today:'2026-11-13',menu_request:request}},[dish()]);
   assert.equal(r.status,200);assert.equal(r.calls,1);assert.equal(r.sent[0].model,'openai/gpt-oss-120b');
   const sys=r.sent[0].messages[0].content;assert.match(sys,/RAW weight in grams, before cooking/);assert.match(sys,/Must include: viande hachée au four, frites au four, wrap\. Never use: champignons\./);assert.match(sys,/dinner "Dîner" = 983 kcal/);assert.match(sys,/Never ask a question/);
   assert.deepEqual(r.sent[0].response_format.json_schema.schema.properties.meals.items.properties.items.items.required,['name','g','method','per100']);
   const m=r.out.actions[0].payload.meals[0],sum=m.items.reduce((t,x)=>t+x.kcal,0);
   assert.ok(Math.abs(sum-983)<=983*.05,'±5 % ('+sum+')');assert.equal(r.out.reply,`Total : ${sum} kcal (objectif 983)\nJe l'enregistre ?`);
   assert.deepEqual(m.items.map(x=>x.name),['Wrap de blé','Bœuf haché 5 % MG cru','Frites surgelées pour four, crues',"Huile d'olive"]);assert.equal(m.items[0].g,62);assert.ok(m.items.every(x=>x.source==='table'&&x.g>0&&['kcal','p','c','f'].every(k=>typeof x[k]==='number')));
   assert.deepEqual(m.items.map(x=>x.weight_state),['unspecified','raw','raw','unspecified']);assert.equal(m.items[1].cooking_method,'au four');assert.equal(m.steps.length,3);assert.doesNotMatch(m.name,EMOJI);
   assert.equal(m.target,983);assert.equal(r.out.actions[0].payload.request_id,'m983')}
  // Unknown menu ingredients: no model-supplied per100 or totals, no silent substitution.
  for(const per100 of [[150,1,20,7],null,[900,60,60,60]]){
    const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:request}},[dish([{name:'Sauce au yuzu',g:20,method:null,per100}]),dish()]);
    assert.equal(r.calls,2);assert.ok(r.out.actions[0]);assert.match(r.sent[1].messages.at(-1).content,/outside KNOWN FOODS/);
  }
  {const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:{...request,must_include:'kombucha spécial yuzu'}}},[dish()]);assert.deepEqual(r.out.actions,[]);assert.match(r.out.reply,/kombucha spécial yuzu/);assert.equal(r.calls,0);assert.equal(r.quotas,0)}
  {const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:{...request,must_include:'riche en protéines'}}},[dish()]);assert.equal(r.calls,1);assert.ok(r.out.actions[0]);}
  {const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:request}},[dish([{name:'Sauce au yuzu',g:20,method:null,per100:[150,1,20,7]}])]);assert.equal(r.calls,2);assert.equal(r.out.error,'invalid_menu');}
  {const out=core.validateResult(core.finalizeMeal(meal([{name:'Mangue séchée',qty:'100 g',g:100,kcal:1,p:1,c:1,f:1}]),'fr',false,"j'ai mangé 100 g de mangue séchée"),'forme');assert.ok(out.choices[0].names.length);assert.deepEqual(out.actions,[])}
  // 10. aliment imposé absent → une relance ; le modèle pose une question au lieu d'un menu → une relance, puis erreur bornée (rien d'affiché)
  {const noWrap=dish();noWrap.meals[0].items.shift();const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:request}},[noWrap,dish()]);
   assert.equal(r.calls,2);assert.match(r.sent[1].messages.at(-1).content,/a requested food is missing \(wrap\)/);assert.equal(r.status,200);
   const q=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:request}},[{reply:'Quel poids veux-tu ?',actions:[]}]);assert.equal(q.calls,2);assert.equal(q.out.error,'invalid_menu');assert.equal(q.out.actions,undefined)}
  // 10 bis. « à éviter : lait » écarte aussi le fromage ; un aliment évité cité dans les étapes est refusé ; per100 incohérent refusé
  {const ctx=av=>({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:{...request,avoid:av}}});
   const cheese=await run(ctx('lait'),[dish([{name:'Emmental',g:20,method:null,per100:null}]),dish()]);assert.equal(cheese.calls,2);assert.match(cheese.sent[1].messages.at(-1).content,/never wants \(lait\)/);
   const st=dish();st.meals[0].steps.push('Ajouter des champignons.');const steps=await run(ctx('champignons'),[st,dish()]);assert.equal(steps.calls,2);
   const odd=await run(ctx(''),[dish([{name:'Sauce au yuzu',g:20,method:null,per100:[900,60,60,60]}]),dish()]);assert.equal(odd.calls,2);assert.ok(odd.out.actions[0])}
  // 11. menu trop loin de la cible pour être ajusté (un seul wrap) → jamais affiché
  {const tiny={meals:[{slot:'dinner',name:'Wrap',items:[{name:'Wrap de blé',g:62,method:null,per100:null}],steps:[]}]};
   const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:{...request,must_include:'',avoid:''}}},[tiny]);assert.equal(r.calls,2);assert.equal(r.out.error,'invalid_menu');assert.match(r.sent[1].messages.at(-1).content,/portions are too far from the meal kcal/)}
  // 12. deux repas sur le reste de la journée : chaque repas tient son budget, le total est annoncé
  {const two={...request,id:'two',budget_kind:'remaining',must_include:'',avoid:'',meals:[{slot:'lunch',name:'Déjeuner',kcal:600},{slot:'dinner',name:'Dîner',kcal:800}]};
   const m=slot=>({slot,name:'Riz poulet',items:[{name:'Riz basmati cru',g:80,method:null,per100:null},{name:'Filet de poulet cru',g:150,method:'poêle',per100:null},{name:'Brocoli',g:150,method:'vapeur',per100:null},{name:"Huile d'olive",g:8,method:null,per100:null}],steps:['Cuire le riz.','Poêler le poulet.']});
   const r=await run({task:'menu',...user('Menu'),context:{today:'2026-11-13',menu_request:two}},[{meals:[m('lunch'),m('dinner')]}]);
   const sums=r.out.actions[0].payload.meals.map(x=>x.items.reduce((t,y)=>t+y.kcal,0));assert.ok(Math.abs(sums[0]-600)<=30&&Math.abs(sums[1]-800)<=40,sums.join());
   assert.equal(r.out.reply,`Déjeuner : ${sums[0]} kcal (objectif 600)\nDîner : ${sums[1]} kcal (objectif 800)\nTotal : ${sums[0]+sums[1]} kcal (objectif 1400)\nJe l'enregistre ?`)}
  // 13. Groq refuse le schéma strict (400) : une seule bascule sur le mode JSON simple, sans consommer la relance
  {const r=await run({task:'menu',...user('Dîner'),context:{today:'2026-11-13',menu_request:request}},[400,dish()]);assert.equal(r.status,200);assert.equal(r.calls,2);assert.equal(r.sent[1].response_format.type,'json_object');assert.equal(r.sent[1].reasoning_effort,undefined)}
  // 14. photo sans quantité fournie : jamais de grammage estimé ni de proposition chiffrée
  {const img='data:image/jpeg;base64,'+Buffer.from('x').toString('base64');const cfg=config.SIDBOT_VISION_MODEL;config.SIDBOT_VISION_MODEL='vision-test';
   const r=await run({messages:[{role:'user',content:'Voici la photo de mon assiette : estime ce que j\'ai mangé.',image:img}]},[meal([{name:'Œuf au plat',qty:'2',g:100,kcal:50,p:1,c:1,f:1}])]);config.SIDBOT_VISION_MODEL=cfg;
   assert.equal(r.sent[0].model,'vision-test');assert.match(r.sent[0].messages[0].content,/Photo: list only the foods you clearly see/);assert.deepEqual(r.out.actions,[]);assert.match(r.out.reply,/quantités pesées/);assert.doesNotMatch(r.out.reply,/kcal/)}
  console.log('nutrition sidbot: oats without model or quota / raw rice / missing quantity / unknown food blocked without model / wrong values corrected / menu 983 raw fitted, strict schema, include+avoid, no estimates, repair once, bounded error / two meals / strict fallback / photo OK');
})().catch(e=>{console.error(e);process.exitCode=1});
