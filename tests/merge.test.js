// Fusion à 3 voies (v44.6) : une vieille copie d'appareil ne doit plus remettre en ligne ce qui a été modifié ou supprimé ailleurs.
// v60 (#3) : la fusion est maintenant en TypeScript (app/src/core/merge.ts → site/react/core.js). Ce test vérifie les deux versions :
// l'ancienne (gardée en secours dans app.js) et la nouvelle, sur les mêmes cas, puis compare leurs résultats sur des milliers de cas au hasard.
// Lance : node tests/merge.test.js (sources + bundles) ; SID_MERGE_SOURCES_ONLY=1 pour vérifier les sources sans build.
const {env,legacy:ctxOld,core}=require('./merge-sources.cjs');
const VERS=[["ancienne",ctxOld.mergeData],["nouvelle",(l,r,o)=>core.mergeData(l,r,o,env)]];
// Keep the original generated-artifact coverage in the normal integration suite.
if(!process.env.SID_MERGE_SOURCES_ONLY){
  const vm=require('node:vm'),{read}=require('./merge-sources.cjs');
  const src=read('site/app.js'),old={...env,window:{},ls:{get(){},set(){return true},del(){}},reportErr(){},console};
  vm.createContext(old);vm.runInContext(src.slice(src.indexOf('const baseKey='),src.indexOf('function schedulePush'))+';this.mergeData=mergeData',old);
  const bundle={window:{},console,TextEncoder,TextDecoder,btoa,atob,crypto:globalThis.crypto};vm.createContext(bundle);vm.runInContext(read('site/react/core.js'),bundle);
  if(!bundle.window.SCCore)throw Error('site/react/core.js ne définit pas SCCore');
  VERS.push(['ancienne bundle',old.mergeData],['nouvelle bundle',(l,r,o)=>bundle.window.SCCore.mergeData(l,r,o,env)]);
}
const C=x=>JSON.parse(JSON.stringify(x));let fail=0;
for(const [nom,M] of VERS){
  const ok=(c,m)=>{if(!c){fail++;console.log(`ÉCHEC (${nom}) :`,m)}};
  const base={todos:[{id:"a",title:"A"},{id:"b",title:"B"},{id:"c",title:"C"}],tasks:[{id:"t",title:"T",status:"à faire"}],prefs:{x:1,y:1},
    muscu:{plan:{id:"p1",v:2,upd:10},sessions:[{id:"s1",name:"Push",upd:10,grp:{id:"p1"}},{id:"s2",name:"Pull",upd:10,grp:{id:"p1"}}]}};
  const running={run:{se:"s1",t0:10,marks:{}},upd:20},stopped={run:null,upd:30};
  const clockBase={muscuClock:running};
  const remoteStop=M({muscuClock:{...running,upd:25}}, {muscuClock:stopped}, {base:clockBase}).muscuClock;
  ok(remoteStop.run===null&&remoteStop.upd===30,"l’arrêt du chrono doit gagner sur une mise à jour plus ancienne");
  ok(M({muscuClock:stopped},{muscuClock:{...running,upd:30}}).muscuClock.run===null,"l’arrêt doit gagner à horodatage égal");
  const stoppedTime={proj:null,start:0,upd:30},runningTime={proj:'p',start:10,upd:30,ack:20};
  for(const [l,r] of [[stoppedTime,runningTime],[runningTime,stoppedTime]]){
    ok(M({timeRun:l},{timeRun:r}).timeRun.proj===null,"temps : arrêt prioritaire à égalité");
    ok(M({timeRun:l},{timeRun:r},{base:{timeRun:l}}).timeRun.proj===null,"temps : arrêt prioritaire avec base");
  }
  const time=M({timeProjects:[{id:'p',name:'Ici',upd:1}],timeLog:[{id:'f-1',end:20,upd:1}]},{timeProjects:[{id:'p',name:'Là',upd:2}],timeLog:[{id:'f-1',end:30,upd:2},{id:'s2',end:40,upd:2}]});
  ok(time.timeProjects[0].name==='Là'&&time.timeLog.length===2&&time.timeLog[0].end===30,"temps : union et versions récentes");
  // le Mac (ou Claude) a modifié a, supprimé b (sans pierre tombale), changé un réglage, remplacé le programme
  const rem=C(base);rem.todos[0].title="A modifiée";rem.todos.splice(1,1);rem.prefs.x=2;
  rem.muscu.plan={id:"p2",v:2,upd:20};rem.muscu.sessions=[{id:"s3",name:"Nouveau",upd:20,grp:{id:"p2"}}];rem.del={s1:20,s2:20};
  // l'iPhone a une vieille copie, et a juste ajouté une tâche d
  const loc=C(base);loc.todos.push({id:"d",title:"D"});loc.ui={view:"home"};
  let m=M(loc,rem,{base});
  ok(m.todos.find(x=>x.id==="a").title==="A modifiée","la modification faite ailleurs est écrasée par la vieille copie");
  ok(!m.todos.some(x=>x.id==="b"),"une tâche supprimée ailleurs revient");
  ok(m.todos.some(x=>x.id==="d"),"la tâche ajoutée ici est perdue");
  ok(m.prefs.x===2,"réglage modifié ailleurs écrasé");
  ok(m.muscu.plan.id==="p2","l'ancien programme revient");
  ok(m.muscu.sessions.length===1&&m.muscu.sessions[0].id==="s3","des séances de l'ancien programme reviennent");
  ok(m.ui&&m.ui.view==="home","réglages de l'appareil perdus");
  // les deux ont modifié : ce qui a changé ici gagne, sans toucher au reste
  const loc2=C(base);loc2.tasks[0].status="fait";loc2.prefs.y=5;
  m=M(loc2,rem,{base});ok(m.tasks[0].status==="fait","la modification faite ici est perdue");ok(m.prefs.y===5&&m.prefs.x===2,"réglages mal fusionnés");
  // supprimé ici (même sans pierre tombale), inchangé ailleurs : ne revient pas
  const loc3=C(base);loc3.todos=loc3.todos.filter(x=>x.id!=="c");
  m=M(loc3,C(base),{base});ok(!m.todos.some(x=>x.id==="c"),"une tâche supprimée ici revient");
  // sans base (ancienne copie) : comportement d'avant, rien n'est perdu
  m=M(loc,rem);ok(m.todos.some(x=>x.id==="d")&&m.todos.some(x=>x.id==="a"),"sans base : données perdues");
  // une clé retirée ici (ex. coffre remis à zéro) ne revient pas
  const b4={vault:{id:"v",at:1},todos:[]},l4={todos:[]},r4=C(b4);m=M(l4,r4,{base:b4});ok(!("vault" in m),"clé supprimée ici revient");
  // effacement total : gagne toujours
  m=M(loc,{...C(rem),wipe:"2099"},{base});ok(m.wipe==="2099","l'effacement ne gagne plus");
  // notes modifiées des deux côtés depuis la dernière synchro : copie de conflit
  const nl={notes:[{id:"n",title:"Ici",body:"x",upd:300}]},nr={notes:[{id:"n",title:"Là",body:"y",upd:200}]};
  m=M(nl,nr,{since:100});ok(m.notes.length===2&&m.notes.some(x=>x.id==="n-c200"),"copie de conflit absente");
  // coffre plus récent ailleurs : il gagne
  m=M({vault:{id:"v1",at:1}},{vault:{id:"v2",at:5}});ok(m.vault.id==="v2","le coffre le plus récent ne gagne pas");
}
// comparaison sur des cas tirés au hasard (graine fixe : le test donne toujours le même résultat)
let seed=20261030;const rnd=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648,pick=a=>a[Math.floor(rnd()*a.length)],chance=p=>rnd()<p;
const now=Date.now(),ids=["a","b","c","d","e"];
const item=(id)=>({id,title:pick(["A","B","C",""]),upd:pick([0,100,200,300,undefined]),...(chance(.2)?{done:chance(.5)}:{})});
const list=()=>ids.filter(()=>chance(.6)).map(item);
const vault=()=>chance(.5)?null:{id:pick(["v1","v2"]),at:pick([1,2,3])};
const dataset=()=>{const d={todos:list(),tasks:list(),notes:list().map(n=>chance(.3)?{...n,secret:true,ct:pick(["x","y"])}:n),pwds:list(),docs:list().map(x=>({...x,up:chance(.5),path:"p"})),
  todoCats:list(),noteFolders:list(),pdfAnns:list(),timeProjects:list(),timeLog:list(),timeRun:{proj:pick([null,"a","b"]),start:pick([0,100,200]),upd:pick([100,200,300])},types:[{name:pick(["Sport","sport ","Cours"])}],prefs:{a:pick([1,2]),b:pick([1,2])},
  nutri:{upd:pick([1,2,3]),log:list(),weights:list(),weeks:list(),profile:{w:pick([70,80])}},muscu:{plan:chance(.5)?{id:pick(["p1","p2"]),upd:pick([1,5])}:undefined,sessions:list(),log:list()}};
  if(chance(.4))d.del=Object.fromEntries(ids.filter(()=>chance(.3)).map(k=>[k,now-pick([1000,100*864e5])]));
  if(chance(.2))d.res=Object.fromEntries(ids.filter(()=>chance(.3)).map(k=>[k,now]));
  if(chance(.05))d.wipe=pick(["2026-01-01","2026-02-01"]);
  const v=vault();if(v)d.vault=v;if(chance(.5))d.ui={view:pick(["home","plan"])};return d};
const vary=d=>{const c=C(d);for(const k of ["todos","tasks","notes","pwds","docs","pdfAnns","timeProjects","timeLog"])if(chance(.4))c[k]=list();if(chance(.3))c.prefs.a=pick([1,2,3]);if(chance(.3))c.vault=vault()||undefined;
  if(chance(.4))c.types=[{name:pick(["Sport","sport ","Cours","cours"])}];
  if(chance(.6))c.notes=(c.notes||[]).map(n=>chance(.5)?{...n,title:pick(["X","Y",n.title]),upd:pick([160,250,300,400])}:n);
  if(chance(.3))c.nutri={...c.nutri,upd:pick([1,2,3,4]),log:list()};if(chance(.3))c.muscu={...c.muscu,plan:{id:pick(["p1","p2","p3"]),upd:pick([1,5,9])},sessions:list()};
  if(chance(.5))c.timeRun={proj:pick([null,"a","b"]),start:pick([0,150,250]),upd:pick([100,200,300,400]),...(chance(.5)?{ack:250}:{})};
  if(chance(.2))c.del={...(c.del||{}),[pick(ids)]:now-pick([1000,5000])};return c};
let diff=0;const N=5000;
for(let i=0;i<N;i++){const base=dataset(),loc=vary(base),rem=vary(base),opt=pick([undefined,{base},{base,since:150},{since:150}]);
  const expected=JSON.stringify(ctxOld.mergeData(C(loc),C(rem),opt&&C(opt)));
  for(const [name,merge] of VERS.slice(1)){const got=JSON.stringify(merge(C(loc),C(rem),opt&&C(opt)));
    if(got!==expected){diff++;if(diff<=3)console.log("ÉCHEC : résultats différents ("+name+", cas "+i+")\n  source : "+expected.slice(0,300)+"\n  obtenu : "+got.slice(0,300))}}
}
if(diff){fail+=diff;console.log(diff+" cas sur "+N+" diffèrent")}
// v85 : « je n'aime pas » ajouté sur deux appareils en même temps : les deux entrées restent ; un retrait fait ailleurs est respecté
for(const [nom,mg] of VERS){const nu=(avoid,upd)=>({nutri:{upd,log:[],menuPrefs:{type:"day",always:{avoid,include:[]}}}}),A={id:"a",t:"champignons"},B={id:"b",t:"arachides"};
  const r=mg(nu([A],2),nu([B],3),{base:nu([],1),since:0}),got=(r.nutri.menuPrefs.always.avoid||[]).map(x=>x.t).sort().join();
  if(got!=="arachides,champignons"){fail++;console.log("ÉCHEC ("+nom+") : préférences durables perdues à la fusion : "+got)}
  const d=mg(nu([A,B],2),{...nu([A],3),del:{b:Date.now()}},{base:nu([A,B],1),since:0}),left=(d.nutri.menuPrefs.always.avoid||[]).map(x=>x.t).join();
  if(left!=="champignons"){fail++;console.log("ÉCHEC ("+nom+") : retrait non propagé : "+left)}}
console.log(fail?fail+" échec(s)":`OK : fusion à 3 voies (ancienne et nouvelle version, ${N} cas identiques)`);process.exit(fail?1:0);
