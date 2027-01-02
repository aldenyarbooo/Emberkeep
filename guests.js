// SPOILERS. Who walks up to your fire, and what they say when they get there.
// Loaded after towns.js and before life.js.
// A visitor has several conversations and moves to the next one each time you answer.
// T(what they say, reply one, reply two, [questions you can ask], when it can happen)
// a reply is [button, what happens, gold, habits needed today, gift]
const look=(skin,hair,style,eyes,armor,cloak,more)=>({skin,hair,style,eyes,eq:{armor,weapon:'none'},cloak,...more});
const GIFTS={
 prep:['+1 on the choices in your next chapter',()=>{const c=S.st.cur?chapterById(S.st.cur.ch):nextMain();if(c)S.prep[c.id]=(S.prep[c.id]||0)+1}],
 luck:['+3 on the next quest you send',()=>{S.luck=true}],
 drill:['+1 defense for three days',()=>{S.drill=Date.now()+3*864e5}],
 heal:['Every wound is healed',()=>{S.hurt={}}],
 map:['A new place on your map',()=>{const p=PLACES.find(x=>x.rumor&&placeState(x)!=='known');if(p)see(p.id);else earn(2)}]};
const T=(say,a,b,ask,when)=>({say,c:[a,b],ask:ask||[],when});
const V=(id,n,who,p,talks,more)=>({id,n,who,p,talks,...more});
const done_=id=>!!S.st.done[id];
const wrote=id=>(S.mail.done||{})[id]!=null;

const VISITORS=[
// ---------- neighbours, once you have met them ----------
V('odile','Odile Farrow','Baker of Bramblefield',look(1,3,2,1,'clothes','gold'),[
 T('“I was passing.” She sets a basket down by your fire and lowers herself onto a log with a long groan. “I was not passing. I made too much bread, and if I leave it in my own house I will eat it, and then I will be cross with myself. So you can eat it, and I will be cross with you.”',
  ['Share a meal with her','You eat until there is nothing in the basket but crumbs. She tells you which of her neighbours is courting, which is pretending not to be, and which has a hollow cousin locked in the barn. When she leaves she forgets half a sack of flour beside your tent, very deliberately.',1],
  ['Ask for the gossip first','“The Redleaf miller’s son is learning the fiddle,” she says gravely. “Pray for Redleaf.” She goes on for an hour, and by the end you know more about the river than any map could tell you.',0,0,'prep'],
  [['“How do you make it keep so well?”','“Salt, a cool crock and a closed eye scratched on the lid. My mother did it and so do I. I could not tell you what it keeps out. I can tell you that the year I did not bother, the whole batch was gone by the time I looked, and the crock was still shut.”'],
   ['“Are you safe, out on the road alone?”','“I have a bread knife and a very bad temper,” says Odile. She thinks about it. “I did see something by the third milestone. It was standing in the ditch. I told it that I had no time for that sort of thing, and it went away. I think it was surprised.”']]),
 T('Odile arrives out of breath and does not sit down straight away. “I have been thinking,” she announces, “and I do not care for it. Bramblefield has three windmills and nobody who can decide anything. You keep a whole camp fed, on top of whatever that is down there, and no one has hit anyone. How?”',
  ['“Everyone has one thing that is theirs to do.”','She repeats it under her breath. “One thing each. And nobody else fusses at it?” You tell her that is the hard part. “It would be,” she says, and looks pointedly in the direction of home. She leaves a loaf for your trouble.',1],
  ['“They are all a little afraid of me.”','Odile looks you up and down. Then she laughs until she has to hold on to the tent pole. She is still laughing when she gets out a pot of goose grease and sees to every cut and bruise in the camp, whether its owner wants it or not.',0,2,'heal'],
  [['“What is Bramblefield like?”','“Loud. Wheat as far as you can see, the sails going round, dogs everywhere. There’s a scarecrow on the north side that nobody made. We leave it alone and it leaves us alone. You would hate the place for two days and then you would not want to leave.”']]),
 T('She has brought a small flat cake with a cross cut into the top. “My grandmother’s,” says Odile. “You break it in four and put a piece on each road, for whatever walks there. I always thought that it was a way of not having leftovers. Since that stone, I have been wondering.”',
  ['Break it in four with her','You set one piece on each side of the fire. Neither of you says anything for a while. When you look again three of the pieces are where you put them. The fourth is gone, and there are no tracks.',0,0,'prep'],
  ['Ask her to teach you to make it','It takes three tries. The first is a brick, the second is merely a disappointment, and the third she tastes in silence. “That will do,” she says, which is the highest honour in Bramblefield. She sells two of yours on the way home and gives you the money.',3,1],
  [['“What else did your grandmother say?”','“That there were nine stones and not eight. That you never shut a road on a hungry person. That my grandfather was a fool. Two of those I can prove.”']],()=>done_('fr6'))]),

V('hamo','Hamo Penrose','Miller of Wenlow',look(2,1,0,0,'leather','moss'),[
 T('Hamo stands at the edge of the firelight until you notice him, which takes some time, because he is a very still man. “The wheel is greased,” he says. A long pause. “The sacks are mended.” Another. “Something was singing under the mill race. I thought that I would go for a walk.”',
  ['Sit with him by the fire','You say very little. He says less. Somewhere in the second hour he remarks that your stew needs an onion, and in the third he says that this has been a good visit. He leaves as quietly as he came, and there is an onion on the log where he sat.',1],
  ['Walk your stores with him','He lifts sacks, sniffs them and frowns. He shows you how to raise the grain off the ground on split logs, and how to tell good grain from the grey kind before it turns to ash in the bin. “Smell it,” says Hamo. “The bad sort smells of nothing at all.”',2,1],
  [['“What was it singing?”','He considers this. “It had no words. It was a good tune.” He rubs his jaw. “That is why I left. My mother told me that if the water ever sings well, you go and stand somewhere else.”'],
   ['“What does a miller think about all day?”','“Water,” says Hamo at once. “How much there is. Where it has been. What is in it.” He glances up the river. “There is usually something in it.”']]),
 T('He has brought a coil of cord and sits down without being asked, which for Hamo is nearly shouting. “My mother was go-between for the four mills,” he says. “She tied these. One knot, I greet you. Two, I have a grievance. Three, I speak for others. Four, do not come here.”',
  ['Ask him to teach you the knots','Your first attempt falls apart. Your second, he says, means something very rude in the dialect of upper Wenlow. By the end you can tie all four, and he nods slowly, as if something that had been put away has been taken out again.',0,1,'prep'],
  ['Ask what became of her','“Went out to speak to something in the river, for the mills. It had been taking children.” He ties a single knot, looks at it, and leaves it on your doorpost. “It stopped taking children,” says Hamo. “She did not come back.” It is the longest speech that you have ever heard him make.',2],
  [['“Is there a knot for sorry?”','He thinks about this for a very long time. “No,” he says. “For that you have to go yourself.”']]),
 T('“My eldest wants to leave the mill,” Hamo says to the fire. “He wants to see the sea.” He says the word sea the way another man might say the word gambling. “What would you tell him?”',
  ['“Let him go, and give him a good knife.”','Hamo chews on this until the logs burn down. “He can have mine,” he says finally. He goes home looking lighter, and a week later sends you a sack of fine white flour with no note.',3],
  ['“Ask him what he is looking for.”','“Ask him,” Hamo repeats, as though you have suggested something new and daring. “I had been telling.” He finishes his cup, puts on his hat and sets off at once, before he can lose his nerve.',0,0,'luck'],
  [['“Did you ever want to leave?”','“Once. I got as far as the ford. There was a white horse standing in the water, with a saddle on, and nobody near it.” He shakes his head. “I like the wheel,” says Hamo.']])]),

V('corin','Corin Vell','Reeve of Redleaf',look(1,2,1,2,'mail','crimson'),[
 T('“Only a neighbour calling.” Corin Vell brushes a russet leaf from his sleeve and admires your camp at length: the fire, the stacked wood, the way the ground steams. “What a fine thing you have built. And who watches it? I ask only because I would lie awake.”',
  ['Answer him honestly','He listens with the closest attention, nodding, and thanks you so warmly that you feel you have done him a favour. Long after he has gone you are still wondering what he meant to do with it. He has left silver on the log, for your hospitality.',2],
  ['“Enough people. Thank you.”','“I am sure,” he says, smiling, and lets the silence run on to see if you will fill it. You do not. He looks almost pleased, the way a man is pleased to find a lock that is actually locked.',0,0,'drill'],
  [['“How is Redleaf?”','“Prosperous, thank you. Our leaves never fall, you know. Nobody has ever found out why, and the timber cures on the branch. The trouble with being prosperous is that one’s neighbours start to look careless. One longs to help them.”']]),
 T('He has brought cider and two good cups. “No business,” says Corin, and pours. “Tell me about yourself. What does a person like you want? Everyone wants something. It is the most friendly question there is.”',
  ['“A quiet life and good neighbours.”','“Then we want the same thing,” he says, and touches his cup to yours. It occurs to you afterwards that he did not say which of you would be keeping whom quiet. The cider was excellent.',1],
  ['“What do you want, Corin?”','For a moment the smile rests, and underneath it is someone tired. “Never to be hungry again,” says the reeve of Redleaf. “Nor any of mine.” Then the smile is back, and he is asking after your roof.',0,0,'prep'],
  [['“You said that you had a bad year once.”','“My first as reeve. The grain came up grey. I was proud, and I would not ask Lowmarch, nor Wenlow, nor anyone.” He turns his cup slowly. “We buried eleven. Nine of them stayed buried. I learned that a man must always have something to bargain with, long before he needs it.”']])]),

V('maren','Maren Aldous','Lady of Lowmarch Keep',look(0,0,1,1,'leather','midnight'),[
 T('“Do not stand up,” says the lady of Lowmarch, dropping onto an upturned crate in her father’s coat, which is still too wide at the shoulders. “I have had people standing up at me all week. I would like to be somewhere for one hour where nobody needs an answer.”',
  ['Pour her something and ask nothing','She stays an hour, and then two. She watches the fire, laughs twice, and falls asleep for a few minutes with her chin on her chest and her hand on her sword. When she leaves she thanks you stiffly, as though you have lent her a great sum, and there is a coin under her cup.',2],
  ['Talk with her about walls','She comes alive. With a stick in the ashes she shows you where your gate is weak, why a wall should never be straight, and where to stand when something is climbing it that does not mind arrows. “Nobody asks me the things that I actually know,” she says.',0,0,'drill'],
  [['“What is it like, being lady of a keep?”','“Forty people look at my face to find out whether we will be all right.” She picks at the cuff of the coat. “I have learned to eat slowly and look calm. Inside I am counting sacks. And there is a door in our cellar that nobody has a key to, and I am the person who has to decide whether to mind.”']]),
 T('She arrives with mud to the knee and a ledger under her arm. “I am doing the accounts myself now,” says Maren. “All of them. It is dreadful. Give me a siege. Is it meant to be this dreadful, or am I doing it wrong?”',
  ['Go through a page with her','Column by column you find that she is doing it right, which is worse news in one way and much better in another. She sits back. “So it is only difficult,” she says. “I can manage difficult.”',3,1],
  ['“Do a little every day, and then go and hit something.”','She writes TEN MINUTES inside the cover in large letters, and under it, SWORDS. She underlines the second one twice. She seems a good deal more cheerful when she goes.',1,0,'prep'],
  [['“Who taught you your letters?”','She is quiet for a while. “Tobin. He made the alphabet into soldiers, and Q was the one that never went anywhere without its shield-bearer.” She closes the ledger. “I do not know what to do with remembering that.”']],()=>done_('fr5')),
 T('“I found my father’s notes,” she says. She has them folded small inside the coat. “He did not know what he was doing either. There is a whole page that only says, WHAT IS UNDER THE CELLAR, and then a list of everyone that he was going to ask. And then he never did.”',
  ['“Then you are already ahead of him.”','She reads the page once more, and her mouth does something complicated. “Because I am here,” she says. “Asking.” She tucks the notes away inside the coat and stays to eat.',2],
  ['“What is under the cellar?”','“A door,” says Maren. “Iron. No handle. It is cold, and it has never made a sound.” She looks at the ground round your fire, where the frost never comes. “I would be obliged if you would tell me what I ought to do if it starts.”',0,0,'luck'],
  [['“What was he like?”','“Loud. He bought tapestries when we needed slates.” She smiles despite herself. “They are very good tapestries. One of them has a dragon on it that is facing a different way every time I look.”']],()=>done_('fr5')&&done_('c7'))]),

V('tobin','Tobin Crane','Once of Lowmarch’s accounts',look(1,4,0,0,'clothes','snow'),[
 T('Tobin Crane has his hat in both hands and stays standing until you point to a seat. “I have grown very fond of an honest ledger,” he says, “having recently kept the other sort. I wondered whether I might look over yours. It is the one thing that I can offer.”',
  ['Hand him your tallies','He reads with a finger under each line and clicks his tongue. In two places you had counted wrong, both times against yourself. “People who worry always do,” he says, and counts two coins into your palm.',2],
  ['“I would rather that you did not.”','“Wise,” he says, without any offence at all. “I would not let me near them either.” You ask him to stay and eat anyway, and for a while the old man cannot quite manage his spoon.',0,0,'prep'],
  [['“How are you, Tobin?”','“Forty mouths were my business for thirty years. Now it is one.” He looks into the fire. “I still get up to count stores that are no longer mine to count. I expect it will stop.”']]),
 T('“I have been thinking about how it began,” says Tobin, without greeting. “It was not a grand decision. It was one sack, on a bad day. A friend from the russet wood said that nobody would ever miss it. I wanted to tell somebody how small it was at the start.”',
  ['“Thank you for telling me.”','He nods several times and cannot speak. When he can, he talks about barley prices for half an hour, very precisely, and you understand that this is how he recovers. He leaves a careful note on how to hide your stores from tax collectors.',1,0,'prep'],
  ['“What else did this friend ask for?”','He gives it real thought. “A map of the cellars,” says Tobin slowly. “I told him that we had none. He was very interested to hear it.” He puts his hat on. He looks as if he has just added up a column and not liked the answer.',0,1,'luck'],
  [['“Have you spoken with Maren?”','“She sends me the accounts to check. Nothing else in the envelope.” He smooths the brim of his hat. “Last week there was a pressed flower between two pages. It may have fallen in. I have kept it in case it did not.”']])]),

// ---------- travellers ----------
V('peddler','A peddler','Sells luck by the knot',look(2,2,2,1,'leather','crimson'),[
 T('A thin peddler sets down a pack twice his own width and unrolls a strip of felt. On it lies a row of knotted red cords. “A lucky knot, two gold,” he says. “Luckier than it looks, which is not difficult, as you can see.”',
  ['Buy a knot','He ties it to your doorpost with great ceremony and three breaths of muttering. Before he is out of sight you turn out an old boot and find coins that you had given up on. “Coincidence,” you tell the knot. The knot turns round, by itself, to look at you.',3,1],
  ['“Not today, thank you.”','He rolls up the felt without the least grudge. “Then have this one for nothing,” he says, and hands you the ugliest. “I cannot sell it, and it keeps getting back into my pack. Perhaps it likes you.”',0,0,'luck'],
  [['“Do they truly work?”','“I will tell you what I have seen. I sold one to a man at Gullmarket who was going to be hanged. The rope broke. I sold one to the hangman too, and his wife had twins.” He shrugs. “I do not know whose side they are on. I only sell them.”']]),
 T('The peddler is back, and limping. “Three days from the coast,” he says, easing off a boot. “Everybody downriver is buying rope, lamp oil and iron nails. When people buy those three together they are shutting something in, or keeping something out, and they will not say which.”',
  ['Bind his foot and feed him','Something has bitten him, and it was not a dog. You clean it, and he does not make a sound. When he can walk he pays you in news: which road has washed out, which village has stopped answering the door, and where a cart was left with half its load still in it.',0,1,'map'],
  ['Sell him some of your own stores','He haggles cheerfully and badly, on purpose, you suspect. You come out ahead, and he comes out with a full pack and an excuse to pass this way again.',3],
  [['“What do you think is coming?”','“Nothing, most likely. People frighten each other and buy nails.” He pulls the boot back on, winces, and looks north for longer than he means to. “I bought nails.”']])]),

V('bard','A travelling singer','Forty songs, six with happy endings',look(0,1,1,2,'robe','gold'),[
 T('The singer tunes a little flat-backed harp while looking hopefully at your cooking pot. “A song for a bowl?” she asks. “I know forty. Six of them end well. I can do a sad one first, so that the soup tastes better after.”',
  ['Feed her and ask for a good ending','She sings of a town that held its wall against the hollow for a hundred days, and of the smith who beat the church bell into arrowheads on the last of them. By the final verse everybody in the camp is on their feet and shouting.',0,0,'heal'],
  ['Ask for news instead','“Grain is dear downriver. The mill at Wenlow is the talk of every inn. And someone is buying rope, a great deal of rope.” She strikes one low string. “I do not like a song that starts with rope.”',0,0,'prep'],
  [['“Where did you learn forty songs?”','“Thirty-nine of them from people. The last I learned under a hill, from a fiddler with too many fingers. I was there for one dance.” She shows you her hair. It is perfectly white. “I do not play that one,” says the singer.']]),
 T('She arrives humming and stops short at your fire. “I have half a song,” she says. “It is about the last dragon. I have her fighting something at the end of the world, and I do not know what it was, or who won, or what she did with the egg.”',
  ['“She hid it somewhere nobody would look.”','She goes very still, then scrabbles for her charcoal. “Where nobody would dare,” she mutters. “Oh, that’s good. That’s very good.” She sings it through twice by your fire. Something in the song seems to make the embers burn higher.',0,0,'luck'],
  ['“She lost. That is why it is a song.”','“So it wants a second voice,” says the singer, delighted, “for whatever beat her.” She makes you learn the second part. You are not good. She says that the thing at the end of the world probably was not either, and pays you half her takings.',2,1],
  [['“Were there really dragons?”','“There was a tooth over the bar in an inn at Gullmarket,” she says. “As long as my arm. The landlord hung his coat on it. He told me that it got warm, now and then, for no reason at all.”']])]),

V('child','A girl with a basket','Keeper of one very rude goat',look(1,0,2,1,'clothes','moss'),[
 T('A girl of about seven marches up to the fire and plants her basket. “My goat is missing,” she says. “She is brown. She is rude. Her name is Biscuit but she does not come to it. Will you look, or are you one of the busy grown-ups?”',
  ['Help her look','You search high and low and find Biscuit on the roof of an empty shed, eating it. Getting her down is a campaign. The girl pays you with enormous seriousness, one coin at a time, counting aloud.',3,1],
  ['Point her toward the ford','She considers your finger, then your face. “You are a busy one,” she decides, and nods and marches off. An hour later she passes the other way, being dragged by a goat, and waves.',0],
  [['“Is it safe, out here on your own?”','The girl thinks that this is a silly question. “I am not on my own. I have Biscuit. Something came out of the trees at us once.” She thinks about it. “Biscuit ate its hat.”']]),
 T('The girl is back, without the goat but with a very large sheet of bark. “I am making a map,” she announces. “It has all the important places. You may be on it if you can say why you are important.”',
  ['“I keep the fire going.”','She weighs this. “Is it a hard fire?” You tell her what is underneath it. Her eyes go very round. She draws you beside it, much larger than any building, holding a stick.',0,0,'luck'],
  ['Ask to see the important places','The well. The tree with the good branch. The stone that looks like a toad and is not always in the same place. A dell that she is not allowed to go to, marked very clearly, so that she will not go there by accident.',0,0,'map'],
  [['“What is in the dell?”','“I do not know,” she says, with great patience. “I am not allowed to go.” Then she leans in. “But it hums,” she whispers.']]),
 T('This time the goat is here, on a rope, chewing. “She had a baby,” says the girl. She opens her coat and there is a very small kid inside, asleep. It has two small horns and, if you look closely, a third. “I have not named him. You can suggest, but I may say no.”',
  ['“Toast.”','She whispers it to the kid, watches his face and nods. “Biscuit and Toast.” She is enormously satisfied. The goat eats your glove.',1],
  ['“Wait until he does something.”','“He has,” says the girl. She lowers her voice. “He sneezed and the gate fell off.” She buttons her coat and walks home very slowly, so as not to shake him.',0,0,'heal'],
  [['“Who was the father?”','“Biscuit will not say,” says the girl. “There were hoof prints on the roof, though. Big ones. They only went one way.”']])]),

V('soldier','An old soldier','Served a lord nobody names now',look(2,4,0,0,'mail','snow'),[
 T('An old soldier walks a full circle round your camp before he comes to the fire, looking at it the way a physician looks at a tongue. “Your watch stands all on one side,” he says. “Do you want to hear how that ends, or shall I just eat?”',
  ['Listen, and let him drill your people','He has you all moving posts and walking in pairs. He makes everyone do it twice, and then again with sacks over their heads. By the end the camp knows where to stand without being told.',0,2,'drill'],
  ['Feed him and let him rest','He eats with his back to something solid, salutes the fire and sleeps under the eaves in his boots. You do not hear him go. The gap in your fence has been mended with his own cord.',1],
  [['“Where did you serve?”','“Lowmarch, under the old lord’s father. We held a ford against the hollow. They came up out of the river in ranks, in step, with weed in their helmets.” He spoons up his stew. “We did not win. They just stopped, all at once, and lay down. I have never found out why.”']]),
 T('The old man lowers himself down by stages. “It gets in the joints,” he says. He watches one of your people practising with a spear and cannot bear it. “No, no. Do not go for the heart. The hollow are not using it. Go for the knees.”',
  ['Ask him to show you','He puts down his bowl, picks up a broom and knocks three of your people flat with it, one after another, without spilling his drink. Then he rubs liniment into everyone, himself included. It smells like a burning stable, and it works.',0,0,'heal'],
  ['Ask him to stand a watch with you','Neither of you says a word for three hours. Then he points with his chin. Far off between the trees something is standing, looking at your fire. He lifts one finger to it, politely, as you might to another soldier. After a while it turns round and goes.',0,1,'prep'],
  [['“Do you miss it?”','“I miss knowing which side everybody was on.” He rubs his knee. “When a man got up again after you had killed him, you knew where you were.”']])]),

V('pilgrim','A pilgrim','Walking to keep a promise',look(0,3,0,2,'robe','midnight'),[
 T('The pilgrim’s sandals are held together with twine. “May I rest here?” he asks. “I swore an oath on a stranger’s grave, and it turns out that the stranger was listening. He has been walking behind me for eleven days.” You look down the path. There is nobody there. There are two sets of footprints.',
  ['Give him a bed and ask nothing','He sleeps like a stone. When he has gone the blanket is folded square, with a small coin in the middle of it, and another beside it, much older, that is still cold.',2],
  ['Walk with him a mile','He tells you the oath. It is to carry a dead man’s sword home. He shows it to you, wrapped in sacking. By the end of the mile you have got used to the third set of footsteps, and you wish all three of you luck.',0,1,'prep'],
  [['“What if you cannot finish?”','“Then he will, I suppose,” says the pilgrim, looking over his shoulder. “And I do not think that he would stop at my house to explain.”'],
   ['“Is he angry?”','“I asked him that. I said, knock once for yes.” He wriggles his toes by the fire. “He knocked a good deal more than once. But it had a tune to it. I think he may only be bored.”']]),
 T('This pilgrim is older and carries a bundle of thin wooden slips on a cord. “Names of the dead,” she says. “I read them out at the shrines, so that they stay where they are put. People pay me. So do some of the dead.”',
  ['Ask her to carry a name for you','She writes it down without remarking on your choice, reads it once by your fire, and threads it with the others. Somewhere behind you something lets out a long breath. You had not known that it was there.',0,0,'heal'],
  ['Offer to read one aloud','The slip that she hands you says only MY BROTHER WHO WOULD NOT LIE DOWN. You read it clearly. Out beyond the firelight something heavy sits, and then lies, and is quiet. She presses a coin on you. “That one has followed me since Redleaf,” says the pilgrim.',1],
  [['“Who reads yours?”','The question stops her. “Nobody has asked,” she says. She unties a blank slip, writes on it and gives it to you without a word, and looks into the flames until you have read it out.']])]),

V('tinker','A tinker','Mends what others give up on',look(1,1,0,1,'leather','moss'),[
 T('A tinker’s cart arrives with a noise like a falling kitchen. “Pots, hinges, bell clappers, spectacle frames,” he sings. “Curses lifted from cutlery. I do not do swords. I did a sword once. It has never forgiven me.”',
  ['Find him things to mend','You bring a split pot, a lame hinge and a lantern that only lights when nobody is looking. He mends all three, undercharges badly, and you sell the pot before he is out of sight.',3,1],
  ['“Nothing broken today.”','“Give it a week,” he says cheerfully, and puts the kettle on your fire as though it were his own. He tells you which of your tools is about to fail. It fails as he is saying it.',0,0,'luck'],
  [['“What happened with the sword?”','“It had been killing people for two hundred years and I made it into a very nice set of spoons.” He sighs. “The spoons are at the bottom of a lake. I did warn him not to use them for soup.”']]),
 T('He is working on something small at your fire: a toy waterwheel made of tin scraps. “No one ordered it,” the tinker admits. “There is something in the stream at Wenlow that will let you cross if you bring it a toy. I do not know what it does with them. It has never broken one.”',
  ['Hold the pieces while he works','When he pours water over it the wheel turns, and goes on turning after the water has stopped. The two of you watch it for far longer than a grown person should.',0,0,'heal'],
  ['Ask him to teach you to solder','You burn a thumb and join two things that were not meant to meet. By the third try your seam holds. “There,” he says. “Now you are dangerous.” He pays you a share for the pot that you finished.',2,1],
  [['“What does it look like?”','“Small,” he says. “Wet. A great many teeth, and very good manners.” He glances at the children of your camp. “I would rather keep it in toys,” says the tinker.']])]),

V('shepherd','A shepherd','Grazes the high meadow',look(2,0,0,0,'clothes','gold'),[
 T('The shepherd whistles once and her flock stops at the edge of your camp as if against a wall. “Wolves have been bold,” she says, by way of hello. “At least, they’re wolves when they go past my hut. They stand up when they get to the trees. Mind your south side.”',
  ['Trade news with her','You tell her about the ford; she tells you where the pack lies up, and how to walk past it without being of interest. You both come away better off.',0,0,'drill'],
  ['Water her flock','Your people carry water until the trough is full. She presses a good sheep’s cheese on you, wrapped in leaves, and will not discuss payment.',3,1],
  [['“How do you count them all?”','“I do not count. I know them. That one thinks gates are a rumour. That one is sorry about everything. Now and then there is one too many, and I go through them again, and I look at the teeth.”']]),
 T('She has a lamb inside her coat. “Came early,” says the shepherd, settling close to the fire. “His mother was born under the stones, and so was he. I’ve to keep him by a fire until he’s opened both his eyes, or he’ll not be altogether a sheep.”',
  ['Sit up with her and take turns','By the third time you have got the knack of the feeding rag. Then the lamb stands, falls, stands and shouts. He opens one brown eye, and then the other. It is also brown. “There,” says the shepherd, and breathes out. “That’ll do.”',0,1,'heal'],
  ['Give her a dry corner and wood','She thanks you with a nod and stacks the wood the way she likes it. When she goes there is a skein of clean wool beside your tent, worth good money at any market. It is very slightly silver.',3],
  [['“What happens if he does not open them?”','“There was one in my grandfather’s time,” says the shepherd. “Grew up lovely. Best fleece on the hill.” She tucks the coat closer. “He could open doors.”']])]),

// ---------- people of the river, who come when there is a reason ----------
V('mab','Mab','Keeps the boat at Heron Ford',look(2,4,2,0,'clothes','moss'),[
 T('A broad woman with forearms like hams ties up a flat boat below the camp and stumps up the bank. “Mab,” she says. “I pole the ford. Your people keep crossing and paying me in good wishes. I have come to see whether you have anything more nourishing.”',
  ['Give her a hot meal','She eats two bowls without speaking, which you take to be praise. Then she wipes her mouth and tells you where the sandbars have shifted, and which of them is not a sandbar.',1,0,'luck'],
  ['Help her patch the boat','There are five long scratches down the side, as if something had tried to climb in. The two of you caulk them with moss and pitch until your fingers stick together. She pays you the going rate, minus the price of the pitch you spilled.',3,1],
  [['“Have you kept the ford long?”','“Thirty-one years. My mother before me. There’s one rule. If they’re wet before they get in the boat, you don’t take them across.” She looks at you. “Think about it,” says Mab.']]),
 T('“Saw lamps again,” says Mab, without being asked, warming her hands. “Going upstream. Nobody carrying them. I have seen it a few times now. I do not wave.”',
  ['Ask her to show you where','She takes you out to the place where the water lies flat as a plate. Nothing comes. But on the way back she points out a landing that you had never noticed, overgrown but sound, with a closed eye cut in the post.',0,1,'map'],
  ['Tell her to sleep on this bank for once','She grumbles that a ferrywoman sleeps on her boat, and then sleeps by your fire for ten hours. She leaves you a string of smoked eels.',2],
  [['“Are you frightened of them?”','“Of lamps? Lamps are somebody being careful. It is the ones who go about the river with no light that you want to watch.”']])]),

V('bette','Bette Ashe','Beekeeper from the south hedges',look(0,2,2,2,'leather','gold'),[
 T('A small round woman arrives wearing a veil pushed back on her hat and smelling strongly of smoke. “Bette Ashe,” she says. “I keep bees. Forty-two hives. One of my swarms has gone missing, and swarms like somewhere warm. I hear you have the warmest ground on the river.”',
  ['Help her search your camp','You find them hanging in a humming cluster right over your fire, in the shape of a closed eye. Bette takes one look and shakes them briskly into a straw skep. “They do that when they’re worried,” she says, and pays you without explaining.',3,1],
  ['Let them stay if they like','“Generous,” says Bette, eyeing you. “You will not think so when you’ve been stung.” But she shows you how to set up a proper hive, and leaves you a pot of honey that shines like a lamp.',0,0,'heal'],
  [['“Do the bees know you?”','“They know everybody. You have to tell them the news. Births, deaths, strangers on the road. My aunt forgot to tell hers about a funeral, and they went to it. All of them. They sat in the front.”']]),
 T('Bette sets a comb on a leaf between you. “Look at that,” she says. The cells are six-sided, as they should be, except for one row along the middle. Those are letters. They say NOT YET. “They’ve been doing it since the last moon,” says Bette. “I’d like to know who’s asking.”',
  ['Show her the stone under your fire','She looks at it for a long while with her veil down. “Right,” she says. She goes round your whole camp with her smoker, puffing, as if it were one big hive that wanted calming. The ground stops ticking for three days.',1,0,'prep'],
  ['Buy candles and honey from her','She wraps them in cloth and counts your coins twice into her apron. The candles burn clean and white, and you get three times your money selling what you do not use. People say that nothing knocks while they are lit.',3,1],
  [['“Do they ever write anything else?”','“My name, once, the week before the roof came down. I slept in the barn.” She licks honey off her thumb. “I don’t keep bees,” says Bette. “We have an understanding.”']])]),

V('gorran','Gorran','A cutter of names',look(2,1,1,0,'leather','midnight'),[
 T('A grey, heavy-shouldered man unrolls a cloth full of chisels on your log and begins, without a word, to sharpen them. “I cut names,” Gorran says at last. “Graves, doorposts, boundary stones. A thing with its name cut in stone is harder to shift. If you want something to stay put, I am passing this way.”',
  ['Have your camp’s name cut','He works with small patient taps, blowing away the dust after each. When the last letter is done you feel it through your boots, as if the whole camp had sat down. The stone by your path now says where it is.',0,0,'prep'],
  ['Ask him to show you how','He gives you a scrap of slate and the bluntest chisel that he owns. “One letter,” he says. Your one letter takes an age. He studies it and says that the next will be better, and pays you for clearing his chips.',2,1],
  [['“Have you ever been asked to remove a name?”','His hands stop. “Once. An old woman with flour on her apron. She paid well. I took off the top of the stone, and the ground moaned.” He tests an edge on his thumbnail. “I gave the money away. I did not like how it felt in my pocket.”']]),
 T('Gorran has a cracked boundary stone on a sledge. “Wenlow and somebody,” he says. “The somebody has weathered off. There is a field there that will not grow, and the cattle will not cross it. I am meant to cut back what it used to say. If I get it wrong it will be worse.”',
  ['“Cut what you can read, and leave the rest blank.”','He looks at you for a long moment. “A blank is honest,” he agrees, and takes up the mallet. A week later you hear that the field has come up in white clover, and that nobody has dared to ask whose it is.',2,0,'prep'],
  ['Help him take a rubbing first','With charcoal and an old sheet, three more strokes come up out of the stone, and then a whole word. It is not the name of a village. Gorran looks at it, and looks at you, and turns the sheet face down. He buys you a very large meal.',3,1],
  [['“What did it say?”','“It said whose field it is,” says Gorran. He goes on sharpening for a while. “They had better be polite to him,” he says.']])]),

V('idony','Idony','A scholar of the old empire',look(0,0,2,1,'robe','snow'),[
 T('A young woman with ink to the elbows and three pairs of spectacles asks if she might look at your ground. Not your camp. The ground. “Idony,” she adds, remembering that people like names. “I study Vhal. There is supposed to be a great deal of it under this forest.”',
  ['Show her what you have noticed','She takes notes at a furious rate and asks questions that you had not thought to ask: which way the old stones face, whether the frost lies differently. By the time she has finished you see your own camp as a much older place.',0,0,'prep'],
  ['Trade a warm bed for a lesson','Between mouthfuls she explains that the sorcerers of Vhal wrote everything down twice, once for the empress and once for themselves, and that the two never matched. “That,” she says, waving a spoon, “is usually where it starts to go wrong.”',2,0,'map'],
  [['“What happened to Vhal?”','“Nobody knows. That is what is so annoying. Forty legions, nine hundred sorcerers, and all of it gone between one bell and the next. I have read the last page of eleven different books.” She pushes up a pair of spectacles. “They all stop in the middle of a word.”']]),
 T('Idony is back, with one sleeve burned off. “I had a theory,” she says, “and on the road here I found the thing that ruins it. Four months of work.” She sits down with a thump. “Also it chased me.”',
  ['“What chased you?”','“A footnote,” says Idony bitterly. It turns out that there was a ward on page ninety, and that she had read it aloud. But she can draw it, and does, and she shows you her new idea before she has finished the sentence about the old one.',0,0,'luck'],
  ['Feed her and tell her to lie down','She argues, yawning, and loses. When she sits up again the flaw in the theory turns out to be a smaller flaw than it looked. She tips you for the porridge out of sheer relief.',3,1],
  [['“Why does it matter so much to you?”','“Because whatever did it is not in any of the books,” says Idony. “Not one of them says that it died.” She cleans a lens on what is left of her sleeve. “I would like to be the person who noticed.”']])]),

V('tamsin','Tamsin','Eight, of Wenlow, and her gran',look(0,0,2,2,'clothes','crimson'),[
 T('A very small girl holds a letter out in front of her as proof of identity. It is yours. “I am Tamsin,” she says. Behind her an old woman leans on a stick and looks at the steam coming off your ground for a long time. “It is real,” Tamsin tells her. “I said.”',
  ['Show her everything','The fire, the tents, the great oak. She asks if she can touch the hot stone, touches it with one finger, and then knocks on it, three times, before you can stop her. You all hold your breath. Nothing knocks back. She is rather disappointed.',2],
  ['Give her a job to do','She carries kindling one stick at a time with fierce concentration. When the pile is done she looks at it, then at you. “I helped keep it in,” she says. Her gran has to find something to do with her handkerchief.',0,0,'luck'],
  [['Talk with her gran','“I was a girl when there was last a fire here,” says the old woman quietly. “There was a soldier kept it. She used to tell us that as long as we could see the smoke, we could sleep.” She looks up at yours. “We’ve not slept well in forty years,” she says. “I thought that you should know we’ve started to.”']])],
 {kid:true,when:()=>wrote('m1')}),

V('ferro','Ferro','A mapmaker with ink on his nose',look(1,4,1,1,'clothes','gold'),[
 T('A thin man with a long leather tube on his back compares your camp with a sheet of vellum, turning it this way and that. “Ferro,” he says. “We have corresponded. You are about a thumb’s width from where I put you, and I want to know which of us has moved.”',
  ['Walk the bounds with him','You pace it out together while he mutters numbers. It is the forest that has moved. “It does that,” says Ferro, and corrects it on the spot, with a small flame beside your name, and pays you a surveyor’s fee.',3,1],
  ['Tell him what lies beyond','You describe paths that you have walked and places that you have only heard of. His pen cannot keep up. In exchange he unrolls a corner of the sheet and shows you something that you did not know was there.',0,0,'map'],
  [['“Why do you draw the world?”','“Because of the blank,” says Ferro. He unrolls the north-east corner. There is a hole in it, with scorched edges. “I have drawn a tower there four times,” he says. “It burns itself out of the page. I find that I take it personally.”']])],
 {when:()=>wrote('m2')}),

V('anselm','Brother Anselm','Keeper of a far shrine',look(2,3,0,0,'robe','moss'),[
 T('A short, bald man in a brown robe arrives on a donkey that does not wish to have arrived. There is a mace on his belt, and it has been used. “Anselm,” he says. “You answered my letter. I have asked that question of a hundred keepers, and I like to see the faces behind the good answers.”',
  ['Ask him to pray with you','He does it plainly, without any flourish, and stops while you still wish that he would go on. Under the ground something that had been scratching leaves off. “It never likes that,” says Anselm, getting stiffly to his feet.',0,0,'heal'],
  ['Ask him about the mace','“I keep a shrine on a pass,” says Anselm. “I ring the bell, and the travellers come in. The mace is for the ones who are not travellers.” He shows you where to hit them. He is very precise about it.',0,1,'prep'],
  [['“Do you ever miss a day?”','“Once,” he says. “I had a fever, and the bell was not rung. When I got up there were handprints all over the inside of the door.” He scratches the donkey. “I have been very regular since.”']])],
 {when:()=>wrote('m7')}),

V('greycoat','A man in a grey coat','There is a hole where a badge was',look(0,1,0,2,'clothes','snow'),[
 T('He stops well outside the firelight and holds his coat open so that you can see the torn threads where a badge was. “I was one of theirs,” he says. “A Gleaner. I will go if you want. I only wondered if there was somewhere a person could sit who had been one of theirs.”',
  ['“Sit. The soup is hot.”','He holds the bowl for a long time before he eats. In the firelight his shadow is no darker than a tea stain. Then he tells you how they do it: how lovely they are to you, the first month, and how the jars get a little bigger each time.',0,0,'prep'],
  ['Ask what he did with them','“Dug, mostly. Carried jars.” He does not make excuses, and you do not offer him any. Before he leaves he splits wood until his hands bleed, and puts the only coins he has on the block.',2],
  [['“Why did you join?”','“My wife died. They said that she was waiting behind a door, and that it only wanted a bit more.” He stares into the soup. “It always only wanted a bit more.”']]),
 T('The man in the grey coat comes back with more colour in his face. “Look,” he says, and stands in front of the fire, and points at the ground. There is a shadow there. It is thin, and it has no left arm, but it is a shadow. “It’s growing back,” he says. “I did not know that they could.”',
  ['Ask him how he did it','“I stopped paying,” he says. “That’s all. I ate, and I slept, and I stopped paying.” He moves his arm up and down, and watches the place where the arm ought to be. It may be your imagination, but something down there seems to move.',0,0,'heal'],
  ['Give him work to stay for','He takes a watch without being asked twice. Nothing hollow comes near while he is on duty. “They used to be my friends,” he says, when you ask. “They still know me. I tell them to go and lie down.”',0,1,'drill'],
  [['“Do the others want to leave?”','“Some. She counts them. And by the time you want to go there is not much of you left to do the walking.” He pulls his coat closed. “If you meet any of them, tell them that it grows back. They will not believe you. Tell them anyway.”']])],
 {when:()=>done_('c4')}),

V('sailor','A Salt Crown sailor','Far from any sea',look(1,4,2,1,'leather','midnight'),[
 T('A sailor with rings in both ears and no boat anywhere in sight asks for water. “Salt Crowns,” she says, before you can wonder. “Yes, those. No, I am not counting your mills. I was, and then I stopped being paid, and I find that I have no idea what to do on land.”',
  ['Put her to work on the ropes','She re-rigs every line in the camp and is appalled by what she finds. Your tents have never stood so well. She takes her wage and asks whether there is more.',3,1],
  ['Ask what her captains want','“Grain, before anything. The islands have had two bad harvests. Grey stuff. It falls to ash.” She sees your face. “You’ve had it too,” she says slowly. “Then it is not only us.” It is worth knowing, and worth thinking about.',0,0,'prep'],
  [['“What is it like, out there?”','“Wet. Very large. There’s a bell on the open water that rings when there is no wind, and you put wax in your ears and steer away from it.” She drinks. “I took the wax out once,” says the sailor. “It was calling the watch. It had my name on the list.”']])],
 {when:()=>done_('fr8')})
];
