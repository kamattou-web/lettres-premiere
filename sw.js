/* Lettres à une lycéenne : service worker. Le site kamattou-web.github.io héberge d'autres applications :
   on ne supprime que nos propres caches (préfixe "lettres-1re-"). */
const VERSION="4.3.1";
const V="lettres-1re-app-"+VERSION;
const OCR="lettres-1re-ocr-v1";
const FILES=["./","index.html","style.css","app.js","data/util.js","data/maths-bases.js","data/maths.js","data/expertes.js","data/pc-chimie.js","data/pc-physique.js","data/svt.js","data/tle-maths-analyse.js","data/tle-maths-autres.js","data/tle-pc.js","data/tle-svt.js","data/maths-comp.js","data/medecine.js","data/sante.js","data/redige.js","data/fiches.js","lib/fiches-lib.js","lib/carte-lib.js","data/cartes.js","lib/maj.js","lib/pdfmake.min.js","lib/polices/LibertinusSerif-Regular.otf","lib/polices/LibertinusSerif-Bold.otf","lib/polices/LibertinusSerif-Italic.otf","lib/polices/LibertinusSerif-BoldItalic.otf","lib/polices/DejaVuSans-secours.ttf","lib/qrgen.js","lib/jsQR.js","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","apple-touch-icon.png","favicon.png"];
const OCR_FILES=["ocr/tesseract.min.js","ocr/worker.min.js","ocr/tesseract-core-simd-lstm.wasm.js","ocr/tesseract-core-lstm.wasm.js","ocr/fra.traineddata"];
/* Installation : tout est téléchargé en arrière-plan (sans cache HTTP), puis la nouvelle version attend que l'élève touche « Mettre à jour ».
   Seule exception : l'ancien système de cache ("lettres-1re-v…"), qui n'avait pas de bouton : on prend la main tout de suite, les données de l'appareil ne bougent pas. */
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:"reload"})))).then(()=>caches.open(OCR).then(c=>c.addAll(OCR_FILES)).catch(()=>{})).then(()=>caches.keys()).then(ks=>{if(ks.some(k=>k.startsWith("lettres-1re-v")))return self.skipWaiting();}));});
self.addEventListener("message",e=>{if(e.data&&e.data.type==="PRENDRE_LA_MAIN")self.skipWaiting();if(e.data&&e.data.type==="VERSION"&&e.ports[0])e.ports[0].postMessage(VERSION);});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("lettres-1re-")&&k!==V&&k!==OCR).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
/* Lecture : d'abord la copie de la version installée (cohérente, hors ligne), sinon le réseau. */
self.addEventListener("fetch",e=>{const r=e.request;const U=new URL(r.url);if(r.method!=="GET"||U.origin!==location.origin)return;
  const scope=new URL(self.registration.scope).pathname;if(!U.pathname.startsWith(scope))return;
  if(U.pathname.includes("/ocr/")){e.respondWith(caches.open(OCR).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res;}))));return;}
  e.respondWith(caches.open(V).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res&&res.ok&&U.pathname.endsWith("sw.js")===false)c.put(r,res.clone());return res;}).catch(()=>r.mode==="navigate"?c.match("index.html"):Response.error()))));});
