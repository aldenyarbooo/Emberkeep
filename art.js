// All artwork is drawn in code, so it works offline.
const SKINS=['#f6d3b8','#e0ac85','#c08560','#8d5a3b','#5c3a27'];
const HAIRS=['#1d1712','#5a3620','#a8652e','#d8b26a','#c9c4bd'];
const STYLES=['Short','Long','Tied'];
function figure(h,eq,cloak){
 const skin=SKINS[h.skin]||SKINS[1],hair=HAIRS[h.hair]||HAIRS[0],col=(CLOAKS[cloak]||CLOAKS.moss).col,a=eq.armor,w=eq.weapon;
 const body={clothes:'#8a6f52',leather:'#6b4327',mail:'#8b919b',plate:'#c3c9d4',bark:'#5d7a3e'}[a]||'#8a6f52';
 let s=`<path d="M32 58Q14 100 20 144L80 144Q86 100 68 58Z" fill="${col}"/>`;
 if(h.style===1)s+=`<path d="M33 30Q28 60 36 70L64 70Q72 60 67 30Z" fill="${hair}"/>`;
 s+=`<path d="M38 108h10v36H38zM52 108h10v36H52z" fill="#3b3142"/><path d="M36 138h13v12H34zM51 138h13l2 12H51z" fill="#2a1e18"/>`;
 s+=`<path d="M35 58Q50 52 65 58L63 112H37Z" fill="${body}"/><path d="M36 62L27 98l7 3 9-30zM64 62l9 36-7 3-9-30z" fill="${body}"/><circle cx="30" cy="102" r="5" fill="${skin}"/><circle cx="70" cy="102" r="5" fill="${skin}"/>`;
 if(a==='mail')for(let y=64;y<106;y+=6)s+=`<path d="M38 ${y}q3 4 6 0q3 4 6 0q3 4 6 0q3 4 6 0" fill="none" stroke="#565c66"/>`;
 if(a==='plate')s+='<path d="M39 60h22l-3 30-8 6-8-6z" fill="#e3e7ee"/><circle cx="35" cy="62" r="8" fill="#a9b0bd"/><circle cx="65" cy="62" r="8" fill="#a9b0bd"/>';
 if(a==='bark')s+='<path d="M40 62q10 20 0 44M58 62q-8 24 2 44" stroke="#b7d98a" stroke-width="2" fill="none"/>';
 s+=`<rect x="37" y="92" width="26" height="6" fill="#3a2718"/><rect x="47" y="91" width="6" height="8" fill="#e0b24d"/><path d="M38 57L50 70L62 57" fill="none" stroke="${col}" stroke-width="6"/>`;
 s+=`<circle cx="50" cy="38" r="17" fill="${skin}"/><path d="M32 39Q30 18 50 19Q71 18 68 40Q62 28 56 27Q46 34 32 39Z" fill="${hair}"/>`;
 if(h.style===2)s+=`<circle cx="67" cy="24" r="8" fill="${hair}"/>`;
 s+='<circle cx="44" cy="40" r="1.8" fill="#221a20"/><circle cx="56" cy="40" r="1.8" fill="#221a20"/><path d="M45 48q5 3 10 0" stroke="#7a4a3a" fill="none"/>';
 const wx=72;
 if(w==='knife')s+=`<path d="M70 101l6 20-6-3-4-14z" fill="#cfd4dc"/>`;
 if(w==='bow'||w==='frostbow')s+=`<path d="M${wx} 58Q98 102 ${wx} 146" fill="none" stroke="${w==='bow'?'#9a6b3c':'#a8e4ff'}" stroke-width="4"/><path d="M${wx} 58V146" stroke="#ddd" stroke-width=".8"/>`;
 if(w==='spear')s+=`<path d="M70 30V150" stroke="#8a5c35" stroke-width="3.5"/><path d="M70 12l7 20H63z" fill="#cfd4dc"/>`;
 if(w==='axe')s+=`<path d="M70 58V140" stroke="#8a5c35" stroke-width="4"/><path d="M70 60q22-6 20 22q-8-10-20-8z" fill="#bfc6d0"/>`;
 if(w==='sword'||w==='rootblade'){const c=w==='sword'?'#dfe5ee':'#b7f09a';s+=`<path d="M67 100L77 40l5 1-9 61z" fill="${c}"/><path d="M62 99l18 4" stroke="#e0b24d" stroke-width="4"/>`}
 return s;
}
const hours=()=>{const d=new Date();return d.getHours()+d.getMinutes()/60};
function moon(x,y,r){
 const age=(((Date.now()/864e5-10962.76)%29.53)+29.53)%29.53/29.53; // 0 new, .5 full
 const lit=(1-Math.cos(age*2*Math.PI))/2,dx=(age<.5?-1:1)*2*r*lit;
 return `<clipPath id="mc"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><circle cx="${x}" cy="${y}" r="${r}" fill="#efe9d6"/><circle cx="${x+dx}" cy="${y}" r="${r}" fill="#262743" clip-path="url(#mc)"/>`;
}
const pine=(x,y,h,c,dur)=>`<g><path d="M${x} ${y-h}L${x+h*.22} ${y-h*.55}H${x+h*.12}L${x+h*.3} ${y-h*.25}H${x+h*.16}L${x+h*.36} ${y}H${x-h*.36}L${x-h*.16} ${y-h*.25}H${x-h*.3}L${x-h*.12} ${y-h*.55}H${x-h*.22}Z" fill="${c}"/>${dur?`<animateTransform attributeName="transform" type="rotate" values="-.7 ${x} ${y};.9 ${x} ${y};-.7 ${x} ${y}" dur="${dur}s" repeatCount="indefinite"/>`:''}</g>`;
function smoke(x,y,drift){
 let s='';for(let i=0;i<4;i++)s+=`<circle cx="${x}" cy="${y}" r="3" fill="#cfc8d0" opacity="0"><animate attributeName="cy" values="${y};${y-55}" dur="4s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="cx" values="${x};${x+drift}" dur="4s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="r" values="2;9" dur="4s" begin="${i}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".45;0" dur="4s" begin="${i}s" repeatCount="indefinite"/></circle>`;
 return s;
}
// returns [solid shape, lit parts drawn above the night shade]
function cabin(x,y,w,h,roof,wall){
 let logs='';for(let i=6;i<h;i+=6)logs+=`M${x} ${y-i}h${w}`;
 return [`<ellipse cx="${x+w/2}" cy="${y}" rx="${w*.65}" ry="5" fill="#000" opacity=".3"/><rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${wall}"/><path d="${logs}" stroke="#3a261b" stroke-width="1"/><path d="M${x-7} ${y-h+2}L${x+w/2} ${y-h-w*.36}L${x+w+7} ${y-h+2}Z" fill="${roof}"/><path d="M${x-7} ${y-h+2}L${x+w/2} ${y-h-w*.36}L${x+w+7} ${y-h+2}" fill="none" stroke="#c39a61" stroke-width="2"/><rect x="${x+w*.42}" y="${y-h*.62}" width="${w*.18}" height="${h*.62}" fill="#2a1a14"/>`,
 `<rect x="${x+w*.12}" y="${y-h*.65}" width="7" height="8"/><rect x="${x+w*.74}" y="${y-h*.65}" width="7" height="8"/>`];
}
function townScene(o){
 const {hero,equip,cloak,built,sky,kind}=o,hr=hours(),rise=sky.rise??7,set=sky.set??18;
 const night=hr<rise-.6||hr>set+.6,twi=!night&&(Math.abs(hr-rise)<.9||Math.abs(hr-set)<.9);
 const cloud=sky.cloud??({clear:5,cloudy:60,fog:80,rain:90,snow:90,storm:100}[kind]);
 const grey=cloud>75,wind=sky.wind??8,drift=8+Math.min(wind,50),sway=Math.max(2.5,9-wind/5).toFixed(1);
 const m=new Date().getMonth(),winter=m===11||m<2,fall=m>7&&m<11;
 const top=night?'#0b0d22':twi?'#3b2b5c':grey?'#5d6777':'#3f74a8',low=night?'#22264a':twi?'#e88a5a':grey?'#99a1ad':'#a9d2e4';
 let s=`<svg viewBox="0 0 360 260" width="100%" role="img" aria-label="Your settlement" style="border-radius:16px;display:block"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset=".6" stop-color="${low}"/></linearGradient><radialGradient id="gl"><stop offset="0" stop-color="#ffb04a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="260" fill="url(#sk)"/>`;
 if(night){for(let i=0;i<45-cloud*.35;i++)s+=`<circle cx="${i*83%360}" cy="${i*37%95}" r="${i%7?0.7:1.3}" fill="#fff" opacity="${.4+i%5/8}"/>`;
  const t=((hr-set+24)%24)/((rise-set+24)%24);s+=moon(40+280*t,70-40*Math.sin(Math.PI*t),12)}
 else{const t=Math.max(0,Math.min(1,(hr-rise)/(set-rise))),x=30+300*t,y=100-70*Math.sin(Math.PI*t);s+=`<circle cx="${x}" cy="${y}" r="30" fill="url(#gl)"/><circle cx="${x}" cy="${y}" r="13" fill="${twi?'#ffb36b':'#ffe39a'}"/>`}
 const clouds=Math.round(cloud/100*11),cc=kind==='storm'?'#3b3a4c':night?'#3d4060':grey?'#c3c7cf':'#f3eef0';
 for(let i=0;i<clouds;i++){const y=18+i*23%58,z=.7+i%3*.25,dur=Math.round(1400/drift+i*3);
  s+=`<g opacity="${grey?.92:.8}"><g fill="${cc}" transform="translate(0 ${y}) scale(${z})"><ellipse rx="34" ry="9"/><ellipse cx="-9" cy="-6" rx="15" ry="10"/><ellipse cx="11" cy="-7" rx="18" ry="12"/></g><animateTransform attributeName="transform" type="translate" from="-60 0" to="${420/1} 0" dur="${dur}s" begin="-${Math.round(dur*(i*.618%1))}s" repeatCount="indefinite"/></g>`}
 // mountains, far forest, ground
 s+='<path d="M0 150L45 78L78 120L128 52L182 128L228 74L268 118L312 62L360 124V180H0Z" fill="#5b6488"/><path d="M128 52L146 78L134 74L126 86L118 72L110 78ZM312 62L330 86L318 82L310 94L302 80L295 86ZM45 78L58 96L48 92L38 100L34 94ZM228 74L242 94L230 90L220 98L215 92Z" fill="#eef1fa"/>';
 for(let i=0;i<26;i++)s+=pine(i*15-4,166+i*7%11,34+i*13%22,'#2c4a46');
 const ground=winter?'#8f9ba0':fall?'#5d5a36':'#3f6040';
 s+=`<path d="M0 166Q90 150 180 164T360 160V260H0Z" fill="${ground}"/><path d="M165 260Q150 232 180 222Q205 214 196 190L204 190Q222 216 200 228Q185 238 210 260Z" fill="${winter?'#6f6a68':'#7a6248'}"/>`;
 // Grandmother Oak
 const leaf=winter?'#3f4d4a':fall?'#8a5a2c':'#2f5236';
 s+=`<path d="M22 200Q34 170 28 110L20 86L36 104L40 74L48 104L68 88L54 114Q50 172 70 200L52 194L44 204L36 194Z" fill="#3b2a24"/>`+[[14,82,26],[44,62,32],[74,86,24],[36,92,22],[62,66,20]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${leaf}"/>`).join('')+'<path d="M40 150h8v12h-8z" fill="#e8e2d0" opacity=".8"/>';
 s+=pine(345,205,95,'#1f3a34',sway)+pine(318,188,62,'#26443c',sway);
 const lit=[],add=c=>{s+=c[0];lit.push(c[1])};
 if(built.palisade)for(let x=84;x<300;x+=9)s+=`<path d="M${x} 188v-19l3.5-7 3.5 7v19z" fill="#6b4c33" stroke="#3a261b" stroke-width=".8"/>`;
 if(built.watch){s+='<path d="M236 192L245 112M266 192L257 112M239 170L262 140M263 170L240 140" stroke="#4a3122" stroke-width="4" fill="none"/><rect x="236" y="98" width="30" height="18" fill="#6b4c33"/><path d="M231 99L251 80L271 99Z" fill="#5a2f34"/>';lit.push('<rect x="247" y="102" width="8" height="8"/>')}
 if(built.longhouse)add(cabin(88,200,70,30,'#6d3b35','#7a5638'));
 else s+='<path d="M92 204L120 170L148 204Z" fill="#b9a27c"/><path d="M120 170L130 204H110Z" fill="#3a2c24"/>';
 if(built.lodge)add(cabin(268,212,44,26,'#3f5540','#6e4c33'));
 else s+='<path d="M262 210L284 184L306 210Z" fill="#a08a68"/><path d="M284 184L292 210H276Z" fill="#3a2c24"/>';
 if(built.herbs){add(cabin(46,232,34,22,'#4c6a4a','#8a7352'));s+='<path d="M50 214v7M57 213v9M74 214v7" stroke="#9fc47a" stroke-width="3"/>'}
 if(built.smithy){add(cabin(296,246,44,28,'#4a4650','#77706a'));lit.push('<rect x="313" y="232" width="12" height="14" fill="#ff7a2e"/>');s+='<path d="M278 244h14v-4h-18zM282 246h6v6h-6z" fill="#2b2b33"/>'}
 if(built.trade)s+='<rect x="84" y="232" width="46" height="14" fill="#7a5638"/><path d="M80 218h54l-6-12H86z" fill="#a8434a"/><path d="M95 206l-4 12M107 206v12M119 206l4 12" stroke="#e9ddc0" stroke-width="5"/><path d="M86 218v30M128 218v30" stroke="#4a3122" stroke-width="3"/><circle cx="96" cy="229" r="4" fill="#d98b3a"/><circle cx="108" cy="229" r="4" fill="#8fae54"/>';
 const person=(x,y,z,h,e,c)=>`<ellipse cx="${x+50*z}" cy="${y+150*z}" rx="${26*z}" ry="3" fill="#000" opacity=".3"/><g transform="translate(${x} ${y}) scale(${z})">${figure(h,e,c)}</g>`;
 s+=person(134,188,.34,hero,equip,cloak)+person(205,192,.3,{skin:2,hair:1,style:2},{armor:'leather',weapon:'bow'},'moss')+person(228,190,.29,{skin:0,hair:4,style:1},{armor:'clothes'},'midnight');
 if(night)s+=`<path d="M0 55L45 78L128 52L228 74L312 62L360 100V260H0Z" fill="#0a0c28" opacity=".48"/>`;
 else if(twi)s+='<rect y="120" width="360" height="140" fill="#b4486a" opacity=".13"/>';
 s+=`<g fill="${night||twi?'#ffd478':'#2b2130'}">${lit.join('')}</g>`;
 // campfire
 s+=`<circle cx="188" cy="232" r="${night?62:40}" fill="url(#gl)"/><path d="M174 240l28-6M174 234l28 6" stroke="#4a2b1c" stroke-width="5" stroke-linecap="round"/><g><path d="M188 208Q204 228 195 237H181Q172 228 188 208Z" fill="#f0752c"/><path d="M188 219Q196 231 192 236H184Q180 231 188 219Z" fill="#ffd86b"/><animateTransform attributeName="transform" type="translate" values="0 0;.8 -1.5;-.8 0;0 0" dur=".7s" repeatCount="indefinite"/></g>`+smoke(188,206,drift);
 if(built.longhouse)s+=smoke(140,150,drift);
 const heavy=Math.min(1,(sky.precip??1)/3);
 if(kind==='rain'||kind==='storm'||kind==='snow'){const snow=kind==='snow',n=Math.round(35+heavy*75);
  for(let i=0;i<n;i++){const x=i*47%380,y=i*61%250;s+=`<g>${snow?`<circle cx="${x}" cy="${y}" r="${1+i%3*.5}" fill="#fff"/>`:`<path d="M${x} ${y}l-${1+wind/12} 11" stroke="#bcd3f5" stroke-width="1" opacity=".8"/>`}<animateTransform attributeName="transform" type="translate" from="0 -30" to="-${wind/5} 30" dur="${snow?3.5:.55}s" repeatCount="indefinite"/></g>`}}
 if(kind==='storm')s+='<rect width="360" height="260" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;0;.6;0;.3;0;0" keyTimes="0;.9;.91;.93;.94;.96;1" dur="9s" repeatCount="indefinite"/></rect>';
 if(kind==='fog')s+='<rect y="90" width="360" height="170" fill="#d5d3de" opacity=".42"/>';
 return s+'</svg>';
}
function mapSvg(view,state){
 let s=`<svg id="mapsvg" viewBox="${view}" width="100%" role="img" aria-label="Map of Orrowen" style="display:block;aspect-ratio:1000/760"><rect x="-500" y="-500" width="2000" height="1800" fill="#41606a"/>`;
 for(let i=0;i<90;i++)s+=`<path d="M${i*137%1040-20} ${i*89%780-10}q6 -5 12 0t12 0" fill="none" stroke="#7fa0a5" opacity=".6"/>`;
 s+='<path d="M60 130Q180 40 330 80T620 60Q760 40 900 90Q960 190 880 250Q830 330 850 420Q790 500 690 500Q660 580 590 640Q500 720 390 680Q260 710 170 620Q60 580 100 460Q30 370 90 300Q40 210 60 130Z" fill="#d9c49a" stroke="#6b5234" stroke-width="4"/>';
 for(const [x,y,rx,ry] of [[780,580,52,36],[880,655,38,28],[800,695,26,18],[715,620,20,14],[935,560,24,30]])s+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#d9c49a" stroke="#6b5234" stroke-width="3"/>`;
 for(let i=0;i<58;i++){const x=140+i*97%620,y=95+i*41%130,h=22+i*7%24;s+=`<path d="M${x-h*.7} ${y+h*.6}L${x} ${y-h*.6}L${x+h*.7} ${y+h*.6}" fill="#c2ae88" stroke="#5a452c" stroke-width="2"/><path d="M${x-h*.25} ${y-h*.17}L${x} ${y-h*.6}L${x+h*.25} ${y-h*.17}l-${h*.2} -3z" fill="#fbf6ea"/>`}
 for(let i=0;i<170;i++){const x=130+i*73%330+(i%5)*6,y=320+i*47%270;s+=`<path d="M${x} ${y-12}l7 14h-14zM${x} ${y+2}v5" fill="#6d7f4d" stroke="#44522f" stroke-width="1.5"/>`}
 for(let i=0;i<28;i++){const x=450+i*31%120,y=590+i*17%70;s+=`<path d="M${x} ${y}h14M${x+3} ${y}l-2-7M${x+8} ${y}v-9M${x+11} ${y}l3-7" stroke="#6f7a55" fill="none" stroke-width="1.5"/>`}
 s+='<path d="M430 180C470 290 330 340 390 420S420 480 398 505S520 540 610 520S700 560 690 500" fill="none" stroke="#4f7680" stroke-width="7" stroke-linecap="round"/>';
 s+='<path d="M560 395h90M560 395v26M575 395q10 18 20 0M595 395q10 18 20 0M615 395v26M700 350v-22h9v22M716 356v-34h10v34M734 350v-14h9v14M862 168l6-48 6 48z" fill="#b59f78" stroke="#5a452c" stroke-width="2.5"/>';
 const label=(x,y,t,z=17)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="${z}" fill="#4a3620" stroke="#d9c49a" stroke-width="4" paint-order="stroke">${t}</text>`;
 // unexplored fog with clear circles around what is known
 s+='<defs><radialGradient id="hole"><stop offset=".55" stop-color="#000"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient><mask id="fog" maskUnits="userSpaceOnUse" x="-500" y="-500" width="2000" height="1800"><rect x="-500" y="-500" width="2000" height="1800" fill="#fff"/>';
 for(const p of PLACES)if(state(p)==='known')s+=`<circle cx="${p.x}" cy="${p.y}" r="${p.id==='home'?125:85}" fill="url(#hole)"/>`;
 s+='</mask></defs><rect x="-500" y="-500" width="2000" height="1800" fill="#2a2535" opacity=".8" mask="url(#fog)"/>';
 const faint=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Georgia,serif" font-size="24" letter-spacing="5" fill="#e8d9b4" opacity=".65">${t}</text>`;
 s+=faint(470,105,'THE HOARFANGS')+faint(235,610,'THE MOSSDEEP')+faint(720,290,'VHAL')+faint(820,745,'SALT CROWNS');
 for(const p of PLACES){const st=state(p);if(st==='hidden')continue;
  s+=`<g data-place="${p.id}"><circle cx="${p.x}" cy="${p.y}" r="24" fill="transparent"/>`+(st==='known'?(p.id==='home'?`<path d="M${p.x} ${p.y-16}q13 14 6 22h-12q-7-8 6-22z" fill="#d9621f" stroke="#fff2cf" stroke-width="2"/>`:`<circle cx="${p.x}" cy="${p.y}" r="7" fill="#8e2f36" stroke="#fff2cf" stroke-width="2"/>`)+label(p.x,p.y+26,p.n):`<circle cx="${p.x}" cy="${p.y}" r="12" fill="#2a2535" stroke="#e8d9b4" stroke-width="2"/><text x="${p.x}" y="${p.y+6}" text-anchor="middle" font-size="17" fill="#e8d9b4">?</text>`)+'</g>'}
 return s+'</svg>';
}
