/* Outils communs (tirage au sort, mélange). */
window.CIRE=window.CIRE||{};
(function(){const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));const P=t=>t[Math.floor(Math.random()*t.length)];
const mel=t=>{const a=t.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
CIRE.util={R,P,mel};CIRE.jeuxMaths={};})();
