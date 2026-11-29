/* Cartes mentales : dessin SVG (appli, PDF, Word), zoom et déplacement au doigt. Tout sur l'appareil. */
(function(G){
"use strict";
const K={};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
K.BR=[["def","Définitions","#5146D9"],["regles","Règles et formules","#0F766E"],["methode","Méthode","#B45309"],["piege","Piège","#C2410C"],["exemple","Exemple","#15803D"],["medecine","En médecine","#0E7490"],["liens","Liens","#7C3AED"]];
const clair=c=>{const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,m=x=>Math.round(x+(255-x)*.88);return "#"+[m(r),m(g),m(b)].map(x=>x.toString(16).padStart(2,"0")).join("");};
K.clair=clair;
/* coupe un texte balisé en lignes de ~n caractères visibles, sans couper un exposant */
function lignes(src,n){const mots=String(src).split(/ +/);const out=[];let cur="",vis=0;const lv=s=>s.replace(/\*\*|\*|\^\{|_\{|\}/g,"").length;
  for(const m of mots){const l=lv(m);if(cur&&vis+1+l>n){out.push(cur);cur=m;vis=l;}else{cur=cur?cur+" "+m:m;vis+=(vis?1:0)+l;}}if(cur)out.push(cur);return out;}
/* texte balisé → tspans (gras, exposant, indice) */
function tspans(src){const R=G.FICHES?G.FICHES.runs(src):[{t:src}];let h="",dy=0;for(const r of R){let shift=r.sup?-4.5:r.sub?3.5:0;const d=shift-dy;dy=shift;
  h+=`<tspan${d?` dy="${d}"`:""}${r.sup||r.sub?' font-size="0.72em"':""}${r.b?' font-weight="700"':""}${r.i?' font-style="italic"':""}>${esc(r.t)}</tspan>`;}
  if(dy)h+=`<tspan dy="${-dy}"> </tspan>`;return h;}
function boite(x,y,w,ls,o){const lh=o.lh,h=ls.length*lh+o.pad*2;let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx}" fill="${o.fond}" stroke="${o.trait}" stroke-width="${o.ep||1.2}"/>`;
  ls.forEach((l,i)=>{s+=`<text x="${o.centre?x+w/2:x+o.pad}" y="${y+o.pad+lh*(i+.78)}" font-size="${o.fs}"${o.centre?' text-anchor="middle"':""}${o.gras?' font-weight="700"':""} fill="${o.encre}">${tspans(l)}</text>`;});return s;}
const courbe=(x1,y1,x2,y2,c,ep,tir)=>{const mx=(x1+x2)/2;return `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" fill="none" stroke="${c}" stroke-width="${ep}"${tir?' stroke-dasharray="5 4"':""} stroke-linecap="round"/>`;};
/* branches : [{k,titre,coul,feuilles:[{t,go,id}]}]. Deux dispositions :
   « soleil » (centre au milieu, branches à gauche et à droite) pour les grands écrans ;
   « colonne » (centre en haut, branches l'une sous l'autre) pour le téléphone et la page A4. */
K.dessiner=(centre,branches,o)=>{o=Object.assign({police:"-apple-system,Helvetica,Arial,sans-serif",fs:15,liensCroises:[],dispo:"soleil"},o||{});
  const fs=o.fs,lh=fs*1.32,pad=9,gapF=8,gapB=o.dispo==="colonne"?18:26;let s="",W,H,pos={},lc="";
  const B=branches.filter(b=>b.feuilles.length);
  const bloc=(x,y,w,ls,st)=>boite(x,y,w,ls,Object.assign({lh,pad,rx:10,fs},st));
  const hL=ls=>ls.length*lh+pad*2;
  if(o.dispo==="colonne"){W=o.largeur||680;const xs=26,xb=52,wb=Math.min(300,W-xb-20),xf=92,wf=W-xf-(o.liensCroises.length?40:14),car=Math.floor((wf-2*pad)/(fs*.58));
    const lsC=lignes(centre,Math.floor((W-80)/(fs*1.25*.56))),hc=lsC.length*fs*1.5+28;
    s+=boite(20,16,W-40,lsC,{lh:fs*1.5,pad:14,rx:22,fs:fs*1.25,fond:"#1B2333",trait:"#1B2333",encre:"#fff",gras:true,centre:true});
    let y=16+hc+22;const bas=[];
    for(const b of B){const lsT=lignes(b.titre,Math.floor((wb-2*pad)/(fs*.6))),hb=hL(lsT);const yb=y;
      s+=courbe(xs,yb-6,xb,yb+hb/2,b.coul,3.5).replace(/C[^"]+/,`Q${xs},${yb+hb/2} ${xb},${yb+hb/2}`);bas.push(yb+hb/2);
      s+=boite(xb,yb,wb,lsT,{lh,pad,rx:hb/2>16?16:hb/2,fs,fond:b.coul,trait:b.coul,encre:"#fff",gras:true});
      y+=hb+gapF;const x0=xb+18;let yl=yb+hb;
      for(const f of b.feuilles){const ls=lignes(f.t,car),h=hL(ls);s+=`<path d="M${x0},${yl} L${x0},${y+h/2} L${xf},${y+h/2}" fill="none" stroke="${b.coul}" stroke-width="1.8" stroke-linejoin="round"/>`;yl=y+h/2;
        const g=f.go?`<g class="carte-lien" data-go="${esc(f.go)}" role="link" tabindex="0">`:"<g>";s+=g+bloc(xf,y,wf,ls,{fond:"#fff",trait:b.coul,encre:"#1B2333"})+"</g>";if(f.id)pos[f.id]={y:y+h/2};y+=h+gapF;}
      y+=gapB-gapF;}
    s=`<path d="M${xs},${16+hc} L${xs},${(bas[bas.length-1]||0)-14}" stroke="#1B2333" stroke-width="3.5" stroke-linecap="round" fill="none"/>`+s;
    const x1=xf+wf,span=Math.max(1,...o.liensCroises.map(([a,c])=>pos[a]&&pos[c]?Math.abs(pos[a].y-pos[c].y):0));for(const [a,c] of o.liensCroises){const A=pos[a],C=pos[c];if(!A||!C||a===c)continue;/* arc d'autant plus large que les leçons sont loin */const ex=x1+6+30*Math.sqrt(Math.abs(A.y-C.y)/span);lc+=`<path d="M${x1},${A.y} C${ex},${A.y} ${ex},${C.y} ${x1},${C.y}" fill="none" stroke="#8A90A6" stroke-width="1.1" stroke-dasharray="3 3" opacity=".8"/>`;}
    H=y+10;}
  else{const xb=215,wb=180,xf=xb+wb/2+56,wf=o.largeurFeuille||300,car=Math.floor((wf-2*pad)/(fs*.58));W=2*(xf+wf)+30;const cx=W/2;
    const nD=Math.ceil(B.length/2),cotes=[B.slice(0,nD),B.slice(nD)];
    B.forEach(b=>{b.fl=b.feuilles.map(f=>({f,ls:lignes(f.t,car)}));b.fl.forEach(x=>x.h=hL(x.ls));b.hf=b.fl.reduce((a,x)=>a+x.h,0)+gapF*(b.fl.length-1);b.lsT=lignes(b.titre,17);b.hb=hL(b.lsT);b.h=Math.max(b.hf,b.hb);});
    const hc=cotes.map(c=>c.reduce((a,b)=>a+b.h,0)+gapB*Math.max(0,c.length-1));H=Math.max(...hc,180)+60;const cy=H/2;
    const lsC=lignes(centre,17),wc=240,hcB=lsC.length*fs*1.5+28;
    cotes.forEach((c,side)=>{const sg=side===0?1:-1;let y=(H-hc[side])/2;
      for(const b of c){const by=y+b.h/2,bx=cx+sg*xb;s+=courbe(cx+sg*wc/2-sg*10,cy,bx-sg*wb/2,by,b.coul,4);let fy=y+(b.h-b.hf)/2;
        for(const x of b.fl){const fx=sg>0?cx+xf:cx-xf-wf,fyc=fy+x.h/2;s+=courbe(bx+sg*wb/2,by,sg>0?fx:fx+wf,fyc,b.coul,1.8);
          const g=x.f.go?`<g class="carte-lien" data-go="${esc(x.f.go)}" role="link" tabindex="0">`:"<g>";s+=g+bloc(fx,fy,wf,x.ls,{fond:"#fff",trait:b.coul,encre:"#1B2333"})+"</g>";
          if(x.f.id)pos[x.f.id]={x:sg>0?fx+wf:fx,y:fyc,sg};fy+=x.h+gapF;}
        s+=boite(bx-wb/2,by-b.hb/2,wb,b.lsT,{lh,pad,rx:14,fs,fond:b.coul,trait:b.coul,encre:"#fff",gras:true,centre:true});y+=b.h+gapB;}});
    for(const [a,c] of o.liensCroises){const A=pos[a],C=pos[c];if(!A||!C||A.sg!==C.sg||a===c)continue;const ex=A.x+A.sg*22;lc+=`<path d="M${A.x},${A.y} C${ex},${A.y} ${ex},${C.y} ${C.x},${C.y}" fill="none" stroke="#9AA0B4" stroke-width="1.1" stroke-dasharray="4 4"/>`;}
    s+=boite(cx-wc/2,cy-hcB/2,wc,lsC,{lh:fs*1.5,pad:14,rx:22,fs:fs*1.25,fond:"#1B2333",trait:"#1B2333",encre:"#fff",gras:true,centre:true});}
  W=Math.round(W);H=Math.round(H);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="${esc(o.police)}" role="img" aria-label="${esc("Carte mentale : "+String(centre).replace(/\*\*|\^\{|_\{|\}/g,""))}"><rect width="${W}" height="${H}" fill="#FCFBF8"/>${lc}${s}</svg>`;};
/* carte d'une leçon à partir de ses feuilles */
K.branchesLecon=(c,titreDe)=>K.BR.map(([k,t,coul])=>({k,titre:t,coul,feuilles:k==="liens"?(c.liens||[]).map(l=>({t:(titreDe(l.id)||l.id)+(l.pourquoi?" · "+l.pourquoi:""),go:"#/carte/"+l.id})):(c[k]||[]).map(x=>({t:x}))}));
K.svgLecon=(c,titreDe,o)=>K.dessiner(c.centre,K.branchesLecon(c,titreDe),o);
/* carte d'une matière : domaines → leçons, liens en pointillés entre leçons d'un même côté */
const PAL=["#5146D9","#0F766E","#B45309","#C2410C","#15803D","#0E7490","#7C3AED","#BE185D","#4D7C0F","#1D4ED8"];
K.svgMatiere=(nom,lecons,cartes,o)=>{const doms=[...new Set(lecons.map(c=>c.dom||nom))];const br=doms.map((d,i)=>({k:"d"+i,titre:d,coul:PAL[i%PAL.length],feuilles:lecons.filter(c=>(c.dom||nom)===d).map(c=>({t:c.titre,id:c.id,go:"#/carte/"+c.id}))}));
  const lc=[];lecons.forEach(c=>((cartes[c.id]||{}).liens||[]).forEach(l=>lc.push([c.id,l.id])));return K.dessiner(nom,br,Object.assign({liensCroises:lc},o||{}));};
/* SVG → PNG (pour Word) */
K.png=(svg,echelle)=>new Promise((ok,ko)=>{const im=new Image();const u=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml"}));im.onload=()=>{try{const e=echelle||1.6,w=im.naturalWidth||+svg.match(/width="(\d+)"/)[1],h=im.naturalHeight||+svg.match(/height="(\d+)"/)[1];const cv=document.createElement("canvas");cv.width=Math.round(w*e);cv.height=Math.round(h*e);const ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,cv.width,cv.height);ctx.drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(u);cv.toBlob(b=>b?b.arrayBuffer().then(a=>ok({data:new Uint8Array(a),w,h})):ko(new Error("png")),"image/png");}catch(e){ko(e);}};im.onerror=()=>ko(new Error("svg"));im.src=u;});
/* visionneuse : zoom (pincer, molette, boutons) et déplacement */
K.visionneuse=(zone)=>{const svg=zone.querySelector("svg");if(!svg)return;const [,, W,H]=svg.getAttribute("viewBox").split(" ").map(Number);svg.removeAttribute("width");svg.removeAttribute("height");
  let vb={x:0,y:0,w:W,h:H};const cad=()=>zone.getBoundingClientRect();
  const appl=()=>svg.setAttribute("viewBox",`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);
  const ajuster=()=>{const r=cad();const ratio=r.height/r.width;/* toute la carte visible, centrée */vb.w=Math.max(W,H/ratio);vb.h=vb.w*ratio;vb.x=(W-vb.w)/2;vb.y=(H-vb.h)/2;appl();};
  const zoom=(f,px,py)=>{const r=cad();const ux=vb.x+(px-r.left)/r.width*vb.w,uy=vb.y+(py-r.top)/r.height*vb.h;const nw=Math.min(W*1.6,Math.max(W/8,vb.w/f));const k=nw/vb.w;vb.x=ux-(ux-vb.x)*k;vb.y=uy-(uy-vb.y)*k;vb.w=nw;vb.h=nw*r.height/r.width;appl();};
  const pts=new Map();let dep=null,moved=false;
  zone.addEventListener("pointerdown",e=>{zone.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});moved=false;dep=null;});
  zone.addEventListener("pointermove",e=>{if(!pts.has(e.pointerId))return;const p=pts.get(e.pointerId);const r=cad();
    if(pts.size===1){const dx=e.clientX-p.x,dy=e.clientY-p.y;if(Math.abs(dx)+Math.abs(dy)>3)moved=true;vb.x-=dx/r.width*vb.w;vb.y-=dy/r.height*vb.h;appl();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});}
    else if(pts.size===2){const [a,b]=[...pts.values()];const d0=Math.hypot(a.x-b.x,a.y-b.y);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const [c,d]=[...pts.values()];const d1=Math.hypot(c.x-d.x,c.y-d.y);if(d0>0)zoom(d1/d0,(c.x+d.x)/2,(c.y+d.y)/2);moved=true;}});
  const fin=e=>{pts.delete(e.pointerId);};zone.addEventListener("pointerup",fin);zone.addEventListener("pointercancel",fin);
  zone.addEventListener("click",e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false;}},true);
  zone.addEventListener("wheel",e=>{e.preventDefault();zoom(e.deltaY<0?1.15:1/1.15,e.clientX,e.clientY);},{passive:false});
  zone.addEventListener("keydown",e=>{const r=cad();if(e.key==="+"||e.key==="=")zoom(1.25,r.left+r.width/2,r.top+r.height/2);else if(e.key==="-")zoom(.8,r.left+r.width/2,r.top+r.height/2);else if(e.key==="0")ajuster();});
  ajuster();return {plus:()=>{const r=cad();zoom(1.3,r.left+r.width/2,r.top+r.height/2);},moins:()=>{const r=cad();zoom(1/1.3,r.left+r.width/2,r.top+r.height/2);},tout:()=>{vb={x:0,y:0,w:W,h:H};const r=cad();vb.h=Math.max(H,W*r.height/r.width);vb.w=vb.h*r.width/r.height;if(vb.w<W){vb.w=W;vb.h=W*r.height/r.width;}vb.x=(W-vb.w)/2;vb.y=(H-vb.h)/2;appl();},ajuster};};
G.CARTES=K;
})(typeof window!=="undefined"?window:globalThis);
