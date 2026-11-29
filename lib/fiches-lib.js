/* Fiches de révision : affichage, PDF et Word. Tout est fabriqué sur l'appareil, sans réseau.
   PDF : pdfmake (licence MIT), chargé seulement au premier téléchargement. Polices Libertinus (licence SIL OFL 1.1).
   Word : fichier .docx écrit ici même (zip + WordprocessingML), sans bibliothèque. */
(function(G){
"use strict";
const F={};
F.config={app:"cire",nomApp:"Cire · Cycle 3",url:"",accent:"#5146D9",accentClair:"#ECEAFF",police:{},policeWord:"Arial",labels:{}};

/* ───────── texte balisé : **gras**, *italique*, ^{exposant}, _{indice} ───────── */
const typo=s=>String(s).replace(/'/g,"\u2019").replace(/ ([:;!?»])/g,"\u202F$1").replace(/« /g,"«\u202F").replace(/([^\s\u202F(«])([;!?])(?=\s|$)/g,"$1\u202F$2");
F.typo=typo;
function runs(src){const out=[];let b=false,i=false,buf="";const s=String(src||"");
  const flush=(extra)=>{if(buf){out.push(Object.assign({t:typo(buf),b,i},extra||{}));buf="";}};
  for(let k=0;k<s.length;k++){const c=s[k];
    if(c==="*"&&s[k+1]==="*"){flush();b=!b;k++;continue;}
    if(c==="*"){flush();i=!i;continue;}
    if((c==="^"||c==="_")&&s[k+1]==="{"){const f=s.indexOf("}",k+2);if(f>0){flush();out.push({t:typo(s.slice(k+2,f)),b,i,[c==="^"?"sup":"sub"]:true});k=f;continue;}}
    buf+=c;}
  flush();return out;}
F.runs=runs;
/* HTML de la leçon (« Je retiens ») → texte balisé */
F.depuisHTML=h=>String(h||"").replace(/<(b|strong)>/g,"**").replace(/<\/(b|strong)>/g,"**").replace(/<(i|em)>/g,"*").replace(/<\/(i|em)>/g,"*").replace(/<sup>/g,"^{").replace(/<\/sup>/g,"}").replace(/<sub>/g,"_{").replace(/<\/sub>/g,"}").replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\u202F/g," ").replace(/\s+/g," ").trim();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
F.html=src=>runs(src).map(r=>{let h=esc(r.t);if(r.sup)h=`<sup>${h}</sup>`;if(r.sub)h=`<sub>${h}</sub>`;if(r.i)h=`<i>${h}</i>`;if(r.b)h=`<b>${h}</b>`;return h;}).join("");
F.texte=src=>runs(src).map(r=>r.t).join("");

/* ───────── sections d'une fiche (ordre commun aux trois formats) ───────── */
function sections(L,f,m){const lab=Object.assign({},F.config.labels.defaut||{},(F.config.labels[m]||{}));const out=[];
  if(L.retiens)out.push({k:"retiens",titre:lab.retiens||"Je retiens",items:[F.depuisHTML(L.retiens)],boite:true});
  if(f.def&&f.def.length)out.push({k:"def",titre:lab.def||"Définitions",defs:f.def});
  if(f.regles&&f.regles.length)out.push({k:"regles",titre:lab.regles||"Règles et formules",items:f.regles,puces:true});
  if(f.methode)out.push({k:"methode",titre:(lab.methode||"Méthode")+(f.methode.titre?" : "+f.methode.titre.replace(/\s*:\s*$/,""):""),items:f.methode.etapes,num:true});
  if(f.piege)out.push({k:"piege",titre:lab.piege||"Attention au piège",items:[f.piege],boite:true});
  if(f.exemple)out.push({k:"exemple",titre:lab.exemple||"Exemple résolu",enonce:f.exemple.enonce,items:f.exemple.solution,boite:true});
  if(f.medecine)out.push({k:"medecine",titre:lab.medecine||"En médecine",items:[f.medecine],boite:true});
  return out;}
F.sections=sections;
const COUL={retiens:["#accent","#accentClair"],piege:["#C2410C","#FFF4E8"],exemple:["#1F7A4D","#ECF7F0"],medecine:["#0E7490","#E8F6F9"]};
const coul=k=>(COUL[k]||["#accent","#accentClair"]).map(c=>c==="#accent"?F.config.accent:c==="#accentClair"?F.config.accentClair:c);

/* ───────── affichage dans l'appli ───────── */
F.vue=(L,f,mat)=>{const S=sections(L,f,mat.k);return `<article class="fiche">
<header class="fiche-tete"><p class="fiche-mat">${esc(mat.nom)}${L.dom?" · "+esc(L.dom):""}</p><h2>${esc(L.titre)}</h2></header>
${S.map(s=>`<section class="fiche-s fs-${s.k}${s.boite?" fiche-boite":""}"><h3>${F.html(s.titre)}</h3>${
  s.defs?`<dl>${s.defs.map(d=>`<div><dt>${F.html(d[0])}</dt><dd>${F.html(d[1])}</dd></div>`).join("")}</dl>`:
  (s.enonce?`<p class="fiche-enonce">${F.html(s.enonce)}</p>`:"")+(s.num?`<ol>${s.items.map(x=>`<li>${F.html(x)}</li>`).join("")}</ol>`:s.puces?`<ul>${s.items.map(x=>`<li>${F.html(x)}</li>`).join("")}</ul>`:s.items.map(x=>`<p>${F.html(x)}</p>`).join(""))
}</section>`).join("")}
</article>`;};
/* texte à lire à voix haute */
F.aLire=(L,f,mat)=>[L.titre].concat(...sections(L,f,mat.k).map(s=>[F.texte(s.titre)+"."].concat(s.defs?s.defs.map(d=>F.texte(d[0])+" : "+F.texte(d[1])):[],s.enonce?[F.texte(s.enonce)]:[],(s.items||[]).map(F.texte)))).map(x=>x.replace(/\^\{|_\{|\}/g,""));

/* ───────── PDF (pdfmake) ───────── */
let pdfPret=null;
const chargerScript=src=>new Promise((ok,ko)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>ko(new Error("script"));document.head.appendChild(s);});
const b64=buf=>{const u=new Uint8Array(buf);let s="";for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s);};
F.preparerPDF=()=>pdfPret||(pdfPret=(async()=>{if(!G.pdfMake)await chargerScript(F.config.pdfmake||"lib/pdfmake.min.js");
  const P=F.config.police,vfs={};await Promise.all(Object.values(P).concat([F.config.secours]).map(async u=>{const r=await fetch(u);if(!r.ok)throw new Error("police");vfs[u.split("/").pop()]=b64(await r.arrayBuffer());}));
  G.pdfMake.vfs=vfs;const sec=(F.config.secours||"").split("/").pop();G.pdfMake.fonts={Secours:{normal:sec,bold:sec,italics:sec,bolditalics:sec},Fiche:{normal:P.normal.split("/").pop(),bold:P.bold.split("/").pop(),italics:P.italics.split("/").pop(),bolditalics:(P.bolditalics||P.bold).split("/").pop()}};return G.pdfMake;})().catch(e=>{pdfPret=null;throw e;}));
/* caractères absents de la police principale (flèche de vecteur, ⊥, ℬ…) : police de secours DejaVu Sans, lettre de base comprise */
const SECOURS=/(\S\u20D7|[\u212C\u21A6\u22A5\u2C7C\u2713])/;
const pdfTexte=src=>{const out=[];runs(src).forEach(r=>{String(r.t).split(SECOURS).forEach((t,k)=>{if(!t)return;const o={text:t};if(k%2)o.font="Secours";if(r.b)o.bold=true;if(r.i)o.italics=true;if(r.sup)o.sup=true;if(r.sub)o.sub=true;out.push(o);});});return out;};
function pdfFiche(L,f,mat,o){const T=o.T||(o.grand?14:10.6),acc=F.config.accent,blocs=[];
  blocs.push({text:(mat.nom+(L.dom?" · "+L.dom:"")).toUpperCase(),fontSize:T*.78,color:acc,characterSpacing:.6,margin:[0,0,0,2]});
  blocs.push({text:pdfTexte(L.titre),fontSize:T*1.75,bold:true,color:"#1B2333",margin:[0,0,0,4],tocItem:o.toc?true:undefined,tocStyle:{fontSize:T},tocMargin:[0,2,0,2]});
  blocs.push({canvas:[{type:"line",x1:0,y1:0,x2:515,y2:0,lineWidth:1.2,lineColor:acc}],margin:[0,0,0,8]});
  for(const s of sections(L,f,mat.k)){const [c1,c2]=coul(s.k);const corps=[];
    if(s.defs)corps.push({table:{widths:["auto","*"],body:s.defs.map(d=>[{text:pdfTexte(d[0]),bold:true},{text:pdfTexte(d[1])}])},layout:{hLineWidth:()=>0,vLineWidth:()=>0,paddingLeft:()=>0,paddingRight:(i)=>i===0?8:0,paddingTop:()=>1.5,paddingBottom:()=>1.5}});
    if(s.enonce)corps.push({text:pdfTexte(s.enonce),bold:true,margin:[0,0,0,3]});
    if(s.items&&!s.defs){if(s.num)corps.push({ol:s.items.map(x=>({text:pdfTexte(x),margin:[0,1,0,1]})),markerColor:c1});else if(s.puces)corps.push({ul:s.items.map(x=>({text:pdfTexte(x),margin:[0,1,0,1]})),markerColor:c1});else s.items.forEach(x=>corps.push({text:pdfTexte(x),margin:[0,0,0,2]}));}
    const titre={text:pdfTexte(s.titre),bold:true,color:c1,fontSize:T*1.02,margin:[0,0,0,3]};
    if(s.boite)blocs.push({table:{widths:["*"],body:[[{stack:[titre].concat(corps),fillColor:c2}]]},layout:{hLineWidth:()=>0,vLineWidth:i=>i===0?3:0,vLineColor:()=>c1,paddingLeft:()=>9,paddingRight:()=>9,paddingTop:()=>6,paddingBottom:()=>6},margin:[0,0,0,8],unbreakable:!o.grand});
    else blocs.push({stack:[titre].concat(corps),margin:[0,0,0,8],unbreakable:!o.grand});}
  return blocs;}
F.docPDF=(liste,o)=>{o=o||{};const T=o.grand?14:10.6,plusieurs=liste.length>1,contenu=[];
  if(plusieurs){contenu.push({text:"Fiches de révision",fontSize:T*2.3,bold:true,color:F.config.accent,margin:[0,40,0,6]},{text:o.titre||"",fontSize:T*1.5,margin:[0,0,0,4]},{text:F.config.nomApp+" · "+liste.length+" fiches",fontSize:T*.9,color:"#5B6272",margin:[0,0,0,18]},{toc:{title:{text:"Sommaire",bold:true,fontSize:T*1.2,margin:[0,0,0,6]}}});}
  liste.forEach(([L,f,mat,carte],i)=>{const b=pdfFiche(L,f,mat,Object.assign({toc:plusieurs},o,{T:TAILLES.get(L.id+"|"+!!o.grand)}));if(plusieurs||i>0)b[0].pageBreak="before";contenu.push(...b);
    if(carte&&carte.url){const w=515,h=Math.min(690,w*carte.h/carte.w);contenu.push({text:"Carte mentale · "+L.titre.replace(/\*\*|\^\{|_\{|\}/g,""),fontSize:T*1.3,bold:true,color:F.config.accent,pageBreak:"before",margin:[0,0,0,10]},{image:carte.url,fit:[w,h],alignment:"center"});}});
  return {pageSize:"A4",pageMargins:[40,36,40,40],info:{title:plusieurs?"Fiches de révision · "+(o.titre||""):"Fiche de révision · "+liste[0][0].titre,author:F.config.nomApp,creator:F.config.nomApp},
    defaultStyle:{font:"Fiche",fontSize:T,lineHeight:1.18,color:"#1B2333"},content:contenu,
    footer:(p,n)=>({columns:[{text:F.config.nomApp+" · fiche de révision",color:"#8A8FA0"},{text:plusieurs?p+" / "+n:"",alignment:"right",color:"#8A8FA0"}],fontSize:8,margin:[40,12,40,0]})};};
const fabriquer=(pm,d)=>new Promise((ok,ko)=>{try{pm.createPdf(d).getBlob(b=>ok(b));}catch(e){ko(e);}});
const nbPages=async b=>((await (b.text?b.text():new Response(b).text())).match(/\/Type \/Page\b/g)||[]).length;
/* chaque fiche tient sur une page : on essaie la taille voulue, puis on resserre un peu si besoin (mémorisé) */
const TAILLES=new Map(),ESSAIS={false:[11.6,11.1,10.6,10.2,9.8,9.4],true:[14,13.5,13]};
async function ajuster(pm,L,f,mat,grand){const k=L.id+"|"+!!grand;if(TAILLES.has(k))return;const e=ESSAIS[!!grand];
  for(const T of e){TAILLES.set(k,T);const b=await fabriquer(pm,F.docPDF([[L,f,mat]],{grand}));if(await nbPages(b)<=1)return b;}TAILLES.set(k,grand?e[0]:e[e.length-1]);return null;}
F.pdf=async(liste,o)=>{o=o||{};const pm=await F.preparerPDF();for(const [L,f,mat,carte] of liste){const b=await ajuster(pm,L,f,mat,o.grand);if(liste.length===1&&b&&!carte)return b;}
  return fabriquer(pm,F.docPDF(liste,o));};
F.taille=(id,grand)=>TAILLES.get(id+"|"+!!grand);

/* ───────── Word (.docx) ───────── */
const x=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const hex=c=>c.replace("#","").toUpperCase();
const wRuns=(src,extra)=>runs(src).map(r=>`<w:r><w:rPr>${r.b||(extra&&extra.b)?"<w:b/>":""}${r.i?"<w:i/>":""}${extra&&extra.color?`<w:color w:val="${hex(extra.color)}"/>`:""}${extra&&extra.sz?`<w:sz w:val="${extra.sz}"/><w:szCs w:val="${extra.sz}"/>`:""}${r.sup?'<w:vertAlign w:val="superscript"/>':r.sub?'<w:vertAlign w:val="subscript"/>':""}</w:rPr><w:t xml:space="preserve">${x(r.t)}</w:t></w:r>`).join("");
const wP=(inner,p)=>`<w:p><w:pPr>${p||""}</w:pPr>${inner}</w:p>`;
/* propriétés de paragraphe dans l'ordre exigé par Word */
const pPr=o=>(o.style?`<w:pStyle w:val="${o.style}"/>`:"")+(o.keep?"<w:keepNext/>":"")+(o.saut?"<w:pageBreakBefore/>":"")+
  (o.bord||o.bas?`<w:pBdr>${o.bord?`<w:left w:val="single" w:sz="24" w:space="8" w:color="${hex(o.bord)}"/>`:""}${o.bas?`<w:bottom w:val="single" w:sz="10" w:space="4" w:color="${hex(o.bas)}"/>`:""}</w:pBdr>`:"")+
  (o.fond?`<w:shd w:val="clear" w:color="auto" w:fill="${hex(o.fond)}"/>`:"")+(o.tab?`<w:tabs><w:tab w:val="left" w:pos="${o.tab}"/></w:tabs>`:"")+
  `<w:spacing w:before="${o.avant||0}" w:after="${o.apres===undefined?40:o.apres}"/>`+(o.gauche||o.retrait?`<w:ind w:left="${o.gauche||0}" w:right="${o.droite||0}"${o.retrait?` w:hanging="${o.retrait}"`:""}/>`:"");
const EMU=9525;
const wImage=(rid,n,w,h,nom)=>{const cx=Math.round(w*EMU),cy=Math.round(h*EMU);return `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${cx}" cy="${cy}"/><wp:docPr id="${n}" name="${x(nom)}" descr="${x(nom)}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="${n}" name="${x(nom)}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${rid}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;};
F.wImage=wImage;
function docxFiche(L,f,mat,o,premier,carte,n){const t=TAILLES.get(L.id+"|"+!!o.grand),T=t?Math.round(t*2):(o.grand?26:20),acc=F.config.accent,out=[];
  out.push(wP(wRuns((mat.nom+(L.dom?" · "+L.dom:"")).toUpperCase(),{color:acc,sz:Math.round(T*.8)}),pPr({saut:!premier,apres:20})));
  out.push(wP(wRuns(L.titre,{b:true,sz:Math.round(T*1.7)}),pPr({style:"Titre1",bas:acc,apres:160})));
  for(const s of sections(L,f,mat.k)){const [c1,c2]=coul(s.k);const bx=s.boite?{bord:c1,fond:c2,gauche:200,droite:120}:{};
    const lignes=[];const add=(inner,o2)=>lignes.push([inner,Object.assign({},bx,o2)]);
    add(wRuns(s.titre,{b:true,color:c1,sz:Math.round(T*1.05)}),{keep:true,avant:s.boite?60:120});
    if(s.defs)s.defs.forEach(d=>add(wRuns(d[0],{b:true})+wRuns(" : "+d[1]),{apres:30}));
    if(s.enonce)add(wRuns(s.enonce,{b:true}),{keep:true});
    if(s.items&&!s.defs)s.items.forEach((it,i)=>{const puce=s.num?(i+1)+".\t":s.puces?"•\t":"";
      add((puce?`<w:r><w:rPr><w:b/><w:color w:val="${hex(c1)}"/></w:rPr><w:t xml:space="preserve">${x(puce)}</w:t></w:r>`:"")+wRuns(it),puce?{tab:(s.boite?560:360),gauche:(s.boite?560:360),retrait:300,apres:30}:{apres:30});});
    lignes[lignes.length-1][1].apres=160;
    lignes.forEach(([i,o2])=>out.push(wP(i,pPr(o2))));}
  out.push(wP(wRuns(F.config.nomApp+" · fiche de révision",{color:"#8A8FA0",sz:16}),pPr({avant:200})));
  if(carte&&carte.data){const nom="Carte mentale · "+L.titre.replace(/\*\*|\^\{|_\{|\}/g,"");const w=680,h=Math.min(900,w*carte.h/carte.w),w2=h*carte.w/carte.h;
    out.push(wP(wRuns(nom,{b:true,color:F.config.accent,sz:Math.round(T*1.3)}),pPr({saut:true,apres:160})));out.push(wP(wImage("rIdC"+n,100+n,w2,h,nom),`<w:jc w:val="center"/>`));}
  return out.join("");}
F.docxXML=(liste,o)=>{o=o||{};const T=o.grand?28:21;let corps="";
  if(liste.length>1)corps+=wP(wRuns("Fiches de révision",{b:true,color:F.config.accent,sz:T*2}),pPr({apres:80}))+wP(wRuns(o.titre||"",{sz:Math.round(T*1.4)}),pPr({}))+wP(wRuns(F.config.nomApp+" · "+liste.length+" fiches",{color:"#5B6272"}),pPr({apres:240}))+liste.map(([L],i)=>wP(wRuns((i+1)+". "+L.titre),pPr({apres:20}))).join("");
  liste.forEach(([L,f,mat,carte],i)=>{corps+=docxFiche(L,f,mat,o,i===0&&liste.length===1,carte,i);});
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><w:body>${corps}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>`;};
const stylesXML=o=>{const T=o.grand?28:21,p=x(F.config.policeWord);return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="${p}" w:hAnsi="${p}" w:cs="${p}" w:eastAsia="${p}"/><w:color w:val="1B2333"/><w:sz w:val="${T}"/><w:szCs w:val="${T}"/><w:lang w:val="fr-FR"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="60" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>
<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>
<w:style w:type="paragraph" w:styleId="Titre1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/></w:rPr></w:style></w:styles>`;};
/* zip sans compression */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;};
F.zip=fichiers=>{const enc=new TextEncoder(),parts=[],cent=[];let off=0;const d=new Date(),dt=((d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1))&0xFFFF,dd=(((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate())&0xFFFF;
  for(const [nom,txt] of fichiers){const n=enc.encode(nom),data=typeof txt==="string"?enc.encode(txt):txt,c=crc32(data);
    const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint16(10,dt,true);h.setUint16(12,dd,true);h.setUint32(14,c,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,n.length,true);h.setUint16(28,0,true);
    parts.push(new Uint8Array(h.buffer),n,data);
    const e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint16(10,0,true);e.setUint16(12,dt,true);e.setUint16(14,dd,true);e.setUint32(16,c,true);e.setUint32(20,data.length,true);e.setUint32(24,data.length,true);e.setUint16(28,n.length,true);e.setUint32(42,off,true);
    cent.push(new Uint8Array(e.buffer),n);off+=30+n.length+data.length;}
  const tc=cent.reduce((a,b)=>a+b.length,0),fin=new DataView(new ArrayBuffer(22));fin.setUint32(0,0x06054b50,true);fin.setUint16(8,fichiers.length,true);fin.setUint16(10,fichiers.length,true);fin.setUint32(12,tc,true);fin.setUint32(16,off,true);
  return parts.concat(cent,[new Uint8Array(fin.buffer)]);};
F.docxParts=(liste,o)=>{o=o||{};const titre=liste.length>1?"Fiches de révision · "+(o.titre||""):"Fiche de révision · "+liste[0][0].titre;const now=new Date().toISOString().replace(/\.\d+Z$/,"Z");
  return F.zip([
  ["[Content_Types].xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/><Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/></Types>`],
  ["_rels/.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/></Relationships>`],
  ["docProps/core.xml",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"><dc:title>${x(titre)}</dc:title><dc:creator>${x(F.config.nomApp)}</dc:creator><dc:language>fr-FR</dc:language><dcterms:created xsi:type="dcterms:W3CDTF">${now}</dcterms:created></cp:coreProperties>`],
  ["word/_rels/document.xml.rels",`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>${liste.map((e,i)=>e[3]&&e[3].data?`<Relationship Id="rIdC${i}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/carte${i}.png"/>`:"").join("")}</Relationships>`],
  ...liste.map((e,i)=>e[3]&&e[3].data?["word/media/carte"+i+".png",e[3].data]:null).filter(Boolean),
  ["word/styles.xml",stylesXML(o)],
  ["word/document.xml",F.docxXML(liste,o)]]);};
F.docx=(liste,o)=>new Blob(F.docxParts(liste,o),{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});

/* ───────── nom de fichier et remise du fichier ───────── */
F.nomFichier=(t,ext)=>("Fiche - "+t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’']/g," ").replace(/[^A-Za-z0-9 ._-]+/g," ").replace(/\s+/g," ").trim().slice(0,80)+"."+ext;
const mobile=()=>/iPad|iPhone|iPod|Android/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
F.telecharger=(blob,nom)=>{const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=nom;a.rel="noopener";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),120000);};
/* sur iPhone/iPad : feuille de partage (Enregistrer dans Fichiers, ouvrir dans Word ou Pages…). Retourne "partage", "annule", "geste" (il faut un nouveau toucher) ou "telecharge". */
F.livrer=async(blob,nom)=>{let file=null;try{file=new File([blob],nom,{type:blob.type});}catch(e){}
  if(mobile()&&file&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return "partage";}catch(e){if(e&&e.name==="AbortError")return "annule";if(e&&e.name==="NotAllowedError")return "geste";}}
  F.telecharger(blob,nom);return "telecharge";};
F.partagerMaintenant=(blob,nom)=>{const file=new File([blob],nom,{type:blob.type});if(navigator.canShare&&navigator.canShare({files:[file]}))return navigator.share({files:[file]}).then(()=>"partage",e=>e&&e.name==="AbortError"?"annule":(F.telecharger(blob,nom),"telecharge"));F.telecharger(blob,nom);return Promise.resolve("telecharge");};

G.FICHES=F;
})(typeof window!=="undefined"?window:globalThis);
