// SPOILERS. Letters: fuller versions of the first ones and many more, in the order they arrive.
// Loaded after words.js. A letter: {id, need: letter or chapter, until: chapter, when(), from, t, c:[[you, then, gold, neighbour]]}
(()=>{
const old={};LETTERS.forEach(l=>old[l.id]=l);
// same letter, same answers in the same order, told at more length. says: new words for the answers themselves
const re=(id,t,replies,says)=>{const l=old[id];l.t=t;replies.forEach((r,i)=>{if(l.c[i])l.c[i][1]=r});(says||[]).forEach((r,i)=>{if(r&&l.c[i])l.c[i][0]=r});return l};
const L=(id,from,t,c,more)=>({id,from,t,c,...more});

re('m1','Is it true that the ground is hot where you live? My gran says nowhere does that any more, and she has been nearly everywhere as far as the end of our lane.\n\nPlease write and say what is under it. I am eight and I can read nearly all words, so you may use long ones, but not all at once.',
 ['You write about the stone, and the knocking, and how you are sometimes frightened of it. A note comes back: “I like that you are frightened. It makes it sound true.” She keeps your letter under her pillow.',
 'You give yourself a great hall, a hundred lamps and a sword as tall as three men. Her reply is full of admiration and very detailed questions about the sword. You will now have to think seriously about finding one.',
 'The leaf arrives still green, though you picked it a week ago. Her gran holds it up to the window for a long time and says nothing at all, and then asks for her shawl and goes to stand in the garden, facing north.']);
re('m2','I am redrawing the western sheet, and there is a blot exactly where your camp should be. I could call it a blot. I have called larger things blots.\n\nHowever, this one comes back when I scrape it off. Is there something there? I charge nothing for small dots.',
 ['He draws it with a little flame beside it and writes the name in his best hand. The blot does not come back. A curious reader of maps has sent you a coin on the strength of it, which he encloses, slightly inky.',
 '“Wise,” he writes back. “Large dots attract tax collectors. Small dots are found by the people who mean to find them.”',
 '“Then it shall be our secret, and the blot may stay. I have looked after worse secrets. I once knew of a whole second bridge.”']);
re('m3','Your people keep crossing at my ford and paying me in good wishes. I am fond of good wishes. I have had thirty-one years of them and I would not be without.\n\nI am fonder of coin. Also something has been at my boat. I mention both and leave the matter with you.',
 ['She sends back a smoked eel wrapped in dock leaves, and the news that the river is quiet this month and the sandbar below the second willow has moved. Sandbars, she adds, do not usually move upstream.',
 'You spend some hours on your knees in the bottom of her boat with moss and pitch, filling in what are quite clearly tooth marks. She pays you for the second half of it and calls the first half your education.',
 '“Lamps, now and then, going upstream with nobody under them. I do not wave. I tell you because you asked, and because nobody else has.”']);
re('m4','I stood on the ridge and watched your fire for a long while. I could hear someone laughing. I smelled whatever was in the pot.\n\nI did not come down. I have been dead for some time, and it makes people awkward. Should I have?',
 ['No answer comes. But there is a neat stack of split wood beside your path, more than one person could carry in one trip, and the axe that did it has been put back where it was.',
 'A slip of bark is waiting under a stone by the ridge. “I am not sure that I still have one,” it says. Under that, smaller: “I think it might begin with an A.”',
 '“Fair,” says the note under the stone. “I will come where you can see me, when I am braver. Do not shoot. It would not hurt me, but it would hurt my feelings.”']);
re('m5','When we pour a great bell, by our custom a stranger must name it, so that it owes nothing to any clan. You are the strangest person that we have heard of this year.\n\nWhat shall it be? It will be rung when something comes up the pass, for two or three hundred years, so take a moment.',
 ['“A slow name for a slow bell,” writes the founder. “We have cast it on the lip. It has a long low note, and the dogs will not come near it.”',
 '“Good. It is a fighting name. We rang it once to try it, and something in the pass turned round and went home.”',
 'There is a long silence, and then a second letter in another hand. “The founder has wept with laughing and cannot hold a pen. PORRIDGE is cast. The hollow will be very confused.” A coin is folded in, for the joke.']);
re('m6','I showed your letter to everybody. The baker, the goose, a boy called Perrin. Perrin says you are made up and that my gran wrote it.\n\nMy gran cannot even spell “porridge”. Send me something that proves you are not made up.',
 ['The stone is still hot when she unwraps it, four days and thirty miles later. Perrin holds it for a long time and then asks, in a small voice, whether you would write to him as well.',
 'She has begun sweeping the front step every single day, just in case. Her gran writes a line at the bottom: “You had better mean it.”',
 '“Gran says that too,” she writes. “I think you are both being difficult. I have told Perrin to believe in you or not play.”']);
re('m7','I ask this of everyone who keeps a fire over something that wants to get out. I have been asking for twenty years.\n\nOn the days when it is loudest, and your blanket has the better argument, what is it that gets you up?',
 ['“Then you are not holding it alone,” Anselm writes. “That is the whole trick of it. I have known strong men who went down in a week, because they told nobody.”',
 '“A good answer, and an old one. Something down there dislikes it very much. Do it out loud, if you can, and stand where it can hear you.”',
 '“An underrated virtue,” he writes. “I have seen it hold a door that iron would not. Only remember to eat. I have seen stubborn people march straight past their own cooking pot.”']);
re('m8','I came down, where you could have seen me. You were busy splitting something, and it looked like good work, and so I did not interrupt.\n\nThe fire went blue when I walked past it. I am sorry about that. I have left something by the gate.',
 ['A small purse of old coin, worn smooth, with a sprig of heather tied through the neck. The face on the coins is that of a king that nobody has heard of. There are no tracks at all.',
 'When you go back the bowl is washed, dried and set upside down on a flat stone. Beside it, drawn in the dust with one finger: THANK YOU. IT WENT STRAIGHT THROUGH ME BUT IT WAS LOVELY.']);
re('m9','Your dot keeps getting bigger when I am not looking. I drew it the size of a barleycorn. A week later it was a bean.\n\nI have locked the sheet in a drawer. I have sat on the drawer. Explain yourself.',
 ['“Then keep on,” he writes. “I am running out of margin and I have never been so glad to. I may have to draw you on a sheet of your own.”',
 '“I have checked. I dried the sheet before the fire, and the dot grew while it dried. The damp denies all knowledge.”']);
re('m10','I drew your fire. I did not know what you look like so I drew you very tall and holding an axe. I drew the thing under the stone as well. Gran has asked me not to do that again, because it moved.\n\nWhen I am old enough may I come and help keep it in?',
 ['She has written the date on which she turns sixteen on the wall beside her bed, in letters as large as her hand, and underneath, AXE.',
 '“That is a lot of things,” she writes after a week. “I have started. I can light a lamp now. I only burned the one thing.”']);

const NEW=[
L('p1','Nobody. A note under your cup','I do not know who is reading this. I swore to something in the well that I would leave it a coin every day, and I did it for nine days, and on the tenth I did not.\n\nIt has not said anything. Do you think that the nine count?',
 [['“They count. Start the tenth over.”','The note is soon gone. A week later another appears in the same place: “Six days. I am counting the old nine as well. So is it, I think. It has started leaving change.”'],
  ['“I have dropped mine too. We both go again.”','“Oh,” says the next note, in a rounder hand. “I thought from the look of your camp that you never did.” Under it are two small lines, as if for a tally.'],
  ['“Ask it for a smaller promise.”','“It says a button will do,” says the next note. “It likes buttons. I wish that I had asked before.”']]),
L('k1','A note pinned to your tent with an arrowhead','Somebody was standing outside your tent. I have seen to it.\n\nDeer on the north slope. I took the good knife. There is food on the flat stone if the crows have left any. Eat it.',
 [['Leave her a note back','She reads it standing with her back to you. The back of her neck turns pink. The next time there is food there is a second helping beside your bowl, and neither of you mentions it.'],
  ['Have something hot waiting for her','She comes in muddy to the thighs, looks at the bowl, looks at you and sits down with a grunt. It is a very warm grunt.'],
  ['Ask who was standing outside your tent','“Nobody,” says Kestra. She is cleaning the good knife. “That was what was wrong with him.”']],{when:()=>K()}),
L('o1','Orrin, on a page torn from his notebook','Forgive me for writing when I am only eight paces away. I find that there are things I would rather not say aloud this close to the stone.\n\nI have left a packet of leaves by your bedroll. Steep them and drink it before you lie down. You will not dream of the stair. Do not chew them. I mention it because someone chewed the last ones.',
 [['Steep them and drink it','You sleep ten hours without once going near a stair. Orrin studies your face afterwards, makes a small tick in the margin and looks extremely pleased.'],
  ['Thank him in writing','He reads your note twice, folds it into the front of the notebook and will not say why. You see that there are others in there, folded the same way. Some of them are very old.'],
  ['“How did you know about the stair?”','A long pause before the reply. “You talk,” he writes. It is a good answer. It would be a better one if he had not crossed out a different one first.']],{when:()=>O()}),
L('n5','Bette Ashe, by a boy on foot','My bees have been restless for three days and I have nobody sensible to tell.\n\nThey have stopped up the door of the hive on the north side. All forty-two of them. I thought that somebody to the north of me ought to know.',
 [['“Tell me all of it.”','Four pages come back, mostly about one particular queen. At the end: “They’ve opened up again. Whatever it was has gone round us. I’d look to your south side if I were you.”'],
  ['“Would you like someone to sit up with you?”','She says not, and then she says perhaps. One of your people walks over with a lantern and a spear. He comes back with a pot of honey, a great many opinions about queens and a broken spear, and will only talk about the queens.']],{need:'c1'}),
L('n6','Idony, scholar, very small writing','I have found a clerk’s copybook from the last year of the empire and I cannot stop reading it. He practises his letters. He complains of his feet. On one page he writes the same girl’s name seven times and crosses it out seven times, and the last time he has gone through the paper.\n\nI have only just noticed that when I shut the book, the scratching goes on.',
 [['“Shut the book. Put something heavy on it.”','“I have put the other books on it,” she writes. “And then the desk. Thank you. It was getting rather loud.”'],
  ['“Go to bed, Idony.”','“Yes,” she writes, and then three more pages, and then, at the very bottom, slanting off the edge: “yes”.'],
  ['“What was the name?”','“That is the odd thing. I have read it a dozen times and I could not write it here if you paid me. My hand will not do it.” Under this she has drawn, without comment, a small closed eye.']],{need:'c1'}),
L('n7','Gorran, who cuts names','I am not a writing man. A child is writing this for me.\n\nA family has asked for a stone for their grandfather. He has got up twice. They want it to say something that will keep him down. He was bad tempered and he mended everybody’s roofs. What do I cut?',
 [['“THE ROOFS ARE ALL MENDED.”','“Cut it,” comes the answer. “The ground gave a sort of grunt. He has not stirred since. The widow says that is the first time he ever took anybody’s word for it.”'],
  ['“Ask each of them for one true thing.”','The stone, he reports, now says ROOFS. TEMPER. PEARS. It has worked. He does not know about the pears. The family would not explain.']],{need:'c1'}),
L('n8','A mother in the fen','You will not know me. My girl is six, and she will not settle since the lamps went out. She says that there are soldiers standing in the reeds, asking to be let in.\n\nThere are. What do you say to yours?',
 [['Send her a lamp and wick','A slip of wet paper comes back with a child’s drawing of a very large flame, a very small person beside it and a row of helmets a long way off. “They went,” it says underneath.'],
  ['“Tell her that she need not answer.”','“She has made it a rule,” the mother writes. “No answering. She has applied it to me as well. The soldiers stood about for a bit, and then one of them saluted her, and they went.”']],{need:'c5'}),
L('n9','Pip Marrowby, on the back of a receipt','Friend! Duchess has eaten my good hat and I am writing to you because she cannot read and cannot therefore enjoy it.\n\nNews is extra unless bad. This is middling, so: half price. People downriver are asking which camp has the warm ground. I told them the wrong one. You are welcome.',
 [['Send him a hat','“It is the ugliest hat I have ever owned,” he writes, “and I am never taking it off.” A coin is sewn into the corner of the page.',2],
  ['“Who is asking, Pip?”','The reply is a long time coming and very short. “People who pay. Do not ask me which ones.” Then, crossed through but readable: “Keep your fire high.”']],{need:'c2',until:'c10'}),
L('h1','Hamo Penrose, a knotted cord with a slip','The cord has three knots. That means I speak for others.\n\nThe others are my sons. They wish to know whether you would take one of them for a month, to learn how you hold that fire. I wish to know which one you could stand.',
 [['“Send the eldest.”','The eldest arrives, sharpens everything in sight out of habit, kills something in the woodpile that you had not known was there, and goes home able to sit still. Hamo sends a single knot, tied with great care.',0,'hamo'],
  ['“Let them decide between them.”','“They have been deciding for nine days,” he writes. “The mill has never been so quiet. I thank you.”',0,'hamo']],{need:'fr3'}),
L('r1','Corin Vell, on very good paper','My dear neighbour. I have been thinking of you, and of your roof, and of what may be coming.\n\nI have forty beams seasoned and no immediate use for them. Say the word and they are yours. No terms. Well. No terms that need trouble us now.',
 [['“Thank you, but what terms later?”','“How sharp you are,” he writes, with evident pleasure. He does not answer the question. The beams do not arrive.',0,'corin'],
  ['“I will buy two, at a fair price.”','The two beams come with a bill made out to the last copper, and underneath, in another mood: “You are a very tiring person to be generous to.”',-2,'corin']],{need:'fr3',until:'fr7'}),
L('n10','Tobin Crane, every figure ruled','I enclose a table. It shows what a camp of your size should set by against a siege: grain, wood, salt and oil, month by month, with a fifth over.\n\nI was a fifth short. That is the whole of the story, really, if you leave out what I did about it.',
 [['Follow his table','You find that you are short of salt and long on wood, and you put it right while there is time. He returns your figures with one small correction and the word “good” underlined.',0,'tobin'],
  ['“What about a siege by something that does not eat?”','He is a long while answering. “Then salt,” writes Tobin. “A great deal of salt. Across the doors. I looked it up.”',0,'tobin']],{need:'fr5',when:()=>!F('fled')}),
L('n11','Odile Farrow, floury thumbprint','I have been walking out to those stones. I cannot tell you why. I sit on the one that was lying down and eat something.\n\nI am fairly sure that there were ten of us the last time. Stones, I mean. And me. I counted twice.',
 [['“Count them again, and bring salt.”','“Nine,” she writes. “And a very deep hole where I had been sitting next to the other one. I have spoken to it about manners. I shall bring the salt regardless.”',0,'odile'],
  ['“Shall we sit there together some day?”','“Bring something to eat,” she writes. “Not your porridge. Bring that sword as well.”',0,'odile']],{need:'fr6'}),
L('w1','A page in your own handwriting','If you are reading this then it got in again, and you do not trust your own head. Good. Do not. Trust this.\n\nYou are not hollow. Look at the ground. That is your shadow, and it is yours. Now get up, and put some wood on.',
 [['Keep it where you will find it again','You wrote it when the shadows were fading, in a great hurry, and hid it from yourself. You fold it into the lining of your pack. You may want it.'],
  ['Write another one','You sit and set down everybody’s name, and one thing about each that nothing could fake. It takes longer than you expect. You feel a good deal safer when it is done.']],{need:'c9'}),
L('s1','A clan mother of Skarn','Our singers say that you held off a taking, down there in the soft country, and that most of you are still yourselves. There is argument here about whether that is possible.\n\nI am old and have no patience for the argument. Send me one name, and what the person did, and I will have it sung.',
 [['Send the name of someone who stood next to you','Months later a trader passes, humming. It takes you a moment to hear the name inside the tune. He does not know whose it is. He only likes the part with the shouting.'],
  ['Send the names of everyone in camp','“Greedy,” she writes, and encloses a small iron bell. “All of them sung. It ran long. Nobody left.”',1]],{need:'c9'}),
L('q1','Seraphe, without a seal','I am not writing as a queen. I have tried it and the pen will not move.\n\nI walk the east hall. The horse rocks when I go past it. Tell me something ordinary that happens where you are. Anything at all, so long as nobody in it is dead.',
 [['Tell her about the porridge','One line comes back, some days later: “Burnt on the bottom. I read it four times. Please send another.”'],
  ['Tell her about the goat on the roof','She replies that she read it aloud to her husband, who asked to hear the end again. It is the first time in months, she says, that anyone in that palace has laughed, and two of the guards drew their swords.']],{need:'d4',until:'d9'}),
L('q2','Aldric, who calls himself only a fisherman','My wife says that I may write to you. I am the fisherman at Ilvane who is also the other thing.\n\nI have had the cellar filled with sand, and then with stone, and then I had a chapel built on top. I go down and put my ear to the floor. It is quiet. I wanted to tell somebody.',
 [['“Good. Keep listening.”','“Every day,” he writes. “I take a line and a hook with me. I do not know why. It makes me feel that I am the one who is fishing.”'],
  ['“What is on top of the chapel?”','“A bell,” says the king, and encloses a very small, very bright lure, “and a wooden horse. It has not moved.”',1]],{need:'d9'}),
L('m11','Mab, at Heron Ford','Saw an otter teaching two young ones to cross below the ford. One did it. One sat on the bank and screamed the whole time.\n\nThen I saw what it was screaming at. I have moved the boat. I thought that you might like to know.',
 [['“What was it?”','“Long,” she writes. “I did not stay for the other end. The otters are in the boat with me. They are no help at all.”'],
  ['Send her a coin for the warning','“Warnings are free,” she writes, and keeps the coin.',-1]],{need:'m3'}),
L('m12','Brother Anselm','Another keeper came to me. She has held a door in the east for eleven years. It got past her twice, and she wept to tell me of it.\n\nI said that a person who has shut a door again for eleven years has not yet lost it. What would you have said?',
 [['“That twice is not very many.”','“She laughed,” he writes. “I had not thought that she could. She has gone back, with a new bar for the door and my second-best mace.”'],
  ['“Ask whether she is holding it alone.”','“She was,” comes the answer, a week on. “Her sister has gone to stand the other half. They knock on the wall to each other. Three for all is well. I hear that it drives the thing behind the door quite mad.”']],{need:'m7'})
];
// weave the new ones in among the first ones so the post stays varied
const order=['m1','n1','p1','m2','k1','m3','n5','m4','n2','n6','m5','o1','n9','m6','n3','n7','h1','m7','n8','r1','m8','n10','w1','m9','n11','m11','s1','m10','n4','q1','m12','q2'];
const all={};[...LETTERS,...NEW].forEach(l=>all[l.id]=l);
LETTERS.splice(0,LETTERS.length,...order.map(id=>all[id]).filter(Boolean),...Object.values(all).filter(l=>!order.includes(l.id)));
})();
