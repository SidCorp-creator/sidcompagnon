const assert=require('node:assert/strict'),fs=require('node:fs');
const engine=new Function(fs.readFileSync('supabase/functions/_shared/nutrition-menu.js','utf8').replace('export function','function')+';return createNutritionMenu()')();
// v91 : Sid'Bot et sa fonction serveur sont retirés ; on garde ici le moteur partagé (_shared/nutrition-menu.js) utilisé par l'app et le connecteur.
const request={id:'menu-983',date:'2026-11-11',weighing_mode:'cooked',budget_kind:'meal',meals:[{slot:'dinner',name:'Dîner',kcal:983}],must_include:'wrap, viande hachée cuite au four, frites au four',avoid:'',notes:''};
const food=(name,g,kcal,weight_state='cooked')=>({name,g,kcal,p:10,c:20,f:5,weight_state});
const payload={request_id:request.id,meals:[{slot:'dinner',name:'Wrap, viande hachée et frites au four',items:[food('Wrap',80,240,'unspecified'),food('Viande hachée cuite au four',150,330),food('Frites au four',200,323),food('Huile',10,90,'unspecified')]}]};
assert.throws(()=>engine.item({...food('riz',180,266),yield_factor:3}));
const estimated=engine.item({...food('Riz blanc long poli bouilli',180,266),cooking_method:'boiled',estimated:true,yield_factor:2.98,yield_source:'https://www.fao.org/uploads/media/bognar_bfe-r-02-03.pdf#page=38'});assert.equal(estimated.estimated,true);
assert.equal(engine.inferState('Poulet, filet sans peau grillé/poêlé'),'cooked');assert.equal(engine.inferState('Riz basmati, cru'),'raw');
const two={...request,id:'two',budget_kind:'remaining',meals:[{slot:'lunch',name:'Déjeuner',kcal:600},{slot:'dinner',name:'Dîner',kcal:800}]};
const response={request_id:'two',meals:two.meals.map(m=>({...m,items:[food('Riz basmati cuit',200,m.kcal)]}))};assert.equal(engine.menu(response,two).meals.length,2);
assert.throws(()=>engine.menu({...response,meals:[response.meals[0]]},two));
assert.match(engine.prompt(request),/Poids APRÈS cuisson/);assert.match(engine.prompt({...request,weighing_mode:'unspecified'}),/Poids AVANT cuisson/);assert.ok(engine.prompt(request).length<260,'message visible court');
console.log('nutrition menu (moteur partagé): rendement, état cuit/cru, budget à deux repas, message court OK');
