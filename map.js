// The pixel map of Orrowen. The land is painted once, then panned and zoomed.
const MAP_X=-200,MAP_Y=-200,MAP_W=1400,MAP_H=1160; // world area covered, two units to a pixel
const COAST='M60 130Q180 40 330 80T620 60Q760 40 900 90Q960 190 880 250Q830 330 850 420Q790 500 690 500Q660 580 590 640Q500 720 390 680Q260 710 170 620Q60 580 100 460Q30 370 90 300Q40 210 60 130Z';
const ISLES=[[780,580,52,36],[880,655,38,28],[800,695,26,18],[715,620,20,14],[935,560,24,30]];
function paintLand(){
 const w=MAP_W/2,h=MAP_H/2,c=mk(w,h),g=c.getContext('2d',{willReadFrequently:true}),R=pen(g);
 const probe=mk(1,1).getContext('2d'),coast=new Path2D(COAST),isles=new Path2D();
 for(const [x,y,a,b] of ISLES){const e=new Path2D();e.ellipse(x,y,a,b,0,0,7);isles.addPath(e)}
 const land=new Uint8Array(w*h);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x*2+MAP_X+1,Y=y*2+MAP_Y+1;if(probe.isPointInPath(coast,X,Y)||probe.isPointInPath(isles,X,Y))land[y*w+x]=1}
 const is=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&land[y*w+x],r=rnd(9);
 R(0,0,w,h,'#27486a');
 for(let i=0;i<1500;i++){const x=r()*w,y=r()*h;R(x,y,3,1,'#34608c');R(x+1,y-1,1,1,'#5a8ab0')}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  if(land[y*w+x]){const edge=!is(x-1,y)||!is(x+1,y)||!is(x,y-1)||!is(x,y+1);R(x,y,1,1,edge?'#3a2a22':(x*7+y*13)%23<2?'#8a9464':'#96a06c')}
  else if(is(x-2,y)||is(x+2,y)||is(x,y-2)||is(x,y+2))R(x,y,1,1,'#7ab0c4')}
 // world units from here on
 const px=x=>(x-MAP_X)/2,py=y=>(y-MAP_Y)/2;
 const put=(img,x,y)=>g.drawImage(img,Math.round(px(x)-img.width/2),Math.round(py(y)-img.height));
 for(let i=0;i<700;i++){const x=80+r()*780,y=90+r()*540;if(is(Math.round(px(x)),Math.round(py(y))))R(px(x),py(y),2,1,i%2?'#7e8a58':'#a8b078')}
 // snow country in the north
 for(let i=0;i<260;i++){const x=110+r()*690,y=80+r()*150;if(is(Math.round(px(x)),Math.round(py(y))))disc(R,px(x),py(y),3+r()*7,2+r()*3,i%3?'#c8cede':'#dfe4f0')}
 const peak=big=>once('peak'+big,()=>sprite(big*2+1,big+4,R=>{for(let y=0;y<big+4;y++){const k=Math.round(y*big/(big+3));R(big-k,y,k*2+1,1,'#6c6896');R(big+1,y,k,1,'#46426c');if(y<big*.6)R(big-k,y,k*2+1-(y%2),1,y<big*.45?'#f4f6fd':'#c4cde8')}},'#241c30'));
 const peaks=[];for(let i=0;i<64;i++)peaks.push([140+r()*620,105+r()*130,7+i*5%8]);
 peaks.sort((a,b)=>a[1]-b[1]).forEach(([x,y,s])=>{if(Math.abs(x-478)>22)put(peak(s),x,y+14)});
 const trees=[];for(let i=0;i<460;i++){const x=125+r()*345,y=322+r()*278;if(is(Math.round(px(x)),Math.round(py(y))))trees.push([x,y,i%3])}
 const kinds=[tPine('#24504c','#193a40','#3a7066'),tPine('#1c3f46','#132e3a','#2f5c5c'),tPine('#2c5a48','#1f4038','#4a7c5c')];
 trees.sort((a,b)=>a[1]-b[1]).forEach(([x,y,k])=>put(kinds[k],x,y+12));
 // fen
 for(let i=0;i<40;i++){const x=450+i*31%125,y=590+i*17%70;if(i%3===0)disc(R,px(x),py(y)+2,6,2,'#4a7080');R(px(x),py(y)-4,1,5,'#4a5a30');R(px(x)+3,py(y)-2,1,4,'#4a5a30');R(px(x),py(y)-5,1,2,'#8a6a3a')}
 // the river
 const q=(t,a,b,c,d)=>(1-t)**3*a+3*(1-t)**2*t*b+3*(1-t)*t*t*c+t**3*d;
 const bends=[[430,180,470,290,330,340,390,420],[390,420,450,500,420,480,398,505],[398,505,376,530,520,540,610,520],[610,520,700,500,700,560,690,500]];
 for(const [c2,s] of [['#2c4a66',4],['#4a80b0',2]])for(const [a,b,cc,d,e,f,gg,hh] of bends)for(let t=0;t<=1;t+=.012)R(px(q(t,a,cc,e,gg))-s/2,py(q(t,b,d,f,hh))-s/2,s,s,c2);
 // ruins of Vhal and the Nameless Spire
 const stone='#b4aec4',shade='#6a6488';
 const block=(x,y,a,b)=>{R(px(x)-1,py(y)-1,a/2+2,b/2+2,'#241c30');R(px(x),py(y),a/2,b/2,stone);R(px(x)+a/2-2,py(y),2,b/2,shade)};
 [560,578,596,614,632].forEach((x,i)=>{block(x,396+(i===3?14:0),7,i===3?12:28);if(i!==3)block(x-4,390,i===2?14:22,7)});
 block(696,328,12,26);block(716,318,12,36);block(734,340,10,14);block(704,348,44,9);
 block(862,120,10,50);block(866,106,4,16);R(px(868),py(116),1,2,'#c9a0ff');
 // ship and serpent out at sea
 put(stamp(['....m....','...wm....','..wwmww..','.wwwmwww.','....m....','hhhhhhhhh','.hhhhhhh.'],{m:'#3a2420',w:'#e8dcc0',h:'#8a5230'}),960,440);
 put(stamp(['..........gg....','.........gggg...','..gg.....gg.....','.gggg....gg..gg.','gg..gg..gg..gggg','g....gggg..gg..g'],{g:'#3f8078'}),60,720);
 return c;
}
// fog over everything you have not reached
function paintMap(places,state){
 const base=once('land-map',paintLand),known=places.filter(p=>state(p)==='known');
 return once('map'+known.map(p=>p.id),()=>{
  const c=mk(base.width,base.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(base,0,0);
  const im=g.getImageData(0,0,c.width,c.height),d=im.data;
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){
   let near=9;const X=x*2+MAP_X,Y=y*2+MAP_Y;
   for(const p of known){const v=Math.hypot(X-p.x,Y-p.y)/(p.id==='home'?125:88);if(v<near)near=v}
   const k=near<.72?0:near<1?((x+y)%2?.72:0):.72;
   if(k){const i=(y*c.width+x)*4;d[i]+=(30-d[i])*k;d[i+1]+=(24-d[i+1])*k;d[i+2]+=(50-d[i+2])*k}
  }
  g.putImageData(im,0,0);return c;
 });
}
const REGIONS=[[470,105,'THE HOARFANGS'],[235,625,'THE MOSSDEEP'],[720,285,'VHAL'],[830,750,'SALT CROWNS']];
// view: {x, y, w} in world units. Labels are drawn at screen size so they stay readable.
function drawMap(cv,view,places,state,picked,movers=[],work=false){
 const dpr=window.devicePixelRatio||1,cw=Math.round(cv.clientWidth*dpr),ch=Math.round(cw*.76);
 if(!cw)return;
 if(cv.width!==cw||cv.height!==ch){cv.width=cw;cv.height=ch}
 const g=cv.getContext('2d'),k=cw/view.w,X=x=>(x-view.x)*k,Y=y=>(y-view.y)*k;
 g.imageSmoothingEnabled=false;g.fillStyle='#1c2038';g.fillRect(0,0,cw,ch);
 g.drawImage(paintMap(places,state),X(MAP_X),Y(MAP_Y),MAP_W*k,MAP_H*k);
 const taken=[];
 const text=(t,x,y,size,color)=>{g.font=`${size*dpr}px Pixel,monospace`;g.textAlign='center';g.textBaseline='top';
  const half=g.measureText(t).width/2+2*dpr,box=[x-half,y,x+half,y+size*dpr];
  if(taken.some(([a,b,c,d])=>box[0]<c&&box[2]>a&&box[1]<d&&box[3]>b))return;
  taken.push(box);g.lineWidth=3*dpr;g.lineJoin='miter';g.strokeStyle='#150c1a';g.strokeText(t,x,y);g.fillStyle=color;g.fillText(t,x,y)};
 const names=[];
 const u=Math.max(1,Math.round(2*dpr)),marker=(x,y,rows,colors)=>{const s=stamp(rows,colors);g.drawImage(s,Math.round(x-s.width*u/2),Math.round(y-s.height*u/2),s.width*u,s.height*u)};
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
 for(const t of movers){const x=X(t.x),y=Y(t.y);marker(x,y,['.ooo.','owwwo','oweeo','.oeo.','oeeeo','.o.o.'],ink);names.push([-1,t.n,x,y+7*dpr])}
 names.sort((a,b)=>a[0]-b[0]).forEach(([,n,x,y])=>text(n,x,y,17,'#fff2cf'));
 for(const [x,y,t] of REGIONS)text(t,X(x),Y(y),19,'#c8bce0');
}
