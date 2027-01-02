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
  iris:EYES[h.eyes||0],style:['short','long','tied'][h.style]||'short',armor:eq.armor,weapon:eq.weapon,cloak:cloak||(ARMOR[eq.armor]||ARMOR.clothes).cape,hat:h.hat!==false};
}
function hero(o,br=0){return once('hero'+br+JSON.stringify(o),()=>{
 const {skin,sd,hair,hl,hd,iris}=o,worn=ARMOR[o.armor]||ARMOR.clothes,a=worn.art,A=worn.col;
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
  if(a==='robe'){b(10,21,10,4,A[0]);b(9,24,12,2,A[0]);b(10,21,2,4,A[1]);b(9,25,12,1,A[2]);line(14,17,15,24,A[2]);p(gold,[15,19],[15,22])
   if(o.hat){b(9,5,11,3,A[0]);b(10,3,8,2,A[0]);p(A[0],[9,3],[8,2],[7,1],[10,2],[11,2]);b(7,7,4,10,A[0]);b(11,8,9,1,A[1]);line(9,5,17,3,A[2])}}
  // weapon arm
  b(12,17,4,3,a==='plate'?A[0]:A[1]);if(a==='plate')p(gold,[12,17],[13,17],[14,17],[15,17]);b(15,19,3,3,skin);p(sd,[15,21],[16,21]);
  const item=WEAPONS[o.weapon];if(!item)return;
  const w=item.art,[c1,c2]=item.col,wood='#6a3c24',grip='#5a2f1c';
  if(w==='sword'){line(19,18,27,10,c1,2);line(20,19,28,11,c2);p('#fff',[28,9],[27,10]);line(17,16,21,22,gold);line(13,23,16,21,grip,2);p('#ff5a6a',[12,24])}
  if(w==='knife'||w==='daggers'){line(19,19,24,14,c1,2);p('#fff',[25,13]);line(20,20,23,17,c2);line(17,17,20,22,gold);line(15,22,16,21,grip,2)}
  if(w==='daggers'){line(9,20,4,25,c1,2);p('#fff',[3,27]);line(8,18,11,22,gold);p(skin,[11,20],[11,21])}
  if(w==='bow'){[[20,8],[22,9],[23,10],[22,12],[23,14],[24,16],[23,22],[22,24],[20,26]].forEach(([x,y])=>b(x,y,2,2,c1));line(24,17,24,21,c1,2);line(20,9,18,20,c2);line(18,20,20,26,c2);p(gold,[20,7],[19,7],[25,19],[26,19],[20,27],[19,27])}
  if(w==='spear'){line(7,26,24,9,wood,2);line(23,9,28,3,c1,2);p(c1,[24,6],[25,5],[27,8],[26,8]);p('#fff',[28,2],[27,3]);line(21,10,24,13,gold);p('#d8485a',[21,13],[21,14],[20,15])}
  if(w==='glaive'){line(8,26,23,10,'#4a2a40',2);[[22,9],[23,7],[24,5],[25,3],[25,1]].forEach(([x,y])=>b(x,y,3,3,c1));p('#fff',[27,1],[27,2],[28,3],[27,5]);p(c2,[23,10],[24,9],[25,7]);line(21,9,24,12,gold);p('#c9a0ff',[21,13],[20,14])}
  if(w==='axe'){line(13,25,24,9,wood,2);b(20,7,4,3,c1);b(18,5,5,3,c1);b(19,3,2,2,c1);p('#fff',[18,4],[19,3],[17,6]);p(c2,[22,10],[23,10],[18,8]);b(24,9,3,4,c2);p(c1,[25,13],[26,12],[27,11]);p(gold,[22,9],[23,8])}
  if(w==='maul'){line(13,25,24,9,wood,2);b(20,3,9,8,c1);b(20,9,9,2,c2);b(26,3,3,8,c2);b(21,4,4,2,'#d8d4f0');b(20,6,9,1,gold)}
  if(w==='crossbow'){line(14,21,27,18,wood,3);[[24,12],[25,13],[26,15],[27,17],[27,21],[26,23],[25,25]].forEach(([x,y])=>b(x,y,2,2,c1));line(24,12,21,19,c2);line(21,20,25,26,c2);p('#fff',[29,18])}
  if(w==='wand'){line(18,21,26,12,wood,2);b(25,9,4,4,c1);p('#fff',[26,10]);p(c2,[28,12],[25,12]);p(c1,[23,7],[29,6],[27,5])}
  if(w==='staff'){line(21,26,23,8,wood,2);b(20,3,8,7,'#3a2420');b(21,4,6,5,c2);b(22,5,4,3,c1);p('#fff',[23,5]);b(21,2,6,1,gold);p(c1,[19,6],[28,6],[24,0])}
  if(w==='codex'){b(19,17,9,8,c1);b(20,18,7,6,'#f4efe2');b(23,17,1,8,c1);p('#3a2420',[21,20],[22,20],[25,20],[21,22],[25,22]);p(c2,[20,14],[24,12],[27,14],[22,9],[26,8])}
  if(w==='rattle'){line(18,22,24,14,wood,2);disc(R,26,12+br,3,3,c2);disc(R,25,11+br,1,1,c1);p(c1,[21,8],[28,7],[29,16],[24,6])}
  if(w==='bell'){line(19,18,24,13,wood,2);b(22,13,6,2,c1);b(21,15,8,5,c1);b(20,20,10,1,c2);p('#fff',[23,15],[23,16]);p(c2,[24,21],[25,21]);p(c1,[18,11],[29,10],[27,7])}
  if(w==='crook'){line(21,26,23,7,c1,2);line(23,7,25,4,c1,2);line(25,4,28,5,c1,2);line(28,5,27,10,c1,2);disc(R,27,12+br,2,2,c2);p('#fff',[26,11]);p(c2,[19,8],[30,15],[21,3])}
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
 const wp=WEAPONS[id],ar=ARMOR[id],it=wp||ar;
 return sprite(14,14,R=>{
  const line=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
  if(wp){
   const w=wp.art,[c1,c2]=wp.col;
   if(w==='sword'){line(5,7,11,1,c1,2);line(6,8,12,2,c2);R(12,0,1,1,SHINE);line(3,5,8,10,GOLD);line(2,10,4,8,WOOD,2);R(1,12,2,2,GOLD)}
   if(w==='knife'){line(5,8,10,3,c1,2);R(11,2,1,1,SHINE);line(4,7,7,10,GOLD);line(2,10,4,8,WOOD,2)}
   if(w==='daggers'){line(4,8,11,1,c1,2);line(9,8,2,1,c1,2);line(3,7,6,10,GOLD);line(10,7,7,10,GOLD);line(2,11,3,10,WOOD,2);line(11,11,10,10,WOOD,2)}
   if(w==='bow'){[[2,1],[4,1],[6,2],[8,3],[9,4],[10,6],[11,8],[11,10]].forEach(([x,y])=>R(x,y,2,2,c1));line(2,2,12,12,c2);R(1,0,2,2,GOLD);R(11,12,2,2,GOLD)}
   if(w==='crossbow'){line(2,12,10,4,WOOD,2);[[4,1],[6,1],[8,2],[10,3],[11,5],[12,7],[12,9]].forEach(([x,y])=>R(x,y,2,2,c1));line(4,2,12,10,c2);R(11,1,2,2,SHINE)}
   if(w==='spear'){line(1,12,9,4,WOOD,2);line(8,4,11,1,c1,2);R(9,0,4,3,c1);R(12,0,1,1,SHINE);line(7,3,10,6,GOLD);R(7,6,1,3,'#d8485a')}
   if(w==='glaive'){line(1,12,8,5,'#4a2a40',2);[[7,4],[8,3],[9,2],[10,1],[10,0]].forEach(([x,y])=>R(x,y,3,3,c1));R(12,1,1,3,SHINE);line(6,4,9,7,GOLD)}
   if(w==='axe'){line(2,12,10,3,WOOD,2);R(6,1,5,4,c1);R(4,2,3,5,c1);R(3,3,1,3,SHINE);R(10,5,3,3,c2);R(6,1,4,1,SHINE)}
   if(w==='maul'){line(2,12,9,5,WOOD,2);R(6,1,8,7,c1);R(11,1,3,7,c2);R(7,2,3,2,SHINE);R(6,5,8,1,GOLD)}
   if(w==='wand'){line(2,12,9,5,WOOD,2);R(8,2,4,4,c1);R(9,3,1,1,SHINE);R(11,5,1,1,c2);R(6,1,1,1,c1);R(13,0,1,1,c1);R(13,8,1,1,c1)}
   if(w==='staff'){line(3,13,7,7,WOOD,2);R(6,1,7,7,'#3a2420');R(7,2,5,5,c2);R(8,3,3,3,c1);R(9,3,1,1,SHINE);R(7,0,5,1,GOLD)}
   if(w==='codex'){R(2,2,10,11,c1);R(3,3,8,9,'#f4efe2');R(2,2,2,11,c1);R(5,5,4,1,'#3a2420');R(5,7,5,1,'#3a2420');R(5,9,3,1,'#3a2420');R(12,4,1,2,c2);R(9,0,1,1,c2)}
   if(w==='rattle'){line(2,12,7,7,WOOD,2);R(6,3,7,5,c2);R(7,2,5,7,c2);R(7,3,2,2,c1);R(6,1,7,2,'#8a5230');R(9,0,1,1,WOOD)}
   if(w==='bell'){R(6,0,2,3,WOOD);R(5,3,4,2,c1);R(4,5,6,5,c1);R(3,10,8,2,c2);R(6,12,2,2,c2);R(5,5,1,4,SHINE)}
   if(w==='crook'){line(3,13,7,4,c1,2);line(7,4,9,1,c1,2);line(9,1,11,2,c1,2);line(11,2,11,6,c1,2);R(10,8,3,3,c2);R(10,8,1,1,SHINE)}
  }
  if(ar){
   const s=ar.art,[m,d,l]=ar.col;
   R(3,1,8,12,m);R(0,2,3,6,m);R(11,2,3,6,d);R(9,3,2,10,d);R(5,1,4,2,'#1c1018');R(3,1,2,12,l);
   if(s==='clothes'){R(3,9,8,2,'#2a1a14');R(8,9,2,2,GOLD)}
   if(s==='leather'){line(4,3,9,10,d,2);R(5,4,1,1,GOLD);R(8,8,1,1,GOLD);R(3,10,8,1,'#2a1a14')}
   if(s==='mail')for(let y=4;y<12;y++)for(let x=5+y%2;x<11;x+=2)R(x,y,1,1,l);
   if(s==='plate'){R(0,1,4,3,l);R(10,1,4,3,m);R(5,5,4,4,d);R(6,6,2,2,GOLD);R(3,10,8,1,GOLD)}
   if(s==='bark'){line(5,3,6,11,l);line(9,3,7,10,l);R(5,6,1,1,'#d8ff9a');R(8,4,1,1,'#d8ff9a')}
   if(s==='robe'){R(2,11,10,2,m);R(2,13,10,1,l);line(7,3,7,12,l);R(7,5,1,1,GOLD);R(7,9,1,1,GOLD);R(3,7,8,1,d)}
  }
  if(id==='lock'){[[4,2,6,2],[9,3,2,4],[7,6,3,2],[6,8,2,2],[6,11,2,2],[3,3,2,2]].forEach(([x,y,w,h])=>R(x,y,w,h,'#8a80a0'))}
  if(POTIONS[id]){const c=POTIONS[id].col;R(5,1,4,2,'#8a5230');R(6,3,2,2,'#d0e8f0');R(4,5,6,1,'#d0e8f0');R(3,6,8,6,'#d0e8f0');R(4,12,6,1,'#d0e8f0');R(4,8,6,4,c);R(5,7,4,1,c);R(4,7,1,3,SHINE);R(8,10,1,1,SHINE)}
  if(id==='hourglass'){R(3,0,8,2,GOLD);R(3,12,8,2,GOLD);R(4,2,6,2,'#d0e8f0');R(5,4,4,2,'#d0e8f0');R(6,6,2,2,'#d0e8f0');R(5,8,4,2,'#d0e8f0');R(4,10,6,2,'#d0e8f0');R(5,2,4,2,'#f2c14e');R(6,4,2,6,'#f2c14e')}
  if(id==='coin'){R(4,2,6,10,GOLD);R(2,4,10,6,GOLD);R(3,3,8,8,GOLD);R(5,4,4,6,'#c98a24');R(6,5,2,2,'#fff4c0');R(5,8,4,1,'#fff4c0')}
  if(id==='unlit'){R(6,0,2,2,GOLD);R(3,2,8,2,'#54505e');R(4,4,6,7,'#3a4a68');R(5,5,4,5,'#6a80a8');R(3,4,1,7,'#54505e');R(10,4,1,7,'#54505e');R(3,11,8,2,'#54505e');R(5,5,1,3,SHINE)}
  if(id==='locket'){line(2,0,6,5,GOLD);line(11,0,7,5,GOLD);R(4,6,6,7,GOLD);R(3,7,8,5,GOLD);R(5,8,4,3,'#2a1a14');R(4,7,2,1,SHINE)}
 },'#150c1a');
})}
// ---------- building levels: wooden huts first, grand halls last ----------
const STRAW=['#b99a4e','#8e7236','#e0c878'];
const logs=(R,x,y,w,h)=>{R(x,y,w,h,'#8a5a3a');for(let j=y+2;j<y+h;j+=3)R(x,j,w,1,'#5f3d29');for(let j=y;j<y+h-1;j+=3){R(x,j,2,2,'#d9ab74');R(x+w-2,j,2,2,'#d9ab74')}};
const thatch=(R,cx,top,bot,half,c)=>{for(let y=top;y<=bot;y++){const w=Math.max(2,Math.round(half*(y-top+1)/(bot-top+1)));R(cx-w,y,w*2,1,c[0]);R(cx,y,w,1,c[1]);if((y-top)%3===2)for(let x=cx-w+1;x<cx+w;x+=3)R(x,y,1,1,c[2])}
 for(let x=cx-half;x<cx+half;x+=2)R(x,bot+1,1,1,c[1]);R(cx-2,top-2,1,3,'#8a5a3a');R(cx+1,top-2,1,3,'#8a5a3a')};
const door=(R,x,y,h)=>{R(x,y,6,h,'#2a1612');R(x+1,y+1,4,h-1,'#6a3c24');R(x+1,y+1,1,h-1,'#54301e');R(x+4,y+(h>>1),1,1,'#ffcf4a')};
const HUTS={
 longhouse:()=>{const c=sprite(38,30,R=>{
   R(27,3,5,14,'#6a6780');R(30,3,2,14,'#4c4964');R(26,2,7,2,'#8a87a0');logs(R,5,17,28,12);thatch(R,19,5,17,18,STRAW);door(R,16,21,8);
   R(0,18,6,1,'#3a2420');R(0,18,1,11,'#3a2420');R(1,20,5,5,'#6a3c24');R(2,21,2,3,'#ffcf4a');R(4,22,1,1,'#ffcf4a');
   R(33,23,4,6,'#7a4f33');R(33,24,4,1,'#3a2420');R(33,27,4,1,'#3a2420')});c.smoke=[30,3];return windows(c,[[9,22,3,3],[26,22,3,3]])},
 lodge:()=>windows(sprite(31,26,R=>{
   logs(R,4,14,20,11);thatch(R,14,5,14,14,['#5a6a3a','#3e4a2a','#8a9a5c']);door(R,11,18,7);
   [[10,3],[9,2],[8,1],[8,0],[9,0],[17,3],[18,2],[19,1],[19,0],[18,0],[10,1],[17,1]].forEach(([x,y])=>R(x,y,1,1,'#e8dcc0'));
   R(25,14,1,11,'#3a2420');R(30,14,1,11,'#3a2420');R(25,14,6,1,'#3a2420');R(26,16,4,6,'#b08058');R(27,17,2,4,'#8a5c3e')}),[[7,19,2,2]]),
 herbs:()=>{const c=sprite(26,26,R=>{
   logs(R,7,14,16,11);thatch(R,15,4,14,10,['#5f7a48','#42583a','#9ab874']);door(R,12,18,7);
   [[8,15,'#7fcf5a'],[10,15,'#b39ae0'],[20,15,'#e8627a'],[22,15,'#7fcf5a']].forEach(([x,y,k])=>{R(x,y,1,1,'#c9b27a');R(x,y+1,2,3,k)});
   disc(R,3,21,3,3,'#2c2a38');R(1,18,5,1,'#7dff9a');R(2,16,1,1,'#7dff9a');R(1,24,1,1,'#2c2a38');R(5,24,1,1,'#2c2a38')});c.smoke=[4,16];return windows(c,[[20,20,2,2,'#6ae890']])},
 smithy:()=>{const c=sprite(32,24,R=>{
   R(2,8,2,15,'#5f3d29');R(21,8,2,15,'#5f3d29');R(26,1,4,12,'#6a6780');R(25,0,6,2,'#8a87a0');
   for(let x=0;x<25;x++){const y=8-Math.round(x*5/24);R(x,y,1,4,x%4===0?'#5f3d29':'#9a6a44');R(x,y+4,1,1,'#3a2420')}
   R(22,12,10,11,'#6a6780');R(28,12,4,11,'#4c4964');R(22,12,10,1,'#8a87a0');R(24,16,6,6,'#1c0e10');
   R(8,17,8,2,'#54505e');R(6,17,2,1,'#54505e');R(10,19,4,2,'#2c2a38');R(9,21,6,2,'#2c2a38');R(17,19,4,4,'#7a4f33');R(17,19,4,1,'#3ac8e8')});c.smoke=[28,1];return windows(c,[[25,17,3,3,'#ff7a28']])},
 watch:()=>{const c=sprite(19,36,R=>{
   for(let i=0;i<8;i++){R(5+i,22+i,1,1,'#5f3d29');R(12-i,22+i,1,1,'#5f3d29')}
   R(3,16,2,20,'#8a5a3a');R(14,16,2,20,'#8a5a3a');R(7,17,1,19,'#c29061');R(11,17,1,19,'#c29061');for(let y=19;y<35;y+=3)R(8,y,3,1,'#c29061');
   R(1,14,17,3,'#9a6a44');R(1,16,17,1,'#5f3d29');R(2,9,1,5,'#5f3d29');R(16,9,1,5,'#5f3d29');R(2,11,15,1,'#8a5a3a');thatch(R,9,3,8,9,STRAW)});c.win=[[9,11,2,2,'#ffcf4a']];
   const R=pen(c.getContext('2d'));R(9,11,2,2,'#ffcf4a');return c},
 trade:()=>sprite(25,19,R=>{
   R(3,4,1,13,'#5f3d29');R(19,4,1,13,'#5f3d29');for(let x=1;x<22;x++)R(x,2,1,x%4<2?5:4,x%6<3?'#c8b890':'#9a8a62');
   R(2,11,19,6,'#7a4f33');R(2,11,19,1,'#c29061');R(2,14,19,1,'#5f3d29');R(5,9,3,2,'#e8a040');R(10,9,3,2,'#c0394a');R(15,9,3,2,'#7fcf5a');
   R(21,13,4,5,'#9a6a44');R(21,15,4,1,'#5f3d29');disc(R,1,15,1,2,'#c8b890')}),
 shrine:()=>{const c=sprite(16,18,R=>{
   R(2,15,12,3,'#57546a');R(5,3,6,12,'#8a87a0');R(6,2,4,1,'#8a87a0');R(9,3,2,12,'#6a6780');R(7,6,1,5,'#8ef0ff');R(6,8,3,1,'#8ef0ff');
   for(const x of [2,13]){R(x,12,1,3,'#e8e0d0');R(x,10,1,2,'#ffd24a')}});c.win=[[8,7,1,5,'#8ef0ff']];return c},
 archive:()=>windows(sprite(29,26,R=>{
   logs(R,4,14,20,11);thatch(R,14,4,14,14,['#8a7a58','#66593e','#c0b088']);door(R,11,18,7);
   R(11,9,6,4,'#f0e6c8');R(11,9,1,4,'#c8b890');R(16,9,1,4,'#c8b890');R(13,10,2,1,'#6a4430');
   R(24,22,5,3,'#a3243a');R(24,20,4,2,'#3a5a98');R(25,18,3,2,'#3f7048')}),[[7,19,2,2],[21,19,2,2]])
};
const ROOFS={longhouse:['#7a2f46','#541c34','#b0506a'],lodge:['#2f5248','#20383a','#4a7a68'],herbs:['#553a80','#38245c','#8c6ab8'],smithy:['#44486a','#2a2c48','#7a7ea0'],
 watch:['#2f4a86','#1e2f60','#5a7ac0'],trade:['#6a3470','#451e52','#a060a8'],shrine:['#2f6a5a','#1e463c','#6ab89a'],archive:['#7a5a30','#54401e','#c29a52']};
const turret=(c,th)=>once('turret'+c[0]+th,()=>sprite(10,th,R=>{R(1,9,8,th-9,'#8a87a0');R(5,9,4,th-9,'#6a6780');for(let y=13;y<th-3;y+=4)R(1,y,8,1,'#57546a');R(0,th-2,10,2,'#57546a');spireRoof(R,5,3,10,4,c);R(3,th-10,3,5,'#24161f');R(4,th-9,1,3,'#ffd96a')}));
// the last level: the hall raised on stone, with towers, banners and something of its own
const grand=(id,base)=>once('grand'+id,()=>{
 const roof=ROOFS[id],w=base.width+16,h=base.height+10,c=mk(w,h),g=c.getContext('2d'),R=pen(g);
 const th=Math.max(20,Math.round(base.height*.7)),t=turret(roof,th),ty=h-2-t.height,bx=8,by=h-4-base.height;
 g.drawImage(t,0,ty);g.drawImage(t,w-t.width,ty);
 if(id==='smithy'){R(bx+5,by+1,5,14,'#4a475c');R(bx+4,by,7,2,'#8a87a0')}
 g.drawImage(base,bx,by);
 R(2,h-6,w-4,5,'#6a6780');R(2,h-6,w-4,1,'#b4aec4');for(let x=6;x<w-4;x+=6)R(x,h-5,1,4,'#4c4964');R(2,h-1,w-4,1,'#24161f');
 R(w/2-4,h-4,8,1,'#d8d0e8');R(w/2-6,h-2,12,1,'#d8d0e8');
 for(const x of [4,w-7]){const y=ty+13;R(x,y,3,7,roof[0]);R(x,y,3,1,'#d8b25a');R(x+1,y+2,1,3,'#ffcf4a');R(x,y+7,1,1,roof[0]);R(x+2,y+7,1,1,roof[0])}
 const gem=(x,y,col,core)=>{R(x,y,3,5,col);R(x-1,y+1,5,3,col);R(x+1,y+1,1,3,core)};
 if(id==='longhouse'||id==='trade')for(let x=11,i=0;x<w-11;x+=4,i++){const y=by+(id==='longhouse'?24:4)+Math.round(Math.sin(Math.PI*(x-10)/(w-20))*(id==='longhouse'?3:4));R(x-1,y-1,4,1,'#3a2420');R(x,y,2,2,id==='trade'?['#ff6a8a','#ffcf4a','#7dff9a'][i%3]:'#ffd96a')}
 if(id==='lodge')[[-4,3],[-6,2],[-7,0],[-5,0],[4,3],[6,2],[7,0],[5,0]].forEach(([x,y])=>R(w/2+x-1,by+y,2,2,'#f0e6c8'));
 if(id==='herbs')gem(w-13,1,'#7dff9a','#eaffd8');
 if(id==='watch'){disc(R,w/2,4,4,4,'#8ef0ff55');for(const x of [3,w-6]){R(x,ty-3,3,4,'#ff7a28');R(x+1,ty-5,1,4,'#ffd24a')}}
 if(id==='shrine')gem(w/2-1,0,'#8ef0ff','#e8feff');
 if(id==='archive'){disc(R,w/2,4,3,3,'#ffcf4a');R(w/2-1,2,2,2,'#fff4c0')}
 c.win=(base.win||[]).map(([x,y,...r])=>[x+bx,y+by,...r]).concat([[4,ty+th-9,1,3],[w-t.width+4,ty+th-9,1,3]]);
 const chimney={longhouse:[bx+11,by+4],herbs:[bx+25,by+13],smithy:[bx+30,by+1]}[id];if(chimney)c.smoke=chimney;
 return c;
});
// the three kinds of wall
const stakeBlock=()=>once('stakes',()=>sprite(5,8,R=>{for(const x of [0,3]){R(x,2,2,6,'#9a6a44');R(x+1,2,1,6,'#6a4430');R(x,1,1,1,'#d9ab74')}R(2,3,1,5,'#7a4f33');R(0,4,5,1,'#4a2e20')}));
const highBlock=()=>once('high',()=>sprite(5,11,R=>{R(0,2,5,9,'#8a87a0');R(3,2,2,9,'#6a6780');R(0,5,5,1,'#4c4964');R(0,8,5,1,'#4c4964');R(0,0,2,2,'#b4aec4');R(3,0,2,2,'#8a87a0')}));
const wallTower=()=>once('wtower',()=>sprite(11,22,R=>{R(1,9,9,13,'#8a87a0');R(6,9,4,13,'#6a6780');R(1,9,9,1,'#b4aec4');spireRoof(R,5,3,9,5,['#7a2f46','#541c34','#b0506a']);R(4,13,3,4,'#ffd96a')}));
const wallArt=l=>l>=3?highBlock():l===2?wallBlock():stakeBlock();
function buildingArt(id,level=1){
 level=Math.max(1,Math.min(3,level));
 if(id==='palisade')return once('icon-wall'+level,()=>{const b=wallArt(level),c=mk(24,level>1?22:b.height+1),g=c.getContext('2d'),R=pen(g);
  [0,6,12,18].forEach((x,i)=>{g.drawImage(b,x,c.height-b.height-(i%2));if(level>1)g.drawImage(b,x,16-b.height+(i%2))});
  if(level>1)[1,19].forEach(x=>{R(x+1,3,1,6,'#3a2420');R(x,1,3,3,'#ff7a28');R(x+1,0,1,2,'#ffd24a')});return c});
 if(level===1)return once('hut'+id,HUTS[id]);
 const base={longhouse:tavern,lodge:hall,herbs:witch,smithy:forge,watch:mtower,trade:bazaar,shrine,archive}[id]();
 return level===2?base:grand(id,base);
}
const icon=(c,cls='')=>`<span class="pic ${cls}"><img src="${url(c)}" alt="" style="width:${c.width*(c.width>26||c.height>26?1:c.width>18||c.height>18?2:3)}px"></span>`;
// small portraits for the people who live with you
const PEOPLE={lodge:{skin:2,hair:1,style:2,eyes:1,eq:{armor:'leather',weapon:'bow'},cloak:'moss'},herbs:{skin:0,hair:4,style:1,eyes:2,eq:{armor:'clothes',weapon:'none'},cloak:'midnight'},brannoc:{skin:2,hair:3,style:1,eyes:0,eq:{armor:'mail',weapon:'axe'},cloak:'snow'},
 pip:{skin:1,hair:2,style:0,eyes:1,eq:{armor:'leather',weapon:'none'},cloak:'crimson'},
 sefa:{skin:2,hair:0,style:1,eyes:0,hat:false,eq:{armor:'bark',weapon:'none'},cloak:'moss'},
 seraphe:{skin:0,hair:3,style:1,eyes:2,hat:false,eq:{armor:'inkrobe',weapon:'none'},cloak:'snow'},
 hesper:{skin:1,hair:4,style:2,eyes:1,eq:{armor:'clothes',weapon:'none'},cloak:'gold'}};
const face=id=>{const p=PEOPLE[id];return `<span class="pic face"><img src="${url(hero(heroOpts(p,p.eq,p.cloak)))}" alt="" style="width:64px"></span>`};

// ---------- story scenes and quest pictures ----------
function sceneArt(kind){
 const me=heroOpts(S.hero,S.equip);
 // open-air pictures have the sky that is really outside, so a scene never looks like the wrong time of day
 const open_=['fire','road','felled','lamps','oak','snow','wood','hills','river','barge','palace','city'].includes(kind),dark=darkAt(Date.now()),lit=open_&&!dark,dusky=dark&&['road','river','barge','palace','city'].includes(kind);
 return once('scene'+kind+lit+dusky+JSON.stringify(me),()=>{
  const c=mk(112,52),g=c.getContext('2d'),R=pen(g),r=rnd(kind.length*31+kind.charCodeAt(0));
  const sky=cols=>(lit?['#4f93d8','#74aee4','#9cc9ee','#cbe4f4']:dusky?['#0d0f26','#141834','#1c2244','#2c3158']:cols).forEach((col,i,cols)=>R(0,i*8,112,i===cols.length-1?52-i*8:8,col));
  const ground=(col,edge,y=38)=>{R(0,y,112,52-y,col);R(0,y,112,1,edge);for(let i=0;i<60;i++)R(r()*112,y+2+r()*(50-y),1,1,edge)};
  const stars=n=>{for(let i=0;i<n;i++){const x=r()*112,y=r()*18;if(!lit)R(x,y,1,1,'#e8e4ff')}if(lit)for(const [x,y,w] of [[14,5,16],[58,9,20],[88,3,13]]){R(x,y,w,2,'#eef6fc');R(x+3,y-1,w-8,1,'#eef6fc');R(x-2,y+2,w+3,1,'#dcebf7')}};
  const pines=(y,n,col=['#16333a','#0f2229','#2a5458'])=>{for(let i=0;i<n;i++)g.drawImage(tPine(...col),Math.round(i*112/n+r()*5-4),y-12+Math.round(r()*4))};
  const fire=(x,y)=>{disc(R,x,y,11,6,'#ff9a3c22');disc(R,x,y,7,4,'#ff9a3c33');R(x-4,y+1,9,2,'#4a2a20');R(x-2,y-3,5,4,'#ff7a28');R(x-1,y-6,3,4,'#ffb13a');R(x,y-8,1,3,'#fff0a0')};
  const lamp=(x,y,col='#ffd24a')=>{disc(R,x,y,4,4,col+'2a');R(x-1,y-2,3,4,col);R(x-1,y-3,3,1,'#2a1a14');R(x-1,y+2,3,1,'#2a1a14')};
  const peak=(x,y,h,col,cap)=>{for(let i=0;i<h;i++){R(x-i,y+i,i*2+1,1,col);if(cap&&i<h/4)R(x-i,y+i,i*2+1,1,cap)}};
  const water=(y,col,hi)=>{R(0,y,112,52-y,col);for(let i=0;i<34;i++)R(r()*108,y+1+r()*(50-y),3+r()*4,1,hi)};
  let stand=[10,23];
  if(kind==='fire'){sky(['#0d0f26','#141834','#1c2244','#28294e']);stars(30);pines(36,14);ground('#1f3328','#2f4a38');R(62,42,20,6,'#6a6780');R(62,42,20,1,'#8a87a0');R(69,44,6,1,'#2a2438');R(71,43,2,3,'#2a2438');fire(52,40);stand=[20,19]}
  if(kind==='road'){sky(['#3a2c5a','#6a3f6a','#b0606a','#e8a06a']);pines(36,9,['#243f3c','#182c2c','#3a6256']);ground('#3f5a3a','#56764a');for(let y=38;y<52;y++){const w=4+(y-38)*2;R(60-w+(52-y)*1.4,y,w*2,1,'#8a6a4a')}
   R(72,28,26,12,'#5a3a54');R(72,26,26,3,'#7a4f6a');[[76,31],[84,34],[92,30]].forEach(([x,y])=>{R(x,y,3,1,'#ffe08a');R(x+1,y-1,1,3,'#ffe08a')});disc(R,77,41,4,4,'#2a1a14');disc(R,77,41,2,2,'#8a5c3e');disc(R,93,41,4,4,'#2a1a14');disc(R,93,41,2,2,'#8a5c3e');R(56,33,12,6,'#6a5248');R(53,29,5,6,'#6a5248');R(53,25,1,4,'#6a5248');R(56,25,1,4,'#6a5248');R(57,39,2,4,'#4a3830');R(65,39,2,4,'#4a3830')}
  if(kind==='felled'){sky(['#0a1018','#0f1a24','#14242c','#1a2e32']);stars(12);pines(34,16);ground('#1c2c24','#2c4234');R(46,37,52,9,'#4a3038');R(46,37,52,2,'#6a4650');R(66,37,4,9,'#e8e4d8');disc(R,98,41,4,5,'#d9a060');disc(R,98,41,2,3,'#8a5c3e');R(40,33,9,13,'#4a3038');R(40,32,9,2,'#d9a060');R(44,35,1,9,'#ffb13a');lamp(58,28,'#8ef0ff');lamp(86,24,'#8ef0ff')}
  if(kind==='lamps'){sky(['#070a18','#0a1022','#0e162c','#121c36']);stars(10);pines(32,12,['#0e2230','#091824','#173444']);water(33,'#0f2234','#2a4a68');[[44,30],[56,22],[66,34],[76,18],[86,29],[97,23],[104,36],[52,42],[90,43]].forEach(([x,y],i)=>{const col=i%3?'#ffd24a':'#8ef0ff';lamp(x,y,col);R(x-1,y+8,3,1,col+'66')});R(4,42,34,4,'#3a2420');R(8,46,26,2,'#241610');stand=[8,15]}
  if(kind==='oak'){sky(['#101636','#1a2a52','#24406a','#366080']);stars(16);ground('#1f3a30','#345a44',40);g.drawImage(fOak(),55,-3);for(let i=0;i<22;i++)R(45+r()*64,6+r()*40,1,1,i%2?'#8ef0ff':'#b7ff8a');R(48,45,30,2,'#4a3038');stand=[26,22]}
  if(kind==='stair'){sky(['#05050c','#080812','#0b0b18','#0e0e1e']);for(let i=0;i<12;i++){const x=38+i*6,y=12+i*3.2;R(x,y,9,3,'#6a6780');R(x,y,9,1,'#9a97b0');R(x,y+3,9,52,'#2a283a');if(i%3===2)R(x+2,y+1,5,1,'#2a1020')}for(let i=0;i<14;i++)R(r()*112,r()*16,1,2,'#3f5a3a');disc(R,104,48,16,8,'#8ef0ff22');disc(R,106,49,8,4,'#8ef0ff44');R(0,35,40,17,'#2a283a');R(0,35,40,1,'#6a6780');stand=[6,8]}
  if(kind==='wood'){sky(['#0d1424','#142034','#1b2c40','#243a4a']);stars(14);pines(33,15);ground('#22382c','#35503c',36);pines(42,7,['#1c4038','#143029','#3a6a58']);R(0,46,112,6,'#1c3026');stand=[46,22]}
  if(kind==='hills'){sky(['#1c2448','#2e3a66','#465584','#6a7aa6']);stars(14);peak(26,12,30,'#4a5a5e','#8a98a0');peak(84,6,36,'#56666a','#9aa8ae');pines(38,10,['#1f4038','#163029','#3a6256']);ground('#4a5c40','#647a54');for(let y=40;y<52;y++)R(60-(y-40)*1.6,y,8+(y-40)*2,1,'#7a6a50');R(84,30,4,12,'#8a87a0');R(84,30,2,12,'#b4b0c8');stand=[18,20]}
  if(kind==='snow'){sky(['#1c2448','#2e3a66','#465584','#6a7aa6']);peak(30,10,30,'#3c466e','#e8eefc');peak(84,4,36,'#4a547e','#f4f7ff');pines(38,11,['#1c3a44','#132a34','#c8d8ec']);ground('#c8d4ea','#eef3ff');fire(60,42);for(let i=0;i<70;i++)R(r()*112,r()*50,1,1,'#ffffff');stand=[30,20]}
  if(kind==='tower'){sky(['#160a26','#2a1240','#4a1c50','#7a2c56']);stars(20);peak(16,22,26,'#2a1838');peak(100,18,30,'#2a1838');ground('#160e22','#2c1e3c',42);R(68,6,11,38,'#1a1028');R(66,4,15,4,'#2a1a3c');R(72,0,3,5,'#1a1028');R(72,14,3,5,'#c9a0ff');disc(R,73,16,6,6,'#c9a0ff22');R(72,28,3,3,'#c9a0ff');stand=[28,22]}
  if(kind==='barge'){sky(['#20305a','#3a5080','#6a80a8','#c0a898']);water(34,'#22486a','#5a8ab0');R(52,34,48,7,'#5a3424');R(56,41,40,3,'#3a2018');R(52,34,48,2,'#8a5c3e');R(74,4,2,31,'#3a2420');R(60,8,30,20,'#f4efe2');R(60,8,30,2,'#c8c0b0');R(73,14,4,7,'#8a90a8');R(71,13,3,2,'#8a90a8');R(68,14,3,1,'#c29a52');R(74,21,1,4,'#8a90a8');for(let x=56;x<98;x+=7)R(x,40,1,8,'#c29a62');R(0,40,34,12,'#3f5a3a');R(0,40,34,1,'#56764a');stand=[8,13]}
  if(kind==='river'){sky(['#4a3a6a','#8a5a7a','#d08a70','#f0c088']);pines(34,13,['#243f3c','#182c2c','#3a6256']);water(34,'#2a5070','#6a9ac0');R(0,40,46,12,'#4a5a34');R(0,40,46,1,'#6a7a4a');R(34,32,1,10,'#3a2420');R(34,32,22,1,'#c29a62');R(56,32,1,10,'#e8e4d8');R(55,42,3,2,'#e8485a');stand=[10,17]}
  if(kind==='palace'){sky(['#2a4a80','#4a70a8','#80a0c8','#d8c8b0']);water(40,'#1f4a6c','#5a90b4');R(44,18,58,24,'#e4dcd0');R(44,18,58,2,'#fff8ee');[[44,8],[68,4],[92,8]].forEach(([x,y])=>{R(x,y+8,10,34,'#d8cec0');spireRoof(R,x+5,y,y+9,7,['#2f5a8a','#1f3c60','#6a9ac0'])});for(let x=56;x<92;x+=8){R(x,24,4,6,'#4a3040');R(x+1,24,1,6,'#2a1a24');R(x,32,4,6,'#4a3040')}R(0,38,36,14,'#8a87a0');R(0,38,36,2,'#b4b0c8');stand=[8,11]}
  if(kind==='city'){sky(['#38364e','#55526a','#7a7488','#a89c9c']);for(let x=40;x<112;x+=18){R(x,12,5,28,'#6a6678');R(x,12,18,5,'#7a7688');disc(R,x+11,19,6,5,'#8a8490')}R(40,10,72,3,'#9a94a4');[[48,28,14,14],[72,24,16,18],[96,30,14,12]].forEach(([x,y,w,h])=>{R(x,y,w,h,'#4c4964');R(x,y,w,2,'#6a6780');R(x+3,y+5,3,4,'#1c1824');R(x+w-6,y+5,3,4,'#1c1824')});ground('#524c58','#6c6670',42);R(84,36,5,7,'#f2c14e');stand=[16,21]}
  if(kind==='hearth'){R(0,0,112,52,'#3a2420');for(let x=0;x<112;x+=10)R(x,0,1,40,'#2a1814');R(0,4,112,3,'#5a3828');R(0,40,112,12,'#5a3828');for(let y=43;y<52;y+=4)R(0,y,112,1,'#3a2420');R(70,12,32,28,'#6a6780');R(70,12,32,3,'#8a87a0');R(76,22,20,18,'#140a10');fire(86,36);R(34,30,28,3,'#8a5c3e');R(37,33,2,9,'#6a3c24');R(57,33,2,9,'#6a3c24');[[40,25],[52,26]].forEach(([x,y])=>{R(x,y,4,5,'#c29a52');R(x+4,y+1,1,2,'#c29a52')});lamp(22,13);stand=[8,16]}
  g.drawImage(hero(me),stand[0],stand[1]);
  return url(c);
 });
}
function questArt(id){return once('quest'+id,()=>sprite(14,14,R=>{
 const line=(x0,y0,x1,y1,c,w=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))||1;for(let i=0;i<=n;i++)R(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),w,w,c)};
 if(id==='story'){R(3,3,8,9,'#f0e4c8');R(2,2,10,2,'#d8b25a');R(2,11,10,2,'#d8b25a');for(let y=5;y<10;y+=2)R(4,y,6,1,'#6a4430');R(8,9,3,3,'#c0394a')}
 if(id==='job'){R(2,1,10,11,'#8a5c3e');R(3,2,8,9,'#f0e4c8');R(6,1,2,2,'#c4cede');R(4,4,6,1,'#3a2420');R(4,6,5,1,'#8a7a58');R(4,8,6,1,'#8a7a58')}
 if(id==='fish'){disc(R,6,7,5,3,'#6ab8e8');R(11,4,2,7,'#3a88c0');R(10,6,1,3,'#3a88c0');R(3,6,1,1,'#10101c');R(4,8,6,1,'#d0f0ff')}
 if(id==='forage'){disc(R,7,6,5,3,'#d8485a');R(5,4,1,1,'#fff');R(9,5,1,1,'#fff');R(5,9,4,4,'#f0e4c8');R(2,11,2,2,'#5a9a4a');R(11,11,2,2,'#5a9a4a')}
 if(id==='patrol'){R(2,2,10,6,'#8d8ab8');R(3,8,8,2,'#8d8ab8');R(5,10,4,2,'#8d8ab8');R(6,12,2,1,'#8d8ab8');R(7,2,5,6,'#6a6890');R(6,4,2,5,'#ffcf4a');R(4,5,6,2,'#ffcf4a')}
 if(id==='vigil'){disc(R,7,7,5,5,'#f4f0c8');disc(R,10,5,4,4,'#2a2450');R(1,1,1,1,'#fff');R(12,12,1,1,'#fff');R(2,11,1,1,'#fff')}
 if(id==='hunt'){line(3,12,3,6,'#e8dcc0',2);line(3,7,1,2,'#e8dcc0');line(3,7,6,3,'#e8dcc0');line(10,12,10,6,'#e8dcc0',2);line(10,7,12,2,'#e8dcc0');line(10,7,7,3,'#e8dcc0')}
 if(id==='gully'){[[1,2],[4,5],[7,8],[10,11]].forEach(([x,y])=>{R(x,y,4,3,'#6a6780');R(x,y,4,1,'#b4b0c8')});R(10,2,2,2,'#8ef0ff')}
 if(id==='wenlow'){disc(R,7,9,5,4,'#a8743c');R(5,3,4,3,'#a8743c');R(4,4,6,1,'#ffcf4a');R(6,8,3,3,'#ffcf4a')}
 if(id==='aqueduct'){R(1,3,12,3,'#b4a890');R(1,6,3,7,'#8a8070');R(10,6,3,7,'#8a8070');R(4,6,2,2,'#8a8070');R(8,6,2,2,'#8a8070');R(1,2,12,1,'#8ef0ff')}
 if(id==='skarn'){for(let i=0;i<9;i++)R(7-i*.7,3+i,i*1.4+1,1,i<3?'#f4f7ff':'#6a74a0')}
 if(id==='ilvane'){R(2,9,11,2,'#8a5c3e');R(3,11,9,2,'#5a3424');R(7,1,1,8,'#3a2420');R(8,2,4,6,'#f4efe2');R(3,3,4,5,'#d8d0c0')}
 if(id==='marsh'){disc(R,7,7,6,6,'#ffd24a33');R(5,4,5,7,'#ffd24a');R(6,6,3,3,'#fff4c0');R(5,3,5,1,'#4a3038');R(5,11,5,1,'#4a3038');R(7,1,1,2,'#4a3038')}
 if(id==='capital'){R(4,5,6,8,'#8a87a0');R(8,5,2,8,'#6a6780');R(3,3,8,2,'#b4b0c8');R(5,1,4,2,'#6a3ad0');R(6,8,2,5,'#2a1612')}
 if(id==='bell'){R(5,2,4,2,'#d8a84a');R(4,4,6,5,'#e8bc5a');R(3,8,8,2,'#d8a84a');R(2,10,10,1,'#8a6a30');R(6,11,2,2,'#c4cede');R(1,12,12,1,'#3a88c0')}
 if(id==='map'){R(2,2,10,10,'#e8d8b0');R(2,2,10,1,'#c4a870');line(3,9,6,6,'#8a5c3e');line(7,6,9,4,'#8a5c3e');R(9,8,2,2,'#c0394a');R(6,11,3,1,'#150c1a');R(7,10,1,1,'#150c1a')}
 if(id==='flock'){disc(R,7,7,5,3,'#f0ece4');disc(R,5,5,3,2,'#fff');R(10,6,3,3,'#4a3a44');R(4,10,1,3,'#4a3a44');R(9,10,1,3,'#4a3a44');R(1,13,12,1,'#5a9a4a')}
 if(id==='hive'){R(4,1,6,2,'#c29061');R(3,3,8,3,'#e8bc5a');R(2,6,10,3,'#d8a84a');R(2,9,10,3,'#b8873a');R(6,9,2,3,'#2a1612')}
 if(id==='goat'){R(2,6,8,4,'#a9764a');R(9,3,4,5,'#a9764a');R(10,1,1,2,'#e8dcc0');R(12,5,1,1,'#fff');R(3,10,1,3,'#3a2418');R(8,10,1,3,'#3a2418')}
 if(id==='well'){R(2,1,10,2,'#c0394a');R(3,3,1,5,'#8a5a3a');R(10,3,1,5,'#8a5a3a');R(2,8,10,5,'#8e8a9c');R(3,8,8,1,'#3a88c0');R(9,9,3,4,'#62607a')}
 if(id==='lamp'){disc(R,7,6,6,6,'#ffd24a33');R(5,3,5,1,'#4a3038');R(5,4,5,6,'#ffd24a');R(6,6,3,3,'#fff4c0');R(5,10,5,1,'#4a3038');R(7,11,1,3,'#5f3d29')}
 if(id==='wall'){R(1,3,12,9,'#8e8a9c');R(10,3,3,9,'#62607a');for(let y=5;y<11;y+=2){R(3,y,3,1,'#2a2430');R(7,y,3,1,'#2a2430')}}
 if(id==='rest'){R(1,8,12,4,'#8a5c3e');R(2,6,10,3,'#3a6aa0');R(2,5,3,2,'#f4efe2');R(1,12,2,1,'#5a3424');R(11,12,2,1,'#5a3424')}
},'#150c1a'))}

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
