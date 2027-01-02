// Sound, perfect days, monuments, tapping the town, letters, the weekly chronicle, fireworks and the dragon.

// ---------- sound (made on the phone, so it works offline) ----------
let AC=null,rain=null,hiss=null;
const soundOn=()=>S.sound!==false;
function audio(){
 if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C()}catch(e){return null}}
 if(AC.state!=='running')AC.resume();
 return AC;
}
['touchend','pointerup','click'].forEach(n=>document.addEventListener(n,()=>{if(soundOn())audio()},true));
function tone(f,at,dur,type,vol){
 const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+at;
 o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.02);
}
function noise(){if(!hiss){hiss=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=hiss.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}return hiss}
function burst(at,dur,type,freq,vol){
 const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),t=AC.currentTime+at;
 s.buffer=noise();f.type=type;f.frequency.value=freq;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 s.connect(f);f.connect(g);g.connect(AC.destination);s.start(t,Math.random()*.5);s.stop(t+dur+.02);
}
const SFX={
 coin:()=>{tone(1319,0,.07,'square',.035);tone(1760,.07,.18,'square',.035)},
 chime:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.55,'triangle',.08)),
 tap:()=>tone(520,0,.07,'triangle',.07),
 boom:()=>{burst(0,.6,'lowpass',420,.25);for(let i=0;i<8;i++)burst(.15+Math.random()*.5,.03,'highpass',3000,.06)}
};
function sfx(n){if(soundOn()&&AC)SFX[n]()}
// the fire crackles (and the rain falls) while you are looking at your town
setInterval(()=>{
 const live=soundOn()&&AC&&AC.state==='running'&&!document.hidden&&tab==='town';
 const wet=live&&['rain','storm'].includes(kindOf(sky.code));
 if(wet&&!rain){const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noise();s.loop=true;f.type='lowpass';f.frequency.value=1400;g.gain.value=.035;s.connect(f);f.connect(g);g.connect(AC.destination);s.start();rain=s}
 if(!wet&&rain){rain.stop();rain=null}
 if(!live)return;
 if(Math.random()<.45)burst(Math.random()*.1,.015+Math.random()*.03,'bandpass',900+Math.random()*2800,.04+Math.random()*.08);
 if(newYear()&&Math.random()<.07)SFX.boom();
},130);

// ---------- perfect days ----------
// everything daily done or held; weekly goals do not block it
function perfectOn(L){
 const daily=S.habits.filter(h=>h.type==='bad'||!(h.goal<7)),need=daily.length?daily:S.habits;
 return need.length>0&&need.every(h=>L[h.id]===1);
}
const perfect=n=>perfectOn(S.log[key(day(n))]||{});
const lanternsUp=()=>perfect(0)||(new Date().getHours()<5&&perfect(1));
function lanterns(R,t){
 for(let i=0;i<26;i++){
  const y=Math.round(362-((t*(.7+(i%3)*.25)+hash('ly'+i)%390)%390)),x=Math.round(-18+hash('lx'+i)%272+Math.sin((t+i*7)/9)*4);
  disc(R,x+1,y+2,5,5,'#ffb04a22');R(x,y,3,4,'#ff9a3c');R(x+1,y+1,1,2,'#fff0a0');R(x,y+4,3,1,'#8a3a1a');
 }
}

// ---------- monuments ----------
// built from total days, so a missed day never takes one away
const TIERS=[[7,'Banner'],[30,'Stone pillar'],[100,'Golden statue']];
const TIER_COL={might:'#c0394a',lore:'#3a6ac0',wits:'#d8a030',spirit:'#8a5ac8',resolve:'#3f8a5a'};
const MON_SPOTS=[[109,206],[133,206],[109,222],[133,222],[109,237],[133,237],[96,198],[147,197]];
const tierOfDays=n=>TIERS.filter(t=>n>=t[0]).length;
// habits you are quitting count your longest run of held days, so a monument once raised stays
function bestRun(h){
 let best=0,run=0,prev=0;
 for(const k of Object.keys(S.log).sort()){if(S.log[k][h.id]!==1)continue;const d=Date.parse(k);run=d-prev===864e5?run+1:1;prev=d;best=Math.max(best,run)}
 return best;
}
const monDays=h=>h.type==='bad'?bestRun(h):total(h);
const monuments=()=>S.habits.map(h=>({h,n:monDays(h),tier:tierOfDays(monDays(h)),col:TIER_COL[feedOf(h)]||'#c0394a'})).filter(m=>m.tier).sort((a,b)=>b.tier-a.tier||b.n-a.n).slice(0,8);
const monumentArt=(tier,col)=>once('mon'+tier+col,()=>tier===1?sprite(8,16,R=>{R(1,0,1,16,'#8a5a3a');R(0,15,3,1,'#5f3d29');R(2,1,5,8,col);R(2,1,5,1,'#ffd24a');R(4,4,1,2,'#ffe9a0');R(2,9,2,1,col);R(5,9,2,1,col)})
 :tier===2?sprite(8,17,R=>{R(1,6,6,9,'#8a87a0');R(5,6,2,9,'#6a6780');R(0,15,8,2,'#57546a');R(0,5,8,1,'#d8d0e8');R(2,8,2,4,col);R(3,1,2,4,'#ff7a28');R(3,2,1,3,'#ffd24a');R(4,0,1,2,'#ffd24a')})
 :sprite(11,19,R=>{R(1,14,9,4,'#8a87a0');R(0,17,11,2,'#57546a');R(1,14,9,1,'#d8d0e8');R(4,1,3,3,'#ffd24a');R(3,4,5,6,'#e8b030');R(4,10,1,4,'#d8a020');R(6,10,1,4,'#d8a020');R(9,0,1,10,'#ffe9a0');R(8,5,2,1,'#e8b030');R(1,5,2,5,col);R(4,5,3,1,'#fff4c0')}));
function monumentList(){
 const rows=S.habits.map(h=>{const n=monDays(h),t=tierOfDays(n),next=TIERS[t],row=h.type==='bad'?' in a row':'';
  return `<div class="entry"><b>${esc(h.name)}</b><div class="dim">${t?TIERS[t-1][1]+' raised':'No monument yet'} · ${n} day${n===1?'':'s'}${row}${next?' · '+next[1].toLowerCase()+' at '+next[0]:''}</div></div>`}).join('');
 return fold('monuments','Monuments · '+monuments().length,rows||'<div class="dim">Add a habit to begin.</div>');
}

// ---------- tap the town ----------
const RUMORS={
 fire:{any:['A pot has been left to keep warm. It smells of onions.','The ground here is dry, even where it has no right to be.','A log settles and throws sparks.'],night:['The fire burns low, blue at the edges.','Someone is telling a story badly, and nobody wants them to stop.'],wet:['The rain hisses on the stones and never puts the fire out.'],snow:['Not one flake lands within ten paces.']},
 tent:{any:['Your bedroll, still warm.','A half-mended boot waits for you.'],night:['The canvas glows. Something small runs across the roof.']},
 longhouse:{any:['“A man in Wenlow sold the same cow three times.”','“My grandfather swore the Mossdeep moves at night. He was not a drinking man. Mostly.”','Someone has carved a tally into a table. Nobody will say what it counts.'],night:['Every bench is full and the singing is off key.'],wet:['Wet coats steam by the hearth. The talk is all of floods.']},
 palisade:{any:['A sentry has been notching days into one timber.','A deep print outside, pointed toward the camp. Probably an elk.'],night:['A voice calls the hour from the far corner. It is answered.']},
 lodge:{any:['Arrow shafts dry in bundles by the door.','Deer paths are scratched into a hide. Half are crossed out.'],night:['Someone is still stringing a bow by one candle.']},
 herbs:{any:['Something in a jar is ticking.','The shelves smell of mint, vinegar and something older.'],night:['A green light moves behind the shutters.']},
 smithy:{any:['The hammer stops long enough for someone to say “again”, and starts.','A horseshoe hangs upside down over the door, on purpose.'],night:['The coals breathe red in the dark.']},
 watch:{any:['From up there you can see rain three valleys off.','The sentry has named every crow.'],night:['Far to the east, one light that was not there yesterday.']},
 trade:{any:['“Salt is up. Nails are down. Gossip is free.”','A crate with a mark nobody knows. Nobody ordered it.'],night:['The stalls are roped shut. A cat guards the cheese.']},
 shrine:{any:['Small offerings: a button, a blue feather, a drawing of the oak.','The stone is warm on the side that faces your fire.'],night:['The candles are lit, and nobody admits to lighting them.']},
 archive:{any:['A scholar is arguing with a page.','One shelf is labelled “not yet”.'],night:['Pages turn in an empty room.']}
};
let taps=0;
function rumor(id){
 if(id.startsWith('mon')){const m=monuments()[+id.slice(3)];return m?`A ${TIERS[m.tier-1][1].toLowerCase()} for ${esc(m.h.name)}: ${m.n} days${m.h.type==='bad'?' in a row':''}. You did that.`:''}
 if(id==='dragon')return DRAGON_LINES[dragonStage()][taps++%DRAGON_LINES[dragonStage()].length];
 if(id.startsWith('mark'))return (townMarks()[+id.slice(4)]||{}).why||'';
 if(id.startsWith('guest'))return 'Come to your fire. You can answer them below.';
 if(id==='trap')return 'Sharpened stakes and snares. Somebody is going to regret the south path.';
 const r=RUMORS[id];if(!r)return'A good solid piece of work.';
 const hr=new Date().getHours(),k=kindOf(sky.code),extra=[];
 if(id==='lodge'&&K())extra.push('Kestra does not look up. “If you are going to stand there, hold this.”');
 if(id==='herbs'&&O())extra.push('Orrin writes something down, looks at you, and underlines it.');
 if(id==='fire'&&BR())extra.push('Brannoc hums one low note and the embers lean toward him.');
 const pool=[...(hr<5||hr>=20?r.night||[]:[]),...(k==='rain'||k==='storm'?r.wet||[]:[]),...(k==='snow'?r.snow||[]:[]),...extra,...r.any];
 return pool[taps++%pool.length];
}
document.addEventListener('click',e=>{
 if(e.target.id!=='town')return;
 const r=e.target.getBoundingClientRect(),x=(e.clientX-r.left)*VW/r.width,y=(e.clientY-r.top)*VH/r.height;
 const hit=[...(e.target.hits||[])].reverse().find(h=>x>=h.x-3&&x<=h.x+h.w+3&&y>=h.y-3&&y<=h.y+h.h+3),box=$('#say');
 if(!hit||!box)return;
 box.innerHTML=`<b>${esc(hit.n)}</b><div>${rumor(hit.id)}</div>`;box.hidden=false;sfx('tap');
});

// ---------- letters ----------
// each reply: [what you say, what comes of it, gold gained or spent]
const LETTERS=[
 {id:'m1',from:'Tamsin, of Wenlow',t:'Is it true your fire keeps the snow off? My gran says nowhere does that any more. Please write and say what it is like. I am eight and I can read nearly all words.',
  c:[['Tell her the truth','You write about the cold mornings as well as the warm ground. She keeps the letter under her pillow.'],['Make it sound grander','You give yourself a great hall and a hundred lamps. Now you will have to build them.'],['Send her a pressed oak leaf','The leaf arrives still green. Her gran goes very quiet when she sees it.']]},
 {id:'m2',from:'Ferro, a mapmaker',t:'I am redrawing the west, and there is a blot where your camp should be. Is it worth a dot? I charge nothing for small ones.',
  c:[['A proud, large dot','He draws it with a little flame beside it, and encloses a coin from a curious reader.',1],['A small dot, off the road','“Wise,” he writes back. “Small dots sleep better.”'],['Leave it off','“Then it shall be our secret, and the blot can stay.”']]},
 {id:'m3',from:'Mab, at Heron Ford',t:'Your people keep crossing at my ford and paying me in good mornings. I am fond of good mornings. I am fonder of coin.',
  c:[['Pay her a coin','She sends back a smoked eel and the news that the river is kind this month.',-1],['Offer a day of mending','You spend an afternoon on her boat. She pays you for the second half of it.',1],['Ask what she sees on the water','“Lamps, some nights, going upstream. I do not wave.”']]},
 {id:'m4',from:'No name given',t:'I stood on the ridge last night and watched your fire a long while. I did not come down. Should I have?',
  c:[['There is always room by the fire','No answer comes. But someone has stacked wood by your gate.'],['Yes, and bring your name','“I will have to find it first,” says a note left under a stone.'],['Not if you hide in the dark','“Fair,” says the note. “I will come by daylight, when I am braver.”']]},
 {id:'m5',from:'A bell-founder of Skarn',t:'We pour a bell at midwinter, and by custom a stranger names it. You are the strangest person we have heard of. What shall it be?',
  c:[['Patience','“A slow name for a slow bell. It will ring a long time.”'],['Second Wind','“Good. Some mornings that is all a person needs to hear.”'],['Porridge','There is a long silence, and then: “The founder has wept laughing. Porridge it is.”',1]]},
 {id:'m6',need:'m1',from:'Tamsin, of Wenlow',t:'I showed your letter to everyone. A boy says you are made up. Send me something that proves you are not.',
  c:[['A stone from beside your fire','The stone is still warm when it reaches her. The boy has nothing further to say.'],['A promise to visit','She has begun sweeping the step every morning, just in case.'],['Tell her some real things need no proof','“Gran says that too,” she writes. “I think you are both being difficult.”']]},
 {id:'m7',from:'Brother Anselm, of a far shrine',t:'I ask this of everyone who keeps a fire. On the mornings you do not wish to rise, what gets you up?',
  c:[['The people who count on me','“Then you are never rising alone. Let them count on you to rest, too.”'],['Prayer','“A door that is open at any hour. I am glad you know where it is.”'],['Stubbornness','“An underrated virtue. Be stubborn about being kind to yourself as well.”']]},
 {id:'m8',need:'m4',from:'The one on the ridge',t:'I came by daylight. You were busy, and it looked like good work, so I did not interrupt. I left something.',
  c:[['Look by the gate','A little purse, old coin and a sprig of heather. No tracks.',2],['Leave a meal out for them','By morning the bowl is washed and set upside down.']]},
 {id:'m9',need:'m2',from:'Ferro, a mapmaker',t:'Your dot keeps getting bigger when I am not looking. Explain yourself.',
  c:[['We have been working','“Then keep on. I am running out of margin, and I have never been happier to.”',1],['It must be the damp','“I have checked. The damp denies it.”']]},
 {id:'m10',need:'m6',from:'Tamsin, of Wenlow',t:'I drew your fire. I did not know what you look like so I drew you very tall. When I am old enough may I come and help keep it?',
  c:[['Yes. There will be a place','She has written the date she turns sixteen on the wall, in large letters.'],['Learn everything you can first','“That is a lot of things,” she writes. “I have started.”']]}
];
const letter=id=>LETTERS.find(l=>l.id===id);
const letterText=t=>t.split('\n\n').map(p=>`<p>${p}</p>`).join('');
// one comes at once, then another after every two days you show up
function mailCheck(){
 const m=S.mail;m.done=m.done||{};
 if(m.open||(m.last&&Object.entries(S.log).filter(([k,d])=>k>m.last&&Object.values(d).includes(1)).length<2))return;
 const next=LETTERS.find(l=>m.done[l.id]==null&&!(l.until&&S.st.done[l.until])&&(!l.need||m.done[l.need]!=null||S.st.done[l.need])&&(!l.when||l.when()));
 if(next){m.open=next.id;save()}
}
function answer(i){
 const m=S.mail,l=letter(m.open),c=l&&l.c[i];if(!c)return;
 const g=c[2]||0;if(g<0&&gold()<-g)return;
 if(g<0)S.spent=(Number(S.spent)||0)-g;if(g>0)earn(g);
 if(c[3])bond(c[3]);m.done[l.id]=i;m.open='';m.show=l.id;m.last=key(day(0));save();sfx(g>0?'coin':'tap');
}
function mailCard(){
 const m=S.mail,shown=m.show&&letter(m.show),l=m.open&&letter(m.open);
 if(shown){const c=shown.c[m.done[shown.id]];return `<div class="card event"><div class="dim">${shown.from}</div><div class="dim">You wrote: ${c[0]}</div><p>${c[1]}</p>${c[2]?`<div class="dim">${c[2]>0?'+'+c[2]:'−'+-c[2]} gold</div>`:''}<button data-x="put">Put it away</button></div>`}
 if(!l)return'';
 return `<div class="card event"><b>A letter has come</b><div class="dim">From ${l.from}</div>${letterText(l.t)}${l.c.map((c,i)=>`<button class="choice" data-x="ans" data-i="${i}" ${c[2]<0&&gold()<-c[2]?'disabled':''}><span>${c[0]}</span>${c[2]<0?`<small>${tag('o1',-c[2]+' gold')}</small>`:''}</button>`).join('')}</div>`;
}
function letterFold(){
 const got=LETTERS.filter(l=>(S.mail.done||{})[l.id]!=null);
 return got.length?fold('letters','Letters · '+got.length,got.reverse().map(l=>`<div class="entry"><b>${l.from}</b><div class="dim">${letterText(l.t)}</div><div>You: ${l.c[S.mail.done[l.id]][0]}</div><div class="dim">${l.c[S.mail.done[l.id]][1]}</div></div>`).join('')):'';
}

// ---------- the Sunday chronicle ----------
// the latest finished week: it closes at six on Sunday evening
function weekEnd(back){
 const d=day(0);let off=d.getDay();if(off===0&&new Date().getHours()<18)off=7;
 d.setDate(d.getDate()-off-7*back);return d;
}
function weekStats(end){
 const w={deeds:0,held:0,perfect:0,lit:0,steps:0,sdays:0,sleep:0,zdays:0,by:{}};
 for(let i=0;i<7;i++){
  const d=new Date(end);d.setDate(d.getDate()-i);const k=key(d),L=S.log[k]||{},H=S.health[k]||{};let any=false;
  for(const h of S.habits)if(L[h.id]===1){any=true;h.type==='bad'?w.held++:w.deeds++;w.by[h.id]=(w.by[h.id]||0)+1}
  if(any)w.lit++;if(perfectOn(L))w.perfect++;
  if(+H.s){w.steps+=+H.s;w.sdays++}if(+H.z){w.sleep+=+H.z;w.zdays++}
 }
 return w;
}
function chronicle(back){
 const end=weekEnd(back),w=weekStats(end);if(!w.lit&&!w.sdays&&!w.zdays)return null;
 const prev=weekStats(weekEnd(back+1)),s=n=>n===1?'':'s',now=w.deeds+w.held,was=prev.deeds+prev.held;
 const best=S.habits.filter(h=>w.by[h.id]).sort((a,b)=>w.by[b.id]-w.by[a.id])[0],place=esc(townName());
 return {k:key(end),title:'Week ending '+end.toLocaleDateString(undefined,{month:'long',day:'numeric'}),lines:[
  w.lit>=6?`It was a mighty week in ${place}.`:w.lit>=3?`It was a steady week in ${place}.`:`It was a hard week in ${place}, and the fire stayed lit all the same.`,
  `You did ${w.deeds} deed${s(w.deeds)} and held the line ${w.held} time${s(w.held)}, showing up on ${w.lit} of 7 days.`,
  w.perfect?`${w.perfect} day${s(w.perfect)} ended with lanterns in the sky.`:'',
  best?`Your surest thing was ${esc(best.name)}: ${w.by[best.id]} of 7 days.`:'',
  w.sdays?`You walked about ${Math.round(w.steps/w.sdays).toLocaleString()} steps a day.`:'',
  w.zdays?`You slept about ${(w.sleep/w.zdays).toFixed(1)} hours a night.`:'',
  !prev.lit?'':now>was?'That is more than the week before. Remember how it felt.':now<was?'Less than the week before. The next page is still blank.':'Level with the week before. Steady hands.'
 ].filter(Boolean)};
}
function chronicleList(){
 const all=Array.from({length:12},(_,i)=>chronicle(i)).filter(Boolean);
 return '<h2>Chronicle</h2>'+(all.length?all.map(c=>fold('week'+c.k,c.title,c.lines.map(x=>`<p>${x}</p>`).join(''))).join(''):'<div class="card dim">Your first week is written on Sunday evening.</div>');
}
const progressView=taskViews.Progress;
taskViews.Progress=()=>chronicleList()+progressView();

// ---------- fireworks ----------
// five minutes before the new year, the small hours after it, and again that evening
function newYear(){
 const d=new Date(),m=d.getMonth(),n=d.getDate(),h=d.getHours();
 return (m===11&&n===31&&h===23&&d.getMinutes()>=55)||(m===0&&n===1&&(h<2||h>=17));
}
function fireworks(R,t){
 const cols=['#ff6a8a','#ffd24a','#7dff9a','#8ec8ff','#d89aff','#fff4c0'];
 for(let i=0;i<9;i++){
  const period=17+i,age=(t+i*9)%period,n=Math.floor((t+i*9)/period),x=28+hash('x'+i+':'+n)%184,y=24+hash('y'+i+':'+n)%58,col=cols[hash('c'+i+':'+n)%cols.length];
  if(age<6){R(x,y+(6-age)*8,1,3,'#fff4c0');continue}
  const a=age-6,r=a*3;if(a>12)continue;
  if(a<3)disc(R,x,y,14,10,'#ffffff22');
  for(let k=0;k<18;k++){const q=k/18*6.283,px=Math.round(x+Math.cos(q)*r),py=Math.round(y+Math.sin(q)*r+a*a*.08);
   if(a<8){R(px,py,2,2,col);R(Math.round(x+Math.cos(q)*r*.6),Math.round(y+Math.sin(q)*r*.6+a*a*.08),1,1,'#ffffff')}else if((k+t)%2)R(px,py,1,1,col)}
 }
}

// ---------- the dragon ----------
const DRAGON_AT=[0,7,18,45,100];
const DRAGON_N=['Warm stone','Cracking stone','Hatchling','Young dragon','Great dragon'];
const DRAGON_CARE=['Warm the stone','Keep it warm','Feed it','Train with it','Fly with it'];
const DRAGON_DOES=['It sleeps by your fire.','It rocks when you talk to it.','It follows you about the camp and sets small things alight.','It gives +1 on every quest.','It gives +2 on every quest and +1 on story tests. Watch the sky over your town.'];
const DRAGON_LINES=[
 ['Warm to the touch. It turns a little toward your hand.','Something inside beats once, slowly.'],
 ['A hairline crack glows along one side.','It rocks on its own, and pretends it did not.'],
 ['It sneezes, and is astonished by the smoke.','It has stolen a spoon and will not discuss it.','It climbs your boot and falls asleep there.'],
 ['It spreads its wings to look larger. It works.','It watches you as though learning how you stand.'],
 ['It lowers its great head until its eye is level with yours. It remembers every day you kept.','The ground is warm for twenty paces around it.']
];
const DRAGON_HUES=[['#d9482b','#8e2418','#ffc25a','#a82a30'],['#4f9a48','#2c5a30','#e0e878','#2f7a62'],['#5f4ec0','#362c74','#9ee0ff','#7c3aa0'],['#e8b030','#a0661a','#fff2a8','#c4552a']];
function dragonPoints(){
 const d=S.dragon;return d?Object.entries(S.log).filter(([k,L])=>k>=d.found&&Object.values(L).includes(1)).length+(d.fed||0):0;
}
const dragonStage=()=>Math.max(0,DRAGON_AT.filter(v=>dragonPoints()>=v).length-1);
const dragonBonus=()=>S.dragon?[0,0,0,1,2][dragonStage()]:0;
// pixel shapes
function poly(R,pts,c){
 const ys=pts.map(p=>p[1]);
 for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){
  const xs=[];for(let i=0;i<pts.length;i++){const [x0,y0]=pts[i],[x1,y1]=pts[(i+1)%pts.length];if((y0<=y+.5&&y1>y+.5)||(y1<=y+.5&&y0>y+.5))xs.push(x0+(y+.5-y0)*(x1-x0)/(y1-y0))}
  xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(Math.round(xs[i]),y,Math.max(1,Math.round(xs[i+1])-Math.round(xs[i])),1,c);
 }
}
function thick(R,x0,y0,x1,y1,w0,w1,c){
 const n=Math.ceil(Math.hypot(x1-x0,y1-y0))||1;
 for(let i=0;i<=n;i++){const p=i/n,w=Math.max(1,Math.round(w0+(w1-w0)*p));R(Math.round(x0+(x1-x0)*p-w/2),Math.round(y0+(y1-y0)*p-w/2),w,w,c)}
}
function stoneArt(R,hue,cracked){
 const [body,dark,light]=hue;
 disc(R,10,12,9,9,light+'2a');
 poly(R,[[10,2],[15,7],[16,13],[13,18],[7,18],[4,13],[5,7]],body);
 poly(R,[[10,2],[15,7],[16,13],[13,18],[10,18],[11,10]],dark);
 poly(R,[[10,2],[5,7],[8,9]],light);R(7,10,1,3,'#ffffffaa');R(8,8,1,1,'#ffffff');
 R(3,18,14,2,'#5a4a78');R(5,17,2,1,'#5a4a78');R(13,17,2,1,'#5a4a78');
 if(cracked){[[10,4],[9,5],[9,6],[10,7],[11,8],[10,9],[9,10],[9,11],[10,12],[12,13],[13,14],[8,12],[7,13],[6,13]].forEach(([x,y])=>R(x,y,1,1,'#fff8d0'));R(2,5,1,1,light);R(17,8,1,1,light);R(15,3,1,1,light)}
}
function hatchlingArt(R,[body,dark,light,wing]){
 poly(R,[[9,15],[1,9],[3,14],[2,18],[9,19]],wing);poly(R,[[19,15],[27,9],[25,14],[26,18],[19,19]],wing);
 thick(R,19,21,26,23,4,2,body);thick(R,26,23,27,19,2,1,body);R(26,17,3,2,light);
 disc(R,14,18,6,5,body);disc(R,14,19,3,4,light);for(let y=17;y<23;y+=2)R(12,y,5,1,dark+'66');
 disc(R,14,9,7,6,body);R(10,11,9,4,body);R(11,14,7,1,dark);R(12,12,1,1,dark);R(16,12,1,1,dark);
 for(const x of [9,16]){R(x,6,4,4,'#ffffff');R(x+1,7,3,3,'#141020');R(x+1,7,1,1,'#ffffff')}
 thick(R,9,4,6,0,3,1,light);thick(R,19,4,22,0,3,1,light);
 R(8,22,4,2,dark);R(17,22,4,2,dark);
 poly(R,[[1,24],[2,20],[4,22],[6,19],[8,24]],'#e8e0d0');poly(R,[[21,24],[23,20],[25,23],[27,21],[28,24]],'#c8bfae');
}
// in town the great dragon keeps to a rock on the hill
const perchArt=color=>once('perch'+color,()=>sprite(52,48,R=>{
 poly(R,[[6,47],[11,37],[20,34],[34,35],[42,39],[47,47]],'#57546a');poly(R,[[11,37],[20,34],[24,40],[14,45]],'#8a87a0');
 grownArt((x,y,w,h,c)=>R(x+2,y,w,h,c),DRAGON_HUES[color]||DRAGON_HUES[0],1,true);
}));
// young and great dragons share a shape; the great one is larger, with both wings up
function grownArt(R,[body,dark,light,wing],k,great){
 const P=a=>a.map(([x,y])=>[x*k,y*k]),L=(a,b,c,d,w0,w1,col)=>thick(R,a*k,b*k,c*k,d*k,w0*k,w1*k,col),D=(x,y,rx,ry,c)=>disc(R,Math.round(x*k),Math.round(y*k),Math.round(rx*k),Math.round(ry*k),c);
 if(great){poly(R,P([[21,21],[14,3],[6,1],[9,7],[3,8],[9,12],[6,16],[16,18]]),dark);L(21,21,14,3,2,1,wing);L(14,3,6,1,1,1,wing)}
 L(30,27,40,33,6,4,body);L(40,33,45,28,4,2,body);L(45,28,43,23,2,1,body);poly(R,P([[43,25],[40,21],[44,19],[46,23]]),light);
 D(24,26,10,7,body);D(22,29,7,4,light);for(let x=17;x<28;x+=3)R(Math.round(x*k),Math.round(29*k),1,Math.round(3*k),dark);
 L(31,29,33,36,5,3,dark);R(Math.round(30*k),Math.round(36*k),Math.round(6*k),2,dark);
 L(18,23,11,12,7,5,body);L(19,25,12,15,3,2,light);
 D(10,10,5,4,body);poly(R,P([[1,10],[8,8],[10,13],[2,13]]),body);R(Math.round(2*k),Math.round(12*k),Math.round(7*k),1,dark);R(Math.round(2*k),Math.round(10*k),1,1,dark);
 R(Math.round(8*k),Math.round(8*k),Math.round(2*k)+1,Math.round(2*k),'#ffe060');R(Math.round(8*k)+1,Math.round(8*k),1,Math.round(2*k),'#141020');
 L(12,7,great?21:18,great?0:2,2.4,.6,light);L(13,9,great?20:17,great?6:7,2,.6,light);
 for(const [x,y] of [[13,11],[15,15],[17,19],[23,19],[28,21]])poly(R,P([[x,y],[x+4,y-(great?4:2)],[x+3,y+2]]),light);
 L(19,30,17,36,5,3,body);R(Math.round(14*k),Math.round(36*k),Math.round(6*k),2,dark);
 const w=great?[[23,23],[31,2],[46,4],[41,9],[45,14],[38,15],[40,21],[31,20],[29,26]]:[[23,22],[30,7],[41,10],[36,13],[38,18],[32,18],[30,24]];
 poly(R,P(w),wing);L(23,22,w[1][0],w[1][1],2,1,dark);L(w[1][0],w[1][1],w[2][0],w[2][1],1,1,dark);for(const i of great?[4,6]:[4])L(w[1][0],w[1][1],w[i][0],w[i][1],1,1,dark);
 if(great)D(20,27,3,3,'#fff0a066');
}
const dragonArt=(stage,color)=>once('dragon'+stage+':'+color,()=>{
 const hue=DRAGON_HUES[color]||DRAGON_HUES[0];
 return stage<2?sprite(20,21,R=>stoneArt(R,hue,stage===1)):stage===2?sprite(30,25,R=>hatchlingArt(R,hue)):stage===3?sprite(48,39,R=>grownArt(R,hue,1,false)):sprite(72,59,R=>grownArt(R,hue,1.52,true));
});
const flyingArt=(color,up)=>once('fly'+color+up,()=>{
 const [body,dark,light,wing]=DRAGON_HUES[color]||DRAGON_HUES[0];
 return sprite(38,24,R=>{
  poly(R,up?[[16,12],[22,1],[30,3],[26,6],[28,10],[22,13]]:[[16,13],[22,23],[31,21],[26,18],[27,14],[22,12]],dark);
  thick(R,22,13,36,11,4,1,body);poly(R,[[34,11],[37,7],[37,13]],light);disc(R,18,13,6,3,body);R(14,15,8,1,light);
  thick(R,14,12,7,9,4,3,body);disc(R,6,9,3,2,body);R(1,9,5,2,body);R(5,8,1,1,'#ffe060');thick(R,7,7,11,4,2,1,light);
  poly(R,up?[[15,12],[17,0],[25,1],[21,5],[24,8],[19,12]]:[[15,13],[17,23],[25,22],[21,18],[24,15],[19,13]],wing);
 });
});
function drawWyrm(cv,frame){
 const d=S.dragon;if(!d)return;
 const g=cv.getContext('2d'),s=dragonStage(),art=dragonArt(s,d.color),bob=calm.matches?0:Math.floor(frame/4)%2;
 g.clearRect(0,0,cv.width,cv.height);g.fillStyle='#00000066';g.fillRect((cv.width-art.width*.7)/2,cv.height-3,art.width*.7,2);
 g.drawImage(art,Math.round((cv.width-art.width)/2),cv.height-art.height-1-bob);
}
function tend(){
 const d=S.dragon,today=key(day(0));if(!d||d.last===today||gold()<1)return;
 S.spent=(Number(S.spent)||0)+1;d.fed=(d.fed||0)+1;d.last=today;save();sfx('chime');
}
function dragonView(){
 const d=S.dragon,s=dragonStage(),p=dragonPoints(),next=DRAGON_AT[s+1],today=key(day(0));
 return `<div class="card story"><div class="chap">${DRAGON_N[s]}<b>${esc(d.name||DRAGON_N[s])}</b></div><div class="framed lair"><canvas id="wyrm" width="${s<2?32:s===2?44:80}" height="${s<2?26:s===2?30:64}" role="img" aria-label="${DRAGON_N[s]}"></canvas></div>
 ${next?`<div class="dim">Something will change after ${next-p} more point${next-p===1?'':'s'} of growth.</div><div class="track"><i style="width:${(p-DRAGON_AT[s])/(next-DRAGON_AT[s])*100}%"></i></div>`:'<div class="dim">Fully grown.</div>'}
 <div class="dim">It grows 1 point for each day you keep a deed or hold the line, and 1 more when you look after it. It never shrinks.</div>
 <button class="main" data-x="tend" ${d.last===today||gold()<1?'disabled':''}>${d.last===today?'Looked after today':DRAGON_CARE[s]+' · 1 gold'}</button></div>
 ${s>=2?`<div class="card"><label class="dim">Its name<input data-wyrm maxlength="20" value="${esc(d.name||'')}" placeholder="Name your dragon"></label></div>`:''}
 <div class="card dim">${DRAGON_DOES[s]}</div>`;
}
let hsub='you';
const withDragon=heroView=>()=>!S.dragon?heroView():`<div class="seg">${[['you','You'],['dragon',dragonStage()<2?'Stone':esc(S.dragon.name||'Dragon')]].map(([id,n])=>`<button class="${hsub===id?'on':''}" data-x="hsub" data-id="${id}">${n}</button>`).join('')}</div>${hsub==='dragon'?dragonView():heroView()}`;
// the dragon's part of the story
const findStone=color=>{S.dragon={found:key(day(0)),color,name:'',fed:0,last:''}};
CHAPTERS.push(
{id:'dr1',n:'The Stone on the Stair',side:true,when:()=>!!S.st.done.c7&&!S.dragon,hint:'Go back over old ground.',start:'a',nodes:{
 a:{t:()=>['You find your glove on the thirtieth step. There is frost on every step but one.','Wedged in a crack in that one is a stone about the size of a hen’s egg. It is hot. Deep inside, something like a live coal turns over.'],
  c:[{l:'Carry it home and set it by the fire',to:'end',fx:()=>findStone(0)},{l:'Bed it in moss by the spring',to:'end',fx:()=>findStone(1)},{l:'Set it high up, in the wind',to:'end',fx:()=>findStone(2)},{l:'Keep it close against your chest',to:'end',fx:()=>findStone(3)}]},
 end:{end:true,t:()=>['Then you feel it: a second heartbeat, slow as a far drum. Whatever sleeps in there will grow as you keep your days well.','There is a new page under Hero.'],sum:()=>'You found a warm stone with a heartbeat.'}}},
{id:'dr2',n:'What Was in the Stone',side:true,when:()=>!!S.dragon&&dragonStage()>=2,hint:'Keep the stone warm.',start:'a',nodes:{
 a:{t:()=>['There is a small dry crack, and then another. A wet, furious head pushes out of the stone, looks at everything, and settles on you.','It is no lizard. Lizards do not sneeze smoke.'],
  c:[{l:'Offer it your finger',to:'bite'},{l:'Hum to it',to:'hum'},{l:'Give it your own dinner',to:'food'}]},
 bite:{t:()=>['It bites, hard enough to make a point, then wraps its whole tail around your wrist and will not let go.'],c:[{l:'Keep it',to:'end'}]},
 hum:{t:()=>['It listens with its head on one side. Then it hums back, badly, a half note higher.'],c:[{l:'Keep it',to:'end'}]},
 food:{t:()=>['It eats the lot, considers the bowl, and eats a corner of that too.'],c:[{l:'Keep it',to:'end'}]},
 end:{end:true,t:()=>['A dragon. There have been none in Orrowen since before Vhal. Somebody hid that egg on the one stair in the world where nobody would dare to look for it. It will need a name.'],sum:()=>'A dragon hatched beside your fire.'}}},
{id:'dr3',n:'The First Wind',side:true,when:()=>!!S.dragon&&dragonStage()>=3,hint:'Train with it.',start:'a',nodes:{
 a:{t:()=>['It has been climbing things. Now it climbs the highest rock it can find, opens its wings, and looks back at you to make sure you are watching.'],
  c:[{l:'Dare it to jump',to:'fly'},{l:'Stand underneath, ready to catch it',to:'fall'}]},
 fly:{t:()=>['It drops like a sack, then catches the air a hand above the grass and goes shrieking around the camp, scattering hens.'],c:[{l:'Cheer',to:'end'}]},
 fall:{t:()=>['It lands on you. On the second try it does not need you, and on the third it shows off.'],c:[{l:'Get up',to:'end'}]},
 end:{end:true,t:()=>['It comes down glowing with pride and lays its chin on your shoulder. It is getting very heavy.'],sum:()=>'Your dragon flew for the first time.'}}},
{id:'dr4',n:'Wings Over the Keep',side:true,when:()=>!!S.dragon&&dragonStage()>=4,hint:'Keep your days.',start:'a',nodes:{
 a:{t:()=>['Its shadow takes a long while to cross the camp now. It kneels on the hill behind your town and waits.','You know what it is asking.'],
  c:[{l:'Climb on',to:'ride'},{l:'Lay your hand on its brow and thank it',to:'thank'}]},
 ride:{t:()=>['The whole of Orrowen opens below you: river, forest, the far pale towers. Your fire is one bright point, and you made it that.'],c:[{l:'Come home',to:'end'}]},
 thank:{t:()=>['It closes its eyes. “I know what is under your fire,” says a voice inside your chest, the first words that it has ever given you. “My mother fought it. Keep me fed.”'],c:[{l:'Sit with it',to:'end'}]},
 end:{end:true,t:()=>['It was a stone that you could close your hand around. You did this, one day at a time.'],sum:()=>'Your dragon is grown.'}}}
);

// ---------- shared hooks ----------
const townExtras=()=>({lanterns:lanternsUp(),fireworks:newYear(),monuments:monuments(),dragon:S.dragon&&{stage:dragonStage(),color:S.dragon.color,name:S.dragon.name||DRAGON_N[dragonStage()]}});
function extrasBanner(){
 const row=(t,x,label)=>`<div class="card event row"><span class="grow">${t}</span><button data-x="${x}">${label}</button></div>`,c=chronicle(0);
 return (newYear()?row('Happy New Year! Fireworks over your town.','town','See'):'')
  +(perfect(0)?row('A perfect day. Lanterns are rising over your town.','town','See'):'')
  +(c&&S.readWeek!==c.k?row('Your chronicle for the week is written.','week','Read'):'')
  +(S.mail.open?row('A letter has come for you.','mail','Read'):'');
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-x]');if(!b)return;
 const {x,id,i}=b.dataset;
 if(x==='mute'){S.sound=!soundOn();save();if(soundOn()){audio();sfx('tap')}}
 else if(x==='town'){tab='town';scrollTo(0,0)}
 else if(x==='mail'){tab='story';ssub='story';scrollTo(0,0)}
 else if(x==='week'){const c=chronicle(0);if(c){S.readWeek=c.k;opened.add('week'+c.k);save()}tab='tasks';sub='Progress';scrollTo(0,0)}
 else if(x==='ans')answer(+i);
 else if(x==='put'){S.mail.show='';save()}
 else if(x==='tend')tend();
 else if(x==='hsub')hsub=id;
 render();
});
document.addEventListener('input',e=>{if(e.target.dataset.wyrm===undefined||!S.dragon)return;S.dragon.name=e.target.value;save()});
