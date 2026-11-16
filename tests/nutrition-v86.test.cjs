// Real source functions in Chromium: client boundaries, without rebuilding site/app.js.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('../app/node_modules/playwright'),ts=require('../app/node_modules/typescript');
const read=p=>fs.readFileSync(p,'utf8');
function fn(file,name){const s=ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true);return s.statements.find(n=>ts.isFunctionDeclaration(n)&&n.name.text===name).getText(s)}
(async()=>{const browser=await chromium.launch();try{
 for(const width of [320,390,1280])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:844},colorScheme});
  await page.addScriptTag({content:read('app/src/shell/39c-table-nutrition.js')});
  await page.addScriptTag({content:read('app/src/shell/39b-menu-contrat.js')});
  await page.evaluate(rows=>nutritionTable.setCatalogue(rows),JSON.parse(read('site/ciqual-2025.json')).foods);
  await page.addScriptTag({content:`
    let LANG='fr',saved=[],writes=0,nuDay='2026-11-16';const state={foodWeighingMode:'cooked'};
    const NU=()=>state,SB_D=/^\\d{4}-\\d{2}-\\d{2}$/,SB_T=/^([01]\\d|2[0-3]):[0-5]\\d$/;
    const iso=()=> '2026-11-16',today=()=>new Date(),L=x=>x;
    const nuAddItems=items=>saved.push(...items),renderNutri=()=>{},save=()=>writes++,renderNuMenu=()=>{},mpWipe=()=>{},nuMP=()=>({});
    ${fn('app/src/shell/39-nutrition.js','nuLogFromBot')}
    ${fn('app/src/shell/39-nutrition.js','nuTableMeal')}
    ${fn('app/src/shell/40-vues-semaine-mois-annee.js','nuSaveMenu')}
    ${fn('app/src/shell/32-sidbot.js','sbActOk')}
    ${fn('app/src/shell/32-sidbot.js','sbLocalMeal')}
    let sbApp='forme',chosen='',history=[];const sbMsgs=()=>history,esc=x=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
    const field=document.createElement('textarea');field.id='sbIn';document.body.append(field);const $=id=>document.getElementById(id),sbSend=()=>{chosen=field.value};
    ${fn('app/src/shell/32-sidbot.js','sbFoodChoices')}
    ${fn('app/src/shell/32-sidbot.js','sbFoodButtons')}
    ${fn('app/src/shell/32-sidbot.js','sbChoiceText')}
    ${fn('app/src/shell/32-sidbot.js','sbChooseFood')}
  `});
  const out=await page.evaluate(()=>{
    const x={name:'Flocons d’avoine',qty:'50 g',g:50,kcal:1,p:1,c:1,f:1};
    const payload=items=>({date:'2026-11-16',name:'Repas',items});
    const a={type:'log_meal',payload:payload([x])};
    const accepted=sbActOk(a),corrected=a.payload.items[0].kcal;
    const added=nuLogFromBot(payload([x]));
    const bad={...x,name:'Kombucha spécial yuzu',source:'table',estimated:false};
    const refused=!sbActOk({type:'log_meal',payload:payload([bad])})&&!nuLogFromBot(payload([bad]))&&!nuLogFromBot(payload([x,bad]));
    const local=sbLocalMeal("j'ai mangé 50 g de flocons d'avoine et 30 g de kombucha spécial yuzu");
    LANG='en';const english=sbLocalMeal('I ate 30 g of special yuzu kombucha');LANG='fr';
    // Direct canonical reference lookup remains exact even when a display name contains commas.
    const ref=nutritionTable.recalcItem({name:'Riz basmati, cuit, sans sel ajouté',g:150,kcal:1});
    state.menuRequest={id:'r',date:'2026-11-16',weighing_mode:'raw',meals:[{slot:'dinner',name:'Dîner',kcal:350}]};
    const menu=items=>({request_id:'r',meals:[{slot:'dinner',name:'Riz',items}]});
    const badMenu=!nuSaveMenu(menu([bad]));
    const goodMenu=nuSaveMenu(menu([{name:'Riz blanc cru',g:100,kcal:350,p:1,c:1,f:1,weight_state:'raw'}]));
    const proposal=sbLocalMeal("j'ai mangé 100 g de mangue séchée");
    history=[{id:'choice',sourceText:"j'ai mangé 100 g de mangue séchée",choices:proposal.choices}];
    const container=document.createElement('div');container.innerHTML=sbFoodButtons(history[0]);document.body.append(container);
    const buttons=[...container.querySelectorAll('[data-sbfood]')];
    container.addEventListener('click',e=>{const b=e.target.closest('[data-sbfood]');if(b){const [mid,i,j]=b.dataset.sbfood.split(':');sbChooseFood(mid,+i,+j)}});
    const untouched=chosen==='';buttons[0].click();const selected=sbLocalMeal(chosen);
    const choiceState={untouched,chosen,selected,heights:buttons.map(b=>b.getBoundingClientRect().height),search:!!container.querySelector('[data-sbsearch]')};
    return {choiceState,accepted,corrected,added,refused,saved:saved.map(x=>x.kcal),local,english,ref,badMenu,goodMenu,writes};
  });
  assert.equal(out.choiceState.untouched,true);assert.equal(out.choiceState.search,true);assert.ok(out.choiceState.heights.every(h=>h>=44));assert.ok(out.choiceState.selected.actions[0]);assert.equal(out.choiceState.selected.actions[0].payload.items[0].g,100);
  assert.equal(out.accepted,true);assert.equal(out.corrected,187);assert.equal(out.added,true);assert.equal(out.refused,true);assert.deepEqual(out.saved,[187]);
  assert.deepEqual(out.local.actions,[]);assert.match(out.local.reply,/Rechercher un aliment/);assert.doesNotMatch(out.local.reply,/kcal|Total/);
  assert.deepEqual(out.english.actions,[]);assert.match(out.english.reply,/Search for a food/);
  assert.equal(out.ref.source,'table');assert.equal(out.ref.kcal,222);assert.equal(out.badMenu,true);assert.equal(out.goodMenu,true);assert.equal(out.writes,1);
  await page.close();console.log(`nutrition v86 client source: ${width}px ${colorScheme} OK`);
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
