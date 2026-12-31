// The pixel map of Orrowen and the lands around it. Painted once, then panned and zoomed.
const MAP_X=-760,MAP_Y=-560,MAP_W=2660,MAP_H=1860; // world area covered, two units to a pixel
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

// ---------- things to put on the land ----------
const art_=(key,w,h,fn,line)=>once('m-'+key,()=>sprite(w,h,fn,line||'#1a1422'));
const poly_=(R,pts,c)=>{const ys=pts.map(p=>p[1]);for(let y=Math.min(...ys);y<=Math.max(...ys);y++){const xs=[];for(let i=0;i<pts.length;i++){const [x0,y0]=pts[i],[x1,y1]=pts[(i+1)%pts.length];if((y0<=y+.5&&y1>y+.5)||(y1<=y+.5&&y0>y+.5))xs.push(x0+(y+.5-y0)*(x1-x0)/(y1-y0))}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(Math.round(xs[i]),y,Math.max(1,Math.round(xs[i+1])-Math.round(xs[i])),1,c)}};
const oak=(c,d,l)=>art_('oak'+c,11,13,R=>{R(5,8,2,5,'#4a3228');disc(R,5,5,5,4,c);disc(R,7,6,3,2,d);disc(R,3,3,2,1,l)});
const birch=(c,d)=>art_('birch'+c,7,13,R=>{R(3,6,2,7,'#e8e4da');R(3,8,1,1,'#2a2a30');R(4,11,1,1,'#2a2a30');disc(R,3,4,3,3,c);disc(R,4,5,2,2,d)});
const willow=()=>art_('willow',13,13,R=>{R(6,7,2,6,'#4a3a28');disc(R,6,4,6,4,'#6a9a6a');for(const [x,n] of [[0,5],[2,6],[4,3],[9,4],[11,6],[12,4]])R(x,5,1,n,'#558456');disc(R,4,2,2,1,'#8abc80')});
const deadTree=c=>art_('dead'+c,9,12,R=>{R(4,2,1,10,c);R(2,5,2,1,c);R(2,3,1,2,c);R(5,7,2,1,c);R(7,4,1,3,c);R(4,0,1,2,c);R(3,11,3,1,c)});
const snowPine=()=>art_('snowpine',9,14,R=>{R(4,11,2,3,'#3a2830');for(const [top,rows,max] of [[0,5,2],[3,5,3],[6,6,4]])for(let i=0;i<rows;i++){const s=Math.round(i*max/(rows-1));R(4-s,top+i,s*2+1,1,i<2?'#eef4fc':'#3c6470');R(5,top+i+1,s,1,'#2a4a56')}});
const palm=()=>art_('palm',13,14,R=>{R(6,5,2,5,'#8a6238');R(7,9,2,5,'#74502e');for(const [x,y,w,h] of [[1,3,5,2],[0,5,2,2],[7,3,5,2],[11,5,2,2],[4,1,3,2],[7,0,3,3],[2,1,2,1]])R(x,y,w,h,y<3?'#5aa84e':'#3f8a44');R(5,5,2,2,'#c08a30')});
const jungleTree=c=>art_('jungle'+c,13,12,R=>{R(6,8,2,4,'#3a2a20');disc(R,6,5,6,4,c);disc(R,4,3,3,2,'#56a058');disc(R,9,7,3,2,'#1e5034');R(2,8,1,3,'#2c6a3c')});
const shroom=cap=>art_('shroom'+cap,13,12,R=>{R(5,6,3,6,'#d8d0c0');R(7,6,1,6,'#a89ea8');disc(R,6,4,6,3,cap);R(1,6,11,1,'#f0e8d8');R(3,3,2,1,'#fff4e0');R(8,2,1,1,'#fff4e0');R(9,4,2,1,'#fff4e0')});
const cactus=()=>art_('cactus',9,11,R=>{R(4,1,2,10,'#4f8a4a');R(1,3,1,4,'#4f8a4a');R(2,6,2,1,'#4f8a4a');R(7,2,1,4,'#4f8a4a');R(6,5,1,1,'#4f8a4a');R(4,1,1,10,'#7ab866');R(4,0,2,1,'#e86a8a')});
const bush=(c,dot)=>art_('bush'+c+dot,7,5,R=>{disc(R,3,3,3,2,c);R(1,2,1,1,dot);R(4,1,1,1,dot);R(5,3,1,1,dot)});
const boulder=(c,d,l)=>art_('rock'+c,8,6,R=>{poly_(R,[[1,6],[0,3],[2,1],[5,0],[8,3],[7,6]],c);poly_(R,[[5,0],[8,3],[7,6],[4,6]],d);R(2,1,2,1,l)});
const peak=(n,[a,b,cap,cap2])=>art_('peak'+n+a+cap,n*2+1,n+4,R=>{for(let y=0;y<n+4;y++){const k=Math.round(y*n/(n+3));R(n-k,y,k*2+1,1,a);R(n+1,y,k,1,b);if(y<n*.55&&cap){R(n-k,y,k*2+1-(y%2),1,y<n*.4?cap:cap2)}}},'#241c30');
const twin=(n,[a,b,cap,cap2])=>art_('twin'+n+a+cap,n*3+1,n+4,R=>{for(const [cx,top,m] of [[n*2,Math.round(n*.3),Math.round(n*.8)],[n,0,n]])for(let y=top;y<n+4;y++){const k=Math.round((y-top)*m/(n+3-top));R(cx-k,y,k*2+1,1,a);R(cx+1,y,k,1,b);if(y-top<m*.45&&cap)R(cx-k,y,k*2+1-(y%2),1,y-top<m*.3?cap:cap2)}},'#241c30');
const GREY=['#6c6896','#46426c','#f4f6fd','#c4cde8'],BROWN=['#8a6a5a','#5e463e','#d8c8b0','#b09a84'],ICE=['#8ea8cc','#5a78a4','#ffffff','#dcecfa'],ASH=['#4a4050','#2e2836','',''],RED=['#a8704a','#7a4a34','',''],PALE=['#9a9ab8','#6a6a8c','#f8e8f0','#e8c8d8'];
const mesa=n=>art_('mesa'+n,n+8,11,R=>{for(let y=0;y<11;y++){const k=Math.floor(y/3);R(4-k,y,n+k*2,1,y<2?'#d8925a':y%4===3?'#8a4a30':'#a85e3a');R(n+2,y,k+2,1,'#7a3e28')}},'#2a1a18');
const hill=(n,c,l,d)=>art_('hill'+n+c,n*2+1,n,R=>{for(let y=0;y<n;y++){const s=Math.round(n*Math.sqrt(1-((n-1-y)/n)**2));R(n-s,y,s*2+1,1,c);R(n+Math.round(s*.3),y,Math.round(s*.7),1,d);if(y<n*.4)R(n-Math.round(s*.6),y,Math.round(s*.6),1,l)}},'#3a4a30');
const volcano=(w,h)=>art_('volcano'+w,w,h,R=>{const m=w>>1;for(let y=0;y<h;y++){const k=Math.round(w*.12+y*(w*.37)/h);R(m-k,y,k*2,1,'#4e4250');R(m+1,y,k-1,1,'#352c3a')}
 R(m-Math.round(w*.12),0,Math.round(w*.24),2,'#ffcf4a');for(const [dx,len,c] of [[-2,.8,'#ff6a28'],[2,.55,'#e8442a'],[0,.35,'#ffb03a']])for(let y=2;y<h*len;y++)R(m+dx+Math.round(Math.sin(y/2+dx)*1.6)+Math.round(dx*y/9),y,1+(y<6),1,c)});
const house=(roof,shade,wall)=>art_('house'+roof+wall,11,10,R=>{R(2,5,7,5,wall);R(7,5,2,5,'#00000040');for(let i=0;i<5;i++){R(5-i-(i>3?0:0),i+1,i*2+1,1,roof);R(6,i+1,i,1,shade)}R(4,7,2,3,'#3a2420');R(7,7,1,1,'#ffd24a');R(8,1,1,2,'#5a4a5a')});
const TILES=[['#a84a3a','#742e28'],['#4a5a9a','#323c6c'],['#c29a42','#8a6a28'],['#4a7a52','#305438'],['#7a4a8a','#522e60'],['#8a5a3a','#603a24']];
const WALLS=['#d8c8a0','#b89878','#c8c4d0','#a88a6a'];
const keep=(roof,shade,wall,dk)=>art_('keep'+roof+wall,25,24,R=>{for(const x of [1,18]){R(x,8,6,16,wall);R(x+4,8,2,16,dk);for(let i=0;i<5;i++)R(x+3-Math.ceil(i*.8),i+3,Math.ceil(i*.8)*2+1,1,roof);R(x+2,12,2,3,'#2a2038')}
 R(7,11,11,13,wall);R(15,11,3,13,dk);for(let x=7;x<18;x+=3)R(x,9,2,2,wall);R(10,4,5,7,wall);for(let i=0;i<4;i++)R(12-i,i,i*2+1,1,shade);R(11,18,3,6,'#3a2420');R(12,6,1,3,'#ffd24a');R(9,14,1,2,'#ffd24a');R(15,14,1,2,'#ffd24a')});
const towers=()=>art_('whitecity',31,28,R=>{for(const [x,top,w,c] of [[1,12,5,'#d85a7a'],[7,5,5,'#5a8ac0'],[13,0,5,'#e8b84a'],[19,8,5,'#d85a7a'],[25,14,5,'#5a8ac0']]){R(x,top+5,w,23-top,'#ece8f4');R(x+w-2,top+5,2,23-top,'#b8b0cc');disc(R,x+2,top+4,3,2,c);R(x+2,top,1,3,'#ffe9a0');R(x+2,top+9,1,2,'#4a3a68')}R(0,22,31,6,'#dcd8e8');for(let x=2;x<30;x+=6)R(x,24,2,4,'#4a3a68')});
const windmill=()=>art_('mill',17,19,R=>{poly_(R,[[6,19],[7,8],[11,8],[12,19]],'#d8c8a0');R(10,9,2,10,'#a89470');poly_(R,[[6,8],[9,4],[12,8]],'#8a3a2a');R(8,15,2,4,'#3a2420');for(let i=0;i<8;i++){R(9-i,8-i,2,1,'#f4efe2');R(9+i,8+i,1,2,'#f4efe2');R(9+i,8-i,1,2,'#c8bfae');R(9-i,8+i,2,1,'#c8bfae')}R(8,7,2,2,'#3a2420')});
const haystack=()=>art_('hay',6,5,R=>{disc(R,3,3,3,2,'#e0c050');R(1,4,5,1,'#b89030');R(3,0,1,1,'#b89030')});
const sheep=()=>art_('sheep',6,4,R=>{R(1,0,4,3,'#f0ece4');R(0,1,1,2,'#2a2430');R(1,3,1,1,'#2a2430');R(4,3,1,1,'#2a2430')});
const horse=c=>art_('horse'+c,8,6,R=>{R(2,2,5,2,c);R(1,0,2,3,c);R(0,1,1,1,c);R(2,4,1,2,c);R(6,4,1,2,c);R(7,2,1,3,'#2a1a18')});
const deer=()=>art_('deer',8,8,R=>{R(2,4,5,2,'#9a6a3a');R(1,2,2,3,'#9a6a3a');R(0,0,1,2,'#e8d8b0');R(3,0,1,2,'#e8d8b0');R(2,6,1,2,'#5a3a20');R(6,6,1,2,'#5a3a20');R(7,4,1,1,'#f0ece4')});
const reindeerCamp=c=>art_('yurt'+c,11,9,R=>{disc(R,5,6,5,3,'#d8d0c0');R(0,6,11,3,'#c0b4a0');R(0,5,11,1,c);R(4,6,3,3,'#3a2a30');disc(R,5,3,3,1,'#efe8da');R(5,0,1,2,'#5a4a5a')});
const menhir=()=>art_('menhir',5,11,R=>{poly_(R,[[0,11],[0,3],[2,0],[5,2],[5,11]],'#8e8a9c');R(3,2,2,9,'#62607a');R(1,4,1,2,'#c9a0ff')});
const column=h=>art_('col'+h,5,h,R=>{R(1,1,3,h-1,'#c8c2d4');R(3,1,1,h-1,'#8a84a0');R(0,h-2,5,2,'#a8a2b8');R(0,0,5,1,'#e0dcea')});
const skull=()=>art_('skull',25,17,R=>{disc(R,12,7,11,6,'#e8e0cc');R(6,10,13,5,'#e8e0cc');disc(R,7,8,3,2,'#2a2030');disc(R,17,8,3,2,'#2a2030');R(11,10,2,3,'#4a3a40');for(let x=7;x<19;x+=3){R(x,15,2,2,'#e8e0cc')}R(2,9,3,4,'#c8bfa8');R(20,9,3,4,'#c8bfa8')});
const ribs=()=>art_('ribs',30,13,R=>{R(0,11,30,2,'#c8bfa8');for(let i=0;i<6;i++){const x=2+i*5,h=12-Math.abs(i-2)*2;R(x,12-h,1,h,'#e8e0cc');R(x+1,12-h-1,2,1,'#e8e0cc')}});
const tusks=()=>art_('tusk',21,14,R=>{disc(R,10,6,5,5,'#ded6c2');R(8,5,2,2,'#2a2030');R(12,5,2,2,'#2a2030');R(9,10,3,4,'#ded6c2');for(const [s,x] of [[-1,7],[1,13]]){R(x+s,9,1,3,'#fff8e8');R(x+s*2,11,1,2,'#fff8e8');R(x+s*3+(s<0?-1:0),12,2,1,'#fff8e8');R(x+s*5,9,1,3,'#fff8e8')}});
const ziggurat=()=>art_('zig',33,22,R=>{[[13,0,7],[9,5,15],[5,10,23],[1,15,31]].forEach(([x,y,w])=>{R(x,y,w,6,'#d8b070');R(x+w-4,y,4,6,'#a87c48');R(x,y,w,1,'#f0d090')});for(let y=5;y<22;y+=2)R(14,y,5,1,'#8a6438');R(15,1,3,4,'#2a1a20')});
const obelisk=()=>art_('obelisk',5,17,R=>{R(1,3,3,14,'#c8a468');R(3,3,1,14,'#8a6a40');R(2,0,1,3,'#ffe9a0');R(1,2,3,1,'#f0d090');R(2,6,1,1,'#5a3a20');R(2,9,1,2,'#5a3a20')});
const crystal=(c,l)=>art_('crystal'+c,7,12,R=>{poly_(R,[[1,12],[0,4],[3,0],[6,4],[5,12]],c);R(2,3,1,8,l);R(3,1,1,2,'#ffffff')});
const lighthouse=()=>art_('light',11,27,R=>{disc(R,5,4,5,4,'#fff0a040');poly_(R,[[2,27],[3,7],[8,7],[9,27]],'#ece8f4');for(const y of [10,16,22])R(3,y,6,3,'#c0394a');R(3,3,5,4,'#ffe9a0');R(2,1,7,2,'#4a3a58');R(5,0,1,1,'#4a3a58');R(4,23,2,4,'#3a2420')});
const bigOak=()=>art_('gmoak',31,30,R=>{poly_(R,[[10,30],[13,18],[19,18],[22,30]],'#5a3c2c');R(17,19,3,11,'#3e2a20');disc(R,15,11,14,10,'#2f6a4a');disc(R,8,13,7,6,'#26583e');disc(R,22,14,7,6,'#26583e');disc(R,13,7,7,5,'#46885a');for(const [x,y] of [[9,6],[20,9],[14,14],[6,12],[24,13],[17,4]])R(x,y,1,1,'#ffe9a0')});
const skarnHold=()=>art_('skarn',29,22,R=>{poly_(R,[[0,22],[8,4],[14,0],[20,5],[29,22]],'#6c6896');poly_(R,[[14,0],[20,5],[29,22],[16,22]],'#46426c');R(8,4,12,1,'#f4f6fd');R(11,2,6,2,'#f4f6fd');R(8,13,13,9,'#8a87a0');for(let x=8;x<21;x+=3)R(x,11,2,2,'#8a87a0');R(12,16,5,6,'#2a1c18');R(14,16,1,6,'#5a4a30');R(10,14,1,2,'#ffb03a');R(18,14,1,2,'#ffb03a')});
const stairHole=()=>art_('stair',17,11,R=>{disc(R,8,5,8,5,'#8a87a0');disc(R,8,5,6,4,'#1a1020');for(let i=0;i<5;i++)R(3+i*2,3+i,4,1,'#b4aec4')});
const campsite=()=>art_('camp',15,10,R=>{poly_(R,[[0,10],[5,2],[10,10]],'#5a4a78');poly_(R,[[5,2],[10,10],[7,10]],'#3a2e58');R(4,7,2,3,'#1a1020');R(11,8,4,2,'#5a3a28');R(12,5,2,3,'#ff7a28');R(12,6,1,2,'#ffd24a')});
const gate=()=>art_('arches',47,17,R=>{R(0,3,47,4,'#b4aec4');R(0,6,47,1,'#6a6488');for(let x=0;x<44;x+=10){R(x,7,4,10,'#b4aec4');R(x+3,7,1,10,'#6a6488')}R(30,3,9,4,'#00000000');R(0,1,14,2,'#d0cce0');R(20,1,8,2,'#d0cce0')});
const spireArt=()=>art_('spire',13,42,R=>{poly_(R,[[2,42],[5,8],[8,8],[11,42]],'#7a74a0');poly_(R,[[7,8],[8,8],[11,42],[7,42]],'#4a4470');R(4,4,5,4,'#8a84b0');R(6,0,1,4,'#c9a0ff');R(5,5,3,2,'#e8c8ff');for(const y of [14,22,30])R(6,y,1,3,'#c9a0ff')});
const lamp=c=>art_('lamp'+c,3,5,R=>{R(0,0,3,3,c);R(1,1,1,1,'#ffffff');R(1,3,1,2,'#3a3a28')},'#00000000');
const SHIP={cog:()=>art_('cog',15,13,R=>{R(7,0,1,10,'#3a2420');poly_(R,[[8,1],[13,3],[13,7],[8,8]],'#e8dcc0');poly_(R,[[7,2],[3,4],[3,7],[7,8]],'#cabfa4');poly_(R,[[0,9],[15,9],[12,13],[3,13]],'#8a5230');R(1,9,13,1,'#b87a48')}),
 long:()=>art_('longship',19,11,R=>{R(9,0,1,8,'#3a2420');R(4,1,11,5,'#f0e8d0');for(let x=5;x<15;x+=4)R(x,1,2,5,'#c0394a');poly_(R,[[0,6],[2,8],[17,8],[19,6],[16,11],[3,11]],'#6a4028');R(0,3,1,3,'#6a4028')}),
 skiff:()=>art_('skiff',9,8,R=>{R(4,0,1,6,'#3a2420');poly_(R,[[5,0],[8,4],[5,5]],'#f0e8d0');poly_(R,[[0,6],[9,6],[7,8],[2,8]],'#7a4a2a')})};
const whale=()=>art_('whale',19,11,R=>{disc(R,8,7,7,3,'#4a6a94');R(3,9,10,1,'#b8cce0');R(14,5,2,3,'#4a6a94');R(15,3,4,2,'#4a6a94');R(4,6,1,1,'#101020');R(5,0,1,3,'#cfe6f4');R(3,0,2,1,'#cfe6f4');R(6,0,2,1,'#cfe6f4')});
const kraken=()=>art_('kraken',33,21,R=>{for(const [x,h,s] of [[2,13,1],[9,19,-1],[22,17,1],[28,11,-1]])for(let y=0;y<h;y++){const k=Math.round(Math.sin(y/3)*2*s);R(x+k,20-y,y<h*.6?3:2,1,'#8a3a6a');if(y%3===0)R(x+k,20-y,1,1,'#e8a0c0')}disc(R,16,17,6,4,'#8a3a6a');R(13,15,2,2,'#ffd24a');R(18,15,2,2,'#ffd24a')});
const serpent=()=>art_('serpent',31,13,R=>{for(const x of [2,11,20]){disc(R,x+4,11,4,6,'#3f8078');disc(R,x+4,13,2,5,'#00000000')}R(26,3,5,4,'#3f8078');R(28,4,1,1,'#ffd24a');R(27,6,2,5,'#3f8078');for(const x of [5,14,23])R(x,4,2,1,'#8ae0c0')});
const stack=h=>art_('stack'+h,9,h,R=>{poly_(R,[[1,h],[2,2],[5,0],[7,3],[8,h]],'#7a7488');R(5,2,2,h-2,'#54506a');R(0,h-1,9,1,'#cfe6f4')});
const floe=n=>art_('floe'+n,n,Math.round(n/2),R=>{disc(R,n>>1,n>>2,n>>1,n>>2,'#e8f2fc');R(n>>2,(n>>2)+1,n>>1,1,'#b4cce4')},'#5a80a8');
const berg=n=>art_('berg'+n,n+4,n,R=>{const m=(n+4)>>1;poly_(R,[[0,n],[m-4,n>>2],[m-1,n>>1],[m+2,0],[n+4,n]],'#eef6fc');poly_(R,[[m+2,0],[n+4,n],[m,n]],'#a8c4e0');R(0,n-2,n+4,2,'#7aa0c8')},'#3a5a88');
const wreck=()=>art_('wreck',21,16,R=>{for(let i=0;i<12;i++)R(9+Math.round(i*.4),i,1,1,'#3a2420');poly_(R,[[10,3],[17,6],[14,9],[11,8]],'#a8a090');poly_(R,[[0,9],[18,13],[16,16],[5,15]],'#6a4028');R(2,10,3,2,'#2a1a18');R(1,8,1,2,'#6a4028');R(16,10,2,4,'#6a4028')});
const bigWhiteWalls=()=>art_('ilvane',27,17,R=>{R(2,7,23,10,'#e8e4f0');for(let x=2;x<25;x+=4)R(x,5,2,2,'#e8e4f0');R(18,7,7,10,'#c0bad4');for(const x of [4,12,20]){R(x,2,4,5,'#f4f2fa');poly_(R,[[x,2],[x+2,0],[x+4,2]],'#3f7ac0')}R(11,11,5,6,'#2a3a58');R(6,10,2,2,'#4a5a80');R(19,10,2,2,'#4a5a80')});

// what grows where: zone centre and size, spacing, how full, what can grow
const groves=()=>{
 const pines=[tPine('#24504c','#193a40','#3a7066'),tPine('#1c3f46','#132e3a','#2f5c5c'),tPine('#2c5a48','#1f4038','#4a7c5c')];
 const oaks=[oak('#4a8a50','#356a40','#6aac66'),oak('#5a9a48','#3f7638','#80bc60'),oak('#3f7a5a','#2c5c44','#5c9c74')];
 const fall=[oak('#d8782a','#a8521e','#f0a840'),oak('#c04a2a','#8a2e1e','#e87040'),oak('#d8a82a','#a87c1e','#f4d050')];
 const snow=[snowPine(),snowPine(),deadTree('#8a8a9c'),boulder('#b4c0d4','#8a98b4','#ffffff')];
 const gold=[oak('#e0b030','#b88420','#f8d860'),oak('#d89028','#a86818','#f4b848'),birch('#f0c840','#c89828'),oak('#c86a28','#984a18','#e89048'),birch('#f8e070','#d0b040'),pines[2],bush('#c89830','#ffffff')];
 const rose=[oak('#e890b0','#c06888','#f8c0d8'),oak('#f0b0c8','#d08098','#fcdce8'),oak('#d878a8','#a85080','#f0a8c8'),birch('#a8c870','#80a850'),oak('#f4eef4','#ccc0d8','#ffffff'),willow(),bush('#90b060','#f8c0d8')];
 return[
  [315,470,185,130,13,.92,pines],[150,300,120,90,17,.6,[...pines,...oaks]],[60,120,170,95,15,.6,[birch('#b8c860','#90a848'),birch('#a0c068','#789848'),oaks[1],bush('#6a9a50','#fff4c0')]],
  [-180,430,230,160,13,.7,[...fall,birch('#e8a030','#c07820'),pines[2],bush('#c8642a','#ffd24a'),deadTree('#6a4030')]],[-325,665,120,92,17,.7,[shroom('#c0506a'),shroom('#7a5ac0'),shroom('#3a9ab0'),bush('#4a7a8a','#8affe0')]],
  [545,845,150,110,12,.95,[jungleTree('#2e6a40'),jungleTree('#3a7a44'),jungleTree('#245c48'),palm(),bush('#3f8a4a','#ff8a5a'),shroom('#c85a3a')]],
  [-370,80,180,160,31,.55,[deadTree('#2a2228'),deadTree('#3a2e30'),boulder('#4a4050','#302a38','#ff7a28')]],
  [200,-265,620,125,26,.55,snow],[-240,-185,240,110,24,.6,snow],
  [-165,915,280,150,38,.45,[cactus(),cactus(),boulder('#c89a68','#a07448','#e8c890'),bush('#8a8a48','#c8a860'),deadTree('#8a6a48')]],
  [760,75,180,110,30,.5,[oaks[0],bush('#5a9a48','#ffd24a'),bush('#5a9a48','#e86a8a'),boulder('#9a96a8','#6a6888','#d0cce0')]],
  [690,372,165,100,34,.45,[column(9),column(13),column(6),deadTree('#5a5060'),boulder('#b4aec4','#8a84a0','#e0dcea')]],
  [885,-138,128,95,22,.65,[crystal('#8a6ae0','#c8b0ff'),crystal('#4ab0d8','#c0f0ff'),crystal('#d86ac0','#ffc8f0'),boulder('#8a90b8','#62689a','#c0c8f0')]],
  [505,628,90,60,17,.6,[willow(),deadTree('#4a4038'),bush('#4a6a48','#c8b060')]],
  [1500,235,240,195,19,.55,rose],[1515,610,215,155,15,.68,gold],
  [-470,330,80,160,22,.6,[...pines,...oaks]],[590,-60,210,120,22,.6,pines],[360,640,110,80,19,.5,[...oaks,willow()]],
  [-290,850,90,60,20,.5,[palm(),bush('#6a8a48','#c8a860')]],[-40,560,140,120,21,.55,[...oaks,pines[2],bush('#5a9a48','#e86a8a')]]];
};
function paintLand(){
 const w=MAP_W/2,h=MAP_H/2,c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true}),R=pen(g),r=rnd(9);
 const px=x=>(x-MAP_X)/2,py=y=>(y-MAP_Y)/2;
 // the shape of the land
 g.fillStyle='#000';
 const shape=pts=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(px(x),py(y)):g.moveTo(px(x),py(y)));g.fill()};
 LANDS.forEach(l=>shape(ragged(l,r)));
 for(const [x,y,a,b] of ISLES)shape(ragged(Array.from({length:9},(_,i)=>[x+Math.cos(i/9*6.283)*a*(.8+r()*.45),y+Math.sin(i/9*6.283)*b*(.8+r()*.45)]),r));
 const mask=g.getImageData(0,0,w,h).data,land=new Uint8Array(w*h);
 for(let i=0;i<w*h;i++)land[i]=mask[i*4+3]>127?1:0;
 // rivers and lakes are cut out of it
 const carve=(x,y,s)=>{for(let j=0;j<s;j++)for(let i=0;i<s;i++){const X=Math.round(px(x)-s/2+i),Y=Math.round(py(y)-s/2+j);if(X>=0&&Y>=0&&X<w&&Y<h)land[Y*w+X]=0}};
 for(const path of RIVERS)along(path,2,(x,y,n)=>carve(x+Math.sin(n/9)*4,y+Math.cos(n/13)*4,Math.min(4,2+Math.floor(n/120))));
 for(const [x,y,a,b] of LAKES)for(let j=-b;j<=b;j+=2)for(let i=-a;i<=a;i+=2)if(Math.hypot(i/a,j/b)+(noise2((x+i)/22,(y+j)/22)-.5)*.6<1)carve(x+i,y+j,1);
 // colour every pixel
 const toLand=spread(i=>land[i],w,h),toSea=spread(i=>!land[i],w,h);
 const im=g.createImageData(w,h),d=im.data,rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));
 const zones=ZONES.map(z=>({x:z[0],y:z[1],a:z[2],b:z[3],c:z.slice(4).map(rgb)}));
 const grass=['#8a9662','#96a06c','#a3a970'].map(rgb),sea=['#234260','#27486a','#2b5074'].map(rgb),shore=rgb('#2f5880'),near=rgb('#3c6c94'),foam=rgb('#7ab0c4'),edge=rgb('#3a2a22'),sand=rgb('#cdb884'),frost=rgb('#eef2fa');
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=y*w+x,X=x*2+MAP_X,Y=y*2+MAP_Y;let col;
  if(land[i]){
   const n=noise2(x/13,y/13)*.7+noise2(x/4,y/4)*.3,s=n<.4?0:n<.62?1:2;
   col=grass[s];
   const warp=(noise2(X/55,Y/55)-.5)*.62;
   for(const z of zones){const u=(X-z.x)/z.a,v=(Y-z.y)/z.b;if(u>1.4||u<-1.4||v>1.4||v<-1.4)continue;const q=Math.sqrt(u*u+v*v)+warp;if(q<.9||(q<1.1&&noise2(x/3,y/3)>.55))col=z.c[s]}
   if(toSea[i]===1)col=edge;else if(toSea[i]<=3)col=Y<-150?frost:sand;
   if((x*7+y*13)%29===0&&toSea[i]>3)col=[col[0]-16,col[1]-14,col[2]-12];
  }else{
   const q=toLand[i];
   col=q===1?foam:q<=3?near:q<=6||(q<=9&&noise2(x/4,y/4)>.55)?shore:sea[Math.min(2,Math.floor(noise2(x/46,y/30)*3))];
  }
  d[i*4]=col[0];d[i*4+1]=col[1];d[i*4+2]=col[2];d[i*4+3]=255;
 }
 g.putImageData(im,0,0);
 const at=(x,y)=>{const X=Math.round(px(x)),Y=Math.round(py(y));return X>=0&&Y>=0&&X<w&&Y<h?Y*w+X:-1};
 const dry=(x,y)=>[[0,0],[-7,0],[7,0],[0,-6],[0,4]].every(([a,b])=>land[at(x+a,y+b)]);
 const wet=(x,y,m=14)=>[[0,0],[-m,0],[m,0],[0,-m],[0,m]].every(([a,b])=>{const i=at(x+a,y+b);return i>=0&&!land[i]});
 // ground details: waves, sand ripples, furrows, flowers and pebbles
 for(let i=0;i<5200;i++){const x=MAP_X+r()*MAP_W,y=MAP_Y+r()*MAP_H;if(!wet(x,y,18))continue;const X=px(x),Y=py(y),k=i%5;
  if(k<2){R(X,Y,3,1,'#34608c');R(X+1,y<0?Y:Y-1,1,1,'#5a8ab0')}else if(k===2){R(X,Y,2,1,'#3f6e9a');R(X+2,Y-1,2,1,'#3f6e9a');R(X+4,Y,2,1,'#3f6e9a')}else R(X,Y,1,1,'#6a9ac0')}
 for(let i=0;i<190;i++){const x=-465+r()*600,y=765+r()*300;if(!dry(x,y))continue;const X=px(x),Y=py(y),n=5+r()*9;R(X,Y,n,1,'#f0d49a');R(X+2,Y+1,n,1,'#b08a54');R(X+n*.3,Y-1,n*.4,1,'#f0d49a')}
 for(let i=0;i<2600;i++){const x=-560+r()*2300,y=-330+r()*1400;if(!dry(x,y))continue;const X=px(x),Y=py(y),k=i%4;
  if(y<-150){R(X,Y,1,1,'#ffffff')}else if(k===0){R(X,Y,1,1,['#ffe060','#f090b0','#ffffff','#c0a0ff'][i%16>>2])}else if(k===1){R(X,Y,1,2,'#6a7a48');R(X+2,Y,1,2,'#6a7a48')}else if(k===2)R(X,Y,2,1,'#00000028')}
 // wheat fields in patchwork
 for(const [x,y,a,b,k] of [[150,770,64,40,0],[220,742,52,30,1],[300,770,70,44,2],[190,850,56,38,1],[300,865,60,34,0],[355,815,46,40,3],[130,830,44,30,2],[255,905,70,30,3],[790,115,50,28,0],[705,95,40,30,2]]){
  if(!dry(x+a/2,y+b/2))continue;const [f,s]=[['#d8b848','#b89830'],['#9ab048','#788c34'],['#c8884a','#a06a34'],['#e4d070','#c4b050']][k];
  R(px(x)-1,py(y)-1,a/2+2,b/2+2,'#6a5030');R(px(x),py(y),a/2,b/2,f);for(let j=1;j<b/2;j+=3)R(px(x),py(y)+j,a/2,1,s)}
 // roads
 for(const path of ROADS)along(path,3,(x,y,n)=>{if(n%4<2&&land[at(x,y)])R(px(x),py(y),2,2,'#6a4a30')});
 // frozen water
 for(const [x,y,a,b,ice] of LAKES)if(ice){disc(R,Math.round(px(x)),Math.round(py(y)),Math.round(a/2)-4,Math.round(b/2)-3,'#cfe6f4');for(let i=0;i<14;i++)R(px(x-a/2+r()*a),py(y-b/2+r()*b),4,1,'#ffffff')}
 for(const [x,y] of [[398,505],[120,440],[-290,365],[470,510],[95,735]]){R(px(x)-7,py(y)-3,14,6,'#241c18');R(px(x)-6,py(y)-2,12,4,'#a87a48');for(let i=-5;i<6;i+=3)R(px(x)+i,py(y)-2,1,4,'#6a4a2c')}

 // everything that stands up is drawn from north to south
 const things=[],taken=[];
 const put=(img,x,y,room=true)=>{things.push([img,x,y]);if(room)taken.push([x,y-img.height,img.width,img.height+2])};
 const clear=(x,y,a,b)=>taken.push([x,y-b,a,2*b]);
 const free=(x,y)=>!taken.some(([tx,ty,a,b])=>Math.abs(x-tx)<a+4&&y>ty-6&&y<ty+b*2+8);
 for(const p of PLACES)clear(p.x,p.y+4,11,9);
 for(const [x,y] of ROADS.flat())clear(x,y,6,5);
 const many=(img,list)=>list.forEach(([x,y])=>put(img,x,y));
 // the places
 put(campsite(),330,463);put(bigOak(),262,407);put(stairHole(),205,527);
 many(house('#a84a3a','#742e28','#d8c8a0'),[[446,418],[492,414]]);put(house(...TILES[2],WALLS[1]),468,408);put(windmill(),515,425);
 put(skarnHold(),372,168);put(gate(),600,377);put(spireArt(),868,138);
 put(keep('#c29a42','#8a6a28','#b4aec4','#8a84a0'),722,350);many(column(13),[[668,362],[682,375],[772,352],[760,382]]);
 for(const [x,y] of [[488,612],[520,605],[502,642],[532,635],[475,640],[515,665],[545,618]])put(lamp(x%2?'#fff0a0':'#8affe0'),x,y,false);
 put(bigWhiteWalls(),778,567);put(SHIP.cog(),730,585,false);put(SHIP.skiff(),834,592,false);
 many(house('#7a4a8a','#522e60','#b89878'),[[862,648],[896,652]]);many(SHIP.skiff(),[[850,695],[905,690],[925,650]]);
 for(const [x,y] of [[52,378],[60,362],[78,354],[97,362],[106,378],[98,396],[78,403],[60,395]])put(menhir(),x,y);
 put(windmill(),228,790);put(windmill(),285,820);put(windmill(),212,884);
 many(house(...TILES[0],WALLS[0]),[[252,776],[268,788]]);many(house(...TILES[2],WALLS[3]),[[232,812],[266,842],[326,845]]);many(haystack(),[[180,795],[194,802],[322,792],[338,798],[206,862],[346,884],[141,868]]);
 many(house(...TILES[5],WALLS[1]),[[-192,412],[-150,408],[-182,446]]);put(house(...TILES[0],WALLS[3]),-152,440);
 many(reindeerCamp('#c0394a'),[[-132,-200],[-98,-212]]);put(reindeerCamp('#3a6ac0'),-90,-186);many(deer(),[[-150,-178],[-70,-205],[-60,-188]]);
 put(lighthouse(),955,-108);put(house(...TILES[1],WALLS[2]),935,-100);
 put(keep('#4a5a9a','#323c6c','#c8c4d0','#9a94b0'),760,48);many(house(...TILES[1],WALLS[0]),[[728,70],[742,86],[792,66],[780,88]]);
 many(shroom('#c0506a'),[[-348,645],[-308,655]]);put(shroom('#7a5ac0'),-330,630);
 put(skull(),-30,218);put(ribs(),18,252);
 put(palm(),-205,888);put(palm(),-158,884);put(palm(),-224,930);put(palm(),-130,928);many(reindeerCamp('#e8a030'),[[-228,905],[-135,902]]);
 many(horse('#8a5a3a'),[[-118,928],[-245,930]]);
 put(tusks(),-215,-140);put(ribs(),-260,-120);
 put(volcano(57,40),-372,48);put(volcano(31,22),1090,818);
 put(ziggurat(),-40,928);put(obelisk(),-72,934);put(obelisk(),-6,936);
 many(jungleTree('#245c48'),[[520,838],[566,832]]);put(column(9),545,830);
 put(wreck(),1100,512);put(towers(),1500,238);many(house(...TILES[4],WALLS[2]),[[1462,262],[1478,280],[1532,265],[1550,250]]);
 many(house(...TILES[2],WALLS[1]),[[1494,585],[1548,582],[1522,570]]);put(bigOak(),1028,866);
 // villages with no names yet
 for(const [x,y,k] of [[140,200,0],[-300,290,1],[600,100,2],[410,900,3],[-290,760,4],[640,790,5],[30,-40,1],[1420,380,2],[1610,690,0],[-420,560,3],[520,330,5]])
  [[0,0],[20,8],[-18,10],[6,20]].forEach(([a,b],i)=>{if(dry(x+a,y+b))put(house(...TILES[(k+i)%TILES.length],WALLS[(k+i)%WALLS.length]),x+a,y+b)});
 for(const [x,y,t] of [[560,230,0],[-100,100,1],[930,190,2],[190,990,3]])if(dry(x,y)){put(keep(...[['#a84a3a','#742e28','#9a96ac','#6a6888'],['#4a7a52','#305438','#b4aec4','#8a84a0'],['#7a4a8a','#522e60','#8a87a0','#62607a'],['#c29a42','#8a6a28','#d8c8a0','#a89470']][t]),x,y)}
 // animals in the open
 const herd=(img,x,y,n,a)=>{for(let i=0;i<n;i++){const X=x+(r()-.5)*a,Y=y+(r()-.5)*a*.6;if(dry(X,Y)&&free(X,Y))put(img,X,Y,false)}};
 herd(sheep(),140,400,9,80);herd(sheep(),360,720,8,90);herd(sheep(),800,200,9,90);herd(horse('#c8a070'),660,160,6,90);herd(horse('#5a3a30'),60,700,6,80);
 herd(deer(),150,330,5,100);herd(deer(),590,-40,6,160);herd(sheep(),1420,520,7,90);herd(horse('#f0ece4'),1600,430,4,90);
 // mountain ranges: from, to, how many, how thick, sizes, colours
 const range=(x0,y0,x1,y1,n,spreadY,lo,hi,cols,gap)=>{for(let i=0;i<n;i++){const t=(i+r())/n,x=x0+(x1-x0)*t+(r()-.5)*34,y=y0+(y1-y0)*t+(r()-.5)*spreadY,s=lo+Math.floor(r()*(hi-lo+1));
  if(gap&&Math.abs(x-gap)<26)continue;if(dry(x,y))put(i%5===0?twin(s,cols):peak(s,cols),x,y+10,false)}};
 range(135,165,780,150,105,100,6,13,GREY,478);range(160,115,640,95,34,40,5,9,ICE);
 range(-300,-80,-95,120,34,50,6,12,BROWN);range(-95,120,-160,300,18,60,5,9,BROWN);
 range(-455,20,-290,190,18,80,5,9,ASH);range(560,-200,740,-170,14,60,6,10,ICE);
 range(1395,110,1665,150,26,80,6,12,PALE);range(-500,160,-420,300,9,40,5,8,GREY);
 range(620,930,690,880,7,30,5,8,GREY);range(1150,-185,1180,-165,4,30,5,8,ICE);
 for(let i=0;i<26;i++){const x=-480+r()*380,y=730+r()*85;if(dry(x,y))put(mesa(7+Math.floor(r()*12)),x,y,false)}
 for(const [x,y,n,a] of [[0,610,14,170],[-60,700,9,130],[640,190,12,150],[90,240,8,110],[560,700,7,90],[880,60,8,90],[-430,880,7,90],[1350,640,6,80],[1600,200,8,120],[240,-40,9,200]])
  for(let i=0;i<n;i++){const X=x+(r()-.5)*a,Y=y+(r()-.5)*a*.6;if(dry(X,Y)&&free(X,Y))put(Y<-150?hill(5+i%3,'#c8d0e0','#eef2fa','#a8b4cc'):x<-300&&y>800?hill(5+i%3,'#c89a68','#e8c890','#a07448'):hill(5+i%4,'#728a50','#94ac68','#5a7240'),X,Y,false)}
 // trees and undergrowth
 for(const [cx,cy,a,b,step,full,kinds] of groves())for(let y=cy-b;y<=cy+b;y+=step*.8)for(let x=cx-a;x<=cx+a;x+=step){
  const X=x+(r()-.5)*step*.9,Y=y+(r()-.5)*step*.7;
  if(Math.hypot((X-cx)/a,(Y-cy)/b)+(noise2(X/45,Y/45)-.5)*.7>1||noise2(X/34+31,Y/28)>.74||r()>full||!dry(X,Y)||!free(X,Y))continue;
  const n=r()<.3?Math.floor(r()*kinds.length):Math.floor(noise2(X/50+9,Y/50)*kinds.length*1.4)%kinds.length;
  put(kinds[n],X,Y,false)}
 // lone trees and stones so no field is bare
 const lone=[oak('#4a8a50','#356a40','#6aac66'),bush('#5a8a48','#ffd24a'),boulder('#9a96a8','#6a6888','#d0cce0'),tPine('#2c5a48','#1f4038','#4a7c5c'),bush('#6a9a50','#ffffff')];
 for(let i=0;i<900;i++){const x=-520+r()*1500,y=-120+r()*900,q=noise2(x/70,y/70);if(q>.5&&dry(x,y)&&free(x,y)&&!(x<-20&&y>730)&&!(x<-230&&y<230))put(lone[Math.floor(r()*lone.length)],x,y,false)}
 // out at sea
 put(SHIP.cog(),968,448);put(SHIP.long(),1210,300);put(SHIP.long(),-640,420);put(SHIP.skiff(),640,775);put(SHIP.cog(),1180,720);put(SHIP.skiff(),1330,160);put(SHIP.long(),300,-420);
 put(serpent(),-640,640);put(serpent(),1220,120);put(kraken(),1180,1020);put(whale(),1180,420);put(whale(),-600,-120);put(whale(),860,1010);
 for(const [x,y] of [[-600,240],[-615,265],[1015,335],[1035,352],[470,1040],[1690,880],[1262,640],[-520,960]])if(wet(x,y))put(stack(9+Math.floor(r()*9)),x,y);
 for(const [cx,cy] of [[-520,-400],[-210,-430],[90,-470],[520,-460],[830,-420],[1080,-340],[1400,-440],[-600,-260]])
  for(let i=0;i<9;i++){const x=cx+(r()-.5)*230,y=cy+(r()-.5)*110;if(wet(x,y,12))put(floe(7+Math.floor(r()*13)),x,y,false)}
 for(const [x,y,n] of [[-430,-450,15],[20,-440,11],[620,-500,17],[960,-370,12],[1520,-420,14],[-640,-190,11]])if(wet(x,y,12))put(berg(n),x,y);
 for(const [x,y] of [[-560,900],[-420,1100],[620,1090],[1330,930],[1660,-100],[1140,640]])put(SHIP.skiff(),x,y);
 put(whale(),-330,1150);put(whale(),1500,-150);put(SHIP.long(),880,1120);put(SHIP.cog(),-690,-20);
 for(const [x,y] of [[1010,700],[1330,1040],[-650,1030],[1750,330],[760,1070],[-540,-20]])if(wet(x,y))put(stack(8+Math.floor(r()*8)),x,y);
 things.sort((a,b)=>a[2]-b[2]).forEach(([img,x,y])=>g.drawImage(img,Math.round(px(x)-img.width/2),Math.round(py(y)-img.height)));
 // smoke from the burning mountains
 for(const [x,y,n] of [[-372,-36,7],[1062,772,4]])for(let i=0;i<n;i++)disc(R,Math.round(px(x+i*13+Math.sin(i)*8)),Math.round(py(y-i*11)),4+i,3+Math.ceil(i/2),i%2?'#8a808c99':'#6a6272aa');
 // compass
 const cx=Math.round(px(1650)),cy=Math.round(py(990));
 disc(R,cx,cy,34,34,'#c8a45a');disc(R,cx,cy,32,32,'#27486a');disc(R,cx,cy,24,24,'#c8a45a');disc(R,cx,cy,22,22,'#1f3a58');
 for(let i=0;i<30;i++){const k=Math.round((30-i)/6);R(cx-k,cy-i,k+1,1,'#f4e8c0');R(cx+1,cy-i,k,1,'#a08040');R(cx-k,cy+i,k+1,1,'#a08040');R(cx+1,cy+i,k,1,'#f4e8c0');R(cx-i,cy-k,1,k*2+1,'#e0c880');R(cx+i,cy-k,1,k*2+1,'#e0c880')}
 R(cx-2,cy-2,5,5,'#c0394a');R(cx-2,cy-46,1,9,'#f4e8c0');R(cx+2,cy-46,1,9,'#f4e8c0');for(let i=0;i<5;i++)R(cx-1+Math.floor(i*.7),cy-45+i*2,1,2,'#f4e8c0');
 return c;
}
// a soft fog over everything you have not reached
let mapMemo={k:null,c:null};
function paintMap(places,state){
 const base=once('land-map',paintLand),known=places.filter(p=>state(p)==='known'),se=season(),key=se+known.map(p=>p.id).join();
 if(mapMemo.k===key)return mapMemo.c;
 const w=base.width,h=base.height,c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(base,0,0);
 const open=new Float32Array(w*h).fill(9);
 for(const p of known){const rad=(p.id==='home'?150:120)/2,cx=(p.x-MAP_X)/2,cy=(p.y-MAP_Y)/2;
  for(let y=Math.max(0,Math.floor(cy-rad));y<Math.min(h,cy+rad);y++)for(let x=Math.max(0,Math.floor(cx-rad));x<Math.min(w,cx+rad);x++){const v=Math.hypot(x-cx,y-cy)/rad,i=y*w+x;if(v<open[i])open[i]=v}}
 const im=g.getImageData(0,0,w,h),d=im.data;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=open[y*w+x],k=v<.8?0:v<.87?.1:v<.94?.2:v<1?.3:.4;
  if(k){const i=(y*w+x)*4;d[i]+=(34-d[i])*k;d[i+1]+=(28-d[i+1])*k;d[i+2]+=(58-d[i+2])*k}}
 // green country turns with the year
 const turn={spring:[1.03,4,1.08,6,1,0],autumn:[1.28,16,.95,0,.72,0],winter:[.68,56,.64,50,.72,56]}[se];
 if(turn){const [rm,ra,gm,ga,bm,ba]=turn;for(let i=0;i<d.length;i+=4)if(d[i+1]>d[i]+5&&d[i+1]>d[i+2]){d[i]=d[i]*rm+ra;d[i+1]=d[i+1]*gm+ga;d[i+2]=d[i+2]*bm+ba}}
 g.putImageData(im,0,0);mapMemo={k:key,c};return c;
}
const REGIONS=[[470,105,'THE HOARFANGS'],[235,628,'THE MOSSDEEP'],[720,285,'VHAL'],[830,760,'SALT CROWNS'],
 [120,-270,'THE FROSTMARCH'],[-370,215,'CINDER WASTE'],[-190,525,'RUSSET WOOD'],[250,950,'GOLDEN REACH'],[-200,1010,'DUNES OF ORU'],
 [545,985,'THE GREEN MAW'],[-190,0,'THE GREYSPINE'],[760,150,'LOWMARCH'],[1135,240,'THE SUNDERING SEA'],[1520,430,'YSMERE'],[-640,330,'THE LONG TIDE'],[660,-440,'THE WHITE SEA']];
// view: {x, y, w} in world units. Labels are drawn at screen size so they stay readable.
function drawMap(cv,view,places,state,picked,movers=[],work=false){
 const dpr=window.devicePixelRatio||1,cw=Math.round(cv.clientWidth*dpr),ch=Math.round(cw*.76);
 if(!cw)return;
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 const g=cv.getContext('2d'),k=cw/view.w,X=x=>(x-view.x)*k,Y=y=>(y-view.y)*k,wide=view.w>900;
 g.imageSmoothingEnabled=wide;g.fillStyle='#234260';g.fillRect(0,0,cw,ch);
 g.drawImage(paintMap(places,state),X(MAP_X),Y(MAP_Y),MAP_W*k,MAP_H*k);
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
 const regions=()=>{for(const [x,y,t] of REGIONS)text(t,X(x),Y(y),view.w>1500?11:wide?15:19,'#d8ccf0')};
 if(wide)regions();
 names.sort((a,b)=>a[0]-b[0]).forEach(([,n,x,y])=>text(n,x,y,view.w>1500?11:wide?13:17,'#fff2cf'));
 if(!wide)regions();
}
