// SPOILERS. How your people arrived, the story so far in plain words, and who and what you know.
// Loaded after exp.js.
CHAPTERS.push(
{id:'a1',n:'The Woman with the Bow',side:true,when:()=>K()&&!S.st.done.c4,hint:'Somewhere for a hunter to live.',start:'a',nodes:{
 a:{t:()=>['The lodge has hardly got its roof on when you find a woman sitting on the step, oiling a bow, as if she had been waiting for somebody to build it.','“Kestra Vane,” she says. “I hunt. I don’t talk much. You’ll want to know that before you say yes.”'],
  c:[{l:'“What brings you out here?”',to:'why'},{l:'“What do you hunt?”',to:'hunt'}]},
 why:{t:()=>['She thinks about it for longer than the question deserves. “I grew up in this forest,” she says. “There’s a gully west of here that I keep an eye on. This is closer to it than where I was.” You ask what is in the gully. “Nothing,” says Kestra. She draws her thumb along the bowstring. “That’s how I know there’s something wrong with it.”'],c:[{l:'Show her where the firewood is',to:'end'}]},
 hunt:{t:()=>['“Deer,” says Kestra. Then, after a while: “There’s a gully west of here where nothing lives. No deer. No birds. I go and look at it, most weeks.” You ask her what she expects to see. “One day,” she says, “something’s going to come up out of it. I’d like to be there.”'],c:[{l:'Show her where the firewood is',to:'end'}]},
 end:{end:true,t:()=>['She nods, goes in and hangs up her coat. The next time you look there is meat on the rack, and every snare in the camp has been reset properly, and she has not said a word about either.'],sum:()=>'Kestra Vane, a hunter, took the lodge.'}}},
{id:'a2',n:'The Man Who Labels Everything',side:true,when:()=>O()&&!S.st.done.c7,hint:'Somewhere for a healer to work.',start:'a',nodes:{
 a:{t:()=>['You remember how he came. A man walked up the path pulling a handcart full of jars, every one of them labelled twice. He stopped outside the new herb hut. He did not look at the hut. He looked at your fire, and at the ground under it, and let out a long breath.','“Orrin Ashby,” he said. “I am a healer. I heard that somebody had lit a fire by the great oak again.”'],
  c:[{l:'“Again?”',to:'note'},{l:'Help him unload the jars',to:'jars'}]},
 note:{t:()=>['“Did I say again?” said Orrin. “How odd of me.” He dropped a jar, caught it and became very busy with a broom.','He knew which corner of the hut would leak before it had ever rained on it. He knew the short way to the spring. You had not told him where the spring was.'],c:[{l:'Make him welcome',to:'end'}]},
 jars:{t:()=>['Feverleaf. Willow bark. Nine kinds of moss. At the bottom of the last crate was a tin of white paint, and a brush worn down almost to the wood.','“For the shelves,” said Orrin, and took it out of your hands. He has never painted the shelves. You saw that same white not long ago, on the bark of the oak.'],c:[{l:'Make him welcome',to:'end'}]},
 end:{end:true,t:()=>['He is exact, cheerful and a very good healer. He mended a cut on your arm that you had forgotten you had. You were glad of him from the first.','But he has set his bed so that it faces your fire, and not the door. You have noticed that he counts under his breath whenever the ground ticks.'],sum:()=>'Orrin Ashby, a healer, took the herb hut. He seems to know this place.'}}}
);
Object.assign(SCENE_OF,{a1:'wood',a2:'hearth'});

// ---------- the story so far ----------
const RECAP={
c1:()=>'You came up the river after three harvests fell to ash, and camped in the Mossdeep, an old forest that people are afraid of. Under your fire is a stone from the dead empire of Vhal, with a name cut out of it. It is hot, and something underneath it knocked.',
c2:()=>'A peddler called Pip Marrowby drove up a road that nobody uses. He told you about the Tithe, the old Vhal magic. You pay for it with pieces of your soul, and your shadow goes pale. Somebody who has paid with all of it is called hollow, and still walks about.'+(F('letters')?' In his cart was a letter from people who have been watching your fire.':''),
c3:()=>({orrin:'You gave the stone to Orrin, the healer. There was already a drawing of it in his notebook, and he lied to you about it.',sold:'You sold the stone to a boatman with a lantern on his cuff. Whatever was under it only came closer.',buried:'You buried the stone with the words for the dead, and a child came out of the trees. Sefa is one of the forest people, and the roots tell her things.',kept:'The stone would not leave you, or you would not leave it. It stayed in your camp.'}[F('stone')]||'You had to decide what to do about the stone.')+' Then you heard an axe in the forest, one that never stopped to rest.',
c4:()=>'Another grandmother tree had been felled, and a second stone dug out from under her, by people with grey badges and a hollow man who did not tire. They are called Gleaners. They mean to open a door and bring back the dead, and they think that the name on the stones is the key.',
c5:()=>'Ghosts of the Quiet came to your camp and called for you by name. They come from Lantern Fen, where lamps are burned to keep them at peace. Somebody had blown out every lamp at once, and sent them to you.',
c6:()=>'Grandmother Oak let you ask her for one thing. She does two jobs. She keeps the souls of the forest’s dead, and she holds something shut, far down under your fire. Somebody has always lived beside her and painted her white mark, and now it is you.',
c7:()=>'At the bottom of the Hollow Stair, right underneath your own fire, is a great iron door with something knocking on the other side. Ever since the Quiet a keeper has lived above it and kept it shut. The last one died forty years ago, and the land has been going bad ever since. The blank space in the ring of names is for you.'+(F('tam')?' On the way down Kestra told you about her little brother, Tam, who went down there and never came up.':''),
c8:()=>'A true name that nobody guards writes itself back into the keeper’s stone. '+({you:'You read it.',refused:'You would not read it, though half of it came to you anyway.',orrin:'Orrin read it so that you would not have to. He had carried it before.'}[F('name')]||'It could be read at last.')+' The thing behind the door is wide awake now. What it eats is souls.',
c9:()=>'It reached up into your camp, and people’s shadows began to fade. You stopped it, and the door held.'+(F('paid')?' You paid for that with a great piece of your own soul.':'')+(S.dead.kestra?' It cost you Kestra.':'')+' Now everyone knows what is under your fire.',
c10:()=>'Somebody had to swear the keeper’s oath, and take the name out of the stone. '+({you:'You did it yourself.',oak:'You gave it to Grandmother Oak.',orrin:'Orrin did it, and took the name to his grave.',skarn:'The Skarn split it between forty singers, one sound each.',queen:'You wrote it down and sold it to the Queen of Ilvane.'}[F('keeper')]||'')+' The door boomed shut. Far away in a black tower Ysolt, the last empress of Vhal, turned her head.',
d1:()=>'Queen Seraphe came to you herself. Her son died of a fever in the autumn, at six years old. The Gleaners have told her that they can bring him back through the door, and she is paying them.',
d2:()=>(F('metHesper')?'You met Mother Hesper, who leads the Gleaners. She has a kind face and cold hands. Her people pay pieces of their souls, week by week, to open the door, and she told you that there is more than one way to open it.':'The Gleaners have a leader who calls herself the Mother of Lamps. She says that nobody is ever gone.'),
d3:()=>'In Lantern Fen a lamp had lit itself with your name on it. It means that something has asked for your soul. In a drowned chapel you saw Hesper’s people pouring souls down a grating. She had a list of what she had promised people, and the queen’s boy was on it months before he died.',
d4:()=>'There is another door, under the palace at Ilvane. The queen has been writing her son’s name on it, over and over, in chalk that glows. You found a little brown bottle on the cellar step, and it did not smell like medicine. She would not believe you.',
d5:()=>'You came by a book that teaches the Tithe, and a cold fire on a great tree gave you a reason to open it.'+(F('caster')?' You used it, and you paid.':' You saved the tree without it.'),
d6:()=>'Brannoc, a singer thrown out by the Skarn, came to stay. His people’s oldest song has a name for the thing behind the door: the Devourer. It is older than the mountains, and it eats souls. The forest people shut it under the roots before there were kings.',
d7:()=>'Sefa showed you the truth with three bowls of water. The Tithe is a mouth. Every spell that was ever paid for fed the Devourer. There are no dead waiting behind the door, because it has eaten them, and the Gleaners have been feeding it all along.',
d8:()=>'In the dead capital, full of hollow people who have not moved for three hundred years, you learned that Orrin was the empire’s first tithemaster. You also found the order that cut the name out of the stones. It is a girl’s name, and her own mother signed the order: the Empress Ysolt.',
d9:()=>'Ysolt tried to bring back her dead daughter, and gave the Devourer the girl’s name. That is how it got out. To stop it she paid it every soul in the empire, and that was the Quiet. Hesper had found out that any name will do, if somebody loves it enough. She poisoned the queen’s son to make a new one. You stopped it on the river, just in time.'+(F('queenMourns')?' Seraphe refused it to its face.':''),
d10:()=>'Ysolt came to your fire and asked for the name, and did not get it. She has gone to the fen to light a lamp for her daughter. Nobody is sitting in the iron chair now, and it was from there that every door in the land was held shut. Something has begun to knock.'};
const lastTime=c=>{const i=MAIN.indexOf(c),p=i>0&&MAIN[i-1];return p&&S.st.done[p.id]&&RECAP[p.id]?`<div class="last"><b>Last time</b> ${esc(RECAP[p.id]())}</div>`:''};

// ---------- who and what you know: it grows, and entries change as you learn more ----------
const KNOWN=()=>{
 const d=id=>!!S.st.done[id],out=[],add=(ok,n,t)=>{if(ok)out.push([n,t])};
 add(1,'Vhal','The empire that used to rule everything from the mountains to the sea, with its sorcerers and its legions. Its sign is a closed eye above a sheaf of wheat. It ended three hundred and twelve years ago.');
 add(1,'The Quiet',d('d9')?'The night that Vhal died. The Empress Ysolt paid every soul in her empire to stop the Devourer.':d('c2')?'The night that Vhal died. Something took the soul out of everyone in the empire. Nobody knows what, or why.':'The night that Vhal died. There was no war and no plague, and nobody alive can say what did it.');
 add(1,'Grandmother Oak',d('c6')?'The great tree beside your camp. She keeps the souls of the forest’s dead, and she holds the door shut. It was she who called you here.':'The great tree beside your camp. A white mark on her bark means that she must never be cut down.');
 add(1,'The stone',d('d8')?'One of many, set over the doors. The full line was: KEEP NOT HER NAME, THOUGH HER MOTHER ASK IT.':d('c8')?'The lid over the door. It carries a name that must never be said aloud. If nobody guards the name, it writes itself back.':d('c4')?'There is more than one. Each has a name cut out of it, and a great tree growing on top.':'It was under your first fire. Somebody cut a name out of it with great care. It is hot.');
 add(d('c2'),'The Tithe',d('d7')?'Vhal’s magic. You pay with a piece of your soul. What nobody knew is that it is a mouth: every piece goes down to the Devourer, and is eaten.':'Vhal’s magic. You give up a piece of your soul for good, and get something for it: light, fire, a wound that closes. Each time, your shadow goes paler.');
 add(d('c2'),'The hollow',d('d8')?'People with no soul left. They walk, and dig, and carry, and nobody is home. The dead capital is full of them.':'People with no soul left. They have no shadow. They still walk about, but there is nobody home.');
 add(d('c4'),'The Gleaners',d('d7')?'They pay with their own souls to open the door and bring back the dead. There are no dead behind it. Their badge is a hand holding a lamp.':'People who mean to open a door and bring back the dead. They want the name on the stones. Their badge is a hand holding a lamp.');
 add(d('c7'),'The door','At the bottom of the Hollow Stair, straight down from your fire. Black iron, with no handle.'+(d('d4')?' It is not the only one. There is another under the palace at Ilvane.':''));
 add(d('c7'),'Keepers','There has been one here ever since the Quiet: somebody who lives beside the oak, keeps a fire on the stone and keeps the door shut. The last was a soldier, who died forty years ago. You are the next.');
 add(d('c8'),d('d6')?'The Devourer':'The thing behind the door',d('d9')?'It eats souls, and it is older than the mountains. It can only come through a door if it is called by name. Ysolt gave it her daughter’s. Any name will do, if somebody loves it enough.':d('d7')?'It eats souls. It is older than the mountains, and the Tithe has been feeding it all along.':d('d6')?'It eats souls. It is older than the mountains, and the forest people shut it under the roots before there were kings.':'It eats souls. It is awake.');
 add(d('c5')||d('d3'),'Lantern Fen','A marsh downriver, where the ghosts of the Quiet drift. The fen folk burn a lamp for each one, so that it stays at peace.');
 add(F('skarn')||d('d6')||F('keeper')==='skarn','The Skarn','Mountain people who write nothing down. Forty singers carry everything they know, and can sing a ward that keeps things out.');
 add(d('c2'),'Pip Marrowby',d('s7')?'A peddler with a mule called Duchess. He tried to buy back his wife Nell’s soul with his own.':d('s3')?'A peddler with a mule called Duchess. He works for the Gleaners because they have his wife Nell’s soul in a jar.':'A peddler with a mule called Duchess. He knows more about your stone than he says.');
 add(F('sefa'),'Sefa','A child of the Hollin, the forest’s own people. The roots go everywhere, and they tell her what they hear.');
 add(d('a1')||(B('lodge')&&d('c4'))||(B('lodge')&&K()),'Kestra Vane',S.dead.kestra?'The hunter who took the lodge. She went down the Hollow Stair and did not come back.':'The hunter who took the lodge. She grew up in this forest, and she has been watching the western gully for years.'+(F('tam')?' Her little brother, Tam, went down the stair there and never came up.':''));
 add(B('herbs'),'Orrin Ashby',(d('d8')?'He was the first tithemaster of Vhal, who collected souls for the empress. She bound him to guard the name, and he has lived for more than three hundred years.':'Your healer. He is exact and cheerful, he knows this place better than he should, and he is a very bad liar.')+(S.dead.orrin||F('keeper')==='orrin'?' He took the name to his grave, under the oak.':''));
 add(d('c10'),'Queen Seraphe',d('d9')?'Queen of Ilvane. Hesper poisoned her son, so that the queen would call him back and open a door.':'Queen of Ilvane, across the water. Her son died in the autumn, and the Gleaners have promised him back to her.');
 add(F('metHesper')||d('d3'),'Mother Hesper',d('d9')?(F('queenMourns')?'She led the Gleaners. She is in chains at Ilvane.':F('bargeBurned')?'She led the Gleaners. At the end she saw what she had been feeding, and burned with it.':'She led the Gleaners. She went into the river, and nobody saw her come up.'):'She leads the Gleaners. She has flour on her sleeves and the kindest face you ever saw.');
 add(F('brannoc'),'Brannoc',S.dead.brannoc?'A Skarn singer. He walked into the river, singing, and took the Devourer down with him.':'A Skarn singer, thrown out for singing the truth. He never forgets anything.'+(d('s5')?' One of his mothers was struck out of his people’s song.':''));
 add(d('c10'),'Ysolt',d('d10')?'The last empress of Vhal. She came down from her tower, asked for the name, and has gone to mourn her daughter in the fen.':d('d9')?'The last empress of Vhal. She sits in an iron chair in a black tower, and holds every door in the land shut at once.':d('d8')?'The last empress of Vhal. She had her own daughter’s name cut out of every stone, and ordered that nobody should give it back to her, even if she asked.':'The last empress of Vhal. She is still alive, in a black tower in the north-east, and has not moved since the Quiet.');
 return out;
};
const bookFolds=()=>{
 const past=MAIN.filter(c=>S.st.done[c.id]&&RECAP[c.id]),known=KNOWN();
 return (past.length?fold('sofar','The story so far',`<div class="story">${past.map(c=>`<p>${esc(RECAP[c.id]())}</p>`).join('')}</div>`):'')
 +fold('known','Who and what you know · '+known.length,known.map(([n,t])=>`<div class="entry"><b>${esc(n)}</b><div class="dim">${esc(t)}</div></div>`).join(''));
};

// ---------- the tale was retold (January 2027) ----------
// Journal lines are kept as text, so older ones are written again from the same choices.
const OLD_NAMES={'The Forgetting':'c9','Things That Have Not Happened':'s4','A Sewing Room':'s6'};
function retell(){
 if(!S.retold)return;
 S.st.log=S.st.log.map(([n,t])=>{
  const c=CHAPTERS.find(x=>x.n===n)||CHAPTERS.find(x=>x.id===OLD_NAMES[n]),e=c&&Object.values(c.nodes).find(x=>x.end);
  let s='';try{s=e?e.sum():''}catch(_){}
  return c?[c.n,s||t]:[n,t];
 });
 S.retold=false;S.retoldNote=Object.keys(S.st.done).length>0||!!S.st.cur;save();
}
function retoldCard(){
 if(!S.retoldNote)return'';
 const past=MAIN.filter(c=>S.st.done[c.id]&&RECAP[c.id]);
 return `<div class="card story"><div class="chap">Your book<b>The tale has been retold</b></div><p>The story has been rewritten. Every choice you made still counts, and you are exactly where you were, but some of what you read before happened differently. This is how it goes now.</p>
 <p>${PROLOGUE[PROLOGUE.length-2]}</p>${past.map(c=>`<p>${esc(RECAP[c.id]())}</p>`).join('')}<div class="dim">You can read this again any time under Your book.</div><button class="main" data-p="retold">Carry on</button></div>`;
}
