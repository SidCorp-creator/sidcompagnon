// Two isolated devices run the real pushLoop, merge, applyRemote and backup functions.
// Transport is an in-memory conditional-write server; no account, app build or network needed.
const assert=require('node:assert/strict'),vm=require('node:vm');
const {env,core,legacy,sync,declaration}=require('./merge-sources.cjs');
const C=x=>JSON.parse(JSON.stringify(x));
const shell='app/src/shell/04-traductions-tables-dict-pats.js',settings='app/src/shell/12-reglages.js';
const now=Date.now(),project=(id,upd=1)=>({id,name:id,upd}),entry=(id,proj,upd=1)=>({id,proj,start:100,end:200,upd});
const mergeVersions=[['shell',legacy.mergeData],['core',(l,r,o)=>core.mergeData(l,r,o,env)]];
function device(merge,initial){
 const ctx={...env,data:C(initial),renderAllSafe(){},renderAll(){},save(){},toast(){},isV2(){return false},$:()=>({hidden:false}),mergeData:merge};
 vm.createContext(ctx);vm.runInContext([
  declaration(shell,'applyRemote'),declaration(shell,'tomb'),
  ...['BK_LISTS','bkGet','bkObj','bkParse','bkPrepare','bkRevive','bkClose','bkApply'].map(n=>declaration(settings,n)),
  'let bkCur=null;this.restore=(src,mode)=>{bkCur=bkPrepare(src);bkApply(mode)};this.exportData=()=>bkObj();this.lists=BK_LISTS;'
 ].join('\n'),ctx);return {ctx,base:C(initial),known:'0'};
}
(async()=>{for(const [name,merge] of mergeVersions){
 const old={notes:[{id:'note',title:'Intact',upd:1}],noteProjects:[{id:'np',name:'Notes',upd:1}],focusSessions:[{id:'focus',start:10,end:20,upd:1}],prefs:{theme:'dark'},ui:{view:'notes'},pomo:{cfg:{work:25}}};
 let row={data:C(old),updated_at:'0'},rev=0,patchConflict=null,retries=0;
 const A=device(merge,old),B=device(merge,old);
 async function push(d){const result=await sync.pushLoop('test','fake',d.known,d.base,0,{
  fetchRow:async()=>C(row),getData:()=>d.ctx.data,forServer:env.forServer,mergeData:merge,
  applyRemote:x=>d.ctx.applyRemote(x),setDel:x=>{d.ctx.data.del=x},now:()=>String(++rev),
  api:async(path,{body})=>{if(patchConflict){const f=patchConflict;patchConflict=null;f()}
   const expected=new URL('https://fake'+path).searchParams.get('updated_at');if(expected!=='eq.'+row.updated_at){retries++;return []}
   row=C(body);return [{updated_at:row.updated_at}]}
 });d.known=result.rev;d.base=C(result.sent);}
 function pull(d){d.ctx.applyRemote(merge(d.ctx.data,row.data,{base:d.base}));d.known=row.updated_at;d.base=C(row.data)}
 // Offline additions on both sides, including a Focus-derived id appearing twice.
 A.ctx.data.timeProjects=[project('A')];A.ctx.data.timeLog=[entry('a','A'),{...entry('f-focus','A'),src:'focus'}];
 B.ctx.data.timeProjects=[project('B')];B.ctx.data.timeLog=[entry('b','B'),{...entry('f-focus','A'),src:'focus'}];
 const pomoIdentity=A.ctx.data.pomo;await push(A);await push(B);pull(A);
 assert.deepEqual(C(A.ctx.data.timeProjects.map(x=>x.id)).sort(),['A','B']);assert.equal(A.ctx.data.timeLog.length,3);assert.equal(A.ctx.data.pomo,pomoIdentity,'pomo object identity changed');
 assert.deepEqual(C(A.ctx.data.noteProjects),old.noteProjects);assert.deepEqual(C(A.ctx.data.focusSessions),old.focusSessions);assert.deepEqual(C(A.ctx.data.notes),old.notes);assert.deepEqual(C(A.ctx.data.ui),old.ui);
 // More recent edits win; archive flag is retained with its project.
 A.ctx.data.timeProjects.find(x=>x.id==='A').name='Older';A.ctx.data.timeProjects.find(x=>x.id==='A').upd=20;
 B.ctx.data.timeProjects.find(x=>x.id==='A').name='Recent';B.ctx.data.timeProjects.find(x=>x.id==='A').upd=30;B.ctx.data.timeProjects.find(x=>x.id==='A').arch=true;
 A.ctx.data.timeLog.find(x=>x.id==='a').end=400;A.ctx.data.timeLog.find(x=>x.id==='a').upd=20;
 B.ctx.data.timeLog.find(x=>x.id==='a').end=500;B.ctx.data.timeLog.find(x=>x.id==='a').upd=30;
 await push(A);await push(B);pull(A);assert.equal(A.ctx.data.timeProjects.find(x=>x.id==='A').name,'Recent');assert.equal(A.ctx.data.timeProjects.find(x=>x.id==='A').arch,true);assert.equal(A.ctx.data.timeLog.find(x=>x.id==='a').end,500);
 // Tombstones and base-only deletions resist a stale/offline device writing again.
 A.ctx.data.timeLog=A.ctx.data.timeLog.filter(x=>x.id!=='a');A.ctx.data.del={a:now};
 await push(A);B.ctx.data.timeLog.find(x=>x.id==='a').upd=40;await push(B);assert.ok(!row.data.timeLog.some(x=>x.id==='a'));
 pull(A);pull(B);A.ctx.data.timeProjects=A.ctx.data.timeProjects.filter(x=>x.id!=='B');await push(A);await push(B);assert.ok(!row.data.timeProjects.some(x=>x.id==='B'));
 // Start A, stop B; an old heartbeat must not restart it. The entire object is atomic.
 pull(A);pull(B);A.ctx.data.timeRun={proj:'A',start:1000,upd:100};await push(A);pull(B);
 B.ctx.data.timeRun={proj:null,start:0,upd:200};A.ctx.data.timeRun.ack=150;A.ctx.data.timeRun.upd=150;
 await push(B);await push(A);assert.deepEqual(row.data.timeRun,{proj:null,start:0,upd:200});
 pull(A);pull(B);A.ctx.data.timeRun={proj:'A',start:3000,upd:300,ack:301};B.ctx.data.timeRun={proj:'B',start:4000,upd:400};
 await push(A);await push(B);pull(A);assert.deepEqual(C(A.ctx.data.timeRun),{proj:'B',start:4000,upd:400});
 for(const [l,r] of [[{proj:null,start:0,upd:400},{proj:'B',start:4000,upd:400}],[{proj:'B',start:4000,upd:400},{proj:null,start:0,upd:400}]]){
  assert.equal(merge({timeRun:l},{timeRun:r},{base:{timeRun:l}}).timeRun.proj,null);
 }
 // Conditional-write race retries without losing either addition.
 pull(A);A.ctx.data.timeLog.push(entry('race-a','A',500));patchConflict=()=>{row.data.timeLog.push(entry('race-b','B',501));row.updated_at='other-device'};
 await push(A);assert.ok(retries>=1);assert.ok(row.data.timeLog.some(x=>x.id==='race-a'));assert.ok(row.data.timeLog.some(x=>x.id==='race-b'));
 // Export + actual prepare/revive/apply flows, merge and replace. Restore cancels a tombstone.
 const exported=C(A.ctx.exportData());assert.equal(exported.data.ui,undefined);assert.deepEqual(exported.data.timeRun,C(A.ctx.data.timeRun));
 assert.ok(A.ctx.lists.some(x=>x[0]==='timeProjects'));assert.ok(A.ctx.lists.some(x=>x[0]==='timeLog'));
 for(const mode of ['merge','replace']){const dest=device(merge,{...C(old),timeProjects:[project('extra')],timeLog:[],del:{'race-a':now-1000,A:now-1000}});
  const parsed=vm.runInContext('bkParse',dest.ctx)(exported);assert.ok(parsed);dest.ctx.restore(parsed.d,mode);
  assert.ok(dest.ctx.data.timeLog.some(x=>x.id==='race-a'));assert.ok(dest.ctx.data.timeProjects.some(x=>x.id==='A'));assert.deepEqual(C(dest.ctx.data.timeRun),exported.data.timeRun);
  assert.equal(dest.ctx.data.timeProjects.some(x=>x.id==='extra'),mode==='merge');
  assert.deepEqual(C(dest.ctx.data.noteProjects),old.noteProjects);assert.deepEqual(C(dest.ctx.data.focusSessions),old.focusSessions);
 }
 // Older payloads get safe empty lists, keeping their unrelated contents unchanged.
 const older=device(merge,old);older.ctx.applyRemote(C(old));assert.deepEqual(C(older.ctx.data.timeProjects),[]);assert.deepEqual(C(older.ctx.data.timeLog),[]);assert.equal(older.ctx.data.timeRun,undefined);
 older.ctx.applyRemote({...C(old),timeProjects:null,timeLog:{bad:true}});assert.deepEqual(C(older.ctx.data.timeProjects),[]);assert.deepEqual(C(older.ctx.data.timeLog),[]);assert.deepEqual(C(older.ctx.data.focusSessions),old.focusSessions);
 console.log(`temps sync ${name}: two devices, edits, tombstones/base, atomic clock/stop, write race, export/restore, legacy data OK`);
}})().catch(e=>{console.error(e);process.exitCode=1});
