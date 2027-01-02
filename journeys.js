// SPOILERS (destinations and what happens on the way).
// Story journeys. A chapter that leaves camp takes real time: you walk there on the map, things happen
// on the road, you read the chapter when you arrive, and you walk home when it ends.
// Keyed by chapter.node: the journey happens before that node is read.
// to: a place id or map coordinates. h: hours one way. who: companions who come if they are around.
const TRIPS={
 'c4.a':{to:[300,375],name:'the fallen tree',h:.75,who:['kestra'],why:'Your patrol found a marked tree lying on its side, and people digging under it by lantern light. It is a walk through thick forest to reach them.'},
 'c7.a':{to:'stair',name:'the Hollow Stair',h:1,who:['kestra','orrin'],why:'Your scouting found cut stone steps going down into the roots of the western gully. Somebody made them, and they were not forest folk. Time to go and see where they lead.'},
 'c10.skarnwon':{to:'skarn',name:'Skarn Hold',h:3,who:['kestra'],why:'Skarn Hold is a fortress high in the northern mountains. The road up goes through the Weeping Pass, and something may follow you on it.'},
 'c10.skarncost':{to:'skarn',name:'Skarn Hold',h:3,who:['kestra'],why:'Skarn Hold is a fortress high in the northern mountains. The road up goes through the Weeping Pass, and something may follow you on it.'},
 'd2.ford':{to:'ford',name:'Heron Ford',h:.4,who:[],why:'The note asks you to come to Heron Ford, where the old wheel ruts cross the shallows.'},
 'd3.a':{to:'fen',name:'Lantern Fen',h:2,who:['kestra'],why:'The marsh folk are waiting at the edge of Lantern Fen with a flat boat. There is something they think you need to see for yourself.'},
 'd4.a':{to:'ilvane',name:'Port Ilvane',h:4,who:[],why:'Port Ilvane is the queen’s city on the coast: down the river, then along the sea road. It is the longest way you have yet gone from your fire.'},
 'd8.a':{to:'vhalis',name:'Caer Vhalis',h:4,who:['orrin'],why:'Caer Vhalis was the capital of the old empire. Nobody has come out of it for three hundred years. The road follows the broken aqueduct east.'},
 'd9.a':{to:'vhalis',name:'Caer Vhalis',h:3,who:['brannoc'],why:'You left a small yellow door closed at the end of a long gallery in the dead capital, with the hollow coming up the stairs behind you. Go back, quietly, and open it.'},
 'd9.barge':{to:[566,604],name:'the queen’s barge',h:1.5,who:['brannoc'],why:'The queen is calling her son from her barge on the river. You have to get there before something answers.'},
 'dr1.a':{to:'stair',name:'the Hollow Stair',h:1,who:[],why:'You dropped a glove on the Hollow Stair, and it is a good glove. Go back down and fetch it, quickly.'},
 'fr1.walk':{to:[436,522],name:'the chain on the river road',h:.75,who:[],why:'Walk beside Odile’s cart to the new toll post and see the chain for yourself.'},
 'fr2.a':{to:'wenlow',name:'Wenlow',h:1.5,who:[],why:'Word comes that the mill wheel at Wenlow has stopped turning. The miller’s village is downriver.'},
 'fr4.a':{to:'lowmarch',name:'Lowmarch Keep',h:4,who:[],why:'The toll paper carries the seal of Lowmarch Keep, far to the north-east. Somebody should stand in front of its lady and ask her about it.'},
 'fr5.a':{to:'lowmarch',name:'Lowmarch Keep',h:4,who:[],why:'Maren has sent word: the steward’s account book is on her table, and she would like someone beside her when it is opened.'},
 'fr6.a':{to:'stones',name:'the Antler Stones',h:2,who:[],why:'Odile wants to show you the ring of standing stones west of the oak. She says one is missing.'},
 'fr7.a':{to:'ford',name:'Heron Ford',h:.4,who:[],why:'All four towns have agreed to meet in the shallows at Heron Ford. Do not be late to your own meeting.'},
 's7.found':{to:[424,548],name:'the old wheel ruts',h:.75,who:[],why:'The mule’s tracks lead back down the old road. Follow them while they are fresh.'}
};

// Things that happen on the road. reward: g gold, p +1 on the chapter's choices, see a place goes on your map.
const ROAD=[
 {id:'cart',t:'You find a handcart with a broken wheel, and an old woman sitting on it, eating an apple and looking completely unbothered. “It will mend itself or somebody will come,” she says. “Are you somebody?”',
  c:[['Help her mend the wheel','It takes half an hour and all of your patience. She pays you in coin and apple. Only when she has gone do you notice that the cart leaves no tracks.',{g:2}],['Share your water and walk on','She drinks, looks you up and down, and tells you a short way through the trees. “Keep left at the gallows,” she adds. There is a gallows. You keep left.',{p:1}]]},
 {id:'milestone',t:'A stone marker leans in the ferns. It is an imperial milestone, with the closed eye of Vhal at the top. The distance is still clear, but the name of the place that it points to has been carefully chiselled off.',
  c:[['Take a rubbing of it','Under the charcoal a few strokes come back. It is only the old name of a town. But the mark of the chisel is one that you know by now: every letter cut twice.',{p:1}],['Set it upright again','It takes your shoulder and a lever. When it stands straight you find three old coins in the hole where it was leaning.',{g:2}]]},
 {id:'fox',t:'A fox is sitting in the middle of the path. It does not run. It looks at you, then over its shoulder, then at you again, in the manner of someone who has been waiting and would like that understood.',
  c:[['Follow it a little way','It leads you to a split log full of hazelnuts and one lost purse, and then it leaves without saying goodbye.',{g:1}],['Bow to it and go on','The fox seems satisfied. For the next mile the birds go silent ahead of you wherever there is trouble, and you walk round it.',{p:1}]]},
 {id:'cairn',t:'At a fork there is a waist-high pile of stones with a skull on top, an old one, wearing a rather good hat. Travellers add a stone as they pass. Nobody seems to know who he was.',
  c:[['Add a stone of your own','You choose a flat one and set it so that it will not roll. As you walk away you could swear that the hat has been tipped to you.',{p:1}],['Rest beside it and eat','You eat with your back to the stones. Wedged between two of them is a coin that somebody left for him. He does not seem to be using it.',{g:1}]]},
 {id:'rise',t:'You climb a long rise and stop to breathe. From up here the country opens out much further than it does from camp, and there is smoke where your map shows nothing at all.',
  c:[['Study the smoke and mark it down','You take bearings off two hills and mark it carefully. Somebody lives there. You will want to know who.',{see:['redleaf','bramble','stones','frost']}],['Sit and look at the view','Something very large goes over, high up, above the clouds. You see only its shadow crossing the hills. When your legs have stopped shaking you go on, a good deal faster.',{p:1}]]},
 {id:'boy',t:'A boy of about eight is standing under a tree, looking up at a wooden sword that is very thoroughly stuck in it. He has clearly been there a while, and has clearly decided not to cry about it.',
  c:[['Climb up and get it','The branch holds, mostly. He takes the sword, considers you, and knights you on the spot. It comes with a silver bit.',{g:1}],['Show him how to knock it loose','It takes him nine throws. He is so pleased with himself that he walks with you half a mile, telling you everything he knows about the road ahead, including the troll. There is no troll. There are, however, troll tracks.',{p:1}]]},
 {id:'bees',t:'A hollow tree beside the road is humming. Honey has run down the bark, and the bees are as big as your thumb.',
  c:[['Take a little comb, carefully','You take only what has already broken off, and thank them. A trader further on gives you good money for it.',{g:2}],['Leave them alone','It turns out to be wise. A bear is asleep on the far side of the trunk, with honey on its chin. You go by on your toes, and do not stop until the next bend.',{p:1}]]},
 {id:'letter',t:'A folded letter lies in the wheel rut, soaked at one corner. It is addressed to “Whoever finds this, if it is not him.”',
  c:[['Read it','It is from a woman to a swordsman who owes her money, and it describes exactly how he fights and which knee is the bad one. You learn a good deal. You hang it on a branch at eye level, in case he comes by.',{p:1}],['Leave it unread and prop it up dry','Some things are not yours to open. As you set it on a stone you find the coin that fell out of the fold. You think about it, and then you call it a finder’s fee.',{g:1}]]},
 {id:'kes_track',who:'kestra',t:'Kestra stops, kneels and points at a patch of mud that looks exactly like every other patch of mud. “Tell me what walked here.” She waits. She is prepared to wait a long time.',
  c:[['Look hard and take a guess','“A wolf,” you say. “Two wolves. One limping.” Kestra looks at the mud, then at you, for longer than is comfortable. “Yes,” she says, and she sounds almost annoyed to be pleased.',{p:1}],['Admit that you see mud','“Honest,” says Kestra. She shows you the edge of one print, then the next, until the whole hunt is written out on the ground. Along the way she picks up a dropped coin without breaking stride and flips it to you.',{g:1}]]},
 {id:'kes_joke',who:'kestra',t:'You have walked a long way in silence. Then Kestra says, to the road in front of her, “If I go hollow, you’re to put an arrow in me. I’m only saying it the once.”',
  c:[['Promise, and ask the same of her','She nods once, as if a deal has been struck, and does not speak again for a long while. It is a very good silence.',{p:1}],['Ask her which arrow','She throws a pinecone at your head without looking, and hits it. Her mood is clearly excellent.',{g:1}]]},
 {id:'orr_notes',who:'orrin',t:'Orrin keeps stopping to write. “I note the turnings,” he explains, a little shy. “Left at the split birch. Straight past the boulder shaped like a loaf. There used to be an inn just here.” There is nothing here but very old trees.',
  c:[['Ask him when there was an inn','“Oh,” says Orrin, “before the trees.” He turns pink, and walks on. But he knows every stone of this road, and he brings you by a way that saves an hour.',{p:1}],['Ask him what else is in the notebook','He shuts it rather quickly. A coin falls out from between the pages. It is two hundred years old and has never been spent. “Do keep it,” says Orrin.',{g:1}]]},
 {id:'bran_song',who:'brannoc',t:'Brannoc walks at a pace that does not change for hills. Somewhere along the way he begins, very low, to sing the road: each bend, each ford, in order, with all the people who have been killed at them.',
  c:[['Try to sing it back','You get as far as the third bend. He corrects you without stopping walking, then corrects you again. The third time you have it, and he does not praise you, which from him is high praise.',{p:1}],['Just listen','It is a long song. At the ford he sings twice as loud, and something under the bank that had been about to come out thinks better of it.',{p:1}]]},
 {id:'greybadge',when:()=>!!S.st.done.c4,t:'A thin man with a grey badge on his coat, a hand holding a lamp, asks whether this is the way to the fen. He is standing in full light, and there is hardly any shadow under him at all.',
  c:[['Show him his shadow, and tell him to go home','He looks down at it for a long time. “I joined them to get my sister back,” he says. “They never said how much it would be.” He takes the badge off and drops it in the ditch. You do not know whether he will keep it off.',{p:1}],['Ask what the Gleaners are doing','He tells you more than he should, in a flat, polite voice, like somebody reading from a page. When he has walked on you find a coin where he was standing. He did not notice that he had dropped it. He does not notice much.',{g:1}]]},
 {id:'ferrywoman',t:'Mab, who keeps the ford, is poling her flat boat along the shallows and calls you over. “You walk like someone with somewhere to be. Want the short way, or the dry way?”',
  c:[['The short way','Something bumps along the bottom of the boat for a while, and Mab hits it with the pole without interrupting herself. You arrive wet to the thighs and well ahead of time.',{p:1}],['The dry way, and help her pole','Your arms ache, but she splits the fares with you and tells you which of the river folk have been asking after your fire.',{g:2}]]},
 {id:'fire',t:'You find a cold fire ring beside the path with the ashes raked neatly and a little stack of dry wood left under a flat stone. Road custom: whoever uses it leaves wood for the next.',
  c:[['Rest, then leave more wood than you took','You warm your hands, and eat, and gather twice what you burned. While you are at it you find the ward-mark on the flat stone, and learn the shape of it.',{p:1}],['Search the ashes before moving on','Under the raked ash somebody has dropped a buckle of good silver. There is a tooth mark in it. You put it in your pocket and do not stay.',{g:2}]]},
 {id:'soldier',t:'An old soldier is sitting on a wall, oiling a sword that has not been drawn in years by the look of the scabbard. “Road’s quiet,” he says. “I do not trust it. Do you?”',
  c:[['Sit and talk it over','He tells you about the one battle he was in, and how the dead men on the other side kept getting up. “Go for the knees,” he says. “They do not feel it, but they do fall over.” It is good advice.',{p:1}],['Ask him to show you a guard stance','He corrects your feet, then your elbow, then your feet again. When you leave he presses a coin on you. “For listening. Nobody does.”',{g:1}]]},
 {id:'rainbow',when:()=>season()!=='winter',t:'A short hard shower sends you under a yew. When it stops there is a rainbow standing with one foot in the river, and something in the river is trying to eat it.',
  c:[['Stay very still until it gives up','It is long and silver, and it has a great many whiskers. It snaps at the colours for a while, looks embarrassed and sinks. You have seen a river wyrm, and it has not seen you. That is the right way round.',{p:1}],['Walk on while it is busy','The rain has washed the mud off something bright at the edge of the path. A coin, old and heavy. You do not stop to admire it.',{g:1}]]},
 {id:'frost',when:()=>season()==='winter',t:'The cold is so thick that each blade of grass has its own white edge, and your breath goes ahead of you. Somewhere a branch cracks like a shot. Then another, nearer.',
  c:[['Keep a brisk pace','You hear it behind you for a mile, whatever it is, breaking branches. By the time you dare to look back you are warm to the ears and far ahead of where you thought you would be.',{p:1}],['Stop to free a raven tangled in old twine','It bites you for your trouble, says a word that you would not have expected a bird to know, and flies. The twine was tied round a little cloth bag with two coins in it.',{g:2}]]}
];

const joinNames=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
const tripDef=(ch,id)=>ch&&TRIPS[ch.id+'.'+id];
const expKey=def=>Object.keys(TRIPS).find(k=>TRIPS[k]===def),expOf=def=>EXP[expKey(def)];
const COMRADES=['kestra','orrin','brannoc'];
// on an expedition you may also bring anyone else who is around
const tripParty=def=>S.at?S.at.who:['hero',...def.who.filter(w=>here(w)),...(expOf(def)?COMRADES.filter(w=>!def.who.includes(w)&&here(w)&&S.muster[w]):[])];
const packRoom=()=>2+(S.habits.some(h=>val(h,0)===1)?1:0);
const packed=()=>S.pack.filter(id=>S.supplies[id]>0).slice(0,packRoom());
// one stage of an expedition: to the next stop, or the last stretch to the end
function startLeg(ch,id,leg,who,from,pack){
 const def=tripDef(ch,id),key=ch.id+'.'+id,stops=EXP[key].stops,n=stops.length+1,a=campSpot(),b=tripSpot(def.to),now=Date.now();
 const at=i=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n].map(Math.round);
 S.trip={ch:ch.id,node:id,from:from||a,xy:leg<stops.length?at(leg+1):b,to:def.to,name:leg<stops.length?stops[leg].name:def.name,t0:now,t1:now+def.h/n*36e5,h:def.h/n,far:def.h*(leg+1)/n,who,back:false,ev:[],exp:{key,leg,pack,pick:null}};
 S.at=null;
}
const atStop=()=>!!(S.trip&&S.trip.exp&&!S.trip.back&&S.trip.exp.leg<EXP[S.trip.exp.key].stops.length&&Date.now()>=S.trip.t1);
const stopNow=()=>EXP[S.trip.exp.key].stops[S.trip.exp.leg];
const canTake=c=>(!c.need||S.trip.exp.pack.includes(c.need))&&(!c.who||S.trip.who.includes(c.who));
function takeStop(i){
 if(!atStop()||S.trip.exp.pick!=null)return;
 const t=S.trip,c=stopNow().c[i];if(!c||!canTake(c))return;
 const got=[];t.exp.pick=i;
 if(c.need){S.supplies[c.need]--;t.exp.pack.splice(t.exp.pack.indexOf(c.need),1);got.push(SUPPLIES[c.need].n+' used')}
 if(c.g){earn(c.g);got.push('+'+c.g+' gold');sfx('coin')}else sfx('tap');
 if(c.p){S.prep[t.ch]=(S.prep[t.ch]||0)+c.p;got.push('+'+c.p+' on choices in this chapter')}
 if(c.f)set(c.f);
 t.exp.got=got.join(' · ');save();
}
function pushOn(){
 if(!atStop()||S.trip.exp.pick==null)return;
 const t=S.trip;S.expAt[t.exp.key]=t.exp.leg+1;
 startLeg(chapterById(t.ch),t.node,t.exp.leg+1,t.who,t.xy,t.exp.pack);save();
}
// nothing is lost: next time you start from the stop you reached
function turnBack(){
 if(!atStop())return;
 const t=S.trip,now=Date.now(),h=Math.max(.25,t.far*.75);
 if(t.exp.pick!=null)S.expAt[t.exp.key]=t.exp.leg+1;
 S.trip={back:true,from:t.xy,xy:campSpot(),name:'home',t0:now,t1:now+h*36e5,h,far:h,who:t.who,ev:[]};
 S.st.cur=null;save();
}
function stopCards(){
 const t=S.trip,s=stopNow(),done=t.exp.pick,ch=chapterById(t.ch),total=EXP[t.exp.key].stops.length;
 const why=c=>c.need&&!t.exp.pack.includes(c.need)?'needs '+SUPPLIES[c.need].n.toLowerCase()+' in your pack':c.who&&!t.who.includes(c.who)?'needs '+NAMES[c.who]+' with you':'';
 return `<div class="card story" id="scene"><div class="chap">Expedition · stop ${t.exp.leg+1} of ${total}<b>${s.name[0].toUpperCase()+s.name.slice(1)}</b></div><img class="scene" src="${sceneArt(s.art)}" alt="">
 ${s.t(t.who).filter(Boolean).map(p=>`<p>${spoken(p)}</p>`).join('')}
 ${done==null?s.c.map((c,i)=>`<button class="choice" data-j="stop" data-n="${i}" ${canTake(c)?'':'disabled'}><span>${c.l}</span>${why(c)?`<small>${why(c)}</small>`:''}</button>`).join('')+'<button data-j="turn">Turn back for home</button>'
 :`<div class="dim">You chose: ${s.c[done].l}</div><p>${spoken(s.c[done].r)}</p>${t.exp.got?`<div>${tag('o2',t.exp.got)}</div>`:''}
 <button class="main" data-j="push">Push on</button><button data-j="turn">Turn back for home</button><div class="dim">If you turn back you keep everything, and next time you start out from here.</div>`}</div>`;
}
function musterRows(def){
 const extra=COMRADES.filter(w=>!def.who.includes(w)&&here(w)),room=packRoom(),pack=packed();
 return `<div class="dim"><b>Expedition.</b> You will stop ${expOf(def).stops.length===1?'once':expOf(def).stops.length+' times'} on the way and decide whether to go on.</div>
 ${extra.map(w=>`<div class="need"><div class="grow">${NAMES[w]}</div><button data-j="who" data-i="${w}">${S.muster[w]?'Coming':'Staying'}</button></div>`).join('')}
 <div class="dim">Your pack holds ${room}. ${room<3?'Keep any habit today to fit one more.':'Today’s habit made room for one more.'}</div>
 ${Object.entries(SUPPLIES).map(([id,x])=>`<div class="need"><div class="grow">${x.n}<div class="dim">${x.d} You have ${S.supplies[id]||0}.</div></div>
 <button data-j="buy" data-i="${id}" ${gold()<x.c?'disabled':''}>Buy ${x.c}g</button><button data-j="pack" data-i="${id}" ${!S.supplies[id]||(!pack.includes(id)&&pack.length>=room)?'disabled':''}>${pack.includes(id)?'Packed':'Pack'}</button></div>`).join('')}`;
}
// who is still out on a quest and has to come back before you can set off
const tripWaits=def=>tripParty(def).filter(w=>S.q.some(q=>q.who===w));
const tripSpot=to=>{if(Array.isArray(to))return widen(...to).map(Math.round);const p=PLACES.find(x=>x.id===to);return[p.x,p.y]};
const campSpot=()=>[PLACES[0].x,PLACES[0].y];
const onRoad=()=>!!S.trip&&!S.trip.back;
const arrivedNow=()=>onRoad()&&Date.now()>=S.trip.t1;
function roadMoments(key,who,n){
 S.road=S.road||{};
 const fits=m=>(!m.who||who.includes(m.who))&&(!m.when||m.when());
 let pool=ROAD.filter(m=>fits(m)&&!S.road[m.id]);
 if(pool.length<n){S.road={};pool=ROAD.filter(fits)}
 // a companion's moment comes first when one is walking with you
 const order=pool.map(m=>[(m.who?0:1)+hash(S.seed+key+m.id)/4294967296,m.id]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).slice(0,n);
 order.forEach(id=>S.road[id]=1);
 return order.map((id,i)=>({id,at:(i+1)/(n+1),done:null}));
}
function startTrip(ch,id){
 const key=ch.id+'.'+id;
 if(EXP[key]&&!S.at){startLeg(ch,id,Math.min(S.expAt[key]||0,EXP[key].stops.length),tripParty(TRIPS[key]),null,packed());return}
 const def=tripDef(ch,id),who=tripParty(def),from=S.at?S.at.xy:campSpot(),now=Date.now();
 S.trip={ch:ch.id,node:id,from,xy:tripSpot(def.to),to:def.to,name:def.name,t0:now,t1:now+def.h*36e5,h:def.h,far:Math.max(def.h,S.at?S.at.h:0),who,back:false,ev:roadMoments(ch.id+id,who,def.h>=3?2:1)};
 S.at=null;
}
// called by the story when a node is about to be read. true means: walk there first
function journeyFor(ch,id){
 if(!tripDef(ch,id)||S.st.cur.arrived===id)return false;
 S.st.cur.node=id;startTrip(ch,id);return true;
}
function arrive(){
 const t=S.trip,cur=S.st.cur;if(!t||t.back||Date.now()<t.t1||!cur||atStop())return;
 if(t.exp)delete S.expAt[t.exp.key];
 S.at={xy:t.xy,name:t.name,who:t.who,h:t.far};S.trip=null;
 if(!Array.isArray(t.to))see(t.to);
 cur.arrived=cur.node;enter(chapterById(cur.ch),cur.node);save();
}
// the chapter is over: walk back
function goHome(){
 if(!S.at)return;
 const now=Date.now(),h=Math.max(.25,S.at.h*.75),who=S.at.who.filter(w=>!S.dead[w]);
 S.trip={back:true,from:S.at.xy,xy:campSpot(),name:'home',t0:now,t1:now+h*36e5,h,far:h,who,ev:h>=1.5?roadMoments('home'+now,who,1):[]};
 S.at=null;
}
function journeyTick(){
 if(S.trip&&S.trip.back&&Date.now()>=S.trip.t1){S.trip=null;save()}
}
const tripShare=()=>Math.max(0,Math.min(1,(Date.now()-S.trip.t0)/(S.trip.t1-S.trip.t0)));
// where you and yours are standing on the map
function journeyTravellers(){
 const spot=(xy,who,walking)=>who.filter(w=>!S.dead[w]).map((w,i)=>({x:xy[0]+i*18,y:xy[1]+(i%2)*15,n:NAMES[w],walking}));
 if(S.trip){const p=tripShare(),{from,xy,who}=S.trip;return spot([from[0]+(xy[0]-from[0])*p,from[1]+(xy[1]-from[1])*p],who,p<1)}
 return S.at?spot(S.at.xy,S.at.who,false):[];
}
function answerRoad(i,j){
 const t=S.trip,e=t&&t.ev[i];if(!e||e.done!=null||tripShare()<e.at)return;
 const m=ROAD.find(x=>x.id===e.id),c=m&&m.c[j];if(!c)return;
 const r=c[2]||{},got=[];
 e.done=j;
 if(r.g){earn(r.g);got.push('+'+r.g+' gold');sfx('coin')}else sfx('tap');
 if(r.p&&!t.back){S.prep[t.ch]=(S.prep[t.ch]||0)+r.p;got.push('+'+r.p+' on choices in this chapter')}
 else if(r.p){earn(1);got.push('+1 gold')}
 if(r.see){const p=PLACES.find(x=>r.see.includes(x.id)&&placeState(x)!=='known');if(p){see(p.id);got.push(p.n+' added to your map')}else{earn(1);got.push('+1 gold')}}
 e.got=got.join(' · ');save();
}
function roadCards(){
 const t=S.trip;if(!t)return'';
 const share=tripShare();
 return t.ev.map((e,i)=>{
  if(share<e.at)return'';
  const m=ROAD.find(x=>x.id===e.id);if(!m)return'';
  return `<div class="card story"><div class="chap">On the road</div><p>${spoken(m.t)}</p>${e.done==null?m.c.map((c,j)=>`<button class="choice" data-j="road" data-i="${i}" data-n="${j}"><span>${c[0]}</span></button>`).join(''):`<div class="dim">You chose: ${m.c[e.done][0]}</div><p>${spoken(m.c[e.done][1])}</p>${e.got?`<div>${tag('o2',e.got)}</div>`:''}`}</div>`;
 }).reverse().join('');
}
const tripBar=()=>`<div class="track"><i data-from="${S.trip.t0}" data-to="${S.trip.t1}" style="width:${tripShare()*100}%"></i></div>`;
const mapButton=()=>'<button data-j="map">Watch on the map</button>';
function journeyCard(){
 if(atStop())return stopCards();
 const t=S.trip,ch=chapterById(t.ch),there=Date.now()>=t.t1,others=t.who.filter(w=>w!=='hero').map(w=>NAMES[w]);
 return `<div class="card story" id="scene"><div class="chap">${ch.side?ch.book||'A quieter tale':chapterNo(ch)}<b>${ch.n}</b></div><img class="scene" src="${sceneArt('road')}" alt="">
 <p>${there?`You have reached ${t.name}.`:`You are on the road to ${t.name}${others.length?', with '+joinNames(others):''}.`}</p>
 ${there?'':`<div class="dim"><span data-until="${t.t1}">${left(t.t1)}</span> to go. Quests wait until you are back, and nothing here can be lost by being late.</div>`}${tripBar()}
 ${there?'<button class="main" data-j="arrive">See what is waiting</button>':mapButton()}</div>${roadCards()}`;
}
function homeCard(){
 const t=S.trip;if(!t||!t.back)return'';
 return `<div class="card event"><b>Walking home</b><div class="dim"><span data-until="${t.t1}">${left(t.t1)}</span> until you are back at your fire.</div>${tripBar()}${mapButton()}</div>${roadCards()}`;
}
// the card before a chapter that leaves camp
function setOutCard(c){
 const def=tripDef(c,c.start),waits=tripWaits(def),others=tripParty(def).filter(w=>w!=='hero').map(w=>NAMES[w]);
 return `<p>${def.why}</p>${expOf(def)?musterRows(def):''}<div class="dim">About ${tripTime(def.h)} each way${expOf(def)?', plus your stops':''}${others.length?'. '+joinNames(others)+' will walk with you':''}.</div>
 ${waits.length?`<div class="need"><div class="grow">Waiting for ${joinNames(waits.map(w=>w==='hero'?'you':NAMES[w]))} to get back from a quest.</div><button data-p="sub" data-id="quests">See</button></div>`:''}
 <button class="main" data-p="begin" data-id="${c.id}" ${waits.length?'disabled':''}>Set out</button>`;
}
const tripTime=h=>h<1?Math.round(h*60)+' minutes':h+' hour'+(h===1?'':'s');
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-j]');if(!b)return;
 const {j,i,n}=b.dataset;
 if(j==='road')answerRoad(+i,+n);
 else if(j==='stop')takeStop(+n);
 else if(j==='push'){pushOn();render();scrollTo(0,0);return}
 else if(j==='turn'){ask('Turn back and walk home? You keep what you have found.',()=>{turnBack();render();scrollTo(0,0)});return}
 else if(j==='who'){S.muster[i]=!S.muster[i];save()}
 else if(j==='buy'){const x=SUPPLIES[i];if(gold()>=x.c){S.spent=(Number(S.spent)||0)+x.c;S.supplies[i]=(S.supplies[i]||0)+1;sfx('coin');save()}}
 else if(j==='pack'){const p=packed();S.pack=p.includes(i)?p.filter(x=>x!==i):[...p,i].slice(0,packRoom());save()}
 else if(j==='arrive'){arrive();render();scrollTo(0,0);return}
 else if(j==='map'){
  const a=journeyTravellers()[0];tab='town';render();
  if(a){map={x:a.x-200,y:a.y-150,w:400};panned(0,0)}
  $('#map').scrollIntoView({block:'center'});return;
 }
 render();
});
// redraw when you arrive, get home or reach something on the road
let tripSeen='';
setInterval(()=>{
 if(document.hidden||!S.trip)return;
 const now=[S.trip.t0,Date.now()>=S.trip.t1,S.trip.ev.filter(e=>tripShare()>=e.at).length].join();
 if(tripSeen&&now!==tripSeen&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))render();
 tripSeen=now;
},1000);
