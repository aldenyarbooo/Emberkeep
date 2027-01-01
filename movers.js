// Everything that moves on the map, drawn on a clear sheet over it so the land need not be repainted:
// you and your villagers, carts and walkers on the roads, and folk going about the other towns.
const mapMovers=(()=>{
 const WHO={hero:'#e8642a',kestra:'#8a9a3a',orrin:'#4a6ac0',brannoc:'#a03a4a'},CLOTH=['#8a5a3a','#5a7a8a','#7a6a9a','#9a7a3a','#6a8a5a','#a0604a'];
 let ways=null;
 const measure=pts=>{const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return{pts,d,len:d[d.length-1]}};
 const along_=(w,s)=>{let a=0,b=w.d.length-1;while(b-a>1){const m=(a+b)>>1;if(w.d[m]<s)a=m;else b=m}const f=(s-w.d[a])/((w.d[b]-w.d[a])||1),p=w.pts[a],q=w.pts[b];return[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f,q[0]-p[0]]};
 const person=(g,x,y,u,coat,step,mine)=>{const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+(a-2)*u,y+(b-6)*u,w*u,h*u)};
  if(mine){R(0,-1,5,6,'#150c1a');R(1,5,3,2,'#150c1a')}
  R(1,0,3,2,'#f0b890');R(1,-.5+0,3,1,'#3a2418');R(1,2,3,3,coat);R(step?1:0+1,5,1,1,'#2a1a14');R(step?2:3,5,1,1,'#2a1a14')};
 const cart=(g,x,y,u,left,step,load)=>{const R=(a,b,w,h,c)=>{g.fillStyle=c;g.fillRect(x+(left?6-a-w:a-6)*u,y+(b-6)*u,w*u,h*u)};
  R(0,1,7,3,'#150c1a');R(1,2,5,2,'#a8743c');R(1,0,4,2,load);R(1,4,2,2,'#2a1a14');R(5,4,2,2,'#2a1a14');R(7,3,2,1,'#5a3a24');
  R(8,1,4,3,'#6a4430');R(11,0,2,2,'#6a4430');R(step?8:9,4,1,2,'#2a1a14');R(step?11:10,4,1,2,'#2a1a14')};
 function draw(){
  const c=$('#mapc'),top=$('#mapm');if(!c||!top||!c.clientWidth)return;
  const dpr=performance.now()-drawMap.moved<170?1:Math.min(2,window.devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight,cw=Math.round(w*dpr),ch=Math.round(h*dpr);
  if(top.width!==cw||top.height!==ch){top.width=cw;top.height=ch}
  Object.assign(top.style,{left:c.offsetLeft+'px',top:c.offsetTop+'px',width:w+'px',height:h+'px'});
  const g=top.getContext('2d');g.clearRect(0,0,cw,ch);
  const k=cw/map.w,now=calm.matches?0:Date.now()/1000;
  const put=(wx,wy,m=20)=>{const x=(wx-map.x)*k,y=(wy-map.y)*k;return x>-m*dpr&&y>-m*dpr&&x<cw+m*dpr&&y<ch+m*dpr?[Math.round(x),Math.round(y)]:null};
  const size=(tall,least)=>Math.max(least,Math.round(k*tall/7));
  if(map.w<=1400){
   const world=drawMap.life();
   if(world){
    ways=ways||world.routes.map(measure);
    const u=size(3.6,1),step=Math.floor(now*1.5)&1;
    ways.forEach((way,n)=>{const many=Math.ceil(way.len/230);
     for(let i=0;i<many;i++){const isCart=(i+n)%3===0,speed=isCart?1.8:1.2+(i%3)*.2,s=(now*speed+hash('way'+n+':'+i)%100000/100000*way.len*2)%(way.len*2),back=s>way.len,[x,y,dx]=along_(way,back?way.len*2-s:s),p=put(x,y+(back?1.6:-.4));
      if(!p)continue;if(isCart)cart(g,p[0],p[1],u,back?dx>0:dx<0,step,CLOTH[(i+n)%6]);else person(g,p[0],p[1],u,CLOTH[(i*3+n)%6],step)}});
    world.towns.forEach(([tx,ty,rad],n)=>{if(!put(tx,ty,rad*4*k/dpr))return;
     for(let i=0;i<6;i++){const a=now*(.017+(i%3)*.007)*(i%2?1:-1)+i*2.1+n,r=rad*(.35+(i%4)*.3),fx=tx+Math.cos(a)*r*1.4+Math.sin(a*2.3+i)*4,fy=ty+Math.sin(a)*r*.8+Math.cos(a*1.7)*3,p=put(fx,fy);
      if(!p||!world.at(fx,fy)||!world.at(fx-4,fy)||!world.at(fx+4,fy))continue;if(i===0)cart(g,p[0],p[1],u,(Math.sin(a)>0)===(i%2===1),step,CLOTH[n%6]);else person(g,p[0],p[1],u,CLOTH[(i+n)%6],(step+i)&1)}});
   }
  }
  // you and yours: out on a quest, or about the camp
  const home=PLACES[0],trips=travellers(),names=[],u=size(5,dpr);
  trips.forEach(t=>names.push([t.x,t.y,t.n,Object.keys(NAMES).find(id=>NAMES[id]===t.n),t.walking!==false]));
  people().filter(id=>!S.dead[id]&&!trips.some(t=>t.n===NAMES[id])).forEach((id,i)=>{const a=now*.04*(i%2?-1:1)+i*1.7;names.push([home.x+(i%2?-1:1)*(15+(i>>1)*9)+Math.cos(a*2)*4,home.y-7+(i>>1)*3+Math.sin(a*3)*3,NAMES[id],id,!busy(id)||Date.now()>=busy(id).t1])});
  for(const [wx,wy,name,id,walking] of names){if(map.w>2400&&!trips.some(t=>t.n===name))continue;const p=put(wx,wy);if(!p)continue;
   person(g,p[0],p[1],u,WHO[id]||'#e8642a',walking&&(Math.floor(now*1.5)&1),true);
   if(map.w<=420||trips.some(t=>t.n===name)){g.font=`${11*dpr}px Pixel,monospace`;g.textAlign='center';g.textBaseline='bottom';g.lineWidth=3*dpr;g.strokeStyle='#150c1a';g.fillStyle='#ffd24a';g.strokeText(name,p[0],p[1]-7*u);g.fillText(name,p[0],p[1]-7*u)}}
 }
 setInterval(()=>{const c=$('#mapc');if(!c||document.hidden||calm.matches)return;const r=c.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)draw()},100);
 return draw;
})();
