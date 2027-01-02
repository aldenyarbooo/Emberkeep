// The towns of the Four Roads: their people, politics, letters, errands and festivals.

// ---------- what your neighbours think of you (moved only by story and letter choices) ----------
const NEIGHBOURS={
 odile:['Odile Farrow','Baker of Bramblefield. Trades in bread and gossip, and undercharges for both.'],
 hamo:['Hamo Penrose','Miller of Wenlow. Slow to speak, slower to forgive a lord.'],
 corin:['Corin Vell','Reeve of Redleaf. Generous, patient, and always counting.'],
 maren:['Maren Aldous','Lady of Lowmarch Keep. Nineteen years old, with more walls than soldiers.'],
 tobin:['Tobin Crane','Steward of Lowmarch. Has kept the keep alive longer than anyone has thanked him for.']};
const bond=(who,n=1)=>set('f_'+who,(F('f_'+who)||0)+n);
const standing=who=>{const n=F('f_'+who)||0;return n>=3?'Sworn friend':n>=1?'Friendly':n<=-2?'Bitter':n<0?'Wary':'Getting to know you'};
function peopleFold(){
 const met=Object.keys(NEIGHBOURS).filter(k=>F('met_'+k));
 return met.length?fold('people','Neighbours · '+met.length,met.map(k=>`<div class="entry"><b>${NEIGHBOURS[k][0]}</b> <span class="dim">${k==='tobin'&&F('fled')?'Gone':standing(k)}</span><div class="dim">${k==='tobin'&&F('fled')?'Once steward of Lowmarch. He left by the west path.':k==='tobin'&&F('exposed')?'Once steward of Lowmarch. He gave up his keys.':NEIGHBOURS[k][1]}</div></div>`).join('')):'';
}
const meet=(...who)=>who.forEach(k=>set('met_'+k));
const baseLetterFold=letterFold;
letterFold=()=>baseLetterFold()+peopleFold();

// ---------- the story: The Four Roads ----------
const after=id=>()=>!!S.st.done[id];
const part=(id,n,when,hint,nodes)=>({id,n,side:true,daily:true,book:'The Four Roads',when,hint,start:'a',nodes});
const end=(t,sum,fx)=>({end:true,t,sum:()=>sum,fx});
CHAPTERS.push(
part('fr1','Flour on the Road',after('c1'),'A cart is coming.',{
 a:{t:()=>['A handcart creaks up to your fire behind a broad woman floured to the elbows. “Odile Farrow. Bramblefield. I bake. I also walk a long way when I am angry.”','There is a new post on the river road, she says, with a chain across it and Lowmarch’s seal nailed to the top. Every third sack goes to the keep. She shows you the paper they gave her.'],fx:()=>meet('odile'),
  c:[{l:'Feed her first. The paper can wait',to:'fed'},{l:'Study the seal on the paper',chk:['lore',4,'seal','plain']},{l:'Offer to walk the road with her',to:'walk'}]},
 fed:{fx:()=>bond('odile'),t:()=>['She eats your porridge, tells you three things that are wrong with it and then who in Bramblefield is courting whom. By the second bowl she has decided that you are worth knowing.'],c:[{l:'Hear about the toll',to:'end'}]},
 seal:{fx:()=>{set('sawwax');bond('odile')},t:()=>['The wax is brown candle stub, not the red a keep would use, and the stamp is worn on one side, as if pressed by someone in a hurry. You tell her. She goes very quiet.'],c:[{l:'Keep the paper safe',to:'end'}]},
 plain:{t:()=>['It looks like any seal you have ever seen, which is not many. Odile folds it away again.'],c:[{l:'Hear the rest',to:'end'}]},
 walk:{fx:()=>bond('odile',2),t:()=>['You walk beside the cart to the chain. Two bored guards look at you, at your boots and at each other, and let one sack through untaxed. “First time in a month,” says Odile.'],c:[{l:'Walk home',to:'end'}]},
 end:end(()=>['“If the grain does not reach Wenlow,” she says at parting, “the mill stops. If the mill stops, nobody on this river eats white bread again this year. Or any bread, some of us.”'],'Lowmarch has chained the river road, and Bramblefield’s grain is stuck.')}),
part('fr2','Wenlow Pays No Lord',after('fr1'),'The mill wheel has stopped.',{
 a:{t:()=>['The great wheel at Wenlow stands still. Hamo Penrose sits under it, mending a sack that does not need mending.','Behind him, young men are sharpening billhooks. “They mean to burn the toll post,” he says. “Tell me why they should not.”'],fx:()=>meet('hamo'),
  c:[{l:'“Burn it, and Lowmarch has its excuse.”',chk:['spirit',5,'calm','heat']},{l:'“I will carry your grievance to the keep myself.”',to:'carry'},{l:'Pick up a billhook',to:'burn'}]},
 calm:{fx:()=>{bond('hamo');set('peace')},t:()=>['Nobody likes it. One by one, the billhooks go back on the wall. Hamo watches you a long moment and pours two cups.'],c:[{l:'Drink',to:'end'}]},
 heat:{t:()=>['Your words go out into the yard and nobody picks them up. Hamo sighs and takes the torch from his eldest. “Not today,” he tells them. It is the most he can buy.'],c:[{l:'Go home worried',to:'end'}]},
 carry:{fx:()=>{bond('hamo');set('envoy');set('peace')},t:()=>['“A go-between,” says Hamo, tasting the word. “We have not had one since my mother.” He gives you a sack-tie knotted three times: Wenlow’s mark of speech.'],c:[{l:'Take the knot',to:'end'}]},
 burn:{fx:()=>{bond('hamo');bond('maren',-1);set('burned')},t:()=>['It burns very well. The guards run without being chased. Wenlow cheers you all the way home, and somebody in the trees takes careful note of your face.'],c:[{l:'Watch the smoke',to:'end'}]},
 end:end(()=>[F('burned')?'Before the ashes are cold a new chain is up, and there are four guards instead of two.':'The wheel still does not turn. But for now nothing is on fire.'],'You met Hamo Penrose under a mill wheel that has stopped.')}),
part('fr3','The Reeve’s Offer',after('fr2'),'Redleaf is paying attention.',{
 a:{t:()=>['Corin Vell of Redleaf arrives with two wagons of seasoned timber and a warm smile. “For your walls. A gift.”','He sits, and warms his hands. “Lowmarch is weak. If Wenlow, Bramblefield and your camp stand behind Redleaf, we need never pay a toll again. Somebody must hold the river road. Better a friend.”'],fx:()=>meet('corin'),
  c:[{l:'Accept the timber and promise your support',to:'yes'},{l:'“What happens to the toll when you hold the road?”',chk:['wits',5,'catch','smooth']},{l:'Thank him, and send the wagons home',to:'no'}]},
 yes:{fx:()=>{bond('corin',2);set('redleaf');earn(3)},t:()=>['He clasps your arm in both hands and leaves a purse for your trouble. It is only afterwards that you notice he never said what your support would be for.'],c:[{l:'Stack the timber',to:'end'}]},
 catch:{fx:()=>{set('suspect');bond('corin',-1)},t:()=>['For half a breath the smile stays and the rest of him does not. “Why, it would be fair,” he says. Fair to whom, he does not say.'],c:[{l:'Watch him go',to:'end'}]},
 smooth:{t:()=>['“It goes away, of course,” he says, so easily that you find you have nodded.'],c:[{l:'See him to the path',to:'end'}]},
 no:{fx:()=>{bond('corin',-1);bond('hamo')},t:()=>['“Proud,” he says. “I was proud, before my first bad year.” Wenlow hears of it, and approves.'],c:[{l:'Wave him off',to:'end'}]},
 end:end(()=>['Not long after, a rider goes by on the west path with his badge turned in, taking the long way round to Lowmarch.'],'Corin Vell of Redleaf wants the river road for a friend: himself.')}),
part('fr4','Polite Gates',after('fr3'),'Someone should ask at the keep.',{
 a:{t:()=>['The gates of Lowmarch open for you with great courtesy and a terrible squeal. Half the yard is weeds. A porter who is also evidently the cook takes your things and apologises for the draught.','Lady Maren Aldous receives you in a coat that was her father’s. You lay the toll paper in front of her. She reads it twice. “I ordered no toll,” she says. “My seal hangs on a nail by my steward’s door.”'],fx:()=>meet('maren','tobin'),
  c:[{l:'“Then your steward is robbing people in your name.”',to:'blunt'},{l:'“Say nothing yet. Let us look first.”',chk:['resolve',5,'quiet','loud']},{l:'“Did you never wonder how the roof got mended?”',chk:['wits',6,'roof','loud']}]},
 blunt:{fx:()=>{bond('maren');bond('tobin',-1)},t:()=>['Her face burns. “That man taught me to read.” But she does not tell you to leave, and at last she asks what proof you need.'],c:[{l:'Ask for his ledger',to:'end'}]},
 quiet:{fx:()=>{bond('maren',2);bond('tobin')},t:()=>['She folds the paper into her sleeve. “You could have shamed me in my own hall.” Her voice is not quite steady. “Thank you.”'],c:[{l:'Plan it together',to:'end'}]},
 roof:{fx:()=>{bond('maren');bond('tobin')},t:()=>['She looks up at new slates, then at the empty granary door across the yard. “Oh,” she says. “Oh, Tobin.”'],c:[{l:'Go and find out',to:'end'}]},
 loud:{fx:()=>bond('tobin',-1),t:()=>['Your voice carries further in a stone hall than you meant. Somewhere above, a door closes softly.'],c:[{l:'Lower your voice',to:'end'}]},
 end:end(()=>[F('burned')?'“And someone burned my toll post,” she adds, looking at your face a little too long.':'As you leave, a grey-haired man holds the gate for you. He knows exactly why you came.'],'Lady Maren never ordered the toll. Her seal hangs where her steward can reach it.')}),
part('fr5','The Steward’s Ledger',after('fr4'),'The numbers will say something.',{
 a:{t:()=>['The ledger is small, neat and worse than you expected, though not in the way you expected. The toll grain went into the keep’s own bins. There are forty people here, and there was food for eleven.','One other line repeats, month after month: “From our friend in the russet wood, for keeping the chain up.” Tobin finds you reading it. He does not run. “Would you have let them starve?” he asks.'],
  c:[{l:'Show Maren everything, in front of everyone',to:'public'},{l:'“Tell her yourself. Now.”',chk:['spirit',6,'confess','flee']},{l:'Keep the russet line to yourself, for leverage',to:'keep'}]},
 public:{fx:()=>{bond('hamo');bond('maren');bond('tobin',-2);bond('corin',-1);set('exposed')},t:()=>['It is very quiet in the hall. Tobin lays his keys on the table one at a time. Maren does not look at him until the last one.'],c:[{l:'Take the page to the others',to:'end'}]},
 confess:{fx:()=>{bond('tobin',2);bond('maren');set('mercy')},t:()=>['He goes up the stair like an old man. An hour later she comes down red-eyed, holding his arm. “He stays,” she says, “and he will serve at Hamo’s wheel one day in seven until it is paid back.”'],c:[{l:'It is a good sentence',to:'end'}]},
 flee:{fx:()=>set('fled'),t:()=>['He nods, goes for his cloak and does not come back. Tracks lead west, toward the red trees.'],c:[{l:'Bring the ledger to Maren',to:'end'}]},
 keep:{fx:()=>{set('secret');bond('corin')},t:()=>['You copy the line and close the book. A thing like that may buy more later than it would today. You try not to think about who is paying for later.'],c:[{l:'Put it away',to:'end'}]},
 end:end(()=>['The chain is Corin’s as much as anyone’s. And the grain is still behind it, or eaten.'],'The toll fed a starving keep, and Redleaf paid to keep the chain up.')}),
part('fr6','The Ninth Stone',after('fr5'),'Something old was agreed here.',{
 a:{t:()=>['Odile takes you to the Antler Stones. “Eight stand,” she says. “My grandmother counted nine.” You find it lying under the turf, face down.','It takes the two of you, a fence post and a great deal of bad language to turn it. Cut into it are four lines running to one ring, and words older than any town here: BREAD, WATER, TIMBER, WALL. NO ROAD IS SHUT BY ONE HAND.'],
  c:[{l:'Read the small letters around the ring',chk:['lore',6,'ring','worn']},{l:'Stand the stone up again',chk:['might',6,'raised','fallen']}]},
 ring:{fx:()=>set('oath'),t:()=>['“And one shall keep a fire in the middle, belonging to none, to hear all four.” Odile reads it again over your shoulder. Then, slowly, she turns to look toward your camp.'],c:[{l:'Say nothing for a while',to:'end'}]},
 worn:{t:()=>['Moss and weather have had the rest. You can make out one word: FIRE.'],c:[{l:'Brush off your knees',to:'end'}]},
 raised:{fx:()=>{set('oath');set('raised');bond('odile')},t:()=>['It drops into its old socket with a thump you feel in your teeth. All nine stand. Around the ring, clear at last: ONE SHALL KEEP A FIRE, BELONGING TO NONE, TO HEAR ALL FOUR.'],c:[{l:'Catch your breath',to:'end'}]},
 fallen:{t:()=>['It will not be lifted by two people. You leave it face up, so the sky can read it.'],c:[{l:'Walk home',to:'end'}]},
 end:end(()=>['Four towns once swore an oath, and somebody went to a good deal of trouble to see that it was never read again. You would like to know who.'],'The fallen ninth stone holds an old oath between four towns.')}),
part('fr7','The Table at the Ford',after('fr6'),'Get them all in one place.',{
 a:{t:()=>['Planks on barrels in the shallows at Heron Ford, so that nobody is on their own ground. Odile brings bread. Hamo comes. Maren comes, with her chin up.',F('redleaf')?'Corin takes the seat beside yours and pats your shoulder, so that everyone sees it.':'Corin comes last, and counts the chairs.'],
  c:[{l:'Lay the oath on the table',if:()=>F('oath'),chk:['spirit',6,'sworn','broke']},{l:'Lay the russet-wood page on the table',if:()=>F('secret'),to:'page'},{l:'Feed them, and let them talk until they tire',chk:['resolve',6,'sworn','broke']}]},
 sworn:{fx:()=>{set('peaceful');bond('hamo');bond('maren')},t:()=>['It is a very long time before anyone stops shouting, and longer before anyone laughs. Then Hamo breaks a loaf in four and pushes one piece across to the girl in her father’s coat.'],c:[{l:'Watch her take it',to:'end'}]},
 page:{fx:()=>{set('corinCold');set('peaceful');bond('corin',-2);bond('maren')},t:()=>['Corin reads it, and smiles, and keeps smiling. “Very well. Redleaf will be generous,” he says, and signs for the open road. He does not look at you again. You will want to remember that.'],c:[{l:'Meet his eye anyway',to:'end'}]},
 broke:{fx:()=>set('uneasy'),t:()=>['A cup goes over, then a bench. Nobody is hurt. Nobody is agreed. Hamo wades home without his hat.'],c:[{l:'Fish out the hat',to:'end'}]},
 end:end(()=>[F('peaceful')?'The chain comes down. It takes Maren and Hamo together to lift it.':'The chain stays. But Maren sends half the toll grain back without being asked, and that is somewhere to begin.'],'All four towns sat at one table in the river.')}),
part('fr8','Keeper of the Middle Fire',after('fr7'),'They have something to ask you.',{
 a:{t:()=>['They come to your fire together, which is itself a small miracle.',F('peaceful')?'“The roads are open,” says Maren. “Somebody has to hear us the next time we want to close them.”':'“We cannot agree,” says Maren. “We can agree that we need somebody who belongs to none of us to sit in the middle while we try again.”'],
  c:[{l:'Take up the middle fire',to:'keep'},{l:'“Only if every road gets a say in it, yours too, Tobin.”',if:()=>!F('fled'),to:'all'},{l:'“I will listen. I will not rule.”',to:'listen'}]},
 keep:{fx:()=>{set('middlefire');bond('maren');bond('hamo');bond('odile')},t:()=>['Odile sets a loaf by your fire, Hamo a cup of water, Maren a stone from her own wall.',F('corinCold')?'Corin sets down a split log last of all, without looking at you, and does not stay to see it catch.':'Corin sets down a split log, and warms his hands at it before anyone else can.'],c:[{l:'Accept',to:'end'}]},
 all:{fx:()=>{set('middlefire');bond('tobin',2);bond('odile')},t:()=>['A grey-haired man at the back looks up sharply. Nobody objects. He comes to stand with the others, holding his hat.'],c:[{l:'Make room for him',to:'end'}]},
 listen:{fx:()=>{set('middlefire');bond('odile',2)},t:()=>['“Good,” says Odile. “We have had quite enough of the other thing.”'],c:[{l:'Sit down with them',to:'end'}]},
 end:end(()=>['Hamo is the last of them to leave. He stops at the edge of the firelight. “There were boats off the river mouth this week,” he says. “Salt Crown colours. They were counting our mills.”','END OF BOOK ONE OF THE FOUR ROADS'],'You keep the middle fire for the four towns. Boats are watching the river.',()=>earn(8))})
);
Object.assign(SCENE_OF,{fr1:'fire',fr2:'river',fr3:'fire',fr4:'palace',fr5:'hearth',fr6:'oak',fr7:'river',fr8:'fire'});

// ---------- errands the towns ask for once you know them ----------
const errand=(id,n,cost,h,sk,d,at,after_,o)=>QUESTS.push({id,n,cost,h,sk,d,at,after:after_,loot:[],o});
errand('e1','Carry Odile’s loaves to the ford',1,2,'might',5,[380,560],'fr1',['Every loaf arrives warm, and the ferrywoman buys two.','Delivered, with one corner nibbled.','You arrive late with cold bread and a long story.','The river got more of it than anyone.']);
errand('e2','Dress the millstones at Wenlow',1,3,'wits',6,'wenlow','fr2',['Hamo runs a thumb along the grooves and says nothing, which from him is applause.','Good enough to grind.','You learn a lot, mostly about your knuckles.','A chipped stone and a very quiet miller.']);
errand('e3','Mend the wall at Lowmarch',2,4,'might',7,[760,60],'fr4',['A whole stretch stands true. Maren comes out to carry stones beside you.','The worst gap is closed.','It holds, if nobody leans.','Half of it comes down again, with you under some of it.']);
errand('e4','Sit up with the keep’s sick',1,4,'spirit',7,[745,90],'fr5',['By morning the fever has broken, and the cook will not let you leave unfed.','A quiet night. They are glad not to be alone.','You doze, and wake guilty.','It is a long, hard night for everyone.']);

// ---------- letters from the towns ----------
LETTERS.splice(1,0,
 {id:'n1',need:'fr1',from:'Odile Farrow',t:'I have told Bramblefield about your porridge. Do not worry, I was generous. I have also told them about what is under it, and they have asked me to send you something.\n\nShall I send you a loaf, or the recipe?',
  c:[['The loaf, please','It arrives under a cloth, still smelling of the oven. There is gossip folded underneath.',0,'odile'],['The recipe','“Brave,” she writes, and sends both, having no faith in you.',0,'odile']]},
 {id:'n2',need:'fr2',until:'fr7',from:'Ansa Penrose, aged thirty, of Wenlow',t:'My father will not write, so I am. He has sat under that wheel every day since it stopped. He says that something has moved into the mill pond now that the water is still, and that somebody has to watch it.\n\nHe says that you listened. Is there anything you can tell him that would get him indoors?',
  c:[['“Whatever it is, it will hate the wheel. Get it turning.”','“He has gone in to oil the gears,” she writes. “He is almost cheerful.”',0,'hamo'],['“Sit with him. Two can watch a pond.”','She took two cups out, and an axe. They saw it, she writes. It saw the axe.',0,'hamo']]},
 {id:'n3',need:'fr4',from:'Maren Aldous',t:'My father never asked anyone for advice, and look at my roof. There is less food in this keep than anybody here believes.\n\nHow do you tell people a hard thing when they depend on you?',
  c:[['Plainly, and early','“I told them about the grain. Some cried. Then they started counting what we do have.”',0,'maren'],['With something to do about it','“I put them to digging, all of them, me as well. Nobody has had the breath to complain.”',0,'maren']]},
 {id:'n4',need:'fr8',from:'A sailor of the Salt Crowns',t:'I counted your mills because I was paid to. I am writing because you gave my brother directions once and did not ask his colours.\n\nOur grain is coming up grey. Hungry captains make bad neighbours. Do not let your four roads fall out now.',
  c:[['Send word to all four towns','Hamo doubles the watch. Odile bakes hard bread that will keep.',0,'hamo'],['Write back and ask who pays him','No reply comes, only a single grey feather.']]}
);

// ---------- festivals of this world, on real dates ----------
const FESTIVALS=[
 ['newfire','New Fire',[12,31],[1,3],'Every hearth on the river is put out and lit again from a neighbour’s. Nobody begins a year alone.'],
 ['thaw','Thaw Bells',[2,27],[3,5],'Frosthollow hangs bells on its sledges and rings the ice away.'],
 ['blossom','Blossom Walk',[4,18],[4,25],'Redleaf walks its boundaries under the flowers, and argues about where they are.'],
 ['lamps','Midsummer Lamps',[6,20],[6,27],'Lamps are floated on the fen, one for each thing you hope to keep.'],
 ['loaf','Loaf Fair',[8,1],[8,7],'Bramblefield bakes the first of the new grain and gives it away until it is gone.'],
 ['table','Harvest Table',[9,21],[9,28],'Planks are laid across Heron Ford, and no one may refuse bread to the person opposite.'],
 ['stones','Stone Vigil',[10,30],[11,2],'Candles at the Antler Stones for those who kept the roads before.'],
 ['longnight','Longest Night',[12,18],[12,23],'The Wenlow mill is lit from top to bottom, and stories are told until the light comes back.']];
function festival(){
 const d=new Date(),v=(d.getMonth()+1)*100+d.getDate();
 return FESTIVALS.find(([, ,a,b])=>{const x=a[0]*100+a[1],y=b[0]*100+b[1];return x>y?v>=x||v<=y:v>=x&&v<=y});
}
// one gift for each festival each year
const festKey=f=>{const d=new Date();return f[0]+(f[0]==='newfire'&&d.getMonth()===11?d.getFullYear()+1:d.getFullYear())};
function festivalCard(){
 const f=festival();if(!f)return'';
 const joined=(S.fest||{})[festKey(f)],can=habitsToday()>=habitsNeeded();
 const extra=f[0]!=='table'?'':F('peaceful')?' This year all four towns will sit down together.':F('uneasy')?' This year the towns have asked for separate tables.':'';
 return `<div class="card event"><div class="dim">Festival</div><b>${f[1]}</b><div>${f[4]}${extra}</div>${joined?`<p>${FEST_DAY[f[0]]}</p><div class="dim">You joined in this year.</div>`:`<button data-x="fest" ${can?'':'disabled'}>${can?'Join in · a gift of 2 gold':'Finish '+habitsNeeded()+' habits today to join in'}</button>`}</div>`;
}
document.addEventListener('click',e=>{
 if(!e.target.closest('[data-x="fest"]'))return;
 const f=festival();if(!f||habitsToday()<habitsNeeded())return;
 S.fest=S.fest||{};if(S.fest[festKey(f)])return;
 S.fest[festKey(f)]=true;earn(2);save();sfx('chime');render();
});
const baseBanner=extrasBanner;
extrasBanner=()=>festivalCard()+baseBanner();
// strings of flags over the fire while a festival is on
function bunting(R,t){
 const cols=['#e8627a','#f2c14e','#7fcf5a','#8fb4ff','#c9a0ff'];
 for(const [x0,x1,y] of [[94,148,166],[98,144,204]]){
  R(x0,y-2,1,12,'#6a4430');R(x1,y-2,1,12,'#6a4430');
  for(let x=x0+1;x<x1;x++){const u=(x-x0)/(x1-x0),sag=Math.round(Math.sin(u*Math.PI)*6);R(x,y+sag,1,1,'#2a1a20');if((x-x0)%5===2){const c=cols[(x/5|0)%cols.length],w=(t+x)%8<4?0:1;R(x-1,y+sag+1,3,1,c);R(x-1+w,y+sag+2,2,1,c);R(x+w,y+sag+3,1,1,c)}}
 }
}
