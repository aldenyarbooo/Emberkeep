// Clouds over the town, one drawing for each real type. Loaded after town.js.
// Each layer is painted once onto a wide strip that wraps round, covering the share of sky it should, then slid
// along by the wind at its own height. A strip is only repainted when the weather or the light changes.
const SKY_W=536,SKY_H=94,SEEN_H=58;// SEEN_H: the part of the strip above the mountains, where coverage is counted
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
// shadow to highlight
const CLOUD_TONES={
 day:{fair:['#93a8c8','#b6c8e0','#d9e6f3','#f2f7fc','#ffffff'],dull:['#7c889e','#939eb2','#adb7c8','#c8d0dc','#e0e5ec'],dark:['#4c556a','#5c667c','#6e788e','#828ca0','#98a1b2'],thin:['#dfeaf6','#eaf2fa','#f4f8fd','#fbfdff','#ffffff']},
 gold:{fair:['#a07c98','#c698a4','#ecbcaa','#fbdcb8','#fff2d2'],dull:['#70708a','#8c8498','#aa98a0','#c8aea6','#e2c8b0'],dark:['#454861','#585870','#6e687e','#887a88','#a48e92'],thin:['#f0c8b4','#f8d6b8','#fde4c4','#ffeed0','#fff6e0']},
 red:{fair:['#54406e','#86507e','#c0667e','#ee8e74','#ffc08a'],dull:['#3e3c5c','#564a6a','#765a74','#9a6c78','#c0867c'],dark:['#2a2c48','#383656','#4a4264','#604e6e','#7a5e76'],thin:['#b0688a','#d67e86','#f09a80','#fcb88a','#ffd4a0']},
 night:{fair:['#171c3c','#20274c','#2b335c','#38416e','#475082'],dull:['#151930','#1d223e','#272d4c','#32395a','#3e466a'],dark:['#0e1122','#14182c','#1b2038','#242a46','#2e3452'],thin:['#323a66','#3a4272','#444c80','#50588e','#5c669c']},
 moon:{fair:['#1e2548','#2c3560','#414c7c','#5e6a9c','#8490bc'],dull:['#1a203c','#262d4e','#363e62','#4a5278','#626c92'],dark:['#111528','#181d34','#222842','#2e3552','#3c4464'],thin:['#4a5486','#5a6496','#6c76a8','#808aba','#98a2cc']}};
// smooth noise that wraps round the strip
function skyNoise(seed,cw,ch){
 const nx=Math.max(1,Math.round(SKY_W/cw)),ny=Math.ceil(SKY_H/ch)+2,r=rnd(seed),v=Array.from({length:nx*ny},()=>r()),e=t=>t*t*(3-2*t);
 return(x,y)=>{const a=x/SKY_W*nx,b=y/ch,i=Math.floor(a),j=Math.floor(b),u=e(a-i),w=e(b-j),at=(p,q)=>v[(p%nx)+q*nx];
  return(at(i,j)*(1-u)+at(i+1,j)*u)*(1-w)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*w};
}
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const dither=(x,y)=>BAYER[(y&3)*4+(x&3)]/16-.47;
function strip(draw){
 const c=mk(SKY_W,SKY_H),g=c.getContext('2d'),im=g.createImageData(SKY_W,SKY_H),d=im.data;
 const put=(x,y,c3,a=1)=>{y=Math.round(y);if(y<0||y>=SKY_H)return;x=((Math.round(x)%SKY_W)+SKY_W)%SKY_W;const i=(y*SKY_W+x)*4,b=d[i+3]/255,o=a+b*(1-a);if(!o)return;
  for(let k=0;k<3;k++)d[i+k]=(c3[k]*a+d[i+k]*b*(1-a))/o;d[i+3]=o*255};
 const covered=()=>{let n=0;for(let i=3;i<SEEN_H*SKY_W*4;i+=4)if(d[i]>40)n++;return n/(SEEN_H*SKY_W)};
 draw(put,covered);g.putImageData(im,0,0);return c;
}
// a field of cloud: the thickest share of the noise becomes cloud, so the amount comes out exact
function field(put,n,tones,o){
 const v=new Float32Array(SKY_W*SKY_H),seen=[];
 for(let y=0;y<SKY_H;y++)for(let x=0;x<SKY_W;x++){const k=o.f(x,y);v[y*SKY_W+x]=k;if(y<SEEN_H&&(x+y)%3===0)seen.push(k)}
 seen.sort((a,b)=>a-b);
 const cut=n>=.97?-1:seen[Math.min(seen.length-1,Math.floor(seen.length*(1-n)))],top=seen[Math.floor(seen.length*.98)],from=Math.max(cut,seen[0]),span=Math.max(.04,top-from);
 const at=(x,y)=>v[Math.max(0,Math.min(SKY_H-1,Math.round(y)))*SKY_W+((Math.round(x)%SKY_W)+SKY_W)%SKY_W];
 for(let y=0;y<SKY_H;y++)for(let x=0;x<SKY_W;x++){
  const k=v[y*SKY_W+x];if(k<=cut)continue;
  const deep=(k-from)/span,lit=(k-at(x-o.lx*2,y-o.ly*2))/span;
  const tone=Math.max(0,Math.min(4,Math.round(o.mid+lit*o.relief-(deep-.5)*o.belly+dither(x,y)*(o.grain??.5))));
  const edge=cut<0?1:Math.min(1,(k-cut)/(span*o.soft));
  if(o.soft>.3||edge>.5+dither(x,y))put(x,y,tones[tone],o.alpha*(o.soft>.3?Math.max(.15,edge):1));
 }
}
// one heaped cloud: overlapping balls on a flat base, shaded like solid things
function heap(put,x,base,w,h,tones,r,lx,ly,dim=0){
 const balls=[],n=Math.max(3,Math.round(w/7));
 for(let i=0;i<n;i++){const u=(i+.5)/n*2-1,up=Math.pow(Math.max(0,1-u*u),.7),rad=Math.max(2,w*(.13+.1*r())*(.6+.5*up));balls.push([u*w*.42,-Math.max(rad*.3,(h-rad)*up*(.45+.55*r())),rad]);if(up>.5)balls.push([u*w*.36+r()*3,-rad*.5,rad*1.05])}
 const x0=-Math.ceil(w*.62),x1=-x0,y0=-Math.ceil(h*1.25);
 for(let j=y0;j<=0;j++)for(let i=x0;i<=x1;i++){
  let best=-1,nx=0,ny=0;
  for(const [bx,by,rad] of balls){const dx=(i-bx)/rad,dy=(j-by)/rad,q=dx*dx+dy*dy;if(q<1){const z=Math.sqrt(1-q)*rad+rad*.25;if(z>best){best=z;nx=dx;ny=dy}}}
  if(best<0)continue;
  const low=-j/h;let tone=2.3+(nx*lx+ny*ly)*1.9-(low<.3?(.3-low)*(ly<0?4.5:-2):0)-dim+dither(i+999,j+999)*.5;
  put(x+i,base+j,tones[Math.max(0,Math.min(4,Math.round(tone)))]);
 }
}
const PAINT={
 cumulus(put,covered,n,t,l){const r=rnd(77),all=[];
  // far ones are small and near the mountains, near ones big and high
  const add=()=>{const near=r(),w=12+near*near*46*(n>.35?1.25:1),h=w*(.3+r()*.16);all.push([r()*SKY_W,Math.max(h+2,72-near*54+r()*6),w,h])};
  const want=n*.92;let area=0;while(area<want*1.02*SKY_W*SEEN_H&&all.length<220){add();const c=all[all.length-1];if(c[1]-c[3]<SEEN_H)area+=c[2]*c[3]*.95}
  all.sort((a,b)=>a[2]-b[2]);for(const c of all)heap(put,...c,t.fair,r,l.x,l.y);
  for(let i=0;i<120&&covered()<want;i++){const w=14+r()*34;heap(put,r()*SKY_W,16+r()*50,w,w*.36,t.fair,r,l.x,l.y)}},
 tower(put,covered,n,t,l){const r=rnd(31);PAINT.cumulus(put,covered,n*.55,t,l);
  for(let i=0;i<40&&(i<4||covered()<n);i++){const w=44+r()*34;heap(put,i*SKY_W/4+r()*70,82-r()*8,w,w*(.95+r()*.35),t.fair,r,l.x,l.y,.35);heap(put,i*SKY_W/4+r()*70,86,w*1.2,12,t.dull,r,l.x,l.y,1)}},
 cb(put,covered,n,t,l){const r=rnd(19);
  for(let k=0;k<2;k++){const x=90+k*270+r()*40,w=70+r()*18;
   // the anvil, spread flat where the cloud can rise no further
   for(let y=0;y<11;y++){const half=w*(1.15-Math.abs(y-3)*.085);for(let i=-half;i<=half;i++){const ragged=Math.sin(i*.35+k)*1.6+Math.sin(i*.13)*2;if(y<1.5+ragged*.5)continue;const tone=3.6-y*.22+(i*l.x/half)*.9+dither(i+999,y)*.9;put(x+i+6*l.x,26+y,t.fair[Math.max(0,Math.min(4,Math.round(tone)))])}}
   for(let s=0;s<5;s++)heap(put,x+Math.sin(s*2+k)*6,46+s*11,w*(.55+s*.11),20,t.fair,r,l.x,l.y,s*.42);
   heap(put,x,92,w*1.5,16,t.dark,r,l.x,l.y,.6)}
  // and the dark ragged deck overhead
  const a=skyNoise(5,80,16),b=skyNoise(6,20,7);
  field((x,y,c,al)=>{if(y<14+a(x,40)*22)put(x,y,c,al)},Math.min(.9,n+.1),t.dark,{f:(x,y)=>a(x,y)*.6+b(x,y)*.35+(1-y/SKY_H)*.7,lx:l.x,ly:l.y,mid:1.8,relief:3,belly:2,alpha:.96,soft:.2})},
 strato(put,covered,n,t,l){const a=skyNoise(21,58,11),b=skyNoise(22,19,7),c=skyNoise(23,7,4);
  field(put,n,n>.8?t.dull:t.fair.map((x,i)=>x.map((v,k)=>(v+t.dull[i][k])/2)),{f:(x,y)=>a(x,y)*.56+b(x,y)*.3+c(x,y)*.14,lx:l.x,ly:l.y,mid:2.1,relief:4.2,belly:1.7,alpha:1,soft:.1})},
 stratus(put,covered,n,t,l){const a=skyNoise(41,150,15),b=skyNoise(42,48,6);
  field(put,n,t.dull,{f:(x,y)=>a(x,y)*.7+b(x,y)*.3,lx:l.x,ly:l.y,mid:2.3,relief:1,belly:1.2,alpha:.96,soft:.5,grain:.45})},
 nimbo(put,covered,n,t,l){const a=skyNoise(51,110,17),b=skyNoise(52,26,8);
  field(put,Math.max(n,.98),t.dark,{f:(x,y)=>a(x,y)*.6+b(x,y)*.4,lx:l.x,ly:l.y,mid:2,relief:1.9,belly:1.8,alpha:1,soft:.3});
  // torn scraps hanging under it
  const r=rnd(53);for(let i=0;i<26;i++){const x=r()*SKY_W,y=44+r()*30,w=12+r()*26;for(let q=-w;q<=w;q++){const h=(1-(q/w)**2)*(2+r()*2);for(let j=-h;j<=h;j++)put(x+q,y+j+Math.sin(q*.3)*1.2,t.dark[j<0?1:0],.8)}}},
 altocu(put,covered,n,t,l){const patch=skyNoise(61,58,19),r=rnd(62),jit=Array.from({length:700},()=>[r()*2.6-1.3,r()*1.6-.8,.8+r()*.4]),cols=Math.round(SKY_W/9);
  const puff=(x,y)=>{let best=0;const gap=5+y*-.012,row=Math.floor(y/gap);for(let q=row-1;q<=row+1;q++)for(let p=-1;p<=1;p++){const off=(q&1)*4.5,i=Math.floor((x-off)/9)+p,c=((i%cols)+cols)%cols,J=jit[((q+2)*cols+c)%700],cx=i*9+4.5+off+J[0],cy=q*gap+gap/2+J[1],k=1-Math.hypot((x-cx)/(5*J[2]),(y-cy)/(2.9*J[2]));if(k>best)best=k}return best};
  field(put,Math.min(n,.66),t.fair,{f:(x,y)=>{const k=puff(x,y);return k<=0?0:patch(x,y)*.85+Math.min(.5,k)*.34+.1},lx:l.x,ly:l.y,mid:2.5,relief:2.4,belly:0,alpha:.95,soft:.08,grain:.6})},
 altost(put,covered,n,t,l){const a=skyNoise(71,170,10),b=skyNoise(72,60,4);
  field(put,n,t.dull,{f:(x,y)=>a(x,y)*.6+b(x,y)*.4,lx:l.x,ly:l.y,mid:2.9,relief:1.1,belly:1,alpha:.74,soft:.6,grain:.45})},
 cirrost(put,covered,n,t,l){const a=skyNoise(81,190,7),b=skyNoise(82,74,3);
  field(put,Math.max(n,.9),t.thin,{f:(x,y)=>a(x,y)*.5+b(x,y)*.5,lx:l.x,ly:l.y,mid:3,relief:.8,belly:-1,alpha:.44,soft:.9,grain:.5})},
 cirrus(put,covered,n,t){const r=rnd(91);
  // combed threads with a hook at one end, trailing the way ice falls out of them
  for(let k=0;k<90&&(k<3||covered()<n*.8);k++){const x=r()*SKY_W,y=4+r()*40,len=36+r()*72,rise=.05+r()*.13,threads=3+Math.floor(r()*5);
   for(let q=0;q<threads;q++){const o=(q-threads/2)*(1.3+r()),l2=len*(.55+r()*.45),s=r()*len*.25;
    for(let i=0;i<l2;i++){const u=i/l2,bend=u<.14?-Math.pow((.14-u)/.14,2)*4:0,a=(u<.14?.85:.75*(1-u)+.12)*(.7+.3*Math.sin(i*.5+q));
     put(x+s+i,y+o+(i+s)*rise+bend+Math.sin(u*3+k)*1.5,t.thin[u<.3?4:3],Math.max(.1,a*.85));if(u<.4)put(x+s+i,y+o+(i+s)*rise+bend+1+Math.sin(u*3+k)*1.5,t.thin[2],a*.35)}}}}
};
const strips=new Map();
function cloudStrip(id,n,light,lx,ly){
 const k=[id,n,light,lx,ly].join();let c=strips.get(k);
 if(!c){const t=Object.fromEntries(Object.entries(CLOUD_TONES[light]).map(([a,b])=>[a,b.map(rgb)]));
  c=strip((put,covered)=>PAINT[id](put,covered,n,t,{x:lx,y:ly}));strips.set(k,c);if(strips.size>8)strips.delete(strips.keys().next().value)}
 return c;
}
// clouds ride the wind at their own height. The town looks south, so a west wind carries them from right to left
const DRIFT={low:.013,mid:.0065,high:.0032};
function slide(at,w,t){
 const up=w.up||[],[v,dir]=at==='high'&&up[1]&&up[1][0]!=null?up[1]:at==='mid'&&up[0]&&up[0][0]!=null?up[0]:[w.wind*(at==='low'?1.3:at==='mid'?2:3.5),w.dir];
 const across=Math.sin((dir??270)*rad),way=across<0?-1:1;
 return way*Math.max(.03,Math.abs(across)*v*DRIFT[at])*t;
}
function drawClouds(g,t,w,sun,moon,place,night){
 const lit=((moon.l-sun.l)/rad%360+360)%360,moonlit=moon.alt>4&&lit>60&&lit<300;
 const light=night?(moonlit?'moon':'night'):sun.alt<2?'red':sun.alt<10?'gold':'day';
 const src=place(night?moon:sun),side=src[0]-VW/2,lx=side<-35?-.7:side>35?.7:0,ly=light==='red'?.5:-.9;
 const order=['cirrus','cirrost','altocu','altost','cb','tower','cumulus','strato','stratus','nimbo'];
 for(const c of w.types.slice().sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id))){
  const im=cloudStrip(c.id,Math.max(5,Math.min(100,Math.round(c.n/5)*5))/100,light,lx,ly);
  const x=((Math.round(slide(c.at,w,t))%SKY_W)+SKY_W)%SKY_W;
  g.drawImage(im,x-SKY_W,0);g.drawImage(im,x,0);
  // ice crystals put a ring round the sun or a bright moon
  if(c.id==='cirrost'&&(night?moonlit:sun.alt>3)){const [hx,hy]=src;g.fillStyle=night?'rgba(214,222,255,.28)':'rgba(255,255,255,.5)';for(let a=0;a<220;a++){const q=a/110*Math.PI;g.fillRect(Math.round(hx+Math.cos(q)*27),Math.round(hy+Math.sin(q)*27),1,1)}}
 }
}
// where each drop of rain starts, and how far along it comes down the next time
const DROPS=(()=>{const r=rnd(313);return Array.from({length:330},()=>[r(),r(),.3+r()*.4])})();
