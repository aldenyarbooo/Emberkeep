// The pixel map of Orrowen and the lands around it. Painted in squares as you look around.
const MAP_X=-760,MAP_Y=-560,MAP_W=2660,MAP_H=1860; // world area covered
const LANDS=[
 [[-430,-180],[-250,-300],[-60,-250],[120,-330],[330,-290],[520,-350],[700,-260],[900,-250],[1010,-120],[955,40],[1075,130],[975,245],[870,265],[905,335],[855,425],[830,490],[760,480],[690,500],[650,570],[592,642],[645,720],[722,805],[700,905],[585,965],[440,930],[330,1045],[150,1085],[0,1000],[-150,1065],[-335,990],[-425,860],[-350,742],[-470,642],[-545,500],[-420,392],[-482,262],[-560,128],[-440,18]],
 [[1385,80],[1500,15],[1660,88],[1722,262],[1648,380],[1732,520],[1695,700],[1560,765],[1452,690],[1338,722],[1298,560],[1392,452],[1288,342],[1358,218]]];
// x, y, radius across, radius down
const ISLES=[[780,580,56,40],[880,655,42,30],[800,695,28,20],[715,620,20,14],[935,560,24,30],[865,745,16,12],[760,765,13,10],
 [1110,520,58,36],[1062,830,80,52],[925,905,34,24],[1238,905,40,26],[1150,-175,72,40],[1225,-90,26,18],[-640,790,52,40],[-665,120,30,46],[1180,110,22,16]];
// ground: centre, size, three shades
const ZONES=[
 [200,-270,650,150,'#c6cddd','#d6dcea','#e6eaf4'],[-240,-190,270,130,'#b4c4da','#c4d4e6','#d8e6f2'],
 [-370,75,200,175,'#4e4650','#5a515a','#686068'],[1062,830,90,62,'#4e4650','#5a515a','#686068'],
 [305,465,200,150,'#5c7a56','#66845c','#708c62'],[-180,430,240,165,'#a89050','#b89a58','#c4a460'],
 [-325,665,130,100,'#4a5878','#546488','#5e7094'],[60,120,180,100,'#98ac6c','#a4b676','#b0c080'],
 [255,815,270,140,'#aaa45c','#b8b066','#c4bc70'],[-165,915,300,165,'#c8a468','#d6b478','#e2c288'],
 [545,845,160,120,'#3f6a46','#487650','#52825a'],[760,70,190,120,'#8cab62','#98b66c','#a4c076'],
 [690,370,180,115,'#97918a','#a39d96','#afa9a0'],[885,-140,140,105,'#8a90b8','#969cc4','#a4aad0'],
 [505,628,95,62,'#5e7458','#687e60','#728868'],[1500,235,250,210,'#a8b480','#b4be8a','#c0c894'],
 [1515,610,230,170,'#b89c48','#c6aa52','#d2b660'],[780,580,60,44,'#a8b480','#b4be8a','#c0c894']];
const RIVERS=[
 [[430,180],[455,265],[345,345],[390,420],[440,490],[398,505],[420,555],[610,520],[690,515],[720,535]],
 [[-175,35],[-115,175],[-250,295],[-320,425],[-430,470],[-580,500]],
 [[40,300],[125,450],[110,620],[75,760],[205,870],[150,975],[175,1120]],
 [[-105,10],[5,-90],[-20,-135]],[[-45,-150],[-90,-220],[-45,-300]],
 [[545,200],[640,250],[610,330],[700,300],[800,290],[920,300]],
 [[1500,185],[1565,330],[1480,480],[1600,540],[1760,560]]];
// x, y, across, down, frozen
const LAKES=[[-25,-138,72,40,1],[-105,195,52,32,0],[425,765,46,28,0],[1580,330,40,28,0],[-178,932,36,18,0],[840,110,30,20,0]];
const ROADS=[
 [[330,470],[262,415],[170,400],[80,380],[-40,400],[-170,420]],
 [[330,470],[398,505],[468,425],[600,385],[722,362]],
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
const A=MA,PPU=1.5,FAR=.5,TILE=384,SPAN=TILE/PPU,CELL=128,MARGIN=13;
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
const hash2=(a,b)=>{let n=(Math.imul(a,73856093)^Math.imul(b,19349663))|0;n=Math.imul(n^(n>>>13),1274126177);return(n^(n>>>16))>>>0};

// ---------- the shape of the world ----------
const geography=()=>once('geo',()=>{
 const r=rnd(9),fine=rnd(31);
 // a second, smaller roughening keeps every coast where it was and gives it more bays
 const rough=pts=>{const out=[];const split=(a,b)=>{const len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(len<5){out.push(a);return}
   const k=(fine()-.5)*.42,m=[(a[0]+b[0])/2-(b[1]-a[1])*k,(a[1]+b[1])/2+(b[0]-a[0])*k];split(a,m);split(m,b)};pts.forEach((p,i)=>split(p,pts[(i+1)%pts.length]));return out};
 const path=(pts,p=new Path2D())=>{pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath();return p};
 const land=LANDS.map(l=>path(rough(ragged(l,r))));
 for(const [x,y,a,b] of ISLES)land.push(path(rough(ragged(Array.from({length:9},(_,i)=>[x+Math.cos(i/9*6.283)*a*(.8+r()*.45),y+Math.sin(i/9*6.283)*b*(.8+r()*.45)]),r))));
 const water=new Path2D();
 for(const route of RIVERS)along(route,2,(x,y,n)=>{const X=x+Math.sin(n/9)*4+Math.sin(n/3.3)*1.4,Y=y+Math.cos(n/13)*4+Math.cos(n/4.1),rad=Math.min(6,2.6+n/90);water.moveTo(X+rad,Y);water.arc(X,Y,rad,0,6.2832)});
 for(const [x,y,a,b] of LAKES)path(Array.from({length:44},(_,i)=>{const c=Math.cos(i/44*6.2832),s=Math.sin(i/44*6.2832),q=1+(noise2((x+c*a)/18,(y+s*b)/18)-.5)*.6;return[x+c*a*q,y+s*b*q]}),water);
 return{land,water};
});
// which pixels of a rectangle are land; ox, oy is its corner in map pixels
function landMask(W,H,ppu,ox,oy){
 const c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true}),geo=geography();
 g.setTransform(ppu,0,0,ppu,-MAP_X*ppu-ox,-MAP_Y*ppu-oy);g.fillStyle='#000';
 for(const p of geo.land)g.fill(p);
 g.globalCompositeOperation='destination-out';g.fill(geo.water);
 const d=g.getImageData(0,0,W,H).data,out=new Uint8Array(W*H);
 for(let i=0;i<W*H;i++)out[i]=d[i*4+3]>127?1:0;
 return out;
}

// ---------- everything that stands on it ----------
const P={
 teal:['#4a847a','#2c5c58','#1a3e44'],green:['#5a9a64','#3a7450','#244e3e'],blue:['#6a9aac','#44728c','#2c4e68'],olive:['#88a85a','#62843e','#425e32'],dusk:['#547a6a','#385a50','#243e3c'],
 oakG:['#74b468','#4a8a50','#306444'],lime:['#96c868','#68a04c','#47783c'],deep:['#5a9c6c','#347250','#215040'],
 red:['#f07a48','#c04c2e','#8a2c24'],orange:['#f8ac4a','#da7a2a','#a44e1e'],yellow:['#fade6a','#dcae30','#a87c1e'],russet:['#d88a4a','#a85a30','#723a26'],
 pink:['#fccce0','#e690b4','#b4608a'],white:['#ffffff','#ece6f2','#bcb0d0'],plumP:['#d0a0e0','#a070bc','#704a90'],birch:['#c8dc78','#98b454','#6c8c42'],birchG:['#fcec80','#e8c440','#b49028'],
 jg:['#4c9a58','#2c6c44','#1a4a36'],jg2:['#66a84c','#40803c','#2a5a34'],jg3:['#3c8a70','#24664c','#154638']};

const scenery=()=>once('scenery',()=>{
 const w=MAP_W/2,h=MAP_H/2,land=landMask(w,h,FAR,0,0),r=rnd(77),pick=a=>a[Math.floor(r()*a.length)];
 const at=(x,y)=>{const X=Math.floor((x-MAP_X)/2),Y=Math.floor((y-MAP_Y)/2);return X>=0&&Y>=0&&X<w&&Y<h&&land[Y*w+X]===1};
 const dry=(x,y)=>at(x,y)&&at(x-6,y)&&at(x+6,y)&&at(x,y-10)&&at(x,y+4);
 const wet=(x,y,m=24)=>[[0,0],[-m,0],[m,0],[0,-m],[0,m*.6]].every(([a,b])=>!at(x+a,y+b));
 // a coarse grid of ground already taken
 const GW=Math.ceil(MAP_W/4),GH=Math.ceil(MAP_H/4),used=new Uint8Array(GW*GH),road=new Uint8Array(GW*GH);
 const cells=(grid,x0,y0,x1,y1,set)=>{let hit=0;for(let j=Math.max(0,(y0-MAP_Y)/4|0);j<=Math.min(GH-1,(y1-MAP_Y)/4|0);j++)for(let i=Math.max(0,(x0-MAP_X)/4|0);i<=Math.min(GW-1,(x1-MAP_X)/4|0);i++){if(set)grid[j*GW+i]=1;else hit+=grid[j*GW+i]}return hit};
 const mark=(a,b,c,d)=>cells(used,a,b,c,d,true),free=(x,y)=>!cells(used,x,y,x,y);
 const things=[],reserved=[],fields=[],piers=[];
 const put=(img,x,y,o={})=>{things.push({img,x,y,z:o.z??y,big:o.big});if(o.room!==false)mark(x-img.width/3-2,y-img.height*.5,x+img.width/3+2,y+9)};
 const landmark=(img,x,y)=>{put(img,x,y,{big:true});reserved.push([x-img.width/3,y-img.height/PPU,x+img.width/3,y])};

 // roads first, so nothing grows on them
 const roads=[];
 for(const route of ROADS)along(route,1.4,(x,y,n)=>{const X=x+Math.sin(n/11)*2.5,Y=y+Math.cos(n/9)*2.5;roads.push([X,Y,!at(X,Y)]);cells(road,X-3,Y-3,X+3,Y+3,true);mark(X-6,Y-4,X+6,Y+9)});
 for(const p of PLACES)mark(p.x-13,p.y-11,p.x+13,p.y+17);

 // ---- the places people know ----
 const village=(cx,cy,n,roofs,walls,rad=38)=>{let made=0;for(let i=0;i<n*6&&made<n;i++){const a=r()*6.283,q=.35+r()*.65,x=cx+Math.cos(a)*rad*q*1.3,y=cy+Math.sin(a)*rad*q;
   if(!dry(x,y)||!free(x,y)||!free(x-8,y-4)||!free(x+8,y-4))continue;put(A.house(made===0?'inn':made===1&&n>5?'chapel':pick(['cottage','cottage','long','tall','hut','barn']),pick(roofs),pick(walls)),x,y);made++}
   for(const [img,k] of [[A.well(),1],[A.fence(),3],[A.hay(),3]])for(let i=0;i<k;i++){const x=cx+(r()-.5)*rad*3,y=cy+(r()-.5)*rad*2.4;if(dry(x,y)&&free(x,y))put(img,x,y)}};
 landmark(A.campsite(),330,461);landmark(A.greatOak(),262,406);landmark(A.stairHole(),205,526);
 put(A.house('cottage','red','tan'),446,418);put(A.house('long','gold','wood'),468,402);put(A.house('cottage','red','tan'),494,414);put(A.windmill(0),522,430,{big:true});put(A.well(),472,442);
 landmark(A.skarn(),372,168);landmark(A.aqueduct(),600,377);landmark(A.spire(),868,139);
 landmark(A.vhalis(),722,349);for(const [x,y,ht,v] of [[660,366,26,0],[672,384,20,1],[784,350,24,1],[770,388,30,0],[652,340,18,1],[796,376,16,1]])put(A.column(ht,v),x,y);
 for(let i=0;i<12;i++){const x=488+r()*62,y=600+r()*66;put(A.S('lamp'+(i%2),7,11,R=>{disc(R,3,3,3,3,i%2?'#fff0a066':'#8affe066');R(2,2,3,3,i%2?'#fff0a0':'#8affe0');R(3,3,1,1,'#ffffff');R(3,6,1,5,'#3a4a2a')},'#00000000'),x,y,{room:false})}
 landmark(A.ilvane(),778,566);put(A.carrack('#3f7ac0'),714,606,{room:false,big:true});put(A.fisher('#c0394a'),838,596,{room:false});piers.push([760,568,26],[792,570,32]);
 village(878,650,8,['plum','teal','gold'],['tan','wood','white'],30);for(let i=0;i<4;i++){const x=852+i*17,y=672+(i%2)*4;if(at(x,y))put(A.stall(['#c0394a','#3f7ac0','#e8b030','#7a5ac0'][i]),x,y)}
 for(const [x,y] of [[846,698],[908,694],[932,648],[828,662]])put(A.rowboat(),x,y,{room:false});piers.push([858,668,30],[898,668,34]);
 for(let i=0;i<8;i++){const a=i/8*6.283+.3;put(A.menhir(i%4),80+Math.cos(a)*34,384+Math.sin(a)*24,{room:false})}mark(36,350,124,420);put(A.altar(),80,378,{room:false});
 put(A.windmill(0),224,788,{big:true});put(A.windmill(1),292,818,{big:true});put(A.windmill(0),206,886,{big:true});village(250,808,9,['red','gold'],['tan','white'],44);
 village(-170,424,9,['brown','red'],['wood','tan'],40);
 for(const [x,y,c] of [[-136,-200,'#c0394a'],[-100,-214,'#c0394a'],[-86,-184,'#3a6ac0'],[-140,-176,'#e8a030'],[-72,-214,'#5a9a48']])put(A.yurt(c),x,y);put(A.tents('#8a4a3a'),-118,-170);
 landmark(A.lighthouse(),958,-108);put(A.house('cottage','blue','grey'),928,-96);piers.push([968,-96,30]);
 landmark(A.smallKeep(0),628,66);
 landmark(A.lowmarch(),760,47);village(760,90,7,['blue','red'],['grey','tan'],36);
 for(const [x,y,c] of [[-352,648,'#c0506a'],[-300,656,'#c0506a'],[-328,628,'#7a5ac0'],[-362,676,'#3a9ab0']])put(A.mush(c,0),x,y);
 landmark(A.skull(),-30,218);landmark(A.ribs(),26,262);
 for(const [x,y,l] of [[-214,906,-1],[-150,898,1],[-228,940,-1],[-128,938,1],[-196,892,0],[-160,950,0],[-236,918,1]])put(A.palm(l),x,y);
 for(const [x,y] of [[-236,904],[-126,906]])put(A.yurt('#e8a030'),x,y);put(A.tents('#3a7a8a'),-108,926);put(A.horse('#8a5a3a'),-114,940);put(A.horse('#d8c8a8'),-250,938);
 for(let i=0,x=-124;i<8;i++,x+=15+(i*7)%9)put(i%3?A.camel():A.S('rider',19,20,R=>{R(4,11,10,4,'#c89858');disc(R,7,10,2,3,'#c89858');R(13,7,2,6,'#c89858');R(14,6,4,2,'#c89858');for(const q of [4,6,11,13])R(q,15,1,5,'#94683a');R(7,9,6,3,'#3f6ac0');R(8,3,4,7,'#e8e0cc');R(8,1,4,3,'#c0394a');R(9,3,2,2,'#c89878')}),x,862-Math.sin(i/1.7)*9-i*2+(i%2)*3,{room:false});
 landmark(A.tusks(),-214,-138);put(A.ribs(),-276,-112);
 landmark(A.volcano(156,126,7),-372,48);put(A.smoke(130,96,3),-348,-24,{z:49,room:false,big:true});
 landmark(A.volcano(94,74,11),1090,818);put(A.smoke(84,62,5),1106,774,{z:819,room:false});
 landmark(A.ziggurat(),-40,928);put(A.obelisk(),-92,936);put(A.obelisk(),12,936);
 for(const [x,y] of [[514,842],[578,836],[528,866]])put(A.jungle(P.jg3,3),x,y);put(A.column(30,0),534,826);put(A.column(24,1),558,828);
 put(A.wreck(),1100,512,{big:true});
 landmark(A.ysmere(),1500,237);village(1470,272,5,['rose','blue','teal'],['white'],30);village(1544,268,5,['rose','gold','blue'],['white'],30);
 village(1522,590,9,['gold','brown'],['tan','wood'],40);for(let i=0;i<34;i++){const x=1000+r()*130,y=800+r()*70;if(dry(x,y)&&free(x,y))put(i%3?A.snag('#2a2228',i%2):A.rock(['#665a6a','#4a3f50','#302838'],i%2,'#ff7a28'),x,y)}

 // ---- villages and holds with no names yet ----
 const ROOFS=['red','blue','gold','green','plum','brown'],HUES=['tan','white','wood','grey'];
 for(const [x,y,k] of [[140,200,0],[-300,290,1],[600,100,2],[410,900,3],[-290,760,4],[640,790,5],[30,-40,1],[1420,380,2],[1610,690,0],[-420,560,3],[520,330,5]]){
  village(x,y,7,[ROOFS[k],ROOFS[(k+2)%6]],[HUES[k%4],HUES[(k+1)%4]],34);
  for(let i=0;i<4;i++){const fx=x+(r()<.5?-1:1)*(34+r()*30)-14,fy=y+(r()-.5)*66,a=22+r()*24,b=14+r()*16;
   if(at(fx,fy)&&at(fx+a,fy+b)&&at(fx+a,fy)&&at(fx,fy+b)&&!cells(used,fx,fy,fx+a,fy+b)){fields.push([fx,fy,a,b,Math.floor(r()*4)]);mark(fx,fy,fx+a,fy+b+6)}}}
 [[560,230,1],[-104,104,2],[930,190,3],[190,990,1]].forEach(([x,y,v],i)=>{if(dry(x,y))landmark(A.smallKeep(v),x,y)});
 for(const [x,y,a,b,k] of [[150,770,64,40,0],[220,742,52,30,1],[300,770,70,44,2],[190,850,56,38,1],[300,865,60,34,0],[355,815,46,40,3],[130,830,44,30,2],[255,905,70,30,3],[132,734,50,30,3],[350,880,40,30,2],[180,915,56,28,0],[790,115,50,28,0],[705,100,40,30,2],[660,108,36,26,1],[822,90,40,28,3]])
  if(at(x,y)&&at(x+a,y+b)&&!cells(used,x,y,x+a,y+b)){fields.push([x,y,a,b,k]);mark(x,y,x+a,y+b+6)}
 for(let i=0;i<14;i++){const x=150+r()*210,y=750+r()*170;if(dry(x,y)&&free(x,y))put(A.hay(),x,y)}

 // ---- mountains ----
 const peaks=(x0,y0,x1,y1,name,n,wide,gap,snowy=true)=>{
  for(const [sizes,share,spreadY] of [[[[118,92],[104,80]],.07,.2],[[[84,64],[72,54],[62,50]],.3,.6],[[[52,40],[44,34]],.7,1],[[[34,24],[26,19],[20,14]],1.25,1.55]]){
   const count=Math.max(1,Math.round(n*share));
   for(let i=0;i<count;i++){const t=(i+r())/count,x=x0+(x1-x0)*t+(r()-.5)*36,y=y0+(y1-y0)*t+(r()-.5)*wide*spreadY,[sw,sh]=pick(sizes),base=y+12;
    if(gap&&Math.abs(x-gap)<22+sw/5)continue;if(!at(x,y)||!at(x,y+8))continue;
    const wx=sw/3,wy=sh/PPU;
    if(cells(road,x-wx*.8,base-wy*.45,x+wx*.8,base))continue;
    if(reserved.some(([a,b,c,d])=>x+wx*.7>a&&x-wx*.7<c&&base>d-14&&base-wy*.8<d))continue;
    if(PLACES.some(p=>Math.abs(p.x-x)<wx&&p.y<base&&p.y>base-wy*.7))continue;
    put(A.mountain(name,sw,sh,i%5,snowy&&(sw>40||name==='ice')),x,base,{room:false,big:sw>90});mark(x-wx*.7,base-wy*.45,x+wx*.7,base+3)}}
  const foot={ice:[A.fir(P.blue,7,11,3,true),A.fir(P.teal,9,15,3,true)],ash:[A.snag('#2a2228',0),A.rock(['#665a6a','#4a3f50','#302838'],0,'#ff7a28')],pale:[A.leaf('small',P.pink),A.leaf('small',P.white)]}[name]||[A.fir(P.teal,7,11,3),A.fir(P.dusk,9,15,3),A.fir(P.green,7,11,3),A.rock(['#d0cce0','#9a96a8','#6a6888'],0)];
  for(let c=0;c<n*2.2;c++){const t=r(),x=x0+(x1-x0)*t+(r()-.5)*70,y=y0+(y1-y0)*t+(r()-.5)*wide*2.1,kind=pick(foot);
   for(let j=0;j<5;j++){const X=x+(r()-.5)*22,Y=y+(r()-.5)*14;if(dry(X,Y)&&free(X,Y))put(kind,X,Y,{room:false})}}};
 peaks(135,165,780,150,'grey',100,110,478);peaks(160,112,640,92,'ice',34,44);
 peaks(-300,-80,-95,120,'brown',36,60);peaks(-95,120,-160,300,'brown',18,66,0,false);
 peaks(-455,20,-290,190,'ash',20,86);peaks(560,-200,740,-170,'ice',15,62);
 peaks(1395,110,1665,150,'pale',26,86);peaks(-500,160,-420,300,'green',9,44);
 peaks(620,930,690,880,'green',7,34);peaks(1150,-185,1180,-165,'ice',5,30);
 for(let i=0;i<46;i++){const x=-480+r()*390,y=728+r()*90;if(dry(x,y)&&free(x,y))put(A.mesa(pick([26,36,48,64]),pick([18,26,34]),i%4),x,y)}
 for(const [x,y,n,a] of [[0,610,22,180],[-60,700,14,140],[640,190,18,160],[90,240,12,120],[560,700,11,100],[880,60,12,100],[-430,880,11,100],[1350,640,9,90],[1600,200,12,130],[240,-40,14,210],[960,260,10,120],[-260,-50,9,120]])
  for(let i=0;i<n;i++){const X=x+(r()-.5)*a,Y=y+(r()-.5)*a*.6,[hw,hh]=pick([[26,11],[34,14],[44,17],[56,20]]);
   if(dry(X,Y)&&free(X,Y))put(Y<-150?A.hill('#cad2e2','#f4f8ff','#9eaac8',hw,hh,i%3,'#3c6470'):X<-300&&Y>800?A.hill('#c89c6a','#ecca94','#a2764a',hw,hh,i%3,'#7a7a3c'):A.hill('#728a4c','#a4bc70','#4c6438',hw,hh,i%3),X,Y,{room:false})}

 // ---- animals ----
 const herd=(img,x,y,n,a)=>{for(let i=0;i<n;i++){const X=x+(r()-.5)*a,Y=y+(r()-.5)*a*.6;if(dry(X,Y)&&free(X,Y))put(img(),X,Y)}};
 const sheep=()=>A.sheep(r()<.5?1:0),horse=c=>()=>A.horse(c),deer=()=>A.deer(r()<.4?1:0),cow=()=>A.cow();
 herd(sheep,140,400,14,80);herd(sheep,360,725,14,100);herd(sheep,800,200,14,100);herd(horse('#c8a070'),660,165,9,90);herd(horse('#6a4030'),60,700,9,90);herd(cow,200,720,9,90);herd(cow,700,60,8,100);
 herd(deer,150,330,8,100);herd(deer,590,-40,10,170);herd(sheep,1420,520,10,100);herd(horse('#f0ece4'),1600,430,6,90);herd(deer,-200,500,9,200);herd(cow,520,370,8,80);

 // ---- forests and every other wild thing ----
 const {kapok,banana,fir,leaf,birch,willow,ancient,cypress,snag,bush,tuft,rock,flowers,mush,fern,jungle,palm,cactus,crystal,column,reeds,stump,log}=A;
 const many=(n,f)=>Array.from({length:n},()=>f);
 const firs=p=>[fir(p,13,23,5),fir(p,11,19,4),fir(p,11,17,4),fir(p,9,15,3),fir(p,15,20,4)];
 const leaves=(p,s=0)=>[leaf('round',p,s),leaf('broad',p,s),leaf('elm',p,s),leaf('clump',p,s),leaf('small',p,s)];
 const groves=[
  [315,470,188,132,6.4,.93,[...firs(P.teal),...firs(P.teal),...firs(P.green),...firs(P.dusk),ancient(P.deep,1),ancient(P.teal,2),leaf('broad',P.deep,3),leaf('clump',P.deep,4)]],
  [150,300,124,92,8,.68,[...firs(P.green),...leaves(P.oakG),...leaves(P.deep),leaf('poplar',P.lime),bush('#5a8a48','#3c6438','#ffd24a')]],
  [60,120,175,98,9.5,.6,[birch(P.birch,0),birch(P.birch,1),birch(P.birch,2),...leaves(P.lime),flowers('#f090b0'),flowers('#ffffff'),bush('#6a9a50','#4a7a3c','#fff4c0')]],
  [-180,430,234,162,7.4,.78,[...leaves(P.red),...leaves(P.orange),...leaves(P.yellow),...leaves(P.russet),birch(P.birchG,0),birch(P.birchG,1),fir(P.green,11,19,4),bush('#c8642a','#964420','#ffd24a'),snag('#6a4030',1),stump()]],
  [-325,665,122,94,9.5,.74,[mush('#c0506a',0),mush('#7a5ac0',0),mush('#3a9ab0',0),mush('#c0506a',1),mush('#7a5ac0',1),mush('#3a9ab0',2),mush('#d8863a',2),fern('#4a7a9a'),bush('#4a7a8a','#32586a','#8affe0'),leaf('round',P.plumP),fir(P.blue,11,19,4)]],
  [545,845,152,112,6.6,.95,[kapok(P.jg,1),kapok(P.jg2,2),banana(),banana(),palm(0),palm(-1),palm(1),leaf('broad',P.jg3,8),fir(P.teal,9,15,3),jungle(P.jg,1),jungle(P.jg,2),jungle(P.jg2,3),jungle(P.jg3,4),jungle(P.jg2,5),jungle(P.jg,6),palm(-1),palm(1),fern('#3f8a44'),fern('#2c6a3c'),bush('#3f8a4a','#2a6238','#ff8a5a'),mush('#c85a3a',2)]],
  [-370,80,182,164,15,.55,[snag('#2a2228',0),snag('#3a2e30',1),snag('#2a2228',2),rock(['#665a6a','#4a3f50','#302838'],0,'#ff7a28'),rock(['#665a6a','#4a3f50','#302838'],1,'#ff5a20'),rock(['#665a6a','#4a3f50','#302838'],2),stump()]],
  [200,-265,622,127,11,.55,[fir(P.teal,11,19,4,true),fir(P.blue,13,23,5,true),fir(P.teal,9,15,3,true),fir(P.blue,11,17,4,true),fir(P.dusk,15,20,4,true),snag('#7a6a70',0),rock(['#ffffff','#bcc8dc','#8c9ab6'],0),fir(P.teal,13,23,5,true),fir(P.blue,9,15,3,true),fir(P.teal,13,23,5,true)]],
  [-240,-185,242,112,10.5,.55,[fir(P.blue,11,19,4,true),fir(P.blue,9,15,3,true),fir(P.teal,13,23,5,true),snag('#8a8a9c',1),rock(['#ffffff','#bcc8dc','#8c9ab6'],1)]],
  [-165,915,282,152,19,.45,[cactus(0),cactus(0),cactus(1),cactus(2),rock(['#e8c890','#c89b68','#a07448'],0),rock(['#e8c890','#c89b68','#a07448'],1),bush('#8a8a48','#6a6a38','#c8a860'),snag('#8a6a48',2),tuft('#a88a50')]],
  [760,75,182,112,14,.5,[...leaves(P.oakG),leaf('round',P.oakG,5,'#e84a3a'),leaf('broad',P.lime,6,'#e84a3a'),leaf('poplar',P.oakG),flowers('#ffd24a'),flowers('#e86a8a'),rock(['#d0cce0','#9a96a8','#6a6888'],0),bush('#5a9a48','#3f7a38','#e86a8a')]],
  [690,372,168,102,16,.45,[column(13,0),column(18,1),column(10,1),bush('#7a8a58','#586a40','#d0cce0'),log(),rock(['#e0dcea','#b4aec4','#8a84a0'],0),rock(['#e0dcea','#b4aec4','#8a84a0'],1),tuft('#8a8a68'),cypress('#4a6a50')]],
  [885,-138,130,96,15,.55,[crystal(['#c8b0ff','#8a6ae0','#5c44a8'],0),crystal(['#c8b0ff','#8a6ae0','#5c44a8'],1),crystal(['#c0f0ff','#4ab0d8','#2c7ca8'],0),crystal(['#c0f0ff','#4ab0d8','#2c7ca8'],2),crystal(['#ffc8f0','#d86ac0','#a0448c'],0),crystal(['#ffc8f0','#d86ac0','#a0448c'],1),rock(['#c0c8f0','#8a90b8','#62689a'],1)]],
  [505,628,92,62,8.6,.6,[willow(0),willow(1),snag('#4a4038',1),reeds(),reeds(),bush('#4a6a48','#324c36','#c8b060'),tuft('#6a8a50'),log()]],
  [1500,235,242,196,9,.56,[...leaves(P.pink),...leaves(P.pink,1),...leaves(P.white),birch(P.birch,3),willow(2),cypress('#4a7a58'),bush('#90b060','#6c8c48','#f8c0d8'),flowers('#f8c0d8')]],
  [1515,610,217,156,7.6,.7,[...leaves(P.yellow),...leaves(P.yellow,2),...leaves(P.orange),birch(P.birchG,2),birch(P.birchG,3),fir(P.olive,11,19,4),bush('#c89830','#9a7020','#ffffff')]],
  [-470,330,82,162,9,.62,[...firs(P.blue),...firs(P.green),...leaves(P.deep)]],
  [590,-60,212,122,9,.62,[...firs(P.teal),...firs(P.blue),birch(P.birch,1)]],
  [360,640,112,82,8.6,.55,[...leaves(P.oakG),...leaves(P.lime),willow(3),birch(P.birch,0),bush('#5a9a48','#3f7a38','#ffffff')]],
  [-290,850,92,62,10,.5,[palm(-1),palm(0),palm(1),bush('#6a8a48','#4c6a34','#c8a860'),cactus(2)]],
  [-40,560,142,122,9.4,.58,[...leaves(P.oakG),...firs(P.olive),leaf('round',P.lime,7,'#ffd24a'),bush('#5a9a48','#3f7a38','#e86a8a'),stump()]]];
 for(const [cx,cy,a,b,step,full,kinds] of groves)for(let row=0,y=cy-b;y<=cy+b;y+=step*.78,row++)for(let x=cx-a+(row%2)*step/2;x<=cx+a;x+=step){
  const X=x+(r()-.5)*step*.8,Y=y+(r()-.5)*step*.55;
  if(Math.hypot((X-cx)/a,(Y-cy)/b)+(noise2(X/45,Y/45)-.5)*.72>1||noise2(X/30+31,Y/24)>.75||r()>full||!free(X,Y)||!dry(X,Y))continue;
  const n=r()<.35?Math.floor(r()*kinds.length):Math.floor(noise2(X/38+9,Y/38)*kinds.length*1.6)%kinds.length;
  put(kinds[n],X,Y,{room:false})}
 // copses, hedges and stones so no field is bare
 const lone=[leaf('round',P.oakG),leaf('broad',P.oakG),leaf('small',P.lime),leaf('elm',P.deep),fir(P.green,11,17,4),fir(P.dusk,9,15,3),birch(P.birch,2),bush('#5a8a48','#3c6438','#ffd24a'),bush('#6a9a50','#4a7a3c','#ffffff'),
  rock(['#d0cce0','#9a96a8','#6a6888'],0),rock(['#d0cce0','#9a96a8','#6a6888'],1),flowers('#ffe060'),flowers('#c0a0ff'),tuft('#5a7a40'),tuft('#7a9a50'),stump(),log()];
 for(let i=0;i<2600;i++){const x=-560+r()*2320,y=-130+r()*1180,q=noise2(x/55,y/55);
  if(q<.52||(x<-20&&y>730)||(x<-230&&y<230))continue;
  const k=Math.floor(r()*lone.length),n=1+Math.floor((q-.5)*16);
  for(let j=0;j<n;j++){const X=x+(r()-.5)*26,Y=y+(r()-.5)*18;if(free(X,Y)&&dry(X,Y))put(lone[r()<.7?k:Math.floor(r()*lone.length)],X,Y,{room:false})}}

 // ---- out at sea ----
 const sea=(img,x,y,big)=>{if(wet(x,y,img.width/3))put(img,x,y,{room:false,big})};
 const red='#c0394a',blue='#3f6ac0',green='#3f8a5a',plum='#7a4a9a';
 sea(A.carrack(red),968,448,true);sea(A.longship(red),1210,300,true);sea(A.longship(blue),-640,420,true);sea(A.fisher(red),640,775);sea(A.cog(blue),1180,720,true);
 sea(A.fisher(green),1330,160);sea(A.longship(red),300,-420,true);sea(A.cog(green),-690,-20,true);sea(A.longship(plum),880,1120,true);sea(A.carrack(plum),-700,-300,true);
 sea(A.galley(red),700,1085,true);sea(A.galley(blue),1250,-300,true);sea(A.galley(green),-655,740,true);sea(A.carrack(green),1270,620,true);sea(A.carrack(blue),1760,120,true);
 for(const [x,y] of [[-560,900],[-420,1110],[620,1100],[1330,940],[1665,-100],[1140,640],[1050,180],[-560,200],[980,860],[500,1060]])sea(r()<.5?A.fisher(pick([red,blue,green])):A.cog(pick([red,plum])),x,y);
 sea(A.serpent('#3f8078'),-640,600,true);sea(A.serpent('#6a5a9a'),1225,115,true);sea(A.kraken(),1180,1030,true);
 for(const [x,y,v] of [[1185,425,0],[-600,-120,1],[860,1015,0],[-330,1170,1],[1500,-150,0],[-620,1100,1],[1780,900,0]])sea(A.whale(v),x,y);
 for(const [x,y] of [[1040,620],[-520,720],[1230,230],[880,-320],[-300,-380],[1420,890],[520,1130]])sea(A.dolphins(),x,y);
 for(const [x,y] of [[-600,240],[-622,272],[-590,290],[1015,335],[1038,356],[470,1040],[492,1062],[1690,880],[1262,640],[-520,960],[1010,700],[1330,1040],[-650,1030],[1750,330],[760,1070],[-540,-20],[1066,372]])
  sea(A.stack(pick([14,20,28]),pick([22,30,40]),Math.floor(r()*5)),x,y);
 for(const [cx,cy] of [[-520,-400],[-210,-430],[90,-470],[520,-460],[830,-420],[1080,-340],[1400,-440],[-600,-260],[300,-500],[-60,-500]])
  for(let i=0;i<16;i++){const x=cx+(r()-.5)*240,y=cy+(r()-.5)*120;if(wet(x,y,14))put(A.floe(pick([10,16,24,32]),i%4),x,y,{room:false})}
 for(const [x,y,bw,bh] of [[-430,-450,46,40],[20,-440,34,30],[620,-500,56,46],[960,-370,40,34],[1520,-420,48,42],[-640,-190,34,28],[200,-520,30,24],[-300,-520,42,30]])sea(A.berg(bw,bh,bw%7),x,y,true);

 // the compass, out on the open sea
 put(A.S('compass',150,166,R=>{const cx=75,cy=90;disc(R,cx,cy,66,66,'#c8a45a');disc(R,cx,cy,63,63,'#27486a');disc(R,cx,cy,50,50,'#c8a45a');disc(R,cx,cy,47,47,'#1f3a58');
  for(let a=0;a<32;a++){const c=Math.cos(a*.19635),s=Math.sin(a*.19635);R(cx+c*56,cy+s*56,3,3,a%4?'#8a7440':'#f4e8c0')}
  for(const [dx,dy] of [[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]])for(let i=0;i<40;i++){const k=Math.round((40-i)/9);R(cx+dx*i-k/2,cy+dy*i-k/2,k+1,k+1,'#8a7440')}
  for(let i=0;i<64;i++){const k=Math.round((64-i)/6);R(cx-k,cy-i,k+1,1,'#f8ecc8');R(cx+1,cy-i,k,1,'#b08c48');R(cx-k,cy+i,k+1,1,'#b08c48');R(cx+1,cy+i,k,1,'#f8ecc8');R(cx-i,cy-k,1,k+1,'#f8ecc8');R(cx-i,cy+1,1,k,'#b08c48');R(cx+i,cy-k,1,k+1,'#b08c48');R(cx+i,cy+1,1,k,'#f8ecc8')}
  disc(R,cx,cy,7,7,'#c0394a');disc(R,cx,cy,3,3,'#ffe060');for(let i=0;i<14;i++){R(cx-7,4+i,3,1,'#f8ecc8');R(cx+5,4+i,3,1,'#f8ecc8');R(cx-7+i*.86,4+i,3,1,'#f8ecc8')}}),1655,1100,{room:false,big:true});

 for(const p of piers){let y=p[1];while(y<p[1]+90&&at(p[0]+3,y))y+=2;p[1]=y-6;p[2]=22}
 things.sort((a,b)=>a.z-b.z);
 const buckets=new Map();
 things.forEach((t,i)=>{const a=t.img.width/3,b=t.img.height/PPU;
  for(let j=Math.floor((t.y-b-MAP_Y)/CELL);j<=Math.floor((t.y-MAP_Y)/CELL);j++)for(let k=Math.floor((t.x-a-MAP_X)/CELL);k<=Math.floor((t.x+a-MAP_X)/CELL);k++){const key=j*100+k;(buckets.get(key)||buckets.set(key,[]).get(key)).push(i)}});
 return{things,buckets,roads,fields,piers};
});

// ---------- painting a rectangle of the world ----------
const KIND=['snow','snow','ash','ash','moss','leaves','glimmer','meadow','crops','sand','jungle','meadow','ruin','shard','fen','rose','honey','meadow'];
const ZC=ZONES.map(z=>({x:z[0],y:z[1],a:z[2],b:z[3],c:z.slice(4).map(rgb)}));
const kindAt=(X,Y)=>{for(let i=ZC.length-1;i>=0;i--){const z=ZC[i],u=(X-z.x)/z.a,v=(Y-z.y)/z.b;if(u*u+v*v<.85)return KIND[i]}return'grass'};
const C={grass:['#88945f','#96a06a','#a5ab72'].map(rgb),sea:['#21405c','#254666','#294d70'].map(rgb),shore:rgb('#2e5780'),near:rgb('#3c6c94'),shallow:rgb('#4c84a4'),foam:rgb('#8cc0cc'),
 edge:rgb('#3a2a22'),sand:rgb('#d4bc86'),wetsand:rgb('#b89c6c'),frost:rgb('#eef2fa'),cliff:rgb('#6a5044'),cliff2:rgb('#4c3832'),ice:rgb('#d0e8f4'),ice2:rgb('#b0d0e8'),ice3:rgb('#f0f8ff')};
const TURN={spring:[1.03,4,1.08,6,1,0],autumn:[1.28,16,.95,0,.72,0],winter:[.68,56,.64,50,.72,56]};

function paint(ox,oy,W,H,ppu){
 const sc=scenery(),n=W+MARGIN*2,m=H+MARGIN*2,land=landMask(n,m,ppu,ox-MARGIN,oy-MARGIN);
 const toLand=spread(i=>land[i],n,m),toSea=spread(i=>!land[i],n,m);
 const c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true}),R=pen(g),im=g.createImageData(W,H),d=im.data;
 const fine=ppu>1;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  const i=(y+MARGIN)*n+x+MARGIN,X=(x+ox)/ppu+MAP_X,Y=(y+oy)/ppu+MAP_Y;let col,shade=0;
  if(land[i]){
   const q=noise2(X/27,Y/27)*.6+noise2(X/8,Y/8)*.28+noise2(X/2.4,Y/2.4)*.12,s=q<.43?0:q<.59?1:2;
   col=C.grass[s];
   const warp=(noise2(X/55,Y/55)-.5)*.62+(noise2(X/13,Y/13)-.5)*.14;
   for(const z of ZC){const u=(X-z.x)/z.a,v=(Y-z.y)/z.b;if(u>1.4||u<-1.4||v>1.4||v<-1.4)continue;const e=Math.sqrt(u*u+v*v)+warp;if(e<.92||(e<1.08&&noise2(X/5,Y/5)>.54))col=z.c[s]}
   // low rolling light and shadow
   shade=Math.max(-3,Math.min(3,Math.round((noise2(X/64,Y/64)-noise2((X-10)/64,(Y-10)/64))*34)))*5;
   if(toSea[i]===1){col=C.edge;shade=0}else if(toSea[i]<=4){col=Y<-150?C.frost:toSea[i]===2?C.wetsand:C.sand;shade=0}
  }else{
   const q=toLand[i];let cliff=0;
   if(q<=5)for(let k=1;k<=5;k++)if(land[i-k*n]){cliff=k;break}
   if(cliff&&cliff<=(noise2(X/19,Y/19)*7-1))col=cliff<3?C.cliff:C.cliff2;
   else if(q<=1)col=C.foam;else if(q<=3)col=C.shallow;else if(q<=6)col=C.near;else if(q<=9||(q<=11&&noise2(X/6,Y/6)>.52))col=C.shore;
   else col=C.sea[Math.min(2,Math.floor(noise2(X/80,Y/46)*2.4+noise2(X/14,Y/9)*.7))];
   for(const [lx,ly,a,b,ice] of LAKES)if(ice&&((X-lx)/a)**2+((Y-ly)/b)**2<1.5){const e=noise2(X/7,Y/7);col=q<=1?C.ice3:e>.62?C.ice3:e<.3?C.ice2:C.ice}
  }
  const j=(y*W+x)*4;d[j]=col[0]+shade;d[j+1]=col[1]+shade;d[j+2]=col[2]+shade;d[j+3]=255;
 }
 g.putImageData(im,0,0);
 const px=x=>Math.round((x-MAP_X)*ppu)-ox,py=y=>Math.round((y-MAP_Y)*ppu)-oy;
 const isLand=(x,y)=>x>-MARGIN&&y>-MARGIN&&x<W+MARGIN&&y<H+MARGIN&&land[(y+MARGIN)*n+x+MARGIN]===1;
 const X0=ox/ppu+MAP_X,Y0=oy/ppu+MAP_Y,X1=(ox+W)/ppu+MAP_X,Y1=(oy+H)/ppu+MAP_Y;
 // ground texture, one choice per little square of the world
 if(fine){const G=9;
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
 // ploughed and planted fields
 const CROP=[['#dcbc4a','#b49430'],['#94ae48','#6e8632'],['#c4844a','#96602e'],['#e8d476','#c6b24e'],['#a8c060','#5c8a3a']];
 for(const [x,y,a,b,k] of sc.fields){if(x>X1+20||y>Y1+20||x+a<X0-20||y+b<Y0-20)continue;const fx=px(x),fy=py(y),fw=Math.round(a*ppu),fh=Math.round(b*ppu),parts=a>36?3:2;
  R(fx-S_(2),fy-S_(2),fw+S_(4),fh+S_(4),'#6a5030');
  for(let q=0;q<parts;q++){const l=fx+Math.round(fw*q/parts),wd=fx+Math.round(fw*(q+1)/parts)-l-(q<parts-1?S_(2):0),top=fy+(q%2?S_(3):0),ht=fh-(q===1?S_(5):q%2?S_(3):0),[f,f2]=CROP[(k+q*2)%5];
   R(l,top,wd,ht,f);if((k+q)%2)for(let j=2;j<wd-1;j+=4)R(l+j,top,S_(1.5),ht,f2);else for(let j=2;j<ht;j+=4)R(l,top+j,wd,S_(1.5),f2);
   if(fine)for(let n=0;n<wd*ht/70;n++){const h=hash2(x*7+q*31+n,y*13+n);R(l+h%Math.max(1,wd-1),top+(h>>>9)%Math.max(1,ht-1),2,1,(k+q*2)%5===4?'#e86a8a':'#fff0b055')}}
  if(fine)for(let n=0;n<(fw+fh)/6;n++){const h=hash2(x+n*17,y-n),side=h%4,t=(h>>>4)%100/100,hx=side<2?fx+fw*t:side===2?fx-4:fx+fw+2,hy=side<2?(side?fy+fh+1:fy-4):fy+fh*t;R(hx-1,hy,5,4,'#3c6438');R(hx,hy-1,3,2,'#5a8a48')}}
 // jetties
 for(const [x,y,len] of sc.piers){const a=px(x),b=py(y),L=Math.round(len*ppu);R(a,b,S_(8),L,'#5c3c24');for(let j=0;j<L;j+=S_(4))R(a,b+j,S_(8),S_(2),'#b08454')}
 // roads and the bridges that carry them over water
 for(const pass of [0,1])for(const [x,y,wet] of sc.roads){if(x<X0-9||x>X1+9||y<Y0-9||y>Y1+9)continue;const a=px(x),b=py(y);
  if(wet){if(!pass)R(a-S_(5),b-S_(4),S_(11),S_(10),'#4a2e1c');else{R(a-S_(4),b-S_(3),S_(9),S_(7),'#a87c4c');R(a-S_(4),b,S_(9),1,'#6a4428')}}
  else if(!pass)R(a-S_(3),b-S_(2),S_(7),S_(6),'#62462c');else{R(a-S_(2),b-S_(1),S_(5),S_(4),'#b08c5c');if(fine&&hash2(a+ox,b+oy)%5===0)R(a,b,2,1,'#dcc08c')}}
 // everything that stands up, north to south
 const far=!fine;g.imageSmoothingEnabled=far;
 let list;
 if(far)list=sc.things;else{const set=new Set();for(let j=Math.floor((Y0-MAP_Y)/CELL);j<=Math.floor((Y1-MAP_Y)/CELL);j++)for(let i=Math.floor((X0-MAP_X)/CELL);i<=Math.floor((X1-MAP_X)/CELL);i++)for(const t of sc.buckets.get(j*100+i)||[])set.add(t);list=[...set].sort((a,b)=>a-b).map(i=>sc.things[i])}
 for(const t of list){const k=far?s*(t.big?1.6:1.15):1,wd=t.img.width*k,ht=t.img.height*k,a=Math.round((t.x-MAP_X)*ppu-wd/2)-ox,b=Math.round((t.y-MAP_Y)*ppu-ht)-oy;
  if(a<W&&b<H&&a+wd>0&&b+ht>0)g.drawImage(t.img,a,b,wd,ht)}
 // green country turns with the year
 const turn=TURN[season()];
 if(turn){const [rm,ra,gm,ga,bm,ba]=turn,img=g.getImageData(0,0,W,H),p=img.data;for(let i=0;i<p.length;i+=4)if(p[i+1]>p[i]+5&&p[i+1]>p[i+2]){p[i]=p[i]*rm+ra;p[i+1]=p[i+1]*gm+ga;p[i+2]=p[i+2]*bm+ba}g.putImageData(img,0,0)}
 return c;
}

// ---------- keeping what has been painted ----------
const tiles=new Map();let farMap=null,when='',waiting=0,latest=null;
const tile=(i,j)=>{const key=i+','+j;let c=tiles.get(key);if(c)tiles.delete(key);else c=paint(i*TILE,j*TILE,TILE,TILE,PPU);tiles.set(key,c);if(tiles.size>40)tiles.delete(tiles.keys().next().value);return c};
const overview=()=>farMap||(farMap=paint(0,0,MAP_W*FAR,MAP_H*FAR,FAR));
// paint the squares just off screen while nothing else is happening, so dragging stays smooth
let early=0;
function paintAhead(i0,i1,j0,j1){
 clearTimeout(early);
 if((i1-i0+3)*(j1-j0+3)>30)return;
 for(let j=Math.max(0,j0-1);j<=Math.min(Math.ceil(MAP_H/SPAN)-1,j1+1);j++)for(let i=Math.max(0,i0-1);i<=Math.min(Math.ceil(MAP_W/SPAN)-1,i1+1);i++)
  if(!tiles.has(i+','+j)){early=setTimeout(()=>{if(latest[0].isConnected&&!document.hidden){tile(i,j);paintAhead(i0,i1,j0,j1)}},180);return}
}
// a soft fog over everything you have not reached
let fogMemo={k:null,c:null};
function fog(places,state){
 const known=places.filter(p=>state(p)==='known'),key=known.map(p=>p.id).join();
 if(fogMemo.k===key)return fogMemo.c;
 const U=5,w=Math.ceil(MAP_W/U),h=Math.ceil(MAP_H/U),open=new Float32Array(w*h).fill(9);
 for(const p of known){const rad=(p.id==='home'?150:120)/U,cx=(p.x-MAP_X)/U,cy=(p.y-MAP_Y)/U;
  for(let y=Math.max(0,Math.floor(cy-rad));y<Math.min(h,cy+rad);y++)for(let x=Math.max(0,Math.floor(cx-rad));x<Math.min(w,cx+rad);x++){const v=Math.hypot(x-cx,y-cy)/rad,i=y*w+x;if(v<open[i])open[i]=v}}
 const c=mk(w,h),g=c.getContext('2d'),im=g.createImageData(w,h),d=im.data;
 for(let i=0;i<w*h;i++){const v=open[i],k=v<.8?0:v<.87?.1:v<.94?.2:v<1?.3:.4;d[i*4]=34;d[i*4+1]=28;d[i*4+2]=58;d[i*4+3]=k*255}
 g.putImageData(im,0,0);fogMemo={k:key,c};return c;
}

// view: {x, y, w} in world units. Labels are drawn at screen size so they stay readable.
return function drawMap(cv,view,places,state,picked,movers=[],work=false){
 latest=[cv,view,places,state,picked,movers,work];
 const dpr=window.devicePixelRatio||1,cw=Math.round(cv.clientWidth*dpr),ch=Math.round(cw*.76);
 if(!cw)return;
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 const g=cv.getContext('2d'),k=cw/view.w,X=x=>(x-view.x)*k,Y=y=>(y-view.y)*k,wide=view.w>800,huge=view.w>1500;
 g.imageSmoothingEnabled=false;g.fillStyle='#234260';g.fillRect(0,0,cw,ch);
 if(when!==season()){when=season();tiles.clear();farMap=null}
 const whole=c=>{g.imageSmoothingEnabled=true;g.drawImage(c,X(MAP_X),Y(MAP_Y),MAP_W*k,MAP_H*k)};
 if(wide)whole(overview());
 else{
  if(farMap)whole(farMap);
  g.imageSmoothingEnabled=k<PPU*.85;
  const t0=performance.now();let left_=0,made=0;
  const j0=Math.max(0,Math.floor((view.y-MAP_Y)/SPAN)),j1=Math.min(Math.ceil(MAP_H/SPAN)-1,Math.floor((view.y+ch/k-MAP_Y)/SPAN)),i0=Math.max(0,Math.floor((view.x-MAP_X)/SPAN)),i1=Math.min(Math.ceil(MAP_W/SPAN)-1,Math.floor((view.x+view.w-MAP_X)/SPAN));
  for(let j=j0;j<=j1;j++)
   for(let i=i0;i<=i1;i++){
    if(!tiles.has(i+','+j)){if(made&&performance.now()-t0>60){left_++;continue}made++}
    const a=Math.floor(X(MAP_X+i*SPAN)),b=Math.floor(Y(MAP_Y+j*SPAN));
    g.drawImage(tile(i,j),a,b,Math.floor(X(MAP_X+(i+1)*SPAN))-a+1,Math.floor(Y(MAP_Y+(j+1)*SPAN))-b+1)}
  if(left_&&!waiting)waiting=setTimeout(()=>{waiting=0;if(latest[0].isConnected)drawMap(...latest)},20);
  else if(!left_)paintAhead(i0,i1,j0,j1);
 }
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
  const x=X(p.x),y=Y(p.y);
  if(p.id===picked)marker(x,y,['yy.....yy','y.......y','.........','.........','.........','.........','.........','y.......y','yy.....yy'],ink);
  if(st!=='known'){marker(x,y,['.ooooo.','ovwwwvo','ovvvvwo','ovvwwvo','ovvvvvo','ovvwvvo','.ooooo.'],ink);continue}
  if(p.id==='home')marker(x,y,['...o...','..oeo..','.oeeeo.','oeeyeeo','oeyyyeo','.oeyeo.','..ooo..'],ink);
  else marker(x,y,['..o..','.owo.','orrro','.oro.','..o..'],ink);
  names.push([rank(p),p.n,x,y+8*dpr]);
  if(p.id==='home'&&work)marker(x+9*u,y-4*u,['.oooooo.','owwwwwwo','owwwwwwo','.ooyyoo.','..oyyo..','..oyyo..','..oyyo..','..oooo..'],ink);
 }
 if(typeof mapMarks==='function')mapMarks(marker,X,Y,names);
 for(const t of movers){const x=X(t.x),y=Y(t.y);marker(x,y,['.ooo.','owwwo','oweeo','.oeo.','oeeeo','.o.o.'],ink);names.push([-1,t.n,x,y+7*dpr])}
 const regions=()=>{for(const [x,y,t] of REGIONS)text(t,X(x),Y(y),huge?11:wide?15:19,'#d8ccf0')};
 if(wide)regions();
 names.sort((a,b)=>a[0]-b[0]).forEach(([,n,x,y])=>text(n,x,y,huge?11:wide?13:17,'#fff2cf'));
 if(!wide)regions();
}
})();
