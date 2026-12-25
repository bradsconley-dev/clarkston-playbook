// Clarkston Playbook service worker – bump VERSION with every index.html release.
const VERSION='v1.0.8';
const CACHE='cl-pb-'+VERSION; // cl-pb-v1.0.8
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png','./icons/apple-touch-icon.png'];
// Firebase SDK and Google sign-in always go to the network, never the cache.
const BYPASS=/(^|\.)(gstatic\.com|googleapis\.com|firebaseapp\.com|firebaseio\.com|google\.com|googleusercontent\.com)$/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('cl-pb-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);if(BYPASS.test(u.hostname)||u.origin!==location.origin)return;
 // view/ is the standalone view-only page: never answer it from this cache, and never serve the full app's index.html for it.
 if(u.pathname.startsWith(new URL('view/',self.registration.scope).pathname))return;
 if(r.mode==='navigate'){e.respondWith(caches.match('./index.html').then(c=>c||fetch(r)).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(ca=>ca.put(r,cp))}return res})))});
