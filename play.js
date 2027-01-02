// Skills, wounds, timed quests and the story engine. Everything you do in real life feeds these.
const SKILLS={might:'Might',lore:'Lore',wits:'Wits',spirit:'Spirit',resolve:'Resolve'};
const NAMES={hero:'You',kestra:'Kestra',orrin:'Orrin',brannoc:'Brannoc'};
const feedOf=h=>h.type==='bad'?'resolve':h.feeds||(h.type==='prayer'?'spirit':/work|gym|run|lift|exercise|walk|sport|train/i.test(h.name)?'might':/read/i.test(h.name)?'lore':/pray|bible|church|medit|scripture/i.test(h.name)?'spirit':'wits');
const tally=a=>{const ids=S.habits.filter(h=>feedOf(h)===a).map(h=>h.id);return Object.values(S.log).reduce((n,d)=>n+ids.filter(i=>d[i]===1).length,0)+(a==='might'?Object.values(S.health).filter(d=>d.sm).length:0)};
const need=(a,r)=>r*r*(a==='resolve'?2:1);
const rankOf=a=>Math.min(10,Math.floor(Math.sqrt(tally(a)/(a==='resolve'?2:1))));
// +1 while you have shown up on at least four of the last seven days
const momentum=a=>{const hs=S.habits.filter(h=>feedOf(h)===a);let d=0;for(let n=0;n<7;n++)if(hs.some(h=>val(h,n)===1))d++;return d>=4?1:0};
const skill=a=>rankOf(a)+momentum(a);
const litDays=()=>Object.values(S.log).filter(d=>Object.values(d).includes(1)).length;

// ---------- the people and what happens to them ----------
const B=id=>!!S.built[id];
const BR=()=>!!S.st.flags.brannoc&&!S.dead.brannoc;
const here=who=>({kestra:K,orrin:O,brannoc:BR}[who]||(()=>false))();
const pot=(id,n=1)=>{S.pots[id]=(S.pots[id]||0)+n};
const carrying=id=>S.equip.art===id&&!!S.owned[id];
const K=()=>B('lodge')&&!S.dead.kestra;
const O=()=>B('herbs')&&!S.dead.orrin;
const F=k=>S.st.flags[k];
const QD=id=>S.did[id]||0;
const set=(k,v=true)=>{S.st.flags[k]=v};
const earn=n=>{S.earned=(Number(S.earned)||0)+n};
const hurt=(who,h)=>{if(O())h/=1+lv('herbs');if(who==='hero')h*=1-guardCut(ARMOR[S.equip.armor]||ARMOR.clothes);S.hurt[who]=Math.max(S.hurt[who]||0,Date.now()+h*36e5)};
const wounded=who=>(S.hurt[who]||0)>Date.now();
const die=who=>{S.dead[who]=true;S.q=S.q.filter(q=>q.who!==who)};
const give=id=>{S.owned[id]=true;if(ARTIFACTS[id]&&!S.equip.art)S.equip.art=id};
const relic=id=>{S.relics[id]=true};
const see=id=>{S.seen[id]=true};
// out on a quest, or away with the story
const busy=who=>S.q.find(q=>q.who===who)||([S.trip,S.at].some(t=>t&&t.who.includes(who))?{id:'trip',who}:undefined);
const people=()=>['hero',K()&&'kestra',O()&&'orrin',BR()&&'brannoc'].filter(Boolean);
const hash=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const die6=seed=>1+hash(seed)%6;
// what a piece of gear actually adds. The shop shows exactly this.
function bonusOf(id){
 const w=WEAPONS[id],x=w||ARMOR[id],out={};if(!x)return out;
 const add=(k,n)=>{if(n)out[k]=(out[k]||0)+n},third=Math.floor(x.p/3);
 if(!w)add('might',third);
 else if(x.cls==='melee')add('might',Math.floor(x.p/2));
 else if(x.cls==='ranger'){add('might',third);add('wits',third)}
 else if(x.cls==='magic'){add('lore',third);add('spirit',third)}
 else{add('spirit',third);add('party',third)}
 for(const k in x.b||{})add(k,x.b[k]);
 return out;
}
const guardCut=a=>Math.min(.5,a.p*.05);
const gear=k=>(bonusOf(WEAPONS[S.equip.weapon]?S.equip.weapon:'knife')[k]||0)+(bonusOf(S.equip.armor)[k]||0);
const BONUS={...SKILLS,party:'to companions’ quests'};
const bonusWords=id=>Object.entries(bonusOf(id)).map(([k,v])=>'+'+v+' '+BONUS[k]).join(', ');
function statLine(id){
 const w=WEAPONS[id],x=w||ARMOR[id],cut=Math.round(guardCut(x)*100);
 return[CLASSES[x.cls],(w?'Power ':'Guard ')+x.p,bonusWords(id),!w&&cut&&'wounds '+cut+'% shorter'].filter(Boolean).join(' · ');
}
const oddsWord=n=>n>=6?'Certain':n>=4?'Likely':n>=2?'Risky':'Grim';

// ---------- timed quests ----------
const PERKS={
 longhouse:l=>`+${l} on Wits quests. Rest takes ${['2 hours','1.5 hours','1 hour'][l-1]}.`,
 palisade:l=>`+${l} on patrols. Safer nights at the edge.`,
 lodge:l=>`+${l} on hunting.`,
 herbs:l=>`+${l} on foraging. Wounds heal ${l+1}x faster.`,
 smithy:l=>`+${l} on every Might quest.`,
 watch:l=>`Far quests. +${l} on patrols and scouting.`,
 trade:l=>['Sea voyages. +1 gold from trading.','Sea voyages. +1 gold from trading, and +1 on trade trips.','Sea voyages. +2 gold from trading, and +1 on trade trips.'][l-1],
 shrine:l=>`+${l} to Spirit, on quests and in the story.`,
 archive:l=>`+${l} to Lore, on quests and in the story.`};
const QUESTS=[
 {id:'marsh',n:'Wade into Lantern Fen',cost:4,h:7,sk:'spirit',d:8,at:'fen',after:'d2',loot:['wick'],
  o:['A lamp lit itself as you passed, and the fen folk fed you for it.','Cut reeds and carried oil for fair pay.','Went in circles until the lamps were lit.','Something under the water took hold of your boot.']},
 {id:'capital',n:'Walk the aqueduct to Caer Vhalis',cost:7,h:16,sk:'lore',d:10,at:'vhalis',after:'d7',loot:['peg'],
  o:['Found the road, and an unopened counting house beside it.','Mapped the way to the gates and came back with silver.','Lost the road among the arches.','The city noticed you.']},
 {id:'fish',n:'Fish at Heron Ford',cost:1,h:1,sk:'wits',d:4,at:'ford',loot:['penny','letter'],
  o:['The ford was boiling with trout. The line could barely keep up.','A decent string of fish, and dry boots.','One small, resentful perch.','A slick stone, a cold bath and nothing to show.']},
 {id:'forage',n:'Forage the near wood',cost:1,h:2,sk:'lore',d:4,at:[292,452],loot:['seed','comb'],
  o:['Morels, honey and a whole bank of feverleaf.','A basket full enough to trade.','Mostly nettles.','The wrong berries. A very long afternoon.']},
 {id:'patrol',n:'Patrol the border',cost:2,h:3,sk:'might',d:5,at:[300,375],loot:['lantern','penny'],
  o:['Sent two cutthroats running and kept what they dropped.','The white marks are whole and the paths are quiet.','Tracks, hours of them, leading in circles.','Walked into an ambush of thorns and worse.']},
 {id:'vigil',n:'Night watch at the oak',cost:1,h:8,sk:'spirit',d:5,at:'oak',loot:['seed','letter'],
  o:['A still night. Something small and bright was left on the roots.','The leaves murmured until dawn. It felt like company.','Sleep won.','Bad dreams, and a fall from the root in the dark.']},
 {id:'hunt',n:'Hunt in the Mossdeep',cost:2,h:5,sk:'might',d:6,at:[290,555],loot:['antler','comb'],
  o:['A great stag, taken cleanly, with thanks said over it.','Two hares and a fat grouse.','One thin squirrel.','A boar had opinions. Limped home.']},
 {id:'gully',n:'Scout the western gully',cost:3,h:6,sk:'wits',d:6,at:'stair',after:'c3',loot:['tile','map'],
  o:['Found cut steps under the fern, and a satchel beside them.','Found the place where the birds stop singing. Marked the path.','Fog, then more fog. Marked half the path.','The gully floor gave way.']},
 {id:'wenlow',n:'Trade run to Wenlow',cost:4,h:8,sk:'wits',d:7,at:'wenlow',req:'watch',loot:['penny','map'],
  o:['The miller’s wife bought everything and asked for more.','Fair prices and useful gossip.','Haggled poorly.','Robbed on the river path.']},
 {id:'aqueduct',n:'Salvage the Broken Aqueduct',cost:5,h:10,sk:'lore',d:8,at:'aqueduct',req:'watch',loot:['tile','map','letter'],
  o:['A sealed imperial strongbox, still sealed.','Good cut stone and a few old coins.','Picked over long ago.','An arch came down.']},
 {id:'skarn',n:'Climb to Skarn Hold',cost:6,h:12,sk:'might',d:9,at:'skarn',req:'watch',loot:['cord','bell'],
  o:['Guest-right, hot broth and a gift for the road home.','Traded well at the closed gate.','The gate stayed shut.','Caught by the weather below the pass.']},
 {id:'ilvane',n:'Sail to Port Ilvane',cost:8,h:24,sk:'wits',d:9,at:'ilvane',req:'trade',loot:['bell','map','bead'],
  o:['Sold to the palace itself.','A tidy profit on the quays.','Harbour fees ate nearly everything.','Wrecked on the shoals and walked home.']}];
const REST={id:'rest',n:'Rest and mend',cost:0,h:3,d:0,at:'home'};
const questById=id=>id==='rest'?REST:[...QUESTS,...STORY_QUESTS,...JOBS].find(q=>q.id===id);
const EVENT_MODS={'Strange tracks':{patrol:2,hunt:-1},'A bitter cold':{forage:-2,vigil:-1},'Fallen timber':{forage:1},'Wolves at the edge':{hunt:-2,patrol:1},
 'Lights in the wood':{vigil:2,gully:-1},'The river gives':{fish:2},'A peddler passes through':{wenlow:2},'A quiet day':{vigil:1}};
const moonFull=ms=>{const s=skyPos(ms,0,0,'sun'),m=skyPos(ms,0,0,'moon'),ph=((m.l-s.l)/rad%360+360)%360;return ph>145&&ph<215};
// What the dark does to each quest, by id. Anything not listed (indoor and fireside work) is unchanged.
const NIGHT={
 // needs good light, rough ground or a long climb
 forage:-2,gully:-2,skarn:-2,aqueduct:-2,marsh:-2,j2:-2,j4:-2,j6:-2,j12:-2,j15:-2,j17:-2,u2:-2,u4:-2,bell2:-2,bell3:-2,map2:-2,map3:-2,flock1:-2,flock3:-2,e3:-2,
 // doable, just clumsier
 hunt:-1,patrol:-1,wenlow:-1,capital:-1,ilvane:-1,j1:-1,j3:-1,j5:-1,j7:-1,j8:-1,j9:-1,j14:-1,j16:-1,j21:-1,t2:-1,t3:-1,t6:-1,t8:-1,t10:-1,u7:-1,u10:-1,flock2:-1,e1:-1,e2:-1,
 // better after dark
 vigil:2,u5:2,e4:1};
// dark by the real sun if the sky knows where you are, otherwise by the clock
const darkAt=ms=>sky.at?skyPos(ms,+sky.at[0],+sky.at[1],'sun').alt<-6:(h=>h<6||h>=19)(new Date(ms).getHours());
// would at least half of it happen in the dark?
const afterDark=(h,from=Date.now())=>{let n=0;for(let i=0;i<12;i++)n+=darkAt(from+h*36e5*(i+.5)/12)?1:0;return n>=6};
// night only makes a quest harder if it is already dark when they set off. Night work still gets its bonus if it runs into the dark
const nightMod=(id,h,from=Date.now())=>!NIGHT[id]||!afterDark(h,from)||(NIGHT[id]<0&&!darkAt(from))?0:NIGHT[id];
// what helps or hurts right now, in words
function conditions(id){
 const out=[],add=(n,why)=>{if(n)out.push([n,why])},k=kindOf(sky.code),far=['wenlow','aqueduct','skarn','ilvane'].includes(id);
 if(k==='rain'||k==='storm')add({fish:2,forage:1,hunt:-2,patrol:-1}[id],'rain');
 if(k==='storm'&&far)add(-3,'storm');
 if(k==='snow')add(id==='hunt'?1:far?-2:0,id==='hunt'?'fresh tracks in snow':'snow');
 if(k==='fog')add({gully:1,patrol:-2}[id],'fog');
 if(moonFull(Date.now()))add({vigil:2,hunt:1}[id],'full moon');
 add((EVENT_MODS[eventFor(key(day(0)))[0]]||{})[id],'today: '+eventFor(key(day(0)))[0].toLowerCase());
 const q=questById(id);
 add(nightMod(id,hoursFor(q)),darkAt(Date.now())?'night':'lasts into the night');
 add((q.sk==='wits'?lv('longhouse'):0)+(id==='patrol'?lv('palisade'):0)+(id==='hunt'?lv('lodge'):0)+(id==='forage'?lv('herbs'):0)+(q.sk==='might'?lv('smithy'):0)+(id==='patrol'||id==='gully'?lv('watch'):0)+(q.sk==='spirit'?lv('shrine'):0)+(q.sk==='lore'?lv('archive'):0)+(lv('trade')>1&&(id==='wenlow'||id==='ilvane')?1:0),'your town');
 add(rested()?1:0,'well rested');
 add(dragonBonus(),'your dragon');
 for(const b of Object.keys(S.damage||{}))if(damaged(b))add(-1,'damaged '+BUILDINGS[b].n.toLowerCase());
 add(carrying('locket')?2:0,'locket');
 add(S.luck?3:0,'heron’s luck');
 return out;
}
function questScore(q,who){
 let s=2;
 if(who==='hero')s+=skill(q.sk)+gear(q.sk);
 else s+=2+Math.floor(litDays()/12)+gear('party')+({kestra:['might'],orrin:['lore','spirit'],brannoc:['might','lore']}[who].includes(q.sk)?3:0)+(F({kestra:'kbond',orrin:'obond',brannoc:'bbond'}[who])?1:0);
 if(wounded(who))s-=2;
 return s+conditions(q.id).reduce((n,[v])=>n+v,0);
}
const tierOf=(sc,d,roll)=>{const m=sc+roll-d;return m>=3||(roll===6&&m>=0)?0:m>=0||roll===6?1:m>=-3?2:3};
const goodOdds=(q,who)=>[1,2,3,4,5,6].filter(r=>tierOf(questScore(q,who),q.d,r)<2).length;
// a handful of quests a day, picked once so they hold still until midnight.
// Two small jobs ride along, and those change with the time of day.
const slotNow=(h=new Date().getHours())=>h>=5&&h<12?'m':h>=12&&h<18?'a':'e';
const SLOT_NAMES={m:'This morning',a:'This afternoon',e:'This evening'};
// night vigils only show, and can only be started, in the evening or overnight
const tooEarly=id=>['vigil','u5','e4'].includes(id)&&slotNow()!=='e';
function jobsNow(){
 const d=key(day(0)),t=slotNow();
 return JOBS.filter(j=>j.t===t&&(!j.b||B(j.b))&&(!j.after||S.st.done[j.after])).sort((a,b)=>hash(S.seed+d+a.id)-hash(S.seed+d+b.id)).slice(0,2).map(j=>j.id);
}
function todaysBoard(){
 const d=key(day(0));
 if(S.board.d!==d){
  const can=QUESTS.filter(q=>!q.chain&&(!q.req||B(q.req))&&(!q.after||S.st.done[q.after]));
  // shuffled by the date, with yesterday's pushed to the back
  const old=S.board.ids||[],order=list=>list.map(q=>[(old.includes(q.id)?1:0)+hash(S.seed+d+q.id)/4294967296,q]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  // always one quick cheap one
  const quick=order(can.filter(q=>q.id==='fish'||q.id==='forage'))[0],rest=order(can.filter(q=>q!==quick));
  S.board={d,ids:[quick,...rest].filter(Boolean).slice(0,Math.min(6,2+people().length)).map(q=>q.id)};save();
 }
 return[...S.board.ids.filter(id=>!JOBS.some(j=>j.id===id)),...jobsNow()];
}
const storyOpen=q=>{const c=nextMain();return !!c&&c.id===q.ch&&!S.did[q.id]&&!S.q.some(r=>r.id===q.id)};
// the quest the next chapter is waiting on stays listed until it is done
const wanted=id=>{const c=nextMain();return !!c&&c.quest===id&&!metQuest(c)};
const openQuest=q=>q.ch?storyOpen(q):wanted(q.id)||((!q.req||B(q.req))&&(!q.after||S.st.done[q.after])&&(q.chain?!S.did[q.id]&&(!q.prev||!!S.did[q.prev]):todaysBoard().includes(q.id)));
const hoursFor=q=>Math.round((q.id==='rest'&&lv('longhouse')?[2,1.5,1][lv('longhouse')-1]:q.h)*(carrying('hourglass')?.8:1)*10)/10;
// long shots pay extra if they come off: 2 for risky, 4 for grim
const longShot=odds=>odds>=4?0:odds>=2?2:4;
function sendOn(id,who){
 const q=questById(id);
 if(!q||busy(who)||!people().includes(who)||(id==='rest'?!wounded(who):wounded(who)||!openQuest(q)||S.daily[id]===key(day(0))||tooEarly(id)||gold()<q.cost))return;
 const hrs=hoursFor(q),bonus=id==='rest'?0:longShot(goodOdds(q,who));
 S.spent=(Number(S.spent)||0)+q.cost;
 if(id!=='rest')S.daily[id]=key(day(0));
 S.q.push({id,who,nf:1,bonus,t0:Date.now(),t1:Date.now()+hrs*36e5,sc:id==='rest'?0:questScore(q,who),seed:S.seed+':'+id+':'+Date.now()});
 if(id!=='rest')S.luck=false;
 save();
}
function collect(i){
 const run=S.q[i];if(!run||Date.now()<run.t1)return;
 S.q.splice(i,1);
 const q=questById(run.id),who=run.who;if(!q){save();return}
 if(run.id==='rest'){delete S.hurt[who];report(q.n,NAMES[who]+(who==='hero'?' are':' is')+' on '+(who==='hero'?'your':'their')+' feet again.','');save();return}
 const tier=tierOf(run.sc,q.d,die6(run.seed));
 let g=[q.cost+2,q.cost+1,Math.floor(q.cost/2),0][tier];
 if(tier<2&&(q.id==='wenlow'||q.id==='ilvane'))g+=lv('trade')>2?2:Math.min(1,lv('trade'));
 if(tier<2&&carrying('coin'))g++;
 if(tier<2)g+=run.bonus||0;
 earn(g);
 if(g)sfx('coin');
 const notes=[g?'+'+g+' gold':'No gold'];
 if(tier<2&&run.bonus)notes.push('long shot paid '+run.bonus+' extra');
 const spare=(q.loot||[]).filter(r=>!S.relics[r]);
 if(spare.length&&(tier===0||(tier===1&&hash(run.seed+'loot')%4===0))){const r=spare[hash(run.seed+'which')%spare.length];relic(r);notes.push('found: '+RELICS[r][0].toLowerCase())}
 if(tier===3){hurt(who,q.d>7?18:8);notes.push('wounded')}
 // a story quest counts however it went; going well leaves you ready for the chapter
 if(q.ch&&tier<2&&!S.st.done[q.ch]){S.prep[q.ch]=(S.prep[q.ch]||0)+1;notes.push('+1 in the chapter ahead')}
 if(tier<3||q.ch){S.did[q.id]=(S.did[q.id]||0)+1;if(typeof q.at==='string')see(q.at)}
 const ending=q.prize&&tier<3;if(ending){earn(8);notes.push(q.prize)}
 report(q.n+' · '+['Great success','Success','Poor luck','Went badly'][tier],questTale(q,who,tier)+(ending&&CHAIN_END[q.chain]?'\n\n'+CHAIN_END[q.chain]:''),NAMES[who]+' · '+notes.join(' · '));
 save();
}
function report(t,x,r){S.reports.unshift({t,x,r});S.reports.length=Math.min(8,S.reports.length)}
const left=ms=>{const s=Math.max(0,Math.ceil((ms-Date.now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h>=24?Math.floor(h/24)+'d '+h%24+'h':h?h+'h '+m+'m':m?m+'m '+s%60+'s':s+'s'};
let sender='hero';
const questsView=()=>{
 if(!people().includes(sender))sender='hero';
 const out=S.q.map((r,i)=>{const q=questById(r.id);if(!q)return'';const done=Date.now()>=r.t1,p=Math.min(1,(Date.now()-r.t0)/(r.t1-r.t0));
  return `<div class="card ${done?'event':''}"><div class="row"><div class="grow"><b>${q.n}</b><div class="dim">${NAMES[r.who]||''} · ${done?'Back, waiting for you':`<span data-until="${r.t1}">${left(r.t1)}</span> left`}</div></div>${done?`<button data-p="collect" data-i="${i}">Collect</button>`:''}</div><div class="track"><i data-from="${r.t0}" data-to="${r.t1}" style="width:${p*100}%"></i></div></div>`}).join('');
 const free=!busy(sender),today=key(day(0));
 const card=q=>{
  const rest=q.id==='rest',odds=rest?6:goodOdds(q,sender),why=rest?[]:conditions(q.id),used=!rest&&S.daily[q.id]===today;
  const blocked=!free?NAMES[sender]+(sender==='hero'?' are':' is')+(busy(sender).id==='trip'?' away with the story':Date.now()>=busy(sender).t1?' back. Collect first':campJob(busy(sender))?' busy':' away'):!rest&&wounded(sender)?'Wounded':used?'Again tomorrow':'';
  return `<div class="card quest ${used?'used':''}"><div class="row">${icon(questArt(q.ch?'story':q.chain||(JOBS.includes(q)||/^e\d$/.test(q.id)?'job':q.id)))}<div class="grow"><b>${q.n}</b>${JOBS.includes(q)?`<div class="kind">Small job · ${SLOT_NAMES[q.t]}</div>`:''}${q.chain?`<div class="kind">Quest chain · ${q.cname} · ${q.part} of ${q.parts}</div>`:''}${q.ch?`<div class="kind">${q.need?'Story · the chapter waits on this':'Story · extra, gone when the chapter ends'}. Go well for +1 in it.</div>`:wanted(q.id)?'<div class="kind">Story · the chapter waits on this</div>':''}
  <div>${rest?tag('o2','Heals wounds')+tag('',hoursFor(q)+'h'):tag('sk-'+q.sk,SKILLS[q.sk])+tag('o'+(odds>=4?2:odds>=2?1:0),oddsWord(odds))+tag('',hoursFor(q)+'h')+(longShot(odds)?tag('o1','+'+longShot(odds)+' gold if it works'):'')}</div></div>
  ${blocked?`<span class="dim">${blocked}</span>`:`<button class="buy" data-p="send" data-id="${q.id}" ${gold()<q.cost?'disabled':''}>${q.cost?'<span class="coin"></span>'+q.cost:'Rest'}</button>`}</div>
  ${QUEST_SAY[q.id]?`<p class="about">${spoken(QUEST_SAY[q.id])}</p>`:''}
  ${why.length?`<div class="why">${why.map(([v,w])=>tag(v>0?'o2':'o0',(v>0?'+':'−')+Math.abs(v)+' '+w)).join('')}</div>`:''}</div>`};
 // one list: the story's quests, then your chains, then today's handful
 const gone=new Set(S.q.map(r=>r.id)),story=[...STORY_QUESTS.filter(openQuest),...QUESTS.filter(q=>wanted(q.id))],chains=QUESTS.filter(q=>q.chain&&openQuest(q)).sort((a,b)=>b.part-a.part).slice(0,3);
 const todays=todaysBoard().map(questById).filter(q=>q&&!wanted(q.id)&&openQuest(q)),done=Object.keys(S.daily).filter(id=>S.daily[id]===today&&!gone.has(id)).length;
 const list=[...[...story,...chains].filter(q=>!gone.has(q.id)),...todays.filter(q=>!gone.has(q.id)&&S.daily[q.id]!==today)].filter(q=>!tooEarly(q.id));
 return out
 +(people().length>1?`<div class="chips">${people().map(w=>`<button class="${w===sender?'on':''}" data-p="who" data-id="${w}">${NAMES[w]}${busy(w)?(Date.now()>=busy(w).t1?' · back':outNow(w)?' · away':' · busy'):wounded(w)?' · hurt':''}</button>`).join('')}</div>`:'')
 +`<div class="dim" style="margin-bottom:8px"><span class="odds o2">Green</span> chips help you today, <span class="odds o0">red</span> ones hurt.</div>`
 +(wounded(sender)?card(REST):'')+list.map(card).join('')
 +`<div class="dim" style="margin-bottom:8px">${done?done+' done today. ':''}Small jobs change at 5am, noon and 6pm. The rest at midnight.</div>`
 +(S.reports.length?fold('reports','Past reports · '+S.reports.length,S.reports.map(report_).join('')):'');
};

// ---------- story ----------
const MAIN=CHAPTERS.filter(c=>!c.side),chapterById=id=>CHAPTERS.find(c=>c.id===id);
const nextMain=()=>MAIN.find(c=>!S.st.done[c.id]);
// a chapter's quest counts only if done while that chapter is waiting. asked: how often it had been done by then
const markAsked=()=>{if(S.asked)return;const c=nextMain();S.asked={};if(c&&c.quest)S.asked[c.id]=0};   // older saves keep what they had
const metQuest=c=>{markAsked();if(S.asked[c.id]==null)S.asked[c.id]=S.did[c.quest]||0;return(S.did[c.quest]||0)>S.asked[c.id]};
markAsked();
// days with something done since the last chapter closed
function litSince(done){return done?Object.entries(S.log).filter(([k,d])=>(k>done.d||(k===done.d&&!done.lit))&&Object.values(d).includes(1)).length:0}
// one story piece a day, once you have done a couple of your habits
const habitsNeeded=()=>Math.min(2,S.habits.length);
const habitsToday=()=>S.habits.filter(h=>val(h,0)===1).length;
const readToday=()=>Object.entries(S.st.done).some(([id,v])=>{const c=chapterById(id);return v.d===key(day(0))&&c&&(!c.side||c.daily)});
const slot=()=>!readToday()&&habitsToday()>=habitsNeeded();
function waiting(c){
 const out=S.trip&&S.trip.back?['Get home from the road']:[],left_=habitsNeeded()-habitsToday();
 if(readToday())out.push('The next piece arrives tomorrow');
 else if(left_>0)out.push(`${left_} more habit${left_>1?'s':''} today`);
 if(c.build&&!S.built[c.build])out.push('Build the '+BUILDINGS[c.build].n);
 if(c.quest&&!metQuest(c))out.push('Complete the quest “'+questById(c.quest).n+'”');
 for(const q of STORY_QUESTS)if(q.need&&q.ch===c.id&&!S.did[q.id])out.push('Complete the quest “'+q.n+'”');
 return out;
}
const sideReady=()=>CHAPTERS.filter(c=>c.side&&!S.st.done[c.id]&&c.when()&&(!c.daily||slot()));
const storyReady=()=>S.trip?arrivedNow():!!S.st.cur||(nextMain()&&!waiting(nextMain()).length)||sideReady().length>0;
function enter(ch,id){
 if(journeyFor(ch,id))return;
 const n=ch.nodes[id];S.st.cur.node=id;
 if(n.fx)n.fx();
 if(n.end){goHome();const k=key(day(0));S.st.done[ch.id]={d:k,lit:Object.values(S.log[k]||{}).includes(1)};S.st.log.push([ch.n,n.sum()||''])
  const next=nextMain();if(!ch.side&&next&&next.quest)metQuest(next)}
}
function begin(id){
 const c=chapterById(id);if(!c||S.st.cur||S.trip||(tripDef(c,c.start)&&tripWaits(tripDef(c,c.start)).length)||S.st.done[id]||(c.side?!c.when()||(c.daily&&!slot()):c!==nextMain()||waiting(c).length))return;
 S.st.cur={ch:id,node:c.start,note:''};enter(c,c.start);save();
}
function checkScore(c){const [a]=c.chk;return 1+skill(a)+gear(a)+(carrying('unlit')?1:0)+(S.clear===key(day(0))?3:0)+(c.ally&&here(c.ally)&&!wounded(c.ally)?2:0)+(c.ally!=='kestra'&&B('longhouse')&&a==='spirit'?1:0)+(B('palisade')&&S.st.cur.ch==='c5'?2:0)-(wounded('hero')?2:0)+(a==='spirit'?lv('shrine'):0)+(a==='lore'?lv('archive'):0)+(rested()?1:0)+(S.prep[S.st.cur.ch]||0)+(S.dragon&&dragonStage()>=4?1:0)}
const passes=(c,r)=>r===6||checkScore(c)+r>=c.chk[1];
const checkOdds=c=>[1,2,3,4,5,6].filter(r=>passes(c,r)).length;
function pick(i,sure){
 const cur=S.st.cur,ch=cur&&chapterById(cur.ch),c=ch&&(ch.nodes[cur.node].c||[])[i];
 if(!c||(c.if&&!c.if())||(c.cost&&gold()<c.cost))return;
 if(c.grim&&!sure){ask('Someone’s life may depend on this. Are you sure?',()=>{pick(i,true);render();scrollTo(0,0)});return}
 let to=c.to,note='You chose: '+c.l;
 if(c.chk){const won=passes(c,die6(S.seed+':'+cur.ch+':'+cur.node+':'+i));to=c.chk[won?2:3];note+=' · '+SKILLS[c.chk[0]]+(won?' held':' was not enough')}
 const trip=tripDef(ch,to),out=trip?tripWaits(trip):[];
 if(out.length){tell('This means leaving camp, and '+joinNames(out.map(w=>w==='hero'?'you are':NAMES[w]+' is'))+' still out on a quest. Come back to this when everyone is home.');return}
 if(c.cost)S.spent=(Number(S.spent)||0)+c.cost;
 if(c.fx)c.fx();
 cur.note=note;enter(ch,to);save();
}
const chapterNo=c=>{const i=MAIN.indexOf(c);return i<10?'Chapter '+(i+1):'Act II · Chapter '+(i-9)};
const chapterName=c=>c.side?(c.book||'A quieter tale')+' · '+c.n:chapterNo(c)+' · '+c.n;
const tag=(c,t)=>`<span class="tag ${c}">${t}</span>`;
const report_=r=>{const [n,how]=r.t.split(' · '),who=Object.values(NAMES).find(x=>(r.r||'').startsWith(x+' · ')),rest=who?r.r.slice(who.length+3):r.r;
 return `<div class="card"><b>${esc(n)}</b> ${how?tag(how==='Great success'||how==='Success'?'o2':how==='Poor luck'?'o1':'o0',esc(how)):''}${who?`<div class="dim">${who} went</div>`:''}${r.x.split('\n\n').map(p=>`<p>${esc(p)}</p>`).join('')}<div class="dim">${esc(rest)}</div></div>`};
const opened=new Set();
const fold=(id,title,body)=>`<details class="card fold" data-fold="${id}" ${opened.has(id)?'open':''}><summary>${title}</summary><div class="inside">${body}</div></details>`;
document.addEventListener('toggle',e=>{const id=e.target.dataset?.fold;if(id)e.target.open?opened.add(id):opened.delete(id)},true);
const SCENE_OF={c1:'fire',c2:'road',c3:'fire',c4:'felled',c5:'lamps',c6:'oak',c7:'stair',c8:'fire',c9:'fire',c10:'oak',d1:'barge',d2:'road',d3:'lamps',d4:'palace',d5:'felled',d6:'fire',d7:'oak',d8:'city',d9:'city',d10:'tower',s1:'fire',s2:'hearth',s3:'hearth',s4:'oak',s5:'river',s6:'hearth',s7:'road',
 'c1.oak':'oak','c1.named':'oak','c1.heard':'oak','c1.silent':'oak','c1.dream':'tower','c10.end':'tower','d9.barge':'barge','d9.grieve':'barge','d9.sangdown':'barge','d9.lostb':'barge','d9.broken':'barge','d9.tore':'barge','d9.smashed':'barge'};
const picture=(ch,node)=>ch.startsWith('dr')?`<div class="lair"><img class="scene dragon" src="${url(scaled(dragonArt(ch==='dr1'?0:+ch[2],S.dragon?S.dragon.color:0),5))}" alt=""></div>`:`<img class="scene" src="${sceneArt(SCENE_OF[ch+'.'+node]||SCENE_OF[ch]||'fire')}" alt="">`;
const CAST=[['lodge','Kestra',/Kestra/],['herbs','Orrin',/Orrin/],['pip','Pip',/\bPip\b/],['sefa','Sefa',/Sefa/],['seraphe','Seraphe',/Seraphe|the queen/i],['hesper','Hesper',/Hesper/],['brannoc','Brannoc',/Brannoc/]];
const castRow=text=>{const here_=CAST.filter(c=>c[2].test(text));return here_.length?`<div class="cast">${here_.map(([id,n])=>`<figure>${face(id)}<figcaption>${n}</figcaption></figure>`).join('')}</div>`:''};
const spoken=s=>esc(s).replace(/“[^”]*”?/g,m=>`<span class="say">${m}</span>`);
function outcome(note){
 const m=/^You chose: (.*?)(?: · (Might|Lore|Wits|Spirit|Resolve) (held|was not enough))?$/.exec(note||'');
 if(!m)return'';
 return `<div class="outcome"><div class="dim">You chose: ${esc(m[1])}</div>${m[2]?tag(m[3]==='held'?'o2':'o0',m[2]+(m[3]==='held'?' succeeded':' failed')):''}</div>`;
}
function progress(c){
 const i=c?MAIN.indexOf(c):MAIN.length-1,first=i<10?0:10,done=MAIN.slice(first,first+10).filter(x=>S.st.done[x.id]).length;
 return `<div class="progress"><span>${first?'Act II':'Act I'}</span><div class="pips">${MAIN.slice(first,first+10).map(x=>`<i class="${S.st.done[x.id]?'done':x===c?'now':''}"></i>`).join('')}</div><span class="dim">${done} of 10</span></div>`;
}
// how a quest went, in a box you close yourself
function questPop(r){
 $('#pop')?.remove();
 const d=document.createElement('div');d.id='pop';
 d.innerHTML=report_(r).replace('<div class="card">','<div class="card" role="dialog" aria-modal="true">').replace(/<\/div>$/,'<button class="main" data-x="shut">Exit</button></div>');
 d.addEventListener('click',e=>{if(!e.target.closest('button'))return;e.stopPropagation();d.remove()});
 document.body.appendChild(d);
}
function chapterCard(){
 const cur=S.st.cur,ch=chapterById(cur.ch),n=ch&&ch.nodes[cur.node];
 if(!n){S.st.cur=null;return''}
 const text=n.t().filter(Boolean).filter(t=>!/^END OF ACT/.test(t)),ending=n.t().find(t=>/^END OF ACT/.test(t||''));
 const choices=(n.c||[]).map((c,i)=>{if(c.if&&!c.if())return'';
  const odds=c.chk&&checkOdds(c);
  const tags=(c.chk?tag('sk-'+c.chk[0],SKILLS[c.chk[0]])+tag('o'+(odds>=4?2:odds>=2?1:0),oddsWord(odds)):'')+(c.cost?tag('o1',c.cost+' gold'):'')+(c.grim?tag('o0','A life is at stake'):'');
  return `<button class="choice" data-p="pick" data-i="${i}" ${c.cost&&gold()<c.cost?'disabled':''}><span>${c.l}</span>${tags?`<small>${tags}</small>`:''}</button>`}).join('');
 const found=[...Object.values(BUILDINGS),...Object.values(WEAPONS),...Object.values(ARMOR),...Object.values(POTIONS)].some(x=>x.from===ch.id);
 return `<div class="card story" id="scene"><div class="chap">${ch.side?ch.book||'A quieter tale':chapterNo(ch)}<b>${ch.n}</b></div>${picture(ch.id,cur.node)}${outcome(cur.note)}${castRow(text.join(' '))}${text.map(t=>`<p>${spoken(t)}</p>`).join('')}${ending?`<div class="actend">${ending}</div>`:''}</div>`
 +(n.end?(found?'<div class="card event">Something new has turned up in your town or your shop.</div>':'')+'<button class="main" data-p="close">Close the chapter</button>':`<h2>What do you do?</h2>${choices}`);
}
function questRow(q,extra,ok=!!S.did[q.id]){
 const away=S.q.some(r=>r.id===q.id);
 return `<div class="need ${ok?'met':''}"><div class="grow">${extra?'Limited-time quest':'Quest'}: ${q.n}${ok||!QUEST_SAY[q.id]?'':`<div class="dim">${QUEST_SAY[q.id]}</div>`}${extra&&!ok?'<div class="dim">Optional. Gone once this chapter ends.</div>':''}</div>${ok?'<span>Done</span>':away?'<span>Out now</span>':'<button data-p="sub" data-id="quests">Go</button>'}</div>`;
}
const extraRows=c=>STORY_QUESTS.filter(q=>!q.need&&q.ch===c.id).map(q=>questRow(q,true)).join('');
function lockedCard(c){
 const i=MAIN.indexOf(c),need_=[];
 if(S.trip)need_.push('<div class="need"><div class="grow">You are still on the road home.</div></div>');
 const have=Math.min(habitsNeeded(),habitsToday());
 if(readToday())need_.push('<div class="need"><div class="grow">You have read today’s piece. The next arrives tomorrow.</div></div>');
 else need_.push(`<div class="need ${have>=habitsNeeded()?'met':''}"><div class="grow">Habits done today<div class="pips">${Array.from({length:habitsNeeded()},(_,k)=>`<i class="${k<have?'done':''}"></i>`).join('')}</div></div><span>${have} / ${habitsNeeded()}</span></div>`);
 if(c.build){const up=!!S.built[c.build];need_.push(`<div class="need ${up?'met':''}"><div class="grow">Build: ${BUILDINGS[c.build].n}</div>${up?'<span>Done</span>':S.building[c.build]?'<span>Being built</span>':'<button data-a="tab" data-id="town">Go</button>'}</div>`)}
 if(c.quest)need_.push(questRow(questById(c.quest),false,metQuest(c)));
 for(const q of STORY_QUESTS)if(q.need&&q.ch===c.id)need_.push(questRow(q));
 return `<div class="card story"><div class="chap">${chapterNo(c)} · Locked<b>???</b></div>${lastTime(c)}${need_.join('')}${extraRows(c)}</div>`;
}
const storyView=()=>{
 retell();
 let main='';
 const c=S.st.cur?chapterById(S.st.cur.ch):null,next=nextMain();
 if(S.st.cur)main=onRoad()?journeyCard():chapterCard();
 if(!S.st.cur){
  if(!next)main='<div class="card story"><div class="chap">The end, for now<b>Act II is complete</b></div><p>Act III has not been written into the world yet. Your choices and your dead will be remembered.</p></div>';
  else if(waiting(next).length)main=lockedCard(next);
  else main=`<div class="card story"><div class="chap">${chapterNo(next)}<b>${next.n}</b></div>${picture(next.id,next.start)}${lastTime(next)}${extraRows(next)}${tripDef(next,next.start)?setOutCard(next):`<button class="main" data-p="begin" data-id="${next.id}">Begin</button>`}</div>`;
  main+=S.trip?'':sideReady().sort((a,b)=>(b.id[0]==='a')-(a.id[0]==='a')).map(s=>tripDef(s,s.start)?`<div class="card story"><div class="chap">${s.book||'A quieter tale'}<b>${s.n}</b></div>${setOutCard(s)}</div>`:`<div class="card event row"><div class="grow"><div class="dim">${s.book||'A quieter tale'}</div><b>${s.n}</b></div><button data-p="begin" data-id="${s.id}">Listen</button></div>`).join('');
 }
 const found=Object.keys(RELICS).filter(r=>S.relics[r]),lore=Object.entries(BUILDINGS).filter(([id])=>S.built[id]);
 const entry=(t,x)=>`<div class="entry"><b>${t}</b><div class="dim">${x}</div></div>`;
 return retoldCard()+progress(c&&!c.side?c:next)+(S.st.cur?'':homeCard()+mailCard())+main+'<h2>Your book</h2>'+bookFolds()
 +(S.st.log.length?fold('journal','Journal · '+S.st.log.length,S.st.log.slice().reverse().map(([t,x])=>entry(esc(t),esc(x))).join('')):'')+letterFold()
 +fold('relics','Curiosities · '+found.length+' of '+Object.keys(RELICS).length,found.length?found.map(r=>entry(RELICS[r][0],RELICS[r][1])).join(''):'<div class="dim">Quests and choices turn things up.</div>')
 +fold('lore','Lore of the world · '+lore.length,lore.length?lore.map(([,b])=>entry(b.lore[0],b.lore[1])).join(''):'<div class="dim">Build in the Town tab to learn more about the world.</div>')
 +fold('prologue','Prologue',`<div class="story">${PROLOGUE.map(x=>`<p>${x}</p>`).join('')}</div>`);
};
let ssub='story';
const questsReady=()=>S.q.some(r=>Date.now()>=r.t1);
views.story=()=>`<div class="seg">${[['story','Story',storyReady()],['quests','Quests',questsReady()]].map(([id,n,dot])=>`<button class="${ssub===id?'on':''}" data-p="sub" data-id="${id}">${n}${dot&&ssub!==id?'<b class="badge"></b>':''}</button>`).join('')}</div>${ssub==='quests'?questsView():storyView()}`;

// ---------- what other tabs show ----------
const skillsCard=()=>'<h2>Strengths</h2><div class="card">'+Object.entries(SKILLS).map(([a,n])=>{
  const r=rankOf(a),t=tally(a),from=S.habits.filter(h=>feedOf(h)===a).map(h=>esc(h.name)).join(', '),p=r>=10?1:(t-need(a,r))/(need(a,r+1)-need(a,r));
  return `<div style="margin-bottom:10px"><div class="row"><b class="sk-${a}">${n} <span class="rank">${r}${momentum(a)?' +1':''}</span></b><span class="dim">${r>=10?'Mastered':need(a,r+1)-t+' more to rank '+(r+1)}</span></div><div class="track sk-${a}"><i style="width:${p*100}%;background:currentColor"></i></div><div class="dim">${from?'Fed by '+from:'No habit feeds this yet'}</div></div>`}).join('')
  +'<div class="dim">Ranks never go down. A +1 means you showed up on four of the last seven days.</div></div>';
function banner(){
 const back_=S.q.filter(r=>Date.now()>=r.t1).length;
 return (arrivedNow()?`<div class="card event row"><span class="grow">You have reached ${S.trip.name}.</span><button data-p="go" data-id="story">Read</button></div>`:'')+extrasBanner()+Object.keys(S.newBuilt).filter(id=>BUILDINGS[id]).map(id=>`<div class="card event row"><span class="grow">${BUILDINGS[id].n}: ${lv(id)>1?'now level '+lv(id):'building finished'}.</span><button data-a="tab" data-id="town">See</button></div>`).join('')
  +(back_?`<div class="card event row"><span class="grow">${back_>1?back_+' quests are':'A quest is'} waiting to be collected.</span><button data-p="go" data-id="quests">See</button></div>`:'')
  +(storyReady()&&!S.trip?'<div class="card event row"><span class="grow">The story is waiting for you.</span><button data-p="go" data-id="story">Read</button></div>':'');
}
const badge=id=>(id==='story'&&(questsReady()||storyReady()||!!S.mail.open))||(id==='town'&&Object.keys(S.newBuilt).length)?'<b class="badge"></b>':'';
// truly away from camp: on the road with the story, or on a quest that leaves it and is not back yet
const campJob=r=>{const q=questById(r.id);return !q||r.id==='rest'||q.at==='home'};
const outNow=who=>{const r=busy(who);return !!r&&(r.id==='trip'||(!campJob(r)&&Date.now()<r.t1))};
// little travellers on the world map
function travellers(){
 const home=PLACES[0];
 return [...journeyTravellers(),...S.q.map(r=>{const q=questById(r.id);if(!outNow(r.who)||!q)return null;
  const spot=Array.isArray(q.at)&&widen(...q.at),to=spot?{x:spot[0],y:spot[1]}:PLACES.find(p=>p.id===q.at),p=(Date.now()-r.t0)/(r.t1-r.t0),u=Math.min(1,p/.42,(1-p)/.42);
  if(!to)return null;
  return{walking:u<1,x:home.x+(to.x-home.x)*u,y:home.y+(to.y-home.y)*u,n:NAMES[r.who]}}).filter(Boolean)];
}

document.addEventListener('click',e=>{
 const b=e.target.closest('[data-p]');if(!b)return;
 const {p,id,i}=b.dataset;
 if(p==='who')sender=id;
 else if(p==='send')sendOn(id,sender);
 else if(p==='collect'){const before=S.reports[0];collect(+i);if(S.reports[0]!==before)questPop(S.reports[0])}
 else if(p==='begin'){begin(id);render();scrollTo(0,0);return}
 else if(p==='pick'){pick(+i);render();scrollTo(0,0);return}
 else if(p==='retold'){S.retoldNote=false;save();render();scrollTo(0,0);return}
 else if(p==='close'){S.st.cur=null;save();render();scrollTo(0,0);return}
 else if(p==='go'){tab='story';ssub=id;scrollTo(0,0)}
 else if(p==='sub'){ssub=id;scrollTo(0,0)}
 render();
});
let ready=S.q.filter(r=>Date.now()>=r.t1).length,shownSlot=slotNow();
setInterval(()=>{
 if(document.hidden)return;
 document.querySelectorAll('[data-until]').forEach(el=>el.textContent=left(+el.dataset.until));
 document.querySelectorAll('[data-from]').forEach(el=>el.style.width=Math.min(100,(Date.now()-el.dataset.from)/(el.dataset.to-el.dataset.from)*100)+'%');
 const now=S.q.filter(r=>Date.now()>=r.t1).length,built=Object.values(S.building).some(w=>Date.now()>=w.t1);
 if((now!==ready||built||slotNow()!==shownSlot)&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){ready=now;shownSlot=slotNow();render()}
},1000);

// ---------- steps and sleep ----------
const healthGold=()=>Object.values(S.health).reduce((n,d)=>n+(d.sm?1:0)+(d.zm?1:0),0);
const rested=()=>!!(S.health[key(day(0))]||{}).zm;
const healthWords=d=>[d.sm&&'Step goal met: +1 gold, builds Might',d.zm&&'Sleep goal met: +1 gold, and you are well rested'].filter(Boolean).join('. ')||'Meet a goal to earn gold.';
function setHealth(k,s,z){
 const d=S.health[k]||{};
 if(s!==undefined)d.s=s===''?'':Math.max(0,Math.min(100000,Math.round(+s)||0));
 if(z!==undefined)d.z=z===''?'':Math.max(0,Math.min(24,Math.round(+z*10)/10||0));
 d.sm=+d.s>=S.goals.steps;d.zm=+d.z>=S.goals.sleep;
 S.health[k]=d;save();
}
// reads text such as "steps 8432 sleep 7.5", or a lone number
function readHealth(text){
 const t=String(text).replace(/(\d),(\d{3})/g,'$1$2'),num=r=>{const m=t.match(r);return m?m[1]:undefined};
 let s=num(/steps?\D{0,12}?(\d+(?:\.\d+)?)/i),z=num(/sleep\D{0,12}?(\d+(?::\d\d)?(?:\.\d+)?)/i);
 if(s===undefined&&z===undefined){const lone=t.trim().match(/^\d+(\.\d+)?$/);if(lone){+lone[0]>24?s=lone[0]:z=lone[0]}}
 if(z&&z.includes(':')){const [h,m]=z.split(':');z=+h+m/60}
 return{s,z};
}
const bodyCard=k=>{const d=S.health[k]||{};return `<h2>Body</h2><div class="card">
 <div class="row"><label class="dim grow">Steps (goal ${S.goals.steps})<input id="steps" inputmode="numeric" data-day="${k}" value="${esc(d.s??'')}"></label><label class="dim grow">Hours slept (goal ${S.goals.sleep})<input id="sleep" inputmode="decimal" data-day="${k}" value="${esc(d.z??'')}"></label></div>
 <div class="dim" id="healthsay">${healthWords(d)}</div><button data-p="paste" data-day="${k}" style="margin-top:8px">Paste from Health</button></div>`};
const goalCard=()=>`<h2>Body goals</h2><div class="card"><div class="row"><label class="dim grow">Daily steps<input id="gsteps" inputmode="numeric" value="${esc(S.goals.steps)}"></label><label class="dim grow">Hours of sleep<input id="gsleep" inputmode="decimal" value="${esc(S.goals.sleep)}"></label></div></div>`;
document.addEventListener('change',e=>{
 const {id,value,dataset}=e.target;
 if(id==='steps'||id==='sleep'){
  setHealth(dataset.day,id==='steps'?value:undefined,id==='sleep'?value:undefined);
  $('#healthsay').textContent=healthWords(S.health[dataset.day]);
  const n=$('#top .gold');if(n)n.lastChild.textContent=gold();
 }
 if(id==='gsteps'&&+value>0){S.goals.steps=Math.round(+value);save()}
 if(id==='gsleep'&&+value>0){S.goals.sleep=+value;save()}
});
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-p="paste"]');if(!b)return;
 const k=b.dataset.day;let text='';
 try{text=await navigator.clipboard.readText()}catch(x){}
 const {s,z}=readHealth(text);
 if(s===undefined&&z===undefined){tell('Nothing to paste yet. Run your Health shortcut first, then tap this again. You can also type the numbers in.');return}
 setHealth(k,s,z);render();
});

// ---------- potions ----------
const canUse=id=>(S.pots[id]||0)>0&&{salve:()=>people().some(wounded),tonic:()=>S.q.some(r=>Date.now()<r.t1),luck:()=>!S.luck,clear:()=>S.clear!==key(day(0))}[id]();
function drink(id){
 if(!POTIONS[id]||!canUse(id))return;
 S.pots[id]--;
 if(id==='salve')S.hurt={};
 if(id==='tonic')S.q.forEach(r=>{const rest=r.t1-Date.now();if(rest>0){r.t0-=rest/2;r.t1-=rest/2}});
 if(id==='luck')S.luck=true;
 if(id==='clear')S.clear=key(day(0));
 save();
}
