// The pixel map of Orrowen and the lands around it. Painted in squares as you look around.
// The shapes below are drawn small, then widened around the camp: nothing close to home moves,
// and everything farther out ends up about three and a half times as far away.
const HOME=[330,470],NEAR_R=105,FAR_R=170,WIDE=3.4,BEND=(WIDE-1)/(2*(FAR_R-NEAR_R)),SLIP=WIDE*FAR_R-(FAR_R+(WIDE-1)*(FAR_R-NEAR_R)/2);
const stretch=r=>r<=NEAR_R?r:r<FAR_R?r+BEND*(r-NEAR_R)**2:WIDE*r-SLIP;
const shrink=d=>d<=NEAR_R?d:d<stretch(FAR_R)?NEAR_R+(Math.sqrt(1+4*BEND*(d-NEAR_R))-1)/(2*BEND):(d+SLIP)/WIDE;
function moved_(x,y,f){const dx=x-HOME[0],dy=y-HOME[1],r=Math.hypot(dx,dy);if(r<=NEAR_R)return[x,y];const k=f(r)/r;return[HOME[0]+dx*k,HOME[1]+dy*k]}
const widen=(x,y)=>moved_(x,y,stretch),narrow=(x,y)=>moved_(x,y,shrink);
const [MAP_X,MAP_Y,MAP_W,MAP_H]=(()=>{const xs=[],ys=[],L=-720,T=-520,Rt=1860,B=1260; // world area covered
 for(let i=0;i<=20;i++){const x=L+(Rt-L)*i/20,y=T+(B-T)*i/20;for(const q of [widen(x,T),widen(x,B),widen(L,y),widen(Rt,y)]){xs.push(q[0]);ys.push(q[1])}}
 const x0=Math.floor(Math.min(...xs)),y0=Math.floor(Math.min(...ys));return[x0,y0,Math.ceil(Math.max(...xs))-x0,Math.ceil(Math.max(...ys))-y0]})();
for(const p of PLACES)[p.x,p.y]=widen(p.x,p.y).map(Math.round);
const LANDS=[
 [[-430,-180],[-250,-300],[-60,-250],[120,-330],[330,-290],[520,-350],[700,-260],[900,-250],[1010,-120],[955,40],[1075,130],[975,245],[870,265],[905,335],[855,425],[830,490],[760,480],[690,500],[650,570],[592,642],[645,720],[722,805],[700,905],[585,965],[440,930],[330,1045],[150,1085],[0,1000],[-150,1065],[-335,990],[-425,860],[-350,742],[-470,642],[-545,500],[-420,392],[-482,262],[-560,128],[-440,18]],
 [[1385,80],[1500,15],[1660,88],[1722,262],[1648,380],[1732,520],[1695,700],[1560,765],[1452,690],[1338,722],[1298,560],[1392,452],[1288,342],[1358,218]]];
// x, y, radius across, radius down
const ISLES=[[780,580,56,40],[880,655,42,30],[800,695,28,20],[715,620,20,14],[935,560,24,30],[865,745,16,12],[760,765,13,10],
 [1110,520,58,36],[1062,830,80,52],[925,905,34,24],[1238,905,40,26],[1150,-175,72,40],[1225,-90,26,18],[-640,790,52,40],[-665,120,30,46],[1180,110,22,16],
 [-672,262,36,28],[430,1180,62,34],[1255,-425,52,30],[1570,1090,40,30],[1185,372,28,20],[-545,-335,46,32],[1405,1030,56,32],[70,1215,28,18]];
// ground: centre, size, three shades
const ZONES=[
 [200,-270,650,150,'#c6cddd','#d6dcea','#e6eaf4'],[-240,-190,270,130,'#b4c4da','#c4d4e6','#d8e6f2'],
 [-370,75,200,175,'#4e4650','#5a515a','#686068'],[1062,830,90,62,'#4e4650','#5a515a','#686068'],
 [305,465,250,188,'#5c7a56','#66845c','#708c62'],[-180,430,240,165,'#a89050','#b89a58','#c4a460'],
 [-325,665,130,100,'#4a5878','#546488','#5e7094'],[60,120,180,100,'#98ac6c','#a4b676','#b0c080'],
 [255,815,270,140,'#aaa45c','#b8b066','#c4bc70'],[-165,915,300,165,'#c8a468','#d6b478','#e2c288'],
 [545,845,160,120,'#3f6a46','#487650','#52825a'],[760,70,190,120,'#8cab62','#98b66c','#a4c076'],
 [690,370,180,115,'#97918a','#a39d96','#afa9a0'],[885,-140,140,105,'#8a90b8','#969cc4','#a4aad0'],
 [505,628,95,62,'#5e7458','#687e60','#728868'],[1500,235,250,210,'#a8b480','#b4be8a','#c0c894'],
 [1515,610,230,170,'#b89c48','#c6aa52','#d2b660'],[780,580,60,44,'#a8b480','#b4be8a','#c0c894']];
const RIVERS=[
 [[430,180],[455,265],[345,345],[390,420],[440,490],[398,505],[420,555],[610,520],[690,515],[720,535]],
 [[-175,35],[-115,175],[-250,295],[-320,425],[-430,470],[-580,500]],
 [[40,300],[110,372],[132,455],[110,620],[75,760],[205,870],[150,975],[175,1120]],
 [[-105,10],[5,-90],[-20,-135]],[[-45,-150],[-90,-220],[-45,-300]],
 [[545,200],[640,250],[610,330],[700,300],[800,290],[920,300]],
 [[1500,185],[1565,330],[1480,480],[1600,540],[1760,560]]];
// x, y, across, down, frozen
const LAKES=[[-25,-138,72,40,1],[-105,195,52,32,0],[425,765,46,28,0],[1580,330,40,28,0],[-178,932,36,18,0],[840,110,30,20,0]];
const ROADS=[
 [[330,470],[262,415],[170,400],[80,380],[-40,400],[-170,420]],
 [[330,470],[398,505],[515,410],[600,385],[722,362]],
 [[330,470],[360,360],[478,228],[372,178]],
 [[330,470],[300,600],[250,800],[120,900],[-40,940],[-180,900]],
 [[722,362],[760,200],[760,60],[955,-100]],
 [[-170,420],[-240,540],[-330,650]],[[-170,420],[-90,300],[-30,230],[-60,80],[-20,-130],[-110,-200]],
 [[250,800],[390,830],[540,840]],[[1500,250],[1460,420],[1520,590]]];

function noise2(x,y){
 const xi=Math.floor(x),yi=Math.floor(y),h=(a,b)=>{let n=(Math.imul(a,374761393)+Math.imul(b,668265263))|0;n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
 const s=t=>t*t*(3-2*t),u=s(x-xi),v=s(y-yi),a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);
 return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;
}
// makes a straight edge into a ragged shore
function ragged(points,r){
 const out=[];
 const split=(a,b)=>{const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<16){out.push(a);return}
  const k=(r()-.5)*.34,m=[(a[0]+b[0])/2-(b[1]-a[1])*k,(a[1]+b[1])/2+(b[0]-a[0])*k];split(a,m);split(m,b)};
 points.forEach((p,i)=>split(p,points[(i+1)%points.length]));
 return out;
}
// steps along a smooth curve through the points
function along(pts,step,fn){
 let total=0;
 for(let i=0;i<pts.length-1;i++){
  const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||pts[i+1],n=Math.ceil(Math.hypot(p2[0]-p1[0],p2[1]-p1[1])/step);
  for(let j=0;j<n;j++){const t=j/n,c=k=>.5*(2*p1[k]+(p2[k]-p0[k])*t+(2*p0[k]-5*p1[k]+4*p2[k]-p3[k])*t*t+(3*p1[k]-p0[k]-3*p2[k]+p3[k])*t*t*t);fn(c(0),c(1),total++)}
 }
}
// how far each pixel is from the nearest seed, up to 12
function spread(seed,w,h){
 const d=new Uint8Array(w*h).fill(12);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(seed(i)){d[i]=0;continue}
  if(x&&d[i-1]+1<d[i])d[i]=d[i-1]+1;if(y&&d[i-w]+1<d[i])d[i]=d[i-w]+1}
 for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--){const i=y*w+x;
  if(x<w-1&&d[i+1]+1<d[i])d[i]=d[i+1]+1;if(y<h-1&&d[i+w]+1<d[i])d[i]=d[i+w]+1}
 return d;
}

const REGIONS=[[470,105,'THE HOARFANGS'],[235,628,'THE MOSSDEEP'],[722,262,'VHAL'],[830,760,'SALT CROWNS'],
 [120,-270,'THE FROSTMARCH'],[-370,215,'CINDER WASTE'],[-190,525,'RUSSET WOOD'],[250,950,'GOLDEN REACH'],[-200,1010,'DUNES OF ORU'],
 [545,985,'THE GREEN MAW'],[-190,0,'THE GREYSPINE'],[760,150,'LOWMARCH'],[1135,240,'THE SUNDERING SEA'],[1520,430,'YSMERE'],[-640,330,'THE LONG TIDE'],[660,-440,'THE WHITE SEA']];

const drawMap=(()=>{
// PPU is pixels to a world unit close up: the higher it is, the smaller every house and tree is beside the land
const A=MA,PPU=2.5,MID=1,TILE=256,CELL=128,MARGIN=13,FAR=1150/MAP_W,CH=160,STEP=4.4,ROW=STEP*.78;
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const hash2=(a,b)=>{let n=(Math.imul(a,73856093)^Math.imul(b,19349663))|0;n=Math.imul(n^(n>>>13),1274126177);return(n^(n>>>16))>>>0};

// ---------- the shape of the world ----------
const geography=()=>once('geo',()=>{
 const r=rnd(9),fine=rnd(31);
 // a second, smaller roughening gives the widened coasts more bays
 const rough=pts=>{const out=[];const split=(a,b)=>{const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<5){out.push(a);return}
   const k=(fine()-.5)*.42,m=[(a[0]+b[0])/2-(b[1]-a[1])*k,(a[1]+b[1])/2+(b[0]-a[0])*k];split(a,m);split(m,b)};pts.forEach((p,i)=>split(p,pts[(i+1)%pts.length]));return out};
 const path=(pts,p=new Path2D())=>{pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p};
 const coast=pts=>path(rough(ragged(pts,r).map(([x,y])=>widen(x,y))));
 const land=LANDS.map(coast);
 for(const [x,y,a,b] of ISLES)land.push(coast(Array.from({length:9},(_,i)=>[x+Math.cos(i/9*6.283)*a*(.8+r()*.45),y+Math.sin(i/9*6.283)*b*(.8+r()*.45)])));
 const water=new Path2D();
 for(const route of RIVERS){let far=0,last=null;along(route,.8,(x,y)=>{const [a,b]=widen(x,y);if(last)far+=Math.hypot(a-last[0],b-last[1]);last=[a,b];
   const X=a+Math.sin(far/18)*4+Math.sin(far/6.6)*1.4,Y=b+Math.cos(far/26)*4+Math.cos(far/8.2),rad=Math.min(9,2.6+far/260)*Math.min(1,.3+far/90);water.moveTo(X+rad,Y);water.arc(X,Y,rad,0,6.2832)})}
 for(const [x,y,a,b] of LAKES)path(Array.from({length:90},(_,i)=>{const c=Math.cos(i/90*6.2832),s=Math.sin(i/90*6.2832),q=1+(noise2((x+c*a)/18,(y+s*b)/18)-.5)*.6+(noise2((x+c*a)/5,(y+s*b)/5)-.5)*.2;return widen(x+c*a*q,y+s*b*q)}),water);
 return{land,water};
});
// which pixels of a rectangle are land; ox, oy is its corner in map pixels
function landMask(W,H,ppu,ox,oy,full){
 const c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true}),geo=geography();
 g.setTransform(ppu,0,0,ppu,-MAP_X*ppu-ox,-MAP_Y*ppu-oy);g.fillStyle='#000';
 for(const p of geo.land)g.fill(p);
 g.globalCompositeOperation='destination-out';g.fill(geo.water);
 const d=g.getImageData(0,0,W,H).data,out=new Uint8Array(W*H);
 for(let i=0;i<W*H;i++){out[i]=d[i*4+3]>127?1:0;if(full)full[i]=d[i*4+3]>250?1:0}
 c.width=c.height=0; // hand the memory straight back, phones are strict about it
 return out;
}

// ---------- everything that stands on it ----------
const P={
 teal:['#4a847a','#2c5c58','#1a3e44'],green:['#5a9a64','#3a7450','#244e3e'],blue:['#6a9aac','#44728c','#2c4e68'],olive:['#88a85a','#62843e','#425e32'],dusk:['#547a6a','#385a50','#243e3c'],
 oakG:['#74b468','#4a8a50','#306444'],lime:['#96c868','#68a04c','#47783c'],deep:['#5a9c6c','#347250','#215040'],
 red:['#f07a48','#c04c2e','#8a2c24'],orange:['#f8ac4a','#da7a2a','#a44e1e'],yellow:['#fade6a','#dcae30','#a87c1e'],russet:['#d88a4a','#a85a30','#723a26'],
 pink:['#fccce0','#e690b4','#b4608a'],white:['#ffffff','#ece6f2','#bcb0d0'],plumP:['#d0a0e0','#a070bc','#704a90'],birch:['#c8dc78','#98b454','#6c8c42'],birchG:['#fcec80','#e8c440','#b49028'],
 jg:['#4c9a58','#2c6c44','#1a4a36'],jg2:['#66a84c','#40803c','#2a5a34'],jg3:['#3c8a70','#24664c','#154638']};

// little houses and beasts, so that the country reads as large
const ROOFC={red:['#e0685a','#a83a34'],blue:['#6a94d8','#3a5a98'],gold:['#f0c05a','#b07c2a'],green:['#6aaa6a','#3a7040'],plum:['#aa74b8','#6c4078'],brown:['#b8845a','#7a4e30'],teal:['#5ab0b0','#2c7078'],rose:['#f89ab8','#b85a7c']};
const WALLC={tan:'#e0c090',white:'#f4f0e4',wood:'#b8845a',grey:'#b8b2c4'};
const home_=(kind,roof,wall)=>{const [hi,lo]=ROOFC[roof]||ROOFC.red,w=WALLC[wall]||WALLC.tan,[wd,ht]={house:[10,10],long:[16,10],tall:[9,13],chapel:[12,18],inn:[16,13]}[kind];
 return A.S('mini-'+kind+roof+wall,wd,ht,R=>{const top=kind==='chapel'?7:0,eave=kind==='inn'?5:4,wall_=ht-top-eave;
  for(let i=0;i<eave;i++){const in_=Math.max(0,eave-2-i);R(in_,top+i,wd-in_*2,1,i<eave/2?hi:lo)}
  R(1,top+eave,wd-2,wall_,w);R(2,ht-4,2,4,'#3a2420');R(wd-4,ht-3,2,2,'#ffd96a');if(wd>11)R(wd-8,ht-3,2,2,'#ffd96a')
  if(kind==='chapel'){R(4,4,4,7,w);R(4,2,4,2,lo);R(5,0,2,2,'#ffd24a');R(5,6,2,2,'#3a2420')}
  if(kind==='inn'){R(2,0,2,3,'#6a5a5a');R(wd-4,7,2,2,'#ffd96a')}})};
const beast=(k,w,h,draw)=>A.S('tiny-'+k,w,h,draw);
const SHEEP=()=>beast('sheep',5,4,R=>{R(0,0,4,3,'#f8f4ec');R(4,0,1,2,'#3a2a30');R(0,3,1,1,'#3a2a30');R(3,3,1,1,'#3a2a30')});
const COW=()=>beast('cow',6,4,R=>{R(0,0,5,3,'#f4f0e8');R(1,0,2,2,'#5a3424');R(5,0,1,2,'#5a3424');R(0,3,1,1,'#3a2420');R(4,3,1,1,'#3a2420')});
const STEED=c=>beast('horse'+c,6,5,R=>{R(0,1,5,2,c);R(4,0,2,2,c);R(0,3,1,2,c);R(4,3,1,2,c)});
const HART=()=>beast('deer',6,6,R=>{R(0,2,5,2,'#b07a48');R(4,1,2,2,'#b07a48');R(5,0,1,1,'#f0e4c8');R(3,0,1,1,'#f0e4c8');R(0,4,1,2,'#6a4430');R(4,4,1,2,'#6a4430')});
const CAMEL=()=>beast('camel',8,7,R=>{R(0,3,6,2,'#c89858');R(2,2,2,1,'#c89858');R(6,1,1,3,'#c89858');R(6,0,2,2,'#c89858');R(0,5,1,2,'#94683a');R(5,5,1,2,'#94683a')});

// farmland: a patchwork of small uneven fields with furrows, hedges, lanes and the odd barn.
// [ground, furrow, light] for wheat, greens, ploughland, stubble, pasture, orchard, lavender, hay meadow
const CROPS=[['#d9b948','#b8942f','#f0d86e'],['#93b04e','#86663c','#b0cc66'],['#9a6a40','#74492c','#b48658'],['#d6c280','#bea662','#eee0a6'],
 ['#86a652','#769647','#9cbc64'],['#82a24e','#729244','#96b65e'],['#90a45a','#7e62a8','#b696d6'],['#a2ba5e','#90a84e','#bcd078']].map(c=>c.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))));
const farm=(size,rich,v)=>once('farm'+size+rich+v,()=>{
 const pad=22,[W,H]=[[80,52],[116,74],[156,98]][size].map(n=>n+pad*2),q=rnd(911+size*131+rich*57+v*17),turn=(q()-.5)*1.1,co=Math.cos(turn),si=Math.sin(turn),nx=size+3,ny=size+2,seeds=[],mix=rich?[0,0,0,3,3,2,1,0,4,7]:[0,0,1,1,2,3,4,4,5,5,7,6];
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x=pad+(i+.15+q()*.7)*(W-pad*2)/nx,y=pad+(j+.15+q()*.7)*(H-pad*2)/ny;
  seeds.push({x,y,on:((x-W/2)/(W/2-pad))**2+((y-H/2)/(H/2-pad))**2<.75+q()*.8,kind:mix[Math.floor(q()*mix.length)],along:q()<.5})}
 const owner=(x,y)=>{if(x<2||y<2||x>=W-2||y>=H-2)return -1;const wx=x+Math.sin(y/8+v)*1.8,wy=y+Math.sin(x/11+v*2)*1.8;let best=1e9,b=0;
  for(let k=0;k<seeds.length;k++){const a=wx-seeds[k].x,e=wy-seeds[k].y;if(a>best*1.5||-a>best*1.5||e>best*1.5||-e>best*1.5)continue;const u=a*co+e*si,w=e*co-a*si,D=Math.max(u<0?-u*.82:u*.82,w<0?-w:w);if(D<best){best=D;b=k}}
  return seeds[b].on&&best<21?b:-1};
 const spots=[];for(let y=4;y<H;y+=8)for(let x=4;x<W;x+=8)if(owner(x,y)>=0)spots.push([(x-W/2)/PPU,(y-H/2)/PPU]);
 const picture=()=>{const c=mk(W,H),g=c.getContext('2d'),R=pen(g),im=g.createImageData(W,H),d=im.data,own=new Int8Array(W*H).fill(-1);
 for(let y=2;y<H-2;y++)for(let x=2;x<W-2;x++)own[y*W+x]=owner(x,y);
 const at=(x,y)=>x<0||y<0||x>=W||y>=H?-1:own[y*W+x];
 const near=[[1,0],[0,1],[-1,0],[0,-1]],wide=[[2,0],[0,2],[-2,0],[0,-2]];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=y*W+x,o=own[i],inner=x>1&&y>1&&x<W-2&&y<H-2;
  // bare grass with no field within two pixels needs nothing drawn
  if(o<0&&(!inner||(own[i-1]<0&&own[i+1]<0&&own[i-W]<0&&own[i+W]<0&&own[i-2]<0&&own[i+2]<0&&own[i-W*2]<0&&own[i+W*2]<0)))continue;
  const h=hash2(x+v*97,y+size*31);let other=null,far=1;
  for(let k=0;k<4;k++){const n=at(x+near[k][0],y+near[k][1]);if(n!==o){other=n;break}}
  if(other===null&&h%3===0)for(let k=0;k<4;k++){const n=at(x+wide[k][0],y+wide[k][1]);if(n!==o){other=n;far=2;break}}
  let col=null;
  if(o>=0){const s=seeds[o],u=x*co+y*si,w=y*co-x*si,t=(s.along?u:w)+Math.sin((s.along?w:u)/13+o)*1.4,m=((Math.floor(t)%4)+4)%4,[base,line,light]=CROPS[s.kind];
   if(s.kind===4||s.kind===5||s.kind===7){const k=h%19;col=k<2?light:k<5?line:base}
   else col=(s.kind===1?m>1:m===0)?line:m===2&&h%7<3?light:base}
  if(other!==null){const pair=o<0||other<0,type=hash2(Math.min(o,other)+v*7+11,Math.max(o,other)+size*5+3)%10;
   if(type<(pair?7:5)){const up=at(x,y-2)!==o;col=h%5===0?[104,148,80]:up?[84,130,70]:h%4?[58,100,56]:[40,72,44]}
   else if(far===1&&o>=0){if(!pair&&type<7)col=[200,172,120];else if(o>other)col=col.map(n=>n*.68)}}
  if(col){const j=i*4;d[j]=col[0];d[j+1]=col[1];d[j+2]=col[2];d[j+3]=255}}
 g.putImageData(im,0,0);
 // what stands in the fields
 const inside=(x,y,k,m)=>at(x,y)===k&&at(x-m,y)===k&&at(x+m,y)===k&&at(x,y-m)===k&&at(x,y+m)===k;
 const spot=(k,m)=>{for(let n=0;n<40;n++){const x=Math.floor(seeds[k].x+(q()-.5)*32),y=Math.floor(seeds[k].y+(q()-.5)*32);if(inside(x,y,k,m))return[x,y]}return null};
 const hay=(x,y)=>{R(x-1,y+3,8,2,'#00000038');R(x,y+1,6,3,'#c49634');R(x+1,y-1,4,2,'#e4bc50');R(x+2,y-2,2,1,'#f8e084')};
 seeds.forEach((s,k)=>{if(!s.on)return;
  if(s.kind===5)for(let y=3;y<H-4;y+=7)for(let x=3+(y%2)*3;x<W-4;x+=7)if(inside(x,y,k,3)){R(x-1,y+2,5,2,'#00000038');disc(R,x+1,y,2,2,'#2f6a40');R(x,y-2,2,1,'#64a45c');if((x+y+v)%4===0)R(x+1,y,1,1,'#e8584a')}
  if(s.kind===4)for(let n=0;n<3;n++){const p=spot(k,4);if(p){const [x,y]=p;R(x-2,y-1,4,3,v%3?'#f8f4ec':'#c8a070');R(x+2,y-1,1,2,'#3a2a30');R(x-2,y+2,1,1,'#3a2a30');R(x+1,y+2,1,1,'#3a2a30')}}
  if(s.kind===7)for(let n=0;n<2;n++){const p=spot(k,4);if(p)hay(p[0]-3,p[1]-2)}
  if(s.kind===3)for(let n=0;n<3;n++){const p=spot(k,3);if(p){const [x,y]=p;R(x-1,y+2,5,1,'#00000038');R(x-1,y-1,4,3,'#c89c40');R(x,y,2,1,'#f0d070')}}});
 if(v%2===0){let best=-1,far=1e9;seeds.forEach((s,k)=>{const D=Math.hypot(s.x-W/2,s.y-H/2);if(s.on&&D<far){far=D;best=k}});
  const p=best<0?null:spot(best,5);if(p){const [x,y]=p,barn=home_(v%4?'long':'house',v%4?'red':'brown','wood');R(x-barn.width/2,y+3,barn.width+3,3,'#00000040');g.drawImage(barn,Math.round(x-barn.width/2),y-5);hay(x+barn.width/2+2,y)}}
 return c};
 let made=null;
 return{W,H,spots,img:()=>made||(made=picture())}});

// colour of each wood seen from high up, and how closely its trees stand, in the same order as the woods
const SEEN=[['#4f8a68','#2f6450','#1d4440',.95],['#6aa860','#457c48','#2c5838',.75],['#c0d478','#8cac52','#628040',.55],['#e8903c','#bc5a2c','#82321f',.85],
 ['#c080c0','#7c5aa0','#483a70',.7],['#4c9c58','#2c6c46','#1a4a36',.97],['#6a5a64','#453842','#2a222c',.4],['#dce8f6','#98b0c8','#6e88a6',.4],['#d4e0f2','#8ea6c0','#66809e',.36],
 ['#8a9a50','#647840','#48582c',.12],['#80b868','#588c48','#3c6838',.45],['#d0cce0','#9a96b0','#6c6888',.14],['#d0c0ff','#9274e0','#5c48a8',.4],['#8aa868','#5c7c48','#3e5834',.55],
 ['#fcd4e6','#e492b6','#b25e8a',.6],['#fadc68','#d4a430','#9c741e',.75],['#5a9a7a','#38705c','#244c44',.7],['#4f8c74','#32645a','#204442',.7],['#7ab468','#508848','#336040',.6],
 ['#98b868','#6a8c48','#486434',.4],['#84bc68','#58904a','#3a6838',.62]];

 const {kapok,banana,fir,leaf,birch,willow,ancient,cypress,snag,bush,tuft,rock,flowers,mush,fern,jungle,palm,cactus,crystal,column,reeds,stump,log}=A;
 const many=(n,f)=>Array.from({length:n},()=>f);
 const mini=(img,f=.55)=>{const c=mk(Math.max(3,Math.round(img.width*f)),Math.max(3,Math.round(img.height*f))),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(img,0,0,c.width,c.height);return c};
 const firs=p=>[fir(p,13,23,5),fir(p,11,19,4),fir(p,11,17,4),fir(p,9,15,3),fir(p,15,20,4)];
 const leaves=(p,s=0)=>[leaf('round',p,s),leaf('broad',p,s),leaf('elm',p,s),leaf('clump',p,s),leaf('small',p,s)];
 const groves=[
  [315,470,240,178,6.4,.93,[...firs(P.teal),...firs(P.teal),...firs(P.green),...firs(P.dusk),ancient(P.deep,1),ancient(P.teal,2),leaf('broad',P.deep,3),leaf('clump',P.deep,4)]],
  [150,300,124,92,8,.68,[...firs(P.green),...leaves(P.oakG),...leaves(P.deep),leaf('poplar',P.lime),bush('#5a8a48','#3c6438','#ffd24a')]],
  [60,120,175,98,9.5,.6,[birch(P.birch,0),birch(P.birch,1),birch(P.birch,2),...leaves(P.lime),flowers('#f090b0'),flowers('#ffffff'),bush('#6a9a50','#4a7a3c','#fff4c0')]],
  [-180,430,234,162,7.4,.78,[...leaves(P.red),...leaves(P.orange),...leaves(P.yellow),...leaves(P.russet),birch(P.birchG,0),birch(P.birchG,1),fir(P.green,11,19,4),bush('#c8642a','#964420','#ffd24a'),snag('#6a4030',1),mini(stump(),.55)]],
  [-325,665,122,94,9.5,.74,[mush('#c0506a',0),mush('#7a5ac0',0),mush('#3a9ab0',0),mush('#c0506a',1),mush('#7a5ac0',1),mush('#3a9ab0',2),mush('#d8863a',2),fern('#4a7a9a'),bush('#4a7a8a','#32586a','#8affe0'),leaf('round',P.plumP),fir(P.blue,11,19,4)]],
  [545,845,152,112,6.6,.95,[kapok(P.jg,1),kapok(P.jg2,2),banana(),banana(),palm(0),palm(-1),palm(1),leaf('broad',P.jg3,8),fir(P.teal,9,15,3),jungle(P.jg,1),jungle(P.jg,2),jungle(P.jg2,3),jungle(P.jg3,4),jungle(P.jg2,5),jungle(P.jg,6),palm(-1),palm(1),fern('#3f8a44'),fern('#2c6a3c'),bush('#3f8a4a','#2a6238','#ff8a5a'),mush('#c85a3a',2)]],
  [-370,80,182,164,15,.55,[snag('#2a2228',0),snag('#3a2e30',1),snag('#2a2228',2),mini(rock(['#665a6a','#4a3f50','#302838'],0,'#ff7a28')),mini(rock(['#665a6a','#4a3f50','#302838'],1,'#ff5a20')),mini(rock(['#665a6a','#4a3f50','#302838'],2)),mini(stump(),.55)]],
  [200,-265,622,127,11,.55,[fir(P.teal,11,19,4,true),fir(P.blue,13,23,5,true),fir(P.teal,9,15,3,true),fir(P.blue,11,17,4,true),fir(P.dusk,15,20,4,true),snag('#7a6a70',0),mini(rock(['#ffffff','#bcc8dc','#8c9ab6'],0)),fir(P.teal,13,23,5,true),fir(P.blue,9,15,3,true),fir(P.teal,13,23,5,true)]],
  [-240,-185,242,112,10.5,.55,[fir(P.blue,11,19,4,true),fir(P.blue,9,15,3,true),fir(P.teal,13,23,5,true),snag('#8a8a9c',1),mini(rock(['#ffffff','#bcc8dc','#8c9ab6'],1))]],
  [-165,915,282,152,19,.45,[cactus(0),cactus(0),cactus(1),cactus(2),mini(rock(['#e8c890','#c89b68','#a07448'],0)),mini(rock(['#e8c890','#c89b68','#a07448'],1)),bush('#8a8a48','#6a6a38','#c8a860'),snag('#8a6a48',2),tuft('#a88a50')]],
  [760,75,182,112,14,.5,[...leaves(P.oakG),leaf('round',P.oakG,5,'#e84a3a'),leaf('broad',P.lime,6,'#e84a3a'),leaf('poplar',P.oakG),flowers('#ffd24a'),flowers('#e86a8a'),mini(rock(['#d0cce0','#9a96a8','#6a6888'],0)),bush('#5a9a48','#3f7a38','#e86a8a')]],
  [690,372,168,102,16,.45,[mini(column(13,0),.65),mini(column(18,1),.65),mini(column(10,1),.65),bush('#7a8a58','#586a40','#d0cce0'),mini(log(),.5),mini(rock(['#e0dcea','#b4aec4','#8a84a0'],0)),mini(rock(['#e0dcea','#b4aec4','#8a84a0'],1)),tuft('#8a8a68'),cypress('#4a6a50')]],
  [885,-138,130,96,15,.55,[crystal(['#c8b0ff','#8a6ae0','#5c44a8'],0),crystal(['#c8b0ff','#8a6ae0','#5c44a8'],1),crystal(['#c0f0ff','#4ab0d8','#2c7ca8'],0),crystal(['#c0f0ff','#4ab0d8','#2c7ca8'],2),crystal(['#ffc8f0','#d86ac0','#a0448c'],0),crystal(['#ffc8f0','#d86ac0','#a0448c'],1),mini(rock(['#c0c8f0','#8a90b8','#62689a'],1))]],
  [505,628,92,62,8.6,.6,[willow(0),willow(1),snag('#4a4038',1),reeds(),reeds(),bush('#4a6a48','#324c36','#c8b060'),tuft('#6a8a50'),mini(log(),.5)]],
  [1500,235,242,196,9,.56,[...leaves(P.pink),...leaves(P.pink,1),...leaves(P.white),birch(P.birch,3),willow(2),cypress('#4a7a58'),bush('#90b060','#6c8c48','#f8c0d8'),flowers('#f8c0d8')]],
  [1515,610,217,156,7.6,.7,[...leaves(P.yellow),...leaves(P.yellow,2),...leaves(P.orange),birch(P.birchG,2),birch(P.birchG,3),fir(P.olive,11,19,4),bush('#c89830','#9a7020','#ffffff')]],
  [-470,330,82,162,9,.62,[...firs(P.blue),...firs(P.green),...leaves(P.deep)]],
  [590,-60,212,122,9,.62,[...firs(P.teal),...firs(P.blue),birch(P.birch,1)]],
  [360,640,112,82,8.6,.55,[...leaves(P.oakG),...leaves(P.lime),willow(3),birch(P.birch,0),bush('#5a9a48','#3f7a38','#ffffff')]],
  [-290,850,92,62,10,.5,[palm(-1),palm(0),palm(1),bush('#6a8a48','#4c6a34','#c8a860'),cactus(2)]],
  [-40,560,142,122,9.4,.58,[...leaves(P.oakG),...firs(P.olive),leaf('round',P.lime,7,'#ffd24a'),bush('#5a9a48','#3f7a38','#e86a8a'),mini(stump(),.55)]]];
// which wood covers a spot, if any: x, y in the world, u, v on the small drawing
const glade=(X,Y)=>noise2(X/30+31,Y/24)*.7+noise2(X/8,Y/8)*.3>.7;
const woodAt=(X,Y,u,v)=>{for(let g=0;g<groves.length;g++){const G=groves[g],du=(u-G[0])/G[2],dv=(v-G[1])/G[3],d=du*du+dv*dv;
  if(d<1.85&&Math.sqrt(d)+(noise2(X/45,Y/45)-.5)*.72+(noise2(X/150+7,Y/150)-.5)*.3<=1)return g}return-1};
const seen=g=>g<SEEN.length?SEEN[g]:SEEN[1];
let DENSE=null,TONES=null;

// the parts of the world that are few enough to lay out all at once
const scenery=()=>once('scenery',()=>{
 const MASK=.2,w=Math.ceil(MAP_W*MASK),h=Math.ceil(MAP_H*MASK),full=new Uint8Array(w*h),land=landMask(w,h,MASK,0,0,full),r=rnd(77),pick=a=>a[Math.floor(r()*a.length)];
 const at=(x,y)=>{const X=Math.floor((x-MAP_X)*MASK),Y=Math.floor((y-MAP_Y)*MASK);return X>=0&&Y>=0&&X<w&&Y<h&&land[Y*w+X]===1};
 const firm=(x,y)=>{const X=Math.floor((x-MAP_X)*MASK),Y=Math.floor((y-MAP_Y)*MASK);return X>0&&Y>0&&X<w-1&&Y<h-1&&full[Y*w+X]&&full[Y*w+X-1]&&full[Y*w+X+1]&&full[Y*w-w+X]&&full[Y*w+w+X]?true:false};
 const dry=(x,y)=>at(x,y)&&at(x-5,y)&&at(x+5,y)&&at(x,y-7)&&at(x,y+4);
 const wet=(x,y,m=24)=>[[0,0],[-m,0],[m,0],[0,-m],[0,m*.6]].every(([a,b])=>!at(x+a,y+b));
 // a coarse grid of ground already taken
 const GW=Math.ceil(MAP_W/4),GH=Math.ceil(MAP_H/4),used=new Uint8Array(GW*GH),road=new Uint8Array(GW*GH);
 const cells=(grid,x0,y0,x1,y1,set)=>{let hit=0;for(let j=Math.max(0,(y0-MAP_Y)/4|0);j<=Math.min(GH-1,(y1-MAP_Y)/4|0);j++)for(let i=Math.max(0,(x0-MAP_X)/4|0);i<=Math.min(GW-1,(x1-MAP_X)/4|0);i++){if(set)grid[j*GW+i]=1;else hit+=grid[j*GW+i]}return hit};
 const mark=(a,b,c,d)=>cells(used,a,b,c,d,true),free=(x,y)=>!cells(used,x,y,x,y);
 const things=[],reserved=[],fields=[],piers=[],towns=[],HW=2*PPU; // a sprite's half width in the world is its pixels over HW
 const put=(img,x,y,o={})=>{things.push({img,x,y,z:o.z??y,big:o.big,up:o.up,sea:o.sea});if(o.room!==false)mark(x-img.width/HW-1,y-img.height*.6/PPU,x+img.width/HW+1,y+4)};
 const landmark=(img,x,y)=>{put(img,x,y,{big:true});reserved.push([x-img.width/HW,y-img.height/PPU,x+img.width/HW,y])};
 // placing by the small drawing: go() moves a spot out with the world; by() keeps a group together round its middle
 const go=(img,x,y,o)=>put(img,...widen(x,y),o),mark_=(img,x,y)=>landmark(img,...widen(x,y));
 const by=(ax,ay,k=1)=>{const [X,Y]=widen(ax,ay);return(x,y)=>[X+(x-ax)*k,Y+(y-ay)*k]};

 // roads first, so nothing grows on them
 let roads=[];const routes=[],stretches=[];
 // no roads through the deep forest round the camp: they stop at its edge
 const deep=(x,y)=>((x-315)/200)**2+((y-470)/160)**2<1;let trail=[];const ghost=[];
 for(const route of ROADS){let n=0,line=null;along(route,.45,(x,y)=>{n++;if(deep(x,y)){line=null;return}if(!line)stretches.push(line=[]);
  const [a,b]=widen(x,y),X=a+Math.sin(n/19)*2.5,Y=b+Math.cos(n/16)*2.5;line.push([X,Y]);cells(road,X-2,Y-2,X+2,Y+2,true);mark(X-3,Y-2,X+3,Y+4)})}
 // the shortest way on foot between two spots: water costs a great deal, and a bank a little
 const walk=(from,to,pad=320)=>{
  const U=5,x0=Math.min(from[0],to[0])-pad,y0=Math.min(from[1],to[1])-pad,nw=Math.ceil((Math.abs(from[0]-to[0])+pad*2)/U),nh=Math.ceil((Math.abs(from[1]-to[1])+pad*2)/U),N=nw*nh;
  const cost=new Float32Array(N).fill(1e9),came=new Int32Array(N).fill(-1),price=new Float32Array(N),id=q=>Math.round((q[1]-y0)/U)*nw+Math.round((q[0]-x0)/U),A_=id(from),Z=id(to),zx=Z%nw,zy=Z/nw|0,heap=[];
  for(let i=0;i<N;i++){const x=x0+(i%nw)*U,y=y0+(i/nw|0)*U;price[i]=!at(x,y)?26:!firm(x,y)?5:firm(x-9,y)&&firm(x+9,y)&&firm(x,y-9)&&firm(x,y+9)?1+noise2(x/60,y/60)*.5:2.4}
  const push=(f,i)=>{let k=heap.push([f,i])-1;while(k){const q=(k-1)>>1;if(heap[q][0]<=f)break;heap[k]=heap[q];k=q}heap[k]=[f,i]};
  const pop=()=>{const top=heap[0],e=heap.pop();if(heap.length){let k=0;for(;;){let c=k*2+1;if(c>=heap.length)break;if(c+1<heap.length&&heap[c+1][0]<heap[c][0])c++;if(heap[c][0]>=e[0])break;heap[k]=heap[c];k=c}heap[k]=e}return top};
  cost[A_]=0;push(0,A_);
  while(heap.length){const i=pop()[1];if(i===Z)break;if(price[i]<0)continue;const x=i%nw,y=i/nw|0,here=price[i];price[i]=-here;
   for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=x+a,Y=y+b;if((!a&&!b)||X<0||Y<0||X>=nw||Y>=nh)continue;const j=Y*nw+X;if(price[j]<0)continue;
    const c=cost[i]+(here+price[j])/2*(a&&b?1.414:1);if(c<cost[j]){cost[j]=c;came[j]=i;push(c+Math.hypot(X-zx,Y-zy),j)}}}
  if(came[Z]<0)return null;
  let way=[];for(let i=Z;i>=0;i=came[i])way.push([x0+(i%nw)*U,y0+(i/nw|0)*U]);way.reverse();way[0]=from;way[way.length-1]=to;
  // ease the corners out of it
  for(let n=0;n<4;n++)way=way.map((q,i)=>i&&i<way.length-1?[(way[i-1][0]+q[0]*2+way[i+1][0])/4,(way[i-1][1]+q[1]*2+way[i+1][1])/4]:q);
  const out=[];for(let i=0;i<way.length-1;i++){const [a,b]=way[i],[c,d]=way[i+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/1.5));for(let k=0;k<n;k++)out.push([a+(c-a)*k/n,b+(d-b)*k/n])}
  return out};
 const moved=[];
 for(let n=0;n<stretches.length;n++){
  let L=stretches[n];const far=(i,j)=>{let d=0;for(let k=i;k<j;k++)d+=Math.hypot(L[k+1][0]-L[k][0],L[k+1][1]-L[k][1]);return d};
  // stretches of water along this road, joined up when they are close together
  const spans=[];for(let i=0;i<L.length;i++)if(!at(...L[i])){const s=spans[spans.length-1];if(s&&far(s[1],i)<70)s[1]=i;else spans.push([i,i])}
  for(const [a,b] of spans.reverse()){
   if(far(a,b)<26)continue; // an honest river crossing
   const clear=q=>firm(...q)&&firm(q[0]-14,q[1])&&firm(q[0]+14,q[1])&&firm(q[0],q[1]-14)&&firm(q[0],q[1]+14);
   let i=a,j=b;while(i>0&&!clear(L[i]))i--;while(j<L.length-1&&!clear(L[j]))j++;
   i=Math.max(0,i-14);j=Math.min(L.length-1,j+14);
   if(!at(...L[j]))j=L.length-1;
   const way=at(...L[i])&&at(...L[j])&&walk(L[i],L[j]);
   if(way){L=[...L.slice(0,i),...way,...L.slice(j)];moved.push(...way)}
   else if(j>=L.length-1)L=L.slice(0,i)}
  stretches[n]=L;
 }
 const fresh=new Uint8Array(GW*GH);
 for(const [x,y] of moved){cells(road,x-2,y-2,x+2,y+2,true);cells(fresh,x-2,y-2,x+2,y+2,true);mark(x-3,y-2,x+3,y+4)}
 // where a bridge is needed is judged finely, so that it starts at one bank and ends at the other
 const close_=new Map(),fineAt=(x,y)=>{const a=Math.floor((x-MAP_X)/200),b=Math.floor((y-MAP_Y)/200),k=a+','+b;if(!close_.has(k))close_.set(k,landMask(200,200,1,a*200,b*200));return close_.get(k)[Math.floor(y-MAP_Y-b*200)*200+Math.floor(x-MAP_X-a*200)]===1};
 for(const L of stretches){if(L.length<2)continue;
  roads.push(...L.map(([x,y])=>[x,y,!firm(x,y)&&!(fineAt(x,y)&&fineAt(x-3,y)&&fineAt(x+3,y)&&fineAt(x,y+3)&&fineAt(x,y-3))]));
  routes.push(L.filter((_,i)=>i%12===0))}
 // only a thin footpath, half grown over
 {let n=0;along([[330,470],[398,505],[455,455],[515,410]],.45,(x,y)=>{n++;const [a,b]=widen(x,y),X=a+Math.sin(n/11)*4+Math.sin(n/29)*5,Y=b+Math.cos(n/13)*4;for(let j=(Y-2-MAP_Y)/4|0;j<=((Y+7-MAP_Y)/4|0);j++)for(let i=(X-2-MAP_X)/4|0;i<=((X+2-MAP_X)/4|0);i++)if(!used[j*GW+i]){used[j*GW+i]=1;ghost.push(j*GW+i)}})}
 for(const p of PLACES)mark(p.x-9,p.y-8,p.x+9,p.y+10);

 // ---- towns: many small roofs ----
 const village=(cx,cy,n,roofs,walls,wide_=38)=>{let made=0;const rad=wide_*.68;if(dry(cx,cy))towns.push([cx,cy,rad]);for(let i=0;i<n*7&&made<n*2;i++){const a=r()*6.283,q=Math.sqrt(r()),x=cx+Math.cos(a)*rad*q*1.3,y=cy+Math.sin(a)*rad*q*.8;
   if(!dry(x,y)||!free(x,y)||!free(x-3,y-2)||!free(x+3,y-2))continue;put(home_(made===0?'inn':made===1&&n>5?'chapel':pick(['house','house','house','long','tall']),pick(roofs),pick(walls)),x,y);made++}
   for(let i=0;i<n;i++){const x=cx+(r()-.5)*rad*3.4,y=cy+(r()-.5)*rad*2.4;if(dry(x,y)&&free(x,y))put(i%5?A.hay():A.stall('#c0394a'),x,y)}};
 const town=(x,y,n,roofs,walls,rad)=>village(...widen(x,y),n,roofs,walls,rad);
 landmark(A.campsite(),330,461);mark_(A.greatOak(),262,406);mark_(A.stairHole(),205,526);
 {const q=by(515,410);put(A.windmill(0),...q(545,415),{big:true});put(A.well(),...q(519,421))}
 town(517,409,13,['red','gold'],['tan','wood'],44);
 mark_(A.skarn(),372,168);town(372,190,8,['brown','green'],['grey','wood'],40);mark_(A.aqueduct(),600,377);mark_(A.spire(),868,139);
 mark_(A.vhalis(),722,349);{const q=by(722,349,1.5);for(const [x,y,ht,v] of [[660,366,26,0],[672,384,20,1],[784,350,24,1],[770,388,30,0],[652,340,18,1],[796,376,16,1],[688,398,22,0],[756,404,18,1],[640,372,14,0],[808,352,20,0]])put(A.column(ht,v),...q(x,y))}
 town(716,372,10,['gold','brown'],['tan','grey'],52);
 for(let i=0;i<50;i++){go(A.S('lamp'+(i%2),7,11,R=>{disc(R,3,3,3,3,i%2?'#fff0a066':'#8affe066');R(2,2,3,3,i%2?'#fff0a0':'#8affe0');R(3,3,1,1,'#ffffff');R(3,6,1,5,'#3a4a2a')},'#00000000'),488+r()*62,600+r()*66,{room:false,sea:true})}
 mark_(A.ilvane(),778,566);town(778,550,15,['blue','teal','red'],['white','tan'],46);go(A.carrack('#3f7ac0'),714,606,{room:false,big:true,sea:true});go(A.fisher('#c0394a'),838,596,{room:false,sea:true});piers.push([...widen(760,568),26],[...widen(792,570),32]);
 town(878,646,20,['plum','teal','gold'],['tan','wood','white'],48);{const q=by(878,655);for(let i=0;i<4;i++){const [x,y]=q(852+i*17,672+(i%2)*4);if(at(x,y))put(A.stall(['#c0394a','#3f7ac0','#e8b030','#7a5ac0'][i]),x,y)}}
 for(const [x,y] of [[846,698],[908,694],[932,648],[828,662]])go(A.rowboat(),x,y,{room:false,sea:true});piers.push([...widen(858,668),30],[...widen(898,668),34]);
 {const [mx,my]=widen(80,384);for(let i=0;i<14;i++){const a=i/14*6.283+.3;put(A.menhir(i%4),mx+Math.cos(a)*36,my+Math.sin(a)*24,{room:false})}mark(mx-42,my-32,mx+42,my+32);put(A.altar(),mx,my-4,{room:false})}
 go(A.windmill(0),224,788,{big:true});go(A.windmill(1),292,818,{big:true});go(A.windmill(0),206,886,{big:true});town(250,808,22,['red','gold'],['tan','white'],70);
 town(-170,424,20,['brown','red'],['wood','tan'],62);
 {const q=by(-110,-195,1.4);for(const [x,y,c] of [[-136,-200,'#c0394a'],[-100,-214,'#c0394a'],[-86,-184,'#3a6ac0'],[-140,-176,'#e8a030'],[-72,-214,'#5a9a48'],[-120,-232,'#7a5ac0'],[-56,-190,'#c0394a']])put(A.yurt(c),...q(x,y));put(A.tents('#8a4a3a'),...q(-118,-170));put(A.tents('#3a5a8a'),...q(-60,-222))}
 mark_(A.lighthouse(),958,-108);put(home_('house','blue','grey'),...by(958,-108)(938,-98));piers.push([...widen(968,-96),30]);
 mark_(A.smallKeep(0),628,66);
 mark_(A.lowmarch(),760,47);town(760,94,18,['blue','red'],['grey','tan'],56);
 {const q=by(-330,658,1.8);for(const [x,y,c] of [[-352,648,'#c0506a'],[-300,656,'#c0506a'],[-328,628,'#7a5ac0'],[-362,676,'#3a9ab0'],[-310,682,'#d8863a'],[-336,664,'#3a9ab0']])put(A.mush(c,0),...q(x,y))}
 mark_(A.skull(),-30,218);mark_(A.ribs(),26,262);
 {const q=by(-180,912,1.3);for(const [x,y,l] of [[-214,906,-1],[-150,898,1],[-228,940,-1],[-128,938,1],[-196,892,0],[-160,950,0],[-236,918,1],[-176,884,1],[-204,954,-1],[-140,916,0]])put(A.palm(l),...q(x,y));
  for(const [x,y] of [[-236,904],[-126,906],[-190,962]])put(A.yurt('#e8a030'),...q(x,y));put(A.tents('#3a7a8a'),...q(-108,926))}
 {const [cx,cy]=widen(-60,858);for(let i=0;i<22;i++)put(CAMEL(),cx-130+i*12,cy-Math.sin(i/4)*12-i*.8,{room:false})}
 mark_(A.tusks(),-214,-138);go(A.ribs(),-276,-112);
 {const volcano=(x,y,img,smoke,dx,dy)=>{const [X,Y]=widen(x,y);landmark(img,X,Y);put(smoke,X+dx,Y+dy,{z:Y+1,room:false,big:true})};
  volcano(-372,48,A.volcano(270,216,7),A.smoke(210,156,3),24,-82);volcano(1090,818,A.volcano(180,142,11),A.smoke(140,104,5),16,-54)}
 mark_(A.ziggurat(),-40,928);{const q=by(-40,928);put(A.obelisk(),...q(-82,936));put(A.obelisk(),...q(2,936))}
 {const q=by(545,850,2);for(const [x,y] of [[514,842],[578,836],[528,866],[562,872],[500,858]])put(A.jungle(P.jg3,3),...q(x,y));put(A.column(30,0),...q(534,826));put(A.column(24,1),...q(558,828));put(A.column(18,0),...q(590,856))}
 go(A.wreck(),1100,512,{big:true});
 mark_(A.ysmere(),1500,237);town(1472,276,12,['rose','blue','teal'],['white'],36);town(1540,272,12,['rose','gold','blue'],['white'],36);
 town(1522,590,20,['gold','brown'],['tan','wood'],62);for(let i=0;i<220;i++){const [x,y]=widen(1000+r()*130,800+r()*70);if(dry(x,y)&&free(x,y))put(i%3?A.snag('#2a2228',i%2):A.rock(['#665a6a','#4a3f50','#302838'],i%2,'#ff7a28'),x,y)}

 // ---- villages and holds with no names yet, each with its fields ----
 const ROOFS=['red','blue','gold','green','plum','brown'],HUES=['tan','white','wood','grey'];
 const field=(x,y,rich)=>{const size=Math.floor(r()*3),img=farm(size,rich,Math.floor(r()*4));
  if(img.spots.some(([a,b])=>!at(x+a,y+b)||!free(x+a,y+b)))return 0;
  fields.push([x-img.W/PPU/2,y-img.H/PPU/2,img]);for(const [a,b] of img.spots)mark(x+a-2,y+b-2,x+a+2,y+b+9);return 1};
 for(const [x,y,k] of [[140,200,0],[-300,290,1],[600,100,2],[410,900,3],[-290,760,4],[640,790,5],[30,-40,1],[1420,380,2],[1610,690,0],[-420,560,3],[520,330,5],
   [60,560,2],[205,235,4],[-235,120,0],[470,700,1],[735,430,3],[1560,120,4],[1650,330,1],[-60,985,5],[-440,340,2],[350,-120,0],[80,-215,3],[640,-195,4],[760,720,0],[-200,620,5],[1450,720,2],[-380,880,1],
   [200,620,0],[560,460,3],[-100,520,2],[316,273,1],[870,60,5],[100,920,4]]){
  const [cx,cy]=widen(x,y);village(cx,cy,9,[ROOFS[k],ROOFS[(k+2)%6]],[HUES[k%4],HUES[(k+1)%4]],40);
  for(let i=0,got=0;i<60&&got<6;i++){const a=r()*6.2832,q=r();got+=field(cx+Math.cos(a)*(52+q*66),cy+Math.sin(a)*(36+q*48),0)}}
 [[560,230,1],[-104,104,2],[930,190,3],[190,990,1],[60,240,0],[-350,520,1],[700,520,2],[1640,450,3],[430,-180,0],[-470,800,2],[860,420,1],[1400,150,0]].forEach(([x,y,v])=>{const [X,Y]=widen(x,y);if(dry(X,Y))landmark(A.smallKeep(v%4),X,Y)});
 for(const [x,y,a,b,k] of [[150,770,64,40,0],[220,742,52,30,1],[300,770,70,44,2],[190,850,56,38,1],[300,865,60,34,0],[355,815,46,40,3],[130,830,44,30,2],[255,905,70,30,3],[132,734,50,30,3],[350,880,40,30,2],[180,915,56,28,0],[790,115,50,28,0],[705,100,40,30,2],[660,108,36,26,1],[822,90,40,28,3]]){
  const [X,Y]=widen(x,y);for(let i=0,got=0;i<70&&got<9;i++)got+=field(X+(r()-.5)*a*6,Y+(r()-.5)*b*6,1)}

 // ---- mountains, far taller than anything built ----
 const peaks=(x0,y0,x1,y1,name,n,wide,gap,snowy=true)=>{
  for(const [sizes,share,spreadY] of [[[[270,212],[244,190]],.012,.15],[[[200,156],[176,138]],.035,.25],[[[140,108],[120,92],[104,78]],.14,.65],[[[84,64],[70,54]],.36,1],[[[54,40],[42,32],[30,22]],.85,1.55]]){
   const count=Math.max(1,Math.round(n*share*4.6));
   for(let i=0;i<count;i++){const t=(i+r())/count,ox=x0+(x1-x0)*t+(r()-.5)*24,oy=y0+(y1-y0)*t+(r()-.5)*wide*spreadY,[sw,sh]=pick(sizes),[a,b]=widen(ox,oy),x=a+(r()-.5)*30,y=b+(r()-.5)*20,base=y+8;
    if(gap&&Math.abs(ox-gap)<(20+sw/12)/1.9)continue;if(!at(x,y)||!at(x,y+6))continue;
    const wx=sw/HW,wy=sh/PPU;
    if(cells(road,x-wx*.8,base-wy*.45,x+wx*.8,base))continue;
    if(reserved.some(([a,b,c,d])=>x+wx*.7>a&&x-wx*.7<c&&base>d-10&&base-wy*.8<d))continue;
    if(PLACES.some(p=>Math.abs(p.x-x)<wx&&p.y<base&&p.y>base-wy*.7))continue;
    put(A.mountain(name,sw,sh,i%(sw>150?2:4),snowy&&(sw>40||name==='ice')),x,base,{room:false,big:true});mark(x-wx*.7,base-wy*.45,x+wx*.7,base+2)}}
  const foot={ice:[A.fir(P.blue,7,11,3,true),A.fir(P.teal,9,15,3,true)],ash:[A.snag('#2a2228',0),A.rock(['#665a6a','#4a3f50','#302838'],0,'#ff7a28')],pale:[A.leaf('small',P.pink),A.leaf('small',P.white)]}[name]||[A.fir(P.teal,7,11,3),A.fir(P.dusk,9,15,3),A.fir(P.green,7,11,3),A.rock(['#d0cce0','#9a96a8','#6a6888'],0)];
  for(let c=0;c<n*12;c++){const t=r(),[x,y]=widen(x0+(x1-x0)*t+(r()-.5)*70,y0+(y1-y0)*t+(r()-.5)*wide*2.1),kind=pick(foot);
   for(let j=0;j<6;j++){const X=x+(r()-.5)*22,Y=y+(r()-.5)*14;if(dry(X,Y)&&free(X,Y))put(kind,X,Y,{room:false})}}};
 peaks(135,165,780,150,'grey',100,110,478);peaks(160,112,640,92,'ice',34,44);
 peaks(-300,-80,-95,120,'brown',36,60);peaks(-95,120,-160,300,'brown',18,66,0,false);
 peaks(-455,20,-290,190,'ash',20,86);peaks(560,-200,740,-170,'ice',15,62);
 peaks(1395,110,1665,150,'pale',26,86);peaks(-500,160,-420,300,'green',9,44);
 peaks(620,930,690,880,'green',7,34);peaks(1150,-185,1180,-165,'ice',3,24);
 for(let i=0;i<260;i++){const [x,y]=widen(-480+r()*390,728+r()*90);if(dry(x,y)&&free(x,y))put(A.mesa(pick([44,60,84,110,136]),pick([30,42,56,74]),i%4),x,y)}
 for(const [x,y,n,a] of [[0,610,22,180],[-60,700,14,140],[640,190,18,160],[90,240,12,120],[560,700,11,100],[880,60,12,100],[-430,880,11,100],[1350,640,9,90],[1600,200,12,130],[240,-40,14,210],[960,260,10,120],[-260,-50,9,120],[520,780,10,100],[-120,240,12,120],[1560,700,10,110]])
  for(let i=0;i<n*4;i++){const ox=x+(r()-.5)*a,oy=y+(r()-.5)*a*.6,[X,Y]=widen(ox,oy),[hw,hh]=pick([[40,17],[56,23],[72,28],[92,34],[116,40]]);
   if(dry(X,Y)&&free(X,Y))put(oy<-150?A.hill('#cad2e2','#f4f8ff','#9eaac8',hw,hh,i%3,'#3c6470'):ox<-300&&oy>800?A.hill('#c89c6a','#ecca94','#a2764a',hw,hh,i%3,'#7a7a3c'):A.hill('#728a4c','#a4bc70','#4c6438',hw,hh,i%3),X,Y,{room:false,big:true})}

 // ---- herds, as small as they would look ----
 const herd=(img,x,y,n,a)=>{const [c,d]=widen(x,y);for(let k=0;k<4;k++){const hx=c+(r()-.5)*a*2.4,hy=d+(r()-.5)*a*1.6;for(let i=0;i<n;i++){const X=hx+(r()-.5)*34,Y=hy+(r()-.5)*20;if(dry(X,Y)&&free(X,Y))put(img(),X,Y,{room:false})}}};
 for(const [x,y] of [[140,400],[360,725],[800,200],[1420,520],[520,460],[-60,200],[250,720],[600,720]])herd(SHEEP,x,y,12,90);
 for(const [x,y] of [[200,720],[700,60],[520,370],[1500,640],[300,880]])herd(COW,x,y,9,90);
 for(const [x,y,c] of [[660,165,'#c8a070'],[60,700,'#6a4030'],[1600,430,'#f0ece4'],[-300,800,'#3a2a24'],[-200,920,'#8a5a3a']])herd(()=>STEED(c),x,y,7,90);
 for(const [x,y] of [[150,330],[590,-40],[-200,500],[260,540],[400,380],[250,480],[380,520]])herd(HART,x,y,5,90);

 // ---- out at sea ----
 const sea=(img,x,y,big)=>{const [X,Y]=widen(x,y);if(LAKES.some(([a,b,w,h])=>((x-a)/w)**2+((y-b)/h)**2<2.2))return;if(wet(X,Y,img.width/HW+4))put(img,X,Y,{room:false,big,sea:true})};
 const red='#c0394a',blue='#3f6ac0',green='#3f8a5a',plum='#7a4a9a';
 sea(A.carrack(red),968,448,true);sea(A.longship(red),1210,300,true);sea(A.longship(blue),-640,420,true);sea(A.fisher(red),640,775);sea(A.cog(blue),1180,720,true);
 sea(A.fisher(green),1330,160);sea(A.longship(red),300,-420,true);sea(A.cog(green),-690,-20,true);sea(A.longship(plum),880,1120,true);sea(A.carrack(plum),-690,-300,true);
 sea(A.galley(red),700,1085,true);sea(A.galley(blue),1250,-300,true);sea(A.galley(green),-655,740,true);sea(A.carrack(green),1270,620,true);sea(A.carrack(blue),1760,120,true);
 for(let i=0;i<420;i++){const x=-700+r()*2540,y=-500+r()*1740,kind=r();sea(kind<.3?A.fisher(pick([red,blue,green])):kind<.45?A.cog(pick([red,plum,green])):kind<.52?A.galley(pick([red,blue])):kind<.58?A.longship(pick([red,blue,plum])):kind<.64?A.carrack(pick([red,blue,green])):kind<.82?A.dolphins():kind<.9?A.whale(i%2):A.stack(pick([14,20,28]),pick([22,30,40]),i%5),x,y)}
 sea(A.serpent('#3f8078'),-640,600,true);sea(A.serpent('#6a5a9a'),1225,115,true);sea(A.kraken(),1180,1030,true);sea(A.serpent('#4a7a5a'),640,-380,true);sea(A.serpent('#8a5a6a'),-560,1040,true);sea(A.kraken(),-600,-60,true);
 for(const [x,y] of [[-600,240],[-590,290],[1015,335],[1038,356],[470,1040],[492,1062],[1690,880],[1262,640],[-520,960],[1010,700],[1330,1040],[-650,1030],[1750,330],[760,1070],[-540,-20],[1066,372]])
  for(let i=0;i<5;i++)sea(A.stack(pick([14,20,28]),pick([22,30,40]),Math.floor(r()*5)),x+(r()-.5)*30,y+(r()-.5)*24);
 for(const [cx,cy] of [[-520,-400],[-210,-430],[90,-470],[520,-460],[830,-420],[1080,-340],[1400,-440],[-600,-260],[300,-500],[-60,-500]])
  for(let i=0;i<110;i++){const [x,y]=widen(cx+(r()-.5)*260,cy+(r()-.5)*130);if(wet(x,y,10))put(A.floe(pick([10,16,24,32]),i%4),x,y,{room:false,sea:true})}
 for(const [x,y,bw,bh] of [[-430,-450,46,40],[20,-440,34,30],[620,-500,56,46],[960,-370,40,34],[1520,-420,48,42],[-640,-190,34,28],[200,-520,30,24],[-300,-520,42,30]])
  for(let i=0;i<4;i++)sea(A.berg(bw-i*7,bh-i*6,bw%7),x+i*(r()-.3)*60,y+i*(r()-.5)*36,true);

 // the compass, out on the open sea
 put(A.S('compass',150,166,R=>{const cx=75,cy=90;disc(R,cx,cy,66,66,'#c8a45a');disc(R,cx,cy,63,63,'#27486a');disc(R,cx,cy,50,50,'#c8a45a');disc(R,cx,cy,47,47,'#1f3a58');
  for(let a=0;a<32;a++){const c=Math.cos(a*.19635),s=Math.sin(a*.19635);R(cx+c*56,cy+s*56,3,3,a%4?'#8a7440':'#f4e8c0')}
  for(const [dx,dy] of [[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])for(let i=0;i<40;i++){const k=Math.round((40-i)/9);R(cx+dx*i-k/2,cy+dy*i-k/2,k+1,k+1,'#8a7440')}
  for(let i=0;i<64;i++){const k=Math.round((64-i)/6);R(cx-k,cy-i,k+1,1,'#f8ecc8');R(cx+1,cy-i,k,1,'#b08c48');R(cx-k,cy+i,k+1,1,'#b08c48');R(cx+1,cy+i,k,1,'#f8ecc8');R(cx-i,cy-k,1,k+1,'#f8ecc8');R(cx-i,cy+1,1,k,'#b08c48');R(cx+i,cy-k,1,k+1,'#b08c48');R(cx+i,cy+1,1,k,'#f8ecc8')}
  disc(R,cx,cy,7,7,'#c0394a');disc(R,cx,cy,3,3,'#ffe060');for(let i=0;i<14;i++){R(cx-7,4+i,3,1,'#f8ecc8');R(cx+5,4+i,3,1,'#f8ecc8');R(cx-7+i*.86,4+i,3,1,'#f8ecc8')}}),MAP_X+MAP_W-270,MAP_Y+MAP_H-150,{room:false,big:true,up:4,sea:true});

 // ---- tidying up: nothing that belongs on land stands in water or on a road ----
 // the footpath crosses the river once, at the ford
 for(const i of ghost)used[i]=0;
 {const ford=widen(400,503),path=[...walk([330,470],ford,90)||[],...walk(ford,widen(515,410),110)||[]];
  trail=path.map(([x,y],n)=>{const X=x+Math.sin(n/17)*1.6,Y=y+Math.cos(n/21)*1.4;return[X,Y,!fineAt(X,Y)]});
  for(const [x,y] of trail){mark(x-2,y-2,x+2,y+7);cells(fresh,x-1,y-1,x+1,y+1,true)}}
 const stands=(t,x,y)=>{const a=Math.max(2,t.img.width/HW*.8);return firm(x,y)&&firm(x-a,y)&&firm(x+a,y)&&firm(x,y-3)};
 const placed=new Set(things.filter(t=>reserved.some(q=>Math.abs((q[0]+q[2])/2-t.x)<.01&&q[3]===t.y)));
 for(let n=things.length-1;n>=0;n--){const t=things[n];if(placed.has(t))continue;
  // ships belong on the water (the fen's small floating lamps may hang anywhere)
  if(t.sea){const m=t.img.width/HW+3;if(t.img.width>12&&t.y<MAP_Y+MAP_H-200&&!wet(t.x,t.y,m))for(let q=6,go_=true;q<260&&go_;q+=6)for(let k=0;k<20;k++){const c=k/20*6.2832,x=t.x+Math.cos(c)*q,y=t.y+Math.sin(c)*q;if(wet(x,y,m)){t.z+=y-t.y;t.x=x;t.y=y;go_=false;break}}continue}
  const a=t.img.width/HW,hill=t.big&&t.img.width>=22&&t.img.height<t.img.width;
  // no peaks or hills in the middle of a town
  if(hill&&towns.some(([x,y,q])=>((t.x-x)/(q*1.35+a*.6))**2+((t.y-y)/(q*.95+8))**2<1)){things.splice(n,1);continue}
  const inRoad=!t.big&&cells(fresh,t.x-a,t.y-2,t.x+a,t.y+2);
  if(stands(t,t.x,t.y)&&!inRoad)continue;
  if(hill){if(!at(t.x-a*.6,t.y-2)||!at(t.x+a*.6,t.y-2)||!at(t.x,t.y-2))things.splice(n,1);continue}
  // step out in widening circles to the nearest good ground
  let to=null;for(let q=4;q<190&&!to;q+=4)for(let k=0;k<20;k++){const c=k/20*6.2832+q,x=t.x+Math.cos(c)*q,y=t.y+Math.sin(c)*q*.8;if(stands(t,x,y)&&!cells(used,x-a-1,y-4,x+a+1,y+2)){to=[x,y];break}}
  if(!to){things.splice(n,1);continue}
  t.z+=to[1]-t.y;[t.x,t.y]=to;mark(to[0]-a-1,to[1]-t.img.height*.6/PPU,to[0]+a+1,to[1]+4);
 }

 for(const p of piers){let y=p[1];while(y<p[1]+320&&at(p[0]+3,y))y+=2;p[1]=y-6;p[2]=18}
 things.sort((a,b)=>a.z-b.z);
 const buckets=new Map();
 things.forEach((t,i)=>{const a=t.img.width/HW,b=t.img.height/PPU;
  for(let j=Math.floor((t.y-b-MAP_Y)/CELL);j<=Math.floor((t.y-MAP_Y)/CELL);j++)for(let k=Math.floor((t.x-a-MAP_X)/CELL);k<=Math.floor((t.x+a-MAP_X)/CELL);k++){const key=j*1000+k;(buckets.get(key)||buckets.set(key,[]).get(key)).push(i)}});
 return{things,buckets,routes:routes.filter(l=>l.length>1),trail,roads,fields,piers,towns,free,dry,at};
});

// ---------- the trees, grown only where you are looking ----------
const chunks=new Map();
 const lone=[leaf('round',P.oakG),leaf('broad',P.oakG),leaf('small',P.lime),leaf('elm',P.deep),fir(P.green,11,17,4),fir(P.dusk,9,15,3),birch(P.birch,2),bush('#5a8a48','#3c6438','#ffd24a'),bush('#6a9a50','#4a7a3c','#ffffff'),
  mini(rock(['#d0cce0','#9a96a8','#6a6888'],0)),mini(rock(['#d0cce0','#9a96a8','#6a6888'],1)),flowers('#ffe060'),flowers('#c0a0ff'),tuft('#5a7a40'),tuft('#7a9a50'),tuft('#6a8a48')];
function chunk(ci,cj){
 const key=cj*1000+ci;let out=chunks.get(key);if(out){chunks.delete(key);chunks.set(key,out);return out}
 const sc=scenery();out=[];
 if(!DENSE)DENSE=groves.map((G,i)=>G[5]*Math.min(1,(STEP/(G[4]*.62))**2)*(i===11?.45:1));
 for(let j=Math.ceil(cj*CH/ROW);j<Math.ceil((cj+1)*CH/ROW);j++)for(let i=Math.ceil(ci*CH/STEP);i<Math.ceil((ci+1)*CH/STEP);i++){
  const h=hash2(i,j),X=MAP_X+(i+(j&1)*.5)*STEP+((h&255)/255-.5)*STEP*.8,Y=MAP_Y+j*ROW+(((h>>>8)&255)/255-.5)*STEP*.55,roll=((h>>>16)&1023)/1023;
  if(!sc.free(X,Y)||!sc.dry(X,Y))continue;
  const [u,v]=narrow(X,Y),g=woodAt(X,Y,u,v),h2=hash2(i+7919,j+104729);
  if(g>=0){if(roll>DENSE[g]||glade(X,Y))continue;const k=groves[g][6];
   out.push({img:k[h2%100<35?(h2>>>8)%k.length:Math.floor(noise2(X/38+9,Y/38)*k.length*1.6)%k.length],x:X,y:Y,z:Y})}
  else{ // copses, hedges and stones so no field is bare
   const q=noise2(X/34,Y/34);if(q<.6||roll>(q-.6)*1.3||(u<-20&&v>730)||(u<-230&&v<230))continue;
   out.push({img:lone[(h2%10<7?hash2(Math.floor(X/34),Math.floor(Y/34)):h2)%lone.length],x:X,y:Y,z:Y})}}
 chunks.set(key,out);if(chunks.size>90)chunks.delete(chunks.keys().next().value);
 return out;
}

// ---------- painting a rectangle of the world ----------
const KIND=['snow','snow','ash','ash','moss','leaves','glimmer','meadow','crops','sand','jungle','meadow','ruin','shard','fen','rose','honey','meadow'];
const ZC=ZONES.map(z=>({x:z[0],y:z[1],a:z[2],b:z[3],c:z.slice(4).map(rgb)}));
const kindAt=(wx,wy)=>{const [X,Y]=narrow(wx,wy);for(let i=ZC.length-1;i>=0;i--){const z=ZC[i],u=(X-z.x)/z.a,v=(Y-z.y)/z.b;if(u*u+v*v<.85)return KIND[i]}return'grass'};
const C={grass:['#88945f','#96a06a','#a5ab72'].map(rgb),sea:['#21405c','#254666','#294d70'].map(rgb),shore:rgb('#2e5780'),near:rgb('#3c6c94'),shallow:rgb('#4c84a4'),foam:rgb('#8cc0cc'),
 edge:rgb('#3a2a22'),sand:rgb('#d4bc86'),wetsand:rgb('#b89c6c'),frost:rgb('#eef2fa'),cliff:rgb('#6a5044'),cliff2:rgb('#4c3832'),ice:rgb('#d0e8f4'),ice2:rgb('#b0d0e8'),ice3:rgb('#f0f8ff')};
const TURN={spring:[1.03,4,1.08,6,1,0],autumn:[1.28,16,.95,0,.72,0],winter:[.68,56,.64,50,.72,56]};

function paint(ox,oy,W,H,ppu){
 const sc=scenery(),n=W+MARGIN*2,m=H+MARGIN*2,land=landMask(n,m,ppu,ox-MARGIN,oy-MARGIN);
 const toLand=spread(i=>land[i],n,m),toSea=spread(i=>!land[i],n,m);
 const c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true}),R=pen(g),im=g.createImageData(W,H),d=im.data;
 const fine=ppu>1.5,whole=ppu<.5;
 // from high up a wood is drawn as a mass of crowns
 if(!TONES)TONES=SEEN.map(t=>t.slice(0,3).map(rgb));
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=(y+MARGIN)*n+x+MARGIN,X=(x+ox)/ppu+MAP_X,Y=(y+oy)/ppu+MAP_Y;let col,shade=0;
  // where this spot sits on the small drawing
  const dx=X-HOME[0],dy=Y-HOME[1],dist=Math.sqrt(dx*dx+dy*dy),k=dist>NEAR_R?shrink(dist)/dist:1,u0=HOME[0]+dx*k,v0=HOME[1]+dy*k;
  if(land[i]){
   const q=noise2(X/27,Y/27)*.6+noise2(X/8,Y/8)*.28+noise2(X/2.4,Y/2.4)*.12,s=q<.43?0:q<.59?1:2;
   col=C.grass[s];
   const wob=(noise2(X/90,Y/90)-.5)*.5+(noise2(X/28,Y/28)-.5)*.2+(noise2(X/9,Y/9)-.5)*.07;
   for(const z of ZC){const u=(u0-z.x)/z.a,v=(v0-z.y)/z.b;if(u>1.4||u<-1.4||v>1.4||v<-1.4)continue;const e=Math.sqrt(u*u+v*v)+wob;if(e<.95||(e<1.05&&noise2(X/5,Y/5)>.54))col=z.c[s]}
   // low rolling light and shadow
   shade=Math.max(-3,Math.min(3,Math.round((noise2(X/64,Y/64)-noise2((X-10)/64,(Y-10)/64))*34)))*5;
   if(toSea[i]===1){col=C.edge;shade=0}else if(toSea[i]<=4){col=v0<-150?C.frost:toSea[i]===2?C.wetsand:C.sand;shade=0}
   else{const w=woodAt(X,Y,u0,v0);
    if(w>=0){if(fine)shade-=9;
     else if(!glade(X,Y)){const S=seen(w),T=TONES[w<TONES.length?w:1];shade=-12+Math.round((noise2(X/34,Y/34)-.5)*22);
      if(whole){const h=hash2(x+ox,y+oy);if((h%100)/100<S[3]){col=T[(h>>>8)%5<1?0:(h>>>8)%5<4?1:2];shade=Math.round(shade/3)}}
      else{const row=Math.floor(Y/3.4),gx=X/4.2+(row&1)*.5,cell=Math.floor(gx),h=hash2(cell,row),ex=gx-cell-.34-((h>>>8)&255)/800,ey=Y/3.4-row-.34-((h>>>16)&255)/800,size=.2+(h>>>24)/1700;
       if((h%100)/100<S[3]&&ex*ex+ey*ey<size){col=T[ey<-.1&&ex<.12?0:ey>.18||ex>.24?2:1];shade=Math.round((noise2(X/34,Y/34)-.5)*22)}}}}}
  }else{
   const q=toLand[i];let cliff=0;
   if(q<=5)for(let k=1;k<=5;k++)if(land[i-k*n]){cliff=k;break}
   if(cliff&&cliff<=(noise2(X/19,Y/19)*7-1))col=cliff<3?C.cliff:C.cliff2;
   else if(q<=1)col=C.foam;else if(q<=3)col=C.shallow;else if(q<=6)col=C.near;else if(q<=9||(q<=11&&noise2(X/6,Y/6)>.52))col=C.shore;
   else col=C.sea[Math.min(2,Math.floor(noise2(X/80,Y/46)*2.4+noise2(X/14,Y/9)*.7))];
   for(const [lx,ly,a,b,ice] of LAKES)if(ice&&((u0-lx)/a)**2+((v0-ly)/b)**2<1.85+noise2(X/12,Y/12)*.5){const e=noise2(X/7,Y/7);col=q<=1?C.ice3:e>.62?C.ice3:e<.3?C.ice2:C.ice}
  }
  const j=(y*W+x)*4;d[j]=col[0]+shade;d[j+1]=col[1]+shade;d[j+2]=col[2]+shade;d[j+3]=255;
 }
 g.putImageData(im,0,0);
 const px=x=>Math.round((x-MAP_X)*ppu)-ox,py=y=>Math.round((y-MAP_Y)*ppu)-oy;
 const isLand=(x,y)=>x>-MARGIN&&y>-MARGIN&&x<W+MARGIN&&y<H+MARGIN&&land[(y+MARGIN)*n+x+MARGIN]===1;
 const X0=ox/ppu+MAP_X,Y0=oy/ppu+MAP_Y,X1=(ox+W)/ppu+MAP_X,Y1=(oy+H)/ppu+MAP_Y;
 // ground texture, one choice per little square of the world
 if(fine){const G=6;
  for(let j=Math.floor(Y0/G)-2;j<=Y1/G+2;j++)for(let i=Math.floor(X0/G)-2;i<=X1/G+2;i++){
   const hh=hash2(i,j),X=i*G+hh%G,Y=j*G+(hh>>>8)%G,a=px(X),b=py(Y),k=(hh>>>16)%100;
   if(!isLand(a,b)){if(k<16&&!isLand(a-8,b)&&!isLand(a+10,b)&&!isLand(a,b-6)&&!isLand(a,b+6)){const col=k<3?'#6a9ac0':'#3c6a96';R(a,b,4,1,col);R(a+4,b-1,3,1,col);R(a+7,b,3,1,col);if(k<3)R(a+4,b-2,2,1,'#a8d0e0')}continue}
   if(!isLand(a-6,b)||!isLand(a+8,b)||!isLand(a,b-5)||!isLand(a,b+5))continue;
   const z=kindAt(X,Y);
   if(z==='snow'){if(k<18){R(a,b,1,1,'#ffffff')}else if(k<30){R(a,b,8,1,'#f8fbff');R(a+2,b+1,8,1,'#aebcd8')}else if(k<34){R(a,b,3,2,'#8c98b4');R(a,b,2,1,'#ffffff')}}
   else if(z==='ash'){if(k<14){R(a,b,3,1,'#2a2030');R(a+3,b+1,3,1,'#2a2030');R(a+5,b+2,1,3,'#2a2030');if(k<6){R(a+1,b,2,1,'#e8601c');R(a+4,b+1,1,1,'#ffb040')}}else if(k<40){R(a,b,2,2,'#3a3040');R(a,b,1,1,'#8a7c88')}}
   else if(z==='sand'){if(k<26){const L=8+(hh>>>4)%12;for(let q=0;q<L;q++){const lift=Math.round(Math.sin(q/L*3.14)*3);R(a+q,b-lift,1,1,'#f2d89e');R(a+q,b-lift+1,1,2,'#b89058')}}else if(k<34){R(a,b,2,1,'#8a6a44')}}
   else{if(k<24){const col=z==='leaves'?'#8a5a30':z==='honey'?'#96782c':z==='jungle'?'#2c5438':z==='moss'?'#44603e':'#64783e';R(a,b,1,3,col);R(a+2,b-1,1,4,col);R(a+4,b,1,3,col)}
    else if(k<32){const col=z==='rose'?['#f8b0d0','#ffffff'][hh%2]:z==='leaves'?['#e8702a','#e8b030'][hh%2]:z==='honey'?'#ffd848':z==='glimmer'?['#8affe0','#d0a0ff'][hh%2]:['#ffe060','#f090b0','#ffffff','#c0a0ff'][hh%4];R(a,b,2,2,col);R(a+4,b+2,1,1,col);R(a,b+2,1,1,'#4a6a38')}
    else if(k<36){R(a,b,4,2,'#8c8898');R(a,b,2,1,'#c0bccc');R(a,b+2,4,1,'#00000033')}
    else if(k<50)R(a,b,2,1,'#00000022');else if(k<60)R(a,b,2,1,'#ffffff1c')}
  }}
 const s=ppu/PPU,S_=v=>Math.max(1,Math.round(v*s));
 for(const [x,y,a] of sc.towns){if(x<X0-a*2||x>X1+a*2||y<Y0-a*2||y>Y1+a*2)continue;const cx=px(x),cy=py(y-2);
  
  for(const [rx,ry,col] of [[a*1.3*ppu,a*.82*ppu,'#a89a6a55'],[a*.8*ppu,a*.5*ppu,'#b09c7077']])for(let j=Math.max(-Math.round(ry),-cy);j<=ry&&cy+j<H;j++){
   const half=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry))));let from=null;
   for(let i=Math.max(cx-half,0);i<=Math.min(cx+half,W-1)+1;i++){const ok=i<=Math.min(cx+half,W-1)&&isLand(i,cy+j);if(ok&&from===null)from=i;else if(!ok&&from!==null){R(from,cy+j,i-from,1,col);from=null}}}}
 // farmland
 g.imageSmoothingEnabled=!fine;
 for(const [x,y,F] of sc.fields){if(x>X1||y>Y1||x+F.W/PPU<X0||y+F.H/PPU<Y0)continue;g.drawImage(F.img(),px(x),py(y),Math.round(F.W*s),Math.round(F.H*s))}
 // jetties
 for(const [x,y,len] of sc.piers){const a=px(x),b=py(y),L=Math.round(len*ppu);R(a,b,S_(8),L,'#5c3c24');for(let j=0;j<L;j+=S_(4))R(a,b+j,S_(8),S_(2),'#b08454')}
 // roads and the bridges that carry them over water
 for(const pass of [0,1])for(const [x,y,wet] of sc.roads){if(x<X0-9||x>X1+9||y<Y0-9||y>Y1+9)continue;const a=px(x),b=py(y);
  if(wet){if(!pass)R(a-S_(5),b-S_(4),S_(11),S_(10),'#4a2e1c');else{R(a-S_(4),b-S_(3),S_(9),S_(7),'#a87c4c');R(a-S_(4),b,S_(9),1,'#6a4428')}}
  else if(!pass)R(a-S_(3),b-S_(2),S_(7),S_(6),'#62462c');else{R(a-S_(2),b-S_(1),S_(5),S_(4),'#b08c5c');if(fine&&hash2(a+ox,b+oy)%5===0)R(a,b,2,1,'#dcc08c')}}
 // the footpath: broken dabs of bare earth, stepping stones where it meets water
 sc.trail.forEach(([x,y,wet],n)=>{if(x<X0-4||x>X1+4||y<Y0-4||y>Y1+4)return;const a=px(x),b=py(y);
  if(wet){if(n%2===0){R(a-S_(2),b-S_(1),S_(4),S_(3),'#8a8c90');R(a-S_(2),b-S_(1),S_(3),1,'#c4c6c8')}}
  else if(hash2(n,7)%9>0)R(a-S_(1.5),b,S_(3),S_(2.5),'#b39a6ccc')});
 // everything that stands up, north to south
 g.imageSmoothingEnabled=!fine;
 let list;
 if(whole)list=sc.things;else{const set=new Set();for(let j=Math.floor((Y0-MAP_Y)/CELL);j<=Math.floor((Y1-MAP_Y)/CELL);j++)for(let i=Math.floor((X0-MAP_X)/CELL);i<=Math.floor((X1-MAP_X)/CELL);i++)for(const t of sc.buckets.get(j*1000+i)||[])set.add(t);list=[...set].sort((a,b)=>a-b).map(i=>sc.things[i])}
 if(fine){const trees=[];for(let j=Math.floor((Y0-4-MAP_Y)/CH);j<=Math.floor((Y1+16-MAP_Y)/CH);j++)for(let i=Math.floor((X0-6-MAP_X)/CH);i<=Math.floor((X1+6-MAP_X)/CH);i++)
   for(const t of chunk(i,j))if(t.x>X0-6&&t.x<X1+6&&t.y>Y0-2&&t.y<Y1+16)trees.push(t);
  list=list.concat(trees).sort((a,b)=>a.z-b.z)}
 // seen from high up, small things are drawn a little large, and only every other one
 let skip=0;
 for(const t of list){if(whole&&!t.big&&(skip^=1))continue;
  const k=fine?1:s*(t.big?(whole?1.9:1):whole?2.4:1.6)*(whole&&t.up||1),wd=t.img.width*k,ht=t.img.height*k,a=Math.round((t.x-MAP_X)*ppu-wd/2)-ox,b=Math.round((t.y-MAP_Y)*ppu-ht)-oy;
  if(a<W&&b<H&&a+wd>0&&b+ht>0)g.drawImage(t.img,a,b,wd,ht)}
 // green country turns with the year
 const turn=TURN[season()];
 if(turn){const [rm,ra,gm,ga,bm,ba]=turn,img=g.getImageData(0,0,W,H),p=img.data;for(let i=0;i<p.length;i+=4)if(p[i+1]>p[i]+5&&p[i+1]>p[i+2]){p[i]=p[i]*rm+ra;p[i+1]=p[i+1]*gm+ga;p[i+2]=p[i+2]*bm+ba}g.putImageData(img,0,0)}
 return c;
}

// ---------- keeping what has been painted ----------
// two sizes of square: close up, and from a middle height
const level=(ppu,keep)=>({ppu,keep,span:TILE/ppu,tiles:new Map()});
const CLOSE=level(PPU,60),HIGH=level(MID,60);
let farMap=null,when='',waiting=0,latest=null,sharpen=0;
const tile=(L,i,j)=>{const key=i+','+j;let c=L.tiles.get(key);if(c)L.tiles.delete(key);else c=paint(i*TILE,j*TILE,TILE,TILE,L.ppu);L.tiles.set(key,c);if(L.tiles.size>L.keep){const [first,gone]=L.tiles.entries().next().value;gone.width=gone.height=0;L.tiles.delete(first)}return c};
const overview=()=>farMap||(farMap=paint(0,0,Math.ceil(MAP_W*FAR),Math.ceil(MAP_H*FAR),FAR));
// paint the squares just off screen while nothing else is happening, so dragging stays smooth
let early=0;
function paintAhead(L,i0,i1,j0,j1){
 clearTimeout(early);
 if((i1-i0+3)*(j1-j0+3)>L.keep)return;
 for(let j=Math.max(0,j0-1);j<=Math.min(Math.ceil(MAP_H/L.span)-1,j1+1);j++)for(let i=Math.max(0,i0-1);i<=Math.min(Math.ceil(MAP_W/L.span)-1,i1+1);i++)
  if(!L.tiles.has(i+','+j)){early=setTimeout(()=>{if(latest[0].isConnected&&!document.hidden){tile(L,i,j);paintAhead(L,i0,i1,j0,j1)}},180);return}
}
// a soft fog over everything you have not reached
let fogMemo={k:null,c:null};
function fog(places,state){
 const known=places.filter(p=>state(p)==='known'),key=known.map(p=>p.id).join();
 if(fogMemo.k===key)return fogMemo.c;
 const U=12,w=Math.ceil(MAP_W/U),h=Math.ceil(MAP_H/U),open=new Float32Array(w*h).fill(9);
 for(const p of known){const rad=(p.id==='home'?330:320)/U,cx=(p.x-MAP_X)/U,cy=(p.y-MAP_Y)/U;
  for(let y=Math.max(0,Math.floor(cy-rad));y<Math.min(h,cy+rad);y++)for(let x=Math.max(0,Math.floor(cx-rad));x<Math.min(w,cx+rad);x++){const v=Math.hypot(x-cx,y-cy)/rad,i=y*w+x;if(v<open[i])open[i]=v}}
 const c=mk(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;
 for(let i=0;i<w*h;i++){const v=open[i],k=v<.8?0:v<.87?.1:v<.94?.2:v<1?.3:.4;d[i*4]=34;d[i*4+1]=28;d[i*4+2]=58;d[i*4+3]=k*255}
 g.putImageData(im,0,0);fogMemo={k:key,c};return c;
}

// view: {x, y, w} in world units. Labels are drawn at screen size so they stay readable.
function drawMap(cv,view,places,state,picked,movers=[],work=false){
 latest=[cv,view,places,state,picked,movers,work];
 // drawn coarser while it is moving, sharp again once it stops
 const moving=performance.now()-drawMap.moved<170,dpr=moving?1:Math.min(2,window.devicePixelRatio||1),cw=Math.round(cv.clientWidth*dpr),ch=Math.round(document.body.classList.contains('fullmap')?cv.clientHeight*dpr:cw*.76);
 if(!cw)return;
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 const g=cv.getContext('2d'),k=cw/view.w,X=x=>(x-view.x)*k,Y=y=>(y-view.y)*k,wide=view.w>2400,huge=view.w>4800;
 g.imageSmoothingEnabled=false;g.fillStyle='#243554';g.fillRect(0,0,cw,ch);
 if(when!==season()){when=season();CLOSE.tiles.clear();HIGH.tiles.clear();farMap=null}
 const whole=c=>{g.imageSmoothingEnabled=true;g.drawImage(c,X(MAP_X),Y(MAP_Y),c.width/FAR*k,c.height/FAR*k)};
 if(view.w>1500)whole(overview());
 else{
  const L=view.w>460?HIGH:CLOSE,SPAN=L.span;
  g.imageSmoothingEnabled=k<L.ppu*.95;
  const t0=performance.now();let left_=0,made=0;
  const j0=Math.max(0,Math.floor((view.y-MAP_Y)/SPAN)),j1=Math.min(Math.ceil(MAP_H/SPAN)-1,Math.floor((view.y+ch/k-MAP_Y)/SPAN)),i0=Math.max(0,Math.floor((view.x-MAP_X)/SPAN)),i1=Math.min(Math.ceil(MAP_W/SPAN)-1,Math.floor((view.x+view.w-MAP_X)/SPAN));
  L.keep=Math.max(60,Math.min(130,(i1-i0+3)*(j1-j0+3))); // a tall full screen view needs more squares kept
  // while a finger is moving the map, only what is already painted is drawn; the rest follows
  if(moving)clearTimeout(early);
  let holes=false;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)holes=holes||!L.tiles.has(i+','+j);
  if(holes&&farMap)whole(farMap);
  for(let j=j0;j<=j1;j++)
   for(let i=i0;i<=i1;i++){
    if(!L.tiles.has(i+','+j)){if(moving||(made&&performance.now()-t0>24)){left_++;continue}made++}
    const a=Math.floor(X(MAP_X+i*SPAN)),b=Math.floor(Y(MAP_Y+j*SPAN));
    g.drawImage(tile(L,i,j),a,b,Math.floor(X(MAP_X+(i+1)*SPAN))-a+1,Math.floor(Y(MAP_Y+(j+1)*SPAN))-b+1)}
  if(left_&&!waiting)waiting=setTimeout(()=>{waiting=0;if(latest[0].isConnected)drawMap(...latest)},moving?180:16);
  else if(!left_&&!moving)paintAhead(L,i0,i1,j0,j1);
 }
 clearTimeout(sharpen);if(moving)sharpen=setTimeout(()=>{if(latest[0].isConnected){drawMap(...latest);mapMovers()}},190);
 g.imageSmoothingEnabled=true;g.drawImage(fog(places,state),X(MAP_X),Y(MAP_Y),MAP_W*k,MAP_H*k);g.imageSmoothingEnabled=false;
 const taken=[];
 const text=(t,x,y,size,color)=>{g.font=`${size*dpr}px Pixel,monospace`;g.textAlign='center';g.textBaseline='top';
  const half=g.measureText(t).width/2+2*dpr;if(x>-half/2&&x<cw+half/2)x=Math.max(half,Math.min(cw-half,x));const box=[x-half,y,x+half,y+size*dpr];
  if(taken.some(([a,b,c,d])=>box[0]<c&&box[2]>a&&box[1]<d&&box[3]>b))return;
  taken.push(box);g.lineWidth=3*dpr;g.lineJoin='miter';g.strokeStyle='#150c1a';g.strokeText(t,x,y);g.fillStyle=color;g.fillText(t,x,y)};
 const names=[];
 const u=Math.max(1,Math.round((wide?1.4:2)*dpr)),marker=(x,y,rows,colors)=>{const s=stamp(rows,colors);g.drawImage(s,Math.round(x-s.width*u/2),Math.round(y-s.height*u/2),s.width*u,s.height*u)};
 const ink={o:'#150c1a',w:'#fff2cf',r:'#c0394a',e:'#e8642a',y:'#ffd24a',v:'#3a3058'};
 const rank=p=>p.id===picked?0:p.id==='home'?1:2;
 for(const p of places){
  const st=state(p);if(st==='hidden')continue;
  const x=X(p.x),y=Y(p.y-(p.id==='home'&&view.w<420?7:0));
  if(p.id===picked)marker(x,y,['yy.....yy','y.......y','.........','.........','.........','.........','.........','y.......y','yy.....yy'],ink);
  if(st!=='known'){marker(x,y,['.ooooo.','ovwwwvo','ovvvvwo','ovvwwvo','ovvvvvo','ovvwvvo','.ooooo.'],ink);continue}
  if(p.id==='home'){if(view.w>=420)marker(x,y,['...o...','..oeo..','.oeeeo.','oeeyeeo','oeyyyeo','.oeyeo.','..ooo..'],ink)}
  else marker(x,y,['..o..','.owo.','orrro','.oro.','..o..'],ink);
  names.push([rank(p),p.n,x,y+8*dpr]);
  if(p.id==='home'&&work)marker(x+9*u,y-4*u,['.oooooo.','owwwwwwo','owwwwwwo','.ooyyoo.','..oyyo..','..oyyo..','..oyyo..','..oooo..'],ink);
 }
 if(typeof mapMarks==='function')mapMarks(marker,X,Y,names);
 for(const t of movers){const x=X(t.x),y=Y(t.y);marker(x,y,['.ooo.','owwwo','oweeo','.oeo.','oeeeo','.o.o.'],ink);names.push([-1,t.n,x,y+7*dpr])}
 const regions=()=>{for(const [x,y,t] of REGIONS){const [a,b]=widen(x,y);text(t,X(a),Y(b),huge?11:wide?15:19,'#d8ccf0')}};
 if(wide)regions();
 names.sort((a,b)=>a[0]-b[0]).forEach(([,n,x,y])=>text(n,x,y,huge?11:wide?13:17,'#fff2cf'));
 if(!wide)regions();
}
drawMap.moved=0;
// where the roads run and the towns stand, once the land has been laid out
drawMap.paint=paint;
drawMap.life=()=>{const sc=memo.scenery;return sc?{routes:sc.routes,towns:sc.towns,at:sc.at}:null};
// the faraway picture is what shows under a moving finger, so make it while nothing is happening
setTimeout(function backdrop(){if(!document.querySelector('#mapc')||performance.now()-drawMap.moved<2000)return setTimeout(backdrop,1500);overview()},2500);
return drawMap;
})();
