// Service worker: chạy offline sau lần mở đầu tiên.
// Đổi số v khi bạn cập nhật index.html để máy lấy bản mới.
const V='huy-kv-v6',CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 // Trang chính (index.html): lấy bản mới trên mạng trước, mất mạng mới dùng bản đã lưu.
 if(r.mode==='navigate'){
  e.respondWith(caches.open(V).then(c=>fetch(r).then(res=>{if(res&&res.ok)c.put('index.html',res.clone());return res})
   .catch(async()=>await c.match(r,{ignoreSearch:true})||await c.match('index.html'))));
  return}
 // Các file khác (font, thư viện Excel, icon): dùng bản đã lưu cho nhanh, cập nhật ngầm.
 e.respondWith(caches.open(V).then(async c=>{
  const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque'))c.put(r,res.clone());return res}).catch(()=>hit);
  return hit||net}))});
