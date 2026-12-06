// Real source functions in Chromium: client boundaries, without rebuilding site/app.js.
const fs=require('node:fs'),assert=require('node:assert/strict');
const {chromium}=require('../app/node_modules/playwright'),ts=require('../app/node_modules/typescript');
const read=p=>fs.readFileSync(p,'utf8');
function fn(file,name){const s=ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true);return s.statements.find(n=>ts.isFunctionDeclaration(n)&&n.name.text===name).getText(s)}
(async()=>{const browser=await chromium.launch();try{
 for(const width of [390])for(const colorScheme of ['light']){
  const page=await browser.newPage({viewport:{width,height:844},colorScheme});
  await page.addScriptTag({content:read('app/src/shell/39c-table-nutrition.js')});
  await page.addScriptTag({content:read('app/src/shell/39b-menu-contrat.js')});
  await page.evaluate(rows=>nutritionTable.setCatalogue(rows),JSON.parse(read('site/ciqual-2025.json')).foods);
  await page.addScriptTag({content:`
    let LANG='fr',nuDay='2026-11-16';const state={foodWeighingMode:'cooked'};
    const NU=()=>state,iso=()=> '2026-11-16',today=()=>new Date(),L=x=>x;
    ${fn('app/src/shell/39-nutrition.js','nuTableMeal')}
  `});
  // v91 : Sid'Bot retiré ; la table de référence chiffre seule les aliments connus, un aliment inconnu (même mêlé à un connu) part chez Claude
  const out=await page.evaluate(()=>{
    const oats=nuTableMeal("50 g de flocons d'avoine"),mixed=nuTableMeal("50 g de flocons d'avoine et 30 g de kombucha spécial yuzu");
    LANG='en';const english=nuTableMeal('30 g of special yuzu kombucha');LANG='fr';
    // Direct canonical reference lookup remains exact even when a display name contains commas.
    const ref=nutritionTable.recalcItem({name:'Riz basmati, cuit, sans sel ajouté',g:150,kcal:1});
    const forged=nutritionTable.referenceItems([{name:'Kombucha spécial yuzu',qty:'30 g',g:30,kcal:1,p:1,c:1,f:1,source:'table'}]);
    return {oats,mixed,english,ref,forged};
  });
  assert.equal(out.oats._src,'table');assert.deepEqual(out.oats.items.map(x=>[x.kcal,x.protein_g,x.carbs_g,x.fat_g,x.source]),[[187,6.7,30,3.5,'table']]);
  assert.equal(out.mixed,null,'aliment inconnu : pas de total partiel');assert.equal(out.english,null);
  assert.equal(out.ref.source,'table');assert.equal(out.ref.kcal,222);assert.ok(!out.forged,'source « table » forgée refusée');
  const gone=['nuLogFromBot','nuTableMeal'].filter(n=>!read('app/src/shell/39-nutrition.js').includes('function '+n+'('));assert.deepEqual(gone,['nuLogFromBot']);
  for(const n of ['nuSaveMenu','nuMenuRequestFromText'])assert.ok(!read('app/src/shell/40-vues-semaine-mois-annee.js').includes('function '+n+'('),n+' retiré');
  assert.ok(!fs.existsSync('app/src/shell/32-sidbot.js'),'32-sidbot.js retiré');
  await page.close();console.log(`nutrition v86 client source (table locale, sans Sid'Bot): ${width}px ${colorScheme} OK`);
 }
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
