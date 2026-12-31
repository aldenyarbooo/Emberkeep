// Pixel art, all drawn in code so it works offline: sprites, the character, buildings, icons and frames.
const SKINS=['#f6d3b8','#e0ac85','#c08560','#8d5a3b','#5c3a27'];
const HAIRS=['#1d1712','#5a3620','#a8652e','#d8b26a','#c9c4bd'];
const EYES=['#35d08a','#ffb63a','#4ab8ff','#d070ff'];
const STYLES=['Short','Long','Tied'];
const SKIN_SHADE=['#c99a82','#b07c5c','#8a543e','#5e382e','#3c2418'];
const HAIR_LIGHT=['#4c3a44','#9a6238','#e08a48','#ffe39a','#ffffff'];
const HAIR_DARK=['#0e0a10','#341e14','#6a3618','#9a743c','#8a86a0'];
const hours=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};

// ---------- drawing helpers ----------
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const pen=g=>(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const disc=(R,cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const s=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.4)*(ry+.4)))));R(cx-s,cy+y,s*2+1,1,c)}};
const rnd=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const memo={},once=(k,f)=>memo[k]||(memo[k]=f());
// draw a sprite, then give it a one pixel dark outline
function sprite(w,h,draw,line='#24161f'){
 const c=mk(w+2,h+2),g=c.getContext('2d',{willReadFrequently:true});g.translate(1,1);draw(pen(g));g.setTransform(1,0,0,1,0,0);
 const W2=w+2,d=g.getImageData(0,0,W2,h+2).data,solid=(x,y)=>x>=0&&y>=0&&x<W2&&y<h+2&&d[(y*W2+x)*4+3]>200,edge=[];
 for(let y=0;y<h+2;y++)for(let x=0;x<W2;x++)if(!solid(x,y)&&(solid(x-1,y)||solid(x+1,y)||solid(x,y-1)||solid(x,y+1)))edge.push([x,y]);
 g.fillStyle=line;edge.forEach(([x,y])=>g.fillRect(x,y,1,1));return c;
}
const url=c=>c.toDataURL();
function scaled(src,k){const c=mk(src.width*k,src.height*k),g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(src,0,0,c.width,c.height);return c}

// ---------- character ----------
function heroOpts(h,eq,cloak){
 const s=h.skin??1,a=h.hair??1;
 return{skin:SKINS[s]||SKINS[1],sd:SKIN_SHADE[s]||SKIN_SHADE[1],hair:HAIRS[a]||HAIRS[1],hl:HAIR_LIGHT[a]||HAIR_LIGHT[1],hd:HAIR_DARK[a]||HAIR_DARK[1],
  iris:EYES[h.eyes||0],style:['short','long','tied'][h.style]||'short',armor:eq.armor,weapon:eq.weapon,cloak,hat:h.hat!==false};
}
function hero(o,br=0){return once('hero'+br+JSON.stringify(o),()=>{
 const {skin,sd,hair,hl,hd,iris}=o,a=o.armor||'clothes';
 const A={clothes:['#2f5f7a','#1e3d55','#5aa0b8'],leather:['#6e3f2a','#43241c','#a86a3c'],mail:['#7b869c','#475068','#c4cede'],plate:['#3c3a58','#232138','#8d8ab8'],bark:['#4c6a34','#2e4420','#8ab85a']}[a]||['#2f5f7a','#1e3d55','#5aa0b8'];
 const C={moss:['#3f7048','#24452f','#6aa060'],crimson:['#a3243a','#5e1228','#d8485a'],midnight:['#3a3a98','#201f5c','#6a6ad0'],gold:['#c98a24','#7d5210','#ffcf4a'],snow:['#b8c4e0','#7884ac','#f4f7ff'],lamp:['#2f8f8a','#155450','#66d8c8']}[o.cloak]||['#3f7048','#24452f','#6aa060'];
 return sprite(30,27,R=>{
  const b=(x,y,w,h,c)=>R(x,y+br,w,h,c),p=(c,...xy)=>xy.forEach(([x,y])=>b(x,y,1,1,c)),gold='#ffcf4a';
  const line=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)b(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
  // tattered cloak
  b(8,15,5,4,C[0]);b(6,17,6,4,C[0]);b(4,19,8,3,C[0]);b(3,21,8,2,C[0]);p(C[0],[2,23],[3,23],[5,23],[6,23],[6,24],[9,23]);p(C[1],[5,21],[6,20],[7,19],[8,18],[4,22],[8,21],[8,22]);line(8,15,3,21,C[2]);
  R(11,22,3,2,'#2e2740');R(15,22,3,2,'#3d3454');R(10,24,4,2,'#241820');R(15,24,5,2,'#4a2e28');R(20,25,1,1,'#4a2e28');R(15,24,4,1,'#7a5040');
  // torso: broad shoulders, narrow waist
  b(10,16,10,2,A[0]);b(11,18,8,2,A[0]);b(12,20,6,2,A[0]);b(10,16,2,4,A[1]);b(17,16,2,3,A[2]);b(12,21,6,1,'#2a1a14');b(16,21,2,1,gold);
  if(a==='mail')for(let y=17;y<21;y++)for(let x=12+y%2;x<18;x+=2)b(x,y,1,1,A[2]);
  if(a==='leather'){line(12,16,17,20,A[1]);p(gold,[13,17],[16,19]);b(9,16,4,2,A[2]);p(A[2],[8,15])}
  if(a==='clothes'){line(13,16,15,19,A[2]);line(17,16,15,19,A[2]);p(gold,[15,20])}
  if(a==='plate'){b(14,17,3,3,'#6a3ad0');p('#c9a0ff',[15,18]);b(11,16,9,1,gold)}
  if(a==='bark'){line(12,16,14,21,A[2]);line(18,16,15,20,A[2]);p('#d8ff9a',[13,18],[17,17]);b(8,15,3,2,A[2]);p(A[2],[7,14],[18,15])}
  // face with a pointed chin and pointed ear
  b(11,8,9,6,skin);b(12,14,8,1,skin);b(13,15,5,1,skin);b(11,8,2,6,sd);p(sd,[12,14],[13,15],[18,15]);
  p(skin,[10,11],[9,10],[10,12],[8,9]);p(sd,[10,10]);
  // narrow slanted eyes
  p('#1a0f1c',[13,10],[14,10],[15,11],[19,10],[18,11],[14,11]);p('#fff',[14,12],[18,12]);p(iris,[15,12],[19,12]);p('#1a0f1c',[13,11],[15,13]);p('#8a4a40',[16,14],[17,14]);
  // jagged hair
  b(9,6,11,3,hair);b(10,5,9,1,hair);b(7,8,4,6,hair);b(12,9,2,1,hair);p(hair,[8,5],[9,4],[10,4],[12,4],[13,3],[14,2],[14,4],[17,4],[18,3],[20,6],[21,5],[20,9],[19,8],[11,9],[11,10],[11,11],[6,9],[5,8],[6,12],[5,13],[4,14],[7,14],[8,15],[16,9],[17,10]);
  p(hl,[11,5],[12,5],[13,4],[14,3],[16,5],[17,5],[18,4],[9,7],[10,6],[21,5]);p(hd,[8,11],[8,12],[9,13],[7,13],[10,8]);
  if(o.style==='long'){b(6,12,4,8,hair);p(hair,[5,19],[5,20],[8,20],[8,21],[4,17]);line(8,12,6,18,hl)}
  if(o.style==='tied'){line(8,7,2,11,hair,3);p(hair,[1,13],[2,14],[4,13]);p(gold,[8,7],[8,8]);line(6,8,3,10,hl)}
  if(a==='leather'&&o.hat){b(9,5,11,3,C[0]);b(10,4,8,1,C[0]);b(7,7,4,9,C[0]);p(C[0],[9,3],[8,3],[7,2],[11,3],[12,3],[20,8],[6,9],[6,10]);b(11,8,9,1,C[1]);b(10,9,1,6,C[1]);line(9,5,17,4,C[2])}
  if(a==='plate'&&o.hat){b(9,5,11,4,A[0]);b(10,4,9,1,A[0]);b(7,7,4,8,A[1]);b(9,8,12,1,gold);b(19,9,2,2,A[0]);b(12,9,1,5,A[0]);line(9,5,18,5,A[2]);
   line(9,6,5,2,'#e8e0d0',2);p('#fff',[4,1]);line(19,6,22,2,'#e8e0d0',2);p('#fff',[23,1]);p('#c9a0ff',[15,6],[15,5])}
  if(a==='plate'){b(7,15,5,3,A[0]);p(A[2],[7,15],[8,15],[9,15]);p('#e8e0d0',[6,14],[5,13])}
  // weapon arm
  b(12,17,4,3,a==='plate'?A[0]:A[1]);if(a==='plate')p(gold,[12,17],[13,17],[14,17],[15,17]);b(15,19,3,3,skin);p(sd,[15,21],[16,21]);
  const w=o.weapon;
  if(w==='sword'||w==='rootblade'){const g=w==='sword'?['#8ef0ff','#3aa8d8']:['#b7ff8a','#3fae5a'];line(19,18,27,10,g[0],2);line(20,19,28,11,g[1]);p('#fff',[28,9],[27,10]);line(17,16,21,22,gold);line(13,23,16,21,'#5a2f1c',2);p(w==='sword'?'#ff5a6a':'#d8ff9a',[12,24])}
  if(w==='knife'){line(19,19,24,14,'#e8eef8',2);p('#fff',[25,13]);line(20,20,23,17,'#8b96aa');line(17,17,20,22,gold);line(15,22,16,21,'#5a2f1c',2)}
  if(w==='bow'||w==='frostbow'){const ice=w==='frostbow',wd=ice?'#4ab8e8':'#8a4a2a',st=ice?'#d0fbff':'#f4efe2';[[20,8],[22,9],[23,10],[22,12],[23,14],[24,16],[23,22],[22,24],[20,26]].forEach(([x,y])=>b(x,y,2,2,wd));line(24,17,24,21,wd,2);line(20,9,18,20,st);line(18,20,20,26,st);p(ice?'#fff':gold,[20,7],[19,7],[25,19],[26,19],[20,27],[19,27])}
  if(w==='spear'){line(7,26,24,9,'#6a3c24',2);line(23,9,28,3,'#8ef0ff',2);p('#8ef0ff',[24,6],[25,5],[27,8],[26,8]);p('#fff',[28,2],[27,3]);line(21,10,24,13,gold);p('#d8485a',[21,13],[21,14],[20,15])}
  if(w==='glaive'){line(8,26,23,10,'#4a2a40',2);[[22,9],[23,7],[24,5],[25,3],[25,1]].forEach(([x,y])=>b(x,y,3,3,'#d8e8ff'));p('#fff',[27,1],[27,2],[28,3],[27,5]);p('#8ea8d8',[23,10],[24,9],[25,7]);line(21,9,24,12,gold);p('#c9a0ff',[21,13],[20,14])}
  if(w==='axe'){line(13,25,24,9,'#6a3c24',2);b(20,7,4,3,'#c4cede');b(18,5,5,3,'#c4cede');b(19,3,2,2,'#c4cede');p('#fff',[18,4],[19,3],[17,6]);p('#7b869c',[22,10],[23,10],[18,8]);b(24,9,3,4,'#7b869c');p('#c4cede',[25,13],[26,12],[27,11]);p(gold,[22,9],[23,8])}
 },'#150c1a');
})}

// ---------- buildings ----------
// swooping roof that flares at the eaves, with a finial
function spireRoof(R,cx,top,bot,half,c,lean=0){
 for(let y=top;y<=bot;y++){const u=(y-top)/(bot-top),w=Math.round(half*Math.pow(u,1.35)),x=Math.round(cx+lean*Math.pow(1-u,2.5));R(x-w,y,w*2+1,1,c[0]);R(x,y,w+1,1,c[1]);if((y-top)%3===2)R(x-w,y,w*2+1,1,c[1]);if(w>1){R(x-w,y,1,1,c[2])}}
 R(cx+lean,top-3,1,3,'#d8b25a');R(cx-half-1,bot,2,2,c[2]);R(cx+half,bot,2,2,c[1]);
}
const timber=(R,x,y,w,h)=>{R(x,y,w,h,'#8d7d78');R(x,y,w,1,'#3a2420');R(x,y+h-3,w,3,'#54505e');for(let i=x;i<x+w;i+=Math.max(5,Math.floor((w-1)/3))){R(i,y,1,h-3,'#3a2420')}R(x+w-1,y,1,h-3,'#3a2420');R(x,y+Math.floor(h/2),w,1,'#3a2420')};
const windows=(c,list)=>{const R=pen(c.getContext('2d'));list.forEach(([x,y,w,h,col])=>{R(x,y,w+2,h+2,'#24161f');R(x+1,y+1,w,h,col||'#c98a3a')});c.win=list;return c};
const tavern=()=>once('tavern',()=>windows(sprite(46,42,R=>{
 timber(R,6,21,28,20);timber(R,32,25,11,16);spireRoof(R,20,3,23,18,['#7a2f46','#541c34','#b0506a']);spireRoof(R,37,9,27,8,['#45366a','#2c2250','#7460a0']);
 R(9,4,4,11,'#5a5664');R(8,3,6,2,'#88849a');R(17,31,7,10,'#2a1612');R(18,29,5,2,'#2a1612');R(18,31,5,9,'#6a3c24');R(22,35,1,1,'#ffcf4a');
 R(1,26,6,1,'#3a2420');R(1,27,1,2,'#3a2420');R(0,29,7,7,'#6a3c24');R(1,30,4,5,'#ffcf4a');R(1,30,4,1,'#fff4d0');R(5,31,1,2,'#ffcf4a');R(17,19,6,2,'#3a2420')}),[[8,32,4,4],[27,32,4,4],[17,14,4,4],[36,31,3,4]]));
const hall=()=>once('hall',()=>windows(sprite(34,32,R=>{
 timber(R,6,19,22,12);for(let y=5;y<=24;y++){const w=Math.round((y-5)*.82);R(17-w,y,w*2+1,1,'#2f5248');R(17,y,w+1,1,'#20383a');if(y%3===0)R(17-w,y,w*2+1,1,'#20383a')}
 for(let i=0;i<21;i++){R(17-i*.82,4+i,2,2,'#8a5c3e');R(16+i*.82,4+i,2,2,'#5f3d29')}for(let i=0;i<4;i++){R(14-i,3-i*.6,1,2,'#d8c8a0');R(19+i,3-i*.6,1,2,'#d8c8a0')}
 R(14,23,6,8,'#2a1612');R(15,24,4,7,'#54301e');R(15,13,4,4,'#d8c8a0');R(16,17,2,2,'#d8c8a0')}),[[8,24,3,3],[23,24,3,3]]));
const witch=()=>once('witch',()=>windows(sprite(30,38,R=>{
 timber(R,7,25,16,12);spireRoof(R,15,4,27,13,['#553a80','#38245c','#8c6ab8'],9);R(23,13,3,9,'#5a5664');R(22,12,5,2,'#88849a');
 R(11,29,5,8,'#2a1612');R(12,30,3,7,'#3c5a34');R(0,31,7,5,'#2c2a38');R(1,30,5,1,'#7dff9a');R(2,28,1,1,'#7dff9a');R(1,36,1,1,'#2c2a38');R(5,36,1,1,'#2c2a38');R(25,27,1,9,'#c9b27a');R(24,29,3,3,'#5f8a48')}),[[17,29,3,3,'#6ae890'],[13,18,3,3,'#6ae890']]));
const forge=()=>once('forge',()=>windows(sprite(36,32,R=>{
 R(4,17,28,14,'#57546a');for(let y=19;y<31;y+=4)for(let x=4+(y%8?3:0);x<30;x+=7){R(x,y,5,1,'#77748c');R(x+5,y,1,3,'#3c3a50')}
 for(let y=8;y<=19;y++){const w=Math.min(17,7+(y-8));R(18-w,y,w*2,1,y%3?'#34374e':'#22243a')}R(10,7,17,2,'#6a6e8c');[8,17,26].forEach(x=>{R(x,4,1,3,'#9aa0bc')});
 R(27,0,5,16,'#4a475c');R(26,0,7,2,'#77748c');R(13,21,10,10,'#1c0e10');R(14,19,8,2,'#1c0e10');R(1,27,6,2,'#20202c');R(2,29,4,2,'#20202c');R(0,26,3,1,'#77748c')}),[[14,23,6,6,'#ff7a28'],[6,22,3,3]]));
const mtower=()=>once('mtower',()=>windows(sprite(22,54,R=>{
 for(let y=17;y<53;y++){const w=5+Math.floor((y-17)/12);R(11-w,y,w*2,1,'#6a6780');R(11,y,w,1,'#4c4964');if(y%4===0)R(11-w,y,w*2,1,'#3c3a50');else if((y+(y>>2)*3)%5===0)R(8,y,2,1,'#8a87a0')}
 R(2,17,18,4,'#57546a');R(2,17,18,1,'#8a87a0');for(let x=3;x<20;x+=4)R(x,21,2,2,'#3c3a50');spireRoof(R,11,4,17,10,['#2f4a86','#1e2f60','#5a7ac0']);R(9,45,5,8,'#2a1612');R(10,44,3,1,'#2a1612');R(16,25,5,11,'#a3243a');R(17,36,1,2,'#a3243a');R(19,36,1,2,'#a3243a');R(17,28,3,3,'#ffcf4a');R(10,0,3,3,'#8ef0ff')}),[[9,27,3,4],[9,37,3,3,'#8ef0ff']]));
const bazaar=()=>once('bazaar',()=>windows(sprite(24,20,R=>{R(2,9,1,11,'#3a2420');R(21,9,1,11,'#3a2420');R(3,13,18,6,'#54301e');R(3,13,18,1,'#8a5c3e');spireRoof(R,12,3,10,11,['#6a3470','#451e52','#a060a8']);for(let x=2;x<23;x+=4){R(x,10,3,2,'#d8b25a')}[[5,'#7dff9a'],[9,'#ff6a8a'],[13,'#8ef0ff'],[17,'#ffcf4a']].forEach(([x,c])=>{R(x,15,2,3,c);R(x,14,1,1,'#eee')})}),[[20,14,1,2]]));
const fwell=()=>once('well',()=>sprite(13,14,R=>{disc(R,6,9,6,3,'#6a6780');disc(R,6,8,4,2,'#3ac8e8');R(5,8,2,1,'#d0fbff');R(1,1,1,8,'#3a2420');R(11,1,1,8,'#3a2420');R(0,0,13,2,'#45366a')}));
const ftent=c=>once('tent'+c,()=>sprite(17,16,R=>{for(let y=0;y<13;y++){const s=Math.round(Math.pow(y/12,1.2)*8);R(8-s,y+3,s*2+1,1,c[0]);R(8,y+3,s+1,1,c[1])}for(let y=8;y<13;y++){const s=Math.round((y-8)*.8);R(8-s,y+3,s*2+1,1,'#1c0e18')}R(8,0,1,4,'#3a2420');R(9,0,5,3,'#a3243a')}));
const fOak=()=>once('oak',()=>sprite(48,52,R=>{R(19,28,11,20,'#4a3038');R(25,28,5,20,'#32202c');R(10,47,11,3,'#4a3038');R(28,46,13,4,'#32202c');R(14,26,8,4,'#4a3038');R(28,24,9,4,'#32202c');[[13,20,12,9],[35,19,12,10],[24,9,14,9],[24,24,17,8]].forEach(([x,y,a,b])=>disc(R,x,y,a,b,'#183c3c'));[[12,18,8,6],[34,16,9,6],[22,7,10,6],[24,21,10,5]].forEach(([x,y,a,b])=>disc(R,x,y,a,b,'#28585a'));const r=rnd(4);for(let i=0;i<70;i++)R(5+r()*37,3+r()*25,2,1,i%5?'#3f8078':'#7ad0b0');R(23,34,3,8,'#8ef0ff');R(22,36,5,1,'#8ef0ff');R(24,43,1,2,'#8ef0ff')}));
const wallBlock=()=>once('wall',()=>sprite(5,8,R=>{R(0,1,5,7,'#6a6780');R(3,1,2,7,'#4c4964');R(0,3,5,1,'#3c3a50');R(0,6,5,1,'#3c3a50');R(0,0,2,1,'#8a87a0');R(3,0,2,1,'#8a87a0')}));
const tPine=(c,d,l)=>once('pine'+c,()=>sprite(9,14,R=>{R(4,11,2,3,'#3a2830');for(const [top,rows,max] of [[0,5,2],[3,5,3],[6,6,4]])for(let i=0;i<rows;i++){const s=Math.round(i*max/(rows-1));R(4-s,top+i,s*2+1,1,c);R(5,top+i,s,1,d);if(i===2)R(4-s,top+i,2,1,l)}},'#101c24'));
const tPile=()=>once('pile',()=>sprite(10,6,R=>{[[0,3],[4,3],[2,0]].forEach(([x,y])=>{R(x,y,4,3,'#7a4f33');R(x+1,y+1,2,1,'#d9ab74')})}));

const shrine=()=>once('shrine',()=>windows(sprite(18,22,R=>{R(3,18,12,3,'#57546a');R(4,11,10,8,'#6a6780');R(10,11,4,8,'#4c4964');spireRoof(R,9,3,11,8,['#2f6a5a','#1e463c','#6ab89a']);R(2,13,1,8,'#3a2420');R(15,13,1,8,'#3a2420');R(1,12,3,3,'#8ef0ff');R(14,12,3,3,'#8ef0ff')}),[[7,13,2,4,'#8ef0ff']]));
const archive=()=>once('archive',()=>windows(sprite(30,30,R=>{R(3,14,24,15,'#8a87a0');R(16,14,11,15,'#6a6780');for(let x=4;x<27;x+=5){R(x,14,2,14,'#b4aec4')}R(2,28,26,2,'#4c4964');spireRoof(R,15,3,14,13,['#7a5a30','#54401e','#c29a52']);R(12,20,6,9,'#2a1612');R(13,19,4,1,'#2a1612');R(14,9,3,3,'#fff0a0');for(let y=16;y<26;y+=3){R(6,y,3,1,'#3c3a50');R(21,y,3,1,'#3c3a50')}}),[[6,17,2,3],[21,17,2,3]]));

// ---------- icons for the shop and the town ----------
const WOOD='#8a5230',STEEL='#c4cede',SHINE='#ffffff',GOLD='#ffcf4a';
function itemArt(id){return once('icon'+id,()=>{
 const cl={moss:['#3f7048','#24452f','#6aa060'],crimson:['#a3243a','#5e1228','#d8485a'],midnight:['#3a3a98','#201f5c','#6a6ad0'],gold:['#c98a24','#7d5210','#ffcf4a'],snow:['#b8c4e0','#7884ac','#f4f7ff'],lamp:['#2f8f8a','#155450','#66d8c8']}[id];
 return sprite(14,14,R=>{
  const line=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
  const blade=(c,d)=>{line(5,7,11,1,c,2);line(6,8,12,2,d);R(12,0,1,1,SHINE);line(3,5,8,10,GOLD);line(2,10,4,8,WOOD,2);R(1,12,2,2,GOLD)};
  const torso=(c,d,l)=>{R(3,1,8,12,c);R(0,2,3,6,c);R(11,2,3,6,d);R(9,3,2,10,d);R(5,1,4,2,'#1c1018');R(3,1,2,12,l)};
  if(id==='knife'){line(5,8,10,3,STEEL,2);R(11,2,1,1,SHINE);line(4,7,7,10,GOLD);line(2,10,4,8,WOOD,2)}
  if(id==='sword')blade('#8ef0ff','#3aa8d8');
  if(id==='rootblade')blade('#b7ff8a','#3fae5a');
  if(id==='bow'||id==='frostbow'){const c=id==='bow'?WOOD:'#4ab8e8';[[2,1],[4,1],[6,2],[8,3],[9,4],[10,6],[11,8],[11,10]].forEach(([x,y])=>R(x,y,2,2,c));line(2,2,12,12,'#f4efe2');R(1,0,2,2,GOLD);R(11,12,2,2,GOLD)}
  if(id==='spear'){line(1,12,9,4,WOOD,2);line(8,4,11,1,'#8ef0ff',2);R(9,0,4,3,'#8ef0ff');R(12,0,1,1,SHINE);line(7,3,10,6,GOLD);R(7,6,1,3,'#d8485a')}
  if(id==='glaive'){line(1,12,8,5,'#4a2a40',2);[[7,4],[8,3],[9,2],[10,1],[10,0]].forEach(([x,y])=>R(x,y,3,3,'#d8e8ff'));R(12,1,1,3,SHINE);line(6,4,9,7,GOLD)}
  if(id==='lock'){[[4,2,6,2],[9,3,2,4],[7,6,3,2],[6,8,2,2],[6,11,2,2],[3,3,2,2]].forEach(([x,y,w,h])=>R(x,y,w,h,'#8a80a0'))}
  if(id==='axe'){line(2,12,10,3,WOOD,2);R(6,1,5,4,STEEL);R(4,2,3,5,STEEL);R(3,3,1,3,SHINE);R(10,5,3,3,'#7b869c');R(6,1,4,1,SHINE)}
  if(id==='clothes'){torso('#2f5f7a','#1e3d55','#5aa0b8');R(3,9,8,2,'#2a1a14');R(8,9,2,2,GOLD)}
  if(id==='leather'){torso('#6e3f2a','#43241c','#a86a3c');line(4,3,9,10,'#43241c',2);R(5,4,1,1,GOLD);R(8,8,1,1,GOLD);R(3,10,8,1,'#2a1a14')}
  if(id==='mail'){torso('#7b869c','#475068','#c4cede');for(let y=4;y<12;y++)for(let x=5+y%2;x<11;x+=2)R(x,y,1,1,'#c4cede')}
  if(id==='plate'){torso('#3c3a58','#232138','#8d8ab8');R(0,1,4,3,'#8d8ab8');R(10,1,4,3,'#3c3a58');R(5,5,4,4,'#6a3ad0');R(6,6,2,2,'#c9a0ff');R(3,10,8,1,GOLD)}
  if(id==='bark'){torso('#4c6a34','#2e4420','#8ab85a');line(5,3,6,11,'#8ab85a');line(9,3,7,10,'#8ab85a');R(5,6,1,1,'#d8ff9a');R(8,4,1,1,'#d8ff9a')}
  if(cl){for(let y=1;y<13;y++){const w=Math.round(2+y*.42);R(7-w,y,w*2,1,cl[0]);R(7+w-2,y,2,1,cl[1]);R(7-w,y,1,1,cl[2])}R(3,13,2,1,cl[0]);R(8,13,2,1,cl[0]);line(5,3,4,12,cl[1]);line(9,4,10,11,cl[1]);R(4,0,6,2,cl[2]);R(6,1,2,2,GOLD)}
 },'#150c1a');
})}
function buildingArt(id){
 if(id==='palisade')return once('icon-wall',()=>{const c=mk(24,22),g=c.getContext('2d'),R=pen(g);[0,6,12,18].forEach((x,i)=>{g.drawImage(wallBlock(),x,12+(i%2));g.drawImage(wallBlock(),x,6+(i%2))});[1,19].forEach(x=>{R(x+1,3,1,6,'#3a2420');R(x,1,3,3,'#ff7a28');R(x+1,0,1,2,'#ffd24a')});return c});
 return{longhouse:tavern,lodge:hall,herbs:witch,smithy:forge,watch:mtower,trade:bazaar,shrine,archive}[id]();
}
const icon=(c,cls='')=>`<span class="pic ${cls}"><img src="${url(c)}" alt="" style="width:${c.width*(c.width>26||c.height>26?1:c.width>18||c.height>18?2:3)}px"></span>`;
// small portraits for the people who live with you
const PEOPLE={lodge:{skin:2,hair:1,style:2,eyes:1,eq:{armor:'leather',weapon:'bow'},cloak:'moss'},herbs:{skin:0,hair:4,style:1,eyes:2,eq:{armor:'clothes',weapon:'none'},cloak:'midnight'}};
const face=id=>{const p=PEOPLE[id];return `<span class="pic face"><img src="${url(hero(heroOpts(p,p.eq,p.cloak)))}" alt="" style="width:64px"></span>`};

// ---------- tiny pictures from text ----------
const stamp=(rows,colors)=>{const c=mk(rows[0].length,rows.length),R=pen(c.getContext('2d'));rows.forEach((r,y)=>[...r].forEach((k,x)=>colors[k]&&R(x,y,1,1,colors[k])));return c};
const NAV={
 tasks:['..........##','.........###','........###.','.##....###..','.###..###...','..######....','...####.....','....##......'],
 quests:['##........##','###......###','.###....###.','..###..###..','...######...','....####....','...######...','.###....###.','##........##'],
 town:['.....##.....','....####....','...######...','..########..','.##########.','..#......#..','..#.##...#..','..#.##...#..','..########..'],
 character:['..#......#..','..##.##.##..','...######...','..########..','..##....##..','..########..','..###..###..','...##..##...'],
 shop:['....####....','...#....#...','..########..','.##########.','.####..####.','.###....###.','.####..####.','..########..'],
 story:['.####..####.','#....##....#','#.##.##.##.#','#....##....#','#.##.##.##.#','#....##....#','.####..####.','.....##.....']};
const navIcon=id=>`<i class="navpic" style="--m:url(${once('nav'+id,()=>url(scaled(stamp(NAV[id],{'#':'#fff'}),4)))})"></i>`;

// ---------- pixel frames and emblems for the screen ----------
function frameTile(fill,hi,lo,gem='#e8642a'){
 const c=mk(18,18),R=pen(c.getContext('2d'));
 R(0,0,18,18,'#0b0710');R(1,1,16,16,hi);R(2,2,14,14,lo);R(3,3,12,12,'#0b0710');R(4,4,10,10,fill);
 for(const [x,y] of [[0,0],[11,0],[0,11],[11,11]]){
  for(let i=0;i<4;i++){R(x+3-i,y+i,1+i*2,7-i*2,i?hi:'#0b0710')}
  R(x+2,y+2,3,3,gem);R(x+3,y+1,1,5,gem);R(x+1,y+3,5,1,gem);R(x+3,y+3,1,1,'#fff0a0')}
 return scaled(c,6);
}
const EMBLEM=['.....g.....','....gEg....','...g.E.g...','..g.EYE.g..','.g..EYYE.g.','g..EYWYE..g','.g.EYWYE.g.','..g.EYE.g..','...g.E.g...','....g.g....','.....g.....'];
const emblem=()=>once('emblem',()=>stamp(EMBLEM,{g:'#c29a52',E:'#e8642a',Y:'#ffb13a',W:'#fff0a0'}));
const THEMES={
 tasks:{bg:'#140d10',glow:'#432018',head:'#1f1214',card:'#241820',btn:'#3a2226',line:'#553038',accent:'#f0903c'},
 quests:{bg:'#08130e',glow:'#17422e',head:'#0d1d16',card:'#13261e',btn:'#1d382a',line:'#2f5842',accent:'#7fd88a'},
 town:{bg:'#090e1e',glow:'#1c2f60',head:'#0e1630',card:'#151f3a',btn:'#222f52',line:'#374a7c',accent:'#7ab8f8'},
 character:{bg:'#100a1d',glow:'#3a2268',head:'#181030',card:'#211838',btn:'#32244e',line:'#4e3a78',accent:'#c9a0ff'},
 shop:{bg:'#140e06',glow:'#4a3210',head:'#20170a',card:'#2a1f10',btn:'#443016',line:'#6a4c20',accent:'#ffc44a'},
 story:{bg:'#14070b',glow:'#4c1422',head:'#210b12',card:'#27101a',btn:'#421a28',line:'#66293c',accent:'#ff7890'}};
function dress(){
 const coin=stamp(['..ooooo..','.oYYYYYo.','oYWWYYGYo','oYWYGYGYo','oYYGYGYYo','oYYGYGYGo','oYGYGYGGo','.oGGGGGo.','..ooooo..'],{o:'#5a3a10',Y:'#f2c14e',W:'#fff6c8',G:'#b77d18'});
 // the chain that runs under the title and above the tabs
 const rail=mk(12,5),R=pen(rail.getContext('2d'));R(0,0,12,1,'#0b0710');R(0,1,12,1,'#c29a52');R(0,2,12,1,'#6d4f2a');R(0,3,12,1,'#0b0710');R(5,0,3,4,'#c29a52');R(6,1,1,2,'#e8642a');
 const side=mk(3,12),S2=pen(side.getContext('2d'));S2(0,0,1,12,'#6d4f2a');S2(1,0,1,12,'#0b0710');S2(0,5,3,2,'#c29a52');S2(1,4,1,4,'#e8642a');
 const gem=stamp(['..g..','.gEg.','gEYEg','.gEg.','..g..'],{g:'#c29a52',E:'#e8642a',Y:'#fff0a0'});
 const css=document.createElement('style');
 css.textContent=`
${Object.entries(THEMES).map(([t,c])=>`body[data-tab="${t}"]{--bg:${c.bg};--glow:${c.glow};--head:${c.head};--ember:${c.accent};--btn:${c.btn};--line:${c.line}}
body[data-tab="${t}"] .card{border-image:url(${url(frameTile(c.card,'#b9934e','#6d4f2a',c.accent))}) 42 fill/14px stretch}
body[data-tab="${t}"] .card.event{border-image:url(${url(frameTile(c.btn,c.accent,c.line,c.accent))}) 42 fill/14px stretch}`).join('\n')}
.coin{background-image:url(${url(scaled(coin,6))})}
#top::after,nav::before{background-image:url(${url(scaled(rail,6))})}
body::before,body::after{background-image:url(${url(scaled(side,6))})}
h2::before,h2::after{background-image:url(${url(scaled(gem,6))})}
h1::before{background-image:url(${url(scaled(emblem(),6))})}`;
 document.head.appendChild(css);
}
