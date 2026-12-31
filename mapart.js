// Pixel art for the world map: trees, mountains, castles, ships and the creatures between them.
// oak and deadTree are shared with the town picture.
const art_=(key,w,h,fn,line)=>once('m-'+key,()=>sprite(w,h,fn,line||'#1a1422'));
const oak=(c,d,l)=>art_('oak'+c,11,13,R=>{R(5,8,2,5,'#4a3228');disc(R,5,5,5,4,c);disc(R,7,6,3,2,d);disc(R,3,3,2,1,l)});
const deadTree=c=>art_('dead'+c,9,12,R=>{R(4,2,1,10,c);R(2,5,2,1,c);R(2,3,1,2,c);R(5,7,2,1,c);R(7,4,1,3,c);R(4,0,1,2,c);R(3,11,3,1,c)});

const MA=(()=>{
const S=(key,w,h,fn,line='#151022')=>once('a-'+key,()=>sprite(w,h,fn,line));
const rr=s=>{const r=rnd(s*97+13);r();r();r();return r};
const poly=(R,pts,c)=>{const ys=pts.map(p=>p[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){const xs=[];for(let i=0;i<pts.length;i++){const [x0,y0]=pts[i],[x1,y1]=pts[(i+1)%pts.length];if((y0<=y+.5&&y1>y+.5)||(y1<=y+.5&&y0>y+.5))xs.push(x0+(y+.5-y0)*(x1-x0)/(y1-y0))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(Math.round(xs[i]),y,Math.max(1,Math.round(xs[i+1])-Math.round(xs[i])),1,c)}};
const line=(R,x0,y0,x1,y1,c,w=1)=>{const n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};

// ================= trees =================
// palettes: light, middle, dark
const fir=(p,w,h,tiers,snow)=>S(`fir${p[0]}${w}x${h}${snow?'s':''}`,w,h,R=>{
 const cx=w>>1,th=(h-3)/(tiers*.6+.4);R(cx-1,h-4,2,4,'#3c2a2c');
 for(let i=0;i<tiers;i++){const top=Math.round(i*th*.6),bot=Math.min(h-2,Math.round(top+th)),half=Math.max(1,Math.round((w/2-.6)*(.42+.58*(i+1)/tiers)));
  for(let y=top;y<bot;y++){const k=Math.round(half*(y-top+1)/(bot-top));
   R(cx-k,y,k*2+1,1,p[1]);if(k)R(cx-k,y,k,1,y>bot-3?p[1]:p[0]);if(k>1)R(cx+2,y,k-1,1,p[2]);
   if(snow&&y<top+(bot-top)*.55){R(cx-k,y,k*2+1,1,'#eef4fd');if(k)R(cx+1,y,k,1,'#b8c8e2')}}
  R(cx-half,bot-1,1,1,p[2]);R(cx+half,bot-1,1,1,p[2])}});
const canopy=(R,blobs,p,r)=>{
 for(const [x,y,a,b] of blobs)disc(R,x,y,a,b,p[1]);
 for(const [x,y,a,b] of blobs)disc(R,x+Math.round(a*.3),y+Math.round(b*.4),Math.max(1,a-2),Math.max(1,b-2),p[2]);
 for(const [x,y,a,b] of blobs)disc(R,x-Math.round(a*.32),y-Math.round(b*.4),Math.max(1,a>>1),Math.max(1,b>>1),p[0]);
 for(const [x,y,a,b] of blobs)for(let i=0;i<a+b;i++)R(x+Math.round((r()-.5)*a*1.5),y+Math.round((r()-.5)*b*1.5),1,1,r()<.5?p[0]:p[2])};
const SHAPE={round:[13,16,[5,10,3,6],[[6,6,6,5]]],broad:[19,17,[8,10,4,7],[[5,8,5,4],[13,8,5,4],[9,5,6,5]]],elm:[15,21,[6,11,3,10],[[7,5,6,4],[4,10,4,3],[10,10,4,3]]],
 poplar:[7,21,[3,17,1,4],[[3,9,3,8]]],clump:[17,13,[7,9,3,4],[[4,7,4,4],[12,7,4,4],[8,4,5,4]]],small:[9,11,[4,7,2,4],[[4,4,4,4]]]};
const leaf=(kind,p,seed=0,dot)=>S(`lf${kind}${p[1]}${seed}${dot||''}`,SHAPE[kind][0],SHAPE[kind][1],R=>{
 const [w,,t,blobs]=SHAPE[kind],r=rr(seed+w);R(t[0],t[1],t[2],t[3],'#4c352a');R(t[0]+t[2]-1,t[1],1,t[3],'#33211d');canopy(R,blobs,p,r);
 if(dot)for(const [x,y,a,b] of blobs)for(let i=0;i<5;i++)R(x+Math.round((r()-.5)*a*1.6),y+Math.round((r()-.5)*b*1.4),1,1,dot)});
const birch=(p,seed)=>S('birch'+p[1]+seed,11,19,R=>{R(4,7,2,12,'#ece8de');R(5,8,1,11,'#b8b4ac');for(const y of [10,13,16])R(4,y,1,1,'#2a2a30');R(5,18,1,1,'#2a2a30');canopy(R,[[5,5,4,4],[2,9,2,2],[8,8,2,2]],p,rr(seed+3))});
const willow=seed=>S('willow'+seed,19,19,R=>{R(8,9,3,10,'#4a3a28');R(6,17,7,2,'#4a3a28');canopy(R,[[9,6,8,5]],['#9ccc84','#72a46c','#4e7c58'],rr(8+seed));
 for(let x=1;x<18;x++){if(x>6&&x<12)continue;const len=3+((x*5+seed*3)%7);R(x,8,1,len,x%3===0?'#4e7c58':'#72a46c')}});
const ancient=(p,seed)=>S('ancient'+p[1]+seed,25,33,R=>{
 poly(R,[[6,33],[10,27],[10,13],[15,13],[15,27],[20,33]],'#5c3e30');R(13,14,2,17,'#3e2a24');R(10,16,1,10,'#7c5a44');R(8,31,2,2,'#3e2a24');R(11,19,2,3,'#241614');
 canopy(R,[[12,9,9,7],[5,15,5,4],[19,14,5,4],[13,4,6,4]],p,rr(seed+21))});
const cypress=c=>S('cypress'+c,7,19,R=>{R(3,16,1,3,'#3a2820');for(let y=0;y<17;y++){const k=y<3?0:y<7?1:y<14?2:1;R(3-k,y,k*2+1,1,c);R(4,y,k,1,'#22402e')}R(2,7,1,5,'#6a9a62')});
const snag=(c,v)=>S('snag'+c+v,15,19,R=>{
 if(v===2){R(5,10,5,9,c);line(R,5,10,4,7,c);line(R,9,10,11,6,c);R(6,11,3,1,'#d8b888');R(3,18,9,1,c);return}
 const L=(a,b,x,y)=>line(R,a,b,x,y,c);R(7-v,6,2,13,c);L(7-v,6,6+v,0);R(4,18,7,1,c);
 if(!v){L(7,11,2,6);L(3,7,1,3);L(8,8,12,4);L(11,5,11,1);L(8,13,13,11);L(5,3,4,1)}else{L(6,9,1,8);L(3,8,2,4);L(7,7,11,2);L(9,4,13,4);L(7,13,12,9);L(12,9,14,6)}});
const stump=()=>S('stump',8,6,R=>{R(1,1,6,5,'#6a4a32');R(1,0,6,2,'#d0a870');R(3,0,2,1,'#8a6440');R(0,5,8,1,'#4a3022')});
const log=()=>S('log',15,6,R=>{R(0,1,13,4,'#6a4a32');R(0,1,13,1,'#8a6444');R(12,0,3,6,'#d0a870');R(13,2,1,2,'#8a6440');R(4,0,2,1,'#5a8a40')});
const jungle=(p,seed)=>S('jg'+p[1]+seed,21,24,R=>{R(9,9,3,15,'#4a3a28');R(10,9,1,15,'#6e5838');R(6,22,9,2,'#4a3a28');canopy(R,[[10,7,9,5],[4,11,4,3],[16,11,4,3]],p,rr(seed+5));for(const x of [3,6,14,18])R(x,12,1,3+(x*seed)%5,'#2c6a3c');if(seed%2){R(5,9,2,2,'#ff7a4a');R(14,6,2,2,'#ff7a4a')}});
const palm=lean=>S('palm'+lean,21,23,R=>{const tx=10+lean*3;
 for(let y=8;y<23;y++){const x=10+Math.round(lean*3*Math.pow((22-y)/14,1.4));R(x,y,2,1,y%3?'#94704a':'#6a4a30')}
 for(const [dx,droop,len,c] of [[-1,.10,10,'#4f9a44'],[1,.10,10,'#3c8440'],[-1,.02,9,'#68b852'],[1,.02,9,'#4f9a44'],[-1,.3,7,'#3c8440'],[1,.3,7,'#2e6c38']])
  for(let i=0;i<len;i++){const x=tx+dx*i,y=Math.round(6+droop*i*i-(droop<.2?i*.55:i*.9));R(x,y,2,2,c)}
 R(tx-1,7,2,2,'#c08a30');R(tx+1,8,2,2,'#8a5a20')});
const kapok=(p,seed)=>S('kapok'+p[1]+seed,23,30,R=>{poly(R,[[7,30],[10,25],[11,9],[13,9],[14,25],[17,30]],'#8a7458');R(13,10,1,18,'#5e4c38');canopy(R,[[11,8,10,4],[6,11,5,3],[17,11,5,3],[12,4,6,3]],p,rr(seed+31));R(4,14,1,6,'#3c8440');R(19,13,1,8,'#3c8440')});
const banana=()=>S('banana',17,16,R=>{R(7,8,3,8,'#7a8a48');for(const [x,y] of [[0,7],[2,1],[8,0],[14,2],[16,9]]){line(R,8,8,x,y,'#68b852',3);line(R,9,8,x+1,y+1,'#3c8440')}R(9,9,2,4,'#e8c838')});
const fern=c=>S('fern'+c,13,8,R=>{for(const [x,y] of [[0,4],[2,1],[6,0],[10,1],[12,4]])line(R,6,7,x,y,c);R(6,1,1,2,'#8acc6a')});
const mush=(cap,v)=>S('mush'+cap+v,[19,11,17][v],[20,21,13][v],R=>{
 if(v===0){R(7,9,5,11,'#e4dccc');R(10,9,2,11,'#b4aaac');disc(R,9,8,9,6,cap);R(1,10,17,2,'#f2eada');R(4,4,3,2,'#fff6e4');R(12,3,2,2,'#fff6e4');R(13,7,3,1,'#fff6e4');R(8,2,1,1,'#fff6e4')}
 else if(v===1){R(4,9,3,12,'#d8d0e0');R(6,9,1,12,'#a8a0b8');poly(R,[[0,11],[5,0],[11,11]],cap);R(1,10,9,1,'#f2eada');R(4,5,2,2,'#fff6e4')}
 else{R(3,6,3,7,'#d8d0c0');disc(R,4,5,4,3,cap);R(11,8,3,5,'#d8d0c0');disc(R,12,7,4,3,cap);R(2,3,2,1,'#fff6e4');R(12,6,2,1,'#fff6e4')}});
const cactus=v=>S('cactus'+v,13,18,R=>{
 if(v===0){R(5,1,3,17,'#4f8a4a');R(5,1,1,17,'#7ab866');R(1,5,2,6,'#4f8a4a');R(3,9,2,2,'#4f8a4a');R(10,3,2,6,'#4f8a4a');R(8,8,2,2,'#4f8a4a');R(6,0,1,1,'#e86a8a')}
 else if(v===1){disc(R,6,14,4,3,'#5a9050');R(4,12,1,5,'#8ac070');R(7,12,1,5,'#3c6c3c');R(5,10,3,1,'#f0b040')}
 else{disc(R,5,14,3,3,'#5a9a54');disc(R,3,9,2,2,'#68a85e');disc(R,9,10,2,3,'#4a8448');R(3,6,1,1,'#ff5a7a');R(9,6,1,1,'#ffb040')}});
const bush=(c,d,dot)=>S('bush'+c+dot,9,7,R=>{disc(R,4,4,4,2,c);disc(R,5,5,3,1,d);R(2,2,1,1,dot);R(5,1,1,1,dot);R(6,4,1,1,dot);R(3,4,1,1,dot)});
const tuft=c=>S('tuft'+c,9,7,R=>{for(const [x,y] of [[1,2],[3,0],[5,1],[7,3]])line(R,4,6,x,y,c)});
const reeds=()=>S('reeds',11,12,R=>{for(const [x,h] of [[1,7],[3,11],[5,8],[7,10],[9,6]]){R(x,12-h,1,h,'#8a9a50');if(h>7)R(x,12-h,1,3,'#7a4a28')}});
const flowers=c=>S('flw'+c,11,6,R=>{for(const [x,y] of [[1,2],[4,0],[7,3],[9,1],[3,4]]){R(x,y+1,1,2,'#4a7a3a');R(x,y,2,1,c);R(x,y+1,1,1,'#ffe060')}},'#00000000');
const rock=(p,v,extra)=>S('rk'+p[1]+v+(extra||''),[9,15,21][v],[7,11,15][v],R=>{const w=[9,15,21][v],h=[7,11,15][v];
 poly(R,[[0,h],[0,h*.5],[w*.25,h*.15],[w*.55,0],[w,h*.4],[w,h]],p[1]);poly(R,[[w*.55,0],[w,h*.4],[w,h],[w*.5,h]],p[2]);poly(R,[[w*.25,h*.15],[w*.55,0],[w*.6,h*.3],[w*.3,h*.45]],p[0]);
 if(extra){R(Math.round(w*.3),h-3,2,2,extra);R(Math.round(w*.62),Math.round(h*.4),1,3,extra)}});
const crystal=(p,v)=>S('crys'+p[1]+v,[9,17,23][v],[15,22,29][v],R=>{
 const shard=(x,y,w,h)=>{poly(R,[[x,y+h],[x,y+w],[x+w/2,y],[x+w,y+w],[x+w,y+h]],p[1]);poly(R,[[x+w/2,y],[x+w,y+w],[x+w,y+h],[x+w/2,y+h]],p[2]);R(Math.round(x+w*.25),y+w,1,h-w-1,p[0]);R(Math.round(x+w/2),y+1,1,2,'#ffffff')};
 if(v===0)shard(1,0,7,15);else if(v===1){shard(0,9,6,13);shard(10,7,6,15);shard(4,0,8,22)}else{shard(0,13,7,16);shard(16,10,7,19);shard(3,6,7,23);shard(12,4,7,25);shard(7,0,9,29)}});

// ================= mountains =================
const ROCK={grey:['#817da4','#4c4870','#f8faff','#bac4e2','#66628c'],brown:['#9a7862','#624839','#eee2ce','#bca88e','#7e5c4a'],ice:['#9cb8d8','#5c7aa8','#ffffff','#c6dcf2','#7c98be'],
 ash:['#564b5c','#30283a','','','#433949'],pale:['#a8a8c8','#6e6e96','#fef0f4','#e2c2d8','#8a8aae'],green:['#7a8a6c','#4a5a4c','#e8ecf4','#b8c4d4','#62745a']};
const mountain=(name,w,h,seed,snowy=true)=>S(`mt${name}${w}-${seed}${snowy?'':'b'}`,w,h,R=>{
 const [lit,dk,snow,snow2,mid]=ROCK[name],r=rr(seed*7+w),cx=Math.round(w*(.4+r()*.2)),L=[],E=[],sp=[];
 let jl=0,jr=0,s=cx;const side=r()<.5,at=.3+r()*.3,bulge=w*(.05+r()*.09),peaky=.95+r()*.3;
 for(let y=0;y<h;y++){const t=(y+1)/h;jl=Math.max(-3,Math.min(3,jl+(r()-.5)*2.6));jr=Math.max(-3,Math.min(3,jr+(r()-.5)*2.6));
  let a=cx*Math.pow(t,peaky)+jl*Math.min(1,t*3),b=(w-1-cx)*Math.pow(t,peaky)+jr*Math.min(1,t*3);
  const hump=t>at?Math.max(0,1-Math.abs(t-at-.14)/.14)*bulge:0;if(side)a+=hump;else b+=hump;
  L[y]=Math.max(0,Math.round(cx-a));E[y]=Math.min(w-1,Math.max(Math.round(cx+b),L[y]));
  s+=(r()-.47)*2;s=Math.max(L[y]+1,Math.min(E[y]-1,s));sp[y]=Math.round(y<3?cx:s)}
 for(let y=0;y<h;y++){R(L[y],y,E[y]-L[y]+1,1,lit);R(sp[y],y,Math.max(0,E[y]-sp[y]+1),1,dk)}
 // ribs and gullies running down both faces
 const rib=(left,c,c2)=>{let y=3+Math.floor(r()*h*.6),x=left?L[y]+r()*(sp[y]-L[y]):sp[y]+r()*(E[y]-sp[y]);const len=4+r()*h*.45;
  for(let j=0;j<len&&y<h;j++,y++){x+=(left?-1:1)*r()*1.1;const X=Math.round(x);if(X<=L[y]||X>=E[y]-1)break;R(X,y,1,1,c);if(j%3)R(X+1,y,1,1,c2)}};
 for(let i=0;i<w/6;i++){rib(true,mid,lit);rib(false,mid,dk)}
 for(let i=0;i<w/14;i++)rib(true,dk,mid);
 if(snowy&&snow){let edge=h*.3;for(let x=0;x<w;x++){edge=Math.max(h*.18,Math.min(h*.46,edge+(r()-.5)*4));
   const low=edge+(r()<.16?r()*h*.2+2:0);
   for(let y=0;y<low&&y<h;y++){if(x<L[y]||x>E[y])continue;if(y>edge-2&&(x+y)%2)continue;R(x,y,1,1,x<sp[y]?snow:snow2)}}
  for(let i=0;i<w/10;i++)rib(r()<.5,snow2,snow2)}
 for(let i=0;i<w/2;i++){const y=h-1-Math.floor(r()*h*.2),x=L[y]+r()*(E[y]-L[y]-1);R(x,y,1+(i%3),1,i%2?mid:dk)}
},'#1e1830');
const hill=(c,l,d,w,h,seed,crown='#2e5a40')=>S('hill'+c+w+seed,w,h+7,R=>{const m=w>>1,r=rr(seed+w),half=y=>Math.round(m*Math.sqrt(Math.max(0,1-((h-1-y)/h)**2)));
 for(let y=0;y<h;y++){const s=half(y),Y=y+7;R(m-s,Y,s*2,1,c);const e=Math.round(s*(.75-y/h*.6));R(m+e,Y,s-e,1,d);if(y<h*.6){const a=Math.round(s*(.82-y/h*.5));R(m-a,Y,Math.round(a*.9),1,l)}if(y>h-3)R(m-s,Y,s*2,1,d)}
 for(let i=0;i<w/2;i++){const y=2+Math.floor(r()*(h-3)),s=half(y);R(m-s+r()*s*2,y+7,2,1,r()<.5?l:d)}
 for(let i=0;i<3+seed;i++){const x=Math.round(m+(r()-.5)*w*.62),y=Math.round(8+r()*h*.45+Math.abs(x-m)/w*h*.5);for(let j=0;j<8;j++){const k=Math.round(j*.4);R(x-k,y-8+j,k*2+1,1,crown);if(j>2)R(x+1,y-8+j,k,1,'#1e3a32')}R(x,y,1,2,'#4a3226')}},'#26341f');
const mesa=(w,h,seed)=>S(`mesa${w}x${h}-${seed}`,w,h,R=>{const r=rr(seed),m=w>>1;
 for(let y=0;y<h;y++){const step=Math.floor(y/(h/4)),k=Math.round(w*.27+step*w*.07+(y>h-5?(y-h+5)*2:0));R(m-k,y,k*2,1,y<2?'#e8a264':y%5===4?'#8c4c30':'#ac603a');R(m+Math.round(k*.35),y,Math.round(k*.65),1,y%5===4?'#6a3424':'#84442c')}
 for(let i=0;i<w/4;i++){const x=m-w*.3+r()*w*.6;R(x,3+r()*h*.4,1,3+r()*h*.4,'#8c4c30')}},'#2a1618');
const volcano=(w,h,seed)=>S('volc'+w,w,h,R=>{const r=rr(seed),m=w>>1,cr=Math.round(w*.14),top=Math.round(h*.08),E=[];
 let j=0;for(let y=top;y<h;y++){const t=(y-top)/(h-1-top);j=Math.max(-2,Math.min(2,j+(r()-.5)*2));const k=Math.min(m-1,Math.round(cr+(m-cr-1)*Math.pow(t,1.55)+j*t*2));E[y]=k;
  R(m-k,y,k*2,1,'#5a4a5a');R(m-k,y,Math.round(k*.5),1,'#6e5a68');R(m+Math.round(k*.15),y,Math.round(k*.85),1,'#3a2e40')}
 for(let i=0;i<w/3;i++){let y=top+4+Math.floor(r()*(h-top)*.7),x=m+(r()-.5)*E[y]*1.7;const len=5+r()*h*.3,c=r()<.5?'#2c2232':'#766270';for(let n=0;n<len&&y<h;n++,y++){x+=(x<m?-1:1)*r()*1.2;if(Math.abs(x-m)>E[y]-2)break;R(x,y,1,1,c)}}
 disc(R,m,top,cr,Math.round(h*.06),'#2a2030');disc(R,m,top,cr-2,Math.round(h*.06)-2,'#c8361a');disc(R,m-1,top,cr-5,Math.max(1,Math.round(h*.06)-3),'#ff8a24');disc(R,m-3,top,Math.max(2,cr>>2),1,'#ffe060');
 for(const [dx,len] of [[-.7,.82],[-.15,.5],[.35,.93],[.75,.6]]){let x=m+dx*cr,y=top+Math.round(h*.06);
  while(y<top+(h-top)*len){x+=dx*.55+(r()-.5)*2.2;R(x-1,y,4,1,'#8a1e18');R(x,y,2,1,y<h*.45?'#ffb030':'#ff5a20');if(y<h*.25)R(x,y,1,1,'#ffe878');y++}
  disc(R,Math.round(x),Math.min(h-3,y),3,2,'#ff5a20');R(x-1,Math.min(h-3,y),3,1,'#ffb030')}
 for(let i=0;i<w/2.2;i++){const x=m+(r()-.5)*(w-8),y=h-2-r()*h*.1;R(x,y,3,2,i%2?'#2c2232':'#4a3c4c');if(i%7===0)R(x,y+1,2,1,'#ff5a20')}
},'#160e1e');
const smoke=(w,h,seed)=>S(`smoke${w}-${seed}`,w,h,R=>{const r=rr(seed);for(let i=0;i<16;i++){const t=i/15,x=w*.3+t*w*.45+(r()-.5)*w*.14,y=h-6-t*(h-14),rad=Math.round(4+t*w*.14);
  disc(R,Math.round(x),Math.round(y),rad,Math.round(rad*.75),`rgba(${78+t*46|0},${68+t*46|0},${84+t*46|0},${.72-t*.38})`);disc(R,Math.round(x-rad*.3),Math.round(y-rad*.3),rad>>1,rad>>2,`rgba(196,180,196,${.3-t*.15})`)}},'#00000000');

// ================= buildings =================
const WALL={grey:['#c8c4d6','#9c97b0','#6c6886'],tan:['#e4d4ac','#c0aa82','#8c785a'],white:['#fbfaff','#d8d4e8','#a29cbc'],dark:['#8e8ba6','#68647f','#474360'],wood:['#b98c5c','#93683f','#65442a']};
const ROOF={red:['#c0503c','#86302a'],blue:['#5a6cae','#394478'],gold:['#d4a844','#96702a'],green:['#548a5c','#346040'],plum:['#8a5a9a','#5c3868'],brown:['#96643e','#684028'],rose:['#dc6a8a','#a04460'],teal:['#40a0a4','#266a74']};
const flag=(R,x,y,c)=>{R(x,y,1,9,'#3a2830');R(x+1,y,7,4,c);R(x+1,y+1,8,2,c);R(x+2,y+1,2,2,'#ffe9a0')};
const wall=(R,x,y,w,h,s)=>{R(x,y,w,h,s[1]);R(x,y,w,1,s[0]);for(let i=x;i<x+w-1;i+=4)R(i,y-2,2,2,s[1]);
 for(let j=y+4;j<y+h-1;j+=4){R(x,j,w,1,s[2]+'55');for(let i=x+((j-y)%8?2:5);i<x+w-1;i+=7)R(i,j-3,1,3,s[2]+'88')}R(x,y+h-2,w,2,s[2])};
const cone=(R,mx,base,half,rh,roof)=>{for(let i=0;i<rh;i++){const k=Math.round(half*(i+1)/rh);R(mx-k,base-rh+i,k*2+1,1,roof[0]);if(k)R(mx+1,base-rh+i,k,1,roof[1]);if(i%3===2&&k>1)R(mx-k+1,base-rh+i,k*2-1,1,roof[1]+'66')}R(mx-half-1,base-1,half*2+3,1,roof[1])};
// a tower standing with its left edge at x, foot at base
const tower=(R,x,base,w,h,s,roof,flagC)=>{const top=base-h,mx=x+(w>>1);R(x,top,w,h,s[1]);R(x,top,Math.max(1,w>>2),h,s[0]);R(x+w-Math.max(2,Math.round(w/3)),top,Math.max(2,Math.round(w/3)),h,s[2]);
 for(let j=top+5;j<base-2;j+=5)R(x,j,w,1,s[2]+'55');
 if(roof){cone(R,mx,top+1,(w>>1)+1,Math.round(w*1.15),roof);R(mx,top-Math.round(w*1.15)-4,1,5,'#e8d8a8');if(flagC)flag(R,mx,top-Math.round(w*1.15)-9,flagC)}
 else{R(x-1,top-1,w+2,3,s[1]);R(x-1,top+1,w+2,1,s[2]);for(let i=x-1;i<x+w+1;i+=3)R(i,top-3,2,2,s[0]);if(flagC)flag(R,mx,top-12,flagC)}
 for(let j=top+6;j<base-7;j+=10){R(mx-1,j,2,4,'#241c34');R(mx-1,j,1,2,'#ffd86a')}};
const door=(R,cx,base,hw,h)=>{disc(R,cx,base-h+hw,hw,hw,'#241820');R(cx-hw,base-h+hw,hw*2+1,h-hw,'#241820');for(let i=cx-hw+1;i<=cx+hw-1;i+=2)R(i,base-h+3,1,h-3,'#6a5244');R(cx-hw,base-h+hw+2,hw*2+1,1,'#6a5244')};
const win=(R,x,y)=>{R(x,y,2,3,'#241c34');R(x,y,2,2,'#ffd86a')};

const lowmarch=()=>S('lowmarch',112,96,R=>{const s=WALL.grey;
 disc(R,56,84,55,10,'#355f86');disc(R,56,82,48,8,'#6a8a58');
 wall(R,18,48,76,20,s);tower(R,15,68,11,32,s,ROOF.red);tower(R,86,68,11,32,s,ROOF.red);
 R(38,30,36,40,s[1]);R(38,30,8,40,s[0]);R(64,30,10,40,s[2]);for(let j=36;j<68;j+=6)R(38,j,36,1,s[2]+'66');cone(R,56,31,20,17,ROOF.blue);
 tower(R,35,50,8,24,s,ROOF.red);tower(R,70,50,8,24,s,ROOF.red);tower(R,51,30,10,16,s,ROOF.blue,'#e8b030');
 for(const x of [44,50,60,66])win(R,x,40);for(const x of [47,55,63])win(R,x,52);
 wall(R,12,62,88,20,s);tower(R,4,84,13,34,s,ROOF.red,'#c0394a');tower(R,96,84,13,34,s,ROOF.red,'#c0394a');
 tower(R,39,84,11,30,s);tower(R,62,84,11,30,s);R(50,58,12,24,s[1]);R(50,58,12,2,s[0]);for(let i=50;i<62;i+=4)R(i,55,2,3,s[1]);
 door(R,56,84,6,17);R(54,61,4,6,'#c0394a');R(55,63,2,2,'#ffe060');for(const x of [24,32,78,86])win(R,x,68);R(20,66,4,11,'#c0394a');R(88,66,4,11,'#c0394a');
 R(50,84,13,9,'#9a6c42');for(let y=86;y<93;y+=2)R(50,y,13,1,'#6a4628')});

const vhalis=()=>S('vhalis',124,104,R=>{const s=WALL.tan,r=rr(5);
 disc(R,62,94,60,9,'#8a8478');
 tower(R,14,70,12,44,s,ROOF.gold);tower(R,100,70,12,30,s);R(100,36,4,5,'#00000000');
 // the broken high tower
 tower(R,80,66,14,54,s);for(const [x,h] of [[79,9],[83,4],[90,13],[93,7]])R(x,9,3,h,'#4a4458');
 R(30,40,58,40,s[1]);R(30,40,12,40,s[0]);R(74,40,14,40,s[2]);
 disc(R,59,40,20,18,'#d4a844');disc(R,64,43,13,13,'#a87c2c');disc(R,52,33,6,6,'#f4d474');R(38,40,43,5,s[1]);R(38,40,43,1,s[0]);
 R(57,14,5,9,s[1]);cone(R,59,15,5,9,ROOF.gold);R(59,1,1,7,'#ffe9a0');
 for(let x=34;x<86;x+=8){disc(R,x+2,54,2,2,'#241c34');R(x,54,5,8,'#241c34');R(x+1,55,1,3,'#ffd86a')}
 tower(R,28,60,9,30,s,ROOF.plum);
 wall(R,8,72,44,20,s);wall(R,72,72,44,20,s);wall(R,52,66,20,26,s);door(R,62,92,8,22);R(60,69,5,5,'#e8b030');
 tower(R,2,94,13,30,s,ROOF.gold,'#7a5ac0');tower(R,109,94,13,24,s);
 for(const x of [18,30,82,96])win(R,x,78);
 // time has had its way
 R(92,72,10,6,'#00000000');poly(R,[[88,72],[92,78],[97,70],[102,72]],'#6a5a48');
 for(let i=0;i<120;i++){const x=6+r()*112,y=60+r()*32;if(r()<.6&&(x<30||x>84))R(x,y,2,2,r()<.5?'#4a7a48':'#689a58')}
 for(let i=0;i<22;i++){const x=4+r()*114,y=92+r()*9;R(x,y,3+r()*4,2+r()*3,i%2?s[2]:s[1])}});

const ysmere=()=>S('ysmere',170,128,R=>{const s=WALL.white,r=rr(9);
 disc(R,85,112,83,14,'#8f9ab0');disc(R,85,109,78,12,'#c8c4d8');
 // high city
 tower(R,58,70,10,44,s,ROOF.blue,'#e8b84a');tower(R,102,70,10,48,s,ROOF.rose,'#e8b84a');
 R(62,44,46,34,s[1]);R(62,44,9,34,s[0]);R(96,44,12,34,s[2]);disc(R,85,44,17,17,'#e8b84a');disc(R,90,47,11,12,'#b8862a');disc(R,78,37,5,5,'#ffe494');R(68,44,35,5,s[1]);R(68,44,35,1,s[0]);
 tower(R,80,30,10,12,s,ROOF.gold,'#c0394a');for(let x=66;x<104;x+=7){R(x,56,3,8,'#4a4070');R(x,56,3,2,'#ffd86a')}
 tower(R,40,84,9,48,s,ROOF.teal);tower(R,122,84,9,40,s,ROOF.blue);tower(R,26,92,8,34,s,ROOF.rose);tower(R,138,92,8,40,s,ROOF.gold);
 // houses stepping down the hill
 const roofs=[ROOF.rose,ROOF.blue,ROOF.gold,ROOF.teal,ROOF.red,ROOF.plum];
 for(const [y,x0,x1] of [[76,48,122],[86,30,140],[96,18,154]])for(let x=x0;x<x1;x+=9+Math.floor(r()*4)){const h=7+Math.floor(r()*7),w=8;R(x,y-h+8,w,h,s[r()<.5?1:0]);R(x+5,y-h+8,3,h,s[2]);cone(R,x+4,y-h+9,5,5,roofs[Math.floor(r()*6)]);win(R,x+2,y-h+11)}
 wall(R,12,104,146,14,s);for(let x=12;x<=152;x+=28)tower(R,x,120,9,22,s,x%56===12?ROOF.blue:ROOF.rose);door(R,85,118,7,15);
 for(const x of [24,52,108,136]){disc(R,x+3,116,3,3,'#3a5a88');R(x,116,7,3,'#3a5a88')}});

const ilvane=()=>S('ilvane',118,80,R=>{const s=WALL.white,r=rr(4);
 disc(R,59,66,57,11,'#b8b0a0');
 tower(R,30,44,9,26,s,ROOF.blue,'#e8b84a');tower(R,78,44,9,30,s,ROOF.blue,'#e8b84a');R(44,30,30,24,s[1]);R(65,30,9,24,s[2]);cone(R,59,31,17,13,ROOF.blue);for(const x of [48,56,64])win(R,x,38);
 for(const [y,x0,x1] of [[46,16,100],[55,10,104]])for(let x=x0;x<x1;x+=10+Math.floor(r()*3)){const h=8+Math.floor(r()*5);R(x,y-h+9,8,h,s[r()<.4?0:1]);R(x+5,y-h+9,3,h,s[2]);cone(R,x+4,y-h+10,5,5,r()<.75?ROOF.blue:ROOF.teal);win(R,x+2,y-h+12)}
 wall(R,8,60,100,11,s);for(const x of [6,34,74,102])tower(R,x,72,10,20,s,ROOF.blue);door(R,59,71,6,12);
 for(const x of [20,44,88]){R(x,71,5,9,'#8a623e');for(let y=72;y<80;y+=2)R(x,y,5,1,'#5c3e28')}});

const skarn=()=>S('skarn',124,100,R=>{const s=WALL.dark,r=rr(8);
 poly(R,[[0,100],[18,54],[30,60],[46,18],[60,0],[72,22],[82,16],[100,52],[124,100]],'#74709a');
 poly(R,[[60,0],[72,22],[82,16],[100,52],[124,100],[68,100],[74,54],[62,30]],'#48446c');
 poly(R,[[46,18],[60,0],[72,22],[66,20],[62,30],[56,19],[50,28]],'#f6f8ff');poly(R,[[72,22],[82,16],[89,30],[82,27],[78,33]],'#c4ceea');
 for(let i=0;i<40;i++){const x=14+r()*96,y=34+r()*60;line(R,x,y,x+(x<62?-4:4),y+6+r()*8,x<62?'#5e5a86':'#38345a')}
 tower(R,30,72,11,24,s,ROOF.brown);tower(R,82,70,11,30,s,ROOF.brown);R(46,44,32,28,s[1]);R(46,44,7,28,s[0]);R(68,44,10,28,s[2]);for(let i=46;i<78;i+=5)R(i,41,3,3,s[0]);
 tower(R,56,46,12,22,s,ROOF.brown,'#e8641a');for(const x of [50,60,70]){win(R,x,52);win(R,x,61)}
 wall(R,24,76,76,19,s);tower(R,18,97,12,28,s,null,'#e8641a');tower(R,94,97,12,28,s,null,'#e8641a');tower(R,44,97,10,26,s);tower(R,70,97,10,26,s);
 R(52,76,20,19,s[2]);door(R,62,96,8,17);for(const x of [34,40,84,90]){R(x,82,2,3,'#241c34');R(x,82,2,2,'#ffb03a')}
 for(const x of [50,73]){R(x,86,2,6,'#4a3428');R(x-1,83,4,3,'#ff7a28');R(x,82,2,2,'#ffe060')}
 line(R,62,96,58,100,'#b4aec4',5)});

const smallKeep=v=>S('keep'+v,66,62,R=>{const r=rr(v+2);
 if(v===0){const s=WALL.grey;disc(R,33,54,31,7,'#8a9a70');R(22,24,22,30,s[1]);R(36,24,8,30,s[2]);cone(R,33,25,13,13,ROOF.red);tower(R,8,54,11,30,s,ROOF.red,'#c0394a');tower(R,47,54,11,30,s,ROOF.red);wall(R,17,42,32,14,s);door(R,33,55,5,11);win(R,28,30);win(R,36,30)}
 else if(v===1){const s=WALL.tan;disc(R,33,54,31,7,'#8a9a70');wall(R,8,38,50,18,s);tower(R,23,44,20,30,s);for(const x of [27,36]){win(R,x,22);win(R,x,32)}flag(R,33,3,'#3f7ac0');tower(R,4,58,9,22,s,ROOF.green);tower(R,53,58,9,22,s,ROOF.green);door(R,33,57,5,12)}
 else if(v===2){poly(R,[[2,60],[16,38],[50,38],[64,60]],'#7a9050');poly(R,[[40,38],[50,38],[64,60],[46,60]],'#5a6e3c');const s=WALL.wood;R(22,18,22,22,s[1]);R(35,18,9,22,s[2]);cone(R,33,19,15,13,ROOF.brown);win(R,27,25);win(R,37,25);
  for(let x=6;x<61;x+=4){const y=48+Math.round(Math.abs(x-33)*-.06+3);R(x,y-9,3,13,s[1]);R(x+2,y-9,1,13,s[2]);R(x+1,y-11,1,2,s[0])}door(R,33,57,5,11);flag(R,33,0,'#e8b030')}
 else{const s=WALL.white;disc(R,33,54,31,7,'#8a9a70');R(14,32,32,24,s[1]);R(38,32,8,24,s[2]);poly(R,[[12,33],[20,22],[40,22],[48,33]],ROOF.blue[0]);R(12,32,36,2,ROOF.blue[1]);tower(R,45,56,11,36,s,ROOF.blue);for(const x of [18,26,34]){disc(R,x+2,39,2,2,'#3a3a70');R(x,39,5,8,'#3a3a70');R(x+2,40,1,6,'#ffd86a')}door(R,30,55,3,8);R(29,12,2,11,'#e8d8a8');R(26,15,8,2,'#e8d8a8')}
 for(let i=0;i<14;i++)R(4+r()*56,56+r()*5,2,2,i%2?'#4a7a48':'#8a8a98')});

const spire=()=>S('spire',46,124,R=>{
 disc(R,23,62,14,58,'#8a5ac818');
 poly(R,[[8,124],[16,70],[18,24],[29,24],[31,70],[39,124]],'#726a9e');poly(R,[[25,24],[29,24],[31,70],[39,124],[26,124]],'#3e386a');poly(R,[[16,70],[18,24],[21,24],[20,70],[14,124],[8,124]],'#948cbc');
 for(let y=30;y<120;y+=3){const x=23+Math.round(Math.sin(y/9)*(3+(y-24)/14));R(x,y,2,2,'#d8a8ff');R(x-1,y+1,1,1,'#8a5ac8')}
 for(let y=36;y<112;y+=16){R(21,y,4,7,'#1c1430');R(22,y+1,2,4,'#e8c8ff')}
 for(const [y,w] of [[24,19],[58,19],[92,27]]){R(23-(w>>1),y,w,3,'#8a82b4');R(23-(w>>1),y+2,w,1,'#3e386a');for(let x=23-(w>>1);x<23+(w>>1);x+=4)R(x,y-2,2,2,'#948cbc')}
 poly(R,[[13,24],[18,10],[18,24]],'#726a9e');poly(R,[[29,24],[29,10],[34,24]],'#3e386a');
 disc(R,23,13,5,5,'#c488ff');disc(R,22,11,2,2,'#f4e4ff');for(const [x,y] of [[10,8],[35,5],[37,18],[8,22],[23,0]]){R(x,y,3,4,'#c9a0ff');R(x+1,y-1,1,1,'#f4e4ff')}},'#120c22');

const ziggurat=()=>S('zig',108,74,R=>{const tiers=[[36,12,36],[26,27,56],[16,42,76],[6,57,96]];
 for(const [x,y,w] of tiers){R(x,y,w,16,'#d8b070');R(x,y,w,2,'#f4d898');R(x+w-Math.round(w*.18),y,Math.round(w*.18),16,'#a87c48');for(let j=y+5;j<y+16;j+=4){R(x,j,w,1,'#a87c4866');for(let i=x+((j%8)?3:8);i<x+w;i+=11)R(i,j-3,1,3,'#a87c4888')}}
 R(46,14,16,59,'#e8c488');for(let y=16;y<73;y+=3)R(46,y,16,1,'#8a6438');R(44,14,2,59,'#8a6438');R(62,14,2,59,'#8a6438');
 R(43,1,22,12,'#d8b070');R(58,1,7,12,'#a87c48');cone(R,54,2,13,0,ROOF.gold);R(41,0,26,3,'#f4d898');R(50,4,8,9,'#2a1a20');R(52,7,4,3,'#ffb03a');
 for(const [x,y] of [[30,10],[75,10],[10,40],[95,40]]){R(x,y+1,3,4,'#6a4a2a');R(x-1,y-2,5,3,'#ff7a28');R(x,y-4,3,3,'#ffe060')}
 for(const x of [22,80]){R(x,62,6,11,'#c8a468');R(x+1,58,4,4,'#c8a468');R(x+1,59,1,1,'#2a1a20');R(x+4,59,1,1,'#2a1a20')}});
const obelisk=()=>S('obelisk',11,40,R=>{poly(R,[[2,37],[3,6],[5,0],[8,6],[9,37]],'#d0ac70');poly(R,[[5,0],[8,6],[9,37],[5,37]],'#94704a');for(let y=10;y<34;y+=4)R(4,y,3,2,'#6a4a28');R(5,1,1,3,'#fff0b0');R(0,36,11,4,'#b89460')});

const aqueduct=()=>S('aqueduct',150,46,R=>{const s=WALL.grey,r=rr(3);
 const span=(x,h)=>{R(x,46-h,9,h,s[1]);R(x,46-h,3,h,s[0]);R(x+7,46-h,2,h,s[2]);for(let y=46-h+4;y<46;y+=5)R(x,y,9,1,s[2]+'77');R(x-2,44,13,2,s[2])};
 for(let i=0;i<8;i++){const x=2+i*20,whole=i!==4&&i<7;span(x,i===4?18:i===7?25:34);if(whole){R(x+9,12,11,6,s[1]);disc(R,x+14,24,6,7,'#00000000');poly(R,[[x+9,18],[x+9,24],[x+12,18]],s[1]);poly(R,[[x+20,18],[x+20,24],[x+17,18]],s[2])}}
 R(0,8,80,5,s[1]);R(0,8,80,1,s[0]);R(100,8,42,5,s[1]);R(100,8,42,1,s[0]);R(2,6,76,2,'#4a7a9a');R(80,9,4,3,'#6aa0c0');R(81,12,2,30,'#8ac0d8aa');
 for(let i=0;i<50;i++){const x=r()*140,y=10+r()*14;R(x,y,2,2+r()*4,r()<.5?'#4a7a48':'#689a58')}
 for(let i=0;i<14;i++)R(82+r()*20,38+r()*6,3+r()*4,2+r()*3,i%2?s[1]:s[2])});

const lighthouse=()=>S('light',48,84,R=>{
 poly(R,[[24,16],[0,6],[0,28]],'#fff0a033');poly(R,[[24,16],[48,6],[48,28]],'#fff0a033');disc(R,24,16,11,9,'#fff0a044');
 poly(R,[[4,84],[10,72],[20,68],[33,69],[44,84]],'#6e6a80');poly(R,[[26,68],[33,69],[44,84],[27,84]],'#4c485e');
 poly(R,[[15,72],[19,24],[29,24],[33,72]],'#eeeaf6');poly(R,[[25,24],[29,24],[33,72],[27,72]],'#b8b0cc');
 for(const y of [32,46,60]){const k=Math.round((y-24)/12);R(19-k,y,11+k*2,7,'#c4404c');R(27+k-1,y,3,7,'#8c2834')}
 for(const y of [40,54]){R(23,y,2,4,'#2a2440')}door(R,24,72,3,8);
 R(16,22,17,3,'#4a3a58');for(let x=16;x<33;x+=3)R(x,19,1,3,'#4a3a58');R(19,12,11,10,'#ffe9a0');R(19,12,2,10,'#fff8d0');for(const x of [21,27])R(x,12,1,10,'#6a5a48');cone(R,24,13,7,8,ROOF.red);R(24,0,1,5,'#3a2a38')});

const greatOak=()=>S('gmoak',104,100,R=>{const r=rr(14);
 poly(R,[[24,100],[38,90],[42,52],[62,52],[66,90],[82,100],[62,96],[56,100],[48,96]],'#62402f');poly(R,[[56,52],[62,52],[66,90],[82,100],[62,96],[54,72]],'#402a22');
 for(const [x0,y0,x1,y1] of [[44,58,26,42],[58,56,80,40],[50,54,50,34],[42,70,20,58],[62,68,88,56]])line(R,x0,y0,x1,y1,'#62402f',3);
 for(let i=0;i<14;i++){const x=43+r()*16;line(R,x,54+r()*20,x+(r()-.5)*3,80+r()*12,i%2?'#402a22':'#7e5840')}
 canopy(R,[[52,28,32,22],[22,42,20,13],[82,40,19,13],[36,18,18,13],[68,18,18,13],[52,11,15,10],[13,56,11,8],[92,54,11,8]],['#5ca070','#347250','#245440'],r);
 canopy(R,[[40,32,13,9],[66,34,12,8]],['#68ac78','#3c7c56','#2a5c46'],r);
 disc(R,52,78,4,6,'#201410');R(50,76,1,2,'#ffd86a');R(54,76,1,2,'#ffd86a');
 for(const [x,y] of [[26,54],[40,52],[78,50],[86,62],[16,64],[68,54]]){R(x,y-6,1,6,'#3a2a20');disc(R,x,y+1,2,2,'#ffd86a');R(x,y,1,1,'#ffffff')}
 for(let i=0;i<30;i++)R(14+r()*76,8+r()*40,1,1,'#ffe9a0')});

const skull=()=>S('skull',72,52,R=>{
 disc(R,36,22,31,20,'#e8e0cc');R(18,30,37,16,'#e8e0cc');disc(R,44,25,21,16,'#c8bfa8');disc(R,32,19,23,15,'#e8e0cc');disc(R,24,13,10,7,'#f8f2e2');
 disc(R,24,27,8,8,'#2a2030');disc(R,49,27,8,8,'#2a2030');disc(R,25,29,4,4,'#4a3a58');R(33,32,6,9,'#4a3a40');R(35,30,2,3,'#4a3a40');
 for(let x=21;x<53;x+=6){R(x,44,4,7,'#e8e0cc');R(x+3,44,1,7,'#a89e88')}R(19,43,35,2,'#8a806c');
 line(R,40,3,36,12,'#8a806c');line(R,36,12,39,17,'#8a806c');line(R,5,24,14,30,'#a89e88');
 for(const [x,y] of [[6,42],[61,44],[9,47]]){disc(R,x+3,y+2,5,3,'#5a8a48');R(x+2,y,2,1,'#88b860')}});
const ribs=()=>S('ribs',100,44,R=>{const sp=x=>7+Math.round((x-50)*(x-50)/230);
 for(let i=0;i<7;i++){const x=14+i*12,top=sp(x),h=40-top;for(let j=0;j<h;j++){const k=Math.round(Math.sin(j/h*2.7)*9);R(x+k-3,top+j,3,1,j<4?'#f8f2e2':'#e8e0cc');R(x+k-1,top+j,1,1,'#a89e88')}}
 for(let x=6;x<94;x++){R(x,sp(x),1,4,'#e8e0cc');R(x,sp(x)+3,1,1,'#a89e88');if(x%6<3)R(x,sp(x)-2,1,2,'#f8f2e2')}
 for(let x=4;x<96;x+=11){R(x,40,6,3,'#5a8a48');R(x+1,39,2,1,'#88b860')}});
const tusks=()=>S('tusk',70,50,R=>{
 disc(R,35,15,15,13,'#ded6c2');disc(R,40,18,9,10,'#bcb29c');poly(R,[[27,22],[43,22],[39,40],[31,40]],'#ded6c2');poly(R,[[37,22],[43,22],[39,40],[36,40]],'#bcb29c');disc(R,35,11,3,3,'#8a806c');
 for(const x of [27,42]){disc(R,x+1,20,3,3,'#2a2030')}
 for(const s of [-1,1])for(let i=0;i<=40;i++){const t=i/40,x=35+s*(5+25*Math.sin(t*2.05)),y=30+15*Math.sin(t*3.5);disc(R,Math.round(x),Math.round(y),t<.6?2:1,t<.6?2:1,s<0?'#fff8e8':'#f0e8d4')}
 for(const x of [8,58,33]){R(x,45,7,3,'#8a98b4');R(x+1,45,4,1,'#ffffff')}});
const menhir=v=>S('menhir'+v,13,24,R=>{poly(R,[[1,24],[2-v%2,7],[5,1+v],[10,3],[12,9],[11,24]],'#928ea2');poly(R,[[8,3],[10,3],[12,9],[11,24],[7,24]],'#625e7a');R(3,7,2,6,'#aeaabc');R(5,9,2,1,'#c9a0ff');R(5,11,1,3,'#c9a0ff');R(4,13,3,1,'#c9a0ff');R(2,20,3,3,'#5a8a48')});
const altar=()=>S('altar',28,13,R=>{R(3,5,4,8,'#6a6680');R(21,5,4,8,'#6a6680');R(0,1,28,5,'#928ea2');R(0,1,28,1,'#b4b0c2');R(12,0,4,2,'#e8b030')});
const column=(h,v)=>S('col'+h+v,11,h,R=>{R(2,3,7,h-6,'#d0cadc');R(2,3,2,h-6,'#ece8f4');R(7,3,2,h-6,'#948eac');R(5,3,1,h-6,'#b4aec4');R(0,h-4,11,4,'#aca6bc');R(1,h-5,9,1,'#d0cadc');
 if(v){poly(R,[[2,3],[4,0],[6,3],[9,1],[9,4],[2,4]],'#d0cadc')}else{R(0,0,11,3,'#e0dcea');R(1,3,9,1,'#948eac')}R(3,h-10,2,5,'#689a58')});
const stairHole=()=>S('stair',56,36,R=>{disc(R,28,18,27,17,'#8a87a0');disc(R,28,19,23,14,'#565270');disc(R,28,20,21,13,'#171020');
 for(let i=0;i<11;i++){const a=3.5+i*.42,x=28+Math.cos(a)*(17-i*1.1),y=20+Math.sin(a)*(10-i*.6)+i*.4;R(x-3,y,8,3,i<4?'#b4aec4':i<7?'#7a7690':'#45415c')}
 for(const [x,y] of [[3,9],[47,8],[24,0]]){R(x,y,5,11,'#928ea2');R(x+3,y,2,11,'#625e7a');R(x+1,y+3,2,2,'#c9a0ff')}});
const campsite=()=>S('camp',46,32,R=>{
 disc(R,23,27,22,5,'#8a7a50');
 const tent=(x,y,w,h,c,d)=>{poly(R,[[x,y+h],[x+w/2,y],[x+w,y+h]],c);poly(R,[[x+w/2,y],[x+w,y+h],[x+w*.7,y+h]],d);poly(R,[[x+w*.36,y+h],[x+w/2,y+h*.45],[x+w*.64,y+h]],'#171020');R(x+(w>>1),y-3,1,4,'#8a6a4a')};
 tent(1,6,21,20,'#66528a','#43345e');tent(28,9,17,16,'#a8804c','#7a5834');flag(R,11,0,'#e8641a');
 R(23,27,10,3,'#5a3a28');R(25,25,6,3,'#7a5238');disc(R,28,23,3,4,'#ff7a28');R(27,21,3,5,'#ffb03a');R(28,19,1,4,'#fff0a0');R(21,27,2,2,'#8a87a0');R(34,27,2,2,'#8a87a0')});
const windmill=v=>S('mill'+v,38,48,R=>{
 poly(R,[[11,48],[14,19],[25,19],[28,48]],v?'#b8b4c4':'#dcccA4');poly(R,[[21,19],[25,19],[28,48],[22,48]],v?'#86829a':'#a89470');cone(R,19,21,9,11,v?ROOF.blue:ROOF.red);
 door(R,19,48,3,9);win(R,18,32);R(12,40,15,1,'#8a7458');
 const a=v?.4:0;for(let q=0;q<4;q++){const c=Math.cos(q*1.5708+.78+a),s=Math.sin(q*1.5708+.78+a);for(let d=3;d<20;d++){R(19+c*d,19+s*d,1,1,'#4a3428');if(d>6)for(let o=1;o<5;o++)R(19+c*d-s*o,19+s*d+c*o,1,1,o===4||d%4===3?'#a89878':'#f4efe2')}}
 disc(R,19,19,2,2,'#3a2420')});

const HOUSE={cottage:[19,18],long:[31,18],tall:[17,26],chapel:[25,38],inn:[33,28],barn:[25,22],hut:[13,13]};
const house=(kind,roof,wallc)=>S('h'+kind+roof+wallc,HOUSE[kind][0],HOUSE[kind][1],R=>{const s=WALL[wallc],rf=ROOF[roof],[w,h]=HOUSE[kind];
 const gable=(x,y,wd,rh)=>{for(let i=0;i<rh;i++){const inset=Math.round((rh-1-i)*(wd*.22)/rh)+0;R(x+inset,y+i,wd-inset*2,1,i%3===2?rf[1]:rf[0]);R(x+wd-inset-3,y+i,3,1,rf[1])}R(x,y+rh-1,wd,1,rf[1])};
 const body=(x,y,wd,ht)=>{R(x,y,wd,ht,s[1]);R(x,y,2,ht,s[0]);R(x+wd-4,y,4,ht,s[2]);if(wallc!=='grey'){R(x,y,wd,1,'#5a3c2c');R(x,y+ht-1,wd,1,'#5a3c2c');for(let i=x+5;i<x+wd-3;i+=8)R(i,y,1,ht,'#5a3c2c')}};
 const chimney=(x,y)=>{R(x,y,3,6,'#6a6478');R(x-1,y,5,1,'#8a849a')};
 if(kind==='cottage'){chimney(13,1);body(2,9,15,9);gable(0,2,19,8);door(R,7,18,1,6);win(R,11,11)}
 else if(kind==='long'){chimney(5,1);chimney(24,1);body(2,9,27,9);gable(0,2,31,8);door(R,15,18,2,7);for(const x of [5,10,20,25])win(R,x,11)}
 else if(kind==='tall'){chimney(12,1);body(2,10,13,16);gable(0,1,17,10);R(1,17,15,1,'#5a3c2c');door(R,6,26,1,6);win(R,4,12);win(R,10,12);win(R,10,20)}
 else if(kind==='chapel'){body(8,22,15,16);gable(6,13,19,10);tower(R,1,38,9,24,s,ROOF[roof]);R(5,0,1,6,'#e8d8a8');R(3,2,5,1,'#e8d8a8');door(R,16,38,2,8);disc(R,16,26,2,2,'#ffd86a')}
 else if(kind==='inn'){chimney(6,1);chimney(23,0);body(3,11,27,17);gable(0,2,33,10);R(2,19,29,1,'#5a3c2c');door(R,15,28,2,8);for(const x of [6,11,20,25]){win(R,x,14);win(R,x,22)}R(30,18,3,1,'#3a2a20');R(30,19,3,5,'#e8b030');R(31,21,1,1,'#7a4a20')}
 else if(kind==='barn'){body(2,11,21,11);gable(0,2,25,10);R(9,13,7,9,'#3a2420');line(R,9,13,15,21,'#c8b088');line(R,15,13,9,21,'#c8b088');disc(R,12,8,1,1,'#2a1a18')}
 else{for(let i=0;i<8;i++)R(6-Math.ceil(i*.85),i,Math.ceil(i*.85)*2+1,1,i%3===2?rf[1]:rf[0]);body(2,8,9,5);door(R,6,13,1,4)}});
const well=()=>S('well',13,16,R=>{R(2,9,9,7,'#928ea2');R(8,9,3,7,'#625e7a');R(3,10,7,2,'#20304a');R(2,3,1,7,'#6a4a30');R(10,3,1,7,'#6a4a30');cone(R,6,5,6,5,ROOF.brown)});
const stall=c=>S('stall'+c,19,16,R=>{R(2,6,1,10,'#6a4a30');R(16,6,1,10,'#6a4a30');R(2,10,15,4,'#93683f');for(let x=0;x<19;x+=3){R(x,2,3,5,x%6?'#f4efe2':c);R(x,7,2,1,x%6?'#f4efe2':c)}for(const [x,cl] of [[4,'#d84a3a'],[7,'#e8b030'],[10,'#5a9a48'],[13,'#d84a3a']])R(x,9,2,2,cl)});
const fence=()=>S('fence',21,7,R=>{R(0,2,21,1,'#b98c5c');R(0,4,21,1,'#93683f');for(let x=0;x<21;x+=5){R(x,0,2,7,'#93683f');R(x,0,1,1,'#b98c5c')}});
const hay=()=>S('hay',11,9,R=>{disc(R,5,5,5,3,'#e4c458');disc(R,6,6,3,2,'#b89030');R(5,0,1,2,'#b89030');R(2,3,3,1,'#f8e08a')});
const sheep=v=>S('sheep'+v,10,8,R=>{disc(R,5,3,3,2,'#f4f0e8');R(v?8:0,1,2,3,'#2a2430');R(3,6,1,2,'#2a2430');R(7,6,1,2,'#2a2430');R(4,5,4,1,'#cac4bc')});
const cow=()=>S('cow',13,9,R=>{R(2,2,8,4,'#f0ece4');R(4,2,3,3,'#5a3a30');R(8,3,2,2,'#5a3a30');R(10,1,3,3,'#f0ece4');R(10,0,1,1,'#c8a878');R(12,0,1,1,'#c8a878');R(3,6,1,3,'#3a2a2a');R(9,6,1,3,'#3a2a2a')});
const horse=c=>S('horse'+c,13,11,R=>{R(3,4,7,3,c);R(2,1,2,5,c);R(0,1,3,2,c);R(2,0,1,1,c);R(3,7,1,4,c);R(5,7,1,3,c);R(9,7,1,4,c);R(10,4,2,1,'#2a1a18');R(11,5,1,3,'#2a1a18');R(3,2,1,3,'#2a1a18')});
const deer=stag=>S('deer'+stag,13,14,R=>{R(3,7,7,3,'#a8743e');R(2,4,2,5,'#a8743e');R(0,3,3,2,'#a8743e');if(stag){for(const [x,y,h] of [[2,0,4],[4,1,3]])R(x,y,1,h,'#ecdcb4');R(0,1,2,1,'#ecdcb4');R(5,1,2,1,'#ecdcb4')}R(3,10,1,4,'#5a3a20');R(5,10,1,3,'#5a3a20');R(9,10,1,4,'#5a3a20');R(10,7,1,2,'#f4f0e8')});
const camel=()=>S('camel',19,16,R=>{R(4,7,10,4,'#c89858');disc(R,7,6,2,3,'#c89858');disc(R,12,6,2,3,'#c89858');R(13,3,2,6,'#c89858');R(14,2,4,2,'#c89858');for(const x of [4,6,11,13])R(x,11,1,5,'#94683a');R(8,5,3,4,'#b8404a')});
const yurt=c=>S('yurt'+c,25,20,R=>{disc(R,12,9,11,7,'#e4dccc');R(1,10,23,9,'#d0c4b0');R(16,10,8,9,'#a89c8a');disc(R,9,7,6,3,'#f4eee0');R(1,10,23,2,c);R(1,16,23,1,c);door(R,12,19,3,8);R(11,0,3,3,'#5a4a5a')});
const tents=c=>S('tent'+c,17,13,R=>{poly(R,[[0,13],[8,0],[17,13]],c);poly(R,[[8,0],[17,13],[12,13]],'#00000055');poly(R,[[5,13],[8,6],[11,13]],'#171020')});

// ================= ships and the sea =================
const foam=(R,x,y,w)=>{R(x,y,w,1,'#d8f0f8aa');R(x+4,y+2,w-9,1,'#8ac0d888');R(x-4,y+1,5,1,'#d8f0f8aa')};
const sail=(R,x,y,w,h,c,d,stripe,emblem)=>{for(let j=0;j<h;j++){const b=Math.round(Math.sin((j+.5)/h*3.14)*3);R(x+b,y+j,w,1,c);R(x+b+w-3,y+j,3,1,d);if(stripe)for(let i=3;i<w-3;i+=6)R(x+b+i,y+j,3,1,stripe)}R(x-1,y-1,w+2,1,'#4a3020');if(emblem){const cx=x+(w>>1)+2,cy=y+(h>>1);R(cx-1,cy-4,2,9,emblem);R(cx-4,cy-1,8,2,emblem)}};
const carrack=c=>S('carrack'+c,78,70,R=>{
 foam(R,6,64,66);
 poly(R,[[4,44],[16,48],[60,48],[64,42],[74,41],[66,58],[58,65],[18,65],[8,56]],'#8a5632');poly(R,[[10,56],[68,54],[58,65],[18,65]],'#64391f');
 R(4,36,14,12,'#9a6438');R(4,36,14,2,'#c89058');R(58,38,16,6,'#9a6438');R(58,37,16,2,'#c89058');for(let x=5;x<18;x+=4)R(x,32,2,4,'#64391f');R(4,32,14,1,'#c89058');
 for(const y of [50,55])R(10,y,56,1,'#c89058');for(let x=20;x<60;x+=8){R(x,58,3,3,'#1c1014');R(x,57,3,1,'#c89058')}for(const x of [7,12])win(R,x,40);
 for(const [x,h] of [[20,42],[40,47],[57,32]])R(x,47-h,2,h+1,'#4a3020');line(R,70,42,77,30,'#4a3020',2);
 sail(R,11,13,19,14,'#f0e8d2','#c4b8a0');sail(R,28,4,24,13,'#f6f0dc','#c8bca4',null,c);sail(R,29,21,23,19,'#f0e8d2','#c4b8a0',null,c);sail(R,50,21,15,15,'#f0e8d2','#c4b8a0');
 poly(R,[[64,18],[76,31],[63,37]],'#e0d6bc');for(const [x,y] of [[21,1],[41,0],[58,11]]){R(x,y,7,2,c);R(x+7,y+1,3,1,c)}});
const galley=c=>S('galley'+c,70,48,R=>{
 foam(R,6,43,56);for(let x=15;x<56;x+=6){line(R,x,36,x-6,45,'#c89058');R(x-7,45,4,1,'#d8f0f8aa')}
 poly(R,[[2,28],[10,33],[54,33],[62,30],[70,33],[60,40],[12,40]],'#7a4a2c');R(12,33,46,2,'#c89058');R(14,37,42,1,'#5c3420');R(2,24,3,9,'#7a4a2c');R(1,22,4,3,'#e8b030');R(62,31,6,2,'#c89058');
 R(33,3,2,31,'#4a3020');sail(R,19,6,28,21,'#f4ecd8','#c8bca4',c);R(34,0,8,3,c);for(let x=17;x<54;x+=5)disc(R,x,33,2,2,x%2?c:'#e8b030')});
const longship=c=>S('long'+c,66,46,R=>{
 foam(R,7,41,52);for(let x=14;x<54;x+=5){line(R,x,35,x-5,42,'#b8844e')}
 poly(R,[[3,22],[8,30],[14,33],[52,33],[58,30],[63,20],[62,33],[54,40],[12,40],[5,33]],'#6e4428');R(12,33,42,2,'#a8744a');R(14,37,38,1,'#4c2c18');
 line(R,62,22,61,11,'#6e4428',3);disc(R,63,9,3,3,'#6e4428');R(64,8,1,1,'#ffd24a');R(65,10,1,2,'#6e4428');R(58,7,4,2,'#c0394a');line(R,3,24,1,15,'#6e4428',2);R(1,13,4,3,'#6e4428');
 R(32,3,2,31,'#4a3020');sail(R,17,6,29,21,'#f4ecd8','#c8bca4',c);R(33,0,7,3,c);for(let x=14;x<54;x+=6){disc(R,x,32,3,3,x%12===2?c:'#e8d8b0');R(x,32,1,1,'#8a8a9a')}});
const cog=c=>S('cog'+c,44,42,R=>{foam(R,5,37,34);poly(R,[[2,25],[9,28],[34,28],[42,23],[37,35],[31,37],[10,37]],'#8a5632');R(8,28,30,2,'#c89058');R(10,33,26,1,'#5c3420');R(2,21,8,7,'#9a6438');R(2,20,8,2,'#c89058');
 R(21,2,2,27,'#4a3020');sail(R,9,5,23,19,'#f0e8d2','#c4b8a0',null,c);poly(R,[[34,9],[41,22],[31,24]],'#d8ccb0');R(22,0,7,3,c)});
const fisher=c=>S('fisher'+c,26,24,R=>{foam(R,5,20,17);poly(R,[[1,15],[25,15],[20,21],[6,21]],'#7a4a2a');R(2,15,22,1,'#c89058');R(12,1,1,15,'#4a3020');poly(R,[[14,2],[23,13],[14,13]],'#f0e8d2');poly(R,[[11,4],[4,13],[11,13]],c);R(19,12,2,3,'#3a4a7a');R(19,10,2,2,'#e8b890')});
const rowboat=()=>S('row',20,11,R=>{poly(R,[[0,3],[20,3],[16,9],[4,9]],'#8a5632');R(2,4,16,2,'#4c2c18');R(1,3,18,1,'#c89058');line(R,7,4,2,10,'#c89058');R(10,0,3,3,'#5a6a9a');R(10,1,2,1,'#e8b890')});
const kraken=()=>S('kraken',128,96,R=>{
 disc(R,64,82,60,11,'#8ac0d844');disc(R,64,83,44,8,'#d8f0f855');
 const arm=(x,len,lean,curl,th)=>{let X=x,Y=84,a=-1.5708+lean;for(let i=0;i<len;i++){a+=i>len*.58?curl:-curl*.12;X+=Math.cos(a)*1.1;Y+=Math.sin(a)*1.1;const rad=Math.max(1,Math.round(th*(1-i/len*.85)));disc(R,Math.round(X),Math.round(Y),rad,rad,'#8a3a6a');R(Math.round(X-rad*.5),Math.round(Y-rad*.5),2,2,'#b0548a');if(i%5===2&&rad>1)R(Math.round(X+rad*.4),Math.round(Y),2,2,'#f0accc')}};
 arm(22,66,-.22,-.14,5);arm(108,66,.22,.14,5);arm(40,50,-.42,.15,4);arm(90,50,.42,-.15,4);
 disc(R,65,66,17,19,'#8a3a6a');disc(R,69,70,11,13,'#6c2a54');disc(R,59,56,7,8,'#a84e84');
 for(const x of [57,73]){disc(R,x,71,4,4,'#ffd24a');R(x-1,68,2,7,'#1c1014')}
 disc(R,65,86,34,5,'#3c6c94');for(let x=34;x<98;x+=9)R(x,83+(x%5),6,1,'#d8f0f8');
 for(const x of [22,40,90,108]){R(x-7,84,14,2,'#d8f0f8');R(x-4,87,9,1,'#8ac0d8')}});
const serpent=c=>S('serpent'+c,112,48,R=>{const d='#2a5a58';
 const hump=(x,r)=>{for(let a=0;a<=3.1416;a+=.05){const X=x+Math.cos(a)*r,Y=40-Math.sin(a)*r;disc(R,Math.round(X),Math.round(Y),4,4,c)}for(let a=.3;a<2.9;a+=.32){const X=x+Math.cos(a)*(r+5),Y=40-Math.sin(a)*(r+5);R(X-1,Y-1,3,3,'#8ae0c0')}for(let a=.2;a<3;a+=.25){R(x+Math.cos(a)*(r-2),40-Math.sin(a)*(r-2),2,2,d)}};
 hump(16,11);hump(42,14);hump(68,11);
 line(R,82,40,90,22,c,7);disc(R,97,17,9,7,c);R(99,18,13,4,c);R(99,25,10,3,d);R(101,22,9,3,'#3a1620');for(let x=101;x<110;x+=3){R(x,22,1,2,'#ffffff')}disc(R,97,14,2,2,'#ffd24a');R(97,13,1,3,'#1c1014');
 for(const [x,y] of [[88,10],[84,15],[82,21]])line(R,x+5,y+4,x,y,'#8ae0c0',2);
 R(0,40,112,8,'#00000000');for(const x of [2,28,54,79]){R(x,41,20,2,'#d8f0f8');R(x+3,44,13,1,'#8ac0d8aa')}});
const whale=v=>S('whale'+v,60,36,R=>{foam(R,6,31,44);disc(R,24,24,21,9,'#4a6a94');disc(R,22,28,17,4,'#b8cce0');for(let x=10;x<32;x+=4)R(x,29,1,3,'#8aa4c4');disc(R,29,21,13,5,'#5c80ac');
 line(R,41,23,50,14,'#4a6a94',5);poly(R,[[52,15],[44,7],[51,9],[54,13],[57,8],[60,6],[58,15]],'#4a6a94');R(9,22,3,2,'#101020');R(9,22,1,1,'#ffffff');
 if(!v){for(const [x,y] of [[13,12],[13,9],[13,6],[11,3],[9,2],[7,4],[15,3],[17,2],[19,4],[13,14]])R(x,y,2,3,'#d8f0f8')}});
const dolphins=()=>S('dolph',34,18,R=>{for(const [ox,oy] of [[0,4],[17,0]]){for(let i=0;i<13;i++){const y=oy+Math.round(Math.pow((i-6)/3.6,2))+3;R(ox+i,y,1,i>2&&i<10?4:2,'#5c80ac');if(i>3&&i<9)R(ox+i,y+3,1,1,'#c8dcec')}R(ox+6,oy+1,2,2,'#5c80ac');R(ox+13,oy+5,2,4,'#5c80ac');R(ox+1,oy+7,1,1,'#101020')}foam(R,4,14,24)});
const stack=(w,h,seed)=>S(`stk${w}x${h}-${seed}`,w,h,R=>{const r=rr(seed);poly(R,[[1,h-2],[w*.18,h*.3],[w*.42,0],[w*.68,h*.14],[w*.82,h*.5],[w-1,h-2]],'#7e788c');poly(R,[[w*.55,h*.07],[w*.68,h*.14],[w*.82,h*.5],[w-1,h-2],[w*.55,h-2]],'#565270');
 for(let i=0;i<w/2;i++){const x=w*.2+r()*w*.6,y=h*.2+r()*h*.6;line(R,x,y,x+(r()-.5)*3,y+4,'#666080')}disc(R,Math.round(w*.45),Math.round(h*.14),Math.round(w*.14),2,'#5a8a48');R(0,h-3,w,2,'#e0f0f8');R(2,h-1,w-4,1,'#8ac0d8');R(w*.3,h*.1,3,1,'#ffffff')});
const floe=(n,seed)=>S(`floe${n}-${seed}`,n,Math.round(n*.55),R=>{const h=Math.round(n*.55),r=rr(seed);poly(R,[[0,h*.5],[n*.2,0],[n*.7,h*.1],[n,h*.55],[n*.65,h],[n*.2,h*.85]],'#aac8e4');poly(R,[[0,h*.4],[n*.2,0],[n*.7,h*.05],[n,h*.45],[n*.65,h*.75],[n*.2,h*.65]],'#eef6fd');line(R,n*.3,h*.2,n*(.5+r()*.2),h*.55,'#aac8e4')},'#4a70a0');
const berg=(w,h,seed)=>S(`berg${w}-${seed}`,w,h,R=>{const r=rr(seed),m=w*(.4+r()*.2);poly(R,[[0,h-3],[w*.2,h*.35],[w*.34,h*.55],[m,0],[w*.68,h*.45],[w*.82,h*.3],[w,h-3]],'#eef7fd');poly(R,[[m,0],[w*.68,h*.45],[w*.82,h*.3],[w,h-3],[m+3,h-3],[m-1,h*.5]],'#a6c4e2');
 line(R,w*.2,h*.35,w*.3,h-4,'#c8def0');R(0,h-4,w,2,'#7aa4cc');R(3,h-2,w-6,2,'#5a8ab4aa');R(0,h-4,w*.3,1,'#ffffff')},'#35568a');
const wreck=()=>S('wreck',60,44,R=>{foam(R,6,39,46);for(let i=0;i<30;i++)R(27+Math.round(i*.35),i,3,1,'#4a3020');line(R,24,8,44,4,'#4a3020',2);poly(R,[[30,9],[47,14],[42,21],[38,18],[35,24],[31,20]],'#aaa290');
 poly(R,[[2,24],[14,31],[34,34],[52,28],[56,38],[46,42],[14,40]],'#6a4028');for(const y of [34,37])line(R,8,y-4,50,y,'#452818');R(20,33,7,6,'#1c1014');for(const x of [36,41,46])line(R,x,30,x+2,20,'#6a4028',2);R(2,22,3,6,'#6a4028')});

return{S,poly,ROCK,kapok,banana,fir,leaf,birch,willow,ancient,cypress,snag,stump,log,jungle,palm,fern,mush,cactus,bush,tuft,reeds,flowers,rock,crystal,mountain,hill,mesa,volcano,smoke,
 lowmarch,vhalis,ysmere,ilvane,skarn,smallKeep,spire,ziggurat,obelisk,aqueduct,lighthouse,greatOak,skull,ribs,tusks,menhir,altar,column,stairHole,campsite,windmill,house,well,stall,fence,hay,sheep,cow,horse,deer,camel,yurt,tents,
 carrack,galley,longship,cog,fisher,rowboat,kraken,serpent,whale,dolphins,stack,floe,berg,wreck};
})();
