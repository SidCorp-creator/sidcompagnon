// v92 : Annuler / Rétablir dans l'éditeur de notes (demande de Sid : « comme dans Word »).
// Historique propre à l'éditeur, par note, en mémoire seulement (rien n'est enregistré ni synchronisé ;
// une note secrète n'y laisse donc rien en clair sur le disque). Le « undo » natif du navigateur est
// remplacé, car plusieurs actions modifient la note sans lui (cases à cocher, couleurs, dictée).
// Chaque état garde le HTML de #noteBody et la place du curseur. Une suite de frappes (ou une dictée)
// forme un seul pas ; une pause de plus d'1 s, une mise en forme, une liste, un collage ou une
// suppression par coupe commencent un nouveau pas. Après Annuler, noteInput() enregistre et synchronise
// la note comme une modification normale.
var rtHist=null,rtHistKind="cmd",rtHistApplying=false;
const RT_HIST_MAX=200,RT_HIST_PAUSE=1000;
function rtH(){return rtHist||(rtHist={id:null,stack:[],pos:-1,t:0,del:false,dictNew:false})}
// une dictée entière (résultats intermédiaires et fin) = un seul pas ; appelé au début de chaque dictée
function rtHistDict(){rtH().dictNew=true}
// place du curseur : chemin d'indices depuis #noteBody (le HTML restauré est identique, le chemin reste valable)
function rtHistSel(){const el=$("noteBody"),s=getSelection();if(!s||!s.rangeCount||!el.contains(s.focusNode))return null;
  const path=[];let n=s.focusNode;while(n&&n!==el){const p=n.parentNode;if(!p)return null;path.unshift(Array.prototype.indexOf.call(p.childNodes,n));n=p}
  return n===el?{path,off:s.focusOffset}:null}
function rtHistPut(...cands){const el=$("noteBody");if(document.activeElement!==el)return; // clavier fermé : on ne le rouvre pas
  const find=sel=>{if(!sel)return null;let n=el;for(const i of sel.path){if(!n.childNodes[i])return null;n=n.childNodes[i]}return [n,Math.min(sel.off,n.nodeType===3?n.length:n.childNodes.length)]};
  const at=cands.map(find).find(Boolean),r=document.createRange();if(at)r.setStart(at[0],at[1]);else{r.selectNodeContents(el);r.collapse(false)}r.collapse(true);
  const s=getSelection();s.removeAllRanges();s.addRange(r)}
// nouvelle note ouverte (ou contenu remplacé depuis un autre appareil) : l'état affiché devient le point de départ
// Même note : si le HTML affiché est seulement la version nettoyée (rtClean) de l'état courant, on garde
// l'historique ; sinon la note a changé ailleurs (autre appareil) et l'historique repart de zéro, pour
// qu'Annuler ne remette jamais une ancienne version par-dessus (relecture Codex, P1).
function rtHistNorm(h){const t=document.createElement("div");t.innerHTML=rtClean(h);return t.innerHTML}
function rtHistBase(id){const h=rtH(),html=$("noteBody").innerHTML,cur=h.stack[h.pos];
  if(h.id!==id||!cur||rtHistNorm(cur.html)!==html){h.id=id;h.stack=[{html,sel:null,k:"base"}];h.pos=0;h.t=0}
  else cur.html=html;
  rtHistUi()}
function rtHistClear(){const h=rtH();h.id=null;h.stack=[];h.pos=-1;rtHistUi()}
// appelé par noteInput() après chaque modification
function rtHistRec(){if(rtHistApplying||!noteOpenId)return;const h=rtH();if(h.id!==noteOpenId){rtHistBase(noteOpenId);return}
  const html=$("noteBody").innerHTML,cur=h.stack[h.pos];const kind=(typeof dict!=="undefined"&&dict)?"dict":rtHistKind;rtHistKind="cmd";
  if(cur&&cur.html===html){rtHistUi();return}
  const now=Date.now(),join=cur&&cur.k===kind&&h.pos>0&&(kind==="type"&&now-h.t<RT_HIST_PAUSE||kind==="dict"&&!h.dictNew);h.t=now;if(kind==="dict")h.dictNew=false;
  const st={html,sel:rtHistSel(),k:kind};
  if(join)h.stack[h.pos]=st;else{h.stack.length=h.pos+1;h.stack.push(st);if(h.stack.length>RT_HIST_MAX)h.stack.shift();h.pos=h.stack.length-1}
  rtHistUi()}
function rtHistGo(d){const h=rtH();if(h.id!==noteOpenId)return;
  if(typeof dict!=="undefined"&&dict){dictStop();const t=$("noteBody").querySelector(".dict-tmp");if(t)t.replaceWith(...t.childNodes);rtHistKind="dict";noteInput()} // dictée en cours : on la termine d'abord
  const i=h.pos+d;if(i<0||i>=h.stack.length)return;
  const el=$("noteBody"),target=h.stack[i],from=h.stack[h.pos];h.pos=i;h.t=0;
  rtHistApplying=true;try{el.innerHTML=target.html;rtHistPut(...(d<0?[from.sel,target.sel]:[target.sel]));noteInput()}finally{rtHistApplying=false}
  if(typeof rtState==="function")rtState();rtHistUi()}
function rtHistUi(){const h=rtH(),on=h.id===noteOpenId&&h.pos>=0,u=$("rtUndo"),r=$("rtRedo");
  if(u)u.disabled=!(on&&h.pos>0);if(r)r.disabled=!(on&&h.pos<h.stack.length-1)}
// le type de la prochaine modification : frappe ou effacement de caractères = groupés, le reste = un pas
$("noteBody").addEventListener("beforeinput",e=>{const t=e.inputType||"";
  if(t==="historyUndo"||t==="historyRedo"){if(!e.cancelable){rtHistKind="cmd";return} // non annulable : le navigateur agit, on enregistre son résultat comme un pas
    e.preventDefault();rtHistGo(t==="historyUndo"?-1:1);return}
  rtHistKind=/^(insertText|insertCompositionText|insertReplacementText|deleteContentBackward|deleteContentForward)$/.test(t)?"type":"cmd";
  if(rtHistKind==="type"){const h=rtH(),del=/^delete/.test(t);if(h.del!==del)h.t=0;h.del=del}}); // passer d'écrire à effacer = nouveau pas
// Ctrl+Z / Cmd+Z, Ctrl+Maj+Z / Cmd+Maj+Z et Ctrl+Y (ordinateur)
$("noteBody").addEventListener("keydown",e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;const k=e.key.toLowerCase();
  if(k==="z"){e.preventDefault();rtHistGo(e.shiftKey?1:-1)}else if(k==="y"&&!e.metaKey){e.preventDefault();rtHistGo(1)}});
