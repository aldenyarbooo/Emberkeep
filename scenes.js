// SPOILERS. More of the Four Roads and the dragon: what comes before and after the lines of each scene.
// Loaded after echoes.js, so a remembered-choice line stays next to the line it answers.
// more('chapter.scene', before, after). Each is a list, or a function that gives one. false entries are skipped.
(()=>{
const node=at=>{const [c,n]=at.split('.');return CHAPTERS.find(x=>x.id===c).nodes[n]};
const list=v=>!v?[]:typeof v==='function'?v():v;
const more=(at,before,after)=>{const n=node(at),base=n.t;n.t=()=>[...list(before),...base(),...list(after)]};

// ================= The Four Roads =================
more('fr1.a',['You have only just sat down.'],['“I am not here to weep at you,” says Odile, who looks as though she might. “I am here because there is a new fire on this river, and nobody owns it yet, and I wanted to see whether it had any sense.”']);
more('fr1.end',null,['You watch her out of sight, pushing the empty cart, and realise that you have just been drawn into something.']);
more('fr2.a',['You know that it is wrong before you can see why. Then you hear it: nothing. No wheel, no stones, no splash.'],['“Thirty families live by that wheel,” says Hamo. “No grain, no grinding. No grinding, no pay. My eldest says that a man who takes that from you has already struck you. I cannot find where he is wrong. I only know where it ends.”']);
more('fr3.a',null,['It is a generous offer. The timber is real and very good, and your walls could certainly use it. The man is pleasant. There is nothing at all that you can point to, which is what makes you want to count the beams twice.']);
more('fr4.a',null,['So either the lady is lying, and she does not look as though she knows how, or someone is collecting grain in her name and she has not noticed. You wonder which would be worse to tell her.']);
more('fr5.a',['Maren has the book open on her father’s table with a candle on either side of it. She has not read past the first page. “I wanted somebody else here when I did,” she says.'],['There it is. He is not a thief who got rich. His boots are patched. He did a wrong thing to keep forty people alive, and someone else saw him doing it, and paid him to carry on.']);
more('fr6.a',null,['It is a promise between four towns, cut in stone so that it would last. You run your hand along the base. There are pry marks in it, old ones. The ninth stone did not fall. Somebody pushed it over, turned it on its face and let the turf grow across.']);
more('fr7.a',['It takes a great many messages back and forth to get them to agree on a day, and a great many more to agree on who sits where.'],['Nobody looks at the food. Then Odile cuts the first loaf with a great deal of noise, and one after another they find that it is difficult to stay entirely formal with your feet in a river.']);
more('fr8.a',null,['You came up this river with a knife and a blanket, looking for somewhere to stop. You lit a fire and you kept it lit, with nobody watching. It seems that people were watching.']);

// ================= the dragon =================
more('dr1.a',['It has been a while since you stood at the top of those steps. Nothing breathes on you this time.']);
more('dr2.a',['The stone has been rocking for days. You have taken to sleeping beside it with one hand on your knife.']);
more('dr3.a',['Your dragon has outgrown the basket, the blanket and the space beside your bed.']);
more('dr4.a',['You used to carry your dragon about in one hand. It set fire to your sleeve the first time that it sneezed.']);

// ================= one more paragraph each =================
const after=o=>{for(const at in o)more(at,null,[o[at]])};
after({
'dr2.bite':'Your finger will be sore for a week. You have never been so pleased about an injury.',
'dr2.hum':'You hum again. It tries again, gets it more wrong, and is so plainly delighted with itself that you carry on until you are hoarse.',
'dr2.food':'Afterwards it falls asleep in the bowl, round as a loaf, smoking gently from one nostril.',
'dr2.end':'You sit with it asleep against your neck, trying names under your breath.',
'dr3.fly':'It manages one whole circuit before it lands, and looks every bit as surprised as you are.',
'dr3.fall':'You will have the bruises for some time. It does not apologise, but it does check that you are watching.',
'dr3.end':'You stand very still and take the weight. There will not be many more days when you can.',
'dr4.ride':'The wind takes the sound out of your mouth. Far below, very small, someone is standing in the middle of your camp, waving both arms.',
'dr4.thank':'You stand there with your hand on its brow. The scales are as hot as a stove. Somewhere deep in that great chest the fire turns over, and settles.',
'dr4.end':'It curls up round your camp with its chin on its tail. Nothing with any sense is going to come near this place while it is there.',
'fr1.fed':'Not a word about tolls until the bowl is empty. Then she wipes her mouth and gets out the paper of her own accord.',
'fr1.seal':'If the seal is wrong then somebody at the chain is not who they say they are, or somebody in the keep is careless past belief. Either way it is worth a walk.',
'fr1.plain':'“Well, it took three sacks off me whether you know it or not,” she says, without any rancour.',
'fr1.walk':'One sack is not much. But the guards seemed to think that it mattered somebody was watching, and you will remember that.',
'fr2.calm':'“I have bought you a little time,” says Hamo. “Or you have bought it for me. We had better spend it well.”',
'fr2.heat':'The young men drift off in twos and threes, not persuaded, only tired. The billhooks go with them.',
'fr2.carry':'You put the sack-tie in your pocket. Whatever is said to you at Lowmarch, it will be said to Wenlow.',
'fr2.burn':'It felt good while the flames were high. Walking back, with the smell of it in your hair, you try to think what Lowmarch will call it.',
'fr3.yes':'The timber is soon stacked, and it looks very well. You keep finding reasons not to start using it.',
'fr3.catch':'Then he is warm again, and talking about harvests. But you have seen what is under it, and he knows that you have.',
'fr3.smooth':'He has been gone a quarter of an hour before you notice that you never learned where it goes.',
'fr3.no':'He turns his wagons round without the least sign of temper. That, you think, is a man who expects to have another chance.',
'fr4.blunt':'You will need something that she can hold in her hand. A keep keeps books, and somebody has been writing in them.',
'fr4.quiet':'Then she is the Lady of Lowmarch again, and sends the cook for bread, and asks you quietly where you think you should begin.',
'fr4.roof':'She does not need another word from you. You watch her add it all up: the new slates, the full table, the one man who could have arranged them.',
'fr4.loud':'Maren glances at the ceiling. Whoever it was now knows that you have come, and why.',
'fr5.public':'It is done in the open, with everyone watching, and it cannot be taken back. Some of the people in the hall will eat less because of it.',
'fr5.confess':'It is not what the law would have done. You think that it may be better, and you are not entirely sure that you get to decide.',
'fr5.flee':'Maren sits with the open book until the candles are out. “I would have listened,” she says, to nobody who can hear it.',
'fr6.ring':'You pretend to be busy with the turf. She goes on looking, and you can feel her looking all the way home.',
'fr6.worn':'Odile sits back on her heels and says that it is something, at least. She does not say what.',
'fr6.raised':'Odile is quiet for the first time since you met her. Then she looks across the river to where your smoke is going up.',
'fr6.fallen':'“Next time,” says Odile, rubbing her back, “we bring a man with a rope.”',
'fr7.sworn':'It is not the old oath come back whole. It is four tired people who have agreed to try, which is likely how the old one began.',
'fr7.broke':'You pull the planks out of the shallows by yourself. There will have to be another day, and it will be harder to get them to come to it.',
'fr8.keep':'So it is yours. Not a crown, and not a wall: a fire that any of them may come to, and the work of keeping it lit.',
'fr8.all':'“That is five,” says Hamo, counting on his fingers, and then he does not argue with it.',
'fr8.listen':'It is perhaps the hardest of the jobs, and the one with no end to it. Maren pulls up a stool as though to begin at once.',
});
})();
