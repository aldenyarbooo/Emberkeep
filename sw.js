const C='emberkeep-v45',F=['./','index.html','world.js','art.js','town.js','mapart.js','map.js','story.js','story2.js','quests.js','extras.js','towns.js','guests.js','life.js','words.js','letters.js','more.js','echoes.js','journeys.js','play.js','core.js','game.js','movers.js','manifest.json','icon.png','title.woff2','text.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('emberkeep-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
