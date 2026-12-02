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
const defaut=()=>({profil:{prenom:"",avatar:"🦉"},xp:0,jours:[],comp:{},sessions:[],erreurs:{},explications:[],missions:{},evals:{},reglages:{grand:false,contraste:false,sons:true,voix:""},v:1});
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

function rendre(){stopLecture();clearInterval(window._chr);clearInterval(window._cpt);main.onclick=null;document.onkeydown=null;const h=location.hash||"#/";const p=h.slice(2).split("/");
  if(!S.profil.cree&&p[0]!=="reglages")return accueilPremier();
  if(examExpire())return finirExamen(true);
  switch(p[0]){case "":return accueil();case "m":return matiere(p[1]);case "c":return competence(p[1]);case "j":return jeu(p[1],p[2]);case "defi":return defi();case "photo":return photo();case "cherche":return cherche();case "parent":return parent();case "explique":return explique(p[1]);case "missions":return missions();case "mission":return mission(p[1]);case "sync":return sync();case "reglages":return reglages();case "fiche":return fiche(p[1]);case "fiches":return fichesMat(p[1]);case "carte":return carteLecon(p[1]);case "evals":return evals(p[1],p[2]);case "eval":return evalAccueil(decodeURIComponent(p[1]||""));case "scan":return scan();case "examens":return examens();case "examen-nouveau":return examenNouveau();case "examen-pret":return examenPret();case "examen-passe":return examenPasse();case "examen":return examenResultat(p[1]);case "scanedit":return scanEdit(decodeURIComponent(p[1]||""));case "cartes":return carteMatiere(p[1]);case "copies":return copies();case "copie":return sujetCopie([p[1]],null);case "epreuve-r":return epreuveR(p[1]);case "copie-ecrire":return copieEcrire();case "copie-corr":return copieCorr(p[1]);default:return accueil();}}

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
${S.examEnCours?blocEnCours():""}<p style="margin-top:12px"><button class="gros-btn ex-accueil" data-go="#/examens">🎓 Examen blanc</button></p>${S.copieEnCours?blocCopieEnCours():""}<p style="margin-top:12px"><button class="gros-btn ex-accueil" data-go="#/copies">📝 Copies rédigées, format bac</button></p>
<div class="grille2" style="margin-top:12px">
<button class="gros-btn secondaire" data-go="#/defi">🎲 Défi mélangé</button>
<button class="gros-btn secondaire ev-accueil" data-go="#/evals/outil">📝 Évaluations</button>
<button class="gros-btn secondaire ev-accueil" data-go="#/scan">📷 Scanner un contrôle</button>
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
  main.innerHTML=typo(`<div class="${fr?"fr-lecon":""}">${retourDevoirs(c.id)}<p><span class="puce p-${c.m}">${M.nom} · ${c.dom}</span></p>
<h2>${c.icone} ${c.titre}</h2>
<p class="accroche lisible">${c.accroche}</p>
<div class="lecture"><button id="lire">🔊 Écouter la leçon</button><button id="stop">⏹ Stop</button></div>
<p class="petit">Touche un paragraphe pour l'écouter à partir de là.</p>
${c.etages.map((e,i)=>`<details class="carte etage n${i+1}" ${i===0?"open":""}><summary><span>${["I","II","III"][i]} · ${e.t}</span><span class="petit">${e.c}</span><span class="fl">›</span></summary><div class="contenu">${e.h}</div></details>`).join("")}
<p class="retiens lisible">${c.retiens}</p>
${ficheDe(c.id)?`<div class="grille2"><button class="gros-btn secondaire bouton-fiche" data-go="#/fiche/${c.id}">📄 Ma fiche</button><button class="gros-btn secondaire bouton-fiche" data-go="#/carte/${c.id}">🧠 Ma carte mentale</button></div>`:""}
<h3>✍️ Je m'entraîne</h3>
<div class="jouer">${[1,2,3].map(n=>jouable(n)?`<button class="gros-btn ${fr?"fr-btn":"primaire"}" data-go="#/j/${c.id}/${n}">${["I","II","III"][n-1]} · ${c.etages[n-1].t}</button>`:"").join("")}<button class="gros-btn secondaire" data-go="#/j/${c.id}/0">🔀 Tout mélanger</button>${c.chrono?`<button class="gros-btn primaire" data-go="#/j/${c.id}/x">⏱️ QCM chronométré (${c.chrono} s par question)</button>`:""}</div>
${blocEvalsLecon(c)}
${c.oral&&c.oral.length?`<h3>🎤 Je répète</h3><p class="petit">J'écoute, je répète, je m'écoute. Rien n'est envoyé : tout reste sur l'appareil.</p><div class="oral">${c.oral.map((o,i)=>`<div class="ligne-oral"><button class="mini" data-en="${i}" aria-label="Écouter">🔊</button><span><b lang="en">${esc(o[0])}</b><small>${esc(o[1])}</small></span><button class="mini" data-rec="${i}" aria-label="M'enregistrer">🎙️</button></div>`).join("")}</div>`:""}
${RED().filter(r=>(r.comp||[]).includes(c.id)).map(r=>`<p style="margin-top:12px"><button class="gros-btn secondaire" data-go="#/copie/${r.id}">📝 ${typo("Sujet rédigé type bac : "+esc(r.titre))}</button></p>`).join("")}<p style="margin-top:16px"><button class="gros-btn secondaire" data-go="#/explique/${c.id}">🗣️ Je l'explique à voix haute</button></p></div>`);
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
    e.prochain=Date.now()+INTERVALLES[e.boite-1]*JOUR-3600000;S.comp[id][et]=e;
    S.trav=S.trav||{};const tj=S.trav[id]=S.trav[id]||[];if(!tj.includes(auj())){tj.push(auj());if(tj.length>60)tj.shift();}}}

/* ───────── photo des devoirs ───────── */
let worker=null;
const CLE_PHOTO=CLE+"-photo";
function photoLue(){try{const p=JSON.parse(localStorage.getItem(CLE_PHOTO)||"null");if(p&&p.img&&Date.now()-p.d<14*JOUR)return p;}catch(e){}return null;}
function photoGarde(p){try{localStorage.setItem(CLE_PHOTO,JSON.stringify(p));return true;}catch(e){console.error(e);toast("Je n'ai pas pu garder la photo : la mémoire de l'appareil est pleine.");return false;}}
function vignette(url){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>{const m=1000;const k=Math.min(1,m/Math.max(im.width,im.height));const cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);ok(cv.toDataURL("image/jpeg",.7));};im.onerror=ko;im.src=url;});}
function photo(){cadre("Mes devoirs en photo",true);const g=photoLue();
  main.innerHTML=typo(`<div class="carte"><h2>📷 Mes devoirs en photo</h2><p>Prends en photo ton cahier de textes ou ta leçon. L'application lit le texte et te propose la bonne lettre et les bons exercices.</p>
<p class="petit">🔒 La photo reste sur cet appareil : elle n'est jamais envoyée.</p>
<label class="gros-btn photo" for="img" style="cursor:pointer">📸 ${g?"Prendre une nouvelle photo":"Prendre la photo"}</label><input id="img" type="file" accept="image/*" capture="environment" hidden>
<p style="text-align:center"><button class="lien-btn" id="galerie">ou choisir une image</button></p>
<div id="zone"></div></div>`);
  $("#galerie").onclick=()=>{const i=$("#img");i.removeAttribute("capture");i.click();i.setAttribute("capture","environment");};
  if(g){$("#zone").innerHTML=`<img class="apercu" src="${g.img}" alt="Ta photo">`;if(g.txt!=null)proposer(g.txt);else{$("#zone").innerHTML+=typo(`<p>Choisis la leçon toi-même :</p>`)+rechercheHTML("");brancherRecherche();}}
  $("#img").onchange=async e=>{const f=e.target.files[0];if(!f)return;const url=URL.createObjectURL(f);
    $("#zone").innerHTML=typo(`<img class="apercu" src="${url}" alt="Ta photo"><p id="etat">Je lis ta photo…</p><div class="barre-ocr"><span id="pb"></span></div>`);
    let p=null;try{p={img:await vignette(url),txt:null,d:Date.now()};photoGarde(p);}catch(err){console.error(err);}
    try{const img=await reduire(url);const txt=await ocr(img,v=>{const b=$("#pb");if(b)b.style.width=Math.round(v*100)+"%";});if(p){p.txt=txt;photoGarde(p);}if(location.hash==="#/photo")proposer(txt);}
    catch(err){console.error(err);if(location.hash==="#/photo"){$("#zone").innerHTML+=typo(`<p>Je n'ai pas réussi à lire la photo. Choisis la leçon toi-même :</p>`)+rechercheHTML("");brancherRecherche();}}
    finally{URL.revokeObjectURL(url);}};}
function retourDevoirs(id){const g=photoLue();if(!g||g.txt==null)return "";if(!correspondances(g.txt).slice(0,3).some(x=>x.c.id===id))return "";return `<p><button class="gros-btn secondaire" data-go="#/photo">↩︎ Retour à mes devoirs en photo</button></p>`;}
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
${blocEvalsBilan()}
<div class="carte"><h3>💾 Sauvegarde</h3><p class="petit">Les progrès sont gardés seulement sur cet appareil. Exporte-les pour les garder ou les passer sur un autre appareil.</p>
<p><button class="gros-btn primaire" data-go="#/sync">🔄 Synchroniser avec un autre appareil</button></p><div class="grille2"><button class="gros-btn secondaire" id="exp">⬇️ Exporter</button><label class="gros-btn secondaire" for="imp" style="cursor:pointer">⬆️ Importer</label></div><input type="file" id="imp" accept="application/json,.json" hidden>
<p style="margin-top:16px"><button class="lien-btn" id="raz" style="color:var(--ko)">Tout effacer sur cet appareil</button></p></div>
<p class="petit">${typo("Méthode : chaque compétence est enseignée une seule fois, en entier, en trois parties. Les révisions sont proposées à J+1, J+3, J+7, J+14 puis J+30 selon les réussites, sans jamais être imposées. Programmes : mathématiques de Première, BO n° 14 du 2 avril 2026 ; Terminale, BO spécial n° 8 du 25 juillet 2019 ; physique-chimie et SVT, BO spécial n° 1 du 22 janvier 2019 ; option Maths expertes, BO spécial n° 8 du 25 juillet 2019.")}</p>`);
  $("#partager").onclick=async()=>{const t=texteBilan()+texteEvalsBilan();if(navigator.share){try{await navigator.share({title:"Bilan Lettres",text:t});return;}catch(e){if(e.name==="AbortError")return;}}try{await navigator.clipboard.writeText(t);toast("Bilan copié : colle-le dans un message.");}catch(e){prompt("Copie ce bilan :",t);}};
  $("#exp").onclick=()=>{const b=new Blob([JSON.stringify(Object.assign({},S,{classe:lireClasse()}),null,1)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=`lettres-sauvegarde-${auj()}.json`;document.body.appendChild(a);a.click();a.remove();toast("Sauvegarde exportée.");};
  $("#imp").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const d=JSON.parse(t);if(!d||!d.comp)throw 0;if(d.cire&&d.data){decoder(d.data).then(B=>{fusionner(B);toast("Progrès fusionnés ✓");tableau();});return;}if(Array.isArray(d.classe)){const L=lireClasse();d.classe.forEach(e=>{if(e&&e.id&&!L.some(x=>x.id===e.id))L.push(e);});ecrireClasse(L);}delete d.classe;fusionner(Object.assign({sessions:[],jours:[],erreurs:{},missions:{},explications:[],xp:0,profil:{}},d));toast("Sauvegarde fusionnée avec cet appareil.");tableau();}).catch(()=>toast("Ce fichier n'est pas une sauvegarde l'application."));};
  $("#raz").onclick=()=>{if(confirm("Effacer tous les progrès sur cet appareil ? C'est définitif.")){localStorage.removeItem(CLE);localStorage.removeItem(CLE_CLASSE);S=defaut();C.profil=S.profil;appliquerReglages();aller("#/");}};}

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
  return {v:1,p:{prenom:S.profil.prenom,avatar:S.profil.avatar},x:S.xp,j:S.jours.slice(-120),c,s:S.sessions.slice(-80).map(s=>[Math.round(s.d/1e3),s.t,s.bons,s.nb,s.dur,s.g||0]),e:S.erreurs||{},m:S.missions||{},k:(S.explications||[]).slice(-40).map(x=>[Math.round(x.d/1e3),x.id,x.n,x.tot]),v2:Object.fromEntries(Object.entries(S.evals||{}).map(([id,L])=>[id,L.slice(-20).map(a=>[Math.round(a.d/1e3),a.dur,a.chrono?1:0,(a.q||[]).map(q=>[q.c,q.s,q.p,q.t,q.e])])]))};}
function decompacter(o){const comp={};for(const id in o.c){comp[id]={};for(const n in o.c[id]){const a=o.c[id][n];comp[id][n]={boite:a[0],essais:a[1],reussis:a[2],dernier:a[3]*1e3,prochain:a[4]*1e3,dernierRatio:a[5]/100};}}
  return {profil:o.p||{},xp:o.x||0,jours:o.j||[],comp,sessions:(o.s||[]).map(a=>({d:a[0]*1e3,t:a[1],bons:a[2],nb:a[3],dur:a[4],g:a[5]})),erreurs:o.e||{},missions:o.m||{},explications:(o.k||[]).map(a=>({d:a[0]*1e3,id:a[1],n:a[2],tot:a[3]})),evals:Object.fromEntries(Object.entries(o.v2||{}).map(([id,L])=>[id,L.map(a=>{const q=a[3].map(x=>({c:x[0],s:x[1],p:x[2],t:x[3],e:x[4]}));return {d:a[0]*1e3,dur:a[1],chrono:!!a[2],q,pts:q.reduce((t,x)=>t+x.p,0),sur:q.reduce((t,x)=>t+x.s,0)};})]))};}
/* fusion : pour chaque compétence × étage, on garde l'état le plus récent ; on réunit séances, jours, erreurs */
function fusionner(B){const A=S;const memeSeance=(x,y)=>Math.abs(x.d-y.d)<2000&&x.t===y.t;
  for(const id in B.comp){A.comp[id]=A.comp[id]||{};for(const n in B.comp[id]){const a=A.comp[id][n],b=B.comp[id][n];if(!a||(b.dernier||0)>(a.dernier||0))A.comp[id][n]=b;}}
  const nouvelles=B.sessions.filter(b=>!A.sessions.some(a=>memeSeance(a,b)));A.sessions=A.sessions.concat(nouvelles).sort((x,y)=>x.d-y.d).slice(-500);
  const gain=nouvelles.reduce((t,s)=>t+(s.g||0),0);A.xp=Math.max(A.xp,B.xp,A.xp+gain);
  A.jours=[...new Set(A.jours.concat(B.jours))].sort().slice(-400);
  A.erreurs=A.erreurs||{};for(const k in B.erreurs){const a=A.erreurs[k],b=B.erreurs[k];if(!a||b.n>a.n)A.erreurs[k]=b;}
  A.missions=A.missions||{};for(const k in B.missions){const a=A.missions[k],b=B.missions[k];if(!a)A.missions[k]=b;else{a.et=Math.max(a.et,b.et);a.n=Math.max(a.n,b.n);}}
  const ex=A.explications||[];(B.explications||[]).forEach(b=>{if(!ex.some(a=>Math.abs(a.d-b.d)<2000))ex.push(b);});A.explications=ex.sort((x,y)=>x.d-y.d).slice(-200);
  A.evals=A.evals||{};for(const id in (B.evals||{})){const L=A.evals[id]=A.evals[id]||[];B.evals[id].forEach(b=>{if(!L.some(x=>Math.abs(x.d-b.d)<2000))L.push(b);});L.sort((x,y)=>x.d-y.d);}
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
${blocPin()}
<p><button class="gros-btn primaire" id="ok">Enregistrer</button></p>
${blocMaj()}
<p class="petit" style="text-align:center">Lettres à une lycéenne — gratuit, sans compte, hors ligne. Aucune donnée ne quitte l'appareil.</p>`);
  let a=S.profil.avatar;$("#avs").onclick=e=>{const b=e.target.closest("[data-av]");if(!b)return;a=b.dataset.av;document.querySelectorAll("#avs button").forEach(x=>x.setAttribute("aria-pressed",x===b));};
  $("#test").onclick=()=>{S.reglages.voix=$("#rv").value;parler("Bonjour ! Je lis tes leçons à voix haute.");};
  brancherMaj();
  brancherPin();
  $("#ok").onclick=async()=>{if(!(await lirePin()))return;S.profil.prenom=$("#pn").value.trim().slice(0,20);S.profil.avatar=a;S.profil.cree=S.profil.cree||Date.now();S.reglages.grand=$("#rg").checked;S.reglages.contraste=$("#rc").checked;S.reglages.sons=$("#rs").checked;S.reglages.voix=$("#rv").value;if($("#rd"))S.reglages.dictee=$("#rd").checked;C.profil=S.profil;sauver();appliquerReglages();toast("C'est enregistré.");aller("#/");};}


/* ───────── fiches de révision ───────── */
const F=window.FICHES,FX=C.fiches||{};
const ficheDe=id=>FX[id]||null;
const ficheGrand=()=>S.reglages.ficheGrand===undefined?!!S.reglages.grand:!!S.reglages.ficheGrand;
function fichesTrio(c){return [c,ficheDe(c.id),matDe(c.m)];}
/* fabrique le fichier puis le remet : feuille de partage sur iPhone/iPad, téléchargement sur ordinateur */
async function produire(btn,liste,fmt,titre,carte){if(btn.disabled)return;const lib=btn.innerHTML;btn.disabled=true;btn.innerHTML=fmt==="pdf"?"⏳ Préparation du PDF…":"⏳ Préparation du fichier Word…";
  try{const o={grand:ficheGrand(),titre};if(carte||S.reglages.ficheCarte!==false)liste=await avecCartes(liste,btn);btn.innerHTML=fmt==="pdf"?"⏳ Préparation du PDF…":"⏳ Préparation du fichier Word…";const blob=fmt==="pdf"?await F.pdf(liste,o):F.docx(liste,o);const nom=F.nomFichier(liste.length>1?"Toutes les fiches - "+titre:liste[0][0].titre,fmt==="pdf"?"pdf":"docx");
    const r=await F.livrer(blob,nom);
    if(r==="geste"){btn.innerHTML="📤 Toucher pour enregistrer le fichier";btn.disabled=false;btn.onclick=()=>{F.partagerMaintenant(blob,nom);btn.innerHTML=lib;btn.onclick=null;};return;}
    if(r==="telecharge")toast("Fichier enregistré dans Téléchargements.");}
  catch(e){toast("Le fichier n'a pas pu être préparé. Réessaie.");}
  btn.disabled=false;btn.innerHTML=lib;}
function fiche(id){const c=parId(id),f=c&&ficheDe(id);if(!f)return aller(c?"#/c/"+id:"#/");cadre("Fiche · "+c.titre,true);const M=matDe(c.m);
  main.innerHTML=`<div class="fiche-zone${ficheGrand()?" fiche-grande":""}">${F.vue(c,f,M)}</div>
<div class="carte fiche-actions"><div class="interrupteur"><label for="fg" style="margin:0">Grands caractères</label><input type="checkbox" id="fg" ${ficheGrand()?"checked":""}></div>
<div class="interrupteur"><label for="fk" style="margin:0">Ajouter la carte mentale (page 2)</label><input type="checkbox" id="fk" ${S.reglages.ficheCarte!==false?"checked":""}></div>
<div class="grille2"><button class="gros-btn primaire" id="fpdf">📄 PDF</button><button class="gros-btn secondaire" id="fdoc">📝 Word</button></div>
<div class="grille2"><button class="gros-btn secondaire" id="flire">🔊 Écouter</button><button class="gros-btn secondaire" id="fimp">🖨️ Imprimer</button></div>
<p class="petit">${typo("La fiche tient sur une page. Le fichier est fabriqué sur l'appareil, même sans connexion.")}</p>
${carteDe(c.id)?`<p><button class="gros-btn secondaire" data-go="#/carte/${c.id}">🧠 Voir la carte mentale</button></p>`:""}
<p><button class="lien-btn" data-go="#/c/${c.id}">← Revoir la leçon</button> · <button class="lien-btn" data-go="#/fiches/${c.m}">Toutes les fiches ${typo(M.nom)}</button></p></div>`;
  $("#fk").onchange=e=>{S.reglages.ficheCarte=e.target.checked;sauver();};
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
<div class="interrupteur"><label for="fk" style="margin:0">Ajouter les cartes mentales</label><input type="checkbox" id="fk" ${S.reglages.ficheCarte!==false?"checked":""}></div>
<div class="grille2"><button class="gros-btn primaire" id="tpdf">📄 Tout en PDF</button><button class="gros-btn secondaire" id="tdoc">📝 Tout en Word</button></div>
<p><button class="gros-btn secondaire" data-go="#/cartes/${M.k}">🧠 Carte mentale de la matière</button></p></div>`+h;
  $("#fk").onchange=e=>{S.reglages.ficheCarte=e.target.checked;sauver();};
  $("#fg").onchange=e=>{S.reglages.ficheGrand=e.target.checked;sauver();};
  const liste=()=>L.map(fichesTrio);
  $("#tpdf").onclick=e=>produire(e.currentTarget,liste(),"pdf",M.nom);
  $("#tdoc").onclick=e=>produire(e.currentTarget,liste(),"docx",M.nom);
  F.preparerPDF().catch(()=>{});}

/* ───────── cartes mentales ───────── */
const K=window.CARTES,KX=C.cartes||{};
const carteDe=id=>KX[id]||null;
const titreDe=id=>{const c=parId(id);return c?c.titre:null;};
const colonne=()=>({dispo:"colonne",largeur:Math.round(Math.max(360,Math.min(720,innerWidth*1.1)))});
const dispoEcran=()=>innerWidth<1000?colonne():{};
async function cartePour(c){const k=carteDe(c.id);if(!k)return null;const svg=K.svgLecon(k,titreDe,{police:"Helvetica, Arial, sans-serif",dispo:"colonne",largeur:640});const p=await K.png(svg,1.7);
  let s="";for(let i=0;i<p.data.length;i+=0x8000)s+=String.fromCharCode.apply(null,p.data.subarray(i,i+0x8000));p.url="data:image/png;base64,"+btoa(s);return p;}
async function avecCartes(liste,btn){if(S.reglages.ficheCarte===false)return liste;const out=[];let n=0;for(const e of liste){if(btn&&liste.length>3)btn.innerHTML="⏳ Cartes mentales "+(++n)+" / "+liste.length;let p=null;try{p=await cartePour(e[0]);}catch(err){}out.push(p?e.concat([p]):e);}return out;}
function visionneuseHTML(svg,legende){return `<div class="carte-mentale" tabindex="0" aria-label="${legende}">${svg}</div>
<div class="carte-outils"><button class="icone-btn" data-z="moins" aria-label="Dézoomer">−</button><button class="icone-btn" data-z="ajuster" aria-label="Taille de lecture">◎</button><button class="icone-btn" data-z="tout" aria-label="Voir toute la carte">⤢</button><button class="icone-btn" data-z="plus" aria-label="Zoomer">+</button></div>
<p class="petit carte-aide">${typo("Glisse pour te déplacer, pince ou utilise + et − pour zoomer. Touche une notion reliée pour ouvrir sa carte.")}</p>`;}
function brancherVision(){const z=main.querySelector(".carte-mentale");if(z.querySelector("svg").getAttribute("viewBox").split(" ")[2]<=760){/* téléphone : carte en colonne, à la largeur de l'écran ; on fait défiler la page, le pincement natif zoome */z.classList.add("carte-colonne");main.querySelector(".carte-outils").hidden=true;main.querySelector(".carte-aide").textContent="Fais défiler la carte. Touche une notion reliée pour ouvrir sa carte.";const sv=z.querySelector("svg");sv.removeAttribute("width");sv.removeAttribute("height");}else{const v=K.visionneuse(z);main.querySelectorAll("[data-z]").forEach(b=>b.onclick=()=>v[b.dataset.z]());}
  z.querySelectorAll(".carte-lien").forEach(g=>{g.addEventListener("click",()=>aller(g.dataset.go));g.addEventListener("keydown",e=>{if(e.key==="Enter")aller(g.dataset.go);});});}
function carteLecon(id){const c=parId(id),k=carteDe(id);if(!k)return aller(c?"#/c/"+id:"#/");const M=matDe(c.m);cadre("Carte · "+c.titre,true);
  main.innerHTML=visionneuseHTML(K.svgLecon(k,titreDe,colonne()),"Carte mentale : "+c.titre)+`<div class="carte fiche-actions"><div class="grille2"><button class="gros-btn primaire" id="kpdf">📄 PDF</button><button class="gros-btn secondaire" id="kdoc">📝 Word</button></div>
<p class="petit">${typo("Le fichier contient la fiche puis la carte mentale.")}</p>
<p><button class="lien-btn" data-go="#/fiche/${c.id}">← Ma fiche</button> · <button class="lien-btn" data-go="#/c/${c.id}">La leçon</button> · <button class="lien-btn" data-go="#/cartes/${c.m}">Carte de toute la matière ${typo(M.nom)}</button></p></div>`;
  brancherVision();const f=ficheDe(id);
  $("#kpdf").onclick=e=>produire(e.currentTarget,[fichesTrio(c)],"pdf",null,true);$("#kdoc").onclick=e=>produire(e.currentTarget,[fichesTrio(c)],"docx",null,true);if(f)F.preparerPDF().catch(()=>{});}
function carteMatiere(m){const M=matDe(m);const doms=[...new Set(M.L().map(c=>c.dom))];const L=M.L().slice().sort((x,y)=>doms.indexOf(x.dom)-doms.indexOf(y.dom)).map(c=>Object.assign({m:M.k},c));cadre("Carte · "+M.nom,true);
  const svg=K.svgMatiere(M.nom,L,KX,dispoEcran());
  main.innerHTML=visionneuseHTML(svg,"Carte mentale de "+M.nom)+`<div class="carte"><p class="petit" style="margin:0">${typo("Chaque branche est un thème du programme. Les pointillés relient deux leçons qui s'appuient l'une sur l'autre. Touche une leçon pour ouvrir sa carte.")}</p>
<div class="grille2" style="margin-top:10px"><button class="gros-btn secondaire" id="kpng">🖼️ Enregistrer l'image</button><button class="gros-btn secondaire" data-go="#/fiches/${M.k}">📄 Les fiches</button></div></div>`;
  brancherVision();
  $("#kpng").onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{const p=await K.png(K.svgMatiere(M.nom,L,KX,{}),1.5);await F.livrer(new Blob([p.data],{type:"image/png"}),F.nomFichier("Carte mentale "+M.nom,"png").replace(/^Fiche - /,""));}catch(err){toast("L'image n'a pas pu être préparée.");}b.disabled=false;};}
/* ───────── évaluations ─────────
   📘 Évaluations de l'outil : un contrôle type par leçon (sujets A et B), tiré des exercices relus de la leçon ;
      publiques, identiques pour tous, exportables (sujet vierge et corrigé).
   📷 Mes évaluations de classe : contrôles photographiés, lus sur l'appareil (OCR), gardés SEULEMENT ici.
   Tout passage est chronométré (durée totale et par question) ; résultats dans le bilan et la synchronisation. */
const EV={
  outil:{emo:"📘",nom:"Évaluations de l'outil",court:"Évaluation de l'outil",badge:"Outil · pour tous",coul:"#2563EB",fond:"#E8F0FE"},
  classe:{emo:"📷",nom:"Mes évaluations de classe",court:"Évaluation de classe",badge:"Privée · sur cet appareil",coul:"#B45309",fond:"#FDF0E1"},
  enfant:CLE.startsWith("cire")};
const CLE_CLASSE=CLE+"-classe";
S.evals=S.evals||{};
const badgeEv=t=>`<span class="ev-badge ev-${t}">${EV[t].emo} ${EV[t].badge}</span>`;
/* hasard reproductible : un même sujet est toujours identique */
const graine=s=>{let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619);return ()=>{h+=0x6D2B79F5;let t=h;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;};};
const melG=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const PLAN=EV.enfant?{1:2,2:2,3:2}:{1:3,2:3,3:2};
const POIDS={1:2,2:2.5,3:3},MINUTES=EV.enfant?{1:2,2:3,3:4}:{1:1.5,2:2.5,3:4};
function bareme(qs){const tot=qs.reduce((t,q)=>t+POIDS[q.et],0);let reste=20;qs.forEach((q,i)=>{q.pts=i===qs.length-1?reste:Math.round(20*POIDS[q.et]/tot*2)/2;reste-=q.pts;});return qs;}
/* sujet A ou B d'une leçon ; null si la leçon n'a pas assez d'exercices pour un sujet B distinct */
function controle(c,suj){const r=graine(c.id+"|"+suj);let qs=[];
  if(c.ex&&c.ex.length){const parEt={1:[],2:[],3:[]};c.ex.forEach((e,k)=>parEt[e[0]].push(k));
    const pris=new Set();const tirer=(et,n,exclure)=>{let pool=melG(parEt[et],r).filter(k=>!exclure.has(k)&&!pris.has(k));if(pool.length<n){const v=melG(parEt[et===3?2:et+1].concat(parEt[et===1?2:et-1]),r).filter(k=>!exclure.has(k)&&!pris.has(k));pool=pool.concat(v);}return pool.slice(0,n);};
    let exA=new Set();if(suj==="B"){const A=controle(c,"A");exA=new Set(A.qs.map(q=>q.k));}
    for(const et of [1,2,3]){for(const k of tirer(et,PLAN[et],exA)){pris.add(k);const e=c.ex[k];qs.push({k,type:"choix",q:e[1],rep:e[2],choix:melG([e[2],...e[3]],r),expl:e[4],et:e[0],en:e[5]&&e[5].en});}}
    const voulu=PLAN[1]+PLAN[2]+PLAN[3];if(suj==="B"&&qs.length<voulu)return null;}
  else if(c.jeux&&C.jeuxMaths){const mr=Math.random;Math.random=r;try{const vus=new Set();if(suj==="B"){controle(c,"A").qs.forEach(q=>vus.add(q.q));}
      const dejaA=vus.size;let rep=0;for(const et of [1,2,3])for(let i=0;i<PLAN[et];i++){let q,n=0;do{q=C.jeuxMaths[c.jeux[Math.floor(r()*c.jeux.length)]](et);n++;}while(n<12&&vus.has(q.q));if(vus.has(q.q))rep++;vus.add(q.q);q.et=et;qs.push(q);}
      if(suj==="B"&&dejaA&&rep>1)return null;}finally{Math.random=mr;}}
  if(!qs.length)return null;qs.sort((a,b)=>a.et-b.et);qs.forEach(q=>q.comp=c.id);bareme(qs);
  const min=Math.ceil(qs.reduce((t,q)=>t+MINUTES[q.et],0)/5)*5;
  return {id:"o:"+c.id+":"+suj,type:"outil",titre:c.titre,sujet:suj,comp:[c.id],m:c.m,qs,min};}
const sujets=c=>["A","B"].map(s=>controle(c,s)).filter(Boolean);
/* évaluations de classe (photos) : stockées à part, jamais envoyées */
const lireClasse=()=>{try{return JSON.parse(localStorage.getItem(CLE_CLASSE)||"[]");}catch(e){return [];}};
const ecrireClasse=L=>{try{localStorage.setItem(CLE_CLASSE,JSON.stringify(L));return true;}catch(e){toast("Mémoire pleine : retire une figure ou une ancienne évaluation.");return false;}};
const evParId=id=>{if(id.startsWith("o:")){const [,cid,s]=id.split(":");const c=parId(cid);return c?controle(c,s):null;}const x=lireClasse().find(e=>e.id===id);return x?Object.assign({type:"classe"},x):null;};
const essais=id=>S.evals[id]||[];
const fmtDur=s=>s<60?s+" s":Math.floor(s/60)+" min"+(s%60?" "+String(s%60).padStart(2,"0"):"");
const note20=a=>Math.round(a.pts/a.sur*200)/10;

/* ── graphique : note sur 20 et durée, essai après essai ── */
function graphe(points,o){o=o||{};if(!points.length)return `<p class="vide-msg">${typo("Pas encore d'essai : le graphique apparaîtra après le premier passage.")}</p>`;
  const W=320,H=150,g=34,d=30,h=H-34,n=points.length,X=i=>g+(n===1?(W-g-d)/2:i*(W-g-d)/(n-1));
  const dMax=Math.max(60,...points.map(p=>p.dur));const Yn=v=>14+h*(1-v/20),Yd=v=>14+h*(1-v/dMax);
  let s=`<svg viewBox="0 0 ${W} ${H}" class="ev-graphe" role="img" aria-label="${esc(o.label||"Évolution de la note et de la durée")}">`;
  for(const v of [0,10,20])s+=`<line x1="${g}" x2="${W-d}" y1="${Yn(v)}" y2="${Yn(v)}" stroke="#E3E5EE"/><text x="${g-5}" y="${Yn(v)+4}" font-size="10" text-anchor="end" fill="#2563EB">${v}</text>`;
  s+=`<text x="${W-d+5}" y="${Yd(dMax)+4}" font-size="10" fill="#B45309">${Math.round(dMax/60)||"<1"} min</text><text x="${W-d+5}" y="${Yd(0)+4}" font-size="10" fill="#B45309">0</text>`;
  const bw=Math.min(16,(W-g-d)/n*.5);points.forEach((p,i)=>{s+=`<rect x="${X(i)-bw/2}" y="${Yd(p.dur)}" width="${bw}" height="${Yd(0)-Yd(p.dur)}" rx="3" fill="#F6D9B4"/>`;});
  s+=`<polyline points="${points.map((p,i)=>X(i)+","+Yn(p.note)).join(" ")}" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linejoin="round"/>`;
  points.forEach((p,i)=>{s+=`<circle cx="${X(i)}" cy="${Yn(p.note)}" r="4" fill="${p.type==="classe"?"#B45309":"#2563EB"}" stroke="#fff" stroke-width="1.5"/>`;if(n<=8||i===0||i===n-1)s+=`<text x="${X(i)}" y="${H-4}" font-size="9" text-anchor="middle" fill="#5B6272">${new Date(p.d).toLocaleDateString("fr-FR",{day:"numeric",month:"numeric"})}</text>`;});
  s+=`</svg><p class="ev-legende"><span style="color:#2563EB">● note sur 20</span> · <span style="color:#B45309">▮ durée</span>${o.mix?` · <span style="color:#B45309">●</span> point orange : évaluation de classe`:""}</p>`;return s;}
const pointsDe=(id,type)=>essais(id).map(a=>({d:a.d,note:note20(a),dur:a.dur,type}));
/* par compétence : chaque essai d'une évaluation qui touche la compétence (questions de cette compétence seulement) */
function pointsComp(cid){const out=[];for(const id in S.evals){const t=id.startsWith("o:")?"outil":"classe";for(const a of S.evals[id]){let pts=0,sur=0,dur=0;(a.q||[]).forEach(x=>{if(x.c===cid){pts+=x.p;sur+=x.s;dur+=x.t;}});if(sur)out.push({d:a.d,note:Math.round(pts/sur*200)/10,dur,type:t});}}return out.concat(pointsExamens(cid),pointsCopies(cid)).sort((a,b)=>a.d-b.d);}

/* ── listes ── */
function evals(onglet,filtre){onglet=onglet||"outil";cadre("Évaluations",true);const mats=MAT.filter(m=>m.L().length);
  const tabs=`<div class="ev-onglets" role="tablist">${["outil","classe"].map(t=>`<button role="tab" aria-selected="${t===onglet}" class="ev-onglet ev-${t}${t===onglet?" actif":""}" data-go="#/evals/${t}">${EV[t].emo} ${EV[t].nom}</button>`).join("")}</div>`;
  const filt=`<label class="petit" for="evf">Matière</label><select id="evf"><option value="">Toutes</option>${mats.map(m=>`<option value="${m.k}"${filtre===m.k?" selected":""}>${esc(m.nom)}</option>`).join("")}</select>`;
  let h="";
  if(onglet==="outil"){h+=`<div class="carte ev-intro ev-outil">${badgeEv("outil")}<p>${typo("Un contrôle type par leçon, comme en classe : questions de difficulté croissante, barème sur 20, durée conseillée, corrigé détaillé. Sujet vierge et corrigé en PDF ou Word.")}</p><p><button class="gros-btn ex-accueil" data-go="#/examens">🎓 ${typo("Examen blanc : plusieurs leçons, conditions du jour J")}</button></p>${filt}</div>`;
    for(const M of mats.filter(m=>!filtre||m.k===filtre)){const doms=[...new Set(M.L().map(c=>c.dom))];h+=`<h3 class="ev-mat">${M.emo} ${typo(M.nom)}</h3>`;let dom="";
      for(const c of M.L().slice().sort((x,y)=>doms.indexOf(x.dom)-doms.indexOf(y.dom))){if(c.dom!==dom&&c.dom){dom=c.dom;h+=`<div class="dom">${typo(dom)}</div>`;}const ss=["A","B"].filter(s=>s==="A"||controle(c,s));
        h+=`<div class="ev-ligne ev-outil"><span class="emo" aria-hidden="true">${c.icone||"📘"}</span><span class="txt"><b>${typo(c.titre)}</b><small>${ss.map(s=>{const a=essais("o:"+c.id+":"+s);return `Sujet ${s}${a.length?" · "+note20(a[a.length-1])+"/20":""}`;}).join(" · ")}</small></span><span class="ev-btns">${ss.map(s=>`<button class="ev-mini" data-go="#/eval/o:${c.id}:${s}" aria-label="Sujet ${s} : ${esc(c.titre)}">${s}</button>`).join("")}</span></div>`;}}}
  else{const L=lireClasse().filter(e=>!filtre||e.m===filtre).sort((a,b)=>b.cree-a.cree);
    h+=`<div class="carte ev-intro ev-classe">${badgeEv("classe")}<p>${typo("Photographie un contrôle de classe : l'application lit l'énoncé imprimé, écarte l'écriture à la main et les annotations, et en fait une évaluation vierge à refaire. 🔒 Elle reste uniquement sur cet appareil : jamais envoyée, jamais publiée.")}</p>
<p><button class="gros-btn photo" data-go="#/scan">📷 Scanner une évaluation</button></p>${filt}</div>`;
    h+=L.length?L.map(e=>{const a=essais(e.id);return `<button class="ev-ligne ev-classe" data-go="#/eval/${e.id}"><span class="emo" aria-hidden="true">📷</span><span class="txt"><b>${esc(e.titre)}</b><small>${esc(matDe(e.m).nom)} · ${e.qs.length} question${e.qs.length>1?"s":""}${a.length?" · dernier essai "+note20(a[a.length-1])+"/20":""}</small></span><span class="fl" aria-hidden="true">›</span></button>`;}).join(""):`<p class="vide-msg">${typo("Aucune évaluation de classe pour l'instant.")}</p>`;}
  main.innerHTML=tabs+h;const f=$("#evf");if(f)f.onchange=()=>aller("#/evals/"+onglet+(f.value?"/"+f.value:""));}

/* ── fiche d'une évaluation ── */
function evalAccueil(id){const E=evParId(id);if(!E)return aller("#/evals");const T=EV[E.type];cadre((E.type==="outil"?"Contrôle":"Évaluation")+" · "+E.titre,true);const a=essais(id);
  const sur=E.qs.reduce((t,q)=>t+q.pts,0);const mins=E.min||Math.max(5,Math.ceil(E.qs.length*2.5/5)*5);
  main.innerHTML=`<div class="carte ev-tete ev-${E.type}">${badgeEv(E.type)}<h2>${typo(E.titre)}${E.sujet?` <span class="petit">· sujet ${E.sujet}</span>`:""}</h2>
<p>${E.qs.length} questions · barème sur ${sur===20?"20":sur+" (ramené sur 20)"} · durée conseillée ${mins} min</p>
<div class="interrupteur"><label for="chr" style="margin:0">⏱️ Mode chronométré (${mins} min)</label><input type="checkbox" id="chr" ${S.reglages.evChrono!==false?"checked":""}></div>
<p class="petit">${typo(E.type==="outil"?"Pas de correction pendant l'épreuve : tu peux revenir sur une question. Le corrigé détaillé s'affiche quand tu rends ta copie. La durée de chaque question est notée.":"Réponds sur une feuille, comme en classe. Quand tu rends ta copie, tu compares avec la correction et tu notes chaque question : juste, partiel ou faux.")}</p>
<p><button class="gros-btn primaire" id="go">✍️ Commencer</button></p>
${E.type==="outil"?`<div class="grille2"><button class="gros-btn secondaire" id="spdf">📄 Sujet PDF</button><button class="gros-btn secondaire" id="sdoc">📝 Sujet Word</button></div><div class="grille2"><button class="gros-btn secondaire" id="cpdf">✅ Corrigé PDF</button><button class="gros-btn secondaire" id="cdoc">✅ Corrigé Word</button></div>`:
`<div class="grille2"><button class="gros-btn secondaire" data-go="#/scanedit/${E.id}">✏️ Modifier, correction</button><button class="gros-btn secondaire" id="spdf">📄 Sujet PDF</button></div>`}</div>
<div class="carte"><h3>📈 Mes essais</h3>${graphe(pointsDe(id,E.type))}${a.length?`<ul class="ev-essais">${a.slice().reverse().slice(0,8).map(x=>`<li><b>${note20(x)}/20</b> · ${fmtDur(x.dur)}${x.chrono?" ⏱️":""} · ${new Date(x.d).toLocaleDateString("fr-FR")}</li>`).join("")}</ul>`:""}</div>
${E.type==="outil"?`<p><button class="lien-btn" data-go="#/c/${E.comp[0]}">← La leçon</button> · <button class="lien-btn" data-go="#/evals/outil">Toutes les évaluations</button></p>`:`<p><button class="lien-btn" data-go="#/evals/classe">← Mes évaluations de classe</button> · <button class="lien-btn" id="suppr" style="color:var(--ko)">Supprimer</button></p>`}`;
  $("#chr").onchange=e=>{S.reglages.evChrono=e.target.checked;sauver();};
  $("#go").onclick=()=>passer(E,$("#chr").checked?mins:0);
  const ex=(b,f,c)=>{if(b)b.onclick=e=>exporterEval(e.currentTarget,E,f,c);};ex($("#spdf"),"pdf",false);ex($("#sdoc"),"docx",false);ex($("#cpdf"),"pdf",true);ex($("#cdoc"),"docx",true);
  if($("#suppr"))$("#suppr").onclick=()=>{if(confirm("Supprimer cette évaluation de classe de cet appareil ? Ses résultats restent dans l'historique.")){ecrireClasse(lireClasse().filter(x=>x.id!==id));aller("#/evals/classe");}};
  if(F.preparerPDF)F.preparerPDF().catch(()=>{});}

/* ── passer l'épreuve ── */
function passer(E,minutes){const n=E.qs.length,rep=new Array(n).fill(null),tps=new Array(n).fill(0);let i=0,tDeb=Date.now(),t0=Date.now(),fini=false;const fin=minutes?t0+minutes*60e3:0;
  const compter=()=>{tps[i]+=Date.now()-tDeb;tDeb=Date.now();};
  const tic=()=>{const el=$("#evchr");if(!el)return clearInterval(window._chr);const s=fin?Math.max(0,Math.round((fin-Date.now())/1000)):Math.round((Date.now()-t0)/1000);el.textContent=(fin?"⏱️ reste ":"⏱️ ")+Math.floor(s/60)+":"+String(s%60).padStart(2,"0");el.classList.toggle("urgent",!!fin&&s<=60);if(fin&&s<=0){clearInterval(window._chr);toast("Temps écoulé : la copie est rendue.");rendre1();}};
  const aff=()=>{const q=E.qs[i];cadre((E.type==="outil"?"Contrôle":"Évaluation")+" · "+E.titre,true);
    main.innerHTML=`<div class="ev-barre ev-${E.type}"><span>${EV[E.type].emo} ${i+1} / ${n}</span><span id="evchr" class="ev-chrono" aria-live="off"></span><span>${q.pts} pt${q.pts>=2?"s":""}</span></div>
<div class="ev-points">${E.qs.map((x,k)=>`<button class="ev-pt${k===i?" ici":""}${rep[k]!==null?" fait":""}" data-q="${k}" aria-label="Question ${k+1}${rep[k]!==null?", répondue":""}">${k+1}</button>`).join("")}</div>
<div class="carte"><div class="question">${E.type==="outil"?typo(q.q):esc(q.t).replace(/\n/g,"<br>")}</div>${q.fig?`<img class="ev-fig" src="${q.fig}" alt="Figure de la question ${i+1}">`:""}
${E.type==="classe"?`<p class="petit">${typo("Réponds sur ta feuille. Passe à la suite quand tu as fini.")}</p><textarea id="brouillon" rows="3" placeholder="Brouillon (facultatif, reste sur l'appareil)">${esc(rep[i]||"")}</textarea>`:
q.type==="choix"?`<div class="choix" id="ch">${q.choix.map(x=>`<button data-v="${esc(x)}" class="${rep[i]!==null&&norm(rep[i])===norm(x)?"choisi":""}" aria-pressed="${rep[i]!==null&&norm(rep[i])===norm(x)}">${typo(esc(x))}</button>`).join("")}</div>`:
`<div class="saisie"><input id="sx" class="ev-saisie" inputmode="decimal" autocomplete="off" value="${esc(rep[i]||"")}" aria-label="Ta réponse">${q.unite?`<span class="unite">${esc(q.unite)}</span>`:""}</div>`}</div>
<div class="grille2"><button class="gros-btn secondaire" id="prec" ${i?"":"disabled"}>← Précédente</button>${i<n-1?`<button class="gros-btn primaire" id="suiv">Suivante →</button>`:`<button class="gros-btn primaire" id="rendre">📥 Rendre ma copie</button>`}</div>
${i<n-1?`<p style="text-align:center"><button class="lien-btn" id="rendre">Rendre ma copie maintenant</button></p>`:""}`;
    tic();clearInterval(window._chr);window._chr=setInterval(tic,1000);
    const garder=()=>{if($("#sx"))rep[i]=$("#sx").value.trim()||null;if($("#brouillon"))rep[i]=$("#brouillon").value;};
    const aller2=k=>{garder();compter();i=k;aff();};
    if($("#ch"))$("#ch").onclick=e=>{const b=e.target.closest("button");if(!b)return;rep[i]=b.dataset.v;[...$("#ch").children].forEach(x=>{x.classList.toggle("choisi",x===b);x.setAttribute("aria-pressed",x===b);});};
    if($("#sx"))$("#sx").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();($("#suiv")||$("#rendre")).click();}};
    main.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>aller2(+b.dataset.q));
    $("#prec").onclick=()=>aller2(i-1);if($("#suiv"))$("#suiv").onclick=()=>aller2(i+1);
    main.querySelectorAll("#rendre").forEach(b=>b.onclick=()=>{garder();const vide=E.type==="outil"?rep.filter(x=>x===null).length:0;if(vide&&!confirm(`${vide} question${vide>1?"s":""} sans réponse. Rendre quand même ?`))return;rendre1();});};
  const rendre1=()=>{if(fini)return;fini=true;if($("#sx"))rep[i]=$("#sx").value.trim()||null;compter();clearInterval(window._chr);const dur=Math.round((Date.now()-t0)/1000);
    if(E.type==="outil")corriger(E,rep,tps,dur,!!minutes);else autoEval(E,rep,tps,dur,!!minutes);};
  window.addEventListener("hashchange",()=>{clearInterval(window._chr);fini=true;},{once:true});aff();}
function enregistrerEssai(E,etats,tps,dur,chrono){const q=E.qs.map((x,k)=>({c:x.comp||(E.comp||[])[0]||"",s:x.pts,p:etats[k]===2?x.pts:etats[k]===1?x.pts/2:0,t:Math.round(tps[k]/1000),e:etats[k]}));
  const a={d:Date.now(),dur,chrono,pts:q.reduce((t,x)=>t+x.p,0),sur:q.reduce((t,x)=>t+x.s,0),q};(S.evals[E.id]=S.evals[E.id]||[]).push(a);S.evals[E.id]=S.evals[E.id].slice(-50);
  const bons=etats.filter(x=>x===2).length;const gain=bons*10;S.xp+=gain;marquerJour();S.sessions.push({d:a.d,t:(E.type==="outil"?"📘 Contrôle · ":"📷 Évaluation · ")+E.titre,bons,nb:E.qs.length,dur,g:gain});S.sessions=S.sessions.slice(-500);
  if(E.type==="outil")enregistrer(E.qs.map((x,k)=>({comp:x.comp,et:x.et,ok:etats[k]===2})),null);sauver();majXP();return a;}
function corriger(E,rep,tps,dur,chrono){const et=E.qs.map((q,k)=>rep[k]!==null&&norm(rep[k])===norm(q.rep)?2:0);const a=enregistrerEssai(E,et,tps,dur,chrono);const n20=note20(a);son(n20>=10?"fin":"ko");if(n20>=16)confettis();
  main.innerHTML=`<div class="carte ev-tete ev-outil" style="text-align:center">${badgeEv("outil")}<p class="score">${n20} / 20</p><p class="petit">${fmtDur(dur)}${chrono?" · mode chronométré":""} · ${et.filter(x=>x===2).length} réponse${et.filter(x=>x===2).length>1?"s":""} juste${et.filter(x=>x===2).length>1?"s":""} sur ${E.qs.length}</p></div>
<h3>${typo("Corrigé détaillé")}</h3>${E.qs.map((q,k)=>`<div class="carte ev-corr ${et[k]?"bon":"faux"}"><p class="petit"><b>Question ${k+1}</b> · ${et[k]?q.pts:0} / ${q.pts} pt · ${fmtDur(Math.round(tps[k]/1000))}</p><div class="question">${typo(q.q)}</div>
<p>${et[k]?"✅":"❌"} Ta réponse : <b>${rep[k]===null?"aucune":typo(esc(rep[k]))}</b>${et[k]?"":`<br>Bonne réponse : <b>${typo(esc(affRep(q)))}${q.unite?"\u00A0"+esc(q.unite):""}</b>`}</p><p class="ev-expl">${typo(q.expl||"")}</p></div>`).join("")}
<div class="grille2"><button class="gros-btn primaire" data-go="#/eval/${E.id}">📈 Mes essais</button><button class="gros-btn secondaire" data-go="#/c/${E.comp[0]}">📖 La leçon</button></div>`;}
function autoEval(E,rep,tps,dur,chrono){const et=new Array(E.qs.length).fill(null);
  const aff=()=>{main.innerHTML=`<div class="carte ev-tete ev-classe">${badgeEv("classe")}<h2>${typo("Je corrige ma copie")}</h2><p class="petit">${fmtDur(dur)}${chrono?" · mode chronométré":""}. ${typo("Pour chaque question, compare avec la correction et choisis : juste, partiel (la moitié des points) ou faux.")}</p></div>
${E.qs.map((q,k)=>`<div class="carte ev-corr"><p class="petit"><b>Question ${k+1}</b> · ${q.pts} pt${q.pts>=2?"s":""} · ${fmtDur(Math.round(tps[k]/1000))}</p><div class="question">${esc(q.t).replace(/\n/g,"<br>")}</div>${q.fig?`<img class="ev-fig" src="${q.fig}" alt="">`:""}
${rep[k]?`<p class="petit">Ton brouillon : ${esc(rep[k])}</p>`:""}${q.corr?`<div class="ev-expl"><b>Correction :</b> ${esc(q.corr).replace(/\n/g,"<br>")}</div>`:`<p class="petit">${typo("Pas de correction enregistrée : tu peux l'ajouter avec « Modifier, correction ».")}</p>`}
<div class="ev-juge" role="group" aria-label="Question ${k+1}">${[[2,"✅ Juste"],[1,"◐ Partiel"],[0,"❌ Faux"]].map(([v,l])=>`<button data-k="${k}" data-v="${v}" class="${et[k]===v?"choisi":""}" aria-pressed="${et[k]===v}">${l}</button>`).join("")}</div></div>`).join("")}
<p><button class="gros-btn primaire" id="valider">Enregistrer ma note</button></p>`;
    main.querySelectorAll(".ev-juge button").forEach(b=>b.onclick=()=>{et[+b.dataset.k]=+b.dataset.v;const y=scrollY;aff();scrollTo(0,y);});
    $("#valider").onclick=()=>{const m=et.filter(x=>x===null).length;if(m)return toast(`Il reste ${m} question${m>1?"s":""} à noter.`);const a=enregistrerEssai(E,et,tps,dur,chrono);son("fin");toast(`Note enregistrée : ${note20(a)}/20`);aller("#/eval/"+E.id);};};aff();}

/* ── export : sujet vierge ou corrigé (PDF, Word) ── */
const htmlRuns=h=>{const out=[];const st={b:0,i:0,sup:0,sub:0};String(h).replace(/<span class="frac"><i>([\s\S]*?)<\/i><i>([\s\S]*?)<\/i><\/span>/g,"$1/$2").replace(/<br\s*\/?>/gi,"\n").split(/(<\/?(?:b|strong|i|em|sup|sub)\b[^>]*>)/i).forEach(p=>{const m=p.match(/^<(\/?)(b|strong|i|em|sup|sub)\b/i);if(m){const k={strong:"b",em:"i"}[m[2].toLowerCase()]||m[2].toLowerCase();st[k]+=m[1]?-1:1;return;}
  const t=p.replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&amp;/g,"&").replace(/&nbsp;/g,"\u00A0");if(t)out.push({t,b:st.b>0,i:st.i>0,sup:st.sup>0,sub:st.sub>0});});return out;};
const svgDe=h=>{const m=String(h).match(/<svg[\s\S]*?<\/svg>/i);return m?m[0]:null;};
const sansSvg=h=>String(h).replace(/<svg[\s\S]*?<\/svg>/gi,"");
async function imageSvg(svg){let s=svg;if(!/xmlns=/.test(s))s=s.replace("<svg",'<svg xmlns="http://www.w3.org/2000/svg"');const vb=(s.match(/viewBox="([^"]+)"/)||[])[1];const [,,w,h]=(vb||"0 0 200 120").split(/[\s,]+/).map(Number);const k=Math.max(1,320/w);
  s=s.replace(/<svg([^>]*)>/,(m,a)=>`<svg${a.replace(/\s(width|height|class)="[^"]*"/g,"")} width="${Math.round(w*k)}" height="${Math.round(h*k)}" font-family="Helvetica, Arial, sans-serif">`);const p=await K.png(s,2);p.w=Math.round(w*k);p.h=Math.round(h*k);return p;}
const enB64=u=>{let s="";for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s);};
const dataVersU8=d=>{const s=atob(d.split(",")[1]);const u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u;};
const tailleImg=d=>new Promise(ok=>{const im=new Image();im.onload=()=>ok({w:im.naturalWidth,h:im.naturalHeight});im.onerror=()=>ok({w:400,h:300});im.src=d;});
async function preparerExport(E){const L=[];for(const q of E.qs){const x={pts:q.pts,et:q.et,entete:q.entete||null,partie:q.partie||null};
  if(E.type==="outil"){x.runs=htmlRuns(sansSvg(q.q));x.choix=q.type==="choix"?q.choix.map(c=>htmlRuns(c)):null;x.unite=q.unite||"";x.rep=htmlRuns(affRep(q)+(q.unite?"\u00A0"+q.unite:""));x.expl=htmlRuns(q.expl||"");const sv=svgDe(q.q);if(sv){try{const p=await imageSvg(sv);x.img={url:"data:image/png;base64,"+enB64(p.data),data:p.data,w:p.w,h:p.h,jpeg:false};}catch(e){}}}
  else{x.runs=[{t:q.t}];x.choix=null;x.rep=null;x.expl=q.corr?[{t:q.corr}]:null;if(q.fig){const t=await tailleImg(q.fig);x.img={url:q.fig,data:dataVersU8(q.fig),w:t.w,h:t.h,jpeg:/^data:image\/jpe?g/.test(q.fig)};}}
  L.push(x);}return L;}
const LETTRES="abcdefgh";
async function exporterEval(btn,E,fmt,corrige){if(btn.disabled)return;const lib=btn.innerHTML;btn.disabled=true;btn.innerHTML="⏳ Préparation…";
  try{const L=await preparerExport(E);const sur=E.qs.reduce((t,q)=>t+q.pts,0);const titre=E.titreExport||(E.type==="outil"?"Contrôle":"Évaluation")+" · "+E.titre.replace(/<[^>]+>/g,"")+(E.sujet?" · sujet "+E.sujet:"")+(corrige?" · corrigé":"");
    const info=E.infoExport||`${E.qs.length} questions · barème sur ${sur} · durée conseillée ${E.min||Math.max(5,Math.ceil(E.qs.length*2.5/5)*5)} min`;
    const blob=fmt==="pdf"?await evalPDF(E,L,titre,info,corrige):evalDOCX(E,L,titre,info,corrige);
    const nom=F.nomFichier(titre,fmt==="pdf"?"pdf":"docx").replace(/^Fiche - /,"");const r=await F.livrer(blob,nom);
    if(r==="geste"){btn.innerHTML="📤 Toucher pour enregistrer le fichier";btn.disabled=false;btn.onclick=()=>{F.partagerMaintenant(blob,nom);btn.innerHTML=lib;btn.onclick=e=>exporterEval(e.currentTarget,E,fmt,corrige);};return;}
    if(r==="telecharge")toast("Fichier enregistré dans Téléchargements.");}
  catch(e){console.error(e);toast("Le fichier n'a pas pu être préparé. Réessaie.");}btn.disabled=false;btn.innerHTML=lib;}
const pdfR=rs=>rs.map(r=>{const o={text:r.t};if(r.b)o.bold=true;if(r.i)o.italics=true;if(r.sup)o.sup=true;if(r.sub)o.sub=true;return o;});
async function evalPDF(E,L,titre,info,corrige){const pm=await F.preparerPDF();const acc=EV[E.type].coul,c=[];
  c.push({text:(E.type==="outil"?"📘 ".slice(2)+F.config.nomApp+(E.bandeau||" · évaluation de l'outil"):"Évaluation de classe · document personnel").toUpperCase(),fontSize:8.5,color:acc,characterSpacing:.6});
  c.push({text:titre,fontSize:18,bold:true,margin:[0,2,0,2]},{text:info,fontSize:10,color:"#5B6272",margin:[0,0,0,6]});
  if(!corrige)c.push({columns:[{text:"Nom : ………………………………………",fontSize:10},{text:"Date : ……………………",fontSize:10},{text:"Note : ……… / 20",fontSize:10,alignment:"right"}],margin:[0,0,0,6]});
  c.push({canvas:[{type:"line",x1:0,y1:0,x2:515,y2:0,lineWidth:1.2,lineColor:acc}],margin:[0,0,0,10]});
  L.forEach((x,k)=>{if(x.partie)c.push({text:x.partie.toUpperCase(),fontSize:9.5,bold:true,color:"#5B6272",characterSpacing:.5,margin:[0,6,0,4]});if(x.entete)c.push({text:x.entete,fontSize:13.5,bold:true,color:acc,margin:[0,4,0,8],headlineLevel:1});
    const bloc=[{text:[{text:`Question ${k+1}`,bold:true,color:acc}].concat(x.pts==null?[]:[{text:`   (${String(x.pts).replace(".",",")} pt${x.pts>1?"s":""})`,color:"#5B6272",fontSize:9.5}]),margin:[0,0,0,3]},{text:pdfR(x.runs),margin:[0,0,0,4]}];
    if(x.img)bloc.push({image:x.img.url,fit:[Math.min(300,x.img.w),Math.min(220,x.img.h)],margin:[0,2,0,6]});
    if(x.choix)bloc.push({ul:x.choix.map((ch,j)=>({text:[{text:LETTRES[j]+") ",bold:true}].concat(pdfR(ch)),margin:[0,1,0,1]})),type:"none",margin:[6,0,0,4]});
    if(corrige){if(x.rep)bloc.push({text:[{text:"Réponse : ",bold:true,color:"#15803D"}].concat(pdfR(x.rep)),margin:[0,2,0,2]});if(x.expl)bloc.push({text:[{text:"Explication : ",bold:true}].concat(pdfR(x.expl)),margin:[0,0,0,2],color:"#33384A"});}
    else if(!x.choix)bloc.push({canvas:[0,1,2].map(j=>({type:"line",x1:0,y1:18+j*20,x2:515,y2:18+j*20,lineWidth:.5,lineColor:"#C9CCD6",dash:{length:2}})),margin:[0,0,0,4]});
    else bloc.push({text:"Ma réponse : ……",fontSize:10,color:"#5B6272",margin:[0,0,0,2]});
    c.push({stack:bloc,unbreakable:true,margin:[0,0,0,12]});});
  const d={pageSize:"A4",pageMargins:[40,36,40,42],info:{title:titre,author:F.config.nomApp},defaultStyle:{font:"Fiche",fontSize:11,lineHeight:1.2,color:"#1B2333"},content:c,
    footer:(p,n)=>({columns:[{text:E.type==="outil"?F.config.nomApp+(E.bandeau||" · évaluation de l'outil"):"Document personnel · ne pas diffuser",color:"#8A8FA0"},{text:p+" / "+n,alignment:"right",color:"#8A8FA0"}],fontSize:8,margin:[40,14,40,0]})};
  return new Promise((ok,ko)=>{try{pm.createPdf(d).getBlob(ok);}catch(e){ko(e);}});}
function evalDOCX(E,L,titre,info,corrige){const X=s=>String(s).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));const hx=E.type==="outil"?"2563EB":"B45309";
  const R=(rs,o)=>rs.map(r=>`<w:r><w:rPr>${r.b||(o&&o.b)?"<w:b/>":""}${r.i?"<w:i/>":""}${o&&o.c?`<w:color w:val="${o.c}"/>`:""}${o&&o.sz?`<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>`:""}${r.sup?'<w:vertAlign w:val="superscript"/>':r.sub?'<w:vertAlign w:val="subscript"/>':""}</w:rPr><w:t xml:space="preserve">${X(r.t)}</w:t></w:r>`).join("");
  const P=(inner,pp)=>`<w:p><w:pPr>${pp||""}<w:spacing w:before="0" w:after="80"/></w:pPr>${inner}</w:p>`;const T=t=>[{t}];
  let b=P(R(T((E.type==="outil"?F.config.nomApp+(E.bandeau||" · évaluation de l'outil"):"Évaluation de classe · document personnel").toUpperCase()),{c:hx,sz:17}))+P(R(T(titre),{b:true,sz:36}))+P(R(T(info),{c:"5B6272",sz:20}));
  if(!corrige)b+=P(R(T("Nom : ………………………………    Date : ……………    Note : ……… / 20"),{sz:21}));
  const imgs=[];L.forEach((x,k)=>{if(x.partie)b+=P(R(T(x.partie.toUpperCase()),{b:true,c:"5B6272",sz:19}),"<w:keepNext/>");if(x.entete)b+=P(R(T(x.entete),{b:true,c:hx,sz:27}),"<w:keepNext/>");b+=P(R(T(`Question ${k+1}`),{b:true,c:hx})+(x.pts==null?"":R(T(`   (${String(x.pts).replace(".",",")} pt${x.pts>1?"s":""})`),{c:"5B6272",sz:19})),"<w:keepNext/>")+P(R(x.runs),"<w:keepNext/>");
    if(x.img){const n=imgs.length;imgs.push(x.img);const w=Math.min(300,x.img.w),h=w*x.img.h/x.img.w;b+=P(F.wImage("rIdI"+n,200+n,w,h,"Figure "+(k+1)));}
    if(x.choix)x.choix.forEach((ch,j)=>{b+=P(R([{t:LETTRES[j]+") ",b:true}])+R(ch),'<w:ind w:left="360"/>');});
    if(corrige){if(x.rep)b+=P(R(T("Réponse : "),{b:true,c:"15803D"})+R(x.rep));if(x.expl)b+=P(R(T("Explication : "),{b:true})+R(x.expl));}
    else if(!x.choix)b+=[0,1,2].map(()=>P(R(T(" ")),'<w:pBdr><w:bottom w:val="dotted" w:sz="4" w:space="1" w:color="C9CCD6"/></w:pBdr>')).join("");
    else b+=P(R(T("Ma réponse : ……"),{c:"5B6272"}));b+=P("");});
  return docxDe(b,imgs);}
function docxDe(b,imgs){const X=s=>String(s).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
  const doc=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${b}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>`;
  const p=X(F.config.policeWord||"Arial");
  return new Blob(F.zip([["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`],
    ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`],
    ["word/_rels/document.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${imgs.map((m,n)=>`<Relationship Id="rIdI${n}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/fig${n}.${m.jpeg?"jpeg":"png"}"/>`).join("")}</Relationships>`],
    ["word/styles.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${p}" w:hAnsi="${p}" w:cs="${p}"/><w:color w:val="1B2333"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="fr-FR"/></w:rPr></w:rPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>`],
    ...imgs.map((m,n)=>["word/media/fig"+n+"."+(m.jpeg?"jpeg":"png"),m.data]),["word/document.xml",doc]]),{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});}

/* ── scanner une évaluation de classe ── */
let SCAN=null;
function scan(){cadre("Scanner une évaluation",true);SCAN={photos:[],lignes:[]};
  main.innerHTML=`<div class="carte ev-tete ev-classe">${badgeEv("classe")}<h2>${typo("📷 Scanner une évaluation")}</h2>
<p>${typo("Photographie le contrôle à plat, bien éclairé, page par page. L'application lit le texte imprimé de l'énoncé et écarte ce qui ressemble à de l'écriture à la main ou à des annotations en couleur.")}</p>
<p class="petit">${typo("🔒 Les photos et le texte restent sur cet appareil : rien n'est envoyé, rien n'est publié. C'est le document de ton professeur : garde-le pour toi.")}</p>
<label class="gros-btn photo" for="simg" style="cursor:pointer">📸 Photographier une page</label><input id="simg" type="file" accept="image/*" capture="environment" hidden>
<p style="text-align:center"><button class="lien-btn" id="sgal">ou choisir des images</button></p><div id="spages"></div></div>`;
  const inp=$("#simg");$("#sgal").onclick=()=>{inp.removeAttribute("capture");inp.multiple=true;inp.click();inp.setAttribute("capture","environment");inp.multiple=false;};
  inp.onchange=async e=>{for(const f of [...e.target.files])await lirePage(f);inp.value="";};}
function chargerImg(url){return new Promise((ok,ko)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=ko;im.src=url;});}
async function lirePage(f){const z=$("#spages");const d=document.createElement("div");d.className="ev-page";z.appendChild(d);d.innerHTML=`<p>${typo("Lecture de la page "+(SCAN.photos.length+1)+"…")}</p><div class="barre-ocr"><span></span></div>`;
  try{const im=await chargerImg(URL.createObjectURL(f));const m=2000,k=Math.min(1,m/Math.max(im.width,im.height));const cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);
    const gr=document.createElement("canvas");gr.width=cv.width;gr.height=cv.height;const g=gr.getContext("2d");g.filter="grayscale(1) contrast(1.35)";g.drawImage(cv,0,0);
    const r=await ocrDetail(gr,p=>{d.querySelector(".barre-ocr span").style.width=Math.round(p*100)+"%";});
    const L=filtrerLignes(r,cv);const n=SCAN.photos.length;SCAN.photos.push(cv);L.forEach(l=>l.page=n);SCAN.lignes.push(...L);
    const g2=L.filter(l=>l.garde).length;d.innerHTML=`<p>✅ ${typo(`Page ${n+1} : ${g2} ligne${g2>1?"s":""} d'énoncé gardée${g2>1?"s":""}, ${L.length-g2} écartée${L.length-g2>1?"s":""} (écriture à la main, annotations, taches).`)}</p>`;
    if(!$("#scontinuer")){const b=document.createElement("p");b.innerHTML=`<button class="gros-btn primaire" id="scontinuer">Vérifier le texte →</button>`;$("#spages").after(b);$("#scontinuer").onclick=()=>scanLignes();}}
  catch(err){console.error(err);d.innerHTML=`<p>${typo("Je n'ai pas réussi à lire cette photo. Réessaie avec plus de lumière, la feuille bien à plat.")}</p>`;}}
async function ocrDetail(canvas,prog){await chargerScript("ocr/tesseract.min.js");const base=new URL("ocr/",location.href).href;
  if(!worker){worker=await Tesseract.createWorker("fra",1,{workerPath:base+"worker.min.js",corePath:base,langPath:base,gzip:false,workerBlobURL:false,logger:m=>{if(m.status==="recognizing text"&&window._ocrProg)window._ocrProg(m.progress);}});}
  window._ocrProg=prog;const r=await worker.recognize(canvas,{},{text:true,blocks:true});window._ocrProg=null;return r.data;}
/* tri des lignes : imprimé net = gardé ; manuscrit (confiance faible, hauteur irrégulière) ou encre de couleur = écarté */
function lignesDe(data){const out=[];if(data.lines&&data.lines.length)return data.lines;(data.blocks||[]).forEach(b=>(b.paragraphs||[]).forEach(p=>(p.lines||[]).forEach(l=>out.push(l))));return out;}
function couleurEncre(ctx,bb){try{const w=Math.max(1,bb.x1-bb.x0),h=Math.max(1,bb.y1-bb.y0);const px=ctx.getImageData(bb.x0,bb.y0,w,h).data;let n=0,rouge=0,bleu=0,vert=0;
  for(let i=0;i<px.length;i+=16){const r=px[i],g=px[i+1],b=px[i+2];const lum=(r+g+b)/3;if(lum>170)continue;n++;if(r>g+45&&r>b+35)rouge++;else if(b>r+35&&b>g+10)bleu++;else if(g>r+30&&g>b+20)vert++;}
  if(n<8)return "noir";const m=Math.max(rouge,bleu,vert);return m/n>.45?(m===rouge?"rouge":m===bleu?"bleu":"vert"):"noir";}catch(e){return "noir";}}
function filtrerLignes(data,cv){const ctx=cv.getContext("2d",{willReadFrequently:true});const L=lignesDe(data).map(l=>{const ws=(l.words||[]).filter(w=>w.text.trim());const conf=ws.length?ws.reduce((t,w)=>t+w.confidence,0)/ws.length:l.confidence||0;
    const hs=ws.map(w=>w.bbox.y1-w.bbox.y0);const hm=hs.length?hs.reduce((a,b)=>a+b,0)/hs.length:0;const irr=hs.length>1?Math.sqrt(hs.reduce((t,h)=>t+(h-hm)**2,0)/hs.length)/(hm||1):0;
    const coul=ws.map(w=>couleurEncre(ctx,w.bbox));const noirs=ws.filter((w,k)=>coul[k]==="noir");const nbCoul=ws.length-noirs.length;
    const garder=noirs.filter(w=>conf>=70||w.confidence>=55);const texte=garder.map(w=>w.text).join(" ").replace(/\s+([,.;:!?])/g,"$1").trim();
    const enc=noirs.length?"noir":(coul.find(x=>x!=="noir")||couleurEncre(ctx,l.bbox));const c2=noirs.length?noirs.reduce((t,w)=>t+w.confidence,0)/noirs.length:conf;
    return {texte,brut:(l.text||"").trim(),conf:Math.round(c2),h:hm,irr,encre:enc,nbCoul,bbox:l.bbox};}).filter(l=>l.brut.length>1);
  const hMed=L.map(l=>l.h).sort((a,b)=>a-b)[Math.floor(L.length/2)]||20;
  L.forEach(l=>{let raison="";if(l.encre==="rouge"||l.encre==="vert")raison="annotation en "+l.encre;else if(l.encre==="bleu")raison="encre bleue (sans doute une réponse)";else if(l.conf<58)raison="écriture peu lisible (sans doute à la main)";else if(l.irr>.45&&l.conf<75)raison="lettres irrégulières (écriture à la main)";else if(l.h>hMed*2.2&&l.conf<80)raison="trop grand pour l'énoncé";else if(!/[A-Za-zÀ-ÿ0-9]{2}/.test(l.texte))raison="sans texte lisible";
    l.garde=!raison;l.raison=raison;if(!raison&&l.nbCoul)l.note=l.nbCoul+" mot"+(l.nbCoul>1?"s":"")+" en couleur retiré"+(l.nbCoul>1?"s":"");if(!l.texte)l.texte=l.brut;});return L;}
function scanLignes(){cadre("Vérifier le texte",true);const L=SCAN.lignes;
  main.innerHTML=`<div class="carte ev-tete ev-classe">${badgeEv("classe")}<h2>${typo("Le texte lu")}</h2><p class="petit">${typo("Corrige les erreurs de lecture, retire ce qui reste de l'écriture à la main (✕), remets une ligne écartée par erreur (↺). Les formules de maths sont souvent mal lues : vérifie-les.")}</p></div>
<div id="slig">${L.map((l,k)=>`<div class="ev-lig${l.garde?"":" ecartee"}" data-k="${k}">${l.garde?`<input value="${esc(l.texte)}" aria-label="Ligne ${k+1}" class="${l.conf<75?"douteux":""}"><button class="ev-x" data-a="x" aria-label="Retirer la ligne">✕</button>${l.note?`<button class="ev-x" data-a="b" title="Remettre la ligne complète" aria-label="Remettre la ligne complète (${esc(l.note)})">↺</button>`:""}`:`<span class="petit"><s>${esc(l.brut)}</s> · ${esc(l.raison)}</span><button class="ev-x" data-a="r" aria-label="Remettre la ligne">↺</button>`}</div>`).join("")}</div>
<p><button class="lien-btn" id="sajl">＋ Ajouter une ligne</button></p><p><button class="gros-btn primaire" id="sdec">Découper en questions →</button></p>`;
  const lire=()=>main.querySelectorAll(".ev-lig").forEach(d=>{const i=d.querySelector("input");if(i)L[+d.dataset.k].texte=i.value;});
  $("#slig").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;lire();const l=L[+b.closest(".ev-lig").dataset.k];if(b.dataset.a==="b"){l.texte=l.brut;delete l.note;}else{l.garde=b.dataset.a==="r";if(l.garde&&!l.texte)l.texte=l.brut;}scanLignes();};
  $("#sajl").onclick=()=>{lire();L.push({texte:"",brut:"",garde:true,conf:100,page:0});scanLignes();const ins=main.querySelectorAll(".ev-lig input");ins[ins.length-1].focus();};
  $("#sdec").onclick=()=>{lire();const txt=L.filter(l=>l.garde&&l.texte.trim()).map(l=>l.texte.trim());if(!txt.length)return toast("Aucune ligne gardée.");
    const ev={id:"c:"+Date.now().toString(36),titre:"",m:MAT[0].k,comp:[],cree:Date.now(),qs:decouper(txt),photos:SCAN.photos.length};
    ev.titre=((ev.qs.entete||[])[0]||txt.find(t=>!/^(\d+|[a-h])\s*[\.\)\-]|^(exercice|question)\b/i.test(t))||"Évaluation").replace(/\s*\d+([,.]5)?\s*\/\s*20\s*$/,"").slice(0,60);delete ev.qs.entete;
    const sug=correspondances(txt.join(" ")).slice(0,3);ev.comp=sug.slice(0,1).map(x=>x.c.id);if(sug[0])ev.m=sug[0].c.m;ev.sugg=sug.map(x=>x.c.id);SCAN.ev=ev;scanEdit(null);};}
/* découpe : « 1. », « 2) », « a) », « Exercice 3 », « Question 4 » ouvrent une nouvelle question ; « (2 pts) » ou « /2 » donne le barème */
function decouper(lignes){const qs=[];const deb=/^\s*(?:(?:exercice|question|ex\.?)\s*\d+|\d{1,2}\s*[\.\)°/-]|[a-h]\s*\)|[IVX]{1,4}\s*[\.\)-])\s*/i;
  const i0=lignes.findIndex(t=>deb.test(t));const corps=i0>0?lignes.slice(i0):lignes;if(i0>0)qs.entete=lignes.slice(0,i0);
  for(const t of corps){if(deb.test(t)||!qs.length)qs.push({t});else qs[qs.length-1].t+="\n"+t;}
  qs.forEach(q=>{const m=q.t.match(/\(?\s*(\d+(?:[,.]5)?)\s*(?:pts?|points?)\s*\)?/i)||q.t.match(/\/\s*(\d+(?:[,.]5)?)\s*$/m);q.pts=m?+m[1].replace(",","."):1;if(m&&+m[1].replace(",",".")>10)q.pts=1;});return qs;}
function scanEdit(id){let ev=id?lireClasse().find(e=>e.id===id):SCAN&&SCAN.ev;if(!ev)return aller("#/evals/classe");ev=JSON.parse(JSON.stringify(ev));const photos=id?null:SCAN.photos;cadre(id?"Modifier l'évaluation":"Les questions",true);
  const aff=()=>{const tous=tout();const sug=(ev.sugg||[]).filter(x=>!ev.comp.includes(x));
    main.innerHTML=`<div class="carte ev-tete ev-classe">${badgeEv("classe")}<label for="stit">Titre</label><input id="stit" value="${esc(ev.titre)}">
<label for="smat">Matière</label><select id="smat">${MAT.filter(m=>m.L().length).map(m=>`<option value="${m.k}"${m.k===ev.m?" selected":""}>${esc(m.nom)}</option>`).join("")}</select>
<p style="margin-bottom:4px"><b>Compétences travaillées</b></p><div class="ev-tags">${ev.comp.map(c=>`<button class="ev-tag on" data-c="${c}" aria-label="Retirer ${esc((parId(c)||{}).titre||c)}">${typo((parId(c)||{}).titre||c)} ✕</button>`).join("")}${sug.map(c=>`<button class="ev-tag" data-c="${c}">＋ ${typo((parId(c)||{}).titre||c)} <small>(suggérée)</small></button>`).join("")}</div>
<select id="sajc" aria-label="Ajouter une compétence"><option value="">＋ Ajouter une compétence…</option>${tous.filter(c=>c.m===ev.m&&!ev.comp.includes(c.id)).map(c=>`<option value="${c.id}">${esc(c.titre)}</option>`).join("")}</select></div>
${ev.qs.map((q,k)=>`<div class="carte ev-qed" data-k="${k}"><div class="ev-qh"><b>Question ${k+1}</b><label class="petit">Points <input type="number" min="0.5" step="0.5" value="${q.pts}" class="ev-pts" aria-label="Points de la question ${k+1}"></label></div>
<textarea rows="${Math.min(8,2+q.t.split("\n").length)}" class="ev-qt" aria-label="Énoncé de la question ${k+1}">${esc(q.t)}</textarea>
${q.fig?`<div class="ev-figbox"><img class="ev-fig" src="${q.fig}" alt="Figure"><button class="lien-btn" data-a="nofig">Retirer la figure</button></div>`:""}
<details${q.corr?" open":""}><summary class="petit">✅ Correction officielle (facultatif)</summary><textarea rows="2" class="ev-qc" placeholder="Recopie ici la correction donnée en classe">${esc(q.corr||"")}</textarea></details>
<div class="ev-qa">${k?`<button class="lien-btn" data-a="fus">↑ Fusionner avec la précédente</button>`:""}${photos&&photos.length?`<button class="lien-btn" data-a="fig">🖼️ ${q.fig?"Changer la":"Ajouter une"} figure</button>`:""}<button class="lien-btn" data-a="sup" style="color:var(--ko)">Supprimer</button></div></div>`).join("")}
<p><button class="lien-btn" id="sajq">＋ Ajouter une question</button></p>
<p class="petit">${typo("Total : "+ev.qs.reduce((t,q)=>t+(+q.pts||0),0)+" points (la note est ramenée sur 20).")}</p>
<p><button class="gros-btn primaire" id="ssave">💾 Enregistrer l'évaluation</button></p><p class="petit" style="text-align:center">${typo("🔒 Enregistrée seulement sur cet appareil.")}</p>`;
    const lire=()=>{ev.titre=$("#stit").value.trim()||"Évaluation";ev.m=$("#smat").value;main.querySelectorAll(".ev-qed").forEach(d=>{const q=ev.qs[+d.dataset.k];q.t=d.querySelector(".ev-qt").value;q.pts=Math.max(.5,+d.querySelector(".ev-pts").value||1);q.corr=d.querySelector(".ev-qc").value.trim();});};
    $("#smat").onchange=()=>{lire();aff();};
    main.querySelectorAll(".ev-tag").forEach(b=>b.onclick=()=>{lire();const c=b.dataset.c;ev.comp=ev.comp.includes(c)?ev.comp.filter(x=>x!==c):ev.comp.concat(c);aff();});
    $("#sajc").onchange=e=>{if(!e.target.value)return;lire();ev.comp.push(e.target.value);aff();};
    main.querySelectorAll(".ev-qed [data-a]").forEach(b=>b.onclick=async()=>{lire();const k=+b.closest(".ev-qed").dataset.k,a=b.dataset.a;
      if(a==="sup"){ev.qs.splice(k,1);}else if(a==="fus"){ev.qs[k-1].t+="\n"+ev.qs[k].t;ev.qs[k-1].pts+=ev.qs[k].pts;ev.qs[k-1].fig=ev.qs[k-1].fig||ev.qs[k].fig;ev.qs.splice(k,1);}else if(a==="nofig"){delete ev.qs[k].fig;}
      else if(a==="fig"){const fig=await recadrer(photos);if(fig)ev.qs[k].fig=fig;}aff();});
    $("#sajq").onclick=()=>{lire();ev.qs.push({t:"",pts:1});aff();};
    $("#ssave").onclick=()=>{lire();ev.qs=ev.qs.filter(q=>q.t.trim()||q.fig);if(!ev.qs.length)return toast("Il faut au moins une question.");if(!ev.comp.length&&!confirm("Aucune compétence choisie : l'évaluation n'apparaîtra pas dans le suivi par compétence. Enregistrer quand même ?"))return;
      delete ev.sugg;const L=lireClasse().filter(x=>x.id!==ev.id);L.push(ev);if(ecrireClasse(L)){SCAN=null;toast("Évaluation enregistrée sur cet appareil ✓");aller("#/eval/"+ev.id);}};};aff();}
/* recadrer une figure dans la photo : on trace un rectangle au doigt */
function recadrer(photos){return new Promise(ok=>{let p=0;const ov=document.createElement("div");ov.className="ev-crop";document.body.appendChild(ov);
  const fin=v=>{ov.remove();ok(v);};
  const aff=()=>{const src=photos[p];ov.innerHTML=`<div class="ev-crop-in"><p><b>${typo("Trace un cadre autour de la figure")}</b>${photos.length>1?` · page <select id="cpg">${photos.map((_,k)=>`<option${k===p?" selected":""}>${k+1}</option>`).join("")}</select>`:""}</p><div class="ev-crop-zone"><canvas id="ccv"></canvas></div><div class="grille2"><button class="gros-btn secondaire" id="cno">Annuler</button><button class="gros-btn primaire" id="cok" disabled>Garder la figure</button></div></div>`;
    const cv=$("#ccv"),x=cv.getContext("2d");cv.width=src.width;cv.height=src.height;x.drawImage(src,0,0);let r=null,d0=null;
    const pt=e=>{const b=cv.getBoundingClientRect();return {x:(e.clientX-b.left)*cv.width/b.width,y:(e.clientY-b.top)*cv.height/b.height};};
    const dessin=()=>{x.drawImage(src,0,0);if(!r)return;x.fillStyle="rgba(0,0,0,.45)";x.fillRect(0,0,cv.width,cv.height);x.drawImage(src,r.x,r.y,r.w,r.h,r.x,r.y,r.w,r.h);x.strokeStyle="#B45309";x.lineWidth=Math.max(3,cv.width/250);x.strokeRect(r.x,r.y,r.w,r.h);};
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);d0=pt(e);r=null;};cv.onpointermove=e=>{if(!d0)return;const q=pt(e);r={x:Math.min(d0.x,q.x),y:Math.min(d0.y,q.y),w:Math.abs(q.x-d0.x),h:Math.abs(q.y-d0.y)};dessin();};
    cv.onpointerup=()=>{d0=null;$("#cok").disabled=!(r&&r.w>20&&r.h>20);};
    if($("#cpg"))$("#cpg").onchange=e=>{p=e.target.selectedIndex;aff();};$("#cno").onclick=()=>fin(null);
    $("#cok").onclick=()=>{const k=Math.min(1,900/Math.max(r.w,r.h));const o=document.createElement("canvas");o.width=Math.round(r.w*k);o.height=Math.round(r.h*k);o.getContext("2d").drawImage(src,r.x,r.y,r.w,r.h,0,0,o.width,o.height);fin(o.toDataURL("image/jpeg",.72));};};aff();});}

/* ── bloc « évaluations » de la page d'une leçon, et du bilan ── */
function blocEvalsLecon(c){const ss=sujets(c);const cl=lireClasse().filter(e=>e.comp.includes(c.id));const pc=pointsComp(c.id);
  return `<div class="carte"><h3>📝 Évaluations</h3><div class="ev-ligne-wrap">${ss.map(E=>`<button class="ev-ligne ev-outil" data-go="#/eval/${E.id}"><span class="emo" aria-hidden="true">📘</span><span class="txt"><b>Contrôle type · sujet ${E.sujet}</b><small>${E.qs.length} questions · ${E.min} min${essais(E.id).length?" · "+note20(essais(E.id).slice(-1)[0])+"/20":""}</small></span><span class="fl" aria-hidden="true">›</span></button>`).join("")}
${cl.map(e=>`<button class="ev-ligne ev-classe" data-go="#/eval/${e.id}"><span class="emo" aria-hidden="true">📷</span><span class="txt"><b>${esc(e.titre)}</b><small>${EV.classe.badge}</small></span><span class="fl" aria-hidden="true">›</span></button>`).join("")}</div>
${pc.length?`<p class="petit" style="margin-bottom:0">${typo("Note et durée sur les questions de cette compétence, toutes évaluations confondues :")}</p>${graphe(pc,{mix:pc.some(p=>p.type==="classe")})}`:""}</div>`;}
function resumeEvals(jours){const lim=Date.now()-(jours||3650)*JOUR;const r={outil:[],classe:[]};for(const id in S.evals){const t=id.startsWith("o:")?"outil":"classe";const E=t==="outil"?evParId(id):lireClasse().find(e=>e.id===id);
  for(const a of S.evals[id])if(a.d>=lim)r[t].push({id,titre:E?E.titre+(E.sujet?" (sujet "+E.sujet+")":""):(t==="classe"?"Évaluation de classe supprimée":id),note:note20(a),dur:a.dur,d:a.d});}
  r.outil.sort((a,b)=>b.d-a.d);r.classe.sort((a,b)=>b.d-a.d);return r;}
function blocEvalsBilan(){const r=resumeEvals(30);const lst=(t)=>r[t].length?`<ul>${r[t].slice(0,8).map(x=>`<li>${typo(esc(x.titre))} : <b>${x.note}/20</b> en ${fmtDur(x.dur)} · ${new Date(x.d).toLocaleDateString("fr-FR")}</li>`).join("")}</ul>`:`<p class="vide-msg">Aucune sur les 30 derniers jours.</p>`;
  return `<div class="carte"><h3>📝 Évaluations (30 jours)</h3><div class="ev-bilan ev-outil"><p>${badgeEv("outil")}</p>${lst("outil")}</div><div class="ev-bilan ev-classe"><p>${badgeEv("classe")}</p>${lst("classe")}</div>${blocExamensBilan()}<p><button class="gros-btn secondaire" data-go="#/evals/outil">Voir toutes les évaluations</button></p></div>`;}
function blocExamensBilan(){const L=S.examens.filter(R=>R.d>=Date.now()-30*JOUR).slice().reverse();return L.length?`<div class="ev-bilan ev-outil"><p>${badgeEx()}</p><ul>${L.slice(0,8).map(R=>`<li>${typo(esc(R.titre))} : <b>${virg(R.n20)}/20</b> en ${fmtDur(R.dur)} sur ${fmtMin(R.min)} · ${new Date(R.d).toLocaleDateString("fr-FR")}</li>`).join("")}</ul></div>`:"";}
function texteEvalsBilan(){const r=resumeEvals(7);const f=t=>r[t].length?r[t].map(x=>`${x.titre} ${x.note}/20 en ${fmtDur(x.dur)}`).join(" ; "):"aucune";return `\nÉvaluations de l'outil : ${f("outil")}.\nÉvaluations de classe (privées) : ${f("classe")}.`+(()=>{const L=S.examens.filter(R=>R.d>=Date.now()-7*JOUR);return L.length?`\nExamens blancs : ${L.map(R=>`${R.titre} ${virg(R.n20)}/20 en ${fmtDur(R.dur)}`).join(" ; ")}.`:"";})();}
window.APP={MAT,parId,fichesTrio,avecCartes,carteDe,controle,evParId,lireClasse,ecrireClasse,filtrerLignes,decouper,pointsComp,compacter,decompacter,fusionner,etat:()=>S};
/* ───────── mises à jour ───────── */

/* ───────── 🎓 examen blanc ─────────
   Composé à partir des seuls exercices déjà relus de l'outil (aucun exercice nouveau).
   Conditions d'examen : un compte à rebours global, pause seulement avec le code parent, aucune aide ni correction avant la fin,
   copie rendue automatiquement à zéro, navigation libre et brouillon. Tout reste sur l'appareil. */
S.examens=S.examens||[];S.trav=S.trav||{};
const ETOILES=["","★","★★","★★★"];
const hq=s=>{let h=5381;for(const ch of String(s))h=(Math.imul(h,33)^ch.charCodeAt(0))|0;return (h>>>0).toString(36);};
const domIn=(m,doms)=>c=>c.m===m&&!c.niveau===!doms.tle&&doms.l.includes(c.dom);
const FMT=EV.enfant?{
  "6e-fr":{nom:"Français · format des évaluations nationales de 6e",court:"Français · format 6e",min:50,parPt:.8,
    src:"Même durée (50 minutes de travail effectif) et mêmes domaines que la séquence de français des évaluations nationales de 6e (Éduscol, 2026) : compréhension de l'écrit et étude de la langue. Ce ne sont pas les exercices officiels, qui ne sont pas publics, et l'épreuve n'est pas adaptative. La compréhension de l'oral n'est pas simulée.",
    parts:[{nom:"Compréhension de l'écrit",exos:[{t:"Lire et comprendre",pts:5,f:domIn("fr",{l:["Lire et écrire"]})}]},
      {nom:"Étude de la langue",exos:[{t:"Grammaire",pts:5,f:domIn("fr",{l:["Grammaire"]})},{t:"Conjugaison",pts:5,f:domIn("fr",{l:["Conjugaison"]})},{t:"Orthographe et lexique",pts:5,f:domIn("fr",{l:["Orthographe","Lexique"]})}]}]},
  "6e-ma":{nom:"Maths · format des évaluations nationales de 6e",court:"Maths · format 6e",min:50,parPt:.8,
    src:"Même durée (50 minutes de travail effectif) et mêmes domaines que la séquence de mathématiques des évaluations nationales de 6e (Éduscol, 2026) : nombres et calculs, grandeurs et mesures, espace et géométrie. Ce ne sont pas les exercices officiels, qui ne sont pas publics, et l'épreuve n'est pas adaptative.",
    parts:[{nom:"Mathématiques",exos:[{t:"Nombres et calculs",pts:8,f:domIn("maths",{l:["Nombres et calculs"]})},{t:"Grandeurs et mesures",pts:6,f:domIn("maths",{l:["Grandeurs et mesures"]})},{t:"Espace et géométrie",pts:6,f:domIn("maths",{l:["Espace et géométrie"]})}]}]},
  "periode":{nom:"Contrôle de fin de période · maths et français",court:"Fin de période",min:45,parPt:.6,
    src:"Format maison, pas un format officiel : 45 minutes, maths puis français, comme un contrôle de fin de période.",
    parts:[{nom:"Mathématiques",exos:[{t:"Calcul",pts:5,f:domIn("maths",{l:["Nombres et calculs"]})},{t:"Mesures et géométrie",pts:5,f:domIn("maths",{l:["Grandeurs et mesures","Espace et géométrie"]})}]},
      {nom:"Français",exos:[{t:"Grammaire et conjugaison",pts:5,f:domIn("fr",{l:["Grammaire","Conjugaison"]})},{t:"Orthographe, lexique et lecture",pts:5,f:domIn("fr",{l:["Orthographe","Lexique","Lire et écrire"]})}]}]}
}:{
  "anticipee":{nom:"Épreuve anticipée de mathématiques · fin de Première",court:"Anticipée de maths",min:120,parPt:2,calc:"Calculatrice interdite pendant toute l'épreuve.",
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026), sujet de spécialité : 2 heures, sans calculatrice ; partie 1, automatismes en questions à réponses courtes, sur 6 points ; partie 2, deux ou trois exercices indépendants, sur 14 points. Elle s'applique à l'épreuve passée en juin 2027 (session 2028). La répartition des 14 points entre les exercices est indicative : le sujet officiel la fixe.",
    parts:[{nom:"Partie 1 · Automatismes",exos:[{t:"Questions à réponses courtes",pts:6,et:[1,2],f:c=>c.m==="maths"&&!c.niveau&&["Automatismes","Bases de seconde à consolider"].includes(c.dom)}]},
      {nom:"Partie 2 · Exercices",tirage:{pts:[5,5,4],themes:[{t:"Algèbre",f:domIn("maths",{l:["Algèbre","Raisonner"]})},{t:"Analyse",f:domIn("maths",{l:["Analyse"]})},{t:"Géométrie",f:domIn("maths",{l:["Géométrie"]})},{t:"Probabilités et statistiques",f:domIn("maths",{l:["Probabilités et statistiques"]})}]}}]},
  "spe-tle":{nom:"Spécialité mathématiques · Terminale",court:"Spé maths Tle",min:240,parPt:2,calc:"Le sujet officiel précise si la calculatrice est autorisée.",
    src:"Note de service du 11 septembre 2026 (BO n° 4 du 2026) : 4 heures, quatre exercices indépendants, chacun noté de 4 à 8 points, sur 20. Programme de Terminale du BO n° 14 du 2 avril 2026.",
    parts:[{nom:"Épreuve écrite",tirage:{pts:[6,5,5,4],themes:[{t:"Suites",f:domIn("maths",{tle:1,l:["Analyse — Suites"]})},{t:"Fonctions et dérivation",f:domIn("maths",{tle:1,l:["Analyse — Fonctions","Analyse — Dérivation"]})},{t:"Équations différentielles et calcul intégral",f:domIn("maths",{tle:1,l:["Analyse — Équations différentielles","Analyse — Calcul intégral"]})},{t:"Dénombrement et probabilités",f:domIn("maths",{tle:1,l:["Combinatoire et dénombrement","Probabilités"]})},{t:"Géométrie dans l'espace",f:domIn("maths",{tle:1,l:["Géométrie dans l'espace"]})}]}}]},
  "pc-tle":{nom:"Physique-chimie · Terminale, partie écrite",court:"PC Tle",min:210,parPt:2,calc:"Le sujet officiel précise si la calculatrice est autorisée.",
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026, NOR MENE2622644N) : partie écrite de 3 h 30, trois exercices indépendants, sur 20 ; elle compte pour 80 % de la note. La partie pratique (ECE, 1 h) n'est pas simulée. La répartition des points entre les exercices est indicative.",
    parts:[{nom:"Partie écrite",tirage:{pts:[7,7,6],themes:[{t:"Constitution et transformations de la matière",f:domIn("pc",{tle:1,l:["Constitution et transformations de la matière"]})},{t:"Mouvement et interactions",f:domIn("pc",{tle:1,l:["Mouvement et interactions"]})},{t:"L'énergie : conversions et transferts",f:domIn("pc",{tle:1,l:["L'énergie : conversions et transferts"]})},{t:"Ondes et signaux",f:domIn("pc",{tle:1,l:["Ondes et signaux"]})}]}}]},
  "svt-tle":{nom:"SVT · Terminale, partie écrite",court:"SVT Tle",min:210,parPt:2,sur:13,
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026, NOR MENE2622653N) : partie écrite de 3 h 30 sur 15 points, exercice 1 sur 6 points, exercice 2 sur 7 points, et 2 points de maîtrise de la langue ; la partie pratique (ECE) compte pour 5 points. Ici, les 13 points des deux exercices sont ramenés sur 20 ; la langue et l'ECE ne sont pas simulées.",
    parts:[{nom:"Partie écrite",tirage:{pts:[6,7],noms:["Exercice 1","Exercice 2, plus exigeant"],ets:[[1,2,3],[2,3]],themes:["Génétique et évolution","À la recherche du passé géologique","Les climats de la Terre","De la plante sauvage à la plante domestiquée","Comportements, mouvement et système nerveux","Produire le mouvement","Comportements et stress"].map(d=>({t:d,f:domIn("svt",{tle:1,l:[d]})}))}}]}};
/* ── tirage des questions ── */
const recents=()=>{const s=new Set();S.examens.slice(-3).forEach(R=>R.exos.forEach(x=>x.qs.forEach(q=>{if(q.r)s.add(q.r[0]+"|"+q.r[1]);})));return s;};
function qDeRef(c,k,o){const e=c.ex[k];const base=[e[2],...e[3]];return {type:"choix",q:e[1],rep:e[2],choix:(o||base.map((_,i)=>i)).map(i=>base[i]),expl:e[4],et:e[0],comp:c.id,en:e[5]&&e[5].en,r:[c.id,k,hq(e[1]),o]};}
function genQ(c,et,vus){let q,n=0;do{q=C.jeuxMaths[U.P(c.jeux)](et);n++;}while(n<12&&vus.has(q.q));vus.add(q.q);q.et=et;q.comp=c.id;return q;}
/* n questions tirées dans les leçons L, de la plus facile à la plus difficile, réparties entre les leçons */
function tirer(L,n,ets,pris,rec,vus){ets=ets||[1,2,3];const out=[];if(!L.length||n<=0)return out;
  const parts=ets.length===3?[Math.round(n*.3),0,Math.round(n*.3)]:ets.length===2?[Math.ceil(n/2),Math.floor(n/2)]:[n];if(ets.length===3)parts[1]=n-parts[0]-parts[2];
  const cand=(et,m)=>{const g=U.mel(L).map(c=>c.ex?U.mel(c.ex.map((e,k)=>k).filter(k=>c.ex[k][0]===et&&!pris.has(c.id+"|"+k))).sort((a,b)=>rec.has(c.id+"|"+a)-rec.has(c.id+"|"+b)).map(k=>({c,k})):Array.from({length:m},()=>({c,gen:1})));
    const l=[];for(let i=0;g.some(x=>x.length>i);i++)g.forEach(x=>{if(x[i])l.push(x[i]);});return l;};
  const prendre=(et,m)=>{let k=0;const l=cand(et,m);for(const x of l){if(k>=m)break;if(x.gen){out.push(genQ(x.c,et,vus));k++;continue;}
      pris.add(x.c.id+"|"+x.k);const e=x.c.ex[x.k];out.push(qDeRef(x.c,x.k,U.mel(Array.from({length:1+e[3].length},(_,i)=>i))));k++;}return m-k;};
  let manque=0;ets.forEach((et,i)=>{manque+=prendre(et,parts[i]);});
  if(manque>0)for(const et of ets.slice().reverse()){manque=prendre(et,manque);if(manque<=0)break;}
  return out.sort((a,b)=>a.et-b.et);}
const minQ=qs=>qs.reduce((t,q)=>t+MINUTES[q.et],0);
function arrondir20(v,sur){/* répartit sur des demi-points, total exact */let r=v.map(x=>Math.floor(x*2)/2);let reste=Math.round((sur-r.reduce((a,b)=>a+b,0))*2);const ord=v.map((x,i)=>[x*2-Math.floor(x*2),i]).sort((a,b)=>b[0]-a[0]);for(let j=0;j<reste;j++)r[ord[j%ord.length][1]]+=.5;return r;}
function composerOfficiel(k){const F0=FMT[k];const pris=new Set(),rec=recents(),vus=new Set();const exos=[];
  F0.parts.forEach(P=>{if(P.exos)P.exos.forEach(x=>{const L=tout().filter(x.f);exos.push({part:P.nom,t:x.t,pts:x.pts,qs:tirer(L,Math.round(x.pts*F0.parPt),x.et,pris,rec,vus)});});
    else{const T=P.tirage;const th=U.mel(T.themes.filter(t=>tout().some(t.f))).slice(0,T.pts.length);const pts=EV.enfant?T.pts:U.mel(T.pts);
      th.forEach((t,i)=>{const L=tout().filter(t.f);const p=T.noms?T.pts[i]:pts[i];exos.push({part:P.nom,t:(T.noms?T.noms[i]+" · ":"")+t.t,pts:p,qs:tirer(L,Math.round(p*F0.parPt),T.ets&&T.ets[i],pris,rec,vus)});});}});
  const ex=exos.filter(x=>x.qs.length);const sur=F0.sur||20;
  return {id:"x"+Date.now().toString(36),fmt:k,titre:F0.nom,court:F0.court,min:F0.min,minAj:Math.max(10,Math.ceil(minQ(ex.flatMap(x=>x.qs))/5)*5),calc:F0.calc||"",src:F0.src,sur,exos:ex,officiel:1};}
function composerLibre(L,minutes,titre){const pris=new Set(),rec=recents(),vus=new Set();const ex=[];
  const remplir=(Ls,cible,ets)=>{let n=Math.max(2,Math.round(cible/(ets&&!ets.includes(1)?3.2:2.6)));return tirer(Ls,n,ets,pris,rec,vus);};
  if(L.length===1){const c=L[0];[[1,"Les bases",.3],[2,"Appliquer",.4],[3,"Aller plus loin",.3]].forEach(([et,t,p])=>{ex.push({part:"",t,poids:p,qs:tirer([c],Math.max(1,Math.round(minutes*p/MINUTES[et])),[et],pris,rec,vus)});});}
  else{let g={};L.forEach(c=>{const k=c.m+"|"+c.dom;(g[k]=g[k]||[]).push(c);});let G=Object.values(g).sort((a,b)=>b.length-a.length);
    while(G.length>4){const a=G.pop();G[G.length-1]=G[G.length-1].concat(a);}
    const pg=.7/G.length;G.forEach(Ls=>{const doms=[...new Set(Ls.map(c=>c.dom))];ex.push({part:"",t:doms.length>2?doms.slice(0,2).join(", ")+"…":doms.join(" et "),poids:pg,qs:remplir(Ls,minutes*pg,[1,2])});});
    ex.push({part:"",t:"Synthèse",poids:.3,qs:remplir(L,minutes*.3,[3])});}
  const E=ex.filter(x=>x.qs.length);const tot=E.reduce((t,x)=>t+minQ(x.qs),0);const pts=arrondir20(E.map(x=>20*minQ(x.qs)/tot),20);E.forEach((x,i)=>{x.pts=pts[i];delete x.poids;});
  const reel=Math.max(10,Math.ceil(tot/5)*5);
  return {id:"x"+Date.now().toString(36),fmt:"libre",titre,court:titre,min:Math.min(minutes,reel),minDemande:minutes,src:"",sur:20,exos:E};}
/* ── stockage compact : référence pour les exercices des leçons, question entière pour les générateurs ── */
const serQ=q=>q.r?{r:q.r}:{g:JSON.parse(JSON.stringify(q))};
function deserQ(x){if(x.g)return x.g;const [cid,k,h,o]=x.r;const c=parId(cid);if(c&&c.ex){let kk=c.ex[k]&&hq(c.ex[k][1])===h?k:c.ex.findIndex(e=>hq(e[1])===h);if(kk>=0){const e=c.ex[kk];const base=[e[2],...e[3]];return qDeRef(c,kk,o&&o.every(i=>i<base.length)&&o.length===base.length?o:null);}}
  return {type:"choix",q:"Cette question a été retirée ou corrigée depuis l'examen.",rep:"\u0000",choix:[],expl:"",et:1,comp:cid,perdu:1};}
const serE=E=>Object.assign({},E,{exos:E.exos.map(x=>Object.assign({},x,{qs:x.qs.map(serQ)}))});
const deserE=E=>Object.assign({},E,{exos:E.exos.map(x=>Object.assign({},x,{qs:x.qs.map(deserQ)}))});
const plat=E=>E.exos.flatMap((x,j)=>x.qs.map(q=>Object.assign({x:j},q)));
/* points d'une question : part de l'exercice proportionnelle à sa difficulté */
const ptsQ=(x,q)=>x.pts*POIDS[q.et]/x.qs.reduce((t,y)=>t+POIDS[y.et],0);
const fmtMin=m=>m>=60?Math.floor(m/60)+" h"+(m%60?" "+String(m%60).padStart(2,"0"):""):m+" min";
const virg=v=>String(Math.round(v*100)/100).replace(".",",");
const pinOk=()=>!!S.reglages.pin;
const CVX={};/* dessins du brouillon : en mémoire seulement */
/* ── temps ── */
const finEx=ec=>ec.t0+ec.min*60e3+ec.pauses+(ec.pause?Date.now()-ec.pause:0);
const resteEx=ec=>Math.max(0,finEx(ec)-Date.now());
function examExpire(){const ec=S.examEnCours;return !!(ec&&!ec.pause&&resteEx(ec)<=0);}
/* ── historique ── */
function examens(){cadre("Examens blancs",true);const L=S.examens.slice().reverse();const ec=S.examEnCours;
  main.innerHTML=`${ec?blocEnCours():""}<div class="carte ev-tete ev-outil ex-tete">${badgeEx()}<h2>${typo("Examen blanc")}</h2><p>${typo(EV.enfant?"Un vrai contrôle, comme à l'école : un seul chrono, pas d'aide pendant l'épreuve, et à la fin ta note sur 20, le corrigé et ce qu'il faut revoir.":"Les conditions du jour J : un seul compte à rebours, aucune aide ni correction pendant l'épreuve, copie rendue automatiquement à la fin du temps. Ensuite : note sur 20, corrigé détaillé, diagnostic par compétence et révisions programmées.")}</p>
<p><button class="gros-btn primaire" data-go="#/examen-nouveau">🎓 ${typo("Préparer un examen blanc")}</button></p><p><button class="gros-btn secondaire" data-go="#/copies">📝 ${typo("Épreuve rédigée, corrigée par critères")}</button></p>${pinOk()?"":`<p class="petit">${typo("🔒 Pour pouvoir mettre l'épreuve en pause, un parent crée d'abord un code dans Réglages.")}</p>`}</div>
<div class="carte"><h3>📈 ${typo("Mes examens blancs")}</h3>${graphe(S.examens.map(R=>({d:R.d,note:R.n20,dur:R.dur,type:"outil"})),{label:"Évolution des notes d'examen blanc"})}
${L.length?L.map(R=>`<button class="ev-ligne ev-outil" data-go="#/examen/${R.id}"><span class="emo" aria-hidden="true">🎓</span><span class="txt"><b>${typo(esc(R.titre))}</b><small>${new Date(R.d).toLocaleDateString("fr-FR")} · ${fmtDur(R.dur)} sur ${fmtMin(R.min)}${R.auto?" · rendue à la fin du temps":""}</small></span><b class="ex-note">${virg(R.n20)}/20</b></button>`).join(""):""}</div>
<p><button class="lien-btn" data-go="#/evals/outil">← Évaluations</button></p>`;}
const badgeEx=()=>`<span class="ev-badge ev-outil">🎓 Examen blanc · outil</span>`;
function blocEnCours(){const ec=S.examEnCours;const r=Math.ceil(resteEx(ec)/60e3);return `<div class="carte ex-encours"><b>🎓 ${typo("Examen blanc en cours")}</b><p class="petit">${typo(esc(ec.E.court||ec.E.titre))} · ${ec.pause?"en pause":"il reste "+fmtMin(r)}</p><p style="margin:6px 0 0"><button class="gros-btn primaire" data-go="#/examen-passe">${typo("Reprendre l'épreuve")}</button></p></div>`;}
/* ── choisir le périmètre ── */
let CHOIX={mode:"lecons",lecons:new Set(),per:"mois",du:"",au:"",fmt:"",min:0};
function lecTravaillees(d0,d1){const ids=new Set();for(const id in S.trav)if(S.trav[id].some(j=>j>=d0&&j<=d1))ids.add(id);
  for(const id in S.comp)for(const n in S.comp[id]){const e=S.comp[id][n];const j=e.dernier?new Date(e.dernier).toISOString().slice(0,10):"";if(j&&j>=d0&&j<=d1)ids.add(id);}
  for(const id in S.evals)S.evals[id].forEach(a=>{const j=new Date(a.d).toISOString().slice(0,10);if(j>=d0&&j<=d1)(a.q||[]).forEach(x=>{if(x.c)ids.add(x.c);});});
  return [...ids].map(parId).filter(c=>c&&(c.ex&&c.ex.length||c.jeux));}
function bornes(){const d=new Date(),iso=x=>x.toISOString().slice(0,10);if(CHOIX.per==="7"){const a=new Date(d);a.setDate(a.getDate()-6);return [iso(a),iso(d)];}
  if(CHOIX.per==="mois")return [iso(new Date(Date.UTC(d.getFullYear(),d.getMonth(),1))),iso(d)];
  if(CHOIX.per==="moisprec")return [iso(new Date(Date.UTC(d.getFullYear(),d.getMonth()-1,1))),iso(new Date(Date.UTC(d.getFullYear(),d.getMonth(),0)))];
  return [CHOIX.du||"0000",CHOIX.au||"9999"];}
const DUREES=EV.enfant?[20,30,45,60]:[30,60,90,120];
function examenNouveau(){cadre("Préparer un examen blanc",true);if(S.examEnCours){main.innerHTML=blocEnCours()+`<p class="petit">${typo("Rends d'abord la copie en cours, ou reprends-la.")}</p>`;return;}
  if(!CHOIX.min)CHOIX.min=EV.enfant?45:60;
  const mats=MAT.filter(m=>m.L().some(c=>c.ex&&c.ex.length||c.jeux));const [d0,d1]=bornes();const trav=lecTravaillees(d0,d1);
  const carteMode=(k,emo,t,s)=>`<button class="ex-mode${CHOIX.mode===k?" actif":""}" data-mode="${k}" aria-pressed="${CHOIX.mode===k}"><span class="emo" aria-hidden="true">${emo}</span><span><b>${typo(t)}</b><small>${typo(s)}</small></span></button>`;
  let h=`<div class="carte ev-tete ev-outil">${badgeEx()}<h2>${typo("Sur quoi ?")}</h2>
${carteMode("lecons","📚","Une ou plusieurs leçons","Tu coches les leçons.")}${carteMode("trav","🗓️","Ce que j'ai travaillé","Ce mois-ci, la semaine, ou une période au choix.")}${carteMode("off","🏛️",EV.enfant?"Un format type":"Un sujet au format officiel",EV.enfant?"Comme les évaluations nationales de 6e, ou un contrôle de fin de période.":"Anticipée de maths, spé maths, physique-chimie, SVT.")}</div>`;
  if(CHOIX.mode==="lecons"){h+=`<div class="carte"><h3>${typo("Les leçons")} <span class="petit" id="nbl">${CHOIX.lecons.size} choisie${CHOIX.lecons.size>1?"s":""}</span></h3>`+mats.map(M=>{const L=M.L().filter(c=>c.ex&&c.ex.length||c.jeux);const n=L.filter(c=>CHOIX.lecons.has(c.id)).length;
      return `<details class="ex-mat"${n?" open":""}><summary>${M.emo} ${typo(M.nom)} <span class="petit">${n?n+" ✓":""}</span></summary>${L.map(c=>`<label class="ex-lec"><input type="checkbox" value="${c.id}"${CHOIX.lecons.has(c.id)?" checked":""}><span>${typo(c.titre)}<small>${typo(c.dom||"")}</small></span></label>`).join("")}</details>`;}).join("")+`</div>`;}
  else if(CHOIX.mode==="trav"){h+=`<div class="carte"><label for="per">${typo("Période")}</label><select id="per">${[["7","Les 7 derniers jours"],["mois","Ce mois-ci"],["moisprec","Le mois dernier"],["perso","Période personnalisée"]].map(([v,l])=>`<option value="${v}"${CHOIX.per===v?" selected":""}>${l}</option>`).join("")}</select>
${CHOIX.per==="perso"?`<div class="grille2"><div><label for="du">Du</label><input type="date" id="du" value="${CHOIX.du}"></div><div><label for="au">Au</label><input type="date" id="au" value="${CHOIX.au}"></div></div>`:""}
<p class="petit">${trav.length?typo(`${trav.length} leçon${trav.length>1?"s":""} travaillée${trav.length>1?"s":""} sur cet appareil pendant cette période : `)+trav.slice(0,8).map(c=>typo(c.titre)).join(", ")+(trav.length>8?"…":""):typo("Aucune leçon travaillée sur cet appareil pendant cette période.")}</p></div>`;}
  else{h+=`<div class="carte">`+Object.entries(FMT).map(([k,f])=>`<button class="ex-fmt${CHOIX.fmt===k?" actif":""}" data-fmt="${k}" aria-pressed="${CHOIX.fmt===k}"><b>${typo(f.nom)}</b><small>${fmtMin(f.min)}${f.sur&&f.sur!==20?" · ramené sur 20":""}</small></button>`).join("")+`${CHOIX.fmt?`<p class="petit ex-src">${typo(FMT[CHOIX.fmt].src)}</p>`:""}</div>`;}
  if(CHOIX.mode!=="off")h+=`<div class="carte"><label>${typo("Durée")}</label><div class="ex-durees">${DUREES.map(m=>`<button data-min="${m}" aria-pressed="${CHOIX.min===m}" class="${CHOIX.min===m?"actif":""}">${fmtMin(m)}</button>`).join("")}</div></div>`;
  h+=`<p><button class="gros-btn primaire" id="prep">${typo("Préparer le sujet")}</button></p>`;
  main.innerHTML=h;
  main.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{CHOIX.mode=b.dataset.mode;examenNouveau();});
  main.querySelectorAll("[data-fmt]").forEach(b=>b.onclick=()=>{CHOIX.fmt=b.dataset.fmt;const y=scrollY;examenNouveau();scrollTo(0,y);});
  main.querySelectorAll("[data-min]").forEach(b=>b.onclick=()=>{CHOIX.min=+b.dataset.min;main.querySelectorAll("[data-min]").forEach(x=>{x.classList.toggle("actif",x===b);x.setAttribute("aria-pressed",x===b);});});
  main.querySelectorAll(".ex-lec input").forEach(i=>i.onchange=()=>{if(i.checked)CHOIX.lecons.add(i.value);else CHOIX.lecons.delete(i.value);const n=CHOIX.lecons.size;$("#nbl").textContent=n+" choisie"+(n>1?"s":"");});
  if($("#per"))$("#per").onchange=e=>{CHOIX.per=e.target.value;examenNouveau();};
  ["du","au"].forEach(k=>{if($("#"+k))$("#"+k).onchange=e=>{CHOIX[k]=e.target.value;examenNouveau();};});
  $("#prep").onclick=()=>{let E;
    if(CHOIX.mode==="off"){if(!CHOIX.fmt)return toast("Choisis un format.");E=composerOfficiel(CHOIX.fmt);}
    else{const L=CHOIX.mode==="lecons"?[...CHOIX.lecons].map(parId).filter(Boolean):trav;if(!L.length)return toast(CHOIX.mode==="lecons"?"Coche au moins une leçon.":"Aucune leçon dans cette période.");
      const titre=CHOIX.mode==="trav"?({"7":"Les 7 derniers jours","mois":"Ce que j'ai travaillé ce mois-ci","moisprec":"Ce que j'ai travaillé le mois dernier","perso":"Du "+new Date(d0).toLocaleDateString("fr-FR")+" au "+new Date(d1).toLocaleDateString("fr-FR")})[CHOIX.per]:L.length===1?L[0].titre:L.length+" leçons";
      E=composerLibre(L,CHOIX.min,titre);}
    if(!E.exos.length)return toast("Pas assez d'exercices pour composer un sujet.");S.examPret=serE(E);sauver();aller("#/examen-pret");};}
/* ── sujet prêt ── */
function examenPret(){if(S.examEnCours)return aller("#/examen-passe");if(!S.examPret)return aller("#/examen-nouveau");const E=deserE(S.examPret);cadre("Examen blanc",true);const nq=plat(E).length;
  const choixDur=E.officiel&&E.minAj<E.min;if(!E.officiel)S.examPret.minChoisie=E.min;
  main.innerHTML=`<div class="carte ev-tete ev-outil">${badgeEx()}<h2>${typo(esc(E.titre))}</h2>
<p>${nq} questions · ${E.exos.length} exercice${E.exos.length>1?"s":""} · barème sur ${E.sur}${E.sur!==20?" (ramené sur 20)":""}</p>
<ol class="ex-plan">${E.exos.map(x=>`<li>${x.part&&E.exos.filter(y=>y.part===x.part).length>1?`<small>${typo(x.part)}</small> `:x.part?`<small>${typo(x.part)}</small> `:""}<b>${typo(x.t)}</b> · ${virg(x.pts)} pt${x.pts>1?"s":""} · ${x.qs.length} question${x.qs.length>1?"s":""}</li>`).join("")}</ol>
${E.src?`<p class="petit ex-src">${typo(E.src)}</p>`:""}${E.minDemande&&E.minDemande>E.min?`<p class="petit">${typo(`Il n'y a pas assez d'exercices relus pour ${fmtMin(E.minDemande)} sur ce choix : l'épreuve dure ${fmtMin(E.min)}.`)}</p>`:""}
${choixDur?`<label>${typo("Durée")}</label><div class="ex-durees ex-durees2"><button data-d="${E.min}" class="actif" aria-pressed="true">${typo("Officielle · "+fmtMin(E.min))}</button><button data-d="${E.minAj}" aria-pressed="false">${typo("Ajustée aux questions · "+fmtMin(E.minAj))}</button></div><p class="petit">${typo("Les questions d'ici sont des QCM et des réponses courtes : le jour J, les exercices sont rédigés et plus longs. La durée officielle entraîne l'endurance ; la durée ajustée, le rythme.")}</p>`:`<p>⏱️ ${typo("Durée : "+fmtMin(E.min))}</p>`}
${E.calc?`<p>🧮 ${typo(E.calc)}</p>`:""}</div>
<div class="carte"><h3>${typo("Les règles")}</h3><ul class="ex-regles"><li>${typo("Un seul compte à rebours pour toute l'épreuve.")}</li><li>${typo("Aucune aide et aucune correction avant la fin.")}</li><li>${typo("Tu circules librement entre les questions ; un brouillon est là si besoin.")}</li><li>${typo("À zéro, la copie est rendue automatiquement.")}</li><li>${typo(pinOk()?"Pause possible seulement avec le code parent.":"Pas de pause possible : aucun code parent n'a été créé dans Réglages.")}</li></ul>
<p><button class="gros-btn primaire" id="go">✍️ ${typo("Commencer l'épreuve")}</button></p>
<div class="grille2"><button class="gros-btn secondaire" id="spdf">📄 Sujet PDF</button><button class="gros-btn secondaire" id="sdoc">📝 Sujet Word</button></div>
<p style="text-align:center"><button class="lien-btn" id="autre">🔁 ${typo("Tirer un autre sujet")}</button> · <button class="lien-btn" data-go="#/examen-nouveau">${typo("Changer de choix")}</button></p></div>`;
  let dur=E.min;main.querySelectorAll("[data-d]").forEach(b=>b.onclick=()=>{dur=+b.dataset.d;main.querySelectorAll("[data-d]").forEach(x=>{x.classList.toggle("actif",x===b);x.setAttribute("aria-pressed",x===b);});});
  $("#autre").onclick=()=>{const N=E.officiel?composerOfficiel(E.fmt):null;if(N){S.examPret=serE(N);sauver();examenPret();}else aller("#/examen-nouveau");};
  $("#spdf").onclick=e=>exporterExamen(e.currentTarget,E,"pdf",false);$("#sdoc").onclick=e=>exporterExamen(e.currentTarget,E,"docx",false);
  $("#go").onclick=()=>{const n=plat(E).length;S.examEnCours={E:S.examPret,min:dur,t0:Date.now(),pauses:0,pause:0,rep:new Array(n).fill(null),tps:new Array(n).fill(0),drap:[],br:{},i:0};delete S.examPret;sauver();aller("#/examen-passe");};
  if(F.preparerPDF)F.preparerPDF().catch(()=>{});}
/* ── code parent ── */
function demanderPin(titre){return new Promise(ok=>{const ov=document.createElement("div");ov.className="ev-crop";ov.innerHTML=`<div class="ev-crop-in ex-pin" role="dialog" aria-modal="true" aria-labelledby="pinT"><h3 id="pinT">${typo(titre)}</h3><input id="pinI" type="password" inputmode="numeric" autocomplete="off" maxlength="8" aria-label="Code parent"><p class="petit" id="pinM" aria-live="polite"></p><div class="grille2"><button class="gros-btn secondaire" id="pinN">Annuler</button><button class="gros-btn primaire" id="pinO">Valider</button></div></div>`;
  document.body.appendChild(ov);const i=ov.querySelector("#pinI");i.focus();let essais=0;const fin=v=>{ov.remove();ok(v);};
  const val=()=>{if(hq("pin|"+i.value)===S.reglages.pin)return fin(true);essais++;i.value="";ov.querySelector("#pinM").textContent=essais>=3?"Code incorrect. Seul un parent peut mettre en pause.":"Code incorrect.";if(essais>=3)setTimeout(()=>fin(false),1200);};
  ov.querySelector("#pinO").onclick=val;ov.querySelector("#pinN").onclick=()=>fin(false);i.onkeydown=e=>{if(e.key==="Enter")val();};});}
function blocPin(){return `<div class="carte"><h3 style="margin-top:0">🔒 ${typo("Code parent")}</h3><p class="petit">${typo("Il sert à mettre un examen blanc en pause. 4 à 8 chiffres, gardé seulement sur cet appareil.")}${pinOk()?typo(" Un code existe déjà : laisse vide pour le garder."):""}</p><input id="pinR" type="password" inputmode="numeric" autocomplete="new-password" maxlength="8" aria-label="Nouveau code parent" placeholder="${pinOk()?"••••":"Nouveau code"}">${pinOk()?`<p class="petit"><button class="lien-btn" id="pinX" type="button">${typo("Supprimer le code")}</button></p>`:""}</div>`;}
async function brancherPin(){const x=$("#pinX");if(x)x.onclick=async()=>{if(await demanderPin("Code actuel pour le supprimer")){delete S.reglages.pin;sauver();toast("Code parent supprimé.");reglages();}};}
async function lirePin(){const i=$("#pinR");if(!i||!i.value)return true;if(!/^\d{4,8}$/.test(i.value)){toast("Le code parent doit compter 4 à 8 chiffres.");return false;}
  if(pinOk()&&!(await demanderPin("Code actuel, pour le changer")))return false;S.reglages.pin=hq("pin|"+i.value);return true;}
/* ── l'épreuve ── */
function examenPasse(){const ec=S.examEnCours;if(!ec)return aller("#/examens");if(examExpire())return finirExamen(true);
  const E=deserE(ec.E),Q=plat(E),n=Q.length;let tDeb=Date.now();cadre("Examen blanc",true);
  const compter=()=>{if(!ec.pause){ec.tps[ec.i]+=Date.now()-tDeb;}tDeb=Date.now();};
  const tic=()=>{const el=$("#exchr");if(!el){clearInterval(window._exa);return;}if(ec.pause)return;const s=Math.ceil(resteEx(ec)/1000);el.textContent="⏱️ "+(s>=3600?Math.floor(s/3600)+":"+String(Math.floor(s%3600/60)).padStart(2,"0"):Math.floor(s/60))+":"+String(s%60).padStart(2,"0");el.classList.toggle("urgent",s<=Math.min(300,ec.min*6));
    if(s<=0){clearInterval(window._exa);garder();compter();sauver();toast("Temps écoulé : la copie est rendue.");finirExamen(true);}};
  const garder=()=>{const sx=$("#sx");if(sx)ec.rep[ec.i]=sx.value.trim()||null;const b=$("#exbr");if(b)ec.br[Q[ec.i].x]=b.value;};
  const aff=()=>{const q=Q[ec.i],x=E.exos[q.x],nx=x.qs.length,ix=ec.i-Q.findIndex(y=>y.x===q.x);
    main.innerHTML=`<div class="ev-barre ev-outil ex-barre"><span>🎓 Ex. ${q.x+1}/${E.exos.length} · Q ${ec.i+1}/${n}</span><span id="exchr" class="ev-chrono" aria-live="off"></span><button class="ex-pause" id="pause" aria-label="Mettre en pause">⏸</button></div>
<nav class="ex-nav" aria-label="Questions">${E.exos.map((y,j)=>`<div class="ex-navl"><span>Ex. ${j+1}</span>${Q.map((z,k)=>z.x===j?`<button class="ev-pt${k===ec.i?" ici":""}${ec.rep[k]!==null?" fait":""}${ec.drap.includes(k)?" drap":""}" data-q="${k}" aria-label="Question ${k+1}${ec.rep[k]!==null?", répondue":""}${ec.drap.includes(k)?", à revoir":""}">${k+1}</button>`:"").join("")}</div>`).join("")}</nav>
<div class="carte"><p class="petit ex-qh"><b>${typo("Exercice "+(q.x+1)+" · "+x.t)}</b> · ${virg(x.pts)} pt${x.pts>1?"s":""}<span>${typo("Question "+(ix+1)+" sur "+nx)} · <span aria-label="difficulté ${q.et} sur 3">${ETOILES[q.et]}</span> <button class="lien-btn" id="ecoute" aria-label="Écouter la question">🔊</button></span></p>
<div class="question" id="qq">${typo(q.q)}</div>
${q.type==="choix"?`<div class="choix" id="ch">${q.choix.map(v=>`<button data-v="${esc(v)}" class="${ec.rep[ec.i]!==null&&norm(ec.rep[ec.i])===norm(v)?"choisi":""}" aria-pressed="${ec.rep[ec.i]!==null&&norm(ec.rep[ec.i])===norm(v)}">${typo(esc(v))}</button>`).join("")}</div>`:
`<div class="saisie"><input id="sx" class="ev-saisie" inputmode="decimal" autocomplete="off" value="${esc(ec.rep[ec.i]||"")}" aria-label="Ta réponse">${q.unite?`<span class="unite">${esc(q.unite)}</span>`:""}</div>`}
<p class="ex-outils"><button class="lien-btn" id="drap">${ec.drap.includes(ec.i)?"⚑ Marquée pour y revenir":"⚐ Marquer pour y revenir"}</button>${ec.rep[ec.i]!==null?` · <button class="lien-btn" id="eff">Effacer ma réponse</button>`:""}</p></div>
<details class="carte ex-brouillon"${ec.brOuvert?" open":""}><summary>📝 Brouillon <span class="petit">(${typo("non noté")})</span></summary><textarea id="exbr" rows="4" placeholder="${typo("Tes calculs, tes idées…")}">${esc(ec.br[q.x]||"")}</textarea><canvas id="excv" class="ex-cv" aria-label="Zone de dessin du brouillon"></canvas><p style="margin:4px 0 0"><button class="lien-btn" id="cvx" type="button">${typo("Effacer le dessin")}</button></p></details>
<div class="grille2"><button class="gros-btn secondaire" id="prec" ${ec.i?"":"disabled"}>← ${typo("Précédente")}</button>${ec.i<n-1?`<button class="gros-btn primaire" id="suiv">${typo("Suivante")} →</button>`:`<button class="gros-btn primaire" id="rendre">📥 ${typo("Rendre ma copie")}</button>`}</div>
${ec.i<n-1?`<p style="text-align:center"><button class="lien-btn" id="rendre">${typo("Rendre ma copie maintenant")}</button></p>`:""}`;
    const hb=document.querySelector(".barre");if(hb)main.querySelector(".ex-barre").style.top=hb.offsetHeight+"px";
    if(ec.pause)montrerPause();tic();clearInterval(window._exa);window._exa=setInterval(tic,1000);
    const aller2=k=>{garder();compter();ec.i=k;sauver();aff();scrollTo(0,0);};
    if($("#ch"))$("#ch").onclick=e=>{const b=e.target.closest("button");if(!b)return;ec.rep[ec.i]=b.dataset.v;[...$("#ch").children].forEach(y=>{y.classList.toggle("choisi",y===b);y.setAttribute("aria-pressed",y===b);});sauver();majNav();};
    if($("#sx")){$("#sx").oninput=()=>{ec.rep[ec.i]=$("#sx").value.trim()||null;majNav();};$("#sx").onchange=sauver;$("#sx").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();($("#suiv")||$("#rendre")).click();}};}
    $("#ecoute").onclick=()=>{if(q.en)parlerEn(q.en);else parler(texteBrut($("#qq").innerHTML)+(q.type==="choix"?". Réponses : "+q.choix.join(", "):""));};
    $("#drap").onclick=()=>{const k=ec.drap.indexOf(ec.i);if(k<0)ec.drap.push(ec.i);else ec.drap.splice(k,1);garder();sauver();const y=scrollY;aff();scrollTo(0,y);};
    if($("#eff"))$("#eff").onclick=()=>{ec.rep[ec.i]=null;sauver();const y=scrollY;aff();scrollTo(0,y);};
    main.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>aller2(+b.dataset.q));
    $("#prec").onclick=()=>aller2(ec.i-1);if($("#suiv"))$("#suiv").onclick=()=>aller2(ec.i+1);
    $("#exbr").oninput=()=>{ec.br[q.x]=$("#exbr").value;};$("#exbr").onchange=sauver;
    const det=main.querySelector(".ex-brouillon");det.ontoggle=()=>{ec.brOuvert=det.open;if(det.open)dessin();};if(det.open)dessin();
    main.querySelectorAll("#rendre").forEach(b=>b.onclick=()=>{garder();const vide=ec.rep.filter(v=>v===null).length;if(!confirm(vide?`${vide} question${vide>1?"s":""} sans réponse. Rendre ta copie quand même ?`:"Rendre ta copie ? Tu ne pourras plus la modifier."))return;compter();sauver();finirExamen(false);});
    $("#pause").onclick=async()=>{if(!pinOk())return toast("Pas de pause : aucun code parent n'a été créé dans Réglages.");garder();compter();if(await demanderPin("Code parent pour mettre en pause")){ec.pause=Date.now();sauver();montrerPause();}};};
  const majNav=()=>{const b=main.querySelector(`[data-q="${ec.i}"]`);if(b)b.classList.toggle("fait",ec.rep[ec.i]!==null);};
  const montrerPause=()=>{const ov=document.createElement("div");ov.className="ex-voile";ov.innerHTML=`<div class="carte"><p style="font-size:40px;margin:0">⏸</p><h3>${typo("Épreuve en pause")}</h3><p class="petit">${typo("Le chrono est arrêté et les questions sont masquées. Il reste "+fmtMin(Math.ceil(resteEx(ec)/60e3))+".")}</p><button class="gros-btn primaire" id="repr">${typo("Reprendre")}</button></div>`;
    main.appendChild(ov);ov.querySelector("#repr").onclick=()=>{ec.pauses+=Date.now()-ec.pause;ec.pause=0;tDeb=Date.now();sauver();ov.remove();tic();};};
  if(CVX._id!==ec.t0){for(const k in CVX)delete CVX[k];CVX._id=ec.t0;}const dessin=()=>{const cv=$("#excv");if(!cv||cv._ok)return;cv._ok=1;const w=cv.clientWidth||300,h=180,dpr=devicePixelRatio||1;cv.width=w*dpr;cv.height=h*dpr;cv.style.height=h+"px";const x=cv.getContext("2d");x.scale(dpr,dpr);x.lineWidth=2;x.lineCap="round";x.strokeStyle=getComputedStyle(document.body).color||"#1E1B3A";
    if(CVX[Q[ec.i].x]){const im=new Image();im.onload=()=>x.drawImage(im,0,0,w,h);im.src=CVX[Q[ec.i].x];}
    let p=null;const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
    cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);p=pos(e);};cv.onpointermove=e=>{if(!p)return;const q2=pos(e);x.beginPath();x.moveTo(p[0],p[1]);x.lineTo(q2[0],q2[1]);x.stroke();p=q2;};
    cv.onpointerup=cv.onpointercancel=()=>{if(!p)return;p=null;CVX[Q[ec.i].x]=cv.toDataURL();};
    $("#cvx").onclick=()=>{x.clearRect(0,0,w,h);delete CVX[Q[ec.i].x];};};
  window.addEventListener("hashchange",()=>{clearInterval(window._exa);if(S.examEnCours===ec){garder();compter();sauver();}},{once:true});
  aff();}
/* ── correction, diagnostic, révisions ── */
const STATUT=r=>r>=.75?["maitrise","Maîtrisé"]:r>=.45?["fragile","Fragile"]:["nonacquis","Non acquis"];
function finirExamen(auto){const ec=S.examEnCours;if(!ec)return;clearInterval(window._exa);const E=deserE(ec.E),Q=plat(E);const fin=Math.min(Date.now(),finEx(ec));
  const dur=Math.max(1,Math.round((fin-ec.t0-ec.pauses-(ec.pause?Date.now()-ec.pause:0))/1000));
  let k=0;const exos=E.exos.map((x,j)=>{let obt=0,t=0;const qs=x.qs.map(q=>{const a=ec.rep[k],e=!q.perdu&&a!==null&&norm(a)===norm(q.rep)?2:0,s=Math.round(ec.tps[k]/1000);const p=ptsQ(x,q);if(e)obt+=p;t+=s;k++;return Object.assign(serQ(q),{a,e,t:s});});
    return {part:x.part,t:x.t,pts:x.pts,obt:Math.round(obt*100)/100,brut:obt,ts:t,qs};});
  const obt=exos.reduce((t,x)=>t+(x.brut??x.obt),0);exos.forEach(x=>delete x.brut);const n20=Math.round(obt/E.sur*200+1e-9)/10;
  const R={id:E.id,d:Date.now(),fmt:E.fmt,titre:E.titre,court:E.court,min:ec.min,dur,auto:!!auto,sur:E.sur,obt:Math.round(obt*100)/100,n20,src:E.src||"",calc:E.calc||"",exos};
  S.examens.push(R);S.examens=S.examens.slice(-60);delete S.examEnCours;
  /* répétition espacée : chaque réponse compte, et ce qui n'est pas acquis revient dès aujourd'hui */
  const res=[];let kk=0;exos.forEach(x=>x.qs.forEach(q=>{const qq=Q[kk++];if(!qq.perdu)res.push({comp:qq.comp,et:qq.et,ok:q.e===2});}));
  enregistrer(res,null);
  const diag=diagExamen(R);diag.comp.filter(c=>c.st[0]!=="maitrise").forEach(c=>{const ets=c.etRates;const et=Math.min(...ets);const e=S.comp[c.id]&&S.comp[c.id][et];if(e)e.prochain=Date.now()-60000;});
  const bons=res.filter(r=>r.ok).length;const gain=bons*10;S.xp+=gain;marquerJour();S.sessions.push({d:R.d,t:"🎓 Examen blanc · "+R.titre,bons,nb:res.length,dur,g:gain});S.sessions=S.sessions.slice(-500);
  sauver();majXP();son(n20>=10?"fin":"ko");if(n20>=16)confettis();aller("#/examen/"+R.id);}
function diagExamen(R){const comp={},parts={};let k=0;R.exos.forEach(x=>{(parts[x.part||x.t]=parts[x.part||x.t]||{nom:x.part||x.t,pts:0,obt:0,ts:0});const P=parts[x.part||x.t];P.pts+=x.pts;P.obt+=x.obt;P.ts+=x.ts;
    x.qs.forEach(q=>{const qq=deserQ(q);if(qq.perdu)return;const c=comp[qq.comp]=comp[qq.comp]||{id:qq.comp,w:0,ok:0,n:0,etRates:[]};const w=POIDS[qq.et];c.w+=w;c.n++;if(q.e===2)c.ok+=w;else c.etRates.push(qq.et);});});
  const L=Object.values(comp).map(c=>Object.assign(c,{r:c.ok/c.w,st:STATUT(c.ok/c.w),etRates:c.etRates.length?c.etRates:[1]})).sort((a,b)=>a.r-b.r);
  return {comp:L,parts:Object.values(parts)};}
function rythme(R){const out=[];const tot=R.min*60;const util=R.dur/tot;
  out.push(`Tu as utilisé ${fmtDur(R.dur)} sur ${fmtMin(R.min)} (${Math.round(util*100)} %).`);
  const vides=R.exos.reduce((t,x)=>t+x.qs.filter(q=>q.a===null).length,0);
  if(R.auto&&vides)out.push(`Le temps s'est arrêté avec ${vides} question${vides>1?"s":""} sans réponse : commence par ce que tu sais faire, et ne passe pas plus de ${R.min>=120?"5":"2"} minutes sur une seule question.`);
  else if(vides)out.push(`${vides} question${vides>1?"s":""} sans réponse : quand tu hésites, élimine les réponses impossibles et tente quand même.`);
  if(!R.auto&&util<.5&&R.n20<14)out.push("Tu as rendu tôt alors que des points étaient encore à prendre : garde du temps pour te relire.");
  R.exos.forEach((x,j)=>{const cons=tot*x.pts/R.sur,r=x.ts/cons,ok=x.obt/x.pts;
    if(r>1.4)out.push(`Exercice ${j+1} (${x.t}) : ${fmtDur(x.ts)} pour environ ${fmtDur(Math.round(cons))} prévues selon son barème. C'est là que le temps a filé.`);
    else if(r<.45&&ok<.6)out.push(`Exercice ${j+1} (${x.t}) : traité vite (${fmtDur(x.ts)}) avec des erreurs. Prends le temps de lire chaque question jusqu'au bout.`);});
  const prev=S.examens.filter(y=>y.fmt===R.fmt&&y.d<R.d&&(R.fmt!=="libre"||y.titre===R.titre)).slice(-1)[0];
  return {lignes:out,prev};}
function examenResultat(id){const R=S.examens.find(x=>x.id===id);if(!R)return aller("#/examens");cadre("Examen blanc · résultat",true);const D=diagExamen(R),Y=rythme(R);
  const tous=S.examens.filter(y=>y.d<R.d);const moy=tous.length?Math.round(tous.reduce((t,y)=>t+y.n20,0)/tous.length*10)/10:null;
  const chip=st=>`<span class="ex-st ex-${st[0]}">${st[1]}</span>`;
  const reco=D.comp.filter(c=>c.st[0]!=="maitrise").map(c=>({c:parId(c.id),d:c})).filter(x=>x.c);
  let k=0;
  main.innerHTML=`<div class="carte ev-tete ev-outil" style="text-align:center">${badgeEx()}<p class="petit" style="margin:6px 0 0">${typo(esc(R.titre))}</p><p class="score">${virg(R.n20)} / 20</p>
${R.sur!==20?`<p class="petit">${virg(R.obt)} / ${R.sur} ${typo("sur les deux exercices, ramené sur 20")}</p>`:""}<p class="petit">${new Date(R.d).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})} · ${fmtDur(R.dur)} sur ${fmtMin(R.min)}${R.auto?typo(" · copie rendue à la fin du temps"):""}</p>
${Y.prev?`<p>${R.n20>Y.prev.n20?"📈":R.n20<Y.prev.n20?"📉":"➡️"} ${typo(`Dernier examen de ce type : ${virg(Y.prev.n20)}/20 (${R.n20-Y.prev.n20>=0?"+":""}${virg(Math.round((R.n20-Y.prev.n20)*10)/10)})`)}</p>`:""}${moy!==null?`<p class="petit">${typo(`Moyenne de tes ${tous.length} examen${tous.length>1?"s":""} blanc${tous.length>1?"s":""} précédent${tous.length>1?"s":""} : ${virg(moy)}/20`)}</p>`:""}</div>
<div class="carte"><h3>${typo("Par exercice")}</h3><table class="ex-tab"><thead><tr><th>${typo("Exercice")}</th><th>Points</th><th>Temps</th></tr></thead><tbody>${R.exos.map((x,j)=>`<tr><td>${j+1}. ${typo(x.t)}</td><td>${virg(x.obt)} / ${virg(x.pts)}</td><td>${fmtDur(x.ts)}</td></tr>`).join("")}</tbody></table>
${D.parts.length>1&&D.parts.length<R.exos.length?`<h3>${typo("Par partie")}</h3><table class="ex-tab"><tbody>${D.parts.map(p=>`<tr><td>${typo(p.nom)}</td><td>${virg(Math.round(p.obt*100)/100)} / ${virg(p.pts)}</td><td>${fmtDur(p.ts)}</td></tr>`).join("")}</tbody></table>`:""}</div>
<div class="carte"><h3>${typo("Par compétence")}</h3><p class="petit">${typo("Maîtrisé : au moins 75 % des points de la compétence ; fragile : de 45 à 75 % ; non acquis : moins de 45 %. Avec une ou deux questions, c'est seulement un indice.")}</p>
${D.comp.map(c=>{const L=parId(c.id);return `<div class="ex-comp">${chip(c.st)}<span>${typo(L?L.titre:c.id)}<small>${Math.round(c.r*100)} % · ${c.n} question${c.n>1?"s":""}</small></span></div>`;}).join("")}</div>
<div class="carte"><h3>${typo("Ton rythme")}</h3>${Y.lignes.map(l=>`<p>${typo(l)}</p>`).join("")}</div>
${reco.length?`<div class="carte"><h3>${typo("À revoir")}</h3><p class="petit">${typo("Ces leçons sont ajoutées à tes révisions : elles apparaissent dès aujourd'hui dans « À revoir », puis reviennent aux bons intervalles.")}</p>${reco.map(x=>`<div class="ex-reco">${chip(x.d.st)}<b>${typo(x.c.titre)}</b><span class="ex-reco-b"><button class="ev-mini" data-go="#/c/${x.c.id}">${typo("Leçon")}</button>${ficheDe(x.c.id)?`<button class="ev-mini" data-go="#/fiche/${x.c.id}">${typo("Fiche")}</button>`:""}</span></div>`).join("")}</div>`:`<div class="carte"><p>${typo("Toutes les compétences de ce sujet sont maîtrisées. Pense à un sujet plus large la prochaine fois.")}</p></div>`}
<div class="carte"><h3>${typo("Corrigé détaillé")}</h3>${R.exos.map((x,j)=>`<details class="ex-corrx"><summary><b>${typo("Exercice "+(j+1)+" · "+x.t)}</b> · ${virg(x.obt)} / ${virg(x.pts)}</summary>${x.qs.map(q=>{const qq=deserQ(q);k++;const ok=q.e===2;return `<div class="ev-corr ${ok?"bon":"faux"} ex-cq"><p class="petit"><b>Question ${k}</b> · ${ETOILES[qq.et]} · ${fmtDur(q.t)}</p><div class="question">${typo(qq.q)}</div>
<p>${ok?"✅":"❌"} Ta réponse : <b>${q.a===null?"aucune":typo(esc(q.a))}</b>${ok?"":`<br>Bonne réponse : <b>${typo(esc(affRep(qq)))}${qq.unite?"\u00A0"+esc(qq.unite):""}</b>`}</p>${qq.expl?`<p class="ev-expl">${typo(qq.expl)}</p>`:""}</div>`;}).join("")}</details>`).join("")}</div>
<div class="carte"><h3>${typo("Exporter")}</h3><div class="grille2"><button class="gros-btn secondaire" id="spdf">📄 Sujet PDF</button><button class="gros-btn secondaire" id="sdoc">📝 Sujet Word</button></div><div class="grille2"><button class="gros-btn secondaire" id="cpdf">✅ Corrigé PDF</button><button class="gros-btn secondaire" id="cdoc">✅ Corrigé Word</button></div></div>
<div class="grille2"><button class="gros-btn primaire" data-go="#/examen-nouveau">🎓 ${typo("Nouvel examen")}</button><button class="gros-btn secondaire" data-go="#/examens">📈 ${typo("Historique")}</button></div>`;
  const E=deserE({titre:R.titre,court:R.court,min:R.min,sur:R.sur,src:R.src,calc:R.calc,exos:R.exos.map(x=>({part:x.part,t:x.t,pts:x.pts,qs:x.qs}))});
  [["spdf","pdf",false],["sdoc","docx",false],["cpdf","pdf",true],["cdoc","docx",true]].forEach(([i,f,c])=>{$("#"+i).onclick=e=>exporterExamen(e.currentTarget,E,f,c);});
  if(F.preparerPDF)F.preparerPDF().catch(()=>{});}
/* ── export : on réutilise la mise en page des évaluations de l'outil, avec un titre par exercice ── */
function exporterExamen(btn,E,fmt,corrige){const qs=[];E.exos.forEach((x,j)=>x.qs.forEach((q,i)=>qs.push(Object.assign({},q,{pts:null,entete:i?null:`Exercice ${j+1} · ${x.t.replace(/<[^>]+>/g,"")} (${virg(x.pts)} point${x.pts>1?"s":""})`,partie:i||!x.part||(j&&E.exos[j-1].part===x.part)?null:x.part}))));
  const E2={type:"outil",titre:E.titre,qs,bandeau:" · examen blanc",titreExport:"Examen blanc · "+E.titre.replace(/<[^>]+>/g,"")+(corrige?" · corrigé":""),infoExport:`${qs.length} questions · ${E.exos.length} exercices · barème sur ${E.sur}${E.sur!==20?" (ramené sur 20)":""} · durée ${fmtMin(E.min)}${E.calc?" · "+E.calc:""}`};
  return exporterEval(btn,E2,fmt,corrige);}
/* points d'examen dans les graphiques par compétence */
function pointsExamens(cid){const out=[];S.examens.forEach(R=>{let pts=0,sur=0,dur=0;R.exos.forEach(x=>{const W=x.qs.reduce((t,q)=>{const qq=deserQ(q);return t+POIDS[qq.et];},0);x.qs.forEach(q=>{const qq=deserQ(q);if(qq.comp===cid&&!qq.perdu){const p=x.pts*POIDS[qq.et]/W;sur+=p;if(q.e===2)pts+=p;dur+=q.t;}});});if(sur)out.push({d:R.d,note:Math.round(pts/sur*200)/10,dur,type:"outil"});});return out;}
/* ───────── 📝 copies rédigées (format bac) ─────────
   Exercices à réponse rédigée : la copie s'écrit au clavier (avec un clavier de symboles) ou sur papier (photos gardées sur l'appareil).
   Correction par critères observables, corrigé modèle à côté ; note calculée à partir des critères cochés.
   Option : une consigne prête à coller dans une IA, dont la réponse (format imposé) pré-coche les critères. Rien n'est envoyé par l'appli. */
S.copies=S.copies||[];
const RED=()=>C.redige||[];
/* vecteurs « AB→ » : flèche au-dessus à l'affichage (le texte brut garde « AB→ ») */
const tv=h=>typo(h).replace(/(<i>[a-z]<\/i>|\b[A-ZΩ]{1,2}|Ω[A-Z]?|\b[a-z](?=→))→/g,(m,x)=>`<span class="vec">${x}</span>`);
const redDe=id=>RED().find(r=>r.id===id);
const MATR={maths:"Mathématiques",pc:"Physique-chimie",svt:"SVT"};
const sommeQ=r=>r.questions.reduce((t,q)=>t+q.pts,0);
/* photos : IndexedDB (trop lourdes pour le stockage local) */
const PH={db:null,
  ouvrir(){return this.db||(this.db=new Promise((ok,ko)=>{const r=indexedDB.open("lettres-copies",1);r.onupgradeneeded=()=>r.result.createObjectStore("photos");r.onsuccess=()=>ok(r.result);r.onerror=()=>ko(r.error);}));},
  async op(m,...a){const db=await this.ouvrir();return new Promise((ok,ko)=>{const t=db.transaction("photos",m==="get"?"readonly":"readwrite");const q=t.objectStore("photos")[m](...a);q.onsuccess=()=>ok(q.result);q.onerror=()=>ko(q.error);});},
  mettre(k,v){return this.op("put",v,k);},lire(k){return this.op("get",k);},ote(k){return this.op("delete",k);}};
async function photoCopie(f){const im=await chargerImg(URL.createObjectURL(f));const m=1700,k=Math.min(1,m/Math.max(im.width,im.height));const cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);return cv.toDataURL("image/jpeg",.72);}
/* formats d'épreuve rédigée */
const FMTR={
  "r-ant":{nom:"Épreuve anticipée de maths · partie 2 rédigée",court:"Anticipée · partie 2",min:85,tir:[{mat:"maths",niv:"Première",n:3,themesDiff:1}],
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026) : l'épreuve dure 2 heures sans calculatrice ; la partie 2 (deux ou trois exercices indépendants) compte pour 14 points. Ici, seule la partie 2 est simulée, en 1 h 25 conseillée (la partie 1 se travaille dans l'examen blanc « Anticipée de maths ») ; la note est ramenée sur 20."},
  "r-spe":{nom:"Spécialité mathématiques · Terminale, épreuve rédigée",court:"Spé maths Tle · rédigée",min:240,tir:[{mat:"maths",niv:"Terminale",n:4,themesDiff:1}],
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026) : 4 heures, exercices indépendants, sur 20. Le nombre de points par exercice est celui de nos sujets ; la note est ramenée sur 20."},
  "r-pc":{nom:"Physique-chimie · Terminale, partie écrite rédigée",court:"PC Tle · rédigée",min:210,tir:[{mat:"pc",niv:"Terminale",n:3,themesDiff:1}],
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026) : partie écrite de 3 h 30, trois exercices indépendants, sur 20 (80 % de la note). La partie pratique (ECE) n'est pas simulée ; la note est ramenée sur 20."},
  "r-svt":{nom:"SVT · Terminale, partie écrite rédigée",court:"SVT Tle · rédigée",min:210,tir:[{mat:"svt",niv:"Terminale",n:1,ex:1},{mat:"svt",niv:"Terminale",n:1,ex:2}],
    src:"Note de service du 11 septembre 2026 (BO spécial n° 4 du 17 septembre 2026) : partie écrite de 3 h 30, exercice 1 sur 6 points, exercice 2 sur 7 points, plus 2 points de maîtrise de la langue ; l'ECE compte pour 5 points. Ici, les 13 points des deux exercices sont ramenés sur 20 ; la langue et l'ECE ne sont pas simulées."},
  "r-pc1":{nom:"Physique-chimie · Première, devoir rédigé",court:"PC 1re · rédigé",min:90,tir:[{mat:"pc",niv:"Première",n:2,themesDiff:0}],
    src:"Format maison, pas un format officiel : deux exercices rédigés de Première, comme un devoir surveillé de 1 h 30."},
  "r-svt1":{nom:"SVT · Première, devoir rédigé",court:"SVT 1re · rédigé",min:120,tir:[{mat:"svt",niv:"Première",n:1,ex:1},{mat:"svt",niv:"Première",n:1,ex:2}],
    src:"Format maison inspiré de l'épreuve de Terminale : un exercice de mobilisation des connaissances et un exercice à partir de documents, en 2 heures."}};
const estEx=(r,n)=>new RegExp("^Exercice "+n).test(r.type||"");
function composerRedige(fk){const F2=FMTR[fk];const pris=[];const rec=new Set(S.copies.slice(-6).flatMap(c=>c.rids));
  for(const T of F2.tir){let pool=RED().filter(r=>r.mat===T.mat&&r.niveau===T.niv&&(!T.ex||estEx(r,T.ex))&&!pris.includes(r));
    for(let i=0;i<T.n;i++){let p=pool.filter(r=>!(T.themesDiff&&pris.some(x=>x.theme===r.theme)));if(!p.length)p=pool;const frais=p.filter(r=>!rec.has(r.id));const r=U.P(frais.length?frais:p);if(!r)break;pris.push(r);pool=pool.filter(x=>x!==r);}}
  return pris.length?pris.map(r=>r.id):null;}
/* ── texte brut (IA, lecture) ── */
function brut(h){const d=document.createElement("div");d.innerHTML=String(h).replace(/<span class="frac"><i>([\s\S]*?)<\/i><i>([\s\S]*?)<\/i><\/span>/g,"($1)/($2)").replace(/<sup>([\s\S]*?)<\/sup>/g,"^($1)").replace(/<sub>([\s\S]*?)<\/sub>/g,"_$1");
  d.querySelectorAll("figure").forEach(f=>{const s=f.querySelector("svg");const cap=f.querySelector("figcaption");f.replaceWith(document.createTextNode(`\n[${cap?cap.textContent.trim():"Figure"}${s&&s.getAttribute("aria-label")?" : "+s.getAttribute("aria-label"):""}]\n`));});
  d.querySelectorAll("svg").forEach(s=>s.replaceWith(document.createTextNode(s.getAttribute("aria-label")?`[Figure : ${s.getAttribute("aria-label")}]`:"")));
  d.querySelectorAll("tr").forEach(tr=>{tr.replaceWith(document.createTextNode("\n| "+[...tr.children].map(c=>c.textContent.trim()).join(" | ")+" |"));});
  d.querySelectorAll("p,li,div,table,h3,h4,br").forEach(e=>e.after(document.createTextNode("\n")));
  return d.textContent.replace(/\u202F|\u00A0/g," ").replace(/[ \t]+/g," ").replace(/\n\s*\n+/g,"\n").trim();}
/* ── liste ── */
let FILTRE_R={mat:"maths",niv:"Première"};
function copies(){cadre("Copies rédigées",true);const ec=S.copieEnCours;
  const L=RED().filter(r=>r.mat===FILTRE_R.mat&&r.niveau===FILTRE_R.niv);const H=S.copies.slice().reverse();
  main.innerHTML=`${ec?blocCopieEnCours():""}<div class="carte ev-tete ev-outil"><span class="ev-badge ev-outil">📝 Copie rédigée · outil</span><h2>${typo("Copies rédigées, format bac")}</h2>
<p>${typo("Des exercices où l'on rédige tout, comme le jour J : démonstrations, calculs justifiés, textes argumentés, exploitation de documents. Tu écris au clavier ou sur une feuille, puis tu te corriges critère par critère avec le corrigé modèle à côté : ta note se calcule toute seule.")}</p>
<p class="petit">${typo("🔒 Ta copie et ses photos restent sur cet appareil. Pour un deuxième regard, l'appli prépare une consigne à coller dans une IA ou à envoyer à un adulte : rien ne part sans toi.")}</p></div>
<div class="carte"><h3 style="margin-top:0">🎓 ${typo("Épreuve complète rédigée")}</h3><p class="petit">${typo("Plusieurs exercices tirés au sort, un seul chrono, la copie rendue à la fin du temps.")}</p>
<div class="ex-fmts">${Object.entries(FMTR).map(([k,f])=>`<button class="ev-ligne ev-outil" data-fmtr="${k}"><span class="emo" aria-hidden="true">🎓</span><span class="txt"><b>${typo(f.nom)}</b><small>${fmtMin(f.min)}</small></span></button>`).join("")}</div></div>
<div class="carte"><h3 style="margin-top:0">📝 ${typo("Un exercice à la fois")}</h3>
<div class="ev-onglets" style="margin-bottom:8px" role="tablist">${Object.entries(MATR).map(([k,n])=>`<button role="tab" data-fm="${k}" aria-selected="${FILTRE_R.mat===k}" class="ev-onglet ev-outil${FILTRE_R.mat===k?" actif":""}">${n}</button>`).join("")}</div>
<div class="ev-onglets" style="margin-bottom:8px" role="tablist">${["Première","Terminale"].map(n=>`<button role="tab" data-fn="${n}" aria-selected="${FILTRE_R.niv===n}" class="ev-onglet ev-outil${FILTRE_R.niv===n?" actif":""}">${n}</button>`).join("")}</div>
${L.length?L.map(r=>{const fait=S.copies.filter(c=>c.rids.length===1&&c.rids[0]===r.id&&c.n20!=null);const der=fait[fait.length-1];return `<button class="ev-ligne ev-outil" data-go="#/copie/${r.id}"><span class="emo" aria-hidden="true">📝</span><span class="txt"><b>${typo(esc(r.titre))}</b><small>${typo(r.type?r.type+" · ":"")}${typo(r.theme)} · ${virg(r.pts)} pts · ${fmtMin(r.min)} · ${typo(r.calc)}</small></span>${der?`<b class="ex-note">${virg(der.n20)}/20</b>`:""}</button>`;}).join(""):`<p class="vide-msg">${typo("Pas encore de sujet ici.")}</p>`}</div>
<div class="carte"><h3>📈 ${typo("Mes copies")}</h3>${graphe(S.copies.filter(c=>c.n20!=null).map(c=>({d:c.d,note:c.n20,dur:c.dur,type:"outil"})),{label:"Évolution des notes de copies rédigées"})}
${H.length?H.map(c=>`<button class="ev-ligne ev-outil" data-go="#/copie-corr/${c.id}"><span class="emo" aria-hidden="true">${c.fmt?"🎓":"📝"}</span><span class="txt"><b>${typo(esc(c.titre))}</b><small>${new Date(c.d).toLocaleDateString("fr-FR")} · ${c.mode==="papier"?"sur papier":"au clavier"}${c.dur?" · "+fmtDur(c.dur):""}${c.n20==null?" · à corriger":""}</small></span>${c.n20!=null?`<b class="ex-note">${virg(c.n20)}/20</b>`:`<b class="ex-note">✍️</b>`}</button>`).join(""):""}</div>`;
  main.querySelectorAll("[data-fm]").forEach(b=>b.onclick=()=>{FILTRE_R.mat=b.dataset.fm;copies();});
  main.querySelectorAll("[data-fn]").forEach(b=>b.onclick=()=>{FILTRE_R.niv=b.dataset.fn;copies();});
  main.querySelectorAll("[data-fmtr]").forEach(b=>b.onclick=()=>aller("#/epreuve-r/"+b.dataset.fmtr));}
function blocCopieEnCours(){const ec=S.copieEnCours;return `<div class="carte ex-encours"><b>✍️ ${typo("Copie en cours")}</b><p class="petit">${typo(esc(ec.titre))}${ec.min?" · "+(ec.pause?"en pause":"il reste "+fmtMin(Math.ceil(resteEx(ec)/60e3))):""}</p><p style="margin:6px 0 0"><button class="gros-btn primaire" data-go="#/copie-ecrire">${typo("Reprendre ma copie")}</button></p></div>`;}
/* ── sujet (un exercice ou une épreuve) ── */
const htmlExo=(r,j,avecCorr)=>`<div class="red-exo"><h3>${typo((j!=null?"Exercice "+(j+1)+" · ":"")+esc(r.titre))} <small class="petit">(${virg(r.pts)} points)</small></h3>${r.type?`<p class="petit">${typo(r.type)}</p>`:""}<div class="red-enonce">${tv(r.enonce)}</div>${r.questions.map((q,i)=>`<div class="red-q">${tv(q.q)}<p class="petit">${virg(q.pts)} pt${q.pts>=2?"s":""}</p>${avecCorr?`<div class="ev-expl">${tv(q.corrige)}</div>`:""}</div>`).join("")}</div>`;
function sujetCopie(rids,fk){const R=rids.map(redDe).filter(Boolean);if(!R.length)return aller("#/copies");const F2=fk?FMTR[fk]:null;const r0=R[0];
  const min=F2?F2.min:r0.min,sur=R.reduce((t,r)=>t+r.pts,0),titre=F2?F2.nom:r0.titre;cadre(F2?"Épreuve rédigée":"Copie rédigée",true);
  main.innerHTML=`${S.copieEnCours?blocCopieEnCours():""}<div class="carte ev-tete ev-outil"><span class="ev-badge ev-outil">📝 ${F2?"Épreuve rédigée":"Copie rédigée"} · outil</span><h2>${typo(esc(titre))}</h2>
<p class="petit">${typo(`${R.length>1?R.length+" exercices · ":""}${virg(sur)} points${sur!==20?" (ramenés sur 20)":""} · ${F2?"durée":"durée conseillée"} ${fmtMin(min)} · ${R.map(r=>r.calc).filter((v,i,a)=>a.indexOf(v)===i).join(" / ")}`)}</p>${F2?`<p class="petit">${typo(F2.src)}</p>`:`<p class="petit">${typo(r0.source||"")}</p>`}
<p><b>${typo("Comment rédiger ta copie ?")}</b></p><div class="grille2"><button class="gros-btn primaire" data-mode="clavier">⌨️ ${typo("Au clavier")}</button><button class="gros-btn secondaire" data-mode="papier">📄 ${typo("Sur papier, puis photos")}</button></div>
${F2?`<p class="petit">${typo("Un seul compte à rebours ; pause seulement avec le code parent ; la copie est rendue à la fin du temps.")}</p>`:`<label class="ligne-sauv"><span>${typo("⏱️ Avec un chrono (durée conseillée)")}</span><input type="checkbox" id="avecChr"></label>`}
<div class="grille2"><button class="gros-btn secondaire" id="spdf">📄 ${typo("Sujet en PDF")}</button><button class="gros-btn secondaire" id="sdoc">📝 ${typo("Sujet en Word")}</button></div>
${F2?`<p style="text-align:center"><button class="lien-btn" id="autreR">🔁 ${typo("Tirer un autre sujet")}</button></p>`:""}</div>
<div class="carte">${R.map((r,j)=>htmlExo(r,R.length>1?j:null,false)).join("")}</div>`;
  const D={rids,fk,titre,min,sur};
  $("#spdf").onclick=e=>exporterCopie(e.currentTarget,D,"pdf",false);$("#sdoc").onclick=e=>exporterCopie(e.currentTarget,D,"docx",false);
  if($("#autreR"))$("#autreR").onclick=()=>{const n=composerRedige(fk);if(n){S.copiePrete={fk,rids:n};sauver();sujetCopie(n,fk);}};
  main.querySelectorAll("[data-mode]").forEach(b=>b.onclick=()=>{if(S.copieEnCours&&!confirm(typo("Une autre copie est en cours. L'abandonner pour commencer celle-ci ?")))return;
    const chr=F2||($("#avecChr")&&$("#avecChr").checked);
    S.copieEnCours={id:"cp"+Date.now().toString(36),rids,fk:fk||null,titre,mode:b.dataset.mode,rep:R.map(r=>r.questions.map(()=>"")),photos:[],t0:Date.now(),min:chr?min:0,pauses:0,pause:0,sur};delete S.copiePrete;sauver();aller("#/copie-ecrire");});}
function epreuveR(fk){if(!FMTR[fk])return aller("#/copies");let P=S.copiePrete;if(!P||P.fk!==fk){const n=composerRedige(fk);if(!n){cadre("Épreuve rédigée",true);main.innerHTML=`<p class="vide-msg">${typo("Pas assez de sujets pour composer cette épreuve.")}</p>`;return;}P=S.copiePrete={fk,rids:n};sauver();}sujetCopie(P.rids,fk);}
/* ── écrire ── */
const TOUCHES=["²","³","ⁿ","√","π","×","÷","−","±","≤","≥","≠","≈","∈","ℝ","∞","→","⇔","⇒","Δ","′","∫","Σ","ln","e^","⁻¹","₂","₃","⁺","⁻","°","µ","λ","θ"];
function copieExpire(){const ec=S.copieEnCours;return !!(ec&&ec.min&&!ec.pause&&resteEx(ec)<=0);}
function copieEcrire(){const ec=S.copieEnCours;if(!ec)return aller("#/copies");if(copieExpire())return rendreCopie(true);const R=ec.rids.map(redDe);if(R.some(r=>!r)){delete S.copieEnCours;sauver();toast("Ce sujet a été retiré.");return aller("#/copies");}
  cadre(ec.fk?"Épreuve rédigée":"Ma copie",true);let champ=null;
  const zoneQ=(r,j,q,i)=>`<div class="red-q">${tv(q.q)}<p class="petit">${virg(q.pts)} pt${q.pts>=2?"s":""}</p>${ec.mode==="clavier"?`<textarea class="red-rep" data-j="${j}" data-i="${i}" rows="5" aria-label="Ma réponse, exercice ${j+1}, question ${i+1}" spellcheck="true" lang="fr">${esc(ec.rep[j][i]||"")}</textarea>`:""}</div>`;
  main.innerHTML=`<div class="carte ex-chrono-barre"><b>✍️ ${typo(esc(ec.titre))}</b> ${ec.min?`<span id="resteC" class="ex-reste" aria-live="off"></span> <button class="lien-btn" id="pauseC">${ec.pause?"▶️ Reprendre":"⏸️ Pause"}</button>`:`<span class="petit" id="tpsC"></span>`}</div>
${ec.pause?`<div class="carte"><p>${typo("Épreuve en pause.")}</p></div>`:`${ec.mode==="papier"?`<div class="carte"><p>${typo("Rédige sur ta feuille : numérote bien chaque exercice et chaque question. Quand tu as fini, photographie chaque page, à plat et bien éclairée.")}</p>
<label class="gros-btn photo" for="pimg" style="cursor:pointer">📸 ${typo("Photographier une page")}</label><input id="pimg" type="file" accept="image/*" capture="environment" hidden><p style="text-align:center"><button class="lien-btn" id="pgal">${typo("ou choisir des images")}</button></p><div id="pmini" class="red-minis"></div></div>`:""}
${R.map((r,j)=>`<div class="carte red-exo"><h3>${typo((R.length>1?"Exercice "+(j+1)+" · ":"")+esc(r.titre))} <small class="petit">(${virg(r.pts)} points)</small></h3><div class="red-enonce">${tv(r.enonce)}</div>${r.questions.map((q,i)=>zoneQ(r,j,q,i)).join("")}</div>`).join("")}
${ec.mode==="clavier"?`<div class="red-clavier" id="clav" role="toolbar" aria-label="Symboles">${TOUCHES.map(t=>`<button type="button" data-t="${esc(t)}">${t}</button>`).join("")}</div>`:""}
<p><button class="gros-btn primaire" id="rendreC">${typo("Rendre ma copie et la corriger")}</button></p><p style="text-align:center"><button class="lien-btn" id="abandC">${typo("Abandonner cette copie")}</button></p>`}`;
  const tick=()=>{if(!S.copieEnCours)return clearInterval(window._cpt);if(ec.min){const s=Math.ceil(resteEx(ec)/1000);const e=$("#resteC");if(e)e.textContent=ec.pause?"en pause":"⏳ "+(s>=3600?Math.floor(s/3600)+" h "+String(Math.floor(s%3600/60)).padStart(2,"0"):Math.floor(s/60)+" min "+String(s%60).padStart(2,"0"));if(!ec.pause&&s<=0){clearInterval(window._cpt);sauver();toast("Temps écoulé : la copie est rendue.");rendreCopie(true);}}else{const e=$("#tpsC");if(e)e.textContent="⏱️ "+fmtDur(Math.round((Date.now()-ec.t0)/1000));}};
  clearInterval(window._cpt);window._cpt=setInterval(tick,1000);tick();
  if($("#pauseC"))$("#pauseC").onclick=async()=>{if(ec.pause){ec.pauses+=Date.now()-ec.pause;ec.pause=0;sauver();return copieEcrire();}if(!pinOk())return toast("Pas de code parent : la pause n'est pas possible.");if(await demanderPin("Code parent pour mettre en pause")){ec.pause=Date.now();sauver();copieEcrire();}};
  if(ec.pause)return;
  main.querySelectorAll(".red-rep").forEach(t=>{t.oninput=()=>{ec.rep[+t.dataset.j][+t.dataset.i]=t.value;clearTimeout(t._s);t._s=setTimeout(sauver,400);};t.onfocus=()=>{champ=t;};});
  if($("#clav"))$("#clav").onmousedown=e=>e.preventDefault();
  main.querySelectorAll("[data-t]").forEach(b=>b.onclick=()=>{const t=champ||main.querySelector(".red-rep");if(!t)return;const v=b.dataset.t,a=t.selectionStart??t.value.length,z=t.selectionEnd??a;t.value=t.value.slice(0,a)+v+t.value.slice(z);t.selectionStart=t.selectionEnd=a+v.length;t.focus();t.oninput();});
  const minis=async()=>{const z=$("#pmini");if(!z)return;z.innerHTML="";for(const [n,k] of ec.photos.entries()){const u=await PH.lire(k).catch(()=>null);if(!u)continue;const d=document.createElement("div");d.className="red-mini";d.innerHTML=`<img src="${u}" alt="Page ${n+1}"><button class="lien-btn" data-x="${n}">✕ Retirer</button>`;z.appendChild(d);}
    z.querySelectorAll("[data-x]").forEach(b=>b.onclick=async()=>{const k=ec.photos.splice(+b.dataset.x,1)[0];await PH.ote(k).catch(()=>{});sauver();minis();});};
  if($("#pimg")){const inp=$("#pimg");$("#pgal").onclick=()=>{inp.removeAttribute("capture");inp.multiple=true;inp.click();inp.setAttribute("capture","environment");inp.multiple=false;};
    inp.onchange=async e=>{for(const f of [...e.target.files]){try{const u=await photoCopie(f);const k=ec.id+"-"+Date.now().toString(36)+Math.random().toString(36).slice(2,5);await PH.mettre(k,u);ec.photos.push(k);sauver();}catch(er){toast("La photo n'a pas pu être enregistrée.");}}inp.value="";minis();};minis();}
  $("#rendreC").onclick=()=>{if(ec.mode==="papier"&&!ec.photos.length&&!confirm(typo("Aucune photo de ta copie. La corriger quand même, en regardant ta feuille ?")))return;
    if(ec.mode==="clavier"){const v=ec.rep.flat().filter(x=>!x.trim()).length;if(!confirm(v?`${v} question${v>1?"s":""} sans réponse. Rendre ta copie quand même ?`:"Rendre ta copie ? Tu ne pourras plus la modifier."))return;}rendreCopie(false);};
  $("#abandC").onclick=async()=>{if(!confirm(typo("Abandonner cette copie ? Ce que tu as écrit sera effacé.")))return;for(const k of ec.photos)await PH.ote(k).catch(()=>{});delete S.copieEnCours;sauver();clearInterval(window._cpt);aller("#/copies");};}
function rendreCopie(auto){const ec=S.copieEnCours;if(!ec)return;clearInterval(window._cpt);const fin=ec.min?Math.min(Date.now(),finEx(ec)):Date.now();
  const R=ec.rids.map(redDe);const c={id:ec.id,rids:ec.rids,fk:ec.fk,fmt:ec.fk,titre:ec.titre,mode:ec.mode,rep:ec.rep,photos:ec.photos,d:Date.now(),dur:Math.round((fin-ec.t0-ec.pauses)/1000),min:ec.min||null,auto:!!auto,sur:ec.sur,
    crit:R.map(r=>r.questions.map(q=>q.criteres.map(()=>false))),n20:null,ia:""};
  S.copies.push(c);S.copies=S.copies.slice(-80);delete S.copieEnCours;sauver();aller("#/copie-corr/"+c.id);}
/* ── corriger ── */
const ptsCopie=c=>{let t=0;c.rids.forEach((id,j)=>{const r=redDe(id);if(!r)return;r.questions.forEach((q,i)=>q.criteres.forEach((k,n)=>{if(c.crit[j]&&c.crit[j][i]&&c.crit[j][i][n])t+=k[1];}));});return Math.round(t*100)/100;};
const surCopie=c=>c.rids.reduce((t,id)=>{const r=redDe(id);return t+(r?r.pts:0);},0);
function promptIA(c){const R=c.rids.map(redDe).filter(Boolean);let s=`Tu es correcteur ou correctrice du baccalauréat français (voie générale). Corrige avec bienveillance mais sans indulgence la copie d'une élève, en appliquant STRICTEMENT le barème par critères ci-dessous. Un critère est « oui » seulement s'il est clairement satisfait dans la copie (le résultat seul, sans la justification demandée, ne suffit pas). Le corrigé modèle sert de référence : une autre méthode juste et rigoureuse vaut autant.\n\n`;
  R.forEach((r,j)=>{s+=`=== EXERCICE ${j+1} : ${r.titre} (${virg(r.pts)} points${r.type?", "+r.type:""}) ===\nÉNONCÉ :\n${brut(r.enonce)}\n\n`;r.questions.forEach((q,i)=>{s+=`--- Question ${j+1}.${i+1} (${virg(q.pts)} pt) ---\n${brut(q.q)}\nCORRIGÉ MODÈLE :\n${brut(q.corrige)}\nBARÈME :\n${q.criteres.map((k,n)=>`E${j+1}-Q${i+1}-C${n+1} (${virg(k[1])} pt) : ${k[0]}`).join("\n")}\n`;
    s+=c.mode==="clavier"?`COPIE DE L'ÉLÈVE :\n${(c.rep[j]&&c.rep[j][i]||"").trim()||"(pas de réponse)"}\n\n`:"\n";});});
  if(c.mode!=="clavier")s+=`La copie de l'élève est manuscrite : elle est dans les photos jointes (${c.photos.length} page${c.photos.length>1?"s":""}). Si un passage est illisible, dis-le et ne l'invente pas.\n\n`;
  s+=`RÉPONDS EXACTEMENT DANS CE FORMAT :\n1) Une ligne par critère, dans l'ordre, sous la forme « E1-Q1-C1 : oui » ou « E1-Q1-C1 : non », suivie d'un tiret et d'une justification courte.\n2) Puis « NOTE : x / ${virg(surCopie(c))} ».\n3) Puis trois conseils précis pour progresser, à partir des erreurs de la copie.`;return s;}
function lireIA(c,txt){let n=0;const re=/E(\d+)\s*-\s*Q(\d+)\s*-\s*C(\d+)\s*[:=]\s*\**\s*(oui|non)/gi;let m;while((m=re.exec(txt))){const j=+m[1]-1,i=+m[2]-1,k=+m[3]-1;if(c.crit[j]&&c.crit[j][i]&&k<c.crit[j][i].length){c.crit[j][i][k]=/oui/i.test(m[4]);n++;}}return n;}
async function photosDe(c){const out=[];for(const k of c.photos||[]){const u=await PH.lire(k).catch(()=>null);if(u)out.push(u);}return out;}
function copieCorr(id){const c=S.copies.find(x=>x.id===id);if(!c)return aller("#/copies");const R=c.rids.map(redDe);cadre("Corriger ma copie",true);
  if(R.some(r=>!r)){main.innerHTML=`<div class="carte"><p>${typo("Un des sujets de cette copie a été retiré ou corrigé depuis. La note enregistrée est gardée"+(c.n20!=null?" : "+virg(c.n20)+"/20.":"."))}</p></div>`;return;}
  const sur=surCopie(c);
  const aff=()=>{const t=ptsCopie(c);main.innerHTML=`<div class="carte ev-tete ev-outil"><span class="ev-badge ev-outil">📝 ${c.fk?"Épreuve rédigée":"Copie rédigée"} · outil</span><h2>${typo(esc(c.titre))}</h2>
<p class="petit">${new Date(c.d).toLocaleDateString("fr-FR")} · ${c.mode==="papier"?"sur papier":"au clavier"}${c.dur?" · "+fmtDur(c.dur)+(c.min?" sur "+fmtMin(c.min):""):""}${c.auto?" · rendue à la fin du temps":""}</p>
<p>${typo("Pour chaque question, lis le corrigé modèle, puis coche seulement les critères vraiment présents dans ta copie. Une autre méthode juste compte aussi. Sois honnête : c'est ce qui te fera progresser.")}</p>
<p class="ex-note-grand" aria-live="polite"><b id="totC">${virg(t)}</b> / ${virg(sur)}${sur!==20?` · <b>${virg(Math.round(t/sur*200)/10)}</b>/20`:""}</p></div>
<div class="carte" id="photosC" hidden><h3 style="margin-top:0">📷 ${typo("Ma copie")}</h3><div class="red-minis" id="pmini2"></div></div>
${R.map((r,j)=>`<div class="carte red-exo"><details${R.length===1?" open":""}><summary><b>${typo((R.length>1?"Exercice "+(j+1)+" · ":"")+esc(r.titre))}</b> · <span data-sx="${j}">${virg(r.questions.reduce((s,q,i)=>s+q.criteres.reduce((u,k,n)=>u+(c.crit[j][i][n]?k[1]:0),0),0))}</span> / ${virg(r.pts)}</summary>
<div class="red-enonce">${tv(r.enonce)}</div>${r.questions.map((q,i)=>`<div class="red-q">${tv(q.q)}
${c.mode==="clavier"?`<div class="red-copie"><b>${typo("Ma réponse :")}</b><div>${esc((c.rep[j][i]||"").trim()||"(pas de réponse)").replace(/\n/g,"<br>")}</div></div>`:""}
<details class="red-corrige"><summary>${typo("Voir le corrigé modèle")}</summary><div class="ev-expl">${tv(q.corrige)}</div></details>
<fieldset class="red-crit"><legend>${typo("Barème")} · ${virg(q.pts)} pt${q.pts>=2?"s":""}</legend>${q.criteres.map((k,n)=>`<label><input type="checkbox" data-c="${j}.${i}.${n}" ${c.crit[j][i][n]?"checked":""}><span>${tv(k[0])}</span><b>${virg(k[1])}</b></label>`).join("")}</fieldset></div>`).join("")}</details></div>`).join("")}
<div class="carte"><h3 style="margin-top:0">🤖 ${typo("Un deuxième regard")}</h3><p class="petit">${typo("L'appli prépare une consigne complète : sujet, corrigé, barème"+(c.mode==="clavier"?" et ta copie":"")+". Colle-la dans l'IA de ton choix"+(c.mode==="clavier"?"":", avec les photos de ta copie")+", puis colle sa réponse ici : les critères se cochent tout seuls, et tu vérifies. Une IA peut se tromper : le corrigé modèle fait foi.")}</p>
<div class="grille2"><button class="gros-btn secondaire" id="cpIA">📋 ${typo("Copier la consigne")}</button><button class="gros-btn secondaire" id="parta">📤 ${typo(c.mode==="clavier"?"Partager la consigne":"Partager consigne et photos")}</button></div>
<textarea id="repIA" rows="4" placeholder="${typo("Colle ici la réponse de l'IA")}" aria-label="Réponse de l'IA">${esc(c.ia||"")}</textarea><p><button class="gros-btn secondaire" id="lisIA">${typo("Pré-cocher avec cette réponse")}</button></p></div>
<div class="grille2"><button class="gros-btn secondaire" id="cpdf">📄 ${typo("Corrigé et barème en PDF")}</button><button class="gros-btn secondaire" id="cdoc">📝 ${typo("Corrigé et barème en Word")}</button></div>
<p><button class="gros-btn primaire" id="valC">${typo(c.n20==null?"Enregistrer ma note":"Mettre à jour ma note")}</button></p>${c.n20!=null?blocDiagCopie(c):""}`;
    main.querySelectorAll("[data-c]").forEach(b=>b.onchange=()=>{const [j,i,n]=b.dataset.c.split(".").map(Number);c.crit[j][i][n]=b.checked;sauver();const t2=ptsCopie(c);$("#totC").textContent=virg(t2);const sx=main.querySelector(`[data-sx="${j}"]`);if(sx)sx.textContent=virg(R[j].questions.reduce((s,q,ii)=>s+q.criteres.reduce((u,k,nn)=>u+(c.crit[j][ii][nn]?k[1]:0),0),0));aff2();});
    const aff2=()=>{const t2=ptsCopie(c);const e=main.querySelector(".ex-note-grand");if(e)e.innerHTML=`<b id="totC">${virg(t2)}</b> / ${virg(sur)}${sur!==20?` · <b>${virg(Math.round(t2/sur*200)/10)}</b>/20`:""}`;};
    $("#cpIA").onclick=async()=>{const p=promptIA(c);try{await navigator.clipboard.writeText(p);toast("Consigne copiée.");}catch(e){const t=$("#repIA");const v=t.value;t.value=p;t.select();try{document.execCommand("copy");toast("Consigne copiée.");}catch(e2){toast("Copie impossible sur cet appareil.");}t.value=v;}};
    $("#parta").onclick=async()=>{const p=promptIA(c);try{const files=[];if(c.mode!=="clavier"){const ph=await photosDe(c);ph.forEach((u,n)=>files.push(new File([dataVersU8(u)],`copie-page-${n+1}.jpg`,{type:"image/jpeg"})));}
      const data={title:"Copie à corriger",text:p};if(files.length&&navigator.canShare&&navigator.canShare({files}))data.files=files;if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(p);toast("Partage indisponible : consigne copiée.");}}catch(e){if(e&&e.name!=="AbortError")toast("Le partage n'a pas abouti.");}};
    $("#lisIA").onclick=()=>{const v=$("#repIA").value;c.ia=v;const n=lireIA(c,v);sauver();if(!n)return toast("Aucun critère reconnu : vérifie que la réponse suit le format « E1-Q1-C1 : oui ».");const y=scrollY;aff();scrollTo(0,y);toast(`${n} critère${n>1?"s":""} pré-coché${n>1?"s":""} : vérifie-les.`);};
    $("#repIA").oninput=e=>{c.ia=e.target.value;clearTimeout(e.target._s);e.target._s=setTimeout(sauver,500);};
    $("#cpdf").onclick=e=>exporterCopie(e.currentTarget,{rids:c.rids,fk:c.fk,titre:c.titre,min:c.min||R[0].min,sur},"pdf",true);
    $("#cdoc").onclick=e=>exporterCopie(e.currentTarget,{rids:c.rids,fk:c.fk,titre:c.titre,min:c.min||R[0].min,sur},"docx",true);
    $("#valC").onclick=()=>validerCopie(c);
    if(c.photos&&c.photos.length)photosDe(c).then(ph=>{if(!ph.length)return;$("#photosC").hidden=false;$("#pmini2").innerHTML=ph.map((u,n)=>`<a href="${u}" target="_blank" rel="noopener" class="red-mini"><img src="${u}" alt="Page ${n+1} de ma copie"></a>`).join("");});};
  aff();}
function validerCopie(c){const prem=c.n20==null;const sur=surCopie(c),t=ptsCopie(c);c.n20=Math.round(t/sur*200)/10;c.obt=t;c.sur=sur;
  if(prem){const gain=Math.round(c.n20)*5;S.xp+=gain;marquerJour();S.sessions.push({d:Date.now(),t:"📝 Copie rédigée · "+c.titre,bons:Math.round(t*4),nb:Math.round(sur*4),dur:c.dur||0,g:gain});S.sessions=S.sessions.slice(-500);}
  diagCopie(c).filter(x=>x.r<.6).forEach(x=>{const e=S.comp[x.id];if(e)Object.keys(e).sort().slice(0,1).forEach(n=>{e[n].prochain=Date.now()-60000;});});
  sauver();majXP();son(c.n20>=10?"fin":"ko");if(prem&&c.n20>=16)confettis();toast(`Note enregistrée : ${virg(c.n20)}/20`);const y=scrollY;copieCorr(c.id);scrollTo(0,y);}
function diagCopie(c){const m={};c.rids.forEach((id,j)=>{const r=redDe(id);if(!r)return;let o=0;r.questions.forEach((q,i)=>q.criteres.forEach((k,n)=>{if(c.crit[j][i][n])o+=k[1];}));(r.comp||[]).forEach(cid=>{const x=m[cid]=m[cid]||{id:cid,o:0,p:0};x.o+=o;x.p+=r.pts;});});return Object.values(m).map(x=>Object.assign(x,{r:x.p?x.o/x.p:0}));}
function blocDiagCopie(c){const D=diagCopie(c);return `<div class="carte"><h3 style="margin-top:0">🔎 ${typo("Ce que dit ta copie")}</h3><p><b>${virg(c.n20)}/20</b>${c.sur!==20?typo(` (${virg(c.obt)} / ${virg(c.sur)})`):""}</p>
<ul>${D.map(x=>{const k=parId(x.id);return k?`<li>${x.r>=.8?"✅":x.r>=.6?"🟡":"🔁"} <button class="lien-btn" data-go="#/c/${k.id}">${typo(k.titre)}</button> · ${Math.round(x.r*100)} %${x.r<.6?typo(" : à revoir, la leçon est remise dans tes révisions"):""}</li>`:"";}).join("")}</ul></div>`;}
/* points des copies dans les graphiques par compétence */
function pointsCopies(cid){return S.copies.filter(c=>c.n20!=null).map(c=>{const x=diagCopie(c).find(y=>y.id===cid);return x?{d:c.d,note:Math.round(x.r*200)/10,dur:c.dur||0,type:"outil"}:null;}).filter(Boolean);}
/* ── export sujet / corrigé + barème ── */
async function blocsHTML(h){const d=document.createElement("div");d.innerHTML=h;const out=[];
  const pousserP=e=>{const r=htmlRuns(e.innerHTML);if(r.some(x=>x.t.trim()))out.push({k:"p",runs:r,li:e.tagName==="LI",pre:e.tagName==="PRE"});};
  for(const e of [...d.childNodes]){if(e.nodeType===3){if(e.textContent.trim())out.push({k:"p",runs:[{t:e.textContent.trim()}]});continue;}if(e.nodeType!==1)continue;const tg=e.tagName;
    if(tg==="TABLE"){out.push({k:"tab",rows:[...e.querySelectorAll("tr")].map(tr=>[...tr.children].map(td=>({runs:htmlRuns(td.innerHTML),th:td.tagName==="TH"})))});}
    else if(tg==="FIGURE"||tg==="svg"||tg==="SVG"){const s=tg==="FIGURE"?e.querySelector("svg"):e;const cap=tg==="FIGURE"&&e.querySelector("figcaption");if(s){try{const p=await imageSvg(s.outerHTML);out.push({k:"img",img:{url:"data:image/png;base64,"+enB64(p.data),data:p.data,w:p.w,h:p.h}});}catch(er){}}if(cap)out.push({k:"p",runs:htmlRuns(cap.innerHTML),cap:true});}
    else if(tg==="UL"||tg==="OL"){e.querySelectorAll("li").forEach(pousserP);}
    else if(e.querySelector&&e.querySelector("table,figure,svg,p,ul,ol")){out.push(...await blocsHTML(e.innerHTML));}
    else pousserP(e);}
  return out;}
async function exporterCopie(btn,D,fmt,corrige){if(btn.disabled)return;const lib=btn.innerHTML;btn.disabled=true;btn.innerHTML="⏳ Préparation…";
  try{const R=D.rids.map(redDe).filter(Boolean);const X=[];for(const [j,r] of R.entries()){const qs=[];for(const q of r.questions)qs.push({q:await blocsHTML(q.q),pts:q.pts,corr:corrige?await blocsHTML(q.corrige):null,crit:q.criteres});X.push({titre:(R.length>1?`Exercice ${j+1} · `:"")+r.titre,pts:r.pts,type:r.type||"",calc:r.calc,en:await blocsHTML(r.enonce),qs});}
    const titre=(D.fk?"Épreuve rédigée · ":"Copie rédigée · ")+D.titre+(corrige?" · corrigé et barème":"");const info=`${R.length>1?R.length+" exercices · ":""}${virg(D.sur)} points${D.sur!==20?" (ramenés sur 20)":""} · durée ${fmtMin(D.min)} · ${[...new Set(R.map(r=>r.calc))].join(" / ")}`;
    const blob=fmt==="pdf"?await copiePDF(X,titre,info,corrige):copieDOCX(X,titre,info,corrige);const nom=F.nomFichier(titre,fmt).replace(/^Fiche - /,"");const r=await F.livrer(blob,nom);
    if(r==="geste"){btn.innerHTML="📤 Toucher pour enregistrer le fichier";btn.disabled=false;btn.onclick=()=>{F.partagerMaintenant(blob,nom);btn.innerHTML=lib;btn.onclick=e=>exporterCopie(e.currentTarget,D,fmt,corrige);};return;}
    if(r==="telecharge")toast("Fichier enregistré dans Téléchargements.");}
  catch(e){console.error(e);toast("Le fichier n'a pas pu être préparé. Réessaie.");}btn.disabled=false;btn.innerHTML=lib;}
async function copiePDF(X,titre,info,corrige){const pm=await F.preparerPDF();const acc="#2563EB",c=[];
  const blocs=(B,o)=>B.map(b=>b.k==="p"?{text:pdfR(b.runs),preserveLeadingSpaces:!!b.pre,margin:[b.li||b.pre?10:0,0,0,4],italics:!!b.cap,fontSize:b.cap?9.5:(o&&o.fs)||11,color:(o&&o.col)||undefined}:b.k==="img"?{image:b.img.url,fit:[Math.min(380,b.img.w),Math.min(260,b.img.h)],margin:[0,2,0,4]}:
    {table:{headerRows:0,body:b.rows.map(r=>r.map(td=>({text:pdfR(td.runs),bold:td.th,fontSize:9.5,fillColor:td.th?"#EEF2FB":null})))},layout:{hLineColor:"#C9CCD6",vLineColor:"#C9CCD6"},margin:[0,2,0,6]});
  c.push({text:(F.config.nomApp+" · copie rédigée").toUpperCase(),fontSize:8.5,color:acc,characterSpacing:.6},{text:titre,fontSize:18,bold:true,margin:[0,2,0,2]},{text:info,fontSize:10,color:"#5B6272",margin:[0,0,0,6]});
  if(!corrige)c.push({columns:[{text:"Nom : ………………………………………",fontSize:10},{text:"Date : ……………………",fontSize:10},{text:"Note : ……… / 20",fontSize:10,alignment:"right"}],margin:[0,0,0,6]});
  c.push({canvas:[{type:"line",x1:0,y1:0,x2:515,y2:0,lineWidth:1.2,lineColor:acc}],margin:[0,0,0,10]});
  X.forEach((x,j)=>{c.push({text:`${x.titre} (${virg(x.pts)} points)`,fontSize:13.5,bold:true,color:acc,margin:[0,j?10:4,0,4],headlineLevel:1,pageBreak:j&&!corrige?"before":undefined});if(x.type)c.push({text:x.type,fontSize:9.5,color:"#5B6272",margin:[0,0,0,4]});
    c.push(...blocs(x.en));x.qs.forEach(q=>{c.push({stack:[{text:[{text:`(${virg(q.pts)} pt${q.pts>=2?"s":""})`,color:"#5B6272",fontSize:9.5}],margin:[0,4,0,2]},...blocs(q.q)],unbreakable:false});
      if(corrige){c.push({text:"Corrigé",bold:true,color:"#15803D",margin:[0,4,0,2]},...blocs(q.corr,{col:"#33384A"}));c.push({table:{widths:["*",40],body:[[{text:"Critère",bold:true,fontSize:9.5},{text:"Points",bold:true,fontSize:9.5,alignment:"right"}]].concat(q.crit.map(k=>[{text:pdfR(htmlRuns(k[0])),fontSize:9.5},{text:virg(k[1]),fontSize:9.5,alignment:"right"}]))}, layout:{hLineColor:"#C9CCD6",vLineColor:"#C9CCD6",fillColor:i=>i===0?"#EEF2FB":null},margin:[0,4,0,8]});}
      else c.push({canvas:Array.from({length:Math.max(4,Math.round(q.pts*4))},(_,i)=>({type:"line",x1:0,y1:18+i*20,x2:515,y2:18+i*20,lineWidth:.5,lineColor:"#C9CCD6",dash:{length:2}})),margin:[0,0,0,8]});});});
  const d={pageSize:"A4",pageMargins:[40,36,40,42],info:{title:titre,author:F.config.nomApp},defaultStyle:{font:"Fiche",fontSize:11,lineHeight:1.2,color:"#1B2333"},content:c,
    footer:(p,n)=>({columns:[{text:F.config.nomApp+" · copie rédigée",color:"#8A8FA0"},{text:p+" / "+n,alignment:"right",color:"#8A8FA0"}],fontSize:8,margin:[40,14,40,0]})};
  return new Promise((ok,ko)=>{try{pm.createPdf(d).getBlob(ok);}catch(e){ko(e);}});}
function copieDOCX(X,titre,info,corrige){const XE=s=>String(s).replace(/[&<>"]/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));const hx="2563EB";
  const R=(rs,o)=>rs.map(r=>`<w:r><w:rPr>${r.b||(o&&o.b)?"<w:b/>":""}${r.i||(o&&o.i)?"<w:i/>":""}${o&&o.c?`<w:color w:val="${o.c}"/>`:""}${o&&o.sz?`<w:sz w:val="${o.sz}"/><w:szCs w:val="${o.sz}"/>`:""}${r.sup?'<w:vertAlign w:val="superscript"/>':r.sub?'<w:vertAlign w:val="subscript"/>':""}</w:rPr>${String(r.t).split("\n").map(t=>`<w:t xml:space="preserve">${XE(t)}</w:t>`).join("<w:br/>")}</w:r>`).join("");
  const P=(inner,pp)=>`<w:p><w:pPr>${pp||""}<w:spacing w:before="0" w:after="80"/></w:pPr>${inner}</w:p>`;const T=t=>[{t}];
  const bord='<w:tblBorders>'+["top","left","bottom","right","insideH","insideV"].map(s=>`<w:${s} w:val="single" w:sz="4" w:space="0" w:color="C9CCD6"/>`).join("")+'</w:tblBorders>';
  const TAB=rows=>`<w:tbl><w:tblPr><w:tblW w:w="5000" w:type="pct"/>${bord}</w:tblPr>${rows.map(r=>`<w:tr>${r.map(td=>`<w:tc><w:tcPr>${td.th?'<w:shd w:val="clear" w:color="auto" w:fill="EEF2FB"/>':""}</w:tcPr>${P(R(td.runs,{sz:19,b:td.th}))}</w:tc>`).join("")}</w:tr>`).join("")}</w:tbl>`+P("");
  const imgs=[];const blocs=(B,o)=>B.map(b=>{if(b.k==="p")return P(R(b.runs,Object.assign({i:b.cap,sz:b.cap?19:undefined},o||{})),b.li?'<w:ind w:left="360"/>':"");if(b.k==="img"){const n=imgs.length;imgs.push(Object.assign({jpeg:false},b.img));const w=Math.min(380,b.img.w),h=w*b.img.h/b.img.w;return P(F.wImage("rIdI"+n,200+n,w,h,"Document"));}return TAB(b.rows);}).join("");
  let b=P(R(T((F.config.nomApp+" · copie rédigée").toUpperCase()),{c:hx,sz:17}))+P(R(T(titre),{b:true,sz:36}))+P(R(T(info),{c:"5B6272",sz:20}));
  if(!corrige)b+=P(R(T("Nom : ………………………………    Date : ……………    Note : ……… / 20"),{sz:21}));
  X.forEach((x,j)=>{b+=P(R(T(`${x.titre} (${virg(x.pts)} points)`),{b:true,c:hx,sz:27}),(j&&!corrige?'<w:pageBreakBefore/>':"")+"<w:keepNext/>");if(x.type)b+=P(R(T(x.type),{c:"5B6272",sz:19}));b+=blocs(x.en);
    x.qs.forEach(q=>{b+=P(R(T(`(${virg(q.pts)} pt${q.pts>=2?"s":""})`),{c:"5B6272",sz:19}),"<w:keepNext/>")+blocs(q.q);
      if(corrige){b+=P(R(T("Corrigé"),{b:true,c:"15803D"}),"<w:keepNext/>")+blocs(q.corr,{c:"33384A"});b+=TAB([[{runs:T("Critère"),th:true},{runs:T("Points"),th:true}]].concat(q.crit.map(k=>[{runs:htmlRuns(k[0])},{runs:T(virg(k[1]))}])));}
      else b+=Array.from({length:Math.max(4,Math.round(q.pts*4))},()=>P(R(T(" ")),'<w:pBdr><w:bottom w:val="dotted" w:sz="4" w:space="1" w:color="C9CCD6"/></w:pBdr>')).join("");});});
  return docxDe(b,imgs);}

/* accès en lecture pour les tests automatiques */
window.CIRE_COPIES={FMTR,composerRedige,ptsCopie,surCopie,promptIA,lireIA,diagCopie,brut};
window.CIRE_EXAMEN={FMT,composerOfficiel,composerLibre,plat,ptsQ,deserE,serE,diagExamen};

const VERSION="4.3.2";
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
