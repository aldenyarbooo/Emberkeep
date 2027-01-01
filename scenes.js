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

more('d2.a',null,['So this is who has been behind it: the digging at the marked tree, the badges with their lamps. Not a captain or a lord, but a woman who writes in a round, calm hand and sounds as if she means you well.']);
more('d2.ford',['The ford is very quiet. A handcart, a folding stool and a cloth laid on a flat rock with bread on it. She has come alone, or wants you to think so.'],
 ['She cuts the bread and offers you the better piece. “My people are not wicked,” she says. “They are tired. Every one of them has something they cannot bear to go on remembering, or cannot bear to have forgotten. I only help.”']);
more('d2.end',['The little glass stays cold in your pocket all evening.']);

more('d3.a',['The marsh folk are waiting at the edge of the fen where the ground stops being ground. They do not greet you. One of them holds the boat steady and looks at your feet until you step in.'],
 ['You stand in the bottom of the boat with your own breath clouding in front of you, trying to call up her face, and what you get is an apron, a doorway, the shape of a hand.']);
more('d3.chapel',['The chapel stands in water to the sills. Its bell is gone and half its roof. There are lights inside.']);
more('d3.end',null,['You have never before heard her sound uncertain.']);

more('d4.a',null,['You have thought often about a woman holding a child’s shoe. If the Gleaners could get such a hold on a man like Pip, they can get one on a queen, and she has far more to pay with.']);
more('d4.cellar',['The stair behind the oil store goes down much further than a palace needs.']);
more('d4.end',null,['Whoever built your stair built this one. There was never only one door.']);

more('d5.a',['You have held out a long while against wanting to know how the old working is done, the one they call the Tithe. It has not been easy. Every hard night there has been the thought: one small working, and the wood would be dry.'],
 ['A working takes something from you and does not say what until it is gone. That is the whole of the price. You know this. You stand in the cold white light knowing it.']);
more('d5.end',null,['You will be able to do more now, and the question of what you should do will be harder every time. The empire of Vhal went through this once already, on a very large scale, and you have seen how it went.']);

more('d6.a',null,
 ['He has not got up. He is much too broad to get up quickly, and he is still chewing.','“The holds keep one song older than the others,” he says. “It is about what you have under your feet. Nobody cares for the way it goes.” He licks the spoon. “It goes the same way whether they care for it or not.”']);
more('d6.place',null,['“Understand me,” he adds, without looking round. “I do not write and I will not learn. If you want something kept, tell me. If you want it forgotten, do not.”']);
more('d6.end',['The camp has one more bowl to fill and a very great deal more singing.']);

more('d7.a',()=>[F('sefaLate')?'You have asked everyone you know what the thing under the stone is, and had as many different answers as there are people.'
 :'You have asked everyone else what the thing under the stone is. You have not asked the one person who remembers things that have not happened yet.']);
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

// ================= short scenes: one more paragraph each =================
const after=o=>{for(const at in o)more(at,null,[o[at]])};
after({
'c1.read':'So this was Vhal’s, out here where no map puts them. Someone cut a name into this stone, and someone took great pains to cut it out again. The only words to survive both of them are an order not to keep something.',
'c1.blur':'This is not tiredness and it is not your eyes. Something about that stone will not stay in your head, however carefully you put it there. It is the first thing in the Mossdeep that has truly frightened you.',
'c1.lift':'Whatever is down there, the stone was laid over it on purpose, like a lid. You put the moss back as it was and build your next fire on the very same spot, because you cannot think what else would help to hold the lid down.',
'c1.cut':'You bind your hand with a strip torn from your shirt. Your blood and that stone have done something between them that you do not understand, and the cut stays warm for the rest of the day.',
'c1.named':'The forest people say a grandmother tree keeps whatever she is given. You have only just met her and already she has something of yours. Oddly, you do not mind.',
'c1.heard':'Late for what? You never promised anyone you would be here. You stopped in this valley because the river had stopped being easy to follow. At least, that is how you remember choosing it.',
'c1.silent':'You look for the place where the next print ought to be. There is only unbroken moss, as though somebody stood here on one foot, watching you, and then simply was not here.',
'c1.dream':'You wake with bark printed on your cheek and the light gone orange. The dream does not fade the way dreams do. You could draw the chair, the dust, the cracks in her lips, and you have the strong impression that she is somewhere real.',
'c2.share':'Paying to have things taken out. He says it as lightly as the price of onions. You think of the stone under your fire, with its name cut away, and you are not sure you like a world where forgetting can be bought.',
'c2.ruts':'When he speaks again it is about the weather. Still, you have learned something. Out here a thing can be forgotten so completely that it looks as if it made itself.',
'c2.found':'So somebody was already writing about this place before you ever set out, and about a grandmother tree calling a new one. A new what? You put the letter back exactly as you found it. Your fingers are not quite steady.',
'c2.caught':'There is no anger in him at all, which is worse. Whatever he carries in that cart, he is used to people wanting to see it, and used to stopping them just before they do.',
'c2.bought':'Whose summer was it? Somebody, somewhere, is missing one and does not know to miss it. You put the bead at the bottom of your pack, where you will not be tempted to look too often.',
'c2.told':'You watch the bird until you lose it against the cloud. Whoever Pip’s family may be, they now know about your fire and what is under it. It seemed such a natural thing to tell him.',
'c2.quiet':'Whatever he was fishing for, he will leave without it. He seems almost glad, like a man sent to do a thing he did not much want to do.',
'c2.slipped':'Something has left this camp and gone to tell somebody. You lie awake until morning, listening to the empty dark, and wishing very much that you had talked about the weather instead.',
'c3.orrin':'Orrin is a gentle, exact man and you have never known him to be careless. A man who writes everything down has something in his book that he does not want you to find, and he may not want to find it either.',
'c3.pressed':'Old brown ink, in a hand that is plainly his own. Either Orrin saw this stone long ago and will not say so, or he saw it and does not know that he did. You cannot decide which would be worse.',
'c3.deflect':'He is so pleased with the toadstool, and so ready to tell you its old name, that pressing him would feel like kicking a dog. You let it go. For now.',
'c3.sell':'The money is real and heavy in your purse, and you tell yourself the stone is somebody else’s trouble now. But stone or no stone, whatever was under your camp is still under your camp.',
'c3.buried':'She nods toward Grandmother Oak, as though the two of them have just had a word about your manners, and sits down on a root to see what you will do next.',
'c3.returned':'It is not going to be got rid of by somebody who only wants to be rid of it. You leave it where it lies and build your fire a little to one side, and before long the ground is warm there too.',
'c3.sefa':'She wipes her fingers in the moss. Talking with her is like reading a letter with the pages out of order. Everything in it seems to be true, but you will have to wait to find out which part comes first.',
'c3.keep':'It is not much to lose, you tell yourself. Only a sound. But you lie there trying for it until the sky turns grey, and the stone against your back goes on being warm and friendly, and you begin to suspect that the good sleep was not free.',
'c4.drove':'The chart they dropped is all rings and arrows, drawn round a dozen old trees. One ring is round the ground where you sleep. Whoever these people are, they will be back, and they know where to come.',
'c4.beaten':'It is a long while before you can stand. They did not trouble to kill you. You are not sure they thought about you at all, once you had stopped being in the way.',
'c4.talk':'Someone lost behind a door. You think of a stone with a scar where a name should be. She waits with the silver in her open hand while you decide whether you can be paid to look away.',
'c4.mocked':'New keepers. You had not told him you were keeping anything. By the time you think to ask what he meant, the lanterns are far off among the trunks, and what they came for has gone with them.',
'c4.roots':'The forest law is older than any grey badge, and it seems somebody is still keeping it. You lead the three of them to the path and point them downhill, and they thank you very sweetly for your trouble.',
'c4.silence':'The cut is long and will need binding. Crouched in the ferns with your arm pressed to your shirt, you think that there are some things prayer does not put back, or not so quickly as that.',
'c4.follow':'You wait until the last lantern has gone before you creep up to look. The stair goes down into the dark farther than your eye can follow. You fix the place in your head and go home the long way.',
'c4.lost':'One occupant. Forty years ago this was bare forest, or so you had thought. You fold the page very small, put it inside your shirt and walk back to your camp of one occupant faster than you mean to.',
'c5.held':'You sit by the fire with your weapon across your knees until the sun is fully up. Whatever they are, they can be hurt, and that is worth knowing. What troubles you is how surprised they seemed that anyone here would try.',
'c5.breach':'The feeling comes back into your hand by noon. The worry does not leave so quickly. Something out there has had hold of you now, and you suspect it will know your wrist if it meets it again.',
'c5.unanswered':'Your sleeve is bitten through and your jaw aches. But you are still entirely yourself, every bit of you, and nothing out there in the dark has had an answer from you.',
'c5.answered':'Someone has written it down. You do not know who, or where, or what it is for, only that one small word was all they had been waiting all night to hear.',
'c5.sung':'She does not explain. She curls up by the coals and is asleep at once, and you sit up to watch over her, thinking about who might once have sung for those people and no longer remembers to.',
'c5.gave':'So it cannot be thrown away, or not to them. Somebody means for you to have it, and whoever left that print on it did not trouble to ask your permission.',
'c6.returned':'When you can see again the oak has gone quiet. You have your mother’s voice back, and you have been handed a piece of some stranger’s worst day along with it, and you do not yet know why.',
'c6.vision':'It is only a habit of the hands. Plenty of people might have it. You take the cup he gives you, and find that you cannot quite look at him while you drink.',
'c6.asked':'You take your hands from the bark. She has not asked you for anything, not in words. But you have seen a thing that needs doing, and you cannot quite unsee the tired set of those shoulders.',
'c6.crack':'Another marked tree, and you felt it as though the blade were in your own side. Your question goes unanswered. You know now, at least, that she can be hurt from very far away.',
'c6.offered':'On the walk home you try to say the village’s name, and there is only the smooth place where it was. It was a fair trade, you think. She did not have to give you anything at all.',
'c7.kestra':'The lamp does not shake. Only her eyes keep going back to the scratches and sliding off them again, over and over, and you can see that some part of her knows exactly whose they are.',
'c7.tam':'That is what she has been going about without, all this while: a brother. You sit beside her on the cold step until she is sure of him, and neither of you mentions that the stair goes on.',
'c7.gone':'She dries her face on her sleeve, puzzled and a little embarrassed, and asks if you are ready to go on. Somebody cut those marks to show how tall he had grown. Neither of you could now say who.',
'c7.orrin':'You think of the kind, careful man who makes your salves and labels his jars twice over. Whoever carved these words was begging, and the one he was begging was himself.',
'c7.shown':'The other face goes as quickly as it came, and he is only Orrin again, polishing his spectacles and asking whether you think those are two sorts of moss or one.',
'c7.hidden':'So there are two lines, and only one of you has read the second. It is not a threat. It reads like a man striking a bargain with himself, one he was not at all sure he could keep.',
'c7.alone':'The thing that holds you is perfectly polite and will not budge. You could give it what it asks, and go on with that much less of yourself, or you could set your whole weight against it and find out which of you is stronger.',
'c7.paid':'The rest of the stair is easy. That is the worst of it: how light you feel going down, and how little you miss what is gone.',
'c7.forced':'Your legs burn and your teeth ache with the effort. But you reach the bottom with everything you brought, every memory of it, and you have the strong impression that this does not often happen.',
'c7.thrown':'The toll was taken whether you meant to pay it or not. You lie on the cold floor trying for that door, whether it was red, or green, or plain wood, and there is only a doorway with nothing in it.',
'c7.blade':'The dead hands stay curved round the empty place where it lay. It is very light, lighter than steel has any right to be, and warm at the grip, as though somebody had only just set it down.',
'c7.prayed':'Nothing is taken from the dead, and nothing is taken from you. You stand a moment longer with your lamp held low, so that whoever it was need not lie in the dark any sooner than can be helped.',
'c8.read':'Nothing else happens, not tonight. You sit very still beside your flattened fire. You know a thing now that an empire took great pains to make everyone forget, and you cannot put it down again.',
'c8.refused':'By morning it has stopped. You have not read it. It may be the hardest thing you have done since you came up the river, and nobody will ever be able to see that you did it.',
'c8.anyway':'You have not spoken it, and you never will if you can help it. But it is in you now, and far below, something is turning over to find out who you are.',
'c8.oread':'You tell him a third time. He writes it on the back of his hand, looks at it and thanks you. Whatever he read, he is paying for it, and he offered to.',
'c9.wrote':'Nobody sleeps. Your hand cramps, your charcoal runs out and somebody else takes over. When the sun comes up there is nothing in this camp that has to be remembered by one head alone.',
'c9.told':'By morning you know things about these people that you would never have asked, and they know such things about you. You have all said them out loud, and none of you is sorry.',
'c9.paid':'It sounds like a good person. You would have liked to be there. You thank your friend for the story, and see something happen to their face, and do not understand it at all.',
});
after({
'c9.singer':'The cord has a knot for every name. When you run it through your fingers that night, each knot hands you back a face, and you hold on to them until you sleep.',
'c9.found':'She lets you walk her home by the hand, which she would never permit in her right mind, and about halfway there she takes it back.',
'c9.lostk':'Then it comes back to you, all at once, and you have to sit down where you are. You hang the bow where you will be made to see it every day.',
'c9.alonehome':'It is a small thing to have saved out of a night like that. But it is the thing all the others hang from, and you do not put it down until you are sitting by your own fire.',
'c10.selfwon':'Nobody watching would notice anything. That is how it will be from now on: the whole of it happening where no one can see, and you getting the porridge on regardless.',
'c10.selfcost':'You try to work out which year it was. There is only a gap with smooth edges. Somewhere in it, you suppose, somebody taught you something you still know how to do.',
'c10.oakwon':'It is done, and she accepted it. You sit against her roots until dark. For the first time in a long while you cannot hear anything at all moving under the ground.',
'c10.oakcost':'What you asked of her was very heavy. You carry water to her roots that evening, though it is not water she needs, and the next evening you carry it again.',
'c10.orrinkeeps':'He has taken the whole weight of it down with him into a quiet where nothing can find it, because there is nothing left in him for it to be found in. His notebooks are stacked on your table.',
'c10.skarnwon':'Nobody can speak it now, because nobody has it. It would take all forty of them, in order, agreeing, and the Skarn have never once agreed about anything quickly.',
'c10.skarncost':'It is a long, slow road home on what is left of your feet. But the name is not yours to carry any more, and that night you sleep straight through for the first time in weeks.',
'c10.queen':'You weigh the silver in your hand. It is very good silver. You find that you would rather not count it where Grandmother Oak can see.',
's1.like':'It is more than you have ever heard her say about anything. When it is done she seems surprised to find that it was all still there, waiting for somebody to ask.',
's1.made':'She looks at the clumsy fletching as though it might tell her. She turns the arrow over in her fingers once more before she puts it away, very carefully, where it cannot be shot by mistake.',
's1.refuse':'Still, she does not move off. You sit on in the dark, and after a while she holds the thing out so that you can look at it, without letting you touch.',
's1.sit':'Not everything has to be dug up. Some people only need to know that somebody will sit by them while they are not talking about it.',
's1.end':'She does not mention it. You catch her eye across the fire, and she looks away first, and fast.',
's2.read':'Somebody has been telling himself to be kind, in the same words and the same small letters, for longer than any man has been alive. You close the book very gently indeed.',
's2.kind':'You sit a while beside the stub of the candle. Whatever it is that he cannot count, he does not seem to want help with it tonight.',
's2.end':'He has no idea that anyone sat with him. The margin of his notebook, when you happen to see it, has a fresh line in it with the same words as before.',
's3.forgiven':'There is a very long road back for a man who has done what he has done, and he seems to have decided to start walking it.',
's3.turned':'A peddler who goes everywhere and talks to everyone makes an excellent pair of ears. He is already working out what he will tell them about you, and asking you to check it.',
's3.cold':'You listen to the cart wheels until there is nothing left to hear. It was your right. The fire is just as warm as before, and nobody fills the silence.',
's3.end':'Whatever else he has lost, he still knows that the paper matters, even on the days when he cannot say why.',
's4.look':'You think about that for a long time. Whatever is coming, there is apparently a way for it to go in which you are allowed to rest, and you cannot tell whether that frightens you.',
's4.dog':'It had not occurred to you before that a child who can draw what has not happened ought to be shown that most of it is small and ordinary and has ears.',
's4.end':'Neither of you mentions the first drawing again. Some days you catch her watching you, with the air of someone checking the time.',
'd1.shoe':'Whatever took the boy did not only take him out of their heads. It went through the house after him and tidied.',
'd1.stand':'She shows you her hands, empty but for the shoe, before she takes another step, and then she waits to be asked.',
'd1.shoved':'You pick yourself up. Nobody in the barge laughs. These are people who have rowed day and night for a woman who cries over something none of them can remember.',
'd1.honest':'It is not help, as she meant it on the way here. But somebody has finally not sold her anything, and she seems to find that she can breathe.',
'd1.asked':'So the Gleaners have reached her already. You think of grey badges and lantern light round a felled tree, and of what a woman who rules seven harbours could pay them.',
'd2.caught':'Somebody sends out a child who cannot find his way home, and writes on him so that he will go on loving her. You read the words twice and reach for your boots.',
'd2.refused':'You hold it up to the light. Someone very patient is sure that you will be sad enough, sooner or later, and has sent you something to pass the time until then.',
'd2.where':'That was a real answer, you think, the only kind she gives. Nothing is lost. It only goes into something bigger, and stops being yours.',
'd2.cold':'You keep your hand in your lap, where she cannot pat it. It is odd how rude it feels to sit beside somebody so kind and not tell her things.',
'd2.gift':'It is a true present, and a useful one. That is the trouble with her. You could not say afterwards that she had done you anything but good.',
'd3.kept':'You sit down in the boat with her back in your head, not all of her, but enough to go on with.',
'd3.dimmed':'You watch the little bead of blue until the boat has gone round a bend and the reeds shut it out. You do not know how much of her went with it.',
});
more('c9.failed',null,()=>[K()?'Her footprints go north in the snow, neat and unhurried. As she sees it she is not lost at all. She has an errand, and no longer knows that it is taking her away from everyone who knows who she is.'
 :'Your feet are bare and blue, and the lip of the first step is under your toes. Something wanted you to go down, and very nearly did not need to ask.']);
after({
'd3.ledger':'Whoever is doing the workings, it is the fen that has to keep count of what they cost.',
'd3.snuffed':'It was only a lamp. You keep telling yourself so all the way home, and the further you go the less you can say what it was that you did not want to look for.',
'd3.broke':'Not all of it finds the right owner. You cannot tell which of these people are weeping over their own lives and which over a stranger’s, and neither can they.',
'd3.learned':'You clap a hand over your mouth. You wanted to understand what they do, and now you do, well enough to do it, and there is no way to hand that knowledge back.',
'd3.beaten':'“You are lucky,” she says, wringing out the cloth. “Most people who trouble the Mother go home not knowing that they did.” You lie still and count the things you are sure of.',
'd4.nursery':'So how did he come to draw it? You fold the paper with great care. Somebody has been showing that child the way to an old woman who waits with empty hands.',
'd4.king':'He has no son, and never had one, and he cannot stop crying over a fishing lure. You sit with him until it passes. He thanks you and cannot say what for.',
'd4.chalk':'The chalk is crushed to powder under her knee. The ring is half cut and stays half cut. You have bought a night, perhaps more, from a woman who has nothing else left to want.',
'd4.what':'She sits back on her heels with the chalk in her lap. She is much too clever not to know what she has said, and you do not make her say it again.',
'd4.worked':'She is on her feet with her arms held out. The sound stops. There is nothing to put them round, and she stands that way for a long while.',
'd4.coin':'You turn it over on the road, from the queen who looks at you to the one who looks away, and cannot decide which of them gave it to you.',
'd5.cast':'It was a small fire and a small price. You tell yourself that twice.',
'd5.hands':'The tree is alive, and you have lost nothing that will not grow back. That is worth remembering the next time the easy way offers itself.',
'd5.song':'You sit under her in the thinning smoke, hoarse and filthy and quite whole. Nothing has been taken from either of you.',
'd5.burned':'You stand looking at the blackened trunk and try. A face, a game, a name. There must have been somebody. Only the shape of the place where they went is left.',
'd6.sung':'Fed, not remembered. It is one word, and it changes what you thought you knew, though you cannot yet see how far.',
'd6.half':'There is nothing unkind in it. He has been put out of his home for singing things to people who would not listen properly, and he does not mean to do it twice.',
'd6.test':'Every bit of it is right, including the thing about the kettle, which you would have preferred that nobody heard.',
'd7.tip':'You set the bowl down the right way up and look into it. You still cannot see the bottom. Whatever has been poured in there over all those years, no amount of shaking will bring it out.',
'd7.burned':'The pages are gone and you are not sorry. But no fire you could build would take the shape out of your own head. Only you can leave it lying there unused.',
'd7.keptbook':'It may be needed one day, and you will be the one to judge. You would feel better about that if you did not know how easy judging can be on a cold night.',
'd7.whisper':'The voice waits a while, politely, and goes. You do not ask any more questions tonight.',
'd7.back':'So there are two places a memory can go. One of them gives nothing back. The other has been standing beside your camp all along.',
'd7.lamp':'You hang it by your door. It stays dark, which you understand to be good news.',
'd8.orrin':'He stands in the black robe among the numbered pegs, a small careful man who is far older than anyone should be, waiting to hear what you will say.',
'd8.forgive':'He sits down on the floor of the Tithe House with your hand still in his, and the two of you stay there until the light from the high windows has moved right across the pegs.',
'd8.hard':'He folds the robe very neatly and hangs it back on its peg. He does not look at you for some while, and when he does it is with perfect kindness, which is worse.',
'd8.accuse':'He has no defence and is not looking for one. He wants very badly to be sure that you have understood how guilty he is.',
'd8.armed':'Whatever the wardens of Vhal were meant to guard against, they were given very good steel to do it with.',
'd8.cut':'You stand in the echo with your heart hammering and do not breathe until the thing outside has gone by. It does not come in. This time it only wanted to know where you were.',
'd9.ached':'One letter is not a name. You tell yourself so, many times, with your back against the yellow door.',
'd9.grieve':'She cries then, properly, as a person cries for someone who is gone. It hurts her very much. Nothing comes to take it away from her, and she does not ask anything to.',
'd9.tore':'The queen is on her knees among the broken jars. You have saved her from it. You stand there trying to think what colour the door of that house was.',
'd9.smashed':'She sits down on the wet boards with the shoe in her lap. You have taken from her the only hope she had. You would do it again, and you do not expect her to thank you for it.',
'd9.lostb':'You call after him. He turns round, pleasant and puzzled, to see who it is you want.',
'd9.broken':'The thing lets go in the firelight. Seraphe will not leave the boat until someone carries her, and when they do she is still holding the shoe, black with soot.',
'd10.no':'She has had to say no to herself, alone, for three hundred years. It is the first time, you think, that anybody else has been there to say it for her.',
'd10.daughter':'For three hundred years she could not mourn the girl, for fear of what was listening. You sit beside her in the dirt while she does it at last.',
'd10.doing':'It is not you who has stopped her. You only asked, and then waited long enough for her to answer honestly.',
'd10.yield':'The word goes into the oak and does not come out. You lie on the heaving ground with your hand over your own mouth, knowing exactly who has paid for that.',
'd10.locket':'It is still warm from her. She closes your fingers round it with her own, which are very cold and very light.',
's5.took':'It is a long time to have been angry at someone. He pulls in his empty line, looks at it and casts it out again.',
's5.name':'He says it once more to the water, carefully, the way you would say the name of someone you expect to answer.',
's5.quiet':'You sit with him until it is too dark to see the line. Neither of you mentions the gap again.',
's5.end':'You lie listening until he has finished, and then for a little while after.',
's6.open':'You picture a big mild man standing in the doorway of an empty room, looking in, with nothing at all asked of him.',
's6.used':'It is not much of an answer to a thing like that. But it is a room somebody goes into, and the door is open.',
's6.ask':'You read it through twice. Two people who cannot remember what they lost have found something they can do about it together.',
's6.end':'You do not fish with it. You put it somewhere safe.',
's7.found':'“Sorry,” says Pip, wiping his face with his sleeve. “Did I owe you money?”',
's7.note':'It takes most of an afternoon. When he has it he writes it in large letters on the back of the note, so that next time he can read both.',
's7.late':'You buy the needle. You take him home with you all the same, and Duchess walks close beside him the whole way, so that he does not wander.',
's7.end':'It is the most welcome thing that has happened all day.',
'dr2.bite':'Your finger will be sore for a week. You have never been so pleased about an injury.',
'dr2.hum':'You hum again. It tries again, gets it more wrong, and is so plainly delighted with itself that you carry on until you are hoarse.',
'dr2.food':'Afterwards it falls asleep in the bowl, round as a loaf, smoking gently from one nostril.',
'dr2.end':'You sit up late with it asleep against your neck, trying names under your breath.',
});
after({
'dr3.fly':'It manages one whole circuit before it lands, and looks every bit as surprised as you are.',
'dr3.fall':'You will have the bruises for some time. It does not apologise, but it does check that you are watching.',
'dr3.end':'You stand very still and take the weight. There will not be many more days when you can.',
'dr4.ride':'The wind takes the sound out of your mouth. Far below, very small, someone is standing in the middle of your camp, waving both arms.',
'dr4.thank':'You stand with your hand on its brow for a long time. It does not need telling that it was worth the trouble. It seems to have known all along.',
'dr4.end':'It settles round your camp for the night with its chin on its tail, and the whole town sleeps better than it has in a long while.',
'fr1.fed':'Not a word about tolls until the bowl is empty. Then she wipes her mouth and gets out the paper of her own accord.',
'fr1.seal':'If the seal is wrong then somebody at the chain is not who they say they are, or somebody in the keep is careless past belief. Either way it is worth a walk.',
'fr1.plain':'“Well, it took three sacks off me whether you know it or not,” she says, without any rancour.',
'fr1.walk':'One sack is not much. But the guards seemed to think it mattered that somebody was watching, and you will remember that.',
'fr2.calm':'“I have bought you a little time,” says Hamo. “Or you have bought it for me. We had better spend it well.”',
'fr2.heat':'The young men drift off in twos and threes, not persuaded, only tired. The billhooks go with them.',
'fr2.carry':'You put the sack-tie in your pocket. Whatever is said to you at Lowmarch, it will be said to Wenlow.',
'fr2.burn':'It felt good while the flames were high. Walking back, with the smell of it in your hair, you try to think what Lowmarch will call it.',
'fr3.yes':'The timber is stacked by nightfall and it looks very well. You keep finding reasons not to start using it.',
'fr3.catch':'Then he is warm again, and talking about harvests. But you have seen what is under it, and he knows that you have.',
'fr3.smooth':'He has been gone a quarter of an hour before you notice that you never learned where it goes.',
'fr3.no':'He turns his wagons round without the least sign of temper. That, you think, is a man who expects to have another chance.',
'fr4.blunt':'You will need something she can hold in her hand. A keep keeps books, and somebody has been writing in them.',
'fr4.quiet':'Then she is the Lady of Lowmarch again, and sends the cook for bread, and asks you quietly where you think you should begin.',
'fr4.roof':'She does not need another word from you. You watch her add it all up: the new slates, the full table, the one man who could have arranged them.',
'fr4.loud':'Maren glances at the ceiling. Whoever it was now knows that you have come, and why.',
'fr5.public':'It is done in the daylight, with everyone watching, and it cannot be taken back. Some of the people in the hall will eat less this winter because of it.',
'fr5.confess':'It is not what the law would have done. You think it may be better, and you are not entirely sure that you get to decide.',
'fr5.flee':'Maren sits with the open book until the candles are out. “I would have listened,” she says, to nobody who can hear it.',
'fr6.ring':'You pretend to be busy with the turf. She goes on looking, and you can feel her looking all the way home.',
'fr6.worn':'Odile sits back on her heels and says that it is something, at least. She does not say what.',
'fr6.raised':'Odile is quiet for the first time since you met her. Then she looks across the river to where your smoke is going up.',
'fr6.fallen':'“Tomorrow,” says Odile, rubbing her back, “we bring a man with a rope.”',
'fr7.sworn':'It is not the old oath come back whole. It is four tired people who have agreed to try, which is likely how the old one began.',
'fr7.broke':'You pull the planks out of the shallows by yourself. There will have to be another day, and it will be harder to get them to come to it.',
'fr8.keep':'So it is yours. Not a crown, and not a wall: a fire that any of them may come to, and the work of keeping it lit.',
'fr8.all':'“That is five,” says Hamo, counting on his fingers, and then he does not argue with it.',
'fr8.listen':'It is perhaps the hardest of the jobs, and the one with no end to it. Maren pulls up a stool as though to begin at once.',
});
more('d9.sangdown',null,()=>[F('thirtieth')||F('gapFilled')?'When the water is flat he sits down all at once, hoarse and very pleased, and asks if there is anything to eat.'
 :'When the water is flat he sits down all at once. “Which was the last one,” he asks. You tell him it was yours. He nods. “I will keep her,” says Brannoc, “with the others.”']);
})();
