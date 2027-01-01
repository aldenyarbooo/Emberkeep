// SPOILERS. How your people arrived, the story so far in plain words, and who and what you know.
// Loaded after exp.js, so the closing lines of a scene stay last whatever else has been added to it.
(()=>{
const tail=(at,t)=>{const [c,n]=at.split('.'),node=CHAPTERS.find(x=>x.id===c).nodes[n],base=node.t;node.t=()=>[...base(),...t()]};
tail('c4.a',()=>[K()&&'Kestra Vane came with you. She is the hunter who took the lodge, a woman of few words, and you have never seen anything upset her. She has stopped breathing. “You don’t do that,” she whispers. “Not starving. Not freezing. You don’t.”']);
tail('c5.a',()=>['The river folk have a saying about this, which you had taken for a nursery rhyme. If the dark calls you, do not answer. If you answer, it will know the road. You think of the stone, growing warmer every day, and of your feeling that something had noticed you. It seems that it would like to know who you are.']);
tail('c7.a',()=>['Everything that has happened since you came here points down these stairs: the warm ground, the voices, the people digging for a door. You should not go alone. You can.']);
tail('c7.door',()=>['So this is what a keeper is. Somebody has always lived up there beside the oak, and kept a fire on the stone, and kept this door shut. When one died, the name was struck out and another was called. This one died waiting, and for forty years nobody came. The empty space is for you.']);
tail('c8.a',()=>['You could read the name now, if you let yourself. You know enough to be afraid of it. It is what opens the door. That is why the Gleaners want it. It is why an empire cut it out of every stone it owned, and why so many people sat on top of this one, all their lives, so that nobody would ever say it again.',
 'It is very hard to look at a word and not read it.']);
tail('c9.a',()=>['It has to be stopped tonight.']);
tail('d4.cellar',()=>['The queen is there in her shift, with chalk on her fingers. Half the ring is covered in fresh writing: one short word, again and again, scratched out as fast as she can write it. It is a name, and it will not stay.']);
tail('d7.mouth',()=>['So the Gleaners have it backwards. There is nothing behind that door to give back. It has all been eaten. Every time Hesper’s people use the Tithe to go looking for what they have lost, they are feeding the thing that took it.']);
tail('d8.a',()=>['You find the Tithe House, where the empire’s memories were counted in. Inside hang black robes on numbered pegs. Every name plate has been chiselled blank but one. Somebody wanted this one remembered. ORRIN ASHBY, FIRST TITHEMASTER.',
 O()?'It is the name of the man who mixes your salves.':F('keeper')==='orrin'?'You have that man’s notebooks on a shelf at home.':false]);
tail('d8.desk',()=>['Her. It was a girl. And the order is signed by the mother herself: YSOLT, EMPRESS.',
 'You read it until you understand it. She was giving an order about herself. She knew that one day she would want that name back so badly that she would come and ask for it, and she wanted there to be somebody in the world who would say no.']);
tail('d9.truth',()=>[F('pipLost')?'A grey bird finds you even here. “THE QUEEN WORKS TONIGHT.” It is not a hand you know. Under it: “A peddler said you would want to be told. He could not say why.”':'A grey bird finds you even here. “THE QUEEN WORKS TONIGHT,” writes Pip. The letters stagger.',
 F('pipSaved')&&!F('pipLost')&&'At the bottom, in smaller letters: “News is extra. Not this one.”',
 'A fever in the house. A little brown bottle on a cellar step. SERAPHE, a boy. You are running before you have finished the thought.']);
tail('d9.barge',()=>['You shout to Hesper to tell her. Hesper does not even look ashamed. “She came to me in the autumn,” she says. “He’d been dead four days. She asked me to make it stop hurting, and so I did. I took all of him, every bit, out of every head in that palace. She didn’t want to know that she’d asked. They never do.” She smiles at the queen with real love. “And now she’d like him back. I only help.”',
 'Seraphe has turned round. It was never something that was done to her. She did it. Whatever you do next, she is going to have to live on afterwards, knowing that.']);
tail('d9.grieve',()=>['Seraphe listens with her whole body. Then she picks up the shoe and holds it to her chest. “I had a son,” she says, “and he died. And I gave him away, because I could not stand it.” She makes herself say it a second time. The water lies down. It is the bravest thing you have ever seen.',
 'She cries then, properly, as a person cries for someone who is gone. It hurts her very much. Nothing comes to take it away from her, and she does not ask anything to.']);
tail('d10.a',()=>[F('forgiven')&&O()?'Orrin gets to his feet and cannot speak.':false,
 'KEEP NOT HER NAME, THOUGH HER MOTHER ASK IT. She had that carved in stone three hundred and twelve years ago. She carved it for tonight.']);
const label=(at,i,l)=>{const [c,n]=at.split('.'),x=CHAPTERS.find(k=>k.id===c).nodes[n].c[i];if(x)x.l=l};
label('c9.a',2,'Pay the Tithe yourself: your memories, and leave the others theirs');
label('c4.a',3,'Stay hidden and follow them when they leave');
label('d9.barge',0,'Tell her what Ysolt wrote on the yellow room’s wall');
})();
CHAPTERS.push(
{id:'a1',n:'The Woman with the Bow',side:true,when:()=>K()&&!S.st.done.c4,hint:'Somewhere for a hunter to live.',start:'a',nodes:{
 a:{t:()=>['The lodge had not been finished a day when there was a woman sitting on its step, oiling a bow, as if she had been waiting for somebody to build it.','“Kestra Vane,” she says. “I hunt. I don’t talk much. You’ll want to know that before you say yes.”'],
  c:[{l:'“What brings you out here?”',to:'why'},{l:'“What do you hunt?”',to:'hunt'}]},
 why:{t:()=>['She thinks about it for longer than the question deserves. “I grew up in this forest,” she says. “I always meant to leave. I had a reason for staying near the western gully.” She frowns at the bowstring. “I’ve forgotten what it was. It can’t have been important.”'],c:[{l:'Show her where the firewood is',to:'end'}]},
 hunt:{t:()=>['“Deer,” says Kestra. Then, after a while: “There’s a gully west of here where nothing lives. No deer. No birds. I walk over and look at it, most weeks.” She frowns at the bowstring. “I couldn’t tell you why.”'],c:[{l:'Show her where the firewood is',to:'end'}]},
 end:{end:true,t:()=>['She nods, goes in and hangs up her coat. By morning there is meat on the rack, and every snare in the camp has been reset properly, and she has not said a word about either.'],sum:()=>'Kestra Vane, a hunter, took the lodge.'}}},
{id:'a2',n:'The Man Who Labels Everything',side:true,when:()=>O()&&!S.st.done.c7,hint:'Somewhere for a healer to work.',start:'a',nodes:{
 a:{t:()=>['You remember how he came. A man walked up the path pulling a handcart full of jars, every one of them labelled twice. He stopped outside the new herb hut, took out a notebook and checked something in it. “Yes,” he said, pleased. “This is the place.”','“Orrin Ashby. I am a healer.” He asked your name, wrote it down and read it back to you, to be sure that he had it right.'],
  c:[{l:'“You were looking for us?”',to:'note'},{l:'Help him unload the jars',to:'jars'}]},
 note:{t:()=>['He showed you the page, in his own neat hand. GO TO THE GREAT OAK. SOMEBODY WILL HAVE LIT A FIRE. BE USEFUL TO THEM.','“I leave myself notes,” Orrin explained. “My memory is not what it was. I don’t recall writing this one, but I find that I am generally right.”'],c:[{l:'Make him welcome',to:'end'}]},
 jars:{t:()=>['Feverleaf. Willow bark. Nine kinds of moss. Under the last crate you found a page that had slipped out of his notebook, in the same neat hand as the labels. GO TO THE GREAT OAK. SOMEBODY WILL HAVE LIT A FIRE. BE USEFUL TO THEM.','“Ah, thank you,” said Orrin, tucking it away. “I leave myself notes. My memory is not what it was. I don’t recall writing that one, but I find that I am generally right.”'],c:[{l:'Make him welcome',to:'end'}]},
 end:{end:true,t:()=>['He is gentle, exact and cheerful, and by that evening he had mended a cut that you had forgotten you had. You were glad of him from the first.','It was only as you were falling asleep that you wondered how old the note was. The ink had gone quite brown.'],sum:()=>'Orrin Ashby, a healer, took the herb hut. A note in his own hand had told him to come.'}}}
);
Object.assign(SCENE_OF,{a1:'snow',a2:'hearth'});

// ---------- the story so far ----------
const RECAP={
c1:()=>'You came up the river after three failed harvests and camped in the Mossdeep, an old forest where nobody lives. Under your first fire was a stone from the dead empire of Vhal, with a name cut out of it. It was warm.',
c2:()=>'A peddler called Pip Marrowby drove up a road that nobody uses. He told you about the Tithe, the old Vhal magic that is paid for with memories, and he warned you not to let anyone dig.'+(F('letters')?' In his cart was a letter saying that the oak had “called a new one”. It was written before you left home.':''),
c3:()=>({orrin:'You gave the stone to Orrin, the healer. There was already a drawing of it in his notebook, and he could not remember making it.',sold:'You sold the stone to a boatman with a lantern on his cuff. The ground under your fire stayed warm without it.',buried:'You buried the stone with respect, and a child came out of the trees. Sefa is one of the forest people, and she remembers things that have not happened yet.',kept:'The stone would not leave you, or you would not leave it. It stayed in your camp.'}[F('stone')]||'You had to decide what to do about the stone.')+' That night somebody was cutting down an old tree in the dark.',
c4:()=>'Another grandmother tree had been felled, and a second stone dug out from under her. The people who did it are called Gleaners. They collect lost memories, and they believe that the name on the stones will open a door.',
c5:()=>'People who were forgotten in the Quiet came to your camp by night and called for you by name. The lamps that kept them at rest, down in Lantern Fen, had all been blown out at once.',
c6:()=>'Grandmother Oak let you ask her one thing. The Tithe takes memories and eats them. The oak keeps the ones she is given. Somebody has always camped beside her and painted her white mark, and it seems that now it is you.',
c7:()=>'At the bottom of the Hollow Stair, right underneath your own fire, is the door. Ever since the Quiet a keeper has lived above it and kept it shut. The last one died about forty years ago. The blank space in the ring of names is for you.'+(F('tam')?' On the way down, Kestra remembered that she once had a little brother, Tam.':''),
c8:()=>({you:'You read the name on the stone.',refused:'You refused to read the name on the stone, and heard half of it anyway.',orrin:'Orrin read the name on the stone so that you would not have to.'}[F('name')]||'The name on the stone could be read at last.')+' It woke the thing behind the door. It is hungry, and what it eats is memory.',
c9:()=>'The whole camp began to forget. You stopped it for one night, and the door held.'+(F('paid')?' You paid for that with memories of your own.':'')+(S.dead.kestra?' It cost you Kestra.':'')+' Now everyone knows what is under your fire.',
c10:()=>'Somebody had to hold the name and never say it. '+({you:'You took that on yourself, a day at a time.',oak:'You gave it to Grandmother Oak.',orrin:'Orrin took it, and it was the last thing he did.',skarn:'The Skarn split it between forty singers, one sound each.',queen:'You sold it to the Queen of Ilvane.'}[F('keeper')]||'')+' Far away, Ysolt, the last empress of Vhal, noticed.',
d1:()=>'Queen Seraphe came to you herself, carrying a child’s shoe. She is sure that she had a son. Nobody can remember him, and neither can she.',
d2:()=>(F('metHesper')?'You met Mother Hesper, who leads the Gleaners. She is kind to everyone. She takes away memories that hurt, and she means to open the door to get back the ones that were lost.':'The Gleaners have a leader who calls herself the Mother of Lamps. She says that nothing is ever lost, and that she knows where it goes.'),
d3:()=>'In Lantern Fen a lamp had lit itself for your mother, because you are losing hold of her. Each time the Tithe is used, more people are forgotten. Hesper had a long list there, and on it was: SERAPHE, a boy.',
d4:()=>'There is another door, under the palace at Ilvane, and the queen has been trying to write her son’s name on it. There had been a fever in the house in the autumn. Nobody could say who had it.',
d5:()=>'You came by a book that teaches the Tithe, and a burning tree gave you a reason to open it.'+(F('caster')?' You used it, and it took something from you.':' You saved the tree without it.'),
d6:()=>'Brannoc, a singer thrown out by the Skarn, came to stay. His people’s oldest song says that the thing behind the door grows when it is fed.',
d7:()=>'Sefa showed you the truth with three bowls of water. The Tithe is a mouth. Every memory anyone ever paid went down to the thing behind the door, and it ate them. The Gleaners have been feeding it without knowing.',
d8:()=>'In the dead capital you learned that Orrin was the empire’s first tithemaster, kept alive for three hundred years to guard the last copy of the name. It was a girl’s name. The order to destroy it was signed by her own mother, the Empress Ysolt.',
d9:()=>'Ysolt had used the Tithe to bring back her dead daughter. What came was the thing behind the door, with the girl’s face. To shut it out again she made the whole world forget the name, and that was the Quiet. Queen Seraphe almost did the same. Her son had died of a fever, and she had asked Hesper to take the memory of him away.'+(F('queenMourns')?' In the end she chose to grieve for him.':''),
d10:()=>'Ysolt came to your fire and asked for the name, and did not get it. She has gone to the fen to mourn her daughter. Nobody is sitting in her tower now, and it was from there that all the doors were held shut.'};
const lastTime=c=>{const i=MAIN.indexOf(c),p=i>0&&MAIN[i-1];return p&&S.st.done[p.id]&&RECAP[p.id]?`<div class="last"><b>Last time</b> ${esc(RECAP[p.id]())}</div>`:''};

// ---------- who and what you know: it grows, and entries change as you learn more ----------
const KNOWN=()=>{
 const d=id=>!!S.st.done[id],out=[],add=(ok,n,t)=>{if(ok)out.push([n,t])};
 add(1,'Vhal','The empire that used to rule everything from the mountains to the sea. Its sign is a closed eye above a sheaf of wheat. It ended three hundred and twelve years ago.');
 add(1,'The Quiet',d('d9')?'The night Vhal ended. The Empress Ysolt made everyone forget one name, and it cost nearly every memory in the empire.':d('c5')?'The night Vhal ended. Nobody was killed. People forgot their trades, then their names, then how to live. Nobody knows why it happened.':'The night Vhal stopped. There was no war and no plague, and nobody alive can say what caused it.');
 add(1,'Grandmother Oak',d('c6')?'The great tree beside your camp. She keeps every memory she is given, and can lend them back. It was she who called you here.':'The great tree beside your camp. A white mark on her bark means that she must never be cut down.');
 add(1,'The stone',d('d8')?'One of many, set over the doors. The full line was: KEEP NOT HER NAME, THOUGH HER MOTHER ASK IT.':d('c7')?'The lid over the door. It carries a name that must never be said aloud.':d('c4')?'There is more than one. Each has the same name cut out of it, and a great tree growing on top.':'It was under your first fire. Somebody cut a name out of it with great care, and it is warm.');
 add(d('c2'),'The Tithe',d('d7')?'Vhal’s magic. You pay with a memory. What nobody knew is that it is a mouth: every memory paid goes down to the thing behind the door, and is eaten.':'Vhal’s magic. You give up a memory for good, and get something for it: light, heat, a wound that closes.');
 add(d('c4'),'The Gleaners',d('d7')?'They collect lost memories and want to open the door to get everyone’s back. There is nothing behind it to get back. Their badge is a hand holding a lamp.':'People who collect lost memories and promise to return them. They want the name, to open a door. Their badge is a hand holding a lamp.');
 add(d('c7'),'The door','At the bottom of the Hollow Stair, straight down from your fire.'+(d('d4')?' It is not the only one. There is another under the palace at Ilvane.':''));
 add(d('c7'),'Keepers','There has been one here ever since the Quiet: somebody who lives beside the oak, keeps a fire on the stone and keeps the door shut. You are the new one.');
 add(d('c8'),'The thing behind the door',d('d9')?'It grew for two hundred years on the memories Vhal paid. Then Ysolt gave it her dead daughter’s face and name, and that is how it can get out.':d('d7')?'It eats memories, and the Tithe has been feeding it all along.':'It eats memories. It wakes when somebody thinks of its name.');
 add(d('c5')||d('d3'),'Lantern Fen','A marsh downriver, where a lamp is lit for everyone who has been forgotten, so that they have a light to stay beside.');
 add(F('singer')||F('skarn')||d('d6'),'The Skarn','Mountain people who write nothing down. Forty singers carry everything they know.');
 add(d('c2'),'Pip Marrowby',d('s3')?'A peddler with a mule called Duchess. He worked for the Gleaners because they promised him his wife back. He cannot remember her.':'A peddler with a mule called Duchess. He knows more about your stone than he says.');
 add(F('sefa'),'Sefa','A child of the Hollin, the forest’s own people. She remembers things that have not happened yet.');
 add(d('a1')||(B('lodge')&&d('c4'))||(B('lodge')&&K()),'Kestra Vane',S.dead.kestra?'The hunter who took the lodge. She is gone.':'The hunter who took the lodge. She grew up in this forest.'+(F('tam')?' She had a little brother, Tam, who went down the Hollow Stair and was forgotten.':''));
 add(B('herbs'),'Orrin Ashby',(d('d8')?'Your healer. He was the first tithemaster of Vhal, and has lived three hundred years to guard the name.':'Your healer. He is kind and exact, he forgets things, and he leaves himself notes.')+(S.dead.orrin||F('keeper')==='orrin'?' He is gone.':''));
 add(d('c10'),'Queen Seraphe',d('d9')?'Queen of Ilvane. Her son died of a fever, and she asked Hesper to take the memory away. She did not know that she had.':'Queen of Ilvane, across the water. She is sure that she had a son, and nobody can remember him.');
 add(F('metHesper')||d('d3'),'Mother Hesper','She leads the Gleaners. She is very kind, and she means every word she says.');
 add(F('brannoc'),'Brannoc','A Skarn singer, thrown out for singing the truth. He can recite his mothers back thirty generations, except for one.');
 add(d('c10'),'Ysolt',d('d10')?'The last empress of Vhal. She came down from her tower, asked for the name, and is mourning her daughter in the fen.':d('d8')?'The last empress of Vhal. She had her own daughter’s name destroyed, and ordered that nobody should give it back to her, even if she asked.':'The last empress of Vhal. She is still alive, in a tower in the north-east, and has not moved since the Quiet.');
 return out;
};
const bookFolds=()=>{
 const past=MAIN.filter(c=>S.st.done[c.id]&&RECAP[c.id]),known=KNOWN();
 return (past.length?fold('sofar','The story so far',`<div class="story">${past.map(c=>`<p>${esc(RECAP[c.id]())}</p>`).join('')}</div>`):'')
 +fold('known','Who and what you know · '+known.length,known.map(([n,t])=>`<div class="entry"><b>${esc(n)}</b><div class="dim">${esc(t)}</div></div>`).join(''));
};
