// The living town: real sun and moon, real weather, and a clearing that grows as you build.
const VW=268,VH=346,OX=14,OY=0,rad=Math.PI/180;
// where the sun or moon actually is, worked out on the phone
function skyPos(ms,lat,lon,body){
 const d=ms/864e5-10957.5,e=23.4397*rad;let l,b=0;
 if(body==='sun'){const M=(357.5291+.98560028*d)*rad;l=M+(1.9148*Math.sin(M)+.02*Math.sin(2*M))*rad+282.9372*rad}
 else{const M=(134.963+13.064993*d)*rad,F=(93.272+13.22935*d)*rad;l=(218.316+13.176396*d)*rad+6.289*rad*Math.sin(M);b=5.128*rad*Math.sin(F)}
 const ra=Math.atan2(Math.sin(l)*Math.cos(e)-Math.tan(b)*Math.sin(e),Math.cos(l)),dec=Math.asin(Math.sin(b)*Math.cos(e)+Math.cos(b)*Math.sin(e)*Math.sin(l));
 const Ha=(280.16+360.9856235*d+lon)*rad-ra,p=lat*rad;
 return{alt:Math.asin(Math.sin(p)*Math.sin(dec)+Math.cos(p)*Math.cos(dec)*Math.cos(Ha))/rad,az:Math.atan2(Math.sin(Ha),Math.cos(Ha)*Math.sin(p)-Math.tan(dec)*Math.cos(p))/rad,l};
}
function skyLayer(R,t,sun,moon,night,dusk,w){
 const grey=w.cloud>75,W=VW;
 const bands=night?(grey?['#12141f','#181a28','#1f2231','#27293a','#2f3244','#383b4e']:['#0a0d26','#0f1332','#161a40','#1f2450','#2a2f60','#353a70'])
  :sun.alt<1?(grey?['#2a2a44','#3c3854','#524662','#6a546c','#836470','#9a7874']:['#262458','#3f336c','#6b4278','#a5527a','#d96d68','#f29a5e'])
  :dusk?(grey?['#46506e','#5a6280','#74748c','#908694','#aa9a98','#c0ae9c']:['#3f5e9c','#6a78b0','#9c8ab0','#d0969a','#eeab7c','#ffd08a'])
  :(grey?['#5c6c8c','#6c7c9a','#7e8eaa','#92a2bc','#aab8cc','#c4d0de']:['#3b7bd4','#4b91e2','#60a7ec','#7cbcf2','#9dd2f6','#c6e8fb']);
 bands.forEach((c,i)=>{R(0,i*13,W,i>4?40+OY:13,c);if(i)for(let x=0;x<W;x+=2){R(x,i*13-1,1,1,c);if(x%4===0)R(x+1,i*13-3,1,1,c)}});
 if(night){const r=rnd(5),n=Math.round(110*Math.max(0,1-w.cloud/90));for(let i=0;i<n;i++){const x=r()*W,y=r()*(70+OY),tw=(i+t)%11;if(tw)R(x,y,1,1,i%4?'#9aa2cc':'#fff');if(i%17===0&&tw){R(x-1,y,3,1,'#cfd6ff');R(x,y-1,1,3,'#cfd6ff')}}}
 // low in the sky means it sits behind the mountains, so it rises and sets over them
 const place=p=>[W/2+p.az/125*(W/2-12),60+OY-p.alt*.66];
 if(sun.alt>-4){const [x,y]=place(sun),low=sun.alt<9;
  if(w.cloud>85){disc(R,x,y,9,9,'#ffffff1c');disc(R,x,y,6,6,'#d8d4c8aa')}
  else{disc(R,x,y,14,14,'#ffffff14');disc(R,x,y,11,11,'#ffffff22');disc(R,x,y,8,8,low?'#ff9d52':'#ffdf6a');disc(R,x-1,y-1,5,5,low?'#ffbd70':'#ffef9e');disc(R,x-2,y-2,2,2,'#fffbe0')}}
 if(moon.alt>-4){const [x,y]=place(moon),ph=((moon.l-sun.l)/rad%360+360)%360,k=Math.cos(ph*rad),mx=Math.round(x),my=Math.round(y);if(night)disc(R,mx,my,11,11,'#aab4ff12');
  for(let j=-8;j<=8;j++){const s=Math.round(Math.sqrt(72-j*j));for(let i=-s;i<=s;i++){const lit=ph<180?i>=k*s:i<=-k*s,cr=((i+3)**2+(j+2)**2<6)||((i-2)**2+(j-3)**2<4)||((i-4)**2+(j+3)**2<3);if(lit)R(mx+i,my+j,1,1,cr?'#cbc4b4':i>4?'#e2dccb':'#f6f1df');else if(night)R(mx+i,my+j,1,1,'#2f3665')}}}
 // as many clouds as the real sky has, blown along by the real wind
 const n=Math.round(w.cloud/100*17),dark=w.kind==='storm'||w.kind==='rain';
 const c=night?(dark?['#1e2138','#2a2d46']:['#2d3359','#3a416c']):dusk?['#e2a9ae','#fbd3c4']:dark?['#6a7084','#868ca0']:grey?['#b4bac8','#d4d8e2']:['#cfe2f4','#ffffff'];
 for(let i=0;i<n;i++){const s=.55+(i*7%5)*.17,x=(i*83+t*(.08+w.wind/70)*(1+i%3*.3))%(W+70)-35,y=8+i*31%(44+OY);
  disc(R,x,y+4,20*s,4,c[0]);disc(R,x,y+2,19*s,4,c[1]);disc(R,x-7*s,y-1,9*s,6*s,c[1]);disc(R,x+7*s,y-3,11*s,8*s,c[1]);disc(R,x+16*s,y+2,7*s,3,c[1])}
 if(!night&&!dark&&w.kind!=='snow')[[0,30],[9,35],[20,27]].forEach(([dx,y])=>{const x=(t*2+dx+190)%(W+20)-10,f=(t+dx)%4<2?1:-1;R(x,y,1,1,'#2a2438');R(x-2,y-f,2,1,'#2a2438');R(x+1,y-f,2,1,'#2a2438')});
}
// horizon landmarks and glowing details
function landmarks(P){const c='#2c2a50';for(let y=34;y<92;y++){const w=1+Math.floor((y-34)/14);P(204-w,y,w*2,1,c)}P(203,28,1,6,c);P(200,48,3,2,c);P(205,60,4,2,c);P(203,40,2,2,'#c9a0ff');
 for(let i=0;i<5;i++){const x=112+i*9;if(i!==3){P(x,76,2,14,'#4a4670');P(x,74,i===2?5:11,3,'#5a5684')}else P(x,83,2,7,'#4a4670')}}
function glows(R,t,dark,b){
 const crystal=(x,y,c)=>{disc(R,x,y,4+(t>>2)%2,3,c+'22');R(x,y-3,1,5,c);R(x-2,y-1,1,3,c);R(x+2,y,1,2,c);R(x,y-3,1,1,'#fff')};
 crystal(58,152,'#8ef0ff');crystal(194,206,'#c9a0ff');
 [[72,240],[76,243],[182,116],[30,200],[-14,250],[40,344],[218,338],[256,190]].forEach(([x,y],i)=>{R(x,y,1,2,'#d8d0e8');R(x-1,y,3,1,i%2?'#c9a0ff':'#7dffc8');if(dark)disc(R,x,y,3,2,'#7dffc822')});
 disc(R,40,142,7,8,'#8ef0ff14');
 for(let i=0;i<9;i++){const a=(t+i*5)%24;R(36+(i*7)%18+Math.sin((a+i)/3)*3,160-a*2,1,1,a<16?'#a8f4ff':'#6aa8c0')}
 // torches along the wall
 if(b.palisade)[[52,166],[96,126],[150,128],[188,176],[68,222],[174,232],[103,240],[137,240]].forEach(([x,y],i)=>{R(x,y,1,6,'#3a2420');const h=2+(t+i)%3;disc(R,x,y-1,dark?6:3,dark?5:2,'#ff9a3c22');R(x-1,y-h+1,3,h,'#ff7a28');R(x,y-h,1,h,'#ffd24a')});
}
const tw=(k,w,h,draw)=>once('tw-'+k,()=>sprite(w,h,draw));
const twLog=()=>tw('log',11,4,R=>{R(0,0,11,4,'#7a4f33');R(0,0,11,1,'#a8744a');R(9,0,2,4,'#d9ab74');R(9,1,1,2,'#7a4f33')});
const twWood=()=>tw('wood',17,10,R=>{for(let row=0;row<3;row++)for(let i=0;i<4-row;i++){const x=i*4+row*2,y=7-row*3;R(x,y,4,3,'#8a5a38');R(x+1,y+1,2,1,'#d9ab74')}});
const twBarrel=()=>tw('barrel',7,9,R=>{R(1,0,5,9,'#8a5c3e');R(0,2,7,5,'#9a6a44');R(0,2,7,1,'#4a3a44');R(0,6,7,1,'#4a3a44');R(1,0,5,1,'#c29061')});
const twCrate=()=>tw('crate',8,7,R=>{R(0,0,8,7,'#a8784c');R(0,0,8,1,'#d9ab74');R(0,3,8,1,'#6a4430');R(3,0,1,7,'#6a4430')});
const twRack=()=>tw('rack',15,13,R=>{R(1,0,1,13,'#8a5a3a');R(13,0,1,13,'#8a5a3a');R(0,1,15,1,'#a9764a');R(3,2,4,7,'#b8845a');R(4,9,2,1,'#b8845a');R(8,2,4,6,'#9a6a44')});
const twAnvil=()=>tw('anvil',10,8,R=>{R(0,0,10,2,'#aab4c8');R(2,2,6,2,'#6a7488');R(3,4,4,2,'#5a6478');R(2,6,6,2,'#6a4430')});
const twSign=()=>tw('sign',11,14,R=>{R(5,0,1,14,'#8a5a3a');R(1,1,8,3,'#c29061');R(9,2,1,1,'#c29061');R(2,6,8,3,'#a8784c');R(1,7,1,1,'#a8784c');R(3,2,4,1,'#5a3424');R(4,7,4,1,'#5a3424')});
const twLamp=()=>{const a=tw('lamp',5,15,R=>{R(2,4,1,11,'#4a3a44');R(0,1,5,4,'#6a4430');R(1,2,3,2,'#ffe9a0');R(1,0,3,1,'#4a3a44')});a.win=[[1,2,3,2,'#ffd96a']];return a};
const twCrow=()=>tw('crow',11,15,R=>{R(5,4,1,11,'#8a5a3a');R(1,6,9,1,'#8a5a3a');R(3,6,5,5,'#a3243a');R(4,2,3,4,'#e8c890');R(2,1,7,1,'#c89a40');R(4,0,3,1,'#c89a40');R(0,6,1,3,'#e8c860');R(10,6,1,3,'#e8c860')});
const twHive=()=>tw('hive',8,10,R=>{R(2,0,4,2,'#e0b050');R(1,2,6,3,'#d8a040');R(0,5,8,3,'#e0b050');R(3,6,2,2,'#4a3038');R(1,8,1,2,'#6a4430');R(6,8,1,2,'#6a4430')});
const twBoat=()=>tw('boat',9,15,R=>{for(let y=0;y<15;y++){const k=Math.min(4,y<3?y+1:15-y);R(4-k,y,k*2+1,1,'#8a5c3e')}R(2,3,5,9,'#c29061');R(2,6,5,1,'#5f3d29');R(2,9,5,1,'#5f3d29')});
const twRuin=()=>tw('ruin',22,21,R=>{R(1,4,5,17,'#9a96a8');R(2,4,1,17,'#c8c4d8');R(0,2,7,2,'#b4b0c8');R(3,0,3,2,'#b4b0c8');R(14,11,5,10,'#8a87a0');R(15,11,1,10,'#b4b0c8');R(13,9,6,2,'#b4b0c8');R(8,18,5,3,'#8a87a0');R(9,18,3,1,'#b4b0c8');R(1,12,3,2,'#5a8a48');R(15,17,4,2,'#5a8a48')});
const twRock=()=>tw('rock',11,7,R=>{disc(R,5,4,5,2,'#8a87a0');disc(R,4,3,3,2,'#b4b0c8');R(7,1,2,2,'#5a8a48')});
const twReed=()=>tw('reed',8,10,R=>{for(const [x,h,cat] of [[1,8,1],[3,10,0],[5,7,1],[6,9,0]]){R(x,10-h,1,h,'#6a9a50');if(cat)R(x,10-h,1,3,'#8a5a3a')}});
const twStump=()=>tw('stump',7,6,R=>{R(1,1,5,5,'#7a4f33');R(1,0,5,2,'#d9ab74');R(3,1,1,1,'#7a4f33')});
// the animals move, so they are painted fresh each frame
function twDeer(R,x,y,t){const down=(t>>4)%4===0,c='#b07a48',o='#2a1a20';R(x-1,y+9,13,1,'#00000050');
 for(const k of [1,3,7,9])R(x+k,y+5,1,4,o);R(x,y+1,11,5,o);R(x+1,y+2,9,3,c);R(x+10,y+1,2,2,'#e8dcc0');
 if(down){R(x-3,y+4,5,3,o);R(x-4,y+6,4,3,o);R(x-3,y+6,2,2,c);R(x-2,y+4,4,2,c)}
 else{R(x-1,y-3,3,6,o);R(x-4,y-4,5,3,o);R(x,y-2,1,5,c);R(x-3,y-3,3,1,c);R(x-1,y-7,1,3,'#e8dcc0');R(x+1,y-6,1,2,'#e8dcc0');R(x-2,y-6,1,1,'#e8dcc0')}}
function twDog(R,x,y,t,left){const o='#150c1a',c='#c89058',s=t%2,d=left?-1:1,X=k=>left?x+7-k:x+k;R(x,y+5,9,1,'#00000050');
 R(x,y+1,8,3,o);R(x+1,y+2,6,1,c);R(X(1)+s*d,y+4,1,2,o);R(X(6)-s*d,y+4,1,2,o);R(X(6),y-1,1,1,o);R(left?x-1:x+5,y,4,3,o);R(left?x:x+6,y+1,2,1,c);R(left?x+8:x-1,y-(t>>1)%2,1,2,o)}
function twChick(R,x,y,t,i){const peck=(t+i*5)%9<3;R(x,y+3,4,1,'#00000040');R(x,y+1,3,2,'#f4f0e8');R(x+(peck?3:2),y+(peck?2:0),1,1,'#f4f0e8');R(x+(peck?3:2),y+(peck?1:-1),1,1,'#e0303a');R(x+1,y+3,1,1,'#e8a030')}
function twDuck(R,x,y,t,i,left){const bob=(t+i*3)%10<5?0:1,d=left?-1:1;R(x-3,y+2+bob,8,1,'#cdeaf7aa');R(x-2,y+bob,5,2,i%2?'#e8e4da':'#b89058');R(x+(left?-3:2),y-2+bob,2,3,i%2?'#f8f6ee':'#2c6a48');R(x+(left?-4:4),y-1+bob,1,1,'#f0a030')}
// o: {ms, frame, built, lat, lon, hero:{hair, cloak}, weather:{kind, cloud, wind, precip}}
// a building site: footings, scaffolding and walls that rise as the work goes on
const siteArt=(w,h,stage)=>once('site'+w+'x'+h+'s'+stage,()=>{
 const wall=Math.max(2,Math.round((h-9)*[.14,.36,.6][stage])),base=h-5,top=Math.max(1,base-wall-8);
 const art=sprite(w,h,R=>{
  R(1,h-4,w-2,4,'#5a4030');R(1,h-4,w-2,1,'#8a6848');
  for(let x=2;x<w-4;x+=4)R(x,base,3,2,'#8a87a0');
  R(4,base-wall,w-8,wall,'#9a6a44');for(let y=base-wall+2;y<base;y+=3)R(4,y,w-8,1,'#6a4430');
  R((w>>1)-2,base-Math.min(wall,7),4,Math.min(wall,7),'#2a1612');
  for(const x of [2,w-4]){R(x,top,2,h-4-top,'#d9ab74');R(x+1,top,1,h-4-top,'#a8784c')}
  for(let y=top+2;y<base-wall;y+=7)R(2,y,w-4,1,'#d9ab74');
  R(2,base-wall-1,w-4,1,'#d9ab74');
  if(stage===2)for(let i=0;i<=(w>>1)-4;i++){const y=base-wall-1-Math.round(i*7/((w>>1)-4||1));R(4+i,y,2,1,'#c29061');R(w-6-i,y,2,1,'#c29061')}
 });
 art.top=top;return art;
});
const scaffoldArt=(w,h,stage)=>once('scaf'+w+'x'+h+'s'+stage,()=>sprite(w,h,R=>{
 const top=Math.round(h*(.55-.22*stage)),arm=Math.max(8,Math.round(w*.24));
 for(const x of [1,w-3]){R(x,top,2,h-top,'#d9ab74');R(x+1,top,1,h-top,'#a8784c')}
 for(let i=0;i<=stage;i++){const y=h-9-i*Math.floor(h*.22);for(const x of [0,w-arm]){R(x,y,arm,2,'#c29061');R(x,y+2,arm,1,'#6a4430')}}
 R(0,h-2,arm,2,'#8a87a0');R(w-arm,h-2,arm,2,'#8a87a0');
}));
const stake=()=>once('stake',()=>sprite(2,3,R=>{R(0,0,2,3,'#d9ab74');R(1,0,1,3,'#a8784c')}));
// the real season, by the calendar
const season=()=>['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter'][new Date().getMonth()];
const SEASONS={spring:{g:'#4f7854',a:'#476c4a',b:'#5c8a5c',d:'#3a5c40',l:'#7aa870',bits:['#f4b8d0','#ffffff','#f0d8e8'],fall:'#f4b8d0'},
 summer:{g:'#4a6c52',a:'#43624e',b:'#53765a',d:'#365140',l:'#6a8c68',bits:['#fff','#f2c14e','#e88aa0','#8fb4ff']},
 autumn:{g:'#6a6a46',a:'#60603e',b:'#787450',d:'#584a30',l:'#9a8a50',bits:['#d8782a','#c04a2a','#d8a82a'],fall:'#e08a30'},
 winter:{g:'#5c6a68',a:'#546260',b:'#687674',d:'#46504e',l:'#98a8a8',bits:['#c8d4dc','#aab8c0']}};
const leafTree=se=>se==='spring'?oak('#e890b0','#c06888','#f8c0d8'):se==='autumn'?oak('#d8782a','#a8521e','#f0a840'):se==='winter'?deadTree('#6a5a58'):oak('#4a8a50','#356a40','#6aac66');
function drawTown(cv,o){
 const g=cv.getContext('2d'),R=pen(g),t=o.frame,b=o.built,w=o.weather,W=VW,H=VH;
 g.imageSmoothingEnabled=false;g.setTransform(1,0,0,1,0,0);
 const sun=skyPos(o.ms,o.lat,o.lon,'sun'),moon=skyPos(o.ms,o.lat,o.lon,'moon'),night=sun.alt<-7,dusk=!night&&sun.alt<9;
 skyLayer(R,t,sun,moon,night,dusk,w);
 const land=once('land',()=>mk(W,H)),L=land.getContext('2d'),P=pen(L);L.setTransform(1,0,0,1,0,0);L.clearRect(0,0,W,H);L.setTransform(1,0,0,1,OX,OY);L.imageSmoothingEnabled=false;
 // from here the numbers are those of the old, smaller scene: it runs from -OX to 240+OX, and down to deep
 const deep=H-OY,right=240+OX;
 const peak=(cx,top,half,c,s,snow)=>{const base=90;for(let y=top;y<base;y++){const k=Math.round((y-top)*half/(base-top));P(cx-k,y,k*2+1,1,c);P(cx+(y%4<2?1:0),y,k+1,1,s)}if(snow)for(let x=-half;x<=half;x++){const edge=top+Math.abs(x)*(base-top)/half,low=top+9+((x*7+cx)%4+4)%4;for(let y=Math.ceil(edge);y<low;y++)P(cx+x,y,1,1,x>0?'#c4cde8':'#f4f6fd')}};
 [[-28,70],[10,66],[70,70],[150,64],[232,68],[270,66]].forEach(([x,y])=>peak(x,y,34,'#6c6896','#5c5884',0));
 landmarks(P);[[-16,56,36],[36,58,36],[94,46,44],[178,54,40],[222,64,28],[262,50,40]].forEach(([x,y,h])=>peak(x,y,h,'#4a4674','#36345e',1));
 const se=season(),pal=SEASONS[se];
 P(-OX,88,W,deep-88,pal.g);const r=rnd(11);
 for(let i=0;i<150;i++){const x=r()*W-OX,y=90+r()*(deep-90);disc(P,x,y,4+r()*10,2+r()*4,i%2?pal.a:pal.b)}
 for(let i=0;i<1600;i++){const x=r()*W-OX,y=89+r()*(deep-89);P(x,y,1,1,i%3?pal.d:pal.l)}
 if(w.kind==='snow')for(let i=0;i<100;i++){const x=r()*W-OX,y=92+r()*(deep-94),k=2+r()*6;disc(P,x,y,k,k/3,'#c4cde0');disc(P,x-1,y-1,k*.6,k/5,'#eef2fa')}
 // the clearing is small at first and widens with every building
 const lv=id=>Number(b[id])||0,c=o.building||{},n=Object.keys(b).length,m=n+Object.keys(c).length,wallAt=b.palisade||'palisade' in c,cx=120,cy=180,rx=wallAt?86:Math.min(86,36+m*9),ry=wallAt?64:Math.min(64,25+m*6);
 const sx=y=>212+Math.sin(y/21)*8-(y-90)*.05+Math.max(0,116-y)*.7;
 for(let y=88;y<deep;y++){const x=sx(y),k=2+(y-90)*.025;P(x-k-1,y,k*2+2,1,'#7c8c80');P(x-k,y,k*2,1,'#34608c');P(x-k,y,1,1,'#356f9a')}
 for(let i=0;i<36;i++){const y=92+(i*23+t*2)%(deep-94);P(sx(y)-2+(i*5)%5,y,2,1,'#cdeaf7')}
 const fall=Math.round(sx(90));for(let y=64;y<92;y++){const k=1+((y-64)>>3);P(fall-k,y,k*2+1,1,'#4a7ca8');P(fall-k,y,1,1,'#8cc0dc')}
 for(let i=0;i<10;i++){const y=64+(i*7+t*3)%26;P(fall-2+(i*3)%5,y,1,3,'#e8f8ff')}
 disc(P,fall,92,7,2,'#cdeaf7');for(let i=0;i<5;i++)P(fall-8+(i*5+t)%17,90+(i+t)%3,2,1,'#ffffff')
 const paths=[],dirt=pts=>{paths.push(pts);for(const [c,s] of [['#2e2a3a',3],['#7c768a',2]])for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],m=Math.ceil(Math.hypot(bx-ax,by-ay));for(let j=0;j<=m;j++)P(ax+(bx-ax)*j/m+Math.sin((ay+(by-ay)*j/m)/6)-s/2,ay+(by-ay)*j/m,s+1,s,c)}};
 dirt([[108,deep+4],[119,324],[108,304],[116,282],[124,250],[114,222],[121,196],[121,184]]);
 if(n){disc(P,121,184,17,10,'#2e2a3a');disc(P,121,184,15,9,'#7c768a')}else disc(P,121,184,11,7,'#6e6478');
 const at=id=>b[id]||id in c;
 if(at('longhouse'))dirt([[121,184],[120,160]]);if(at('lodge'))dirt([[130,184],[152,178],[174,183]]);if(at('herbs'))dirt([[110,184],[92,180],[76,188]]);if(at('smithy'))dirt([[128,190],[150,220],[164,230]]);if(at('trade'))dirt([[115,196],[94,226]]);if(at('watch'))dirt([[132,180],[156,150],[175,134]]);
 if(n){const cr=rnd(8);for(let i=0;i<260;i++){const x=96+cr()*50,y=174+cr()*20;if(((x-121)/15)**2+((y-184)/9)**2<1)P(x,y,2,1,i%2?'#a29cb0':'#575066')}}
 if(n>=4){const y=150,x=sx(y);dirt([[132,180],[170,152],[x-6,y]]);P(x-8,y-4,16,7,'#8a5c3e');for(let i=-7;i<8;i+=3)P(x+i,y-4,1,7,'#5f3d29');P(x-8,y-5,16,1,'#c29061');P(x-8,y+3,16,1,'#5f3d29')}
 const items=[],add=(img,x,y,extra)=>items.push({img,x,y,base:y+img.height,extra});
 const open=[];// room cut out of the forest for each building
 const put=(img,x,y,extra)=>{add(img,x,y,extra);open.push([x-6,y+4,x+img.width+2,y+img.height+8])};
 const sites=[],hits=[],tap=(id,n,x,y,img)=>hits.push({id,n,x,y,w:img.width,h:img.height});
 if(b.palisade)tap('palisade',BUILDINGS.palisade.n,cx-rx,cy+ry-14,{width:rx*2,height:14});
 // every building keeps its own spot (middle of its doorstep), however big it grows
 const SPOT={longhouse:[121,165],watch:[180,144],lodge:[179,188],herbs:[74,193],smithy:[169,234],trade:[93,236],shrine:[33,164],archive:[144,125],towers:[194,218],gate:[119,256],bell:[153,160],barracks:[55,226]};
 const spot=(id,art,l)=>[Math.round(SPOT[id][0]-art.width/2)-(l>2&&id==='smithy'?7:0),SPOT[id][1]-art.height];
 for(const id in SPOT){
  const have=lv(id);
  if(have){const art=buildingArt(id,have),[x,y]=spot(id,art,have);put(art,x,y,have>1&&['longhouse','herbs','smithy'].includes(id)?'smoke':0);tap(id,BUILDINGS[id].n,x,y,art)}
  if(!(id in c))continue;
  // a new building goes up from its footings; an upgrade gets scaffolding around what is there
  const p=c[id],stage=p<.34?0:p<.67?1:2,next=buildingArt(id,have+1),[x,y]=spot(id,next,have+1);
  const art=have?scaffoldArt(next.width-2,next.height-2,stage):siteArt(next.width-2,next.height-2,stage);
  put(art,x,y);add(tPile(),x-5,y+next.height-7);sites.push({p,x,y:y+(have?0:art.top),w:art.width,foot:y+art.height});
 }
 if(!b.longhouse){const art=ftent(['#5a4a78','#3a2e58']);put(art,101,166);tap('tent','Your tent',101,166,art)}
 (o.monuments||[]).forEach((m,i)=>{const art=monumentArt(m.tier,m.col),x=Math.round(MON_SPOTS[i][0]-art.width/2),y=MON_SPOTS[i][1]-art.height;put(art,x,y);tap('mon'+i,'Monument',x,y,art)});
 (o.marks||[]).forEach((m,i)=>{const x=Math.round(m.x-m.art.width/2),y=m.y-m.art.height;put(m.art,x,y);tap('mark'+i,m.n,x,y,m.art)});
 tap('fire','Your fire',111,168,{width:20,height:18});
 const dr=o.dragon;
 if(dr){const art=dr.stage===4?perchArt(dr.color):dragonArt(dr.stage,dr.color),spotD=[[106,190],[106,190],[104,192],[50,248],[92,128]][dr.stage],x=Math.round(spotD[0]-art.width/2),y=spotD[1]-art.height;
  put(art,x,y-(dr.stage>1&&(o.frame>>3)%2?1:0));tap('dragon',dr.name,x,y,art)}
 if(b.lodge)add(tPile(),153,190);
 if(b.herbs){for(let i=0;i<4;i++){P(56,196+i*4,24,2,'#4a3038');for(let x=58;x<79;x+=4)P(x,195+i*4,2,2,['#7fcf5a','#e8627a','#f2c14e','#b39ae0'][i])}open.push([50,188,82,212])}
 if(n>=3)put(fwell(),96,156);
 if(n>=5){put(ftent(['#3f6a66','#27484a']),140,144);put(ftent(['#7a3448','#541e34']),72,142);}
 if(!n){add(tPile(),97,184);P(128,190,9,3,'#7a4f33');P(128,190,9,1,'#a8744a')}
 if(at('shrine')){dirt([[108,176],[82,168],[60,162],[40,162]]);open.push([18,136,46,170])}
 if(at('archive'))dirt([[128,172],[134,140],[143,122]]);
 add(fOak(),12,104);
 if(n>=6)open.push([132,298,186,348]); // the farm: a later unlock, once the town has grown
 open.push([26,294,94,344],[176,250,206,278],[-26,280,12,308],[226,296,264,330],[126,278,144,300],[28,336,102,deep],[128,338,184,deep],[82,152,102,172]);
 const near=(x,y)=>paths.some(pts=>pts.some((p,i)=>{if(!i)return false;const [ax,ay]=pts[i-1],dx=p[0]-ax,dy=p[1]-ay,u=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-ax-u*dx,y-ay-u*dy)<8}));
 const kinds=[tPine('#24504c','#193a40','#3a7066'),tPine('#1c3f46','#132e3a','#2f5c5c'),tPine('#2c5a48','#1f4038','#4a7c5c')];
 const trees=once('forest'+rx+Object.entries(b).sort()+'|'+Object.keys(c).sort()+'|'+(o.marks||[]).map(m=>m.k)+'|'+(o.monuments||[]).length+(o.dragon?o.dragon.stage:''),()=>{const jr=rnd(21),list=[];
  for(let gy=84,row=0;gy<deep;gy+=7,row++)for(let gx=-OX-6+(row%2)*4;gx<right;gx+=8){
   const x=gx+jr()*4-2,y=gy+jr()*3-1,mx=x+5,my=y+13,k=Math.floor(jr()*3),edge=jr()*.35;
   if(((mx-cx)/rx)**2+((my-cy)/(my>cy&&n?Math.min(84,ry+20):ry))**2<1+edge)continue;
   if(open.some(([a,c,d,e])=>mx>a&&mx<d&&my>c&&my<e))continue;
   if(Math.abs(mx-sx(my))<9||near(mx,my)||(mx<64&&my>112&&my<162))continue;
   list.push([k,x,y,row*3+gx+OX])}
  return list});
 const leaf=leafTree(se);
 for(const [k,x,y,s] of trees)add(hash(Math.round(x)+':'+Math.round(y))%5===0?leaf:kinds[k],x+((t+s+48)%24<12?0:1),y);
 const deco=(img,x,y)=>add(img,Math.round(x-img.width/2),y-img.height);
 deco(twRuin(),2,304);deco(twRock(),96,330);deco(twRock(),240,344);deco(twRock(),-4,200);deco(twStump(),228,276);deco(twStump(),0,336);
 for(const [x,y] of [[34,310],[40,326],[80,326],[88,312]])deco(twReed(),x,y);
 for(const y of [112,178,246,300,348])deco(twReed(),sx(y)-4-(y-90)*.025,y);
 deco(twWood(),91,171);deco(twLog(),101,194);deco(twLog(),141,188);
 if(n>=1){deco(twBarrel(),146,213);deco(twBarrel(),154,215);deco(twCrate(),150,222);deco(twSign(),135,296);deco(twLamp(),104,284);deco(twLamp(),131,322)}
 if(n>=6){deco(twCrow(),174,320);for(let x=136;x<=182;x+=9){deco(tw('post',2,6,R=>R(0,0,2,6,'#c29061')),x,305);deco(tw('post',2,6,R=>R(0,0,2,6,'#c29061')),x,335)}for(const y of [303,333])deco(tw('rail',46,1,R=>R(0,0,46,1,'#a8784c')),159,y)}
 if(n>=3){deco(twBoat(),sx(268)-1,274);deco(twLamp(),181,268);deco(twLamp(),98,344)}
 if(n>=4){deco(twHive(),188-28,344);deco(twHive(),172,346);deco(twCrate(),76,216)}
 if(b.lodge)deco(twRack(),188,206);
 if(b.smithy)deco(twAnvil(),147,238);
 if(b.trade){deco(twCrate(),112,228);deco(twBarrel(),119,232)}
 const ring=a=>[cx+Math.cos(a)*(rx-7),cy+Math.sin(a)*(ry-6)],upto=c.palisade;
 const have=lv('palisade'),next='palisade' in c?have+1:0;
 if(wallAt){let i=0;for(let a=0;a<6.28;a+=.07,i++){const [x,y]=ring(a);if(!(Math.abs(x-119)>9&&Math.abs(x-sx(y))>7&&!(at('watch')&&y<150&&x>158)&&!(at('archive')&&y<135&&x>124&&x<162)))continue;
   const l=next&&a/6.28<upto?next:have;
   if(l){const art=wallArt(l);add(art,x-2,y+3-art.height);if(l>2&&[7,37,54,83].includes(i))add(wallTower(),x-5,y-17)}else if(i%3===0)add(stake(),x-1,y-2)}
  if(next){const [x,y]=ring(upto*6.28);sites.push({p:upto,x:x-9,y:y-9,w:16,foot:y+4})}}
// the pond
 disc(P,59,314,30,13,'#7c8c80');disc(P,59,314,27,11,'#34608c');disc(P,54,312,17,6,'#356f9a');
 for(const [x,y] of [[44,318],[50,321],[74,310],[68,320]]){disc(P,x,y,3,1,'#4a8a50');P(x,y-1,1,1,w.kind==='snow'?'#eef2fa':'#f4b8d0')}
 for(let i=0;i<5;i++)P(40+(i*17+(t>>1))%36,307+i*3,3,1,'#cdeaf7');
 // the garden patch
 if(n>=6){P(137,306,45,27,'#5a4030');for(let y=309;y<331;y+=5){P(139,y+2,41,1,'#3e2c22');for(let x=141;x<178;x+=4)P(x,y,2,2,se==='winter'?'#c8d4dc':['#7fcf5a','#e8a030','#c85a8a','#d8c850'][((y-309)/5+0)%4])}}
 // a meadow where the camp has not spread
 {const m=rnd(31);for(let i=0;i<150;i++){const x=i%2?30+m()*70:130+m()*52,y=337+m()*(deep-339);if(Math.abs(x-116)>14){P(x,y,1,2,pal.d);if(w.kind!=='snow')P(x,y-1,i%3?1:2,1,pal.bits[i%pal.bits.length])}}}
 // the little landing on the river
 if(n>=3){P(180,262,14,7,'#8a5c3e');for(let x=182;x<194;x+=3)P(x,262,1,7,'#5f3d29');P(180,261,14,1,'#c29061')}
 items.sort((p,q)=>p.base-q.base);
 const lamps=[],smokes=[];
 for(const it of items){if(it.img.width>14)disc(P,it.x+it.img.width/2+1,it.base-2,it.img.width*.45,2,'#00000030');L.drawImage(it.img,Math.round(it.x),Math.round(it.y));
  if(it.img.win)it.img.win.forEach(([x,y,wd,h,c])=>lamps.push([it.x+x+1,it.y+y+1,wd,h,c]));if(it.img.smoke)smokes.push([it.x+it.img.smoke[0],it.y+it.img.smoke[1]]);else if(it.extra==='smoke')smokes.push([it.x+it.img.width-5,it.y])}
 for(let i=0;i<60;i++){const x=cx-rx*.75+(i*47)%(rx*1.5),y=cy+ry*.35+(i*13)%(ry*.5);if(Math.abs(x-119)>12&&w.kind!=='snow')P(x,y,1,1,pal.bits[i%pal.bits.length])}
 // tiny people stroll the paths
 const folk=(x,y,c,h,still)=>{P(x-1,y+4,4,1,'#00000050');P(x,y,2,2,'#f0b890');P(x,y,2,1,h);P(x,y+2,2,2,c);P(x+(still?0:t%2),y+4,1,1,'#3a2418')};
 const away=o.away||{},inside=o.inside||{},leaving=o.leaving||{};
 // a worker hammering at every site
 for(const s of sites){const x=Math.round(s.x+s.w+2),y=Math.round(s.foot-6),up=(t+Math.round(s.x))%6<3;
  folk(x,y,'#e8642a','#ffd24a');
  if(up){P(x+2,y-2,1,4,'#8a5c3e');P(x+1,y-4,4,2,'#d8e0f0')}
  else{P(x-3,y+2,3,1,'#8a5c3e');P(x-5,y+1,2,3,'#d8e0f0');P(x-6,y-1,1,1,'#ffe08a');P(x-7,y+2,1,1,'#ffb13a');P(x-4,y-2,1,1,'#fff4c0')}}
 // Villagers wander: every few seconds each picks somewhere new, sometimes their own door, and goes in.
 // Out on a quest they walk off down the south road (if you catch them leaving) and are gone.
 const SPOTS=[[104,186],[138,187],[121,196],[107,174],[136,173],[119,205],[96,197],[145,197],[109,212],[134,209],[121,171],[99,178]];
 const along=(pts,d)=>{for(let i=1;i<pts.length;i++){const [ax,ay]=pts[i-1],[bx,by]=pts[i],l=Math.hypot(bx-ax,by-ay);if(d<l)return[ax+(bx-ax)*d/l,ay+(by-ay)*d/l];d-=l}return null};
 // go round the fire, not through it
 const route=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],u=Math.max(0,Math.min(1,((121-p[0])*dx+(182-p[1])*dy)/(dx*dx+dy*dy||1))),mx=p[0]+dx*u-121,my=p[1]+dy*u-182,m=Math.hypot(mx,my);
  return m<11?[p,[121+(m?mx/m:1)*14,182+(m?my/m:0)*12],q]:[p,q]};
 const roam=(who,door,c,h,off)=>{
  const T=o.ms/1000+off,k=Math.floor(T/10),u=T-k*10;
  const pick=k=>{const r=hash(who+':'+k),n=r%8;if(door&&n<2)return{in:true,p:door};
   const s=door&&n===2?[door[0]+(r>>>4)%15-7,door[1]+7]:SPOTS[(r>>>3)%SPOTS.length];return{p:[s[0]+(r>>>12)%7-3,s[1]+(r>>>16)%5-2]}};
  const a=pick(k-1),z=pick(k),at_=along(route(a.p,z.p),u*11);
  if(!at_&&z.in)return;
  const [x,y]=at_||z.p;
  folk(Math.round(x)-1,Math.round(y)-4,c,h,!at_);
 };
 const tent=ftent(['#5a4a78','#3a2e58']);
 [['hero',true,b.longhouse?SPOT.longhouse:[101+Math.round(tent.width/2),166+tent.height],o.hero.cloak,o.hero.hair,0],
  ['kestra',b.lodge,SPOT.lodge,'#9a5c30','#2b1c18',3.4],
  ['orrin',b.herbs,SPOT.herbs,'#4450a0','#e8e6e4',6.7],
  ['brannoc',o.brannoc,b.barracks?SPOT.barracks:null,'#a03a4a','#1c1418',5.1]].forEach(([who,here,door,c,h,off])=>{
  if(!here)return;
  if(leaving[who]){const p=along([[121,196],[114,222],[124,250],[116,282],[108,304],[119,324]],Math.max(0,o.ms-leaving[who])*.018);
   if(p)folk(Math.round(p[0])-1,Math.round(p[1])-4,c,h);return}
  if(!away[who]&&!(inside[who]&&door))roam(who,door,c,h,off);
 });
 L.globalCompositeOperation='source-atop';
 P(-OX,-OY,W,H,night?(n<3?'rgba(16,20,68,.42)':'rgba(16,20,68,.5)'):dusk?'rgba(150,60,110,.2)':w.cloud>75?'rgba(30,34,60,.26)':'rgba(44,26,80,.14)');
 L.globalCompositeOperation='source-over';g.drawImage(land,0,0);g.setTransform(1,0,0,1,OX,OY);
 // life around the edges
 twDeer(R,236,314,t);twDuck(R,48+Math.round(Math.sin(t/19)*9),309,t,0,Math.cos(t/19)<0);twDuck(R,68+Math.round(Math.sin(t/23+2)*10),317,t,1,Math.cos(t/23+2)<0);
 {const y=120+Math.round((Math.sin(t/41)+1)*30);twDuck(R,Math.round(sx(y)),y,t,2,false)}
 if(t%47<6){const y=232,x=Math.round(sx(y)),a=t%47;R(x-2+a,y-Math.round(Math.sin(a/5*3.14)*6),3,2,'#c4e4f4');if(a>3)R(x+2,y,4,1,'#ffffff')}
 if(n>=1&&!o.raid){const u=(t%120)/60,x=Math.round(u<1?92+u*22:114-(u-1)*22);twDog(R,x,201,t>>1,u>=1)}
 if(n>=6)[[136,338],[145,340],[127,332]].forEach(([x,y],i)=>twChick(R,x+Math.round(Math.sin((t+i*40)/23)*4),y,t,i));
 const dark=night||dusk;
 lamps.forEach(([x,y,wd,h,c])=>{disc(R,x+wd/2,y+h/2,dark?wd+3:wd,dark?h+2:h,(c||'#ffb84a')+'26');if(dark)R(x,y,wd,h,c||'#ffd96a')});
 glows(R,t,dark,b);
 for(const s of sites){const x=Math.round(s.x+s.w/2)-9,y=Math.max(2,Math.round(s.y)-6);R(x-1,y-1,20,5,'#0b0710');R(x,y,18,3,'#3a2f45');R(x,y,Math.max(1,Math.round(18*s.p)),3,'#ffc44a');R(x,y,Math.max(1,Math.round(18*s.p)),1,'#fff0a0');
  if(dark)disc(R,Math.round(s.x+s.w-2),Math.round(s.foot)-4,8,5,'#ffb04a2a')}
 const fx=121,fy=182;
 if(dark){disc(R,fx,fy,32+t%2,21,'#ff9a3c10');disc(R,fx,fy,22+t%2,14,'#ff9a3c18');disc(R,fx,fy,11,8,'#ffb04a34')}
 [[-4,1],[-2,3],[2,3],[4,1],[-3,-1],[3,-1]].forEach(([x,y])=>R(fx+x,fy+y,2,1,'#8d8893'));R(fx-3,fy+1,7,2,'#6b4530');
 const ht=[7,9,6,8][t%4];for(let i=0;i<ht;i++){const k=Math.max(1,Math.round(5*Math.sin(Math.PI*(i+2)/(ht+2))));R(fx-k/2+.5,fy+1-i,k,1,'#ee6426');if(i<ht*.55&&k>2)R(fx-k/2+1.5,fy+1-i,k-2,1,'#ffd24a')}
 const lean=Math.min(2.4,w.wind/14);
 for(const [x,y] of [[fx,fy-9],...smokes])for(let i=0;i<3;i++){const a=(t+i*4)%12,s=a/5;disc(R,x+a*(.3+lean*.5),y-2-a*1.8,s,s,`rgba(226,222,234,${.55-a*.042})`)}
 if(dark&&se==='summer'&&w.kind!=='rain'&&w.kind!=='storm')for(let i=0;i<22;i++){const r=hash('fly'+i),x=r%W+Math.sin((t+i*7)/9)*7-OX,y=130+(r>>>11)%(deep-140)+Math.cos((t+i*5)/11)*5;if((t+i)%5){disc(R,x,y,1,1,'#d8ff7a33');R(x,y,1,1,'#f4ffa8')}}
 // petals in spring, leaves in autumn
 if(pal.fall)for(let i=0;i<30;i++){const y=90+(i*61+t*(1+i%2))%(deep-95),x=(i*47+Math.round(Math.sin((t+i*3)/4)*5)+t)%W-OX;R(x,y,2,1,pal.fall)}
 // weather in front of everything
 g.setTransform(1,0,0,1,0,0);
 if(w.kind==='fog')for(let i=0;i<12;i++){const y=70+i*24,x=(i*97+t*(i%2?.4:-.3)+9e12)%(W+160)-80;disc(R,x,y,80,9,'rgba(214,214,230,.22)');disc(R,(x+130)%(W+160)-80,y+10,60,7,'rgba(214,214,230,.18)')}
 if(w.kind==='rain'||w.kind==='storm'){const m=Math.round(110+Math.min(1,w.precip/3)*200),slant=Math.min(3,w.wind/12);for(let i=0;i<m;i++){const y=(i*61+t*23)%H,x=((i*47-y*slant*.3)%W+W)%W;R(x,y,1,3,'#b4ccf088');R(x-slant/2,y+3,1,2,'#b4ccf066')}}
 if(w.kind==='snow')for(let i=0;i<180;i++){const y=(i*61+t*(2+i%3))%H,x=(((i*47+Math.sin((t+i)/5)*4+t*w.wind/25)%W)+W)%W;R(x,y,i%4?1:2,i%4?1:2,'#f4f7ff')}
 if(w.kind==='storm'&&(t%57<1||t%57===3))R(0,0,W,H,'rgba(236,236,255,.45)');
 // damaged buildings burn and smoke until they are mended
 g.setTransform(1,0,0,1,OX,OY);
 for(const id of o.damage||[]){const h=hits.find(x=>x.id===id);if(!h)continue;const cx_=Math.round(h.x+h.w/2),cy_=Math.round(h.y+h.h*.6);
  for(const dx of [-6,4]){const f=3+(t+dx+9)%3;R(cx_+dx,cy_-f,3,f,'#ee6426');R(cx_+dx+1,cy_-f+1,1,f-1,'#ffd24a')}
  for(let i=0;i<4;i++){const a=(t+i*3)%12;disc(R,cx_+a*.6,cy_-6-a*2,1+a/4,1+a/4,`rgba(60,52,70,${.7-a*.05})`)}}
 if(typeof lifeScene==='function')lifeScene(R,t,o,hits,disc);
 if(o.festival)bunting(R,t);
 if(o.lanterns)lanterns(R,t);
 if(o.fireworks)fireworks(R,t);
 if(dr&&dr.stage===4){const u=(o.ms%40000)/9000;if(u<1)g.drawImage(flyingArt(dr.color,(t>>2)%2),Math.round(280-u*350),Math.round(30+Math.sin(u*6)*8))}
 g.setTransform(1,0,0,1,0,0);
 cv.hits=hits.map(h=>({...h,x:h.x+OX,y:h.y+OY}));
}
