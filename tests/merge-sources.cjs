// Source-only loader: verify merge logic without generating app.js/core.js.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),ts=require('../app/node_modules/typescript');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const env={L:x=>x,norm:x=>String(x||'').trim().toLowerCase(),forServer:d=>{const c={...d};delete c.ui;return c}};
function loadTs(file){const module={exports:{}};new Function('exports','module',ts.transpileModule(read(file),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText)(module.exports,module);return module.exports}
const source=read('app/src/shell/04-traductions-tables-dict-pats.js');
const legacy={...env,window:{},ls:{get(){},set(){return true},del(){}},reportErr(){},console};vm.createContext(legacy);
vm.runInContext(source.slice(source.indexOf('const baseKey='),source.indexOf('function schedulePush'))+';this.mergeData=mergeData;this.merge3=merge3;',legacy);
function declaration(file,name){const src=ts.createSourceFile(file,read(file),ts.ScriptTarget.Latest,true);return src.statements.find(n=>n.name?.text===name||ts.isVariableStatement(n)&&n.declarationList.declarations.some(d=>d.name.getText(src)===name))?.getText(src)||(()=>{throw Error('Missing declaration: '+name)})()}
module.exports={env,legacy,core:loadTs('app/src/core/merge.ts'),sync:loadTs('app/src/core/sync.ts'),declaration,read};
