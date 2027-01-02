// SPOILERS. What each quest is, and the longer telling of how it went. Also the newer quest chains.
// Loaded after life.js. QUEST_SAY is shown on the quest card. The four results are: great, fine, poor, badly.
const QUEST_SAY={},CHAIN_END={};
function Q(id,say,great,fine,poor,badly){
 QUEST_SAY[id]=say;
 const q=[...QUESTS,...STORY_QUESTS,...JOBS].find(x=>x.id===id);
 if(q&&great)q.o=[great,fine,poor,badly];
}

// ---------- new quest chains ----------
chain('hive','Bette’s Hives','Two hives now stand by your fire. +8 gold.','c1',[
 ['Find the swarm’s old hedge',1,2,'wits',6,[330,640],['','','','']],
 ['Feed the hives',2,2,'spirit',7,[300,690],['','','','']],
 ['Move two hives home',1,3,'might',7,[320,660],['','','','']]]);
chain('goat','The Goat Called Biscuit','A small, rude goat now lives in your camp. +8 gold.','c1',[
 ['Follow the nibbled trail',1,1,'wits',5,[362,492],['','','','']],
 ['Negotiate with the goat',1,2,'spirit',6,[380,520],['','','','']],
 ['Build a pen she cannot argue with',2,3,'might',7,'home',['','','','']]]);
chain('well','The Dry Well','A stone well now stands in your camp. +8 gold.','c2',[
 ['Walk the ground for water',1,2,'lore',6,'home',['','','','']],
 ['Dig down to it',2,4,'might',8,'home',['','','','']],
 ['Line the shaft with stone',3,4,'wits',7,'home',['','','','']]]);
chain('lamp','The Lamps of the Fen','A fen lamp now burns by your path. +8 gold.','c5',[
 ['Carry oil to Lantern Fen',3,4,'wits',7,'fen',['','','','']],
 ['Write down the names to be relit',2,5,'lore',8,'fen',['','','','']],
 ['Keep watch while they light them',2,8,'spirit',8,'fen',['','','','']]]);
chain('wall','A Wall for Names','A long stone of names now stands in your camp. +8 gold.','c8',[
 ['Gather names along the river',2,4,'wits',7,'ford',['','','','']],
 ['Quarry one long slab',3,6,'might',8,[420,330],['','','','']],
 ['Cut every name',2,8,'lore',9,'home',['','','','']]]);
Object.assign(NIGHT,{hive1:-2,hive2:-1,hive3:2,goat1:-2,goat2:-1,goat3:-1,well1:-1,well2:-1,lamp1:-1,lamp2:-2,lamp3:2,wall2:-2});

// ---------- everyday quests ----------
Q('fish','The water at Heron Ford runs shallow and clear, and the trout lie in behind the old wheel ruts. Take a line and an hour and see what they make of you. It is cheap, quick and hard to get hurt doing.',
 'The ford was boiling with trout. You could hardly get the hook in the water before something took it, and you walked home bent sideways under the string.',
 'A decent string of fish and dry boots. You sat long enough to watch a heron show you how it is really done, and took notes.',
 'One small, resentful perch. You looked at each other for some time, and then you put it in the pot, where it did not go far.',
 'A slick stone, a cold bath and nothing whatever to show for it. The heron watched the entire thing and did not have the manners to look away.');
Q('forage','The near wood gives something in every season to a patient eye: fungus on the fallen trunks, honey in hollow trees, roots under the leaf litter. Two hours with a basket and your head down.',
 'Morels, a crust of wild honey and a whole bank of feverleaf nobody had found. You came back with the basket full, your shirt tied up as a second basket, and very pleased with yourself.',
 'A basket full enough to trade, and you know now where the good patch is.',
 'Mostly nettles. Nettle soup is a real food. You will go on telling people that until somebody believes you.',
 'You were so sure about those berries. What followed was very long and took place mostly behind a tree.');
Q('patrol','Someone should walk the white-marked trees that ring your ground, look for tracks and cold fires, and see that nobody has been cutting. Three hours, and take something sharp.',
 'You came round a bend on two cutthroats dividing up somebody else’s goods. They left in a hurry and did not take the goods with them. Every white mark is whole.',
 'The marks are whole and the paths are quiet. One old camp, long cold. Nothing to report is a very good report.',
 'Tracks, hours of tracks, going in a large circle. About the third lap you recognised your own.',
 'The thorns were thick and something was standing very still in the thickest part of them. You got away, which is the most that can be said.');
Q('vigil','Sit the night through under Grandmother Oak with your back to her trunk and no fire. Eight long hours. People who have done it say the dark is not as empty as it looks.',
 'A still, clear night. Toward dawn you must have closed your eyes, because when you opened them something small and bright had been set on the root beside your hand.',
 'The leaves murmured until it grew light, though there was no wind. You would not call it talking. It did feel very much like company.',
 'Sleep won, and won early. You woke stiff, cold and with a leaf stuck to your cheek.',
 'Bad dreams, one after another, and on waking from the worst of them you rolled off the root in the dark and landed badly.');
Q('hunt','The deer keep to the deepest part of the Mossdeep, and so do the things that eat them. It is five hours of walking slowly, standing still and being downwind, and there is meat for a week in it if it goes well.',
 'A great stag, taken cleanly at the first shot. You stayed beside him and said the thanks that are said, and it took four of you to carry him home.',
 'Two hares and a fat grouse. Nobody will sing about it, and nobody will go hungry.',
 'One thin squirrel, after five hours. He looked as though he had been having a hard year as well.',
 'The boar had his own opinions about who was hunting whom. You spent a good while up a tree and limped all the way back.');
Q('gully','West of camp the ground drops into a gully choked with fern, where the birds stop singing at a line that you could mark with your foot. Go down and find out what is there. Bring your wits and do not go far in fog.',
 'Under the fern you found cut steps, too square to be natural, and beside them a rotted satchel with something still good inside.',
 'You found the exact place where the birdsong stops and marked the path to it, so that nobody will walk into it by accident.',
 'Fog, then more fog. You marked half a path and are not certain which half.',
 'The floor of the gully was not floor at all, only fern over a drop. It was a long climb out on one good arm.');
Q('wenlow','Load what the camp can spare and walk it downriver to the mill village. Wenlow people pay fairly if you do not rush them, and they always know something you do not.',
 'The miller’s wife bought everything, asked for more and threw in a pie for the road. You came home with a heavy purse and three separate pieces of news.',
 'Fair prices, useful gossip and a dry corner of a hayloft. A good honest run.',
 'You haggled like someone who wanted to be liked. They liked you very much.',
 'Two men stepped out of the reeds on the river path. You kept your skin and very little else.');
Q('aqueduct','The old imperial arches march east across the country, and where they have fallen there is cut stone, lead and now and then something the builders meant to keep. Ten hours, there and back.',
 'Behind a fallen keystone sat an imperial strongbox with its wax seal unbroken. It had been shut since the Quiet. You opened it.',
 'Good cut stone and a handful of old coins worn nearly smooth. Worth the walk.',
 'Somebody had been over the ground long before you, and had been very thorough. You brought back a brick.',
 'An arch came down without the least warning. You were not quite under it, but you were near enough to be dug out by yourself.');
Q('skarn','The road to Skarn Hold climbs through the Weeping Pass to a gate that is nearly always shut. The clans trade iron to those who arrive politely and wait to be asked in. Twelve hours, and dress for it.',
 'They opened the gate at once. You were given guest-right, a bowl of hot broth and, on leaving, a gift for the road that it would have been rude to refuse.',
 'You traded through the hatch in the gate, fairly and in very few words, and were pointed to a dry cave to rest in.',
 'The gate stayed shut. You called up at it until your voice went, and somebody dropped a single turnip over the wall.',
 'Something in rusted armour was standing in the pass. It did not seem to have noticed that the war was over. You came home by a much longer way.');
Q('ilvane','Take a boat down the river and along the coast to the white city, where anything with the old crest on it sells for foolish money. A full day’s journey. The quays are rich and the harbour fees are richer.',
 'A steward from the palace bought the lot before you had finished unrolling it, and paid in silver without a single word about the price.',
 'A tidy profit on the quays, a fried fish from a stall and a long slow sail home with the wind behind you.',
 'Harbour fee, landing fee, stall fee and a fee for asking about the fees. You came away nearly even.',
 'The boat found the shoals in the dark. You swam, and then you walked, and the walking took considerably longer than the sailing.');
Q('marsh','Pole a borrowed boat into Lantern Fen, where the marsh folk keep lamps burning over the black water, one for each ghost. There is work there for anyone who is careful and does not ask loud questions.',
 'As you passed, a lamp that had gone dark lit itself. The fen folk saw it, and after that you could not get anyone to take your money.',
 'A long day cutting reeds and carrying oil for fair pay. Nobody said much. Something white followed the boat for a while, and lost interest.',
 'Every channel looked like the last one. You went round in circles until somebody on the bank took pity on you and waved a lamp.',
 'Something under the water took hold of your boot and did not want to give it back. You let it have the boot.');
Q('capital','Follow the broken aqueduct all the way to the walls of the dead capital. Sixteen hours. Take what you find outside the gates, and do not go in, whatever you hear.',
 'You found the road in good order and, off it, a counting house that nobody had opened. Its drawers were full. Its clerk was still at his desk, and did not look up.',
 'You mapped the way to the gates, took what lay outside them and came back with silver and an uneasy feeling.',
 'Among the arches every road looks like the road. You turned back with sore feet and a very poor map.',
 'Something on the walls noticed you. You did not stop to learn what. You ran until the city was out of sight and fell twice doing it.');
Q('rest','Bank the fire, lie down and let the hurt close up. There is no prize for going out wounded, and the work will still be there when you are whole.');

// ---------- the story’s own quests ----------
Q('t2','There is smoke on a road that nobody uses. Before whoever it is reaches you, it would be as well to know something about them. Walk out along the ruts and look without being looked at.',
 'Fresh wheel ruts, one set, and beside them the print of a single very stubborn hoof. Whoever is coming travels alone, talks to their animal and stops often to do it.',
 'Someone is camped a day down the road, singing badly. A singer that bad is not trying to creep up on anyone.',
 'By the time you get there the smoke has gone and the ashes are cold. Whoever it was has moved, and you do not know which way.',
 'You put your foot squarely in an old snare in the ruts and spent the rest of the day getting it out and limping home.');
Q('t3','The marks on the stone are too shallow to read by eye. Lay cloth over them and rub charcoal across it, and they may show you what your thumb cannot.',
 'The marks come through clean and white on the black cloth. Every letter has been cut out twice, and round the scar runs a ring of tiny closed eyes. Somebody was not hiding this name. They were locking it up.',
 'A readable rubbing. Whoever cut that name away was working fast and pressing hard, like somebody with something coming up the stairs behind them.',
 'The charcoal smears at the worst moment. You have half a rubbing, two black hands and a black nose.',
 'The stone grows hotter the longer you work at it. You come away with a burn across your fingers in the shape of a closed eye.');
Q('t5','Something has been moving about among the trees. If it is coming here, it is better met by people who can see it. Stack wood at the corners of the camp and trim every wick you own.',
 'A fire laid ready at every corner and a lamp for every hand. Nothing will get within thirty paces of you without being seen.',
 'The fires are laid and the wicks trimmed. There are one or two shadows you would have liked better lit.',
 'The wood is wet through. It smokes heroically and burns hardly at all.',
 'The log split exactly where you meant it to, and so did your hand.');
Q('t6','The oak’s roots run shallow on the south side and the ground there is hard as fired clay. Carry water to her, bucket by bucket, before you ask her for anything.',
 'You carry water until your arms shake. As you set down the last bucket a green leaf drops into your open palm, and the root beside you moves over, like a cat making room.',
 'The roots drink as fast as you pour. When you lay your hand on the bark it is as warm as a horse.',
 'You spill a good half of it on the way and water the path beautifully. She does not seem to mind much.',
 'You catch your foot on a root that you would swear was not there before. The bucket goes one way and your knee the other.');
Q('t8','People who are frightened should at least be fed. Go out and find something better than porridge for the pot.',
 'Two fat trout and an armful of wild onion. There is laughing round the fire, and for as long as the pot lasts nobody listens for the knocking.',
 'A decent, hot meal. Nobody complains out loud, which is how you know.',
 'Thin soup. Very thin. It is mostly water that has been near a vegetable.',
 'You lean too far after a fish, go into the river to your neck and cannot stop shaking for hours.');
Q('t9','People’s shadows are not behaving as they should. Go round the camp with a lamp and a slate. Count every person, and then count every shadow, and see whether the two numbers agree.',
 'They agree. You have marked down which ones are pale, and who should not be left on their own. It feels like a good thing to have.',
 'The count comes out right on the second try. Two or three of them are thinner than you would like.',
 'Somebody keeps walking through the light. You settle in the end for a rough number.',
 'Counting the outlying tents you step past the last fire, and something on the far side of it takes hold of your ankle and pulls.');
Q('t10','Word is that people of consequence are on their way. Sweep the paths, mend the benches and find the cups that do not leak. And hide the good knives.',
 'Paths swept, benches sound, the best cups set out. It looks like somewhere that matters, and everyone walks about it a little straighter.',
 'It looks tidy, provided nobody looks behind the woodpile.',
 'The bench you mended gives way again the moment you sit on it to admire your work.',
 'A roof beam you were certain of comes down across your shoulder.');
Q('u2','Grey birds have taken to sitting in the stubble in rows, all facing your fire. Find out where they are flying from before you answer anything that they bring.',
 'You lie in the cold furrows until you have worked out their line of flight, and the place where each one turns. They come from the fen.',
 'A pocketful of grey feathers and a fair idea that they come from downriver.',
 'The birds watch you watching them and give nothing whatever away.',
 'One takes fright, then all of them, straight into your face. You come home scratched and feathered.');
Q('u4','The road to the coast has not been kept in living memory. Clear it, and mark every ford a person can safely use, so that going to Ilvane is a journey and not a gamble.',
 'You clear it from end to end and set a white mark at every safe crossing. People you will never meet are going to be grateful.',
 'The road is open, more or less, and the worst ford has a stake beside it.',
 'Half the old markers are gone, and you have replaced them by guesswork.',
 'Somebody along that road did not care to have it mapped. You bring back bruises and a torn chart.');
Q('u5','Before you touch a magic like that, find out what you are when there is no light. One night beneath the oak, with no flame.',
 'A whole night without a flame. Somewhere in the middle of it your eyes learn the shapes, and one of the shapes gets up and goes away.',
 'The night passes slowly and passes all the same. You walk home steadier than you came.',
 'Within the hour you have struck a light, and you sit beside it feeling foolish until morning.',
 'Something sits down beside you in the dark and breathes. You do not move. You do not sleep for two days.');
Q('u6','When the wind is right you can hear singing high in the Hoarfangs, one man’s voice going on and on. Climb toward it and hear what kind of song it is.',
 'You get close enough to sing a line back. There is a long silence, and then the voice answers you, correcting your second note.',
 'You find cold fire rings, one after another, and catch the end of a verse on the wind.',
 'The singing stops whenever you stop to listen and starts again when you walk.',
 'A slide of loose stone comes down a slope that had no reason to move.');
Q('u7','The carvings at the foot of the oak are older than any town, and some of them are counting something. Scrape away the moss and copy what you can.',
 'Under the moss are tallies, row upon row, each row ending in the same small carving: an open mouth. You copy every one.',
 'You copy one long line of marks that might be mouths and might be moons.',
 'The moss has eaten most of it. You get a few strokes and a wet back.',
 'The bank beneath the roots gives way and takes you with it.');
Q('u9','You are going back into a city full of the hollow, and you will want light. Wenlow has oil, and one man there who knows exactly what it is worth when somebody is in a hurry.',
 'Three sealed jars of clean oil, got from a man who began by asking triple and ended by helping you load it.',
 'Enough oil for what is ahead, at a fair price.',
 'Half of it turns out to be water. It will burn, badly, with a great deal of spitting.',
 'A jar breaks on the way home, you go down on the slick of it, and your wrist very nearly goes with it.');
Q('u10','She is coming, and walls will not be much help against that. Shore them up even so. People stand better when every gap is closed and everyone knows where to be.',
 'Every gap is shut, every bucket is full and every pair of hands knows its place. The camp feels like one thing.',
 'The weak places are mostly braced. It will serve.',
 'The timber runs out with one side still standing open.',
 'A falling post catches you across the ribs and you finish the work giving directions from the ground.');

// ---------- small jobs ----------
Q('j1','The barrels by the fire are low. The spring is a short, stony walk and the buckets are heavy on the way back.',
 'Two trips and not a drop lost. The barrels are brim full before anyone else has their boots on.','The barrels are full. Your arms know about it.','About half of it arrives in the barrel and the other half in your boots.','The stones by the spring are as slick as glass, and your ankle finds that out for you.');
Q('j2','A fire that never goes out eats a great deal of wood. There is a heap of rounds waiting and an axe that wants someone to hold it.',
 'You get into the swing of it and do not stop until the stack is taller than you are. It smells wonderful.','Enough split and stacked to see out the week.','Every round has a knot in the middle of it and the axe has not been sharpened since somebody used it on a rock.','The axe glances off a knot and finds your shin.');
Q('j3','The last wind opened a long tear in one of the tents. A needle, waxed thread and an hour by the fire would save somebody a wet night.',
 'Stitches so small and even that its owner cannot find where the tear was.','It will keep the rain off, which is the job of a tent.','You close the tear and somehow open another one next to it.','The needle goes deep into your thumb, and you bleed on the canvas.');
Q('j4','Paths close over fast in the Mossdeep. Walk them with a knife and cut fresh marks at the turnings.',
 'Marks so clear that a child could follow them home from any direction.','The paths are marked, mostly clearly.','A few of your arrows point cheerfully the wrong way.','You lose the path yourself and come back hours later, scratched from head to foot.');
Q('j5','A traveller has arrived from entirely the wrong direction and needs setting right. Walk with them as far as the ford.',
 'At the water they press a coin into your hand and promise to speak well of your fire wherever they stop.','They arrive safe and dry and thank you kindly.','They complain about the path, the weather and your walking speed, without a break.','You wave them off, turn round and walk straight into a ditch.');
Q('j6','The goat is out again. She is looking at you from the other side of the stores with something in her mouth that matters.',
 'You guess where she will run before she knows it herself. A proud day.','You get the goat, eventually, and most of the thing she was eating.','The goat wins. She does not even have to try very hard.','The goat wins, and butts you in the back of the knees on her way past.');
Q('j7','The tavern’s barrels came by cart and the cart would not take the last slope. They have to be rolled.',
 'Not one barrel gets away from you. There is applause from the doorway.','The tavern is stocked and nothing is broken.','One rolls all the way back down, twice.','One rolls back over your foot and then all the way down.');
Q('j8','The new hides are stretched on frames at the lodge, waiting to be scraped before they stiffen.',
 'Soft, even and without a single nick. They will fetch real money.','A serviceable batch.','They dry as stiff as roof boards.','The scraper jumps and takes a strip off your knuckles.');
Q('j9','The shelves at the herb hut have got ahead of their labels. Sort the jars before somebody puts the wrong thing in a cup.',
 'Every root named, dated and in its place. You even find out what was ticking.','The shelves are in order.','Two jars look exactly alike. You guess, and write a question mark very large.','You lift a lid and breathe the wrong powder. The room revolves for an hour.');
Q('j10','The smith has a long piece to draw out and needs the fire held at one heat the whole while.',
 'The iron never cools once. The smith says nothing, and then asks you to come again.','A solid shift on the bellows.','The fire sags more than once and the smith sighs each time.','A spark finds its way up your sleeve.');
Q('j11','The beacon on the watchtower is smoking. Somebody must go up the ladder with a rag, a knife and fresh oil.',
 'The flame stands straight and white. It will be seen from the far hills.','The beacon burns clean again.','The wind puts it out twice while you are still holding the flint.','A rung gives way near the top and you come down by the quick road.');
Q('j12','Somebody has to stand behind the stall all morning looking as though they do not need to sell anything.',
 'Sold out before noon, including one thing you did not know was for sale.','A fair morning’s trade.','A great deal of looking and handling, and very little buying.','A man takes the takings and swings at you on the way out.');
Q('j13','The little lamps at the shrine want new wicks and a steady hand before the evening visitors come.',
 'Every wick catches at the first touch. It is very quiet in there, and you stay longer than you need to.','The candles are lit.','The old wax spits and sputters and half of them drown.','Hot wax pours across the back of your hand.');
Q('j14','Damp has got into the lower shelves. The scrolls must be unrolled and laid out by a gentle heat, one at a time.',
 'Every one saved. You read a little as you go, and find a recipe for plum cake three hundred years old.','Most of them will survive.','The ink has run badly on the best of them.','A swollen shelf comes away from the wall, with everything on it, on to you.');
Q('j15','The first job of any morning: something small and dry to wake the fire with.',
 'An armload, bone dry, and a pine cone for luck.','Enough to get the fire going.','Mostly green twigs that hiss and sulk.','A blackthorn goes clean through your glove.');
Q('j16','The snares were set at dusk. Go round them early, before something else does.',
 'Every snare has something in it. You eat well and salt the rest.','One fat rabbit. Good enough.','All sprung and all empty. Something is laughing at you.','You kneel in the wrong place and one snare catches you.');
Q('j17','The path grows stones. Nobody can explain it. Clear them before somebody carrying a pot finds one.',
 'Clear from end to end, with the big ones set along the edge as if you had meant it.','Most of the big ones are gone.','You are fairly sure you have moved the same stone twice.','The heaviest one slips and lands on your foot.');
Q('j21','Every blade in the camp is blunt. Take the whetstone and a stool and work through the pile.',
 'Every edge would split a hair. People start bringing you things to admire.','Sharp enough for the work.','One knife is somehow duller than when you began.','You test an edge with your thumb, which was the wrong way to test it.');
Q('j18','Before sleep, the fire has to be covered so that it lives until morning.',
 'It will glow till dawn without any help from anyone.','Banked and safe.','You smother half of it and have to start again with your face in the ash.','A live coal rolls out onto your boot and through it.');
Q('j19','The big pot is on. It needs stirring, seasoning and somebody who will not wander off.',
 'Someone asks for your recipe. Someone else asks for thirds.','Hot, filling and gone quickly.','It catches on the bottom and everybody can taste it.','You taste it straight off the ladle and cannot feel your tongue till morning.');
Q('j20','One slow circuit of the camp with a torch, looking at every rope and shadow, so that the others can close their eyes.',
 'All quiet, and you know it for certain, because you looked.','Nothing out of place.','The torch dies halfway round and you finish by feel.','You walk squarely into a guy rope in the dark and go down on your face.');

// ---------- errands for the towns ----------
Q('e1','Odile has baked more than her own legs will carry. Take the warm loaves down to Heron Ford before they cool.',
 'Every loaf arrives warm. The ferrywoman buys two on the spot and asks when the next lot is coming.','Delivered, with one corner nibbled that you can explain if pressed.','You arrive late with cold bread and a long story.','A wet plank, a wild grab, and the river gets more of it than anyone.');
Q('e2','The millstones at Wenlow have worn smooth and want their grooves cut again. Hamo will show you once.',
 'Hamo runs a thumb along the grooves and says nothing at all, which from him is applause.','Good enough to grind.','You learn a great deal, mostly about your knuckles.','The chisel slips, a chip flies off the stone and the miller goes very quiet.');
Q('e3','Part of the curtain wall at Lowmarch has been lying in the ditch since before its lady was born. Help put it back.',
 'A whole stretch stands true. Maren comes out in her father’s coat and carries stones beside you until dark.','The worst gap is closed.','It will hold, provided nobody leans on it.','Half of it comes down again, with you under some of it.');
Q('e4','There is fever in the keep and the people who should be nursing it are worn out. Sit up one night so that they can sleep.',
 'Toward dawn the fever breaks. The cook weeps, then feeds you until you cannot stand.','A quiet night. They are very glad not to have been alone.','You doze in the chair and wake with a guilty start.','It is a long, bad night for everyone, and you go home with the fever’s first shiver.');

// ---------- the quest chains ----------
Q('bell1','Mab, who poles the flat boat at Heron Ford, says that when the river is high there is a ringing under the water at the old landing. Nobody can say how a bell got there. Start by asking.',
 'Mab draws you a map on a plank with a burnt stick, marking the old landing, the deep hole and the place where her mother heard it best.','You learn roughly where to look, and that it rings most before bad weather.','She talks mostly about eels. Some of it may have been about the bell.','You lean over to see where she is pointing and go in. You learn nothing at all and get very wet.');
Q('bell2','You know where to look. Now somebody has to go down into cold brown water with their eyes open and feel about for bronze.',
 'Your fingers find the curve of it on the first dive, smooth and huge and half sunk in silt.','On the third dive you touch something round and very large, and surface shouting.','Cold, mud and one boot, not yours, of great age.','The current takes you under the bank and a long way down before it lets you go.');
Q('bell3','Ropes, a pair of borrowed oxen and every pair of hands you can find. Bring the drowned bell up into the air.',
 'It comes up streaming and rings one long clear note, though nothing has touched it. Everyone on the bank stops where they are.','An enormous amount of shouting, a broken rope, a second rope, and it is up.','Up it comes at last with a crack down one side. Its voice is a little hoarse.','The rope parts at the very last pull and the end of it catches you like a whip.');
Q('map1','A man at Wenlow is selling a scrap of an old map, and swears it is one of three. He has the look of someone who has sworn things before.',
 'In his hurry he wraps up a second scrap by mistake. You see no reason to trouble him with it.','One scrap, honestly come by, with half a path on it and a drawing of a ring.','It may be part of a map. It may be a very old laundry list.','You pay for it, unroll it at home and find it blank on both sides.');
Q('map2','The drawing on the first scrap is a ring of standing stones. Go out to the Antler Stones and search for what was hidden there.',
 'It was tucked in a cleft under the eighth stone, wrapped in oiled leather, waiting as though for you.','Damp, but readable. The two scraps fit together along a ragged edge.','Half of it has been eaten by something with very small teeth.','One of the stones moves. Not far, and not fast, but it moves, and your foot is under it. You leave in a hurry.');
Q('map3','The pieces together show one path and one mark. Follow it to the end.',
 'A dry cache under a slab, untouched, and carved inside the lid a name and the words FOR WHOEVER BOTHERED.','You find the spot, and most of what was put there.','Somebody got there first, long ago, and left a single button.','The path gives way under you and you slide a long way on your back.');
Q('flock1','Bramblefield has lost its sheep, the whole flock at once. There are tufts of wool on the brambles heading south.',
 'A clear trail, a tuft on every thorn and a bell lying in the path.','You pick up the trail at the second field and follow it to a valley with droppings very fresh.','Tracks of many things, none of them woolly.','You follow one deer, with great determination, for the whole of the time.');
Q('flock2','The sheep are in a blind valley, and something is sitting at the mouth of it, waiting to be hungry again.',
 'It takes one look at you, thinks better of the whole business and leaves.','A short noisy fight, which you win.','You frighten it a little way off and it settles down to wait again.','It does the seeing off.');
Q('flock3','Now walk forty sheep home. Anyone who has tried will tell you this is the hard part.',
 'Every one of them arrives, and a lamb that was not there when they set out.','All but one, who was always like that and turns up on her own the next day.','You arrive with most of a flock and no voice.','Sheep in the river, sheep in the wheat, sheep in someone’s kitchen, and you on your back in the road.');
Q('hive1','Bette has lost her best swarm and thinks it went back to an old hollow hedge south of you. Find the hedge.',
 'You hear them before you see them, a deep contented hum from the heart of a hawthorn, and two smaller colonies besides.','You find the hedge and the swarm in it, fat and well.','Many hedges. Several of them hum with wind.','You find the swarm by putting your hand in it.');
Q('hive2','The hives are light, and hungry bees are bad-tempered bees. Boil honey and grain sugar into cakes and set one in the top of each.',
 'Every hive takes its cake, and when you lay your ear to the straw each one answers you.','The cakes are in and the lids are tight.','One cake is too soft and glues a lid shut. It will have to be done again.','You lift a lid at the wrong moment and the guards come out in force.');
Q('hive3','Bette says you may have two hives if you carry them home yourself. Smoke them first, tie the lids down and do not trip.',
 'You walk them home as smoothly as two bowls of soup. They come out, look about and decide that this will do.','Both hives arrive in one piece and only mildly offended.','One hive slips in the straps, and it takes you twice as long again to put it right.','You trip. The hive does not break. It does, however, open.');
Q('goat1','A goat called Biscuit has escaped again, and her owner, who is about seven, has hired you. Follow the things that have been nibbled.',
 'A chewed rope, half a hat, one page of something important: the trail is unmistakable and leads straight to her.','You follow the nibblings as far as the ford road, and hear a bell.','Everything in the forest looks a bit nibbled once you start looking.','You find a goat. It is a different goat, with a different temper, and much larger horns.');
Q('goat2','She is on top of a woodshed, and she is not coming down until terms are agreed.',
 'You sit with your back to her and eat an apple slowly. Within the quarter hour there is a chin on your shoulder.','A long discussion, two turnips and she consents to descend.','She takes the turnip and goes higher.','She comes down very suddenly, horns first.');
Q('goat3','Build Biscuit a pen. It must be high enough, strong enough and dull enough inside that she does not mind.',
 'She tests every post in turn, finds no weakness and, after some thought, lies down in the middle of it looking pleased. The girl says she can live with you on weekends and also weekdays.','The pen holds. Biscuit regards it as a place she has chosen to be.','She is out again before you have hung up the mallet. You add another rail.','The mallet misses the post and finds your knee, while Biscuit watches.');
Q('well1','The spring is a long walk for every bucket. There may be water nearer. Look for where the rushes grow and the ground gives underfoot.',
 'A patch of deep green, not twenty paces from your fire. Put your ear to it and you can hear it moving.','You mark a likely spot where the moss stays wet.','You mark three spots, with no great confidence in any of them.','You spend an hour on your knees in the cold and find a very old drain.');
Q('well2','Take up the spade. It is a long way down through roots and clay, and someone must always stand at the top.',
 'At the height of a tall man the spade goes in and the hole begins to fill with clear, cold water as you watch.','Deep, muddy, exhausting, and at last there is water round your ankles.','Rock. You will have to come at it from the side another day.','The side of the shaft slumps in while you are at the bottom of it.');
Q('well3','A bare hole will fall in on itself. Carry river stone and lay it course by course from the bottom up.',
 'Every stone sits snug against the next. This will still be standing when the walls are gone.','The shaft is lined and capped. The first bucket is drawn with ceremony.','The courses wander. The water is good and the well is crooked.','A stone slips from the rim onto your hand.');
Q('lamp1','The lamps of the fen were blown out all at once, and the marsh folk have not the oil to relight them. A ghost without a lamp goes wandering. Take them what you can.',
 'You arrive with oil, fresh wicks and bread, and the oldest of them takes your hand in both of hers and does not let go for some time.','The oil is welcomed and poured out into a hundred small cups.','You spill a fair part of it at the landing.','The boat tips at the edge of the reeds. The oil floats and you do not.');
Q('lamp2','Every lamp burned for a ghost, and each ghost answers only to its own name. The names were on wet slips of paper, and the ink is running. Copy them out before it goes.',
 'Every slip, clearly copied, with the place where each lamp hung. Out on the water something white stops, and turns, and waits.',
 'Most of the names, legibly.',
 'Too many have already run into grey clouds. Those ones will have to go on wandering.',
 'You lean out for a slip that is drifting away, and a cold hand comes up out of the black water and gives it to you. You go in from sheer surprise.');
Q('lamp3','They are ready to light the lamps again, one name at a time, and the ghosts are coming in to watch. Someone must stand between the two until every wick has caught.',
 'Not one goes out. The ghosts come in over the water in long quiet lines, and each one stops at its own light, and stays.',
 'A few have to be lit twice. In the end every ghost has a lamp to stand by.',
 'The wind gets up and takes a good number of them.',
 'Something comes along the water that is not a ghost and does not want a lamp. You put yourself between it and the boats.');
Q('wall1','Every old village once kept its names on a wall. A soul whose name is cut in stone is harder to steal, the Skarn say. Ask along the river who people are and who they came from, and begin a wall of your own.',
 'People who began by giving one name stay to give twelve. One woman walks two miles after you because she has thought of another aunt.',
 'A long list, carefully taken, with a few spellings to argue about.',
 'People are shy of it. You get the living and few of the others.',
 'A man who does not care to be written down sets his dog on you.');
Q('wall2','The names need a stone that will outlast all of you. There is a good bed of it north of the river, if it can be got out whole.',
 'It splits from the face in one long clean slab, as though it had been waiting to.','It takes all day and every wedge you own, and comes home on rollers.','It breaks in two. The larger half will have to do.','The slab shifts on the rollers and pins your leg.');
Q('wall3','Chisel, mallet and a steady hand. One name after another, deep enough that nothing could ever rub them out.',
 'When the last letter is cut the whole stone gives one low hum, like the oak, and is quiet. People come and find their own names with their fingertips.',
 'Every name is on the stone and spelled as its owner spells it.',
 'You finish, and then find two letters the wrong way round in the third row.',
 'The chisel skates and lays open your hand.');

Object.assign(CHAIN_END,{
 bell:'You hang it from a frame of oak beside the fire. Mab comes to look, and stands a long while with her hat off. “It rings for drowned men, my mother said,” she tells you. “And for what drowned them. If it goes off by itself, get away from the water.”',
 map:'Under the cache was the stump of a waystone with the road names still on it. It stands by your gate now, where anyone coming up the road can read which way is which.',
 flock:'Bramblefield sends word that the sheep will not go back in the old field, whatever anyone does, and would you mind terribly. You have sheep now. They have already found the washing.',
 hive:'Bette stands with her hands on her hips and watches them going in and out. “Tell them the news,” she says. “Births, deaths, who has come. Bees like to be told.” You find yourself doing it.',
 goat:'Biscuit has eaten the sign that said BISCUIT. The girl declares that this means she is happy.',
 well:'The first bucket comes up so cold it hurts your teeth. Somebody pours a little back for luck, and then everybody does.',
 lamp:'The oldest of the fen folk presses a lamp into your hands. “For your path,” she says. “Nothing dead will walk past it. I cannot promise you anything about the living.”',
 wall:'Near the bottom you have left a space, smooth and wide, for the names of people who have not arrived yet.'
});
