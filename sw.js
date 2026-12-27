// Garde toute l'appli sur le téléphone. Le numéro change à chaque construction.
const V='cap-ou-vitesse-207b89de03',F=["./", "carte/monde.json", "carte/n0.json", "carte/n1.json", "carte/n2.json", "carte/n3.json", "carte/n4.json", "carte/n5.json", "carte/s0.json", "carte/s1.json", "carte/s2.json", "carte/s3.json", "carte/s4.json", "carte/s5.json", "carte/villes.json", "icones/180.png", "icones/192.png", "icones/512.png", "icones/masque-512.png", "manifest.webmanifest", "polices/p0.woff2", "polices/p1.woff2", "polices/p2.woff2", "polices/p3.woff2", "polices/p4.woff2"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('cap-ou-vitesse-')&&n!==V).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
