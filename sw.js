/* 야구 단장: 한 번 열어 두면 인터넷이 끊겨도 할 수 있게 저장해 둔다 */
const V='yagudanjang-8.3',CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('yagudanjang-')&&x!==V&&x!=='yagudanjang-font').map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
  /* 글꼴은 한 번 받으면 계속 쓴다 */
  if(/(^|\.)(jsdelivr\.net|googleapis\.com|gstatic\.com)$/.test(u.hostname)){e.respondWith(caches.open('yagudanjang-font').then(async c=>(await c.match(r))||fetch(r).then(x=>{if(x.ok||x.type==='opaque')c.put(r,x.clone());return x})));return}
  if(u.origin!==location.origin)return;
  /* 게임은 새 버전을 먼저 찾고, 안 되면 저장해 둔 것을 연다 */
  e.respondWith((async()=>{const c=await caches.open(V);try{const x=await Promise.race([fetch(r,{cache:'no-cache'}),new Promise((_,no)=>setTimeout(()=>no(0),6000))]);if(x.ok)c.put(r,x.clone());return x}catch(_){return(await c.match(r,{ignoreSearch:true}))||(r.mode==='navigate'&&await c.match('./index.html'))||Response.error()}})())});
