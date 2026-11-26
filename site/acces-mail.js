// v90 : page de décision de Sid (lien du mail « Sid'Mail : demande d'accès »). Le jeton est lu dans #t= (ou ?t=), puis effacé de l'adresse.
// Aucune décision par simple ouverture : il faut toucher un bouton (les lecteurs de mail ouvrent les liens tout seuls).
(function(){
  var URL_FN="https://eloeoaidgbkygazwjwiu.supabase.co/functions/v1/mail-access",KEY="sb_publishable_IpzPmZmRdVxkOjSBOLNtGw_40TsVfSg";
  var en=false;try{en=JSON.parse(localStorage.getItem("sidnote-lang")||'""')==="en"}catch(e){}if(!en&&!localStorage.getItem("sidnote-lang"))en=!/^fr/i.test(navigator.language||"fr");
  var T=en?{t:"Sid'Mail access request",lead:"Have you added this address in Google Cloud (Audience → Test users)?",ok:"Access added",no:"Refuse",busy:"Sending…",done_a:"Done: access granted for ",done_r:"Done: request refused for ",bad:"This link is invalid, already used or expired.",net:"No answer from the server. Try again in a moment.",none:"This link has no request code."}
               :{t:"Demande d'accès à Sid'Mail",lead:"As-tu ajouté cette adresse dans Google Cloud (Audience → Utilisateurs de test) ?",ok:"Accès ajouté",no:"Refuser",busy:"Envoi…",done_a:"C'est fait : accès donné à ",done_r:"C'est fait : demande refusée pour ",bad:"Ce lien n'est pas valable, déjà utilisé ou expiré.",net:"Le serveur ne répond pas. Réessaie dans un moment.",none:"Ce lien ne contient pas de code de demande."};
  var $=function(i){return document.getElementById(i)};document.documentElement.lang=en?"en":"fr";
  $("t").textContent=T.t;$("lead").textContent=T.lead;$("ok").textContent=T.ok;$("no").textContent=T.no;document.title=T.t+" · Sid'Compagnon";
  var m=(location.hash.match(/[#&]t=([A-Za-z0-9_-]{20,128})/)||location.search.match(/[?&]t=([A-Za-z0-9_-]{20,128})/)||[])[1]||"";
  if(location.hash||location.search)history.replaceState(null,"",location.pathname);
  var out=$("out");if(!m){out.textContent=T.none;$("ok").disabled=$("no").disabled=true;return}
  function go(decision){$("ok").disabled=$("no").disabled=true;out.textContent=T.busy;
    fetch(URL_FN,{method:"POST",headers:{apikey:KEY,"Content-Type":"application/json"},body:JSON.stringify({action:"decide",token:m,decision:decision})})
      .then(function(r){return r.json().catch(function(){return {}}).then(function(j){return {ok:r.ok,j:j}})})
      .then(function(x){if(x.ok&&x.j&&x.j.ok){m="";out.textContent=(decision==="approve"?T.done_a:T.done_r)+String(x.j.gmail||"")}else{out.textContent=T.bad}})
      .catch(function(){out.textContent=T.net;$("ok").disabled=$("no").disabled=false})}
  $("ok").addEventListener("click",function(){go("approve")});$("no").addEventListener("click",function(){go("refuse")});
})();
