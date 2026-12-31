# Plays the story thousands of times with random choices and reports dead ends, bad text and
# characters who show up unintroduced. Run from anywhere: python3 -I tools/check_story.py
import functools,http.server,pathlib,threading
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
JS=r"""()=>{
 const base=JSON.stringify(fresh()),found={},add=k=>found[k]=(found[k]||0)+1;
 for(let run=0;run<4000;run++){
  S=JSON.parse(base);S.earned=1e6;
  const p=run%8===0?1:run%8===1?0:.6;
  for(const b of Object.keys(BUILDINGS))if(Math.random()<p)S.built[b]=1;
  let metHesper=false;
  const play=ch=>{
   if(ch.build)S.built[ch.build]=1;
   let id=ch.start,steps=0;S.st.cur={ch:ch.id,node:id,note:''};
   while(steps++<30){
    const n=ch.nodes[id],at=ch.id+'.'+id;if(!n)return add('missing node '+at);
    S.st.cur.node=id;let text='';
    try{if(n.fx)n.fx();text=n.t().filter(Boolean).join(' ')}catch(e){return add('error '+at+' '+e.message)}
    if(/Mother Hesper/.test(text))metHesper=true;
    if(/undefined|NaN|\[object|\bfalse\b/.test(text))add('bad text '+at);
    if(/Sefa/.test(text)&&!F('sefa'))add('Sefa not introduced: '+at);
    if(/Hesper/.test(text)&&!metHesper)add('Hesper not introduced: '+at);
    if(/Kestra/.test(text)&&!S.built.lodge)add('Kestra without lodge: '+at);
    if(/Orrin|ORRIN/.test(text)&&!S.built.herbs)add('Orrin without herb hut: '+at);
    if(n.end){if(!n.sum())add('empty journal line '+at);S.st.done[ch.id]={d:'x',lit:true};return}
    const list=(n.c||[]).filter(c=>!c.if||c.if());
    if(!list.length)return add('dead end at '+at);
    const c=list[Math.floor(Math.random()*list.length)];if(c.fx)c.fx();
    id=c.chk?c.chk[Math.random()<.5?2:3]:c.to;
   }
   add('loop in '+ch.id);
  };
  for(const m of MAIN){
   play(m);S.did.hunt=3;S.did.vigil=1;S.did.fish=1;
   for(const s of CHAPTERS.filter(c=>c.side))if(!s.id.startsWith('dr')&&!S.st.done[s.id]&&Math.random()<.5&&s.when())play(s);
  }
 }
 return found;
}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(service_workers='block').new_page();errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)))
    g.goto('http://127.0.0.1:%d/'%srv.server_port);g.wait_for_timeout(700)
    for k,v in sorted(g.evaluate(JS).items()):print(v,k)
    print('page errors:',errs);b.close()
srv.shutdown()
