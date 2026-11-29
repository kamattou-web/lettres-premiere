/* Mises à jour sans perte : sauvegarde locale avant chaque mise à jour, bandeau quand une nouvelle version est prête,
   bouton « Mettre à jour », restauration. Les progrès restent dans le stockage de l'appareil : la mise à jour ne change que les fichiers de l'appli. */
(function(G){
"use strict";
const M={};let cfg=null,reg=null,attente=null,recharge=false;
const CLE_S=()=>cfg.cle+"-sauvegardes",CLE_V=()=>cfg.cle+"-version";
M.liste=()=>{try{return JSON.parse(localStorage.getItem(CLE_S())||"[]");}catch(e){return [];}};
/* copie de toutes les données de l'appli (clés qui commencent par le préfixe, sauf les sauvegardes elles-mêmes) */
const donnees=()=>{const o={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(cfg.cle)&&k!==CLE_S()&&k!==CLE_V())o[k]=localStorage.getItem(k);}return o;};
M.sauvegarder=(motif)=>{const d=donnees();if(!Object.keys(d).length)return null;let l=M.liste();const s={ts:Date.now(),version:localStorage.getItem(CLE_V())||cfg.version,motif:motif||"",d};
  if(l.length&&JSON.stringify(l[0].d)===JSON.stringify(d))return l[0];
  l.unshift(s);l=l.slice(0,3);
  for(;;){try{localStorage.setItem(CLE_S(),JSON.stringify(l));return s;}catch(e){if(l.length<=1)return null;l.pop();}}};
M.restaurer=(ts)=>{const s=M.liste().find(x=>x.ts===ts);if(!s)return false;M.sauvegarder("avant restauration");
  Object.keys(donnees()).forEach(k=>localStorage.removeItem(k));Object.entries(s.d).forEach(([k,v])=>localStorage.setItem(k,v));return true;};
const annoncer=()=>{if(cfg.surNouvelle)cfg.surNouvelle();};
const suivre=w=>{if(!w)return;const fin=()=>{if(w.state==="installed"&&navigator.serviceWorker.controller){attente=w;annoncer();}};w.addEventListener("statechange",fin);fin();};
M.prete=()=>!!attente;
/* applique la version en attente : sauvegarde, puis le nouveau service worker prend la main et la page se recharge */
M.appliquer=()=>{M.sauvegarder("avant mise à jour vers une nouvelle version");if(attente){attente.postMessage({type:"PRENDRE_LA_MAIN"});setTimeout(()=>location.reload(),4000);}else location.reload();};
/* cherche une mise à jour en ligne. Résout "prete", "a-jour", "hors-ligne" ou "indisponible" */
M.verifier=async()=>{if(!reg)return "indisponible";if(attente)return "prete";if(!navigator.onLine)return "hors-ligne";
  try{await reg.update();}catch(e){return navigator.onLine?"indisponible":"hors-ligne";}
  const w=reg.installing||reg.waiting;if(!w)return "a-jour";
  if(w.state!=="installed")await new Promise(ok=>{const f=()=>{if(w.state==="installed"||w.state==="redundant"||w.state==="activated"){w.removeEventListener("statechange",f);ok();}};w.addEventListener("statechange",f);f();setTimeout(ok,60000);});
  if(reg.waiting){attente=reg.waiting;return "prete";}return "a-jour";};
M.init=(c)=>{cfg=c;
  /* filet de sécurité : si l'appli a changé de version depuis la dernière ouverture, on garde une copie des données d'avant */
  const avant=localStorage.getItem(CLE_V());if(avant!==cfg.version)M.sauvegarder("ouverture de la version "+cfg.version);
  try{localStorage.setItem(CLE_V(),cfg.version);}catch(e){}
  if(!("serviceWorker" in navigator)||!(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1"))return;
  navigator.serviceWorker.addEventListener("controllerchange",()=>{if(recharge)return;recharge=true;location.reload();});
  navigator.serviceWorker.register("sw.js").then(r=>{reg=r;if(r.waiting&&navigator.serviceWorker.controller){attente=r.waiting;annoncer();}suivre(r.installing);r.addEventListener("updatefound",()=>suivre(r.installing));
    /* vérification discrète au retour dans l'appli */
    document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&navigator.onLine)r.update().catch(()=>{});});}).catch(()=>{});};
G.MAJ=M;
})(window);
