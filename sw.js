/* Russia Study Guide by Abdul Basit (@basitbruhhh). © 2026–2027. All rights reserved. Pages always try the internet first, so new dates show up at once.
   Without internet the last saved copy opens. Photos, fonts and styles are kept on the phone. */
const NAME='russia-study-guide-1',BASE=new URL('./',self.location).href;
self.addEventListener('install',e=>{e.waitUntil(self.skipWaiting())});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(no-scam|true|russia-study)-guide/.test(x)&&x!==NAME).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(r,x)=>{if(x&&x.ok&&x.type==='basic'){const c=x.clone();return caches.open(NAME).then(k=>k.put(r,c))}};
/* after the first visit the page asks for itself, its files and the other main pages of its language */
self.addEventListener('message',e=>{const w=e.data&&e.data.warm;if(!Array.isArray(w))return;e.waitUntil(Promise.all(w.slice(0,90).filter(u=>String(u).indexOf(BASE)===0).map(u=>caches.open(NAME).then(c=>c.match(u)).then(m=>m||fetch(u).then(x=>put(u,x)))).map(p=>p&&p.catch(()=>{}))))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||r.url.indexOf(BASE)!==0)return;
  if(r.mode==='navigate'){const key=u.origin+u.pathname,saved=()=>caches.match(key),net=fetch(r).then(x=>{e.waitUntil(Promise.resolve(put(key,x)));return x}),slow=new Promise(ok=>setTimeout(()=>saved().then(m=>{if(m)ok(m)}),4000));
    e.respondWith(Promise.race([net,slow]).catch(()=>saved().then(m=>m||(key===BASE?Response.error():Response.redirect(BASE,302)))));return}
  if(/\/a\/(p|f)\//.test(u.pathname)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{e.waitUntil(Promise.resolve(put(r,x)));return x})));return}
  e.respondWith(fetch(r).then(x=>{e.waitUntil(Promise.resolve(put(r,x)));return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
