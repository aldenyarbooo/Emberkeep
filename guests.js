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
 T('“I was passing.” She sets a basket down by your fire and lowers herself onto a log with a long groan. “I was not passing. I made too much bread, and if I make too much bread and leave it in my own house I will eat it, and then I will be cross with myself. So. You are doing me a kindness.”',
  ['Share a meal with her','You eat together until the light goes. She tells you which of her neighbours is courting, which is pretending not to be, and which has been secretly feeding a stray goose. When she leaves she forgets half a sack of flour beside your tent, very deliberately.',1],
  ['Ask for the gossip first','“The Redleaf miller’s son is learning the fiddle,” she says gravely. “He practises at dawn. Pray for Redleaf.” She goes on for an hour, and by the end you know more about the river than any map could tell you.',0,0,'prep'],
  [['“How do you make it keep so well?”','“Salt, a cool crock and no poking. The no poking is the difficult part. People cannot leave a thing alone to do its work. Bread rises while you are not looking at it, and I suspect that is true of most things worth having.”'],
   ['“Are you all right, out on the road alone?”','She looks surprised to be asked, and then she takes the question seriously. “My knees are not. The rest of me likes it. At home I am the woman everyone comes to. On the road I am only a woman with a basket, and some days that is a holiday.”']]),
 T('Odile arrives out of breath and does not sit down straight away. “I have been thinking,” she announces, “and I do not care for it. Bramblefield has three windmills and nobody who can decide anything. You keep a whole camp fed and no one has hit anyone. How?”',
  ['“Everyone has one thing that is theirs to do.”','She repeats it under her breath. “One thing each. And nobody else fusses at it?” You tell her that is the hard part. “It would be,” she says, and looks pointedly in the direction of home. She leaves a loaf for your trouble.',1],
  ['“I keep my own promises first.”','She is quiet for a long moment, turning her cup. “I promised myself I would rest on feast days,” she says at last. “I have not done it in nine years.” She stays until morning, and does not bake a single thing.',0,2,'heal'],
  [['“What is Bramblefield like?”','“Loud. Wheat as far as you can see, the sails going round, dogs everywhere. At harvest the whole place smells of warm straw and nobody sleeps. You would hate it for two days and then you would not want to leave.”']]),
 T('She has brought a small flat cake with a cross cut into the top. “My grandmother’s,” says Odile. “You break it in four and give a piece to each road. I never knew why. I thought it was just a way of not having leftovers.”',
  ['Break it in four with her','You set one piece to each side of the fire. Neither of you says anything for a while. Then she wipes her eyes with the back of her wrist, leaving a stripe of flour, and says the smoke is bad tonight. There is no smoke.',0,0,'prep'],
  ['Ask her to teach you to make it','It takes three tries. The first is a brick, the second is merely a disappointment, and the third she tastes in silence. “That will do,” she says, which is the highest honour in Bramblefield. She sells two of yours on the way home and gives you the money.',3,1],
  [['“What else did your grandmother say?”','“That there were nine stones and not eight. That you never shut a road on a hungry person. That my grandfather was a fool. Two of those I can prove.”']],()=>done_('fr6'))]),

V('hamo','Hamo Penrose','Miller of Wenlow',look(2,1,0,0,'leather','moss'),[
 T('Hamo stands at the edge of the firelight until you notice him, which takes some time, because he is a very still man. “The wheel is greased,” he says. A long pause. “The sacks are mended.” Another. “I did not know what else to do with a free afternoon.”',
  ['Sit with him by the fire','You say very little. He says less. Somewhere in the second hour he remarks that your stew needs an onion, and in the third he says this has been a good visit. He leaves as quietly as he came, and there is an onion on the log where he sat.',1],
  ['Walk your stores with him','He lifts sacks, sniffs them and frowns. He shows you how to raise the grain off the ground on split logs and turn it before the damp can settle. “Lose a tenth to mould,” he says, “and you have worked a tenth of the year for nothing.”',2,1],
  [['“How is your family?”','“Ansa talks. The boys argue. I go to the mill where it is quiet.” He considers. “Then the mill is too quiet, and I go home.” This seems to be the whole of his philosophy, and he looks content with it.'],
   ['“What does a miller think about all day?”','“Water,” says Hamo at once. “How much there is. Where it has been. Whether somebody upstream is doing something foolish with it.” He glances up the river. “Somebody usually is.”']]),
 T('He has brought a coil of cord and sits down without being asked, which for Hamo is nearly shouting. “My mother was go-between for the four mills,” he says. “She tied these. One knot, I greet you. Two, I have a grievance. Three, I speak for others.”',
  ['Ask him to teach you the knots','Your first attempt falls apart. Your second, he says, means something rude in the dialect of upper Wenlow. By dusk you can tie all three, and he nods slowly, as if something that had been put away has been taken out again.',0,1,'prep'],
  ['Ask what became of her','“Grew old. Nobody came to learn.” He ties a single knot, looks at it, and leaves it on your doorpost. “That one is for you,” he says. It is the friendliest thing you have heard him say.',2],
  [['“Is there a knot for sorry?”','He thinks about this for a very long time. “No,” he says. “For that you have to go yourself.”']]),
 T('“My eldest wants to leave the mill,” Hamo says to the fire. “He wants to see the sea.” He says the word sea the way another man might say the word gambling. “What would you tell him?”',
  ['“Let him go, and leave the door open.”','Hamo chews on this until the logs burn down. “A mill door is always open,” he says finally. “It is the draught.” But he goes home looking lighter, and sends you a sack of fine white flour a week later with no note.',3],
  ['“Ask him what he is looking for.”','“Ask him,” Hamo repeats, as though you have suggested something new and daring. “I had been telling.” He finishes his cup, puts on his hat and sets off at once, before he can lose his nerve.',0,0,'luck'],
  [['“Did you ever want to leave?”','“Once. I got as far as the bridge at Heron Ford. Then I thought about who would grease the wheel.” He shrugs. “I have not decided whether that was duty or fear. Perhaps it was only that I like the wheel.”']])]),

V('corin','Corin Vell','Reeve of Redleaf',look(1,2,1,2,'mail','crimson'),[
 T('“Only a neighbour calling.” Corin Vell brushes a russet leaf from his sleeve and admires your camp at length: the fire, the stacked wood, the way the paths are swept. “What a fine thing you have built. And who watches it at night? I ask only because I would lie awake.”',
  ['Answer him honestly','He listens with the closest attention, nodding, and thanks you so warmly that you feel you have done him a favour. Long after he has gone you are still wondering what he meant to do with it. He has left silver on the log, for your hospitality.',2],
  ['“Enough people. Thank you.”','“I am sure,” he says, smiling, and lets the silence run on to see if you will fill it. You do not. He looks almost pleased, the way a man is pleased to find a lock that is actually locked.',0,0,'drill'],
  [['“How is Redleaf?”','“Prosperous, thank the season. Our woods stay gold half the year, so the timber cures on the branch, so to speak. The trouble with being prosperous is that one’s neighbours start to look careless. One longs to help them.”']]),
 T('He has brought cider and two good cups. “No business tonight,” says Corin, and pours. “Tell me about yourself. What does a person like you want? Everyone wants something. It is the most friendly question there is.”',
  ['“A quiet life and good neighbours.”','“Then we want the same thing,” he says, and touches his cup to yours. It occurs to you afterwards that he did not say which of you would be keeping whom quiet. The cider was excellent.',1],
  ['“What do you want, Corin?”','For a moment the smile rests, and underneath it is someone tired. “Never to be cold again,” says the reeve of Redleaf. “Nor any of mine.” Then the smile is back, and he is asking after your roof.',0,0,'prep'],
  [['“You said you had a bad winter once.”','“My first as reeve. I was proud. I would not ask Lowmarch for grain, nor Wenlow, nor anyone.” He turns his cup slowly. “We buried eleven. I learned that a man must always have something to bargain with, long before he needs it.”']])]),

V('maren','Maren Aldous','Lady of Lowmarch Keep',look(0,0,1,1,'leather','midnight'),[
 T('“Do not stand up,” says the lady of Lowmarch, dropping onto an upturned crate in her father’s coat, which is still too wide at the shoulders. “I have had people standing up at me all week. I would like to be somewhere for one hour where nobody needs an answer.”',
  ['Pour her something and ask nothing','She stays an hour, and then two. She watches the fire, laughs twice, and falls asleep for a few minutes with her chin on her chest. When she wakes she thanks you stiffly, as though you have lent her a great sum, and leaves a coin under her cup.',2],
  ['Talk with her about walls','She comes alive. With a stick in the ashes she shows you where your gate is weak, why a wall should never be straight and how her own keep cheats the eye from the road. “Nobody asks me the things I actually know,” she says.',0,0,'drill'],
  [['“What is it like, being lady of a keep?”','“Forty people look at me at breakfast to find out whether we will be all right.” She picks at the cuff of the coat. “I have learned to eat slowly and look calm. Inside I am counting sacks.”']]),
 T('She arrives with mud to the knee and a ledger under her arm. “I am doing the accounts myself now,” says Maren. “All of them. It is dreadful. Is it meant to be this dreadful, or am I doing it wrong?”',
  ['Go through a page with her','Column by column you find that she is doing it right, which is worse news in one way and much better in another. She sits back. “So it is only difficult,” she says. “I can manage difficult. I was afraid it was me.”',3,1],
  ['“Do the same amount every day.”','“Every day,” she says, doubtful. “Even feast days?” Ten minutes, you tell her, and stop. She writes “TEN MINUTES” inside the cover in large letters and underlines it twice. It is more than she did for her own wax seal.',1,0,'prep'],
  [['“Who taught you your letters?”','She is quiet a while. “Tobin. He made the alphabet into soldiers, and Q was the one that never went anywhere without its friend.” She closes the ledger. “I do not know what to do with remembering that. I suppose one keeps it, along with the rest.”']],()=>done_('fr5')),
 T('“I found my father’s notes,” she says. She has them folded small inside the coat. “He did not know what he was doing either. There is a whole page that only says ASK SOMEBODY, and then he never did.”',
  ['“Then you are already ahead of him.”','She reads the page once more, and her mouth does something complicated. “Because I am here,” she says. “Asking.” She tucks the notes away over her heart and stays for supper.',2],
  ['“What do you need to ask?”','It takes her the length of a log to say it. “Whether they would follow me if the keep were gone.” You ask what she thinks. “Some,” she says, surprised. “Cook would. Old Wat would.” She counts on her fingers, and runs out of fingers.',0,0,'luck'],
  [['“What was he like?”','“Loud. Kind when he remembered to be. He bought tapestries when we needed slates.” She smiles despite herself. “They are very good tapestries. We wear one as a blanket in the bad months.”']],()=>done_('fr5'))]),

V('tobin','Tobin Crane','Once of Lowmarch’s accounts',look(1,4,0,0,'clothes','snow'),[
 T('Tobin Crane has his hat in both hands and stays standing until you point to a seat. “I have grown very fond of an honest ledger,” he says, “having recently kept the other sort. I wondered whether I might look over yours. It is the one thing I can offer.”',
  ['Hand him your tallies','He reads with a finger under each line and clicks his tongue. In two places you had counted wrong, both times against yourself. “People who worry always do,” he says, and counts two coins into your palm.',2],
  ['Decline, kindly','“Wise,” he says, without any offence at all. “I would think twice.” But you ask him to stay for supper anyway, and for a while the old man cannot quite manage his spoon.',0,0,'prep'],
  [['“How are you, Tobin?”','“Forty mouths were my business for thirty years. Now it is one.” He looks into the fire. “I wake at four to count stores that are no longer mine to count. I expect it will stop.”']]),
 T('“I have been thinking about the exact week it began,” says Tobin, without greeting. “It was not a grand decision. It was one sack, on a bad day, and I told myself it was only until spring. I wanted to tell somebody how small it was at the start.”',
  ['“Thank you for telling me.”','He nods several times and cannot speak. When he can, he talks about barley prices for half an hour, very precisely, and you understand that this is how he recovers. He leaves a careful note on how to store your own.',1,0,'prep'],
  ['“And what would have stopped you?”','He gives it real thought. “Saying it aloud to one person. Any person.” He puts his hat on. “I had a hall full of them. I chose not to worry them, and called that kindness.”',0,1,'luck'],
  [['“Have you spoken with Maren?”','“She sends me the accounts to check. Nothing else in the envelope.” He smooths the brim of his hat. “Last week there was a pressed flower between two pages. It may have fallen in. I have kept it in case it did not.”']])]),

// ---------- travellers ----------
V('peddler','A peddler','Sells luck by the knot',look(2,2,2,1,'leather','crimson'),[
 T('A thin peddler sets down a pack twice his own width and unrolls a strip of felt. On it lies a row of knotted red cords. “A lucky knot, two gold,” he says. “Luckier than it looks, which is not difficult, as you can see.”',
  ['Buy a knot','He ties it to your doorpost with great ceremony and three breaths of muttering. That very evening you turn out an old boot and find coins you had given up on. “Coincidence,” you tell the knot. The knot does not argue.',3,1],
  ['“Not today, thank you.”','He rolls up the felt without the least grudge. “Then have this one for nothing,” he says, and hands you the ugliest. “I cannot sell it and I cannot bear to throw it out. Perhaps it will do better with somebody patient.”',0,0,'luck'],
  [['“Do they truly work?”','“I will tell you what I have seen. A person ties one on the door. Every time they pass it, they remember they meant to have a better week. Then they are a little more careful.” He shrugs. “Is that the knot? I do not care. I sell them either way.”']]),
 T('The peddler is back, and limping. “Three days from the coast,” he says, easing off a boot. “Everybody downriver is buying rope, lamp oil and hard biscuit. When people buy those three together, they are expecting something and will not say what.”',
  ['Bind his foot and feed him','In the morning he walks a little straighter. He pays you in news: which ferryman has raised his price, which road has washed out, and where a cart was left with half its load still in it.',0,1,'map'],
  ['Sell him some of your own stores','He haggles cheerfully and badly, on purpose, you suspect. You come out ahead, and he comes out with a full pack and an excuse to pass this way again.',3],
  [['“What do you think is coming?”','“Nothing, most likely. People frighten each other and buy biscuit.” He pulls the boot back on, winces, and looks north for longer than he means to. “I bought biscuit.”']])]),

V('bard','A travelling singer','Forty songs, six with happy endings',look(0,1,1,2,'robe','gold'),[
 T('The singer tunes a little flat-backed harp while looking hopefully at your cooking pot. “A song for supper?” she asks. “I know forty. Six of them end well. I can do a sad one first, so that the soup tastes better after.”',
  ['Give her supper and ask for a good ending','She sings of a town that kept its fire through a long winter, one log at a time, each person bringing one. It is not about yours. By the last verse you notice that some of the others are not sure of that, and are glancing at the woodpile.',0,0,'heal'],
  ['Ask for news instead','“Grain is dear downriver. The mill at Wenlow is the talk of every inn. And someone is buying rope, a great deal of rope.” She strikes one low string. “I do not like a song that starts with rope.”',0,0,'prep'],
  [['“Where did you learn forty songs?”','“From forty people who would not let me leave until I had got them right.” She smiles. “A song is the only thing you can give away and still have. I have tried it with coats. It does not work.”']]),
 T('She arrives humming and stops short at your fire. “I have half a song,” she says. “It is about a person who kept getting up. I cannot finish it, because I do not know what they do on the mornings when they cannot.”',
  ['“They do one small thing.”','She goes very still, then scrabbles for her charcoal. “One small thing,” she mutters, “and that counts as getting up.” She sings it through twice by your fire. You find it stays with you for days.',0,0,'luck'],
  ['“Someone else gets them up.”','“So it needs two voices,” says the singer, delighted. She makes you learn the second part. You are not good. She says that does not matter in the second part, and pays you half her evening’s takings.',2,1],
  [['“Does the person in your song ever rest?”','“Oh, in the middle. There has to be a quiet verse, or the listeners do not believe the rest.” She plucks a soft chord. “I nearly left it out. It turned out to be the part people ask for.”']])]),

V('child','A girl with a basket','Keeper of one very rude goat',look(1,0,2,1,'clothes','moss'),[
 T('A girl of about seven marches up to the fire and plants her basket. “My goat is missing,” she says. “She is brown. She is rude. Her name is Biscuit but she does not come to it. Will you look, or are you one of the busy grown-ups?”',
  ['Help her look','You search for most of the afternoon and find Biscuit on the roof of an empty shed, eating it. Getting her down is a campaign. The girl pays you with enormous seriousness, one coin at a time, counting aloud.',3,1],
  ['Point her toward the ford','She considers your finger, then your face. “You are a busy one,” she decides, kindly enough, and nods and marches off. An hour later she passes the other way, being dragged by a goat, and waves.',0],
  [['“Why do you keep her if she is so rude?”','The girl thinks this is a silly question. “Because she is mine. Also she is only rude when she is frightened or hungry or it is a weekday.”']]),
 T('The girl is back, without the goat but with a very large sheet of bark. “I am making a map,” she announces. “It has all the important places. You may be on it if you can say why you are important.”',
  ['“I keep the fire going.”','She weighs this. “Every day?” Most days, you say, and you start again when you miss one. “That counts,” she rules, and draws you beside the fire, much larger than any building, holding a stick.',0,0,'luck'],
  ['Ask to see the important places','The well. The tree with the good branch. The stone that looks like a toad. A hollow she is not allowed to go to, marked very clearly so that she will not go there by accident. You learn two places you did not know.',0,0,'map'],
  [['“What is in the hollow?”','“I do not know,” she says, with great patience. “I am not allowed to go.”']]),
 T('This time the goat is here, on a rope, chewing. “She had a baby,” says the girl. She opens her coat and there is a very small kid inside, asleep. “I have not named him. A name is important. You can suggest, but I may say no.”',
  ['“Toast.”','She whispers it to the kid, watches his face and nods. “Biscuit and Toast.” She is enormously satisfied. The goat eats your glove.',1],
  ['“Wait until you know him a bit.”','“Yes,” she says, struck. “Some names you have to find out.” She buttons her coat gently and walks home very slowly, so as not to shake him.',0,0,'heal'],
  [['“Who looks after them at night?”','“Gran and me, in turns. Gran says doing a thing for something small every day is how you find out you are big.” She looks down at herself. “I am not yet. But I have started.”']])]),

V('soldier','An old soldier','Served a lord nobody names now',look(2,4,0,0,'mail','snow'),[
 T('An old soldier walks a full circle round your camp before he comes to the fire, looking at it the way a physician looks at a tongue. “Your watch stands all on one side,” he says. “Do you want to hear how that ends, or shall I just eat?”',
  ['Listen, and let him drill your people','You spend the evening moving posts and walking the night in pairs. He makes everyone do it twice, then once more in the dark. By the end the camp knows where to stand without being told.',0,2,'drill'],
  ['Feed him and let him rest','He eats with his back to something solid, salutes the fire and sleeps under the eaves in his boots. In the morning he is gone, and the gap in your fence has been mended with his own cord.',1],
  [['“Where did you serve?”','“A hill you have not heard of, for a lord who has been forgotten, over a field that is now cabbages.” He spoons up his stew. “I took it very seriously at the time. The cabbages are excellent.”']]),
 T('The old man lowers himself down by stages. “Cold gets in the joints,” he says. He watches one of your people splitting wood badly and cannot bear it. “No, no. Let the weight do it. You are fighting the axe.”',
  ['Ask him what else you are fighting','He gives you a long look. “Sleep,” he says. “I can see it in your shoulders. An army that will not rest loses to the first fresh man it meets. That is not poetry. I have been the fresh man.”',0,0,'heal'],
  ['Ask him to stand a watch with you','Neither of you says a word for three hours. Near dawn he tells you the names of the four who stood beside him, slowly, and asks you to remember one. You choose the youngest.',0,1,'prep'],
  [['“Do you miss it?”','“I miss knowing what to do when I woke.” He rubs his knee. “So now I make a thing to do. Boots, shave, walk to somewhere with a fire. It is a small war, but I have not lost a day yet.”']])]),

V('pilgrim','A pilgrim','Walking to keep a promise',look(0,3,0,2,'robe','midnight'),[
 T('The pilgrim’s sandals are held together with twine. “May I rest here?” he asks. “I have been walking to keep a promise, and I find that promises are very much heavier on the feet than on the tongue.”',
  ['Give him a bed and ask nothing','He sleeps the sun round. When you wake the blanket is folded square, with a small coin in the middle of it and a sprig of rosemary, and he is a speck on the south road.',2],
  ['Walk with him a mile','On the way he tells you the promise. It is a small one, made to a person who can no longer check whether it is kept. That, he says, is why he is keeping it. You walk back slowly.',0,1,'prep'],
  [['“What if you cannot finish?”','“Then I will have walked as far as I could in the right direction.” He wriggles his toes by the fire. “I do not think that is nothing. I asked about it at every shrine, and not one person could make it into nothing.”'],
   ['“Do you ever want to turn back?”','“Every morning, until about the second milestone. Then I am too far along to be bothered.” He smiles. “The trick is not to hold the argument while still lying down.”']]),
 T('This pilgrim is older and carries a bundle of thin wooden slips on a cord. “Names,” she says. “People give them to me to carry to the shrine. I read one aloud at each rest, so that somebody has said it today.”',
  ['Ask her to carry one for you','You think about it for longer than you expected to. She writes it without remarking on your choice, reads it once by your fire, and threads it with the others. You feel something you had been holding set itself down.',0,0,'heal'],
  ['Offer to read one aloud','The slip she hands you says only MY BROTHER WHO WAS FUNNY. You read it clearly. Across the fire someone who had not been listening looks up, and for a moment everybody is thinking of a funny brother.',1],
  [['“Who reads yours?”','The question stops her. “Nobody has asked,” she says. She unties a blank slip, writes on it and gives it to you without a word, and looks into the flames until you have read it out.']])]),

V('tinker','A tinker','Mends what others give up on',look(1,1,0,1,'leather','moss'),[
 T('A tinker’s cart arrives with a noise like a falling kitchen. “Pots, hinges, bell clappers, spectacle frames,” he sings. “I mend what you have given up on. I do not mend friendships. I tried once, and soldered the wrong two people.”',
  ['Find him things to mend','You bring a split pot, a lame hinge and a lantern that has not closed properly since autumn. He mends all three, undercharges badly, and you sell the pot before he is out of sight.',3,1],
  ['“Nothing broken today.”','“Give it a week,” he says cheerfully, and puts the kettle on your fire as though it were his own. He tells you which of your tools is about to fail. He is right by supper.',0,0,'luck'],
  [['“Why not throw things away?”','“Because of the second mend. The first time you fix a thing you learn where it is weak. Fix it again and it is stronger there than anywhere.” He taps a patched kettle. “People too, I am told, though I do not have the flux for it.”']]),
 T('He is working on something small at your fire: a toy waterwheel made of tin scraps. “No one ordered it,” the tinker admits. “I mend all day. Now and then I have to make one thing that was never broken, or I forget I can.”',
  ['Hold the pieces while he works','It takes until the stars are out. When he pours water over it the wheel turns, and the two of you watch it for far longer than a grown person should.',0,0,'heal'],
  ['Ask him to teach you to solder','You burn a thumb and join two things that were not meant to meet. By the third try your seam holds. “There,” he says. “Now you are dangerous.” He pays you a share for the pot you finished.',2,1],
  [['“Who is it for?”','“Whoever looks as if they need it.” He glances at the children of your camp, then at you, and seems to be making up his mind between them.']])]),

V('shepherd','A shepherd','Grazes the high meadow',look(2,0,0,0,'clothes','gold'),[
 T('The shepherd whistles once and her flock stops at the edge of your camp as if against a wall. “Wolves have been bold,” she says, by way of good evening. “Two nights running. Mind your south side.”',
  ['Trade news with her','You tell her about the ford; she tells you where the pack sleeps by day and how to walk past it without being of interest. You both come away better off.',0,0,'drill'],
  ['Water her flock','Your people carry water until the trough is full. She presses a good sheep’s cheese on you, wrapped in leaves, and will not discuss payment.',3,1],
  [['“How do you count them all?”','“I do not count. I know them. That one thinks gates are a rumour. That one is sorry about everything. If one is missing there is a hole in the noise.”']]),
 T('She has a lamb inside her coat. “Came early,” says the shepherd, settling close to the fire. “I will be up with her every two hours. It is not hard work. It is only work that will not be skipped.”',
  ['Sit up with her and take turns','By the third time you have got the knack of the feeding rag. Near morning the lamb stands, falls, stands and shouts. “There,” says the shepherd softly. “That is the whole wage.”',0,1,'heal'],
  ['Give her a dry corner and wood','She thanks you with a nod and stacks the wood the way she likes it. In the morning there is a skein of clean wool beside your tent, worth good money at any market.',3],
  [['“What do you do when you lose one?”','She is quiet for a while. “Feel it. Then go and look after the others, who are still there and still hungry.” She tucks the coat closer. “It is not that the one did not matter.”']])]),

// ---------- people of the river, who come when there is a reason ----------
V('mab','Mab','Keeps the boat at Heron Ford',look(2,4,2,0,'clothes','moss'),[
 T('A broad woman with forearms like hams ties up a flat boat below the camp and stumps up the bank. “Mab,” she says. “I pole the ford. Your people keep crossing and paying me in good mornings. I have come to see whether you have anything more nourishing.”',
  ['Give her a hot meal','She eats two bowls without speaking, which you take to be praise. Then she wipes her mouth and tells you where the sandbars have shifted, which is worth far more than the stew.',1,0,'luck'],
  ['Help her patch the boat','The two of you caulk a seam with moss and pitch until your fingers stick together. She pays you the going rate, minus the price of the pitch you spilled.',3,1],
  [['“Have you kept the ford long?”','“Thirty-one years. My mother before me. You learn the river is never the same two days, and the people never stop telling you that it looks just as it did yesterday.”']]),
 T('“Saw lamps last night,” says Mab, without being asked, warming her hands. “Going upstream. Nobody carrying them. I have seen it a few times now. I do not wave.”',
  ['Ask her to show you where','She takes you out at dusk and shows you the place where the water lies flat as a plate. Nothing comes. On the way back she points out a landing you had never noticed, overgrown but sound.',0,1,'map'],
  ['Tell her to sleep on this bank tonight','She grumbles that a ferrywoman sleeps on her boat, and then sleeps by your fire for ten hours. She leaves you a string of smoked eels.',2],
  [['“Are you frightened of them?”','“Of lamps? Lamps are somebody being careful. It is the ones who go about the river with no light that you want to watch.”']])]),

V('bette','Bette Ashe','Beekeeper from the south hedges',look(0,2,2,2,'leather','gold'),[
 T('A small round woman arrives wearing a veil pushed back on her hat and smelling strongly of smoke. “Bette Ashe,” she says. “I keep bees. Forty-two hives. I have come because one of my swarms has gone missing, and swarms like somewhere warm.”',
  ['Help her search your camp','You find them hanging in a humming cluster under the eaves. She talks to them in a low voice and shakes them gently into a straw skep. Nobody is stung, except the one person who said nobody would be.',3,1],
  ['Let them stay if they like','“Generous,” says Bette, eyeing you. “You will not think so in June.” But she shows you how to set up a proper hive, and leaves you a pot of honey that shines like a lamp.',0,0,'heal'],
  [['“Do the bees know you?”','“They know my smell and my temper. Come to them cross and they will tell you about it. I have become a much calmer woman than I was born, purely out of self-defence.”']]),
 T('Bette sets a comb on a leaf between you. “Each of them makes about a spoonful’s worth of nothing in her whole life,” she says. “A drop of a drop. And look at that.” She waits for you to look properly.',
  ['“It is how a winter store gets made.”','“Just so. Nobody in that hive does anything heroic. They only do not stop.” She nods at your woodpile, your stores, your swept path. “You know this already, by the look of the place.”',1,0,'prep'],
  ['Buy candles and honey from her','She wraps them in cloth and counts your coins twice into her apron. The candles burn clean all week, and you get three times your money selling what you do not use.',3,1],
  [['“What do they do in the cold?”','“Huddle and shiver, and take turns on the outside. That is the part people miss. The one in the warm middle goes out to the edge when it is her time.”']])]),

V('gorran','Gorran','A cutter of names',look(2,1,1,0,'leather','midnight'),[
 T('A grey, heavy-shouldered man unrolls a cloth full of chisels on your log and begins, without a word, to sharpen them. “I cut names,” Gorran says at last. “Graves, doorposts, boundary stones. If there is something you want to last, I am passing this way.”',
  ['Have your camp’s name cut','He works all afternoon with small patient taps, blowing away the dust after each. The stone by your path now says where it is. People walking past slow down to read it.',0,0,'prep'],
  ['Ask him to show you how','He gives you a scrap of slate and the bluntest chisel he owns. “One letter,” he says. Your one letter takes until dusk. He studies it and says that the next will be better, and pays you for clearing his chips.',2,1],
  [['“Have you ever been asked to remove a name?”','His hands stop. “Once. A man paid well. I took off the top of the stone and it was done in an hour.” He tests an edge on his thumbnail. “I cannot remember the name now. I can remember that I was sorry.”']]),
 T('Gorran has a cracked boundary stone on a sledge. “Wenlow and somebody,” he says. “The somebody has weathered off. Both sides claim the field. I am meant to cut what it used to say.”',
  ['“Cut what you can read, and leave the rest blank.”','He looks at you for a long moment. “They will not like it.” Then he takes up the mallet. “But it will be true, and they can fill in the rest by talking to each other, which they have not tried.”',2,0,'prep'],
  ['Help him take a rubbing first','With charcoal and an old sheet, three more strokes come up out of the stone. It is not the whole word. It is enough to start an argument between two quite different villages, and he buys you supper for your trouble.',3,1],
  [['“Why stone and not paper?”','“Paper says what somebody meant this year. Stone has to be meant for longer. People are more careful when they are paying by the letter.”']])]),

V('idony','Idony','A scholar of the old empire',look(0,0,2,1,'robe','snow'),[
 T('A young woman with ink to the elbows and three pairs of spectacles asks if she might look at your ground. Not your camp. The ground. “Idony,” she adds, remembering that people like names. “I study Vhal. There is supposed to be a great deal of it under this forest.”',
  ['Show her what you have noticed','She takes notes at a furious rate and asks questions you had not thought to ask: which way the old stones face, whether the frost lies differently. By evening you see your own camp as a much older place.',0,0,'prep'],
  ['Trade a warm bed for a lesson','Over supper she explains that the empire weighed everything, even favours, and that its clerks kept tallies of things that cannot be counted. “That,” she says, waving a spoon, “is usually where it starts to go wrong.”',2,0,'map'],
  [['“What happened to Vhal?”','“Nobody knows. It did not fall. Nothing was burned, nobody invaded. It simply stopped, and then everyone around it found they could not quite say what it had been like.” She pushes up a pair of spectacles. “That is what keeps me awake.”']]),
 T('Idony is back and looks as though she has not slept. “I had a theory,” she says, “and on the road here I found the thing that ruins it. Four months of work.” She sits down with a thump.',
  ['“Four months of work is not lost.”','“I know where not to dig,” she says slowly. “And how to read the tax hand. And that I was too pleased with myself in the third month.” Her shoulders come down. She shows you her new idea before she has finished the sentence.',0,0,'luck'],
  ['Feed her and send her to bed','She argues, yawning, and loses. In the morning the flaw in the theory turns out to be a smaller flaw than it looked at night. She tips you for the porridge out of sheer relief.',3,1],
  [['“Why does it matter so much to you?”','“Somebody spent their whole life in those streets. Got up, went to work, worried about their teeth.” She cleans a lens on her sleeve. “It seems rude that no one should know.”']])]),

V('tamsin','Tamsin','Eight, of Wenlow, and her gran',look(0,0,2,2,'clothes','crimson'),[
 T('A very small girl holds a letter out in front of her as proof of identity. It is yours. “I am Tamsin,” she says. Behind her an old woman leans on a stick and looks at your snowless ground for a long time. “It is real,” Tamsin tells her. “I said.”',
  ['Show her everything','The fire, the tents, the place where the frost stops. She asks if she can touch the warm stone, touches it, and then sits on it for the rest of the visit, being important.',2],
  ['Give her a job to do','She carries kindling one stick at a time with fierce concentration. When the pile is done she looks at it, then at you. “I helped keep it,” she says. Her gran has to find something to do with her handkerchief.',0,0,'luck'],
  [['Talk with her gran','“My own gran told me there were warm places once,” says the old woman quietly. “I told it to Tamsin as a story. I had stopped believing it about fifty years back. It is a strange thing to walk into.”']])],
 {kid:true,when:()=>wrote('m1')}),

V('ferro','Ferro','A mapmaker with ink on his nose',look(1,4,1,1,'clothes','gold'),[
 T('A thin man with a long leather tube on his back compares your camp with a sheet of vellum, turning it this way and that. “Ferro,” he says. “We have corresponded. You are about a thumb’s width from where I put you, and I want to know which of us is wrong.”',
  ['Walk the bounds with him','You pace it out together while he mutters numbers. It is the map that is wrong. He corrects it on the spot, with a small flame beside your name, and pays you a surveyor’s fee.',3,1],
  ['Tell him what lies beyond','You describe paths you have walked and places you have only heard of. His pen cannot keep up. In exchange he unrolls a corner of the sheet and shows you something you did not know was there.',0,0,'map'],
  [['“Why do you draw the world?”','“So that the next person is less frightened. A blank is a terrible thing to walk into. A blank with one good ford marked on it is a journey.”']])],
 {when:()=>wrote('m2')}),

V('anselm','Brother Anselm','Keeper of a far shrine',look(2,3,0,0,'robe','moss'),[
 T('A short, bald man in a brown robe arrives on a donkey that does not wish to have arrived. “Anselm,” he says. “You answered my letter. I have asked that question of a hundred keepers, and I like to see the faces behind the good answers.”',
  ['Ask him to pray with you','He does it plainly, without any flourish, and stops while you still wish he would go on. “Short and daily,” he says, getting stiffly to his feet. “Long and once is mostly showing off.”',0,0,'heal'],
  ['Ask what he does when he cannot pray','“I sit where I usually pray, at the usual time, and say that I cannot.” He scratches the donkey. “It turns out that is also a prayer. I was annoyed about it for some years.”',0,1,'prep'],
  [['“Do you ever miss a day?”','“Of course. The shrine does not fall down. I used to think I had to make it up, and then I was praying about arrears. Now I only begin again at the next bell.”']])],
 {when:()=>wrote('m7')}),

V('greycoat','A man in a grey coat','There is a hole where a badge was',look(0,1,0,2,'clothes','snow'),[
 T('He stops well outside the firelight and holds his coat open so that you can see the torn threads where a badge was. “I was one of theirs,” he says. “A lamp. I will go if you want. I only wondered if there was somewhere a person could sit who had been one of theirs.”',
  ['“Sit. The soup is hot.”','He holds the bowl a long time before he eats. Then he tells you how it goes: they are kind to you, very kind, the first month. You will know the kindness now if you meet it.',0,0,'prep'],
  ['Ask what he did with them','“Dug, mostly. Held jars.” He does not make excuses, and you do not offer him any. In the morning he splits wood until his hands bleed, and leaves the only coins he has on the block.',2],
  [['“Why did you join?”','“There was a thing I could not stop remembering. They said they could take it, and they did.” He stares into the soup. “I do not know what it was. I only know that I am not the better for the hole.”']]),
 T('The man in the grey coat comes back with more colour in his face. “I have been writing things down,” he says, and shows you a strip of bark covered in small letters. “What I remember. Each morning. There is more than there was.”',
  ['Ask him to read you one','“My mother hummed when she was counting.” His voice goes on the last word. He reads it again, to make sure it is still there, and it is.',0,0,'heal'],
  ['Give him work to stay for','He takes the night watch without being asked twice, and walks it as if it were something precious. Your people sleep better.',0,1,'drill'],
  [['“Do the others want to leave?”','“Some. It is hard to leave people who say they are the only ones who will remember you.” He folds the bark carefully. “It is not true. But you have to find one other person first, to learn that.”']])],
 {when:()=>done_('c4')}),

V('sailor','A Salt Crown sailor','Far from any sea',look(1,4,2,1,'leather','midnight'),[
 T('A sailor with rings in both ears and no boat anywhere in sight asks for water. “Salt Crowns,” she says, before you can wonder. “Yes, those. No, I am not counting your mills. I was, and then I stopped being paid, and I find I have no idea what to do on land.”',
  ['Put her to work on the ropes','She re-rigs every line in the camp and is appalled by what she finds. Your tents have never stood so well. She takes her wage and asks whether there is more tomorrow.',3,1],
  ['Ask what her captains want','“Grain, before anything. The islands had two bad harvests. People who are hungry will listen to any man with a plan and a fleet.” It is worth knowing, and worth thinking about kindly.',0,0,'prep'],
  [['“What is it like, out there?”','“Wet. Very large. At night you steer by one star and do the same small things to the same ropes, and one morning there is land, though you never once saw yourself getting closer.”']])],
 {when:()=>done_('fr8')})
];
