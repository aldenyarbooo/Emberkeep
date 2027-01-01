// SPOILERS. More of the story: what comes before and after the lines of each scene.
// Loaded after echoes.js, so a remembered-choice line stays next to the line it answers.
// more('chapter.scene', before, after). Each is a list, or a function that gives one. false entries are skipped.
(()=>{
const node=at=>{const [c,n]=at.split('.');return CHAPTERS.find(x=>x.id===c).nodes[n]};
const list=v=>!v?[]:typeof v==='function'?v():v;
const more=(at,before,after)=>{const n=node(at),base=n.t;n.t=()=>[...list(before),...base(),...list(after)]};
const label=(at,i,l)=>{const c=node(at).c[i];if(c)c.l=l};

// ================= Act I =================
more('c1.a',['Your first morning in the Mossdeep. You wake stiff, with your breath smoking and your boots frozen to the shape you left them in, and you reach for kindling before you are properly awake.'],
 ['A stone that has lain under the leaves for who knows how long should be as cold as the leaves. You lay your palm on it. It is as warm as the flank of a sleeping animal, and it stays warm while you think about what to do.']);
more('c1.oak',null,['Your fire looks very small from here. So does the whole business of the lowlands, the failed harvests, the long walk up the river. You had told yourself you came this way because there was nowhere else. Under this tree that does not feel like the whole truth.']);
more('c1.end',['The day goes in the ordinary way. You gather wood, haul water and rig the canvas against the wind, and every so often you catch yourself looking at the ground.']);

more('c2.a',['You hear him long before you see him: a bell on a mule, a wheel that wants grease and one unbroken stream of talk.'],
 ['He is the first stranger to speak to you since you came up the river. It is astonishing how much you have wanted that, and it would be wise to remember that he can probably tell.']);
more('c2.deal',['The fire has burned down to its red heart. Pip has talked about the price of salt, the manners of ferrymen and a cheese he once met. Now he is quiet, and his hands are busy in the pack.'],
 ['You notice that he has not once looked at the place he is talking about. A man who never looks at a thing generally knows exactly where it is.']);
more('c2.end',null,['The mule’s bell goes on sounding long after the trees have taken the cart. When it stops, the camp seems larger and colder than it did before he came, and the ground under the fire ticks softly, like something that has been listening.']);

more('c3.a',['A week of this. You wake more tired than you lay down.'],
 ['You could hand it to someone who knows more than you. You could be rid of it for good money. You could give it back to the ground with the proper words, if you can find them and mean them. Or you could keep it, and it is so very warm on these nights.']);
more('c3.end',null,['The sound carries for miles on the frozen air, and you lie and count the strokes until the count goes wrong. Someone out there is working very hard, in the dark, at something they would not do by day.']);

more('c4.a',['You smell it before you see it, sap and turned earth in the middle of winter, where nothing should be either running or soft. You go the last stretch on your belly.'],
 ['Forest law is clear. A marked tree is never cut, not for firewood in a killing winter, not for a roof, not for anything. Whoever did this either did not know it or wanted something under her roots more than they feared whatever comes of breaking it.']);
more('c4.rings',null,['Someone scratched that name out, and the tree quietly closed over the place and kept it. You stand with your hand on the cold wood and feel, very distinctly, that you have been shown something on purpose.']);
more('c4.end',['All the way back you keep thinking about the ground under your own fire, which is warm, the way one thinks about a sleeping dog of unknown temper.']);

more('c5.a',['You have gone to sleep thinking about the felled tree and the grey badges, and about nothing else for hours.'],
 ['The river folk have a saying about this, which you had taken for a nursery rhyme. If the dark calls you, do not answer. If you answer, it will know the road.']);
more('c5.end',null,['So whatever came to your fire was not their lamps. It was what their lamps had been keeping an eye on.']);

more('c6.a',['It is still full dark and bitterly cold when you get up, pull on your boots and walk to her without deciding to.'],
 ['The song is low, slow and very old, and it has no end you can hear, only places where it turns round and begins again with something added. You understand that you are being allowed to ask one thing.']);
more('c6.end',null,['You were going to ask who paints the mark. You do not need to, now.']);

more('c7.a',['The gully ends in a mouth of black stone furred with moss. You stand at the top with your lamp. Cold air rises past your face in long slow breaths, in and out, like a sleeper’s.'],
 ['Somebody went to great trouble to build this and greater trouble to hide what it says. Whatever is at the bottom was important enough to be given a staircase, and dreadful enough to have its words struck out.']);
more('c7.door',null,['The blank space is the width of your own hand. It has been made ready very carefully, and quite recently. The chips of stone on the floor below it are still sharp.']);
more('c7.end',['It is a long climb. Twice you stop with your forehead against the wall.'],['Daylight, when at last you reach it, is the best thing you have ever seen. You sit in the wet fern and look at it until your legs will carry you home.']);

more('c8.a',null,['A name is a small thing. This one was cut with great care, cut away with greater care and then buried under a road that was allowed to grow over. An empire took that much trouble so that nobody, ever, would say it.']);
more('c8.end',null,['You look round the fire at the others, and you find yourself going over their names, quietly, one after another, to be sure.']);

more('c9.a',['A few quiet days pass after that evening, long enough for you to think the worst is over. Then the forgetting starts.'],['You could lose all of it, not in a blow but by crumbs: who these people are to you, what you came here to do, why you get up. None of you would even grieve, not knowing what had gone.']);
more('c9.end',['The camp is quiet and whole, or as whole as it is going to be. You make porridge. It is extraordinary how good it is to know how.']);

more('c10.a',['Since the evening of the name, the ground under your fire has been warmer every day, and on still nights you can hear something far underneath turning toward the camp.',
  'Word has got out. The first to arrive comes by water, from Queen Seraphe of Ilvane, who rules across the water and has been paying silver, people say, for anything marked with a closed eye.'],
 ['The name is what holds the thing below, and also what it is waiting to hear. Think of a door with weather behind it. Someone has to stand with their back against that door, for years, without ever once saying the word aloud. Or someone has to be trusted to do it for you.']);
label('c10.a',0,'Keep the name yourself, and guard the door');
label('c10.a',1,'Give the name into Grandmother Oak’s keeping');
label('c10.a',2,'Let Orrin take the name. It will cost him everything');
label('c10.a',3,'Carry the name up to the singers of Skarn Hold');
label('c10.a',4,'Write the name down and sell it to the Queen');

// ================= Act II =================
more('d1.a',['The days go by. The camp does the things a camp does: wood, water, mending, supper. You had begun to think that was the end of it.']);
more('d1.fire',null,['The people round the fire have stopped pretending to do other things. This woman rules seven harbours, and she is sitting on an upturned bucket, looking at you as though you were the last house on the road.']);
more('d1.end',null,['She looks back once from the stern. She is still holding the shoe.']);

more('d2.a',null,['So this is who has been behind it: the digging at the marked tree, the badges with their lamps. Not a captain or a lord but somebody who is called Mother, and writes kindly.']);
more('d2.ford',['The ford is very quiet. A handcart, a folding stool and a cloth laid on a flat rock with bread on it. She has come alone, or wants you to think so.'],
 ['She cuts the bread and offers you the better piece. “My people are not wicked,” she says. “They are tired. Every one of them has something they cannot bear to go on remembering, or cannot bear to have forgotten. I only help.”']);
more('d2.end',['The little glass stays cold in your pocket all evening.']);

more('d3.a',['The marsh folk are waiting at the edge of the fen where the ground stops being ground. They do not greet you. One of them holds the boat steady and looks at your feet until you step in.'],
 ['You stand in the bottom of the boat with your own breath clouding in front of you, trying to call up her face, and what you get is an apron, a doorway, the shape of a hand.']);
more('d3.chapel',['The chapel stands in water to the sills. Its bell is gone and half its roof. There are lights inside.']);
more('d3.end',null,['You have never before heard her sound uncertain.']);

more('d4.a',null,['You have thought often about a woman holding a child’s shoe. If the Gleaners can make their promises to a miller or a peddler, they can make them to a queen, and she has far more to pay with.']);
more('d4.cellar',['The stair behind the oil store goes down much further than a palace needs.']);
more('d4.end',null,['Whoever built your stair built this one. There was never only one door.']);

more('d5.a',['You have held out a long while against wanting to know how the old working is done, the one they call the Tithe. It has not been easy. Every hard night there has been the thought: one small working, and the wood would be dry.'],
 ['A working takes something from you and does not say what until it is gone. That is the whole of the price. You know this. You stand in the cold white light knowing it.']);
more('d5.end',null,['You will be able to do more now, and the question of what you should do will be harder every time. The empire of Vhal went through this once already, on a very large scale, and you have seen how it went.']);

more('d6.a',null,
 ['He has not got up. He is much too broad to get up quickly, and he is still chewing.','“The holds keep one song older than the others,” he says. “It is about what you have under your feet. Nobody cares for the way it goes.” He licks the spoon. “It goes the same way whether they care for it or not.”']);
more('d6.place',null,['“Understand me,” he adds, without looking round. “I do not write and I will not learn. If you want something kept, tell me. If you want it forgotten, do not.”']);
more('d6.end',['The camp has one more bowl to fill and a very great deal more singing.']);

more('d7.a',['You have asked everyone else what the thing under the stone is. You have not asked the one person who remembers things that have not happened yet.']);
more('d7.mouth',null,['Nobody says anything for a long time. Everything you have heard turns over and lies down differently: why an empire kept its people busy forgetting, why the Gleaners grow kinder the more they take, why the fen has had to light so many more lamps.']);
more('d7.end',null,['“It is not a sad thing to know,” she says, chewing. “If you know what it eats you can stop putting your things in it.”']);

more('d8.a',['You come up to the city along a straight white road with the grass pushing up between the slabs. There is no sound at all, not a bird, not a loose shutter.']);
more('d8.desk',null,['So it was a mother who gave the order, or someone acting for one. Do not tell me her name, she was saying, even if I beg you for it. Somebody knew herself well enough to lock a door against herself.']);
more('d8.end',null,['That night you sleep outside the walls, and nobody argues about it.']);

more('d9.a',['You have put it off for as long as you could find reasons.']);
more('d9.truth',null,['You stand in the small room with the paint flaking under your hand. It was never a war, or a curse, or anyone’s wickedness. It was somebody who could not bear it, and had the means not to.']);
more('d9.barge',['You run the bank in the dark with the branches taking skin off your face, and you see her lamps long before you hear the singing.'],
 ['Seraphe is not a fool or a villain. She is a mother with chalk on her fingers who has been offered the only thing in the world she wants. Whatever you do now, she is going to have to live on afterwards.']);
more('d9.end',['You sit on the bank until the sky is grey, with your hands shaking and nothing to do with them.']);

more('d10.a',['The grey birds go first, all together, northward. Then the river drops a hand’s width. Then your fire leans.'],
 ['She is not a monster either. She did the most terrible thing and then the bravest, and she has sat alone for three hundred years holding to the second. Now somebody has disturbed her, and she is not sure any more which of the two she meant.']);
more('d10.teach',['When it is quiet again, nobody speaks for some time. Ysolt sits by your fire like any traveller, with a bowl cooling in her hands.'],
 ['“For two hundred years we only ever took,” says Ysolt, watching. “It never occurred to any of us to ask something that could say no.”']);
more('d10.end',['In the morning she washes her own bowl.']);

// ================= The Four Roads =================
more('fr1.a',['It is the middle of the morning and you have just sat down.'],['“I am not here to weep at you,” says Odile, who looks as though she might. “I am here because there is a new fire on this river, and nobody owns it yet, and I wanted to see whether it had any sense.”']);
more('fr1.end',null,['You watch her out of sight, pushing the empty cart, and realise that you have just been drawn into something.']);
more('fr2.a',['You know it is wrong before you can see why. Then you hear it: nothing. No wheel, no stones, no splash.'],['“Thirty families live by that wheel,” says Hamo. “No grain, no grinding. No grinding, no pay. My eldest says a man who takes that from you has already struck you. I cannot find where he is wrong. I only know where it ends.”']);
more('fr3.a',null,['It is a generous offer. The timber is real and very good, and your walls could certainly use it. The man is pleasant. There is nothing at all you can point to, which is what makes you want to count the beams twice.']);
more('fr4.a',['A porter who is also evidently the cook takes your wet things and apologises for the draught.'],['So either the lady is lying, and she does not look as though she knows how, or someone is collecting grain in her name and she has not noticed. You wonder which would be worse to tell her.']);
more('fr5.a',['Maren has the book open on her father’s table with a candle on either side of it. She has not read past the first page. “I wanted somebody else here when I did,” she says.'],['There it is. He is not a thief who got rich. His boots are patched. He is a tired man who did a wrong thing to keep forty people alive, and someone else saw him doing it and paid him to carry on.']);
more('fr6.a',null,['A promise between four towns, cut in stone so that it would last, and then turned face down and left for the turf to cover. Whoever forgot it forgot thoroughly. You think you have a fair idea by now how that sort of thing comes about.']);
more('fr7.a',['It takes a great many messages back and forth to get them to agree on a day, and another day to agree on who sits where.'],['Nobody looks at the food. Then Odile cuts the first loaf with a great deal of noise, and one after another they find that it is difficult to stay entirely formal with your feet in a river.']);
more('fr8.a',null,['You came up this river with nothing, looking for somewhere to stop. You lit a fire and kept it lit, a day at a time, mostly without anyone watching. It seems that people were watching.']);

// ================= quieter tales =================
more('s1.a',['It is a still evening, the kind when nobody much wants to talk.']);
more('s2.a',['You go to return a borrowed bowl and find the healer’s candle guttered to a stub.']);
more('s3.a',['There is less of the peddler than there used to be. His jokes come out one at a time, with gaps between them.']);
more('s4.a',['It is late in the watch. The ashes are still warm, and someone is up who should not be: bare feet, and not cold in the least.']);
more('s5.a',['There is someone on the bank at dusk with a line in the water and no bait on it.']);
more('s6.a',['Everyone in the longhouse is trying very hard not to look at a royal seal.']);
more('s7.a',['You hear the bell first and get up smiling, and then you see the seat.']);
more('dr1.a',['It has been a long while since you stood at the top of those steps, and you find you are less afraid of them than you were.']);
more('dr2.a',['For three nights the stone has been rocking. You have taken to sleeping beside it.']);
more('dr3.a',['Your dragon has outgrown the basket, the blanket and the space beside your bed.']);
more('dr4.a',['You remember carrying your dragon in one hand. You remember the first time it sneezed.']);
})();
