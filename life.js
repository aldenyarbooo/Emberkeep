// Visitors, quest chains, raids, the buildings that defend you, and the marks your choices leave.

// ---------- buildings for defense ----------
Object.assign(BUILDINGS,{
 towers:{n:'Arrow towers',c:14,hours:[3,12,36],d:'Archers on high ground. Helps you win raids.',lore:['The Grey Volley','Lowmarch archers once held a ford for a whole day with four dozen arrows. They are still proud of the arithmetic.']},
 gate:{n:'Great gate',c:12,hours:[2,10,30],d:'Oak and iron across the south path. Helps you win raids.',lore:['The open door','River custom says a gate is barred against weapons, never against hunger.']},
 bell:{n:'War bell',c:10,hours:[2,8,24],d:'Calls friendly neighbours to help when raiders come.',lore:['Three strokes','One stroke for fire, two for flood, three for come now. Nobody rings three lightly.']},
 barracks:{n:'Barracks',c:18,hours:[5,16,48],d:'Beds and drills for a town watch. Helps you win raids.',lore:['The levy','The Four Roads oath asked for wall from someone. Walls, the old people say, means the ones who stand on them.']}});
Object.assign(PERKS,{towers:l=>`+${2*l} to defense.`,gate:l=>`+${2*l} to defense.`,bell:l=>`+${l} to defense, and +${l} for every friend who answers.`,barracks:l=>`+${2*l} to defense.`});
const DEF_ART={
 towers:l=>sprite(17,22+l*5,R=>{const h=22+l*5;R(4,8,9,h-8,l>1?'#8a87a0':'#8a5a3a');R(10,8,3,h-8,l>1?'#62607a':'#5f3d29');R(2,7,13,3,l>1?'#b4aec4':'#c29061');for(let i=0;i<6;i++)R(8-i-1,i+1,i*2+3,1,l>2?'#c0394a':'#4a3a68');for(let y=13;y<h-4;y+=7)R(7,y,3,3,'#ffd96a');R(7,h-5,3,5,'#2a1612')}),
 gate:l=>sprite(29,15+l*3,R=>{const h=15+l*3,s=l>1?['#8a87a0','#62607a']:['#8a5a3a','#5f3d29'];for(const x of [0,22]){R(x,2,7,h-2,s[0]);R(x+4,2,3,h-2,s[1]);for(let i=0;i<3;i++)R(x+i*3,0,2,3,s[0])}R(7,5,15,4,s[0]);R(9,9,11,h-9,'#4a2e1c');R(14,9,1,h-9,'#2a1612');for(let y=11;y<h;y+=3)R(9,y,11,1,'#2a1612');if(l>2){R(2,5,3,7,'#c0394a');R(24,5,3,7,'#c0394a')}}),
 bell:l=>sprite(13+l*2,17+l*2,R=>{const w=13+l*2,h=17+l*2,m=w>>1;for(const x of [1,w-3]){R(x,4,2,h-4,l>1?'#8a87a0':'#8a5a3a')}R(0,3,w,2,'#5f3d29');for(let i=0;i<3;i++)R(m-i*2-1,i,i*4+3,1,'#c0394a');R(m-2,6,5,2,'#e8b030');R(m-3,8,7,4,'#e8b030');R(m-4,12,9,2,'#ffd24a');R(m,14,1,2,'#6a4430')}),
 barracks:l=>sprite(27+l*2,17+l*2,R=>{const w=27+l*2,h=17+l*2;R(2,8,w-4,h-8,l>1?'#8a87a0':'#9a6a44');R(w-7,8,5,h-8,l>1?'#62607a':'#6a4430');for(let i=0;i<8;i++)R(7-i,i,w-14+i*2,1,l>2?'#7a2f46':'#4a5a7a');for(let x=5;x<w-6;x+=6)R(x,11,3,3,'#ffd96a');R((w>>1)-2,h-6,5,6,'#2a1612');R(1,3,1,h-3,'#5f3d29');R(2,3,4,4,'#c0394a')})};
const baseBuildingArt=buildingArt;
buildingArt=(id,level=1)=>{const l=Math.max(1,Math.min(3,level));return DEF_ART[id]?once('def'+id+l,()=>DEF_ART[id](l)):baseBuildingArt(id,level)};

// ---------- raids ----------
const RAIDERS=[['Wolves','A pack is circling closer in the trees.'],['Road thieves','Torches have been seen down the south path.'],['Chain guards','Men with billhooks are asking where you keep your stores.'],['Marsh things','Cold lamps are drifting up from the fen.'],['Salt Crown raiders','A boat has been dragged up the river bank.']];
const RAID_CHANCE=40,TRAP_COST=2;
const damaged=id=>!!(S.damage||{})[id];
const sound_=id=>damaged(id)?0:lv(id);
const friends=()=>Object.keys(NEIGHBOURS).filter(k=>(F('f_'+k)||0)>=1&&!(k==='tobin'&&F('fled'))).length;
const companions=()=>people().length-1;
function habitsOn(k){const L=S.log[k]||{};return S.habits.filter(h=>L[h.id]===1).length}
function defenseParts(){
 const parts=[[habitsOn(key(day(0))),'habits kept today'],[Math.floor((WEAPONS[S.equip.weapon]||WEAPONS.knife).p/3),'your weapon'],[companions(),'companions'],[2*sound_('palisade'),'palisade'],[sound_('watch'),'watchtower'],[2*sound_('towers'),'arrow towers'],[2*sound_('gate'),'gate'],[sound_('barracks')*2,'barracks'],[sound_('bell')*(1+friends()),'war bell'],[S.dragon&&dragonStage()>=2?dragonStage()-1:0,'your dragon'],[S.drill>Date.now()?1:0,'recent drills'],[S.raid&&S.raid.traps?3:0,'traps']];
 return parts.filter(p=>p[0]);
}
const defense=()=>defenseParts().reduce((n,p)=>n+p[0],0);
const raidWins=()=>[1,2,3,4,5,6].filter(r=>defense()+r>=S.raid.str+2).length;
// raids come often, always with a few hours' warning, and never because of anything you missed
// chain guards only march while there is a chain
const raidKinds=()=>[0,1,3,4,...(S.st.done.fr1&&!F('peaceful')?[2]:[])];
function raidPlan(){
 const today=key(day(0));
 if(S.raid||S.raidDay===today)return;
 S.raidDay=today;
 if((litDays()>=2||Object.keys(S.built).length)&&hash(S.seed+'raid'+today)%100<RAID_CHANCE){
  const d=new Date();d.setHours(12+hash(S.seed+'hour'+today)%9,hash(S.seed+'min'+today)%60,0,0);
  const t=Math.max(d.getTime(),Date.now()+(3+sound_('watch'))*36e5),grown=Math.min(9,Math.floor(litDays()/7))+Object.keys(S.built).length;
  S.raid={day:today,t,from:Date.now(),kind:raidKinds()[hash(S.seed+'kind'+today)%raidKinds().length],str:3+grown+hash(S.seed+'str'+today)%4,traps:false};
 }
 save();
}
function raidResolve(){
 const r=S.raid;if(!r||Date.now()<r.t)return false;
 // habits count for the day of the raid, even if you look later
 const late=key(day(0))!==key(new Date(r.t)),def=defense()-(late?habitsOn(key(day(0)))-habitsOn(key(new Date(r.t))):0),[name]=RAIDERS[r.kind],roll=die6(S.seed+'fight'+r.day);
 S.raid=null;
 if(def+roll>=r.str+2){earn(3);report(name+' at the gates · Success','Your town held. They left quicker than they came, and dropped a few things on the way.','+3 gold')}
 else{
  const up=Object.keys(S.built).filter(id=>S.built[id]&&!damaged(id));let lost;
  if(up.length&&hash(S.seed+'hit'+r.day)%3){const id=up[hash(S.seed+'which'+r.day)%up.length];S.damage=S.damage||{};S.damage[id]=true;lost=BUILDINGS[id].n+' was damaged. Repair it in the Town tab.'}
  else{const n=Math.max(0,Math.min(2,gold()));S.spent=(Number(S.spent)||0)+n;lost=n?'They got away with '+n+' gold.':'There was nothing worth taking.'}
  report(name+' at the gates · Went badly','They broke through before you could drive them off. Everyone is safe.',lost);
 }
 save();return true;
}
function raidTick(){raidPlan();if(raidResolve()){const r=S.reports[0];setTimeout(()=>questPop(r),50)}}
setInterval(()=>{if(!document.hidden&&S.raid&&Date.now()>=S.raid.t&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))render()},2000);
const repairCost=id=>Math.max(2,Math.round(BUILDINGS[id].c*.3));
function raidCard(){
 const r=S.raid;if(!r)return'';
 const [name,warn]=RAIDERS[r.kind],n=raidWins();
 return `<div class="card event"><div class="dim">Raid coming · <span data-until="${r.t}">${left(r.t)}</span></div><b>${name}</b><div>${warn}</div>
 <div>${tag('o'+(n>=4?2:n>=2?1:0),n>=6?'You will hold':n>=4?'Good odds':n>=2?'Risky':n?'Grim':'They will break through')} ${tag('','Defense '+defense())} ${tag('o0','Threat '+r.str)}</div>
 <div class="dim">${defenseParts().map(p=>'+'+p[0]+' '+p[1]).join(', ')||'Nothing is defending you yet.'}. Keep habits before they arrive to grow stronger.</div>
 ${r.traps?'<div class="dim">Traps are laid.</div>':`<button data-l="traps" ${gold()<TRAP_COST?'disabled':''}>Lay traps · ${TRAP_COST} gold · +3 defense</button>`}</div>`;
}
const repairCards=()=>Object.keys(S.damage||{}).filter(damaged).map(id=>`<div class="card row">${icon(buildingArt(id,lv(id)),'house')}<div class="grow"><b>${BUILDINGS[id].n}</b><div class="slip">Damaged · −1 on quests until repaired</div></div><button class="buy" data-l="repair" data-id="${id}" ${gold()<repairCost(id)?'disabled':''}><span class="coin"></span>${repairCost(id)}</button></div>`).join('');

// ---------- visitors ----------
// some neighbours have reasons not to call
const staysAway=k=>(k==='tobin'&&(!S.st.done.fr5||F('fled')))||(k==='corin'&&F('corinCold'));
function visitorsToday(){
 const today=key(day(0));
 if(S.guests&&S.guests.day===today)return S.guests.ids.map(id=>VISITORS.find(v=>v.id===id)).filter(Boolean);
 const list=pickGuests(today);S.guests={day:today,ids:list.map(v=>v.id)};save();return list;
}
function pickGuests(today){
 const roll=hash(S.seed+'guests'+today)%10,count=roll<2?0:roll<7?1:2;
 const pool=VISITORS.filter(v=>(v.when?v.when():true)&&(!['odile','hamo','corin','maren','tobin'].includes(v.id)||(F('met_'+v.id)&&(F('f_'+v.id)||0)>-2&&!staysAway(v.id))));
 const list=[];
 for(let i=0;i<count;i++){
  const left_=pool.filter(v=>!list.includes(v));if(!left_.length)break;
  // whoever has been longest without a word comes first, so new faces are seen
  const fewest=Math.min(...left_.map(v=>(S.met||{})[v.id]||0)),fresh_=left_.filter(v=>((S.met||{})[v.id]||0)<=fewest+1);
  list.push(fresh_[hash(S.seed+'who'+i+today)%fresh_.length]);
 }
 return list;
}
const answered=id=>S.visit&&S.visit.day===key(day(0))?S.visit.done[id]:undefined;
const waitingGuests=()=>visitorsToday().filter(v=>answered(v.id)===undefined);
const guestFace=v=>`<span class="pic face"><img src="${url(hero(heroOpts(v.p,v.p.eq,v.p.cloak)))}" alt="" style="width:64px"></span>`;
// which conversation a visitor is up to: the next one whose time has come
function talkIndex(v){
 const n=v.talks.length,from=(S.met||{})[v.id]||0;
 for(let i=0;i<n;i++){const k=(from+i)%n;if(!v.talks[k].when||v.talks[k].when())return k}
 return 0;
}
// what was answered today: {i: which reply, t: which conversation}
const saidTo=id=>{const d=answered(id);return d===undefined?null:typeof d==='number'?{i:d,t:0}:d};
const paras=t=>t.split('\n\n').map(p=>`<p>${spoken(p)}</p>`).join('');
function visitorCards(){
 const list=visitorsToday(),today=key(day(0));
 return '<h2>Visitors</h2>'+(list.length?list.map(v=>{
  const done=saidTo(v.id),k=done?done.t%v.talks.length:talkIndex(v),talk=v.talks[k],c=done&&talk.c[done.i];
  const btn=(r,i)=>{const need_=(r[3]||0)>habitsToday();return `<button class="choice" data-l="visit" data-id="${v.id}" data-i="${i}" ${need_?'disabled':''}><span>${r[0]}</span>${need_?`<small>${tag('o1',r[3]+' habit'+(r[3]>1?'s':'')+' today')}</small>`:''}</button>`};
  const got=c?[c[2]?'+'+c[2]+' gold':'',c[4]?GIFTS[c[4]][0]:''].filter(Boolean).join(' · '):'';
  return `<div class="card visit"><div class="row">${guestFace(v)}<div class="grow"><b>${v.n}</b><div class="dim">${v.who}</div></div></div>${paras(talk.say)}
  ${c?`<div class="dim">You chose: ${c[0]}</div>${paras(c[1])}${got?`<div>${tag('o2',got)}</div>`:''}`:talk.c.map(btn).join('')}
  ${talk.ask.map((q,j)=>fold(['ask',today,v.id,k,j].join('-'),'Ask '+q[0],paras(q[1]))).join('')}</div>`}).join(''):'<div class="card dim">A quiet day. Nobody has come up the road to your fire. There will be other days.</div>');
}

// ---------- quest chains ----------
const chain=(cid,cname,prize,after_,parts)=>parts.forEach(([n,cost,h,sk,d,at,o],i)=>QUESTS.push({id:cid+(i+1),n,cost,h,sk,d,at,after:after_,prev:i?cid+i:'',chain:cid,cname,part:i+1,parts:parts.length,prize:i===parts.length-1?prize:'',loot:[],o}));
chain('bell','The Drowned Bell','A bell now hangs beside your fire. +8 gold.','c1',[
 ['Ask about the sound under the water',1,1,'wits',5,'ford',['The ferrywoman draws you a map on a plank.','You learn roughly where to look.','She talks mostly about eels.','You learn nothing and get wet.']],
 ['Dive at the old landing',2,3,'might',7,[430,530],['Your fingers find bronze on the first dive.','Third dive: something round and very large.','Cold, mud and one boot.','The current takes you a long way down.']],
 ['Raise the bell',3,5,'might',8,[430,530],['It comes up singing, though nothing struck it.','Ropes, oxen and much shouting, and it is up.','Up it comes, a little cracked.','The rope parts at the last pull.']]]);
chain('map','The Torn Map','A carved waystone now stands by your gate. +8 gold.','c2',[
 ['Buy the first scrap',2,2,'wits',6,'wenlow',['The seller throws in a second scrap by mistake.','One scrap, honestly come by.','A scrap of what may be a laundry list.','You are thoroughly cheated.']],
 ['Search the stones for the second',2,4,'lore',7,[80,380],['It was tucked under the eighth stone all along.','Found, damp but readable.','Half of it has been eaten.','Something does not want you there after dark.']],
 ['Follow the map to its end',3,6,'lore',8,[205,535],['A cache, dry and untouched, and a name carved inside the lid.','You find the spot, and most of what was in it.','Someone got there first, and left a button.','The path gives way under you.']]]);
chain('flock','The Lost Flock','A few sheep now graze inside your walls. +8 gold.','fr1',[
 ['Track Bramblefield’s sheep',1,2,'wits',6,[250,760],['A clear trail and a tuft on every bramble.','You pick up the trail by noon.','Many tracks, none of them woolly.','You follow a deer for hours.']],
 ['See off what took them',2,3,'might',7,[180,700],['It takes one look at you and leaves.','A noisy fight, and you win it.','You scare it, not far enough.','It does the seeing off.']],
 ['Drive the flock home',1,4,'resolve',7,[250,800],['All of them, and a lamb that was not there before.','All but one, who was always like that.','You arrive with most of a flock.','Sheep everywhere.']]]);

// ---------- marks your choices leave ----------
const chainDone=id=>!!S.did[id+'3'];
const markArt={
 post:()=>sprite(13,14,R=>{R(2,2,2,12,'#2a2028');R(9,6,2,8,'#2a2028');R(3,6,8,1,'#4a3a40');R(2,1,2,1,'#ff7a28');R(9,5,1,1,'#ffd24a');R(0,13,13,1,'#3a3038')}),
 banner:c=>sprite(7,15,R=>{R(1,0,1,15,'#8a5a3a');R(2,1,5,7,c);R(2,8,2,2,c);R(5,8,2,2,c);R(3,3,2,2,'#ffe9a0')}),
 ring:()=>sprite(17,9,R=>{for(const [x,y] of [[0,4],[3,1],[7,0],[11,1],[14,4],[12,6],[2,6]]){R(x,y,2,3,'#8e8a9c');R(x+1,y,1,3,'#62607a')}}),
 bell:()=>sprite(9,13,R=>{R(0,1,9,1,'#5f3d29');R(0,1,1,12,'#8a5a3a');R(8,1,1,12,'#8a5a3a');R(3,3,3,2,'#e8b030');R(2,5,5,3,'#e8b030');R(1,8,7,1,'#ffd24a')}),
 waystone:()=>sprite(7,12,R=>{R(1,2,5,10,'#8e8a9c');R(4,2,2,10,'#62607a');R(2,0,3,2,'#8e8a9c');R(2,4,3,1,'#ffd24a');R(3,6,1,3,'#ffd24a')}),
 hive:()=>sprite(8,8,R=>{R(2,0,4,1,'#c29061');R(1,1,6,2,'#e8bc5a');R(0,3,8,2,'#d8a84a');R(0,5,8,2,'#b8873a');R(3,5,2,2,'#2a1612');R(1,7,6,1,'#5f3d29')}),
 goat:()=>sprite(9,8,R=>{R(2,3,5,3,'#a9764a');R(6,1,3,3,'#a9764a');R(7,0,1,1,'#e8dcc0');R(8,2,1,1,'#150c1a');R(2,6,1,2,'#3a2418');R(6,6,1,2,'#3a2418')}),
 well:()=>sprite(11,13,R=>{R(0,0,11,2,'#7a2f46');R(1,2,1,6,'#8a5a3a');R(9,2,1,6,'#8a5a3a');R(5,2,1,4,'#c4a870');R(0,8,11,5,'#8e8a9c');R(1,8,9,1,'#241c30');R(7,9,4,4,'#62607a')}),
 lantern:()=>sprite(5,15,R=>{R(2,4,1,11,'#5f3d29');R(1,14,3,1,'#5f3d29');R(0,0,5,1,'#4a3038');R(1,1,3,3,'#ffd24a');R(2,2,1,1,'#fff4c0')}),
 names:()=>sprite(17,10,R=>{R(1,1,15,8,'#8e8a9c');R(13,1,3,8,'#62607a');R(0,8,17,2,'#57546a');for(let y=2;y<8;y+=2)for(let x=2;x<13;x+=4)R(x,y,3,1,'#2a2430')}),
 sheep:()=>sprite(8,6,R=>{R(2,0,5,4,'#f0ece4');R(0,1,2,3,'#2a2430');R(3,4,1,2,'#2a2430');R(5,4,1,2,'#2a2430')})};
const NB_COL={odile:'#e0a030',hamo:'#3a6ac0',corin:'#c0552a',maren:'#8a5ac8',tobin:'#3f8a5a'};
// [art key, art, x, foot, name, what it remembers]
function townMarks(){
 const out=[],add=(k,art,x,y,n,why)=>out.push({k,art:once('mark-'+k,art),x,y,n,why});
 Object.keys(NB_COL).filter(k=>(F('f_'+k)||0)>=1&&!(k==='tobin'&&F('fled'))).forEach((k,i)=>add('b'+k,()=>markArt.banner(NB_COL[k]),[96,146,84,158,72][i],[252,252,246,246,240][i],NEIGHBOURS[k][0]+'’s banner','A sign that '+NEIGHBOURS[k][0]+' counts you a friend.'));
 if(F('burned'))add('post',markArt.post,138,268,'A charred post','What is left of the toll chain. You remember who lit it.');
 if(F('middlefire'))add('ring',markArt.ring,121,198,'Four road stones','Set here when you took up the middle fire.');
 if(chainDone('bell'))add('bell',markArt.bell,96,182,'The drowned bell','It rings a little when the river is high.');
 if(chainDone('map'))add('way',markArt.waystone,104,262,'Waystone','The end of a torn map, kept where travellers can see it.');
 if(chainDone('hive'))[[132,252],[143,255]].forEach(([x,y])=>add('hive',markArt.hive,x,y,'A beehive','One of Bette’s. Tell it the news.'));
 if(chainDone('goat'))add('goat',markArt.goat,148,232,'Biscuit','She is exactly where she means to be, for now.');
 if(chainDone('well'))add('well',markArt.well,108,236,'Your well','Cold water, and nobody has to walk to the spring for it.');
 if(chainDone('lamp'))add('lantern',markArt.lantern,130,286,'A fen lamp','Lit when somebody is late.');
 if(chainDone('wall'))add('names',markArt.names,146,194,'The wall of names','Your people, and room for more.');
 if(chainDone('flock'))[[58,240],[70,247],[50,250]].forEach(([x,y],i)=>add('sheep',markArt.sheep,x,y,'A sheep','Odile says you may as well keep them.'));
 return out;
}
function mapMarks(marker,X,Y,names){
 mapRaid(marker,X,Y,names);
 const ink={o:'#150c1a',r:'#c0394a',e:'#ff7a28',y:'#ffd24a',g:'#4a3a40'},put=(x,y,rows)=>{const [a,b]=widen(x,y);marker(X(a),Y(b),rows,ink)};
 if(F('burned'))put(445,560,['.e...e.','.o...o.','.ooooo.','.o...o.','ggggggg']);
 if(F('peaceful'))put(398,478,['o....o','orr.oy','orr.oy','o....o','o....o']);
 if(chainDone('bell'))put(430,540,['.ooo.','oyyyo','oyyyo','ooooo','..o..']);
}

// ---------- the town screen and the daily notices ----------
const withLife=view=>()=>view().replace('<h2>Residents</h2>',raidCard()+repairCards()+visitorCards()+'<h2>Residents</h2>');
const lifeTown=()=>({marks:townMarks(),damage:Object.keys(S.damage||{}).filter(damaged),raid:S.raid?{kind:S.raid.kind,p:raidNear(),traps:S.raid.traps}:null,guests:visitorsToday().map(v=>({id:v.id,n:v.n,kid:v.kid,cloak:v.p.cloak,waiting:answered(v.id)===undefined}))});

// ---------- what you see in the town and on the map ----------
const arrived={};               // when each visitor first walked into view, this sitting
// walking up the road is seen once: after that they are simply there, even if the app was closed
function arrival(id,delay){
 const today=key(day(0)),k=today+id;
 if(arrived[k]!==undefined)return arrived[k];
 if(!S.walked||S.walked.day!==today)S.walked={day:today,ids:[]};
 if(S.walked.ids.includes(id))return arrived[k]=0;
 S.walked.ids.push(id);save();
 return arrived[k]=Date.now()+delay;
}
const raidNear=()=>{const r=S.raid,from=r.from||r.t-6*36e5;return Math.max(0,Math.min(1,(Date.now()-from)/(r.t-from||1)))};
const CLOAK={moss:'#4a8a5a',crimson:'#c22e48',midnight:'#4a4ac0',gold:'#e0a030',snow:'#d0d8f0'};
// the same small size as everyone else in the town picture; feet at y
function person(R,x,y,v,t,walking){
 const c=CLOAK[v.cloak],kid=v.id==='child'||v.kid,top=y-(kid?3:4);
 R(x-1,y,4,1,'#00000050');
 R(x,top,2,2,'#f0b890');R(x,top,2,1,'#3a2418');R(x,top+2,2,kid?1:2,c);
 R(x+(walking?t%2:0),y,1,1,'#3a2418');
 if(v.id==='peddler')R(x+2,top+1,2,2,'#a9764a');
 if(v.id==='bard'){R(x+2,top+2,2,1,'#c29061');R(x+3,top+1,1,1,'#8a5a3a')}
 if(v.id==='soldier'){R(x+3,top-2,1,7,'#8a5a3a');R(x+3,top-3,1,1,'#e8eef8');R(x,top,2,1,'#b4bccc')}
 if(v.id==='pilgrim'||v.id==='shepherd')R(x-2,top-1,1,6,'#a9764a');
 if(v.id==='shepherd'){R(x+4,y-2,3,2,'#f0ece4');R(x+6,y-3,1,1,'#2a2430')}
 if(v.id==='tinker')R(x+2,top+2,1,2,'#8a96a8');
}
function lifeScene(R,t,o,hits,disc_){
 const now=Date.now();
 // traps: a row of sharpened stakes and a snare across the south road
 if(o.raid&&o.raid.traps){
  for(let x=100;x<=140;x+=6){R(x-1,262,4,7,'#150c1a');R(x,263,2,5,'#c29061');R(x,262,1,2,'#fff2cf')}
  R(104,271,12,1,'#e8d8a8');R(124,271,12,1,'#e8d8a8');R(110,269,1,3,'#8a5a3a');R(130,269,1,3,'#8a5a3a');
  hits.push({id:'trap',n:'Your traps',x:98,y:260,w:44,h:13});
 }
 // visitors walk up the road to your fire, then wait there
 (o.guests||[]).forEach((v,i)=>{
  const f=Math.max(0,Math.min(1,(now-arrival(v.id,i*900))/7000)),tx=i?142:96,x=Math.round(119+(tx-119)*Math.max(0,f*2-1)),y=Math.round(344+(190-344)*Math.min(1,f*2));
  person(R,x,y,v,t,f<1);
  if(v.waiting&&f===1){const b=(t>>2)%2;R(x-1,y-13-b,3,6,'#150c1a');R(x,y-12-b,1,2,'#ffd24a');R(x,y-9-b,1,1,'#ffd24a')}
  hits.push({id:'guest'+i,n:v.n,x:x-4,y:y-14,w:10,h:16});
 });
}
const WAY=[[-224,46],[-68,163],[232,-15],[190,144],[182,-148]];  // where each kind marches from
const RAID_ICON=[['o.....o','oo...oo','ooooooo','oyoooyo','ooooooo','.oowoo.','..ooo..'],['...e...','..eye..','..eee..','...o...','...o...','...o...','...o...'],['..www..','.wwwww.','.wrrrw.','.ooooo.','.orrro.','..ooo..','.......'],['..ccc..','.cwwwc.','.cwwwc.','.cwwwc.','..ccc..','...c...','...c...'],['...w...','...ww..','...www.','...w...','ooooooo','.ooooo.','..ooo..']];
function mapRaid(marker,X,Y,names){
 const r=S.raid;if(!r)return;
 const home=PLACES.find(p=>p.id==='home'),[dx,dy]=WAY[r.kind],p=raidNear(),far=1-p*.93;
 const ink={o:'#2a1420',y:'#ffd24a',w:'#fff2cf',e:'#ff7a28',r:'#c0394a',c:'#5affd0'};
 const spot=f=>{const [a,b]=widen(home.x+dx*f,home.y+dy*f);return[X(a),Y(b)]};
 for(let i=1;i<=22;i++){const f=far+(1-far)*i/22;if(f<=1)marker(...spot(f),['r'],ink)}
 const [x,y]=spot(far);
 marker(x,y,['..rrrrr..','.r.....r.','r.......r','r.......r','r.......r','r.......r','r.......r','.r.....r.','..rrrrr..'],ink);
 marker(x,y,RAID_ICON[r.kind],ink);
 names.push([-2,RAIDERS[r.kind][0]+' · '+left(r.t),x,y+14*(window.devicePixelRatio||1)]);
}
setInterval(()=>{if(S.raid&&!document.hidden&&$('#mapc'))showMap()},15000);
const olderBanner=extrasBanner;
extrasBanner=()=>{
 const row=(t,label)=>`<div class="card event row"><span class="grow">${t}</span><button data-x="town">${label}</button></div>`,g=waitingGuests(),r=S.raid;
 return (r?row(`${RAIDERS[r.kind][0]} are coming in <span data-until="${r.t}">${left(r.t)}</span>.`,'Defend'):'')
  +(Object.keys(S.damage||{}).some(damaged)?row('Something in your town needs repair.','Repair'):'')
  +(g.length?row(g.map(v=>v.n).join(' and ')+(g.length>1?' are':' is')+' at your fire.','Greet'):'')+olderBanner();
};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-l]');if(!b)return;
 const {l,id,i}=b.dataset;
 if(l==='traps'){if(!S.raid||S.raid.traps||gold()<TRAP_COST)return;S.spent=(Number(S.spent)||0)+TRAP_COST;S.raid.traps=true;sfx('coin')}
 else if(l==='repair'){if(!damaged(id)||gold()<repairCost(id))return;S.spent=(Number(S.spent)||0)+repairCost(id);delete S.damage[id];sfx('chime')}
 else if(l==='visit'){
  const v=visitorsToday().find(x=>x.id===id),k=v&&talkIndex(v),c=v&&v.talks[k].c[+i];
  if(!c||answered(id)!==undefined||(c[3]||0)>habitsToday())return;
  if(!S.visit||S.visit.day!==key(day(0)))S.visit={day:key(day(0)),done:{}};
  S.visit.done[id]={i:+i,t:k};S.met=S.met||{};S.met[id]=k+1;
  if(c[4])GIFTS[c[4]][1]();
  if(c[2]){earn(c[2]);sfx('coin')}else sfx('tap');
 }
 save();render();
});
