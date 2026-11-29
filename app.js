/* Lettres à une lycéenne — application (moteur dérivé de Cire · Cycle 3). Tout reste sur l'appareil : aucun compte, aucun serveur. */
(function(){
"use strict";
const C=window.CIRE, U=C.util;
const $=s=>document.querySelector(s);
const main=$("#principal");
const CLE="lettres-1re-v1";
const JOUR=86400000;
const INTERVALLES=[1,3,7,14,30]; /* jours : J+1, J+3, J+7, J+14, J+30 (espacement CIRE) */
const PAR_SERIE=8;

/* ───────── données locales ───────── */
const defaut=()=>({profil:{prenom:"",avatar:"🦉"},xp:0,jours:[],comp:{},sessions:[],erreurs:{},explications:[],missions:{},reglages:{grand:false,contraste:false,sons:true,voix:""},v:1});
let S;try{S=Object.assign(defaut(),JSON.parse(localStorage.getItem(CLE)||"{}"));}catch(e){S=defaut();}
const sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(S));}catch(e){toast("Mémoire pleine : exporte une sauvegarde depuis « Mon bilan ».");}};
C.profil=S.profil;
const MAT=[{k:"maths",nom:"Mathématiques",emo:"📐",L:()=>(C.mab||[]).concat(C.ma||[],C.tma||[],C.tmb||[])},{k:"pc",nom:"Physique-chimie",emo:"⚗️",L:()=>(C.pc1||[]).concat(C.pc2||[],C.tpc||[])},{k:"svt",nom:"SVT",emo:"🧬",L:()=>(C.svt||[]).concat(C.tsvt||[])},{k:"mx",nom:"Vers Maths expertes",emo:"🧭",L:()=>C.mx||[],option:true},{k:"mc",nom:"Maths complémentaires",emo:"📊",L:()=>C.mc||[],option:true},{k:"med",nom:"Vers la médecine",emo:"🩺",L:()=>C.med||[],option:true}];
const matDe=k=>MAT.find(m=>m.k===k)||MAT[0];
let _tout=null;const tout=()=>_tout||(_tout=MAT.flatMap(m=>m.L().map(c=>Object.assign({m:m.k},c))));
const parId=id=>tout().find(c=>c.id===id);
const etat=(id,n)=>((S.comp[id]||{})[n])||null;

/* ───────── typographie française ───────── */
const typo=h=>String(h).replace(/(^|<[^>]*>)([^<]+)/g,(m,a,t)=>/lang="en"/.test(a)?m:a+t
  .replace(/ ([:;!?»])/g,"\u202F$1").replace(/« /g,"«\u202F").replace(/([^\s\u202F(«>])([;!?])(?=\s|$|<)/g,"$1\u202F$2")
  .replace(/'/g,"’"));
const affRep=q=>{let r=String(q.rep);if(/^-?\d+(,\d+)?$/.test(r)){let [e,d]=r.split(",");e=e.replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F");if(q.unite==="€"&&d&&d.length===1)d+="0";r=d?e+","+d:e;}return r;};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ───────── réglages visuels ───────── */
function appliquerReglages(){document.documentElement.classList.toggle("grand",!!S.reglages.grand);document.documentElement.classList.toggle("contraste",!!S.reglages.contraste);}
appliquerReglages();

/* ───────── sons ───────── */
let AC=null;
function son(type){if(!S.reglages.sons)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const notes=type==="bon"?[660,880]:type==="fin"?[523,659,784,1047]:[220,180];notes.forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain();o.type="sine";o.frequency.value=f;g.gain.setValueAtTime(.0001,AC.currentTime+i*.09);g.gain.exponentialRampToValueAtTime(.18,AC.currentTime+i*.09+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+i*.09+.22);o.connect(g).connect(AC.destination);o.start(AC.currentTime+i*.09);o.stop(AC.currentTime+i*.09+.25);});}catch(e){}}

/* ───────── lecture à voix haute ───────── */
const TTS="speechSynthesis" in window;
let voixFr=[];
function chargerVoix(){if(!TTS)return;const pref=["Amélie","Audrey","Marie","Aurélie","Thomas","Google français"];voixFr=speechSynthesis.getVoices().filter(v=>/^fr/i.test(v.lang));voixFr.sort((a,b)=>{const s=v=>{const i=pref.findIndex(p=>v.name.includes(p));return (i<0?50:i)-(/premium|enhanced|améliorée|natural/i.test(v.name)?20:0)-(/fr-FR/i.test(v.lang)?5:0);};return s(a)-s(b);});}
if(TTS){chargerVoix();speechSynthesis.onvoiceschanged=chargerVoix;}
const texteBrut=h=>{const d=document.createElement("div");d.innerHTML=h;d.querySelectorAll(".frac").forEach(f=>{const i=f.querySelectorAll("i");f.textContent=` ${i[0].textContent} sur ${i[1].textContent} `;});d.querySelectorAll("svg").forEach(s=>s.remove());return d.textContent.replace(/\u202F/g," ").replace(/×/g," fois ").replace(/÷/g," divisé par ").replace(/ − /g," moins ").replace(/…/g," ... ").replace(/\s+/g," ").trim();};
function parler(txt,fin){if(!TTS){toast("La lecture à voix haute n'est pas disponible sur cet appareil.");return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="fr-FR";u.rate=.95;const v=voixFr.find(v=>v.name===S.reglages.voix)||voixFr[0];if(v)u.voice=v;if(fin)u.onend=fin;speechSynthesis.speak(u);}
function lireBlocs(blocs,depart){if(!TTS){parler("");return;}let i=depart||0;const suiv=()=>{document.querySelectorAll(".lu").forEach(e=>e.classList.remove("lu"));if(i>=blocs.length)return;const b=blocs[i++];b.classList.add("lu");b.scrollIntoView({block:"center",behavior:"smooth"});parler(texteBrut(b.innerHTML),suiv);};suiv();}
const stopLecture=()=>{if(TTS)speechSynthesis.cancel();document.querySelectorAll(".lu").forEach(e=>e.classList.remove("lu"));};

/* ───────── utilitaires ───────── */
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("vu");clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove("vu"),2600);}
function majXP(){$("#xp").textContent="⭐ "+S.xp;}
const auj=()=>new Date().toISOString().slice(0,10);
function marquerJour(){const d=auj();if(!S.jours.includes(d)){S.jours.push(d);S.jours=S.jours.slice(-400);}}
function serie(){let n=0;const set=new Set(S.jours);const d=new Date();if(!set.has(auj()))d.setDate(d.getDate()-1);while(set.has(d.toISOString().slice(0,10))){n++;d.setDate(d.getDate()-1);}return n;}
function points(id){return [1,2,3].map(n=>{const e=etat(id,n);return `<i class="${e&&e.boite>=3?"e"+n:""}" title="Partie ${n}"></i>`;}).join("");}
function aRevoir(){const now=Date.now();const l=[];for(const id in S.comp)for(const n in S.comp[id]){const e=S.comp[id][n];if(e.prochain<=now){const c=parId(id);if(c)l.push({c,n:+n,e});}}return l.sort((a,b)=>a.e.prochain-b.e.prochain);}
function lienComp(c,sous){return `<button class="ligne-comp" data-go="#/c/${c.id}"><span class="emo" aria-hidden="true">${c.icone}</span><span class="txt"><b>${typo(c.titre)}</b><small>${c.niveau?`<span class="niv">${c.niveau}</span> `:""}${sous||typo(c.dom)}</small></span><span class="points" aria-label="Étages maîtrisés">${points(c.id)}</span></button>`;}

/* ───────── navigation ───────── */
function aller(h){if(location.hash===h)rendre();else location.hash=h;}
window.addEventListener("hashchange",rendre);
document.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b){e.preventDefault();aller(b.dataset.go);}});
$("#retour").onclick=()=>{stopLecture();if(history.length>1)history.back();else aller("#/");};
$("#btnReglages").onclick=()=>aller("#/reglages");
function cadre(titre,retour){$("#titreBarre").textContent=titre;$("#retour").hidden=!retour;document.title=(titre==="Lettres"?"Lettres à une lycéenne":titre+" · Lettres");majXP();window.scrollTo(0,0);}

function rendre(){stopLecture();clearInterval(window._chr);main.onclick=null;document.onkeydown=null;const h=location.hash||"#/";const p=h.slice(2).split("/");
  if(!S.profil.cree&&p[0]!=="reglages")return accueilPremier();
  switch(p[0]){case "":return accueil();case "m":return matiere(p[1]);case "c":return competence(p[1]);case "j":return jeu(p[1],p[2]);case "defi":return defi();case "photo":return photo();case "cherche":return cherche();case "parent":return parent();case "explique":return explique(p[1]);case "missions":return missions();case "mission":return mission(p[1]);case "sync":return sync();case "reglages":return reglages();case "fiche":return fiche(p[1]);case "fiches":return fichesMat(p[1]);default:return accueil();}}

/* ───────── premier lancement ───────── */
function accueilPremier(){cadre("Bienvenue",false);const av=["🦉","🦊","🐬","🐙","🌙","🪐","🔭","🧪","🌿","🎧"];
  main.innerHTML=typo(`<div class="carte"><h2>Lettres à une lycéenne</h2><p>En 1760, Leonhard Euler écrivait à une princesse de quinze ans des lettres pour lui expliquer le monde. Ici, chaque notion des spécialités <b>Mathématiques, Physique-chimie et SVT, de la Première à la Terminale</b> devient une lettre : on part d'une vraie question, on comprend, puis on s'entraîne au niveau du bac.</p>
<label for="pn">Ton prénom (il reste sur cet appareil)</label><input id="pn" type="text" autocomplete="given-name" maxlength="20" placeholder="Ton prénom">
<label>Choisis ton emblème</label><div class="avatars" id="avs">${av.map((a,i)=>`<button aria-pressed="${i===0}" data-av="${a}" aria-label="Emblème ${a}">${a}</button>`).join("")}</div>
<p style="margin-top:20px"><button class="gros-btn primaire" id="go">C'est parti !</button></p></div>`);
  let a=av[0];$("#avs").onclick=e=>{const b=e.target.closest("[data-av]");if(!b)return;a=b.dataset.av;document.querySelectorAll("#avs button").forEach(x=>x.setAttribute("aria-pressed",x===b));};
  $("#go").onclick=()=>{S.profil.prenom=$("#pn").value.trim().slice(0,20);S.profil.avatar=a;S.profil.cree=Date.now();C.profil=S.profil;sauver();aller("#/");};}

/* ───────── accueil ───────── */
function accueil(){cadre("Lettres",false);const rv=aRevoir();const sr=serie();const nom=S.profil.prenom?`, ${esc(S.profil.prenom)}`:"";
  main.innerHTML=typo(`<div class="bonjour"><span class="av" aria-hidden="true">${S.profil.avatar}</span><div><h2 style="margin:0">Bonjour${nom}</h2><div class="serie">${sr?`🔥 ${sr} jour${sr>1?"s":""} de suite`:"Une lettre et dix questions ?"}</div></div></div>
<p><button class="gros-btn photo" data-go="#/photo">📷 Mes devoirs en photo</button></p>
${rv.length?`<div class="carte revoir"><h3>⏰ À revoir aujourd'hui</h3><p class="petit">Juste des suggestions : c'est le bon moment pour que ça reste dans ta tête.</p>${rv.slice(0,4).map(x=>lienComp(x.c,`Partie ${x.n} · revu il y a ${Math.max(1,Math.round((Date.now()-x.e.dernier)/JOUR))} j`)).join("")}${rv.length>4?`<p class="petit">… et ${rv.length-4} autre${rv.length-4>1?"s":""}.</p>`:""}</div>`:""}
<div class="grille2" style="margin-top:12px">
${MAT.filter(m=>m.L().length&&!m.option).map(m=>`<button class="matiere m-${m.k}" data-go="#/m/${m.k}"><span class="emo" aria-hidden="true">${m.emo}</span><span><b>${m.nom}</b><small>${m.L().length} compétences</small></span></button>`).join("")}
</div>
${MAT.filter(m=>m.option&&m.L().length).map(m=>`<p style="margin-top:12px"><button class="gros-btn mission-btn" data-go="#/m/${m.k}">${m.emo} ${m.nom} <small style="display:block;font-weight:400">Parcours facultatif</small></button></p>`).join("")}${(C.missions||[]).length?`<p style="margin-top:12px"><button class="gros-btn mission-btn" data-go="#/missions">🧭 Missions</button></p>`:""}
<div class="grille2" style="margin-top:12px">
<button class="gros-btn secondaire" data-go="#/defi">🎲 Défi mélangé</button>
<button class="gros-btn secondaire" data-go="#/cherche">🔎 Chercher une leçon</button>
</div>
<p style="text-align:center;margin-top:28px"><button class="lien-btn" data-go="#/parent">📊 Mon bilan (à partager)</button></p>`);}

/* ───────── matière ───────── */
function matiere(m){const M=matDe(m),doms=[...new Set(M.L().map(c=>c.dom))],L=M.L().slice().sort((x,y)=>doms.indexOf(x.dom)-doms.indexOf(y.dom));cadre(M.nom,true);let dom="",h="";
  for(const c of L){if(c.dom!==dom){dom=c.dom;h+=`<div class="dom">${typo(dom)}</div>`;}h+=lienComp(Object.assign({m},c),(c.ex||[]).length+" exercices");}
  main.innerHTML=`<p class="petit">${typo(({mx:"Parcours facultatif, pour qui veut préparer l'option Mathématiques expertes de Terminale. Rien ici n'est exigé en Première. ",mc:"Option de Terminale pour qui ne garde pas la spécialité mathématiques. ",med:"Parcours facultatif pour préparer la première année des études de santé (licence portail santé à partir de la rentrée 2027) : méthode, ponts vers les matières de première année et QCM chronométrés. Rien ici n'est exigé au lycée. "}[M.k]||"")+"Chaque notion est traitée une seule fois, en entier, dans une lettre en trois parties. Les pastilles se colorent quand une partie est maîtrisée.")}</p>`+`<p><button class="gros-btn secondaire bouton-fiche" data-go="#/fiches/${M.k}">📄 Les fiches de révision ${typo(M.nom)}</button></p>`+h;}

/* ───────── compétence (leçon) ───────── */
function competence(id){const c=parId(id);if(!c)return aller("#/");cadre(c.titre,true);const fr=!c.jeux;const M=matDe(c.m);
  const jouable=n=>fr?(c.ex||[]).some(e=>e[0]===n):true;
  main.innerHTML=typo(`<div class="${fr?"fr-lecon":""}"><p><span class="puce p-${c.m}">${M.nom} · ${c.dom}</span></p>
<h2>${c.icone} ${c.titre}</h2>
<p class="accroche lisible">${c.accroche}</p>
<div class="lecture"><button id="lire">🔊 Écouter la leçon</button><button id="stop">⏹ Stop</button></div>
<p class="petit">Touche un paragraphe pour l'écouter à partir de là.</p>
${c.etages.map((e,i)=>`<details class="carte etage n${i+1}" ${i===0?"open":""}><summary><span>${["I","II","III"][i]} · ${e.t}</span><span class="petit">${e.c}</span><span class="fl">›</span></summary><div class="contenu">${e.h}</div></details>`).join("")}
<p class="retiens lisible">${c.retiens}</p>
${ficheDe(c.id)?`<p><button class="gros-btn secondaire bouton-fiche" data-go="#/fiche/${c.id}">📄 Ma fiche de révision (PDF, Word)</button></p>`:""}
<h3>✍️ Je m'entraîne</h3>
<div class="jouer">${[1,2,3].map(n=>jouable(n)?`<button class="gros-btn ${fr?"fr-btn":"primaire"}" data-go="#/j/${c.id}/${n}">${["I","II","III"][n-1]} · ${c.etages[n-1].t}</button>`:"").join("")}<button class="gros-btn secondaire" data-go="#/j/${c.id}/0">🔀 Tout mélanger</button>${c.chrono?`<button class="gros-btn primaire" data-go="#/j/${c.id}/x">⏱️ QCM chronométré (${c.chrono} s par question)</button>`:""}</div>
${c.oral&&c.oral.length?`<h3>🎤 Je répète</h3><p class="petit">J'écoute, je répète, je m'écoute. Rien n'est envoyé : tout reste sur l'appareil.</p><div class="oral">${c.oral.map((o,i)=>`<div class="ligne-oral"><button class="mini" data-en="${i}" aria-label="Écouter">🔊</button><span><b lang="en">${esc(o[0])}</b><small>${esc(o[1])}</small></span><button class="mini" data-rec="${i}" aria-label="M'enregistrer">🎙️</button></div>`).join("")}</div>`:""}
<p style="margin-top:16px"><button class="gros-btn secondaire" data-go="#/explique/${c.id}">🗣️ Je l'explique à voix haute</button></p></div>`);
  if(c.oral)main.querySelectorAll("[data-en]").forEach(b=>b.onclick=e=>{e.stopPropagation();parlerEn(c.oral[+b.dataset.en][0]);});
  if(c.oral)main.querySelectorAll("[data-rec]").forEach(b=>b.onclick=e=>{e.stopPropagation();repeter(c.oral[+b.dataset.rec][0],b);});
  const blocs=()=>{const l=[main.querySelector(".accroche")];main.querySelectorAll("details[open] .contenu").forEach(d=>d.querySelectorAll(":scope > p, :scope > ul > li, :scope > ol > li, :scope > .ex").forEach(x=>l.push(x)));l.push(main.querySelector(".retiens"));return l;};
  $("#lire").onclick=()=>lireBlocs(blocs(),0);$("#stop").onclick=stopLecture;
  main.onclick=(e=>{const b=e.target.closest(".contenu p,.contenu li,.contenu .ex,.accroche,.retiens");if(!b||e.target.closest("summary"))return;const l=blocs();const i=l.indexOf(b);if(i>=0)lireBlocs(l,i);});}

/* ───────── fabrication des questions ───────── */
function questionsPour(c,n,nb){const out=[];
  if(c.jeux){for(let i=0;i<nb;i++){const g=C.jeuxMaths[U.P(c.jeux)];const et=n||U.R(1,3);let q,k=0;do{q=g(et);k++;}while(k<6&&out.some(o=>o.q===q.q));q.et=et;q.comp=c.id;out.push(q);}}
  else{const n0=n||0;let pool=U.mel((c.ex||[]).filter(e=>!n0||e[0]===n0));if(pool.length<5)pool=pool.concat(U.mel(c.ex.filter(e=>n0&&e[0]!==n0&&Math.abs(e[0]-n0)<=1))).slice(0,Math.max(pool.length,5));
    for(let i=0;i<Math.min(nb,pool.length);i++){const e=pool[i];out.push({type:"choix",q:e[1],rep:e[2],choix:U.mel([e[2],...e[3]]),expl:e[4],et:e[0],comp:c.id,en:e[5]&&e[5].en,pieges:e[5]&&e[5].pieges?Object.keys(e[5].pieges).map(v=>({v,cle:"réponse « "+v+" »",titre:"D'où vient cette erreur",msg:e[5].pieges[v]})):null});}}
  return out;}

/* ───────── jeu ───────── */
function jeu(id,nStr){const c=parId(id);if(!c)return aller("#/");const n=+nStr||0;cadre(c.titre,true);
  lancer(questionsPour(c,n,nStr==="x"?Math.min(15,(c.ex||[]).length):PAR_SERIE),{chrono:nStr==="x"?c.chrono:0,titre:c.titre,explique:c.id,fin:(res)=>{enregistrer(res,n);}, rejouer:"#/j/"+id+"/"+nStr, apres:"#/c/"+id});}
function defi(){cadre("Défi mélangé",true);const vus=Object.keys(S.comp).map(parId).filter(Boolean);
  let pool=vus.length>=3?vus:tout().filter(c=>c.m==="maths").slice(0,6).concat(tout().filter(c=>c.m==="pc").slice(0,3),tout().filter(c=>c.m==="svt").slice(0,3));
  const qs=[];pool=U.mel(pool);for(let i=0;i<10;i++){const c=pool[i%pool.length];const et=Math.max(1,Math.min(3,vus.length?bestEtage(c.id):1));qs.push(questionsPour(c,et,1)[0]);}
  lancer(qs,{titre:"Défi mélangé",fin:res=>enregistrer(res,null),rejouer:"#/defi",apres:"#/"});}
function bestEtage(id){let b=1;for(const n of [1,2,3]){const e=etat(id,n);if(e&&e.boite>=2)b=Math.min(3,n+1);}return b;}

function lancer(qs,opt){let i=0,bons=0,combo=0,maxCombo=0,nbRem=0;const res=[];const t0=Date.now();
  const affiche=()=>{const q=qs[i];let saisi="";
    main.innerHTML=`<div class="jeu-haut"><div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${i}"><span style="width:${i/qs.length*100}%"></span></div><span class="combo" aria-live="polite">${combo>=2?"🔥×"+combo:""}</span></div>
${q.remede?`<p class="remede-tag">🛠️ Exercice coup de pouce</p>`:""}<div class="carte${q.remede?" remede":""}"><p class="petit">${i+1} / ${qs.length}${qs.some(x=>x.comp!==qs[0].comp)?" · "+typo(parId(q.comp).titre):""} <button class="lien-btn" id="ecoute" aria-label="Écouter la question" style="float:right;padding:0 0 0 8px;text-decoration:none">🔊</button></p>
<div class="question" id="qq">${typo(q.q)}</div>
${q.type==="choix"?`<div class="choix" id="ch">${q.choix.map(x=>(/^[A-Za-z0-9'’ ,.!?]+$/.test(x)&&q.comp&&q.comp.startsWith("e-")?`<button data-v="${esc(x)}" lang="en">${esc(x)}</button>`:`<button data-v="${esc(x)}">${typo(esc(x))}</button>`)).join("")}</div>`:
`<div class="saisie"><div class="ecran vide" id="ecran" aria-live="polite"></div>${q.unite?`<span class="unite">${esc(q.unite)}</span>`:""}</div>
<div class="clavier" id="kb">${["7","8","9","4","5","6","1","2","3"].map(k=>`<button data-k="${k}">${k}</button>`).join("")}<button data-k="${q.clavier==="dec"?",":"⌫"}" aria-label="${q.clavier==="dec"?"virgule":"effacer"}">${q.clavier==="dec"?",":"⌫"}</button><button data-k="0">0</button><button data-k="ok" class="ok" aria-label="Valider">✓</button>${q.clavier==="dec"?`<button data-k="⌫" aria-label="effacer" style="grid-column:span 3">⌫ Effacer</button>`:""}</div>`}
<div id="fb"></div></div>`;
    $("#ecoute").onclick=()=>{if(q.en)parlerEn(q.en);else parler(texteBrut($("#qq").innerHTML)+(q.type==="choix"?". Réponses : "+q.choix.join(", "):""));};
    if(q.en)setTimeout(()=>parlerEn(q.en),350);
    const repondre=v=>{const ok=norm(v)===norm(q.rep);if(ok){bons++;combo++;maxCombo=Math.max(maxCombo,combo);son("bon");}else{combo=0;son("ko");}
      res.push({comp:q.comp,et:q.et,ok});
      let dg=null;if(!ok){dg=diagnostiquer(q,v);if(dg){noterErreur(q.comp,dg.cle);if(nbRem<2){const r=remediation(q,dg);if(r){nbRem++;qs.splice(i+1,0,r);}}}}
      $("#fb").innerHTML=typo(`<div class="retour-msg ${ok?"bon":"faux"}"><b>${ok?U.P(["Bravo !","Exact !","Bien joué !","Parfait !","Yes !"]):"Pas tout à fait…"}</b>${ok?"":`La bonne réponse : <b style="display:inline">${esc(affRep(q))}${q.unite?"\u00A0"+esc(q.unite):""}</b><br>`}${q.expl}</div>${dg?`<div class="diag"><b>🔍 ${esc(dg.titre||"Je vois d'où vient l'erreur")}</b>${dg.msg}${qs[i+1]&&qs[i+1].remede?`<br><span class="petit">Juste après : un petit exercice pour régler ça.</span>`:""}</div>`:""}<p style="margin-top:12px"><button class="gros-btn primaire" id="suiv">${i+1<qs.length?"Continuer →":"Voir mon score"}</button></p>`);
      $("#suiv").focus();$("#suiv").onclick=()=>{i++;if(i<qs.length)affiche();else bilan();};$("#fb").scrollIntoView({block:"nearest",behavior:"smooth"});return ok;};
    clearInterval(window._chr);if(opt.chrono&&q.type==="choix"){let t=opt.chrono;const el=document.createElement("p");el.className="petit";el.setAttribute("aria-live","off");el.textContent="⏱️ "+t+" s";$("#qq").before(el);window._chr=setInterval(()=>{t--;el.textContent="⏱️ "+t+" s";if(t<=0){clearInterval(window._chr);if(!$("#ch").dataset.fait){$("#ch").dataset.fait=1;repondre("\u0000");[...$("#ch").children].forEach(x=>{if(norm(x.dataset.v)===norm(q.rep))x.classList.add("bon");x.disabled=true;});}}},1000);}
    if(q.type==="choix"){$("#ch").onclick=e=>{const b=e.target.closest("button");if(!b||$("#ch").dataset.fait)return;$("#ch").dataset.fait=1;clearInterval(window._chr);const ok=repondre(b.dataset.v);b.classList.add(ok?"bon":"faux");if(!ok)[...$("#ch").children].forEach(x=>{if(norm(x.dataset.v)===norm(q.rep))x.classList.add("bon");});};}
    else{const ec=$("#ecran");let fini=false;const maj=()=>{ec.textContent=saisi;ec.classList.toggle("vide",!saisi);};
      const touche=k=>{if(fini)return;if(k==="ok"){if(!saisi)return;fini=true;const ok=repondre(saisi);ec.classList.add(ok?"bon":"faux");return;}if(k==="⌫")saisi=saisi.slice(0,-1);else if(k===","){if(!saisi.includes(","))saisi+=(saisi?",":"0,");}else if(saisi.replace(",","").length<10)saisi+=k;maj();};
      $("#kb").onclick=e=>{const b=e.target.closest("[data-k]");if(b)touche(b.dataset.k);};
      document.onkeydown=e=>{if(!$("#kb"))return document.onkeydown=null;if(/^[0-9]$/.test(e.key))touche(e.key);else if(e.key===","||e.key===".")touche(",");else if(e.key==="Backspace")touche("⌫");else if(e.key==="Enter"){if(fini&&$("#suiv"))$("#suiv").click();else touche("ok");}};}};
  const bilan=()=>{document.onkeydown=null;const dur=Math.round((Date.now()-t0)/1000);const ratio=bons/qs.length;const et=ratio>=.875?3:ratio>=.625?2:ratio>=.375?1:0;const gain=bons*10+maxCombo*2+(et===3?20:0);
    S.xp+=gain;marquerJour();S.sessions.push({d:Date.now(),t:opt.titre,bons,nb:qs.length,dur,g:gain});S.sessions=S.sessions.slice(-500);opt.fin(res);sauver();son(et>=2?"fin":"ko");if(et===3)confettis();
    main.innerHTML=typo(`<div class="carte" style="text-align:center"><div class="etoiles" aria-label="${et} étoile${et>1?"s":""} sur 3">${[1,2,3].map(k=>`<span class="${k<=et?"":"off"}">⭐</span>`).join("")}</div>
<p class="score">${bons} / ${qs.length}</p><p>${["Ce n'est pas grave : relis la leçon, puis réessaie.","Bon début ! Encore une série et ça rentre.","Très bien ! Tu y es presque.","Excellent, c'est maîtrisé !"][et]}</p>
<p class="petit">+${gain} ⭐${maxCombo>=3?` · meilleure série : ${maxCombo} d'affilée`:""} · ${Math.max(1,Math.round(dur/60))} min</p></div>
${opt.explique?`<p><button class="gros-btn explique-btn" data-go="#/explique/${opt.explique}">🗣️ Je l'explique à voix haute</button></p>`:""}<div class="grille2"><button class="gros-btn primaire" data-go="${opt.rejouer}" id="rej">🔁 Rejouer</button><button class="gros-btn secondaire" data-go="${opt.apres}">${opt.apres==="#/"?"🏠 Accueil":"📖 Revoir la leçon"}</button></div>`);
    $("#rej").onclick=e=>{e.stopPropagation();rendre();};};
  affiche();}
const norm=v=>String(v).toLowerCase().replace(/[\s\u202F\u00A0]/g,"").replace(/\./g,",").replace(/’/g,"'").replace(/,0+$/,"").replace(/(,\d*?)0+$/,"$1").replace(/^0+(?=\d)/,"");
function confettis(){const d=document.createElement("div");d.className="confetti";d.innerHTML=Array.from({length:24},()=>`<span style="left:${Math.random()*100}%;animation-delay:${Math.random()*.5}s">${U.P(["🎉","⭐","✨","🎊","💫"])}</span>`).join("");document.body.appendChild(d);setTimeout(()=>d.remove(),2400);}

/* répétition espacée : chaque compétence × étage a sa boîte (1 à 5) */
function enregistrer(res,n){const g={};res.forEach(r=>{const k=r.comp+"|"+(n||r.et);(g[k]=g[k]||{b:0,t:0});g[k].t++;if(r.ok)g[k].b++;});
  for(const k in g){const [id,et]=k.split("|");const r=g[k].b/g[k].t;S.comp[id]=S.comp[id]||{};const e=S.comp[id][et]||{boite:0,essais:0,reussis:0};
    e.essais+=g[k].t;e.reussis+=g[k].b;e.dernier=Date.now();e.dernierRatio=r;
    if(r>=.75)e.boite=Math.min(5,e.boite+1);else if(r<.5)e.boite=Math.max(1,e.boite-1);else e.boite=Math.max(1,e.boite);
    e.prochain=Date.now()+INTERVALLES[e.boite-1]*JOUR-3600000;S.comp[id][et]=e;}}

/* ───────── photo des devoirs ───────── */
let worker=null;
function photo(){cadre("Mes devoirs en photo",true);
  main.innerHTML=typo(`<div class="carte"><h2>📷 Mes devoirs en photo</h2><p>Prends en photo ton cahier de textes ou ta leçon. L'application lit le texte et te propose la bonne lettre et les bons exercices.</p>
<p class="petit">🔒 La photo reste sur cet appareil : elle n'est jamais envoyée.</p>
<label class="gros-btn photo" for="img" style="cursor:pointer">📸 Prendre la photo</label><input id="img" type="file" accept="image/*" capture="environment" hidden>
<p style="text-align:center"><button class="lien-btn" id="galerie">ou choisir une image</button></p>
<div id="zone"></div></div>`);
  $("#galerie").onclick=()=>{const i=$("#img");i.removeAttribute("capture");i.click();i.setAttribute("capture","environment");};
  $("#img").onchange=async e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);
    $("#zone").innerHTML=typo(`<img class="apercu" src="${url}" alt="Ta photo"><p id="etat">Je lis ta photo…</p><div class="barre-ocr"><span id="pb"></span></div>`);
    try{const img=await reduire(url);const txt=await ocr(img,p=>{$("#pb").style.width=Math.round(p*100)+"%";});proposer(txt);}
    catch(err){console.error(err);$("#zone").innerHTML+=typo(`<p>Je n'ai pas réussi à lire la photo. Choisis la leçon toi-même :</p>`)+rechercheHTML("");brancherRecherche();}};}
function reduire(url){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>{const m=1800;const k=Math.min(1,m/Math.max(im.width,im.height));const cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);const x=cv.getContext("2d");x.filter="grayscale(1) contrast(1.3)";x.drawImage(im,0,0,cv.width,cv.height);ok(cv);};im.onerror=ko;im.src=url;});}
function chargerScript(src){return new Promise((ok,ko)=>{if(window.Tesseract)return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s);});}
async function ocr(canvas,prog){await chargerScript("ocr/tesseract.min.js");const base=new URL("ocr/",location.href).href;
  if(!worker){worker=await Tesseract.createWorker("fra",1,{workerPath:base+"worker.min.js",corePath:base,langPath:base,gzip:false,workerBlobURL:false,logger:m=>{if(m.status==="recognizing text")prog(m.progress);}});}
  const r=await worker.recognize(canvas);return r.data.text||"";}
var sansAccent=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ");
function correspondances(txt){const t=" "+sansAccent(txt).replace(/[^a-z0-9²³ ]+/g," ").replace(/\s+/g," ")+" ";
  return tout().map(c=>{let sc=0;for(const k of c.cles.concat([c.titre])){const kk=sansAccent(k).replace(/[^a-z0-9²³ ]+/g," ").trim();if(kk.length<3)continue;const re=new RegExp(" "+kk.replace(/ /g,"\\s?")+"s? ","g");const m=t.match(re);if(m)sc+=m.length*(1+kk.split(" ").length*.8)*(kk.length>5?1.3:1);}return {c,sc};}).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc);}
function proposer(txt){const m=correspondances(txt).slice(0,3);
  $("#zone").innerHTML=$("#zone").querySelector(".apercu").outerHTML+typo(m.length?`<h3>Voilà ce que je te propose</h3>${m.map((x,i)=>`<div class="carte" style="margin:8px 0">${lienComp(x.c,i===0?"⭐ Le plus probable":"Possible aussi")}<div class="grille2"><button class="gros-btn secondaire" data-go="#/c/${x.c.id}">📖 La leçon</button><button class="gros-btn ${x.c.m==="fr"?"fr-btn":"primaire"}" data-go="#/j/${x.c.id}/0">🎮 Les jeux</button></div></div>`).join("")}<p><b>Ce n'est pas ça ?</b> Choisis toi-même :</p>`:`<p>Je n'ai pas reconnu de leçon dans la photo (l'écriture à la main est parfois difficile à lire). Choisis toi-même :</p>`)
  +rechercheHTML("")+(txt.trim()?`<details style="margin-top:12px"><summary class="petit">Ce que j'ai lu sur la photo</summary><div class="texte-lu">${esc(txt.trim())}</div></details>`:"");brancherRecherche();}

/* ───────── recherche ───────── */
const rechercheHTML=v=>`<input type="search" id="q" placeholder="Ex. : discriminant, méiose, titrage…" value="${esc(v)}" aria-label="Chercher une leçon" autocomplete="off"><div id="res"></div>`;
function brancherRecherche(){const q=$("#q"),r=$("#res");const f=()=>{const v=sansAccent(q.value.trim());const l=v?tout().filter(c=>sansAccent(c.titre+" "+c.cles.join(" ")+" "+c.dom).includes(v)):[];r.innerHTML=v?(l.length?l.map(c=>lienComp(c)).join(""):`<p class="vide-msg">${typo("Rien trouvé. Essaie un autre mot !")}</p>`):"";};q.oninput=f;f();}
function cherche(){cadre("Chercher une leçon",true);main.innerHTML=`<h2>🔎 ${typo("Chercher une leçon")}</h2>`+rechercheHTML("");brancherRecherche();$("#q").focus();}

/* ───────── espace parent ───────── */
function parent(){cadre("Mon bilan",true);tableau();}
function stats(){const sem=Date.now()-7*JOUR;const ss=S.sessions.filter(s=>s.d>=sem);const acq=[],frag=[];
  for(const id in S.comp){const c=parId(id);if(!c)continue;for(const n in S.comp[id]){const e=S.comp[id][n];if(e.boite>=3)acq.push(`${c.titre} (partie ${n})`);else if(e.dernierRatio<.6)frag.push(`${c.titre} (partie ${n})`);}}
  const err=Object.entries(S.erreurs||{}).filter(([k,e])=>e.d>=Date.now()-30*JOUR).sort((a,b)=>b[1].n-a[1].n).slice(0,6).map(([k,e])=>`${libErreur(k)} (×${e.n})`);
  const ex=(S.explications||[]).filter(x=>x.d>=sem);
  return {err,ex,ss,min:Math.round(ss.reduce((t,s)=>t+s.dur,0)/60),jours:new Set(ss.map(s=>new Date(s.d).toISOString().slice(0,10))).size,acq,frag,rv:aRevoir()};}
function texteBilan(){const s=stats();const nom=S.profil.prenom||"Lectrice";
  return `Bilan Lettres – semaine du ${new Date(Date.now()-6*JOUR).toLocaleDateString("fr-FR")} au ${new Date().toLocaleDateString("fr-FR")}\n${nom} : ${s.ss.length} séance${s.ss.length>1?"s":""} sur ${s.jours} jour${s.jours>1?"s":""}, ${s.min} min au total.\nAcquis : ${s.acq.length?s.acq.join(" ; "):"rien de nouveau"}.\nFragile : ${s.frag.length?s.frag.join(" ; "):"rien à signaler"}.\nErreurs typiques repérées : ${s.err.length?s.err.join(" ; "):"aucune"}.\nExplications à voix haute : ${s.ex.length?s.ex.map(x=>(parId(x.id)||{titre:x.id}).titre+" "+x.n+"/"+x.tot).join(" ; "):"aucune"}.\nÀ revoir : ${s.rv.length?s.rv.slice(0,6).map(x=>x.c.titre+" (partie "+x.n+")").join(" ; "):"rien pour l'instant"}.\nSéances : ${s.ss.slice(-12).map(x=>`${new Date(x.d).toLocaleDateString("fr-FR",{weekday:"short",day:"numeric"})} ${x.t} ${x.bons}/${x.nb}`).join(" · ")||"aucune"}`;}
function tableau(){const s=stats();
  main.innerHTML=typo(`<h2>📊 Cette semaine</h2><div class="stat"><div><b>${s.ss.length}</b><small>séances</small></div><div><b>${s.jours}</b><small>jours actifs</small></div><div><b>${s.min}</b><small>minutes</small></div></div>
<div class="carte"><h3>✅ Acquis</h3>${s.acq.length?`<ul>${s.acq.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p class="vide-msg">Pas encore de partie maîtrisée (3 séries réussies, espacées dans le temps).</p>`}</div>
<div class="carte"><h3>⚠️ Fragile</h3>${s.frag.length?`<ul>${s.frag.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:`<p class="vide-msg">Rien à signaler.</p>`}</div>
<div class="carte"><h3>🔍 Erreurs typiques (30 jours)</h3>${s.err.length?`<ul>${s.err.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="petit">Chaque erreur repérée a été expliquée et suivie d'un exercice coup de pouce.</p>`:`<p class="vide-msg">Aucune idée fausse repérée.</p>`}</div>
<div class="carte"><h3>⏰ À revoir</h3>${s.rv.length?s.rv.slice(0,8).map(x=>lienComp(x.c,"Partie "+x.n)).join(""):`<p class="vide-msg">Rien pour l'instant.</p>`}</div>
<p><button class="gros-btn primaire" id="partager">📤 Partager le bilan</button></p>
<div class="carte"><h3>💾 Sauvegarde</h3><p class="petit">Les progrès sont gardés seulement sur cet appareil. Exporte-les pour les garder ou les passer sur un autre appareil.</p>
<p><button class="gros-btn primaire" data-go="#/sync">🔄 Synchroniser avec un autre appareil</button></p><div class="grille2"><button class="gros-btn secondaire" id="exp">⬇️ Exporter</button><label class="gros-btn secondaire" for="imp" style="cursor:pointer">⬆️ Importer</label></div><input type="file" id="imp" accept="application/json,.json" hidden>
<p style="margin-top:16px"><button class="lien-btn" id="raz" style="color:var(--ko)">Tout effacer sur cet appareil</button></p></div>
<p class="petit">${typo("Méthode : chaque compétence est enseignée une seule fois, en entier, en trois parties. Les révisions sont proposées à J+1, J+3, J+7, J+14 puis J+30 selon les réussites, sans jamais être imposées. Programmes : mathématiques de Première, BO n° 14 du 2 avril 2026 ; Terminale, BO spécial n° 8 du 25 juillet 2019 ; physique-chimie et SVT, BO spécial n° 1 du 22 janvier 2019 ; option Maths expertes, BO spécial n° 8 du 25 juillet 2019.")}</p>`);
  $("#partager").onclick=async()=>{const t=texteBilan();if(navigator.share){try{await navigator.share({title:"Bilan Lettres",text:t});return;}catch(e){if(e.name==="AbortError")return;}}try{await navigator.clipboard.writeText(t);toast("Bilan copié : colle-le dans un message.");}catch(e){prompt("Copie ce bilan :",t);}};
  $("#exp").onclick=()=>{const b=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`lettres-sauvegarde-${auj()}.json`;document.body.appendChild(a);a.click();a.remove();toast("Sauvegarde exportée.");};
  $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!d||!d.comp)throw 0;if(d.cire&&d.data){decoder(d.data).then(B=>{fusionner(B);toast("Progrès fusionnés ✓");tableau();});return;}fusionner(Object.assign({sessions:[],jours:[],erreurs:{},missions:{},explications:[],xp:0,profil:{}},d));toast("Sauvegarde fusionnée avec cet appareil.");tableau();}).catch(()=>toast("Ce fichier n'est pas une sauvegarde l'application."));};
  $("#raz").onclick=()=>{if(confirm("Effacer tous les progrès sur cet appareil ? C'est définitif.")){localStorage.removeItem(CLE);S=defaut();C.profil=S.profil;appliquerReglages();aller("#/");}};}

/* ───────── diagnostic des erreurs ───────── */
function diagnostiquer(q,v){if(q.pieges){const p=q.pieges.find(p=>norm(p.v)===norm(v));if(p)return p;}
  if(q.type==="choix"&&C.diagnostiquerQCM){const d=C.diagnostiquerQCM(v,q.rep);if(d)return d;}return null;}
function noterErreur(comp,cle){S.erreurs=S.erreurs||{};const k=comp+"|"+cle;const e=S.erreurs[k]||{n:0};e.n++;e.d=Date.now();S.erreurs[k]=e;}
function remediation(q,dg){let r=null;
  if(dg.remede&&C.remedes&&C.remedes[dg.remede])r=C.remedes[dg.remede]();
  else{const c=parId(q.comp);if(c&&c.ex){const autres=U.mel(c.ex.filter(e=>e[1]!==q.q&&(dg.test?[e[2],...e[3]].some(f=>{try{return f!==e[2]&&dg.test(f,e[2]);}catch(x){return false;}}):true)));const e=autres[0];
    if(e)r={type:"choix",q:e[1],rep:e[2],choix:U.mel([e[2],...e[3]]),expl:e[4],en:e[5]&&e[5].en};}}
  if(r){r.remede=true;r.comp=q.comp;r.et=q.et;}return r;}
const libErreur=k=>{const [id,cle]=k.split("|");const c=parId(id);return (c?c.titre+" : ":"")+(/^réponse/.test(cle)?cle:cle.replace(/-/g," "));};

/* ───────── anglais : voix anglaise ───────── */
let voixEn=null;
function parlerEn(txt){if(!TTS)return toast("La lecture à voix haute n'est pas disponible sur cet appareil.");speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="en-GB";u.rate=.85;
  if(!voixEn){const l=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang));voixEn=l.find(v=>/en-GB/i.test(v.lang)&&/enhanced|premium/i.test(v.name))||l.find(v=>/en-GB/i.test(v.lang))||l[0]||null;}if(voixEn)u.voice=voixEn;speechSynthesis.speak(u);}

/* ───────── micro : enregistrement local + reconnaissance seulement si elle reste sur l'appareil ───────── */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* La reconnaissance vocale n'est utilisée que si le navigateur promet un traitement local (processLocally),
   ou si un parent l'a autorisée en connaissance de cause (sur iPad, la dictée peut passer par les serveurs d'Apple). */
const srLocale=()=>!!SR&&("processLocally" in (SR.prototype||{}));
const srPermise=()=>!!SR&&(srLocale()||!!S.reglages.dictee);
function ecouter(lang,surTexte,surFin){if(!srPermise())return null;try{const r=new SR();r.lang=lang;r.interimResults=true;r.continuous=true;if(srLocale())r.processLocally=true;let fin="";
  r.onresult=e=>{let t="";for(let k=0;k<e.results.length;k++)t+=e.results[k][0].transcript+" ";fin=t;surTexte(t);};r.onerror=()=>{};r.onend=()=>surFin&&surFin(fin);r.start();return r;}catch(e){return null;}}
let enreg=null;
async function micro(){if(!navigator.mediaDevices||!window.MediaRecorder)return null;try{const st=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(st);const morceaux=[];mr.ondataavailable=e=>morceaux.push(e.data);
  return {mr,st,arreter:()=>new Promise(ok=>{mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());ok(URL.createObjectURL(new Blob(morceaux,{type:mr.mimeType||"audio/mp4"})));};mr.stop();})};}catch(e){return null;}}
async function repeter(phrase,btn){if(enreg){const url=await enreg.m.arreter();enreg.r&&enreg.r.stop();const b=enreg.btn;enreg=null;b.textContent="🎙️";b.classList.remove("rec");const a=new Audio(url);a.play().catch(()=>{});return;}
  const m=await micro();if(!m)return toast("Micro indisponible : autorise-le dans Safari, ou répète simplement à voix haute.");
  m.mr.start();btn.textContent="⏹";btn.classList.add("rec");
  const r=ecouter("en-GB",()=>{},t=>{if(!t)return;const ok=simil(t,phrase);toast(ok>=.7?`🎉 Super, j'ai bien entendu « ${t.trim()} »`:`J'ai entendu « ${t.trim()} ». Réécoute et réessaie !`);});
  enreg={m,r,btn};toast("Je t'écoute… touche ⏹ pour t'arrêter et te réécouter.");}
const motsDe=t=>sansAccent(t).replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(Boolean);
function simil(a,b){const A=motsDe(a),B=motsDe(b);if(!B.length)return 0;return B.filter(w=>A.includes(w)).length/B.length;}

/* ───────── « Explique à ton compagnon » (effet de production / auto-explication) ───────── */
const VIDES=new Set("le la les un une des de du d l et ou on en au aux a à est sont ce cet cette ces se sa son ses mon ma mes ton ta tes par pour pas plus que qui quand dans sur avec il elle ils elles je tu nous vous y ne n s c qu si mais comme tout tous chaque deux trois puis donc alors faut fait être avoir très bien".split(" "));
function ideesCles(c){/* idées écrites à la main si elles existent, sinon les morceaux de « Je retiens » */
  const h=(C.idees||{})[c.id]||c.idees;if(h)return h.map(([txt,mots])=>({txt,groupes:mots.split("+").map(g=>g.split("|").map(w=>motsDe(w).join(" ")).filter(Boolean))}));
  const txt=texteBrut(c.retiens);return txt.split(/\s*[;.]\s+|\s*;\s*|\.\s*$/).map(x=>x.trim()).filter(x=>x.length>3).slice(0,4).map(x=>({txt:x,groupes:[[...new Set(motsDe(x).filter(w=>w.length>3&&!VIDES.has(w)))]]})).filter(x=>x.groupes[0].length);}
function couvertes(idees,t){const T=" "+motsDe(t).join(" ")+" ";const has=w=>w.includes(" ")?T.includes(" "+w+" "):T.split(" ").some(x=>x===w||(w.length>=4&&x.startsWith(w))||(x.length>=5&&w.startsWith(x)));
  return idees.map(i=>i.groupes.every(g=>g.some(has)));}
function explique(id){const c=parId(id);if(!c)return aller("#/");cadre("Explique à voix haute",true);const idees=ideesCles(c);const av=S.profil.avatar;
  const auto=srPermise();const peutMicro=!!(navigator.mediaDevices&&window.MediaRecorder);
  main.innerHTML=typo(`<div class="carte explique"><div class="bulle-av"><span class="av-gros" aria-hidden="true">${av}</span><p class="bulle">Je n'ai rien compris à <b>${esc(c.titre)}</b>… Tu peux m'expliquer la règle, avec un exemple ?</p></div>
<p class="petit">${peutMicro?"Touche le micro et explique à voix haute. Ton enregistrement reste sur l'appareil, il disparaît quand tu quittes l'écran.":"Explique à voix haute, puis coche ce que tu as dit."}${auto?"":" Tu peux aussi écrire ton explication."}</p>
${peutMicro?`<p><button class="gros-btn primaire" id="micro">🎙️ J'explique</button></p><div id="lecteur"></div>`:""}
<label for="txt">${auto?"Ce que j'ai entendu (tu peux corriger)":"Ou écris ton explication"}</label><textarea id="txt" rows="4" placeholder="Par exemple : on compare d'abord…"></textarea>
<h3>✅ As-tu pensé à…</h3><ul class="check" id="chk">${idees.map((x,k)=>`<li><label><input type="checkbox" data-k="${k}"> <span>${esc(x.txt)}</span></label></li>`).join("")}</ul>
<p class="petit">Les idées se cochent toutes seules quand je les reconnais dans ton texte. Tu peux aussi cocher toi-même ce que tu as dit à voix haute.</p>
<p><button class="gros-btn primaire" id="fini">J'ai fini d'expliquer</button></p></div>`);
  const maj=()=>{const cv=couvertes(idees,$("#txt").value);main.querySelectorAll("#chk input").forEach((b,k)=>{if(cv[k]&&!b.checked){b.checked=true;b.dataset.auto=1;b.closest("li").classList.add("trouve");}});};
  $("#txt").oninput=maj;let rec=null,sr=null;
  if($("#micro"))$("#micro").onclick=async()=>{const b=$("#micro");if(rec){const url=await rec.arreter();rec=null;sr&&sr.stop();b.textContent="🎙️ Recommencer";b.classList.remove("rec");$("#lecteur").innerHTML=`<p class="petit">Réécoute-toi :</p><audio controls src="${url}"></audio>`;return;}
    rec=await micro();if(!rec)return toast("Micro indisponible : autorise-le dans Safari, ou écris ton explication.");rec.mr.start();b.textContent="⏹ J'ai fini";b.classList.add("rec");
    sr=ecouter("fr-FR",t=>{$("#txt").value=t.trim();maj();});};
  $("#fini").onclick=async()=>{if(rec){await rec.arreter();rec=null;sr&&sr.stop();}const bx=[...main.querySelectorAll("#chk input")];const n=bx.filter(b=>b.checked).length;const tot=bx.length||1;
    S.explications=(S.explications||[]).concat([{d:Date.now(),id:c.id,n,tot}]).slice(-200);S.xp+=5+n*5;marquerJour();sauver();son(n/tot>=.6?"fin":"bon");if(n===tot)confettis();
    const manque=idees.filter((x,k)=>!bx[k].checked);
    main.innerHTML=typo(`<div class="carte" style="text-align:center"><span class="av-gros" aria-hidden="true">${av}</span><p class="score">${n} / ${tot} idées</p><p>${n===tot?"Merci, j'ai tout compris ! Tu es une vraie maîtresse d'école.":n/tot>=.5?"Merci ! J'ai compris presque tout.":"Merci ! Relisons ensemble ce qui manque."}</p><p class="petit">+${5+n*5} ⭐</p></div>
${manque.length?`<div class="carte"><h3>À ajouter la prochaine fois</h3><ul>${manque.map(x=>`<li>${esc(x.txt)}</li>`).join("")}</ul></div>`:""}
<div class="grille2"><button class="gros-btn secondaire" data-go="#/c/${c.id}">📖 Relire la leçon</button><button class="gros-btn primaire" data-go="#/j/${c.id}/0">🎮 Rejouer</button></div>`);};}

/* ───────── missions de la vraie vie ───────── */
function missions(){cadre("Missions",true);const L=C.missions||[];
  main.innerHTML=typo(`<h2>🧭 Missions de la vraie vie</h2><p class="petit">Chaque mission mélange plusieurs compétences, comme dans la vraie vie. Les nombres changent à chaque fois.</p>
${L.map(m=>{const r=(S.missions||{})[m.id];return `<button class="ligne-comp" data-go="#/mission/${m.id}"><span class="emo" aria-hidden="true">${m.icone}</span><span class="txt"><b>${m.titre}</b><small>${m.sous}</small></span><span class="petit">${r?"⭐".repeat(r.et)||"✓":""}</span></button>`;}).join("")}`);}
function mission(id){const m=(C.missions||[]).find(x=>x.id===id);if(!m)return aller("#/missions");cadre(m.titre,true);const sc=m.creer();
  main.innerHTML=typo(`<div class="carte mission"><p class="puce p-mission">${m.icone} Mission</p><h2>${m.titre}</h2><div class="histoire lisible">${sc.intro}</div>
<p class="petit">Compétences utilisées : ${[...new Set(sc.etapes.map(e=>parId(e.comp)).filter(Boolean).map(c=>c.titre))].join(" · ")}</p>
<div class="lecture"><button id="lire">🔊 Écouter</button></div><p><button class="gros-btn primaire" id="go">C'est parti ! (${sc.etapes.length} étapes)</button></p></div>`);
  $("#lire").onclick=()=>parler(texteBrut(sc.intro));
  $("#go").onclick=()=>{const qs=sc.etapes.map(e=>Object.assign(e.q,{comp:e.comp,et:e.et||1,q:`<div class="rappel">${sc.rappel||""}</div>`+e.q.q}));
    lancer(qs,{titre:"Mission : "+m.titre,fin:res=>{enregistrer(res,null);const b=res.filter(r=>r.ok).length;const et=b/res.length>=.875?3:b/res.length>=.6?2:b/res.length>=.3?1:0;S.missions=S.missions||{};const o=S.missions[id]||{et:0,n:0};o.n++;o.et=Math.max(o.et,et);o.d=Date.now();S.missions[id]=o;},rejouer:"#/mission/"+id,apres:"#/missions"});};}

/* ───────── synchronisation iPad ↔ téléphone, sans serveur ───────── */
function compacter(){const c={};for(const id in S.comp){c[id]={};for(const n in S.comp[id]){const e=S.comp[id][n];c[id][n]=[e.boite,e.essais,e.reussis,Math.round(e.dernier/1e3),Math.round(e.prochain/1e3),Math.round((e.dernierRatio||0)*100)];}}
  return {v:1,p:{prenom:S.profil.prenom,avatar:S.profil.avatar},x:S.xp,j:S.jours.slice(-120),c,s:S.sessions.slice(-80).map(s=>[Math.round(s.d/1e3),s.t,s.bons,s.nb,s.dur,s.g||0]),e:S.erreurs||{},m:S.missions||{},k:(S.explications||[]).slice(-40).map(x=>[Math.round(x.d/1e3),x.id,x.n,x.tot])};}
function decompacter(o){const comp={};for(const id in o.c){comp[id]={};for(const n in o.c[id]){const a=o.c[id][n];comp[id][n]={boite:a[0],essais:a[1],reussis:a[2],dernier:a[3]*1e3,prochain:a[4]*1e3,dernierRatio:a[5]/100};}}
  return {profil:o.p||{},xp:o.x||0,jours:o.j||[],comp,sessions:(o.s||[]).map(a=>({d:a[0]*1e3,t:a[1],bons:a[2],nb:a[3],dur:a[4],g:a[5]})),erreurs:o.e||{},missions:o.m||{},explications:(o.k||[]).map(a=>({d:a[0]*1e3,id:a[1],n:a[2],tot:a[3]}))};}
/* fusion : pour chaque compétence × étage, on garde l'état le plus récent ; on réunit séances, jours, erreurs */
function fusionner(B){const A=S;const memeSeance=(x,y)=>Math.abs(x.d-y.d)<2000&&x.t===y.t;
  for(const id in B.comp){A.comp[id]=A.comp[id]||{};for(const n in B.comp[id]){const a=A.comp[id][n],b=B.comp[id][n];if(!a||(b.dernier||0)>(a.dernier||0))A.comp[id][n]=b;}}
  const nouvelles=B.sessions.filter(b=>!A.sessions.some(a=>memeSeance(a,b)));A.sessions=A.sessions.concat(nouvelles).sort((x,y)=>x.d-y.d).slice(-500);
  const gain=nouvelles.reduce((t,s)=>t+(s.g||0),0);A.xp=Math.max(A.xp,B.xp,A.xp+gain);
  A.jours=[...new Set(A.jours.concat(B.jours))].sort().slice(-400);
  A.erreurs=A.erreurs||{};for(const k in B.erreurs){const a=A.erreurs[k],b=B.erreurs[k];if(!a||b.n>a.n)A.erreurs[k]=b;}
  A.missions=A.missions||{};for(const k in B.missions){const a=A.missions[k],b=B.missions[k];if(!a)A.missions[k]=b;else{a.et=Math.max(a.et,b.et);a.n=Math.max(a.n,b.n);}}
  const ex=A.explications||[];(B.explications||[]).forEach(b=>{if(!ex.some(a=>Math.abs(a.d-b.d)<2000))ex.push(b);});A.explications=ex.sort((x,y)=>x.d-y.d).slice(-200);
  if(!A.profil.prenom&&B.profil&&B.profil.prenom){A.profil.prenom=B.profil.prenom;A.profil.avatar=B.profil.avatar||A.profil.avatar;C.profil=A.profil;}
  sauver();return nouvelles.length;}
const b64u=u8=>{let s="";for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");};
const deb64u=t=>{const s=atob(t.replace(/-/g,"+").replace(/_/g,"/"));const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
async function flux(u8,T){const st=new Blob([u8]).stream().pipeThrough(new T("deflate-raw"));return new Uint8Array(await new Response(st).arrayBuffer());}
async function encoder(){const json=new TextEncoder().encode(JSON.stringify(compacter()));if(window.CompressionStream){try{return "Z"+b64u(await flux(json,CompressionStream));}catch(e){}}return "J"+b64u(json);}
async function decoder(t){const u=deb64u(t.slice(1));const raw=t[0]==="Z"?await flux(u,DecompressionStream):u;return decompacter(JSON.parse(new TextDecoder().decode(raw)));}
function chargerLib(src,nom){return new Promise((ok,ko)=>{if(window[nom])return ok();const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ko;document.head.appendChild(s);});}
const TAILLE_QR=900;
function sync(){cadre("Synchroniser",true);
  main.innerHTML=typo(`<h2>🔄 iPad ↔ téléphone</h2><p class="petit">Sans compte ni serveur : les progrès passent d'un appareil à l'autre par un code QR ou un fichier. Les deux sont <b>fusionnés</b> : rien n'est perdu.</p>
<div class="carte"><h3>1. Sur l'appareil qui envoie</h3><p><button class="gros-btn primaire" id="montrer">📱 Montrer mon code QR</button></p><div id="qr" class="qr-zone"></div>
<p><button class="gros-btn secondaire" id="fichier">📤 Envoyer un fichier (AirDrop, Messages…)</button></p></div>
<div class="carte"><h3>2. Sur l'appareil qui reçoit</h3><p><button class="gros-btn primaire" id="scan">📷 Scanner le code QR</button></p><div id="cam" class="cam-zone"></div>
<label class="gros-btn secondaire" for="impf" style="cursor:pointer;display:block;text-align:center">📥 Ouvrir un fichier reçu</label><input type="file" id="impf" accept="application/json,.json,.cire" hidden></div>
<p class="petit">Astuce : faites-le dans les deux sens pour que les deux appareils soient à jour.</p>`);
  let anim=null,flot=null;const stop=()=>{clearInterval(anim);if(flot){flot.getTracks().forEach(t=>t.stop());flot=null;}};window.addEventListener("hashchange",stop,{once:true});
  $("#montrer").onclick=async()=>{try{await chargerLib("lib/qrgen.js","qrcode");}catch(e){return toast("Impossible de charger le générateur de QR.");}const t=await encoder();
    const n=Math.ceil(t.length/TAILLE_QR);const id=Math.random().toString(36).slice(2,6);const parts=Array.from({length:n},(_,k)=>`CIRE:${id}:${k+1}/${n}:`+t.slice(k*TAILLE_QR,(k+1)*TAILLE_QR));
    const svg=p=>{const q=qrcode(0,"L");q.addData(p,"Byte");q.make();return q.createSvgTag({cellSize:4,margin:4,scalable:true});};const svgs=parts.map(svg);let k=0;
    const aff=()=>{$("#qr").innerHTML=svgs[k]+(n>1?`<p class="petit">Code ${k+1} sur ${n} : ils défilent tout seuls, garde le téléphone pointé.</p>`:`<p class="petit">Scanne ce code depuis l'autre appareil (bouton « Scanner » de l'application).</p>`);k=(k+1)%n;};
    clearInterval(anim);aff();if(n>1)anim=setInterval(aff,900);};
  $("#fichier").onclick=async()=>{const t=await encoder();const f=new File([JSON.stringify({cire:1,data:t})],`cire-progres-${auj()}.json`,{type:"application/json"});
    if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:"Progrès Lettres"});return;}catch(e){if(e.name==="AbortError")return;}}
    const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();toast("Fichier enregistré : ouvre-le sur l'autre appareil.");};
  const recu=async t=>{try{const B=await decoder(t);const n=fusionner(B);stop();toast("Progrès fusionnés ✓");main.innerHTML=typo(`<div class="carte" style="text-align:center"><p class="score">✅ C'est synchronisé</p><p>${n} séance${n>1?"s":""} ajoutée${n>1?"s":""}. Les compétences ont gardé l'état le plus récent.</p></div><p><button class="gros-btn primaire" data-go="#/">🏠 Accueil</button></p>`);}catch(e){toast("Ce code n'est pas un code Cire valide.");}};
  $("#impf").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(x=>{const d=JSON.parse(x);if(d.cire&&d.data)return recu(d.data);if(d.comp){fusionner(Object.assign({sessions:[],jours:[],erreurs:{},missions:{},explications:[],xp:0,profil:{}},d));toast("Sauvegarde fusionnée ✓");return aller("#/");}throw 0;}).catch(()=>toast("Ce fichier n'est pas une sauvegarde l'application."));};
  $("#scan").onclick=async()=>{try{await chargerLib("lib/jsQR.js","jsQR");}catch(e){return toast("Impossible de charger le lecteur de QR.");}
    try{flot=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});}catch(e){return toast("Caméra indisponible : utilise plutôt le fichier.");}
    const v=document.createElement("video");v.setAttribute("playsinline","");v.muted=true;v.srcObject=flot;$("#cam").innerHTML="";$("#cam").appendChild(v);const info=document.createElement("p");info.className="petit";info.textContent="Vise le code QR de l'autre appareil…";$("#cam").appendChild(info);await v.play();
    const cv=document.createElement("canvas"),x=cv.getContext("2d",{willReadFrequently:true});const recus={};let total=0,lot=null;
    const tour=()=>{if(!flot)return;if(v.videoWidth){const k=Math.min(1,640/v.videoWidth);cv.width=v.videoWidth*k;cv.height=v.videoHeight*k;x.drawImage(v,0,0,cv.width,cv.height);const r=jsQR(x.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height,{inversionAttempts:"dontInvert"});
      if(r&&r.data.startsWith("CIRE:")){const m=r.data.match(/^CIRE:(\w+):(\d+)\/(\d+):(.*)$/s);if(m){if(lot!==m[1]){lot=m[1];for(const z in recus)delete recus[z];}recus[m[2]]=m[4];total=+m[3];const nb=Object.keys(recus).length;info.textContent=`Codes reçus : ${nb} / ${total}`;
        if(nb===total){const t=Array.from({length:total},(_,k)=>recus[k+1]).join("");return recu(t);}}}}requestAnimationFrame(tour);};tour();};}

/* ───────── réglages ───────── */
function reglages(){cadre("Réglages",true);const av=["🦉","🦊","🐬","🐙","🌙","🪐","🔭","🧪","🌿","🎧"];
  main.innerHTML=typo(`<div class="carte"><label for="pn">Prénom</label><input id="pn" type="text" maxlength="20" value="${esc(S.profil.prenom)}">
<label>Emblème</label><div class="avatars" id="avs">${av.map(a=>`<button aria-pressed="${a===S.profil.avatar}" data-av="${a}" aria-label="Emblème ${a}">${a}</button>`).join("")}</div></div>
<div class="carte"><div class="interrupteur"><label for="rg" style="margin:0">Texte plus grand</label><input type="checkbox" id="rg" ${S.reglages.grand?"checked":""}></div>
<div class="interrupteur"><label for="rc" style="margin:0">Contraste renforcé</label><input type="checkbox" id="rc" ${S.reglages.contraste?"checked":""}></div>
<div class="interrupteur"><label for="rs" style="margin:0">Sons</label><input type="checkbox" id="rs" ${S.reglages.sons?"checked":""}></div>
${SR&&!srLocale()?`<div class="interrupteur"><label for="rd" style="margin:0">Transcription de la voix</label><input type="checkbox" id="rd" ${S.reglages.dictee?"checked":""}></div><p class="petit">Désactivée par défaut. Sur iPad et iPhone, la reconnaissance vocale de Safari peut envoyer le son aux serveurs d'Apple. Sans elle, tu t'enregistres, se réécoute et coche ses idées : rien ne quitte l'appareil.</p>`:""}
<label for="rv">Voix de lecture</label><select id="rv">${voixFr.length?voixFr.map(v=>`<option ${v.name===S.reglages.voix?"selected":""}>${esc(v.name)}</option>`).join(""):"<option>Voix de l'appareil</option>"}</select>
<p><button class="gros-btn secondaire" id="test">🔊 Essayer la voix</button></p>
<p class="petit">Astuce iPad : Réglages › Accessibilité › Contenu énoncé › Voix › Français, pour télécharger une voix « améliorée » plus agréable.</p></div>
<p><button class="gros-btn primaire" id="ok">Enregistrer</button></p>
${blocMaj()}
<p class="petit" style="text-align:center">Lettres à une lycéenne — gratuit, sans compte, hors ligne. Aucune donnée ne quitte l'appareil.</p>`);
  let a=S.profil.avatar;$("#avs").onclick=e=>{const b=e.target.closest("[data-av]");if(!b)return;a=b.dataset.av;document.querySelectorAll("#avs button").forEach(x=>x.setAttribute("aria-pressed",x===b));};
  $("#test").onclick=()=>{S.reglages.voix=$("#rv").value;parler("Bonjour ! Je lis tes leçons à voix haute.");};
  brancherMaj();
  $("#ok").onclick=()=>{S.profil.prenom=$("#pn").value.trim().slice(0,20);S.profil.avatar=a;S.profil.cree=S.profil.cree||Date.now();S.reglages.grand=$("#rg").checked;S.reglages.contraste=$("#rc").checked;S.reglages.sons=$("#rs").checked;S.reglages.voix=$("#rv").value;if($("#rd"))S.reglages.dictee=$("#rd").checked;C.profil=S.profil;sauver();appliquerReglages();toast("C'est enregistré.");aller("#/");};}


/* ───────── fiches de révision ───────── */
const F=window.FICHES,FX=C.fiches||{};
const ficheDe=id=>FX[id]||null;
const ficheGrand=()=>S.reglages.ficheGrand===undefined?!!S.reglages.grand:!!S.reglages.ficheGrand;
function fichesTrio(c){return [c,ficheDe(c.id),matDe(c.m)];}
/* fabrique le fichier puis le remet : feuille de partage sur iPhone/iPad, téléchargement sur ordinateur */
async function produire(btn,liste,fmt,titre){if(btn.disabled)return;const lib=btn.innerHTML;btn.disabled=true;btn.innerHTML=fmt==="pdf"?"⏳ Préparation du PDF…":"⏳ Préparation du fichier Word…";
  try{const o={grand:ficheGrand(),titre};const blob=fmt==="pdf"?await F.pdf(liste,o):F.docx(liste,o);const nom=F.nomFichier(liste.length>1?"Toutes les fiches - "+titre:liste[0][0].titre,fmt==="pdf"?"pdf":"docx");
    const r=await F.livrer(blob,nom);
    if(r==="geste"){btn.innerHTML="📤 Toucher pour enregistrer le fichier";btn.disabled=false;btn.onclick=()=>{F.partagerMaintenant(blob,nom);btn.innerHTML=lib;btn.onclick=null;};return;}
    if(r==="telecharge")toast("Fichier enregistré dans Téléchargements.");}
  catch(e){toast("Le fichier n'a pas pu être préparé. Réessaie.");}
  btn.disabled=false;btn.innerHTML=lib;}
function fiche(id){const c=parId(id),f=c&&ficheDe(id);if(!f)return aller(c?"#/c/"+id:"#/");cadre("Fiche · "+c.titre,true);const M=matDe(c.m);
  main.innerHTML=`<div class="fiche-zone${ficheGrand()?" fiche-grande":""}">${F.vue(c,f,M)}</div>
<div class="carte fiche-actions"><div class="interrupteur"><label for="fg" style="margin:0">Grands caractères</label><input type="checkbox" id="fg" ${ficheGrand()?"checked":""}></div>
<div class="grille2"><button class="gros-btn primaire" id="fpdf">📄 PDF</button><button class="gros-btn secondaire" id="fdoc">📝 Word</button></div>
<div class="grille2"><button class="gros-btn secondaire" id="flire">🔊 Écouter</button><button class="gros-btn secondaire" id="fimp">🖨️ Imprimer</button></div>
<p class="petit">${typo("La fiche tient sur une page. Le fichier est fabriqué sur l'appareil, même sans connexion.")}</p>
<p><button class="lien-btn" data-go="#/c/${c.id}">← Revoir la leçon</button> · <button class="lien-btn" data-go="#/fiches/${c.m}">Toutes les fiches ${typo(M.nom)}</button></p></div>`;
  $("#fg").onchange=e=>{S.reglages.ficheGrand=e.target.checked;sauver();main.querySelector(".fiche-zone").classList.toggle("fiche-grande",e.target.checked);};
  $("#fpdf").onclick=e=>produire(e.currentTarget,[fichesTrio(c)],"pdf");
  $("#fdoc").onclick=e=>produire(e.currentTarget,[fichesTrio(c)],"docx");
  $("#fimp").onclick=()=>window.print();
  $("#flire").onclick=()=>{const l=F.aLire(c,f,M);let i=0;const suite=()=>{if(i<l.length)parler(l[i++],suite);};suite();};
  F.preparerPDF().catch(()=>{});}
function fichesMat(m){const M=matDe(m),doms=[...new Set(M.L().map(c=>c.dom))],L=M.L().slice().sort((x,y)=>doms.indexOf(x.dom)-doms.indexOf(y.dom)).map(c=>Object.assign({m:M.k},c)).filter(c=>ficheDe(c.id));cadre("Fiches · "+M.nom,true);let dom="",h="";
  for(const c of L){if(c.dom!==dom){dom=c.dom;h+=`<div class="dom">${typo(dom)}</div>`;}h+=`<button class="ligne-comp" data-go="#/fiche/${c.id}"><span class="emo" aria-hidden="true">${c.icone}</span><span class="txt"><b>${typo(c.titre)}</b><small>Fiche de révision</small></span><span class="fl" aria-hidden="true">›</span></button>`;}
  main.innerHTML=`<div class="carte fiche-actions"><p style="margin-top:0"><b>${typo("Toutes les fiches "+M.nom)}</b> <span class="petit">(${L.length} fiches, une par page, avec sommaire)</span></p>
<div class="interrupteur"><label for="fg" style="margin:0">Grands caractères</label><input type="checkbox" id="fg" ${ficheGrand()?"checked":""}></div>
<div class="grille2"><button class="gros-btn primaire" id="tpdf">📄 Tout en PDF</button><button class="gros-btn secondaire" id="tdoc">📝 Tout en Word</button></div></div>`+h;
  $("#fg").onchange=e=>{S.reglages.ficheGrand=e.target.checked;sauver();};
  const liste=()=>L.map(fichesTrio);
  $("#tpdf").onclick=e=>produire(e.currentTarget,liste(),"pdf",M.nom);
  $("#tdoc").onclick=e=>produire(e.currentTarget,liste(),"docx",M.nom);
  F.preparerPDF().catch(()=>{});}

/* ───────── mises à jour ───────── */
const VERSION="4.0.1";
function bandeauMaj(){if($("#bandeauMaj"))return;const d=document.createElement("div");d.id="bandeauMaj";d.className="bandeau-maj";d.setAttribute("role","status");
  d.innerHTML=`<span>${typo("✨ Une nouvelle version est prête. Tes progrès sont gardés.")}</span><button id="bmOk">Mettre à jour</button><button id="bmNon" aria-label="Plus tard">✕</button>`;
  document.body.appendChild(d);document.body.classList.add("avec-bandeau");$("#bmOk").onclick=()=>{$("#bmOk").textContent="…";window.MAJ.appliquer();};$("#bmNon").onclick=()=>{d.remove();document.body.classList.remove("avec-bandeau");};}
const dateCourte=ts=>new Date(ts).toLocaleString("fr-FR",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});
function blocMaj(){const l=window.MAJ.liste();return `<div class="carte" id="zoneMaj"><h3 style="margin-top:0">Version de l'appli</h3><p>Version <b>${VERSION}</b></p>
<p><button class="gros-btn secondaire" id="majBtn">🔄 Mettre à jour</button></p><p class="petit" id="majEtat">${typo("Une copie de tes progrès est faite sur l'appareil avant chaque mise à jour.")}</p>
${l.length?`<details><summary>Copies de sauvegarde (${l.length})</summary>${l.map(s=>`<p class="ligne-sauv"><span>${dateCourte(s.ts)}<small> · version ${esc(s.version)}</small></span><button class="lien-btn" data-rest="${s.ts}">Restaurer</button></p>`).join("")}</details>`:""}</div>`;}
function brancherMaj(){const b=$("#majBtn"),e=$("#majEtat");if(!b)return;
  b.onclick=async()=>{if(window.MAJ.prete()){b.textContent="⏳ Mise à jour…";return window.MAJ.appliquer();}b.disabled=true;b.textContent="⏳ Recherche…";const r=await window.MAJ.verifier();b.disabled=false;
    if(r==="prete"){b.textContent="✨ Installer la nouvelle version";e.textContent=typo("Elle est téléchargée. Touche le bouton : l'appli redémarre, tes progrès restent.");}
    else{b.textContent="🔄 Mettre à jour";e.textContent=typo({"a-jour":"Tu as déjà la dernière version.","hors-ligne":"Pas de connexion : réessaie quand tu seras en ligne.","indisponible":"La vérification n'est pas possible pour l'instant."}[r]);}};
  main.querySelectorAll("[data-rest]").forEach(x=>x.onclick=()=>{if(confirm(typo("Remettre les progrès tels qu'ils étaient à cette date ? Une copie de l'état actuel est gardée.")))if(window.MAJ.restaurer(+x.dataset.rest))location.reload();});}

/* ───────── démarrage ───────── */
window.MAJ.init({cle:CLE,version:VERSION,surNouvelle:bandeauMaj});
window.addEventListener("offline",()=>toast("Hors ligne : tout continue de marcher."));
rendre();
})();
