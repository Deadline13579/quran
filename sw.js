// Keeps the app on the phone. FILES carries a mark per file; when one changes, only that file is downloaded again.
// The 604 pages (full/c*.json) are kept by the app itself, not here.
const FILES={
 "./": "f9e90c1e",
 "full/index.json": "97a821de",
 "full/en.json": "86bc26c1",
 "full/dv.json": "a05ec725",
 "verses.json": "2b31f7da",
 "meanings.json": "66fc33ef",
 "manifest.webmanifest": "49a61195",
 "icon-192.png": "5f654a3b",
 "fonts/figtree.woff2": "202cfb54",
 "fonts/muraka.woff2": "d63c70a8",
 "fonts/naskh.woff2": "df20d52e",
 "pages/001-001-007-b.webp": "bcc8de28",
 "pages/002-001-005.webp": "237c0d0d",
 "pages/002-101-103.webp": "77809f40",
 "pages/002-102-102.webp": "614c85ac",
 "pages/002-255-255.webp": "ce1884db",
 "pages/002-255-257.webp": "fddc9081",
 "pages/002-284-286.webp": "35e837f0",
 "pages/002-285-286.webp": "1c362e4a",
 "pages/006-128-128.webp": "2f21b9e9",
 "pages/007-106-122.webp": "20960cb6",
 "pages/010-079-082.webp": "607899ad",
 "pages/020-065-069.webp": "2ea686de",
 "pages/023-115-115.webp": "706e795c",
 "pages/037-001-011.webp": "dc08bcf9",
 "pages/046-029-035.webp": "0414268f",
 "pages/072-001-013.webp": "6f06ba5d",
 "pages/072-014-028.webp": "73b8ebfd",
 "pages/109-001-006.webp": "0748dc96",
 "pages/112-001-004.webp": "8f7cbf1d",
 "pages/113-001-005.webp": "f79b0c86",
 "pages/114-001-006.webp": "5bfca1bd"
};
const at=f=>new URL(f,registration.scope).href,mark=f=>at(f)+'?v='+FILES[f];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open('quran').then(c=>Promise.all(Object.keys(FILES).map(async f=>{if(!await c.match(mark(f))){const r=await fetch(at(f),{cache:'no-cache'});if(!r.ok)throw Error(f);await c.put(mark(f),r)}}))))});
addEventListener('activate',e=>e.waitUntil(caches.open('quran').then(async c=>{const ok=new Set(Object.keys(FILES).map(mark));for(const k of await c.keys())if(!ok.has(k.url)&&!k.url.includes('/save/'))await c.delete(k);await clients.claim()})));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const here=(u.origin+u.pathname).replace(/index\.html$/,''),f=Object.keys(FILES).find(f=>at(f)===here);
  if(f==='./')e.respondWith((async()=>{const kept=()=>caches.open('quran').then(c=>c.match(mark(f)));
    // the newest app when there is a connection, the kept one when there is none or it is slow
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(!r.ok)throw 0;return r});
    return Promise.race([net,new Promise((_,n)=>setTimeout(n,2500))]).catch(async()=>await kept()||net)})());
  else if(f)e.respondWith(caches.open('quran').then(c=>c.match(mark(f))).then(r=>r||fetch(e.request)))});
