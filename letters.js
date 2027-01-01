// SPOILERS. Letters: fuller versions of the first ones and many more, in the order they arrive.
// Loaded after words.js. A letter: {id, need: letter or chapter, until: chapter, when(), from, t, c:[[you, then, gold, neighbour]]}
(()=>{
const old={};LETTERS.forEach(l=>old[l.id]=l);
// same letter, same three answers in the same order, told at more length
const re=(id,t,...replies)=>{const l=old[id];l.t=t;replies.forEach((r,i)=>{if(l.c[i])l.c[i][1]=r});return l};
const L=(id,from,t,c,more)=>({id,from,t,c,...more});
const done_=id=>!!S.st.done[id];

re('m1','Is it true your fire keeps the snow off? My gran says nowhere does that any more, and she has been nearly everywhere as far as the end of our lane.\n\nPlease write and say what it is like. I am eight and I can read nearly all words, so you may use long ones, but not all at once.',
 'You write about the warm ground and also about the cold mornings, the wet wood and the days you did not feel like getting up. A note comes back: “I like that you have bad ones. It makes it sound true.” She keeps your letter under her pillow.',
 'You give yourself a great hall, a hundred lamps and a door as tall as three men. Her reply is full of admiration and very detailed questions about the door. You will now have to think seriously about building it.',
 'The leaf arrives still green, though you picked it a week ago. Her gran holds it up to the window for a long time and says nothing at all, and then asks for her shawl and goes to stand in the garden.');
re('m2','I am redrawing the western sheet, and there is a blot exactly where your camp should be. I could call it a blot. I have called larger things blots.\n\nHowever, a carter tells me people there are up early and feed strangers. Is it worth a dot? I charge nothing for small ones.',
 'He draws it with a little flame beside it and writes the name in his best hand. A curious reader of maps has sent you a coin on the strength of it, which he encloses, slightly inky.',
 '“Wise,” he writes back. “Large dots attract tax collectors. Small dots sleep soundly at night and are found by the people who mean to find them.”',
 '“Then it shall be our secret, and the blot may stay. I have looked after worse secrets. I once knew of a whole second bridge.”');
re('m3','Your people keep crossing at my ford and paying me in good mornings. I am fond of good mornings. I have had thirty-one years of them and I would not be without.\n\nI am fonder of coin. Also my boat has a seam that weeps. I mention both and leave the matter with you.',
 'She sends back a smoked eel wrapped in dock leaves, and the news that the river is kind this month and the sandbar below the second willow has moved.',
 'You spend an afternoon on your knees in the bottom of her boat with moss and pitch. She pays you for the second half of it and calls the first half your education.',
 '“Lamps, some nights, going upstream with nobody under them. I do not wave. I tell you because you asked, and because nobody else has.”');
re('m4','I stood on the ridge last night and watched your fire for a long while. I could hear someone laughing. I smelled whatever was in the pot.\n\nI did not come down. I have not been good at coming down, lately. Should I have?',
 'No answer comes. But in the morning there is a neat stack of split wood beside your path, more than one person could carry in one trip.',
 'A slip of bark is waiting under a stone by the ridge. “I will have to find it first,” it says. Under that, smaller: “I think it might begin with an A.”',
 '“Fair,” says the note under the stone. “I will come by daylight, when I am braver. Do not look for me on any particular day. That would frighten me off.”');
re('m5','We pour a bell at midwinter, and by our custom a stranger must name it, so that it owes nothing to any clan. You are the strangest person we have heard of this year.\n\nWhat shall it be? It will ring for two or three hundred years, so take a moment.',
 '“A slow name for a slow bell,” writes the founder. “We have cast it on the lip. It has a long low note that you keep hearing after it has stopped.”',
 '“Good. Some mornings that is all a person needs to be told, and they will hear it from every house in the hold.”',
 'There is a long silence, and then a second letter in another hand. “The founder has wept with laughing and cannot hold a pen. PORRIDGE is cast. It is a very warm-sounding bell.” A coin is folded in, for the joke.');
re('m6','I showed your letter to everybody. The baker, the goose, a boy called Perrin. Perrin says you are made up and that my gran wrote it.\n\nMy gran cannot even spell “porridge”. Send me something that proves you are not made up.',
 'The stone is still warm when she unwraps it, four days and thirty miles later. Perrin holds it for a long time and then asks, in a small voice, whether you would write to him as well.',
 'She has begun sweeping the front step every single morning, just in case. Her gran writes a line at the bottom: “You had better mean it.”',
 '“Gran says that too,” she writes. “I think you are both being difficult. I have told Perrin to believe in you or not play.”');
re('m7','I ask this of everyone who keeps a fire, and I have been asking for twenty years. I do not mean the fine mornings.\n\nOn the mornings when you do not wish to rise, when the blanket has the better argument, what is it that gets you up?',
 '“Then you are never rising alone,” Anselm writes. “Let them count on you to rest, too. The ones who love you are counting on that as well.”',
 '“A door that is open at any hour, even to somebody who has not combed his hair. I am glad you know where it is. Go through it before your feet are warm, if you can.”',
 '“An underrated virtue. Only be stubborn about being kind to yourself also. I have seen stubborn people march straight past their own supper.”');
re('m8','I came by daylight. You were busy splitting something, and it looked like good work, and so I did not interrupt.\n\nI stood there for some time. Nobody asked me what I wanted. It was very restful. I left something by the gate.',
 'A small purse of old coin, worn smooth, with a sprig of winter heather tied through the neck. There are no tracks going away from it, only one set coming.',
 'By morning the bowl is washed, dried and set upside down on a flat stone. Beside it, scratched in the frost: THANK YOU.');
re('m9','Your dot keeps getting bigger when I am not looking. I drew it the size of a barleycorn. On Monday it was a bean.\n\nI have kept the sheet under my bed and checked it at dawn. Explain yourself.',
 '“Then keep on,” he writes. “I am running out of margin and I have never been so glad to. I may have to draw you on a sheet of your own.”',
 '“I have checked. I dried the sheet before the fire, and the dot grew while it dried. The damp denies all knowledge.”');
re('m10','I drew your fire. I did not know what you look like so I drew you very tall and holding a log.\n\nGran says people who keep fires are usually tired. Are you tired? When I am old enough may I come and help keep it, so that you can sit down?',
 'She has written the date on which she turns sixteen on the wall beside her bed, in letters as large as her hand, and underneath, WOOD.',
 '“That is a lot of things,” she writes after a week. “I have started. I can light a lamp now. I only burned the one thing.”');

const NEW=[
L('p1','Nobody. A note under your cup','I do not know who is reading this. I made a promise to myself at the start of the month and I kept it for nine days and on the tenth I did not.\n\nNow it seems to me that the nine do not count. Do you think they count?',
 [['“They count. Start the tenth over.”','The note is gone by evening. A week later another appears in the same place: “Six days. I am counting the old nine as well. It makes fifteen.”'],
  ['“I have dropped mine too. We both go again.”','“Oh,” says the next note, in a rounder hand. “I thought from the look of your camp that you never did.” Under it are two small lines, as if for a tally.'],
  ['“Make the promise smaller.”','“Smaller,” it says. “I was going to read a whole book each night. I will read one page.” A month later: “I read forty tonight. By accident.”']]),
L('k1','A note pinned to your tent with an arrowhead','You were asleep. You talk. You said “not the blue pot” twice.\n\nDeer on the north slope. I took the good knife. There is food on the flat stone if the crows have left any. Eat it. You forget.',
 [['Leave her a note back','She reads it standing with her back to you. The back of her neck turns pink. That evening there is a second helping beside your bowl, and neither of you mentions it.'],
  ['Have supper waiting for her','She comes in muddy to the thighs, looks at the bowl, looks at you and sits down with a grunt. It is a very warm grunt.'],
  ['Ask what she has against the blue pot','“Nothing,” she says. “You do.”']],{when:()=>K()}),
L('o1','Orrin, on a page torn from his notebook','Forgive me for writing when I am only eight paces away. I find I say things better on paper, and also I can check afterwards that I said them.\n\nYou looked tired yesterday. I have left a packet of leaves by your bedroll. Steep them. Do not chew them. I mention it because someone chewed the last ones.',
 [['Steep them and sleep','You sleep ten hours without turning over. At breakfast Orrin studies your face, makes a small tick in the margin and looks extremely pleased.'],
  ['Thank him in writing','He reads your note twice, folds it into the front of the notebook and will not say why. Later you see him read it again.'],
  ['“Are you looking after yourself?”','A long pause before the reply. “I will eat something,” he writes. A second note follows an hour later. “I have eaten something. I thought you would like to know.”']],{when:()=>O()}),
L('n5','Bette Ashe, by a boy on foot','My bees have been restless three evenings running and I have nobody sensible to tell.\n\nIt is nothing you need do anything about. Only my mother always said a worry told is a worry halved, and you are the nearest person who will not laugh.',
 [['“Tell me all of it.”','Four pages come back, mostly about one particular queen. At the end: “Well. Now that I have written it down it is mice. It is obviously mice.” It was mice.'],
  ['“Would you like someone to sit up with you?”','She says not, and then she says perhaps. One of your people walks over with a lantern. He comes back at dawn with a pot of honey and a great many opinions about queens.']],{need:'c1'}),
L('n6','Idony, scholar, very small writing','I have found a clerk’s copybook from the old empire and I cannot stop reading it. He practises his letters. He complains of his feet. On one page he writes the same girl’s name seven times and crosses out six.\n\nWhy should that make me cry? It was three hundred years ago.',
 [['“Because he was as real as you are.”','“I had been treating him as evidence,” she writes. “I have copied his complaint about his feet into the front of my own book, so that he is not only evidence.”'],
  ['“Go to bed, Idony.”','“Yes,” she writes, and then three more pages, and then, at the very bottom, slanting off the edge: “yes”.'],
  ['“What was the name?”','“That is the odd thing. I have read it a dozen times tonight and I could not write it here if you paid me.” Under this she has drawn, without comment, a small closed eye.']],{need:'c1'}),
L('n7','Gorran, who cuts names','I am not a writing man. A child is writing this for me.\n\nA family has asked for a stone for their grandfather and they want it to say something fine. He was not fine. He was bad tempered and he mended everybody’s roofs. What do I cut?',
 [['“HE MENDED OUR ROOFS.”','“Cut it this morning,” comes the answer. “The widow looked at it a long time and said that was him, and then she shouted at it, affectionately.”'],
  ['“Ask each of them for one true thing.”','The stone, he reports, now says ROOFS. TEMPER. PEARS. He does not know about the pears. The family would not explain.']],{need:'c1'}),
L('n8','A mother in the fen','You will not know me. My girl is six and she will not sleep since the lamps went out that night. She says the dark has people in it who want to be asked in.\n\nWhat do you say to yours, when it is dark?',
 [['Send her a lamp and wick','A slip of wet paper comes back with a child’s drawing of a very large flame and a very small person beside it, both smiling. “She slept,” it says underneath.'],
  ['“Tell her she need not answer.”','“She has made it a rule,” the mother writes. “No answering after supper. She has applied it to me as well.”']],{need:'c5'}),
L('n9','Pip Marrowby, on the back of a receipt','Friend! Duchess has eaten my good hat and I am writing to you because she cannot read and cannot therefore enjoy it.\n\nNews is extra unless bad. This is middling, so: half price. People downriver are asking which camp has the warm ground. I told them the wrong one. You are welcome.',
 [['Send him a hat','“It is the ugliest hat I have ever owned,” he writes, “and I am never taking it off.” A coin is sewn into the corner of the page.',2],
  ['“Who is asking, Pip?”','The reply is a long time coming and very short. “People who pay. Do not ask me which ones.” Then, crossed through but readable: “Keep your fire high.”']],{need:'c2',until:'c10'}),
L('h1','Hamo Penrose, a knotted cord with a slip','The cord has three knots. That means I speak for others.\n\nThe others are my sons. They wish to know whether you would take one of them for a season to learn how you run your fire. I wish to know which one you could stand.',
 [['“Send the eldest.”','The eldest arrives, sharpens everything in sight out of habit, and goes home six weeks later able to sit still. Hamo sends a single knot, tied with great care.',0,'hamo'],
  ['“Let them decide between them.”','“They have been deciding for nine days,” he writes. “The mill has never been so quiet. I thank you.”',0,'hamo']],{need:'fr3'}),
L('r1','Corin Vell, on very good paper','My dear neighbour. I have been thinking of you, and of your roof, and of the weather.\n\nI have forty beams seasoned and no immediate use for them. Say the word and they are yours. No terms. Well. No terms that need trouble us now.',
 [['“Thank you, but what terms later?”','“How sharp you are,” he writes, with evident pleasure. He does not answer the question. The beams do not arrive.',0,'corin'],
  ['“I will buy two, at a fair price.”','The two beams come with a bill made out to the last copper, and underneath, in another mood: “You are a very tiring person to be generous to.”',-2,'corin']],{need:'fr3',until:'fr7'}),
L('n10','Tobin Crane, every figure ruled','I enclose a table. It shows what a camp of your size should set by for winter: grain, wood, salt and oil, month by month, with a fifth over.\n\nI was a fifth short. That is the whole of the story, really, if you leave out what I did about it.',
 [['Follow his table','You find you are short of salt and long on wood, and you put it right while there is time. He returns your figures with one small correction and the word “good” underlined.',0,'tobin'],
  ['“A fifth over for bad luck. What for bad weeks of one’s own?”','He is a long while answering. “A person should keep a fifth over for that too,” writes Tobin. “I had not thought to.”',0,'tobin']],{need:'fr5',when:()=>!F('fled')}),
L('n11','Odile Farrow, floury thumbprint','I have been walking out to those stones. I cannot tell you why. I sit on the one that was lying down and eat something.\n\nMy grandmother said nine and I believed her as a child and then I stopped. I am fifty-three. It is a strange age to find out your grandmother was right.',
 [['“What else was she right about?”','A list follows, covering both sides. It includes onions, patience, a cure for chilblains and one man called Bertram.',0,'odile'],
  ['“Shall we sit there together some day?”','“Bring something to eat,” she writes. “Not your porridge.”',0,'odile']],{need:'fr6'}),
L('w1','A page in your own handwriting','If you are reading this, I hid it well enough. I am writing on a clear evening when everything makes sense, for one when it does not.\n\nYou have done more than you think. You are allowed to be tired. Do the next small thing, and then go to bed.',
 [['Keep it where you will find it again','You fold it into the lining of your pack. You do not remember writing it. The handwriting is certainly yours.'],
  ['Write the next one','You sit and set down what is good about this evening, as exactly as you can, for whoever you will be on a worse one. It takes longer than you expect, because there is more than you expected.']],{need:'c9'}),
L('s1','A clan mother of Skarn','Our singers tell us you keep your people’s names by talking of them. We keep ours by singing. There is argument here about which is better.\n\nI am old and have no patience for the argument. Send me one name and what the person was like, and I will have it sung beside ours.',
 [['Send the name of someone who taught you something','Months later a trader passes, humming. It takes you a moment to hear the name inside the tune. He does not know whose it is. He only likes it.'],
  ['Send the names of everyone in camp','“Greedy,” she writes, and encloses a small iron bell. “All of them sung. It ran long. Nobody left.”',1]],{need:'c9'}),
L('q1','Seraphe, without a seal','I am not writing as a queen. I have tried it and the pen will not move.\n\nI walk the east hall at night. Tell me something ordinary that happens where you are. Anything at all, so long as nothing is lost in it.',
 [['Tell her about the morning’s porridge','One line comes back, some days later: “Burnt on the bottom. I read it four times. Please send another.”'],
  ['Tell her about someone learning something','She replies that she read it aloud to her husband, who asked to hear the end again, and that they sat together afterwards until the lamp went out.']],{need:'d4',until:'d9'}),
L('q2','Aldric, who calls himself only a fisherman','My wife says I may write to you. I am the fisherman at Ilvane who is also the other thing.\n\nShe slept through last night. All of it. I sat up and watched her do it. I wanted to tell somebody and there is nobody at court I can tell.',
 [['“I am very glad. Did you sleep?”','“No,” he writes, and then, two days later: “I did as you suggested, which you did not actually suggest. Nine hours.”'],
  ['“Stay near her. It will come and go.”','“I know how tides work,” says the king, and encloses a very small, very bright lure, “and I had not thought of it that way.”',1]],{need:'d9'}),
L('m11','Mab, at Heron Ford','Saw an otter teaching two young ones to cross below the ford. One did it. One sat on the bank and screamed for the whole of the morning.\n\nAt noon the screamer crossed. Same water. I thought you might like to know.',
 [['“Which one are you?”','“Screamer,” she writes. “Thirty-one years a ferrywoman and I cried for a week before my first crossing. Do not tell anybody.”'],
  ['Send her a coin for the story','“Stories are free,” she writes, and keeps the coin.',-1]],{need:'m3'}),
L('m12','Brother Anselm','A woman came to me who says she has failed at the same thing for eleven years. She wept.\n\nI told her that a person who has begun again for eleven years has not yet stopped. She did not believe me. I thought you keep company with such people. What would you have said?',
 [['“That she does not have to win it today.”','“I will tell her that, and stay while she thinks about it,” he writes. “The staying is the larger part. I forget it more often than you would think.”'],
  ['“Ask who she has told.”','“Only me,” comes the answer, a week on. “Now also her sister. The sister said ‘me too’. They have agreed to knock on each other’s walls in the mornings.”']],{need:'m7'})
];
// weave the new ones in among the first ones so the post stays varied
const order=['m1','n1','p1','m2','k1','m3','n5','m4','n2','n6','m5','o1','n9','m6','n3','n7','h1','m7','n8','r1','m8','n10','w1','m9','n11','m11','s1','m10','n4','q1','m12','q2'];
const all={};[...LETTERS,...NEW].forEach(l=>all[l.id]=l);
LETTERS.splice(0,LETTERS.length,...order.map(id=>all[id]).filter(Boolean),...Object.values(all).filter(l=>!order.includes(l.id)));
})();
