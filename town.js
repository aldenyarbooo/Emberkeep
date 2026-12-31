// The living town: real sun and moon, real weather, and a clearing that grows as you build.
const VW=240,VH=280,rad=Math.PI/180;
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
 bands.forEach((c,i)=>{R(0,i*13,W,i>4?40:13,c);if(i)for(let x=0;x<W;x+=2){R(x,i*13-1,1,1,c);if(x%4===0)R(x+1,i*13-3,1,1,c)}});
 if(night){const r=rnd(5),n=Math.round(110*Math.max(0,1-w.cloud/90));for(let i=0;i<n;i++){const x=r()*W,y=r()*70,tw=(i+t)%11;if(tw)R(x,y,1,1,i%4?'#9aa2cc':'#fff');if(i%17===0&&tw){R(x-1,y,3,1,'#cfd6ff');R(x,y-1,1,3,'#cfd6ff')}}}
 // low in the sky means it sits behind the mountains, so it rises and sets over them
 const place=p=>[W/2+p.az/125*112,60-p.alt*.62];
 if(sun.alt>-4){const [x,y]=place(sun),low=sun.alt<9;
  if(w.cloud>85){disc(R,x,y,9,9,'#ffffff1c');disc(R,x,y,6,6,'#d8d4c8aa')}
  else{disc(R,x,y,14,14,'#ffffff14');disc(R,x,y,11,11,'#ffffff22');disc(R,x,y,8,8,low?'#ff9d52':'#ffdf6a');disc(R,x-1,y-1,5,5,low?'#ffbd70':'#ffef9e');disc(R,x-2,y-2,2,2,'#fffbe0')}}
 if(moon.alt>-4){const [x,y]=place(moon),ph=((moon.l-sun.l)/rad%360+360)%360,k=Math.cos(ph*rad),mx=Math.round(x),my=Math.round(y);if(night)disc(R,mx,my,11,11,'#aab4ff12');
  for(let j=-8;j<=8;j++){const s=Math.round(Math.sqrt(72-j*j));for(let i=-s;i<=s;i++){const lit=ph<180?i>=k*s:i<=-k*s,cr=((i+3)**2+(j+2)**2<6)||((i-2)**2+(j-3)**2<4)||((i-4)**2+(j+3)**2<3);if(lit)R(mx+i,my+j,1,1,cr?'#cbc4b4':i>4?'#e2dccb':'#f6f1df');else if(night)R(mx+i,my+j,1,1,'#2f3665')}}}
 // as many clouds as the real sky has, blown along by the real wind
 const n=Math.round(w.cloud/100*13),dark=w.kind==='storm'||w.kind==='rain';
 const c=night?(dark?['#1e2138','#2a2d46']:['#2d3359','#3a416c']):dusk?['#e2a9ae','#fbd3c4']:dark?['#6a7084','#868ca0']:grey?['#b4bac8','#d4d8e2']:['#cfe2f4','#ffffff'];
 for(let i=0;i<n;i++){const s=.55+(i*7%5)*.17,x=(i*83+t*(.08+w.wind/70)*(1+i%3*.3))%(W+70)-35,y=8+i*31%44;
  disc(R,x,y+4,20*s,4,c[0]);disc(R,x,y+2,19*s,4,c[1]);disc(R,x-7*s,y-1,9*s,6*s,c[1]);disc(R,x+7*s,y-3,11*s,8*s,c[1]);disc(R,x+16*s,y+2,7*s,3,c[1])}
 if(!night&&!dark&&w.kind!=='snow')[[0,30],[9,35],[20,27]].forEach(([dx,y])=>{const x=(t*2+dx+150)%(W+20)-10,f=(t+dx)%4<2?1:-1;R(x,y,1,1,'#2a2438');R(x-2,y-f,2,1,'#2a2438');R(x+1,y-f,2,1,'#2a2438')});
}
// horizon landmarks and glowing details
function landmarks(P){const c='#2c2a50';for(let y=34;y<92;y++){const w=1+Math.floor((y-34)/14);P(204-w,y,w*2,1,c)}P(203,28,1,6,c);P(200,48,3,2,c);P(205,60,4,2,c);P(203,40,2,2,'#c9a0ff');
 for(let i=0;i<5;i++){const x=112+i*9;if(i!==3){P(x,76,2,14,'#4a4670');P(x,74,i===2?5:11,3,'#5a5684')}else P(x,83,2,7,'#4a4670')}}
function glows(R,t,dark,b){
 const crystal=(x,y,c)=>{disc(R,x,y,4+(t>>2)%2,3,c+'22');R(x,y-3,1,5,c);R(x-2,y-1,1,3,c);R(x+2,y,1,2,c);R(x,y-3,1,1,'#fff')};
 crystal(58,152,'#8ef0ff');crystal(194,206,'#c9a0ff');
 [[72,240],[76,243],[182,116],[30,200]].forEach(([x,y],i)=>{R(x,y,1,2,'#d8d0e8');R(x-1,y,3,1,i%2?'#c9a0ff':'#7dffc8');if(dark)disc(R,x,y,3,2,'#7dffc822')});
 disc(R,40,142,7,8,'#8ef0ff14');
 for(let i=0;i<9;i++){const a=(t+i*5)%24;R(36+(i*7)%18+Math.sin((a+i)/3)*3,160-a*2,1,1,a<16?'#a8f4ff':'#6aa8c0')}
 // torches along the wall
 if(b.palisade)[[52,166],[96,126],[150,128],[188,176],[68,222],[174,232],[103,240],[137,240]].forEach(([x,y],i)=>{R(x,y,1,6,'#3a2420');const h=2+(t+i)%3;disc(R,x,y-1,dark?6:3,dark?5:2,'#ff9a3c22');R(x-1,y-h+1,3,h,'#ff7a28');R(x,y-h,1,h,'#ffd24a')});
}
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
 g.imageSmoothingEnabled=false;
 const sun=skyPos(o.ms,o.lat,o.lon,'sun'),moon=skyPos(o.ms,o.lat,o.lon,'moon'),night=sun.alt<-7,dusk=!night&&sun.alt<9;
 skyLayer(R,t,sun,moon,night,dusk,w);
 const land=once('land',()=>mk(W,H)),L=land.getContext('2d'),P=pen(L);L.clearRect(0,0,W,H);L.imageSmoothingEnabled=false;
 const peak=(cx,top,half,c,s,snow)=>{const base=90;for(let y=top;y<base;y++){const k=Math.round((y-top)*half/(base-top));P(cx-k,y,k*2+1,1,c);P(cx+(y%4<2?1:0),y,k+1,1,s)}if(snow)for(let x=-half;x<=half;x++){const edge=top+Math.abs(x)*(base-top)/half,low=top+9+((x*7+cx)%4+4)%4;for(let y=Math.ceil(edge);y<low;y++)P(cx+x,y,1,1,x>0?'#c4cde8':'#f4f6fd')}};
 [[10,66],[70,70],[150,64],[232,68]].forEach(([x,y])=>peak(x,y,34,'#6c6896','#5c5884',0));
 landmarks(P);[[36,58,36],[94,46,44],[178,54,40],[222,64,28]].forEach(([x,y,h])=>peak(x,y,h,'#4a4674','#36345e',1));
 const se=season(),pal=SEASONS[se];
 P(0,88,W,H-88,pal.g);const r=rnd(11);
 for(let i=0;i<90;i++){const x=r()*W,y=90+r()*190;disc(P,x,y,4+r()*10,2+r()*4,i%2?pal.a:pal.b)}
 for(let i=0;i<900;i++){const x=r()*W,y=89+r()*190;P(x,y,1,1,i%3?pal.d:pal.l)}
 if(w.kind==='snow')for(let i=0;i<60;i++){const x=r()*W,y=92+r()*186,k=2+r()*6;disc(P,x,y,k,k/3,'#c4cde0');disc(P,x-1,y-1,k*.6,k/5,'#eef2fa')}
 // the clearing is small at first and widens with every building
 const lv=id=>Number(b[id])||0,c=o.building||{},n=Object.keys(b).length,m=n+Object.keys(c).length,wallAt=b.palisade||'palisade' in c,cx=120,cy=180,rx=wallAt?86:Math.min(86,36+m*9),ry=wallAt?64:Math.min(64,25+m*6);
 const sx=y=>212+Math.sin(y/21)*8-(y-90)*.05;
 for(let y=88;y<H;y++){const x=sx(y),k=2+(y-90)*.025;P(x-k-1,y,k*2+2,1,'#7c8c80');P(x-k,y,k*2,1,'#34608c');P(x-k,y,1,1,'#356f9a')}
 for(let i=0;i<26;i++){const y=92+(i*23+t*2)%186;P(sx(y)-2+(i*5)%5,y,2,1,'#cdeaf7')}
 const paths=[],dirt=pts=>{paths.push(pts);for(const [c,s] of [['#2e2a3a',3],['#7c768a',2]])for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],m=Math.ceil(Math.hypot(bx-ax,by-ay));for(let j=0;j<=m;j++)P(ax+(bx-ax)*j/m+Math.sin((ay+(by-ay)*j/m)/6)-s/2,ay+(by-ay)*j/m,s+1,s,c)}};
 dirt([[116,282],[124,250],[114,222],[121,196],[121,184]]);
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
 if(n>=5){put(ftent(['#3f6a66','#27484a']),140,144);put(ftent(['#7a3448','#541e34']),72,142);
  P(120,228,30,22,'#5a4030');for(let y=230;y<249;y+=4){P(121,y,28,1,'#3e2c22');for(let x=123;x<148;x+=3)P(x,y-1,1,2,'#c8a84a')}open.push([114,218,148,252])}
 if(!n){add(tPile(),97,184);P(128,190,9,3,'#7a4f33');P(128,190,9,1,'#a8744a')}
 if(at('shrine')){dirt([[108,176],[82,168],[60,162],[40,162]]);open.push([18,136,46,170])}
 if(at('archive'))dirt([[128,172],[134,140],[143,122]]);
 add(fOak(),12,104);
 const near=(x,y)=>paths.some(pts=>pts.some((p,i)=>{if(!i)return false;const [ax,ay]=pts[i-1],dx=p[0]-ax,dy=p[1]-ay,u=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));return Math.hypot(x-ax-u*dx,y-ay-u*dy)<8}));
 const kinds=[tPine('#24504c','#193a40','#3a7066'),tPine('#1c3f46','#132e3a','#2f5c5c'),tPine('#2c5a48','#1f4038','#4a7c5c')];
 const trees=once('forest'+rx+Object.entries(b).sort()+'|'+Object.keys(c).sort()+'|'+(o.marks||[]).map(m=>m.k)+'|'+(o.monuments||[]).length+(o.dragon?o.dragon.stage:''),()=>{const jr=rnd(21),list=[];
  for(let gy=84,row=0;gy<H;gy+=7,row++)for(let gx=-6+(row%2)*4;gx<W;gx+=8){
   const x=gx+jr()*4-2,y=gy+jr()*3-1,mx=x+5,my=y+13,k=Math.floor(jr()*3),edge=jr()*.35;
   if(((mx-cx)/rx)**2+((my-cy)/(my>cy&&n?Math.min(84,ry+20):ry))**2<1+edge)continue;
   if(open.some(([a,c,d,e])=>mx>a&&mx<d&&my>c&&my<e))continue;
   if(Math.abs(mx-sx(my))<9||near(mx,my)||(mx<64&&my>112&&my<162))continue;
   list.push([k,x,y,row*3+gx])}
  return list});
 const leaf=leafTree(se);
 for(const [k,x,y,s] of trees)add(hash(Math.round(x)+':'+Math.round(y))%5===0?leaf:kinds[k],x+((t+s+48)%24<12?0:1),y);
 const ring=a=>[cx+Math.cos(a)*(rx-7),cy+Math.sin(a)*(ry-6)],upto=c.palisade;
 const have=lv('palisade'),next='palisade' in c?have+1:0;
 if(wallAt){let i=0;for(let a=0;a<6.28;a+=.07,i++){const [x,y]=ring(a);if(!(Math.abs(x-119)>9&&Math.abs(x-sx(y))>7&&!(at('watch')&&y<150&&x>158)&&!(at('archive')&&y<135&&x>124&&x<162)))continue;
   const l=next&&a/6.28<upto?next:have;
   if(l){const art=wallArt(l);add(art,x-2,y+3-art.height);if(l>2&&[7,37,54,83].includes(i))add(wallTower(),x-5,y-17)}else if(i%3===0)add(stake(),x-1,y-2)}
  if(next){const [x,y]=ring(upto*6.28);sites.push({p:upto,x:x-9,y:y-9,w:16,foot:y+4})}}
 items.sort((p,q)=>p.base-q.base);
 const lamps=[],smokes=[];
 for(const it of items){if(it.img.width>14)disc(P,it.x+it.img.width/2+1,it.base-2,it.img.width*.45,2,'#00000030');L.drawImage(it.img,Math.round(it.x),Math.round(it.y));
  if(it.img.win)it.img.win.forEach(([x,y,wd,h,c])=>lamps.push([it.x+x+1,it.y+y+1,wd,h,c]));if(it.img.smoke)smokes.push([it.x+it.img.smoke[0],it.y+it.img.smoke[1]]);else if(it.extra==='smoke')smokes.push([it.x+it.img.width-5,it.y])}
 for(let i=0;i<30;i++){const x=cx-rx*.7+(i*47)%(rx*1.4),y=cy+ry*.35+(i*13)%(ry*.5);if(Math.abs(x-119)>12&&w.kind!=='snow')P(x,y,1,1,pal.bits[i%pal.bits.length])}
 // tiny people stroll the paths
 const folk=(x,y,c,h)=>{P(x-1,y+4,4,1,'#00000050');P(x,y,2,2,'#f0b890');P(x,y,2,1,h);P(x,y+2,2,2,c);P(x+(t%2),y+4,1,1,'#3a2418')};
 const walk=(a,z,off)=>{const u=Math.abs(((t+off)%48)/24-1);return a+(z-a)*u};
 const away=o.away||{};
 // a worker hammering at every site
 for(const s of sites){const x=Math.round(s.x+s.w+2),y=Math.round(s.foot-6),up=(t+Math.round(s.x))%6<3;
  folk(x,y,'#e8642a','#ffd24a');
  if(up){P(x+2,y-2,1,4,'#8a5c3e');P(x+1,y-4,4,2,'#d8e0f0')}
  else{P(x-3,y+2,3,1,'#8a5c3e');P(x-5,y+1,2,3,'#d8e0f0');P(x-6,y-1,1,1,'#ffe08a');P(x-7,y+2,1,1,'#ffb13a');P(x-4,y-2,1,1,'#fff4c0')}}
 if(!away.hero)folk(walk(108,132,0),188,o.hero.cloak,o.hero.hair);
 if(b.lodge&&!away.kestra)folk(walk(134,170,12),walk(181,180,12),'#9a5c30','#2b1c18');
 if(b.herbs&&!away.orrin)folk(walk(80,110,30),walk(188,183,30),'#4450a0','#e8e6e4');
 L.globalCompositeOperation='source-atop';
 if(night)P(0,0,W,H,n<3?'rgba(16,20,68,.42)':'rgba(16,20,68,.5)');else if(dusk)P(0,0,W,H,'rgba(150,60,110,.2)');else P(0,0,W,H,w.cloud>75?'rgba(30,34,60,.26)':'rgba(44,26,80,.14)');
 L.globalCompositeOperation='source-over';g.drawImage(land,0,0);
 const dark=night||dusk;
 lamps.forEach(([x,y,wd,h,c])=>{disc(R,x+wd/2,y+h/2,dark?wd+3:wd,dark?h+2:h,(c||'#ffb84a')+'26');if(dark)R(x,y,wd,h,c||'#ffd96a')});
 glows(R,t,dark,b);
 for(const s of sites){const x=Math.round(s.x+s.w/2)-9,y=Math.max(2,Math.round(s.y)-6);R(x-1,y-1,20,5,'#0b0710');R(x,y,18,3,'#3a2f45');R(x,y,Math.max(1,Math.round(18*s.p)),3,'#ffc44a');R(x,y,Math.max(1,Math.round(18*s.p)),1,'#fff0a0');
  if(dark)disc(R,Math.round(s.x+s.w-2),Math.round(s.foot)-4,8,5,'#ffb04a2a')}
 // visitors wait by the fire
 (o.guests||[]).forEach((v,i)=>{const col={moss:'#3f7048',crimson:'#a3243a',midnight:'#3a3a98',gold:'#c98a24',snow:'#b8c4e0'}[v.cloak],x=104+i*32,y=178+i*2;folk(x,y,col,'#2b1c18');R(x,y-6-((t>>2)%2),2,3,'#ffd24a');R(x,y-2-((t>>2)%2),2,1,'#ffd24a');hits.push({id:'guest'+i,n:v.n,x:x-3,y:y-8,w:8,h:14})});
 const fx=121,fy=182;
 if(dark){disc(R,fx,fy,32+t%2,21,'#ff9a3c10');disc(R,fx,fy,22+t%2,14,'#ff9a3c18');disc(R,fx,fy,11,8,'#ffb04a34')}
 [[-4,1],[-2,3],[2,3],[4,1],[-3,-1],[3,-1]].forEach(([x,y])=>R(fx+x,fy+y,2,1,'#8d8893'));R(fx-3,fy+1,7,2,'#6b4530');
 const ht=[7,9,6,8][t%4];for(let i=0;i<ht;i++){const k=Math.max(1,Math.round(5*Math.sin(Math.PI*(i+2)/(ht+2))));R(fx-k/2+.5,fy+1-i,k,1,'#ee6426');if(i<ht*.55&&k>2)R(fx-k/2+1.5,fy+1-i,k-2,1,'#ffd24a')}
 const lean=Math.min(2.4,w.wind/14);
 for(const [x,y] of [[fx,fy-9],...smokes])for(let i=0;i<3;i++){const a=(t+i*4)%12,s=a/5;disc(R,x+a*(.3+lean*.5),y-2-a*1.8,s,s,`rgba(226,222,234,${.55-a*.042})`)}
 if(dark&&w.kind!=='rain'&&w.kind!=='storm'&&w.kind!=='snow')for(let i=0;i<14;i++){const x=(i*53+Math.sin((t+i*4)/3)*5+W)%W,y=130+(i*37)%135;if((t+i)%5){disc(R,x,y,1,1,'#d8ff7a33');R(x,y,1,1,'#f4ffa8')}}
 // petals in spring, leaves in autumn
 if(pal.fall)for(let i=0;i<18;i++){const y=90+(i*61+t*(1+i%2))%185,x=(i*47+Math.round(Math.sin((t+i*3)/4)*5)+t)%W;R(x,y,2,1,pal.fall)}
 // weather in front of everything
 if(w.kind==='fog')for(let i=0;i<9;i++){const y=70+i*24,x=(i*97+t*(i%2?.4:-.3)+9e12)%(W+160)-80;disc(R,x,y,80,9,'rgba(214,214,230,.22)');disc(R,(x+130)%(W+160)-80,y+10,60,7,'rgba(214,214,230,.18)')}
 if(w.kind==='rain'||w.kind==='storm'){const m=Math.round(70+Math.min(1,w.precip/3)*130),slant=Math.min(3,w.wind/12);for(let i=0;i<m;i++){const y=(i*61+t*23)%H,x=((i*47-y*slant*.3)%W+W)%W;R(x,y,1,3,'#b4ccf088');R(x-slant/2,y+3,1,2,'#b4ccf066')}}
 if(w.kind==='snow')for(let i=0;i<110;i++){const y=(i*61+t*(2+i%3))%H,x=(((i*47+Math.sin((t+i)/5)*4+t*w.wind/25)%W)+W)%W;R(x,y,i%4?1:2,i%4?1:2,'#f4f7ff')}
 if(w.kind==='storm'&&(t%57<1||t%57===3))R(0,0,W,H,'rgba(236,236,255,.45)');
 // damaged buildings burn and smoke until they are mended
 for(const id of o.damage||[]){const h=hits.find(x=>x.id===id);if(!h)continue;const cx_=Math.round(h.x+h.w/2),cy_=Math.round(h.y+h.h*.6);
  for(const dx of [-6,4]){const f=3+(t+dx+9)%3;R(cx_+dx,cy_-f,3,f,'#ee6426');R(cx_+dx+1,cy_-f+1,1,f-1,'#ffd24a')}
  for(let i=0;i<4;i++){const a=(t+i*3)%12;disc(R,cx_+a*.6,cy_-6-a*2,1+a/4,1+a/4,`rgba(60,52,70,${.7-a*.05})`)}}
 // raiders coming up the south road
 if(o.raid!=null)for(let i=0;i<7;i++){const x=Math.round(102+(i*13)%38),y=Math.round(262+o.raid*14+(i%3)*6+((t+i)%2));R(x,y,3,4,'#2a1018');R(x,y-2,3,2,'#c0394a');R(x+4,y-5,1,6,'#5a3a28');disc(R,x+4,y-6,3,3,'#ff9a3c33');R(x+3,y-7,2,2,'#ffb13a')}
 if(o.festival)bunting(R,t);
 if(o.lanterns)lanterns(R,t);
 if(o.fireworks)fireworks(R,t);
 if(dr&&dr.stage===4){const u=(o.ms%40000)/9000;if(u<1)g.drawImage(flyingArt(dr.color,(t>>2)%2),Math.round(250-u*300),Math.round(30+Math.sin(u*6)*8))}
 cv.hits=hits;
}
