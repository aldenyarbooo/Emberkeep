// SPOILERS. Expeditions: long story journeys made in stages. Choose who comes and what to pack,
// stop on the way, then push on or turn back. The engine is in journeys.js.
const SUPPLIES={
 rope:{n:'Coil of rope',c:3,d:'For ledges, water and anything that has fallen down a hole.'},
 oil:{n:'Lamp oil',c:2,d:'For the dark, and for looking closely at things.'},
 bread:{n:'Trail bread',c:2,d:'For sharing. People tell more when they are fed.'}};
// A choice: l label, r result, need (a supply, used up), who (a companion walking with you),
// g gold, p bonus on the chapter's choices, f a thing the story remembers.
const EXP={
'c4.a':{stops:[
 {name:'the leaning trees',art:'snow',t:w=>['An hour out, the forest changes. The trees here grew up leaning, every one of them, away from something to the north, the way people turn their shoulders to a cold wind.','In the mud below them is a line of boot prints, three pairs, going your way. One pair drags something heavy with a blade on it.',w.includes('kestra')&&'Kestra crouches over them. “This morning,” she says. “They are not trying to hide. People who do not try to hide think nobody can stop them.”'],
  c:[{l:'Follow the prints closely',r:'You keep your eyes on the ground and your mouth shut. By the time the light turns you know their stride, which one is tired, and that the tired one keeps stopping to look back, as if she has forgotten something behind her.',p:1,f:'x_tired'},
     {l:'Light a lamp and search the leaning roots',need:'oil',r:'Wedged under a root is a grey badge, a hand holding a lamp, dropped in a hurry. Scratched on the back in small letters: “So I do not forget why. Her name was Wenna.” Below it, a second hand has written the name again, because the first had started to fade.',g:1,f:'x_badge'},
     {l:'Let Kestra find a faster way',who:'kestra',r:'She takes you along a deer path so narrow you walk it sideways. It saves a long loop, and at the far end she stops beside a white painted mark and lays two fingers on it as she passes. She does not seem to know that she does it.',p:1}]}
]},
'c7.a':{stops:[
 {name:'the western gully',art:'stair',t:w=>['The gully is steeper than it looked from above. A stream runs along the bottom under a skin of ice, and the far wall is all roots and loose black stone.','Halfway down, the old path has simply gone, taken by some winter before you were here. There is a drop as high as a house.'],
  c:[{l:'Climb down carefully on the roots',r:'It is slow and it is frightening and you arrive with your hands bleeding a little. But you know now exactly how to get back up, which matters more than you would think when you are about to go somewhere dark.'},
     {l:'Tie off the rope and go down properly',need:'rope',r:'You drop neatly to the bottom and leave the rope hanging for the way home. Beside your landing, half buried, is an old iron ring set in the rock. Someone else once tied a rope here, and never came back to untie it.',p:1,f:'x_ring'},
     {l:'Ask Kestra whether she has been here',who:'kestra',r:'“No,” she says at once. Then she walks straight to a crack in the wall that you had not seen, and steps down it without looking at her feet. At the bottom she stands very still for a while, and says she must have guessed.',p:1,f:'x_keknew'}]},
 {name:'the watchman’s niche',art:'stair',t:w=>['Just above where the steps begin there is a hollow in the rock with a stone seat worn smooth. Whoever sat here could see the top of the gully and the top of the stair at once.','On the wall beside the seat are rows of tally marks, hundreds of them, in fours crossed by a fifth. Near the end they grow crooked. The last one is only half made.'],
  c:[{l:'Sit in the seat a while',r:'From here you understand the job. The watcher was not looking out for people coming up the valley. The seat faces the stair. Whatever they were waiting for, they expected it to come from below.',p:1,f:'x_watch'},
     {l:'Light the niche and read the walls',need:'oil',r:'Under the tallies, cut small and neat: “Relief is late. I will not leave until I am relieved. If you find this, you are not my relief unless you mean it.” You read it twice and find that you have taken your hat off.',p:2,f:'x_relief'},
     {l:'Have Orrin count the marks',who:'orrin',r:'He counts them under his breath, faster than anyone should be able to. “Eleven years, four months,” he says, and then, before you can ask how he did it, “that is a very long time to leave a man.” His voice is not steady.',p:1,f:'x_counted'}]}
]},
'd3.a':{stops:[
 {name:'the drowned causeway',art:'river',t:w=>['The road to the fen was raised once, on good stone, so that an empire’s carts could cross without wetting an axle. Now it goes under the water for long stretches and comes up again further on.','An eel catcher is sitting on a dry stretch, mending a trap. He says nobody should cross after noon. He cannot remember why, only that his father was very firm about it.'],
  c:[{l:'Wade it before the light goes',r:'The water is colder than anything you have ever stood in. Twice your foot finds nothing. You come out on the far side shaking, and the eel catcher raises one hand to you from a long way back, looking surprised.'},
     {l:'Share your bread and let him talk',need:'bread',r:'Halfway through the loaf it comes back to him. “The lamps,” he says. “After noon they start lighting them, and if you walk among them unlit yourself, you get to wondering whether anyone lit one for you.” He shows you a way round on the high tussocks.',p:2,f:'x_eel'},
     {l:'Rope the posts and cross together',need:'rope',r:'You go post to post with the line taut behind you. Under your feet you can feel cut letters on the stones, a name every few paces: the people who built the road. You try to keep count and lose it at thirty.',p:1}]},
 {name:'the house on stilts',art:'lamps',t:w=>['A single house stands over the water on black legs. Its door is open and a kettle is warm, and every surface inside is covered in little paper tags tied on with thread. “Cup,” says one. “Your chair,” says another. “This is the stove. It is hot.”','An old woman looks up and smiles at you, and asks, politely, whether you are her daughter.'],
  c:[{l:'Say no, gently, and stay for tea',r:'She is not upset. She says her daughter will be along, and shows you the tag by the door that says so. The ink on it has been gone over so often that it has worn through the paper. You write her a new one before you leave.',f:'x_tags'},
     {l:'Fill her lamp before you go',need:'oil',r:'The lamp in her window was nearly dry. When it catches again she watches it for a long moment. “That one’s for a girl,” she says, quite clearly. “I had a girl.” Then it is gone from her again, but she looks easier.',p:2,f:'x_lamp'},
     {l:'Leave her your bread',need:'bread',r:'She cuts it in two without thinking and sets half on the other side of the table, at an empty place. Her hands know what she does not. You leave quietly so as not to disturb it.',p:1,g:1}]}
]},
'd4.a':{stops:[
 {name:'the river landing',art:'river',t:w=>['Below the ford the river grows broad and brown, and the only way on is by a grain boat whose master looks you over for a long time. “To Ilvane?” she says. “Nobody goes to Ilvane to be happy just now. The palace has its shutters closed.”'],
  c:[{l:'Work your passage on the oars',r:'Your back will remember it. But rowers talk, and by evening you have heard that the queen sleeps in a room with a small bed in it, and that the laundry has twice been asked about a child’s shirt that nobody owns.',p:1,f:'x_shirt'},
     {l:'Share your bread with her crew',need:'bread',r:'The master breaks it, chews, and decides she likes you. She tells you which gate the oil carts use, because a palace that is hiding something is always hiding it by the oil store.',p:2,f:'x_gate'},
     {l:'Pay your way and sleep',r:'You sleep on sacks of barley and wake to gulls. Rested, you find you can think clearly about what you will say, which is worth something at a palace.',p:1}]},
 {name:'the salt road shrine',art:'river',t:w=>['The last stretch is along the sea. At a roadside shrine, people have nailed up little wooden toys: boats, horses, a carved dog. Some are bright and new. The paint on the newest is still tacky.','A man is hanging one up. Asked who it is for, he opens his mouth and stands there holding the nail.'],
  c:[{l:'Help him hang it',r:'You hold the horse while he hammers. When it is done he thanks you and cries, and says he does not know what is wrong with him today. There is room on the board for a great many more.',f:'x_toys'},
     {l:'Tie your rope to mend the fallen board',need:'rope',r:'Half the shrine has come down in the wind. You lash it upright, and turning the boards over you find the oldest toys of all, black with age, hung by people who had the same thing happen to them three hundred years ago.',p:2,f:'x_oldtoys'}]}
]},
'd8.a':{stops:[
 {name:'the broken aqueduct',art:'city',t:w=>['You walk east in the shadow of the great arches. Where one has fallen, its stones lie across the road in a heap as big as a barn, and each one has a small mark cut in it: the sign of whoever paid for it in memory.',w.includes('orrin')&&'Orrin walks past the first few without looking. At the ninth he stops, puts his thumb in the mark as though it fits there, and then hurries on.'],
  c:[{l:'Climb over the fall',r:'It takes the whole afternoon. From the top you can see the city for the first time, white and entire and without one thread of smoke.',p:1},
     {l:'Rope up and cross the standing arch',need:'rope',r:'The channel along the top is dry and straight and wide enough to walk two abreast. You save hours, and find a child’s clay boat lying where the water stopped.',p:2,f:'x_boat'},
     {l:'Ask Orrin about the marks',who:'orrin',r:'“A stonemason’s tally,” he says, and then, a long way further on, as if you had asked again: “No. It was what they gave. Each one of those is a birthday, or a face.” He does not say how he knows.',p:1,f:'x_marks'}]},
 {name:'the last inn',art:'hearth',t:w=>['A day short of the walls there is a roadside inn with its sign still swinging. The tables are set. Behind the counter a ledger lies open at a half-written line, and the pen is still in the fold.'],
  c:[{l:'Read the ledger',r:'Prices, beds, a complaint about mice. Then, on the last page, the writing changes. “Soldiers say the empress’s girl is dead. The empress says she is not. Bells all day.” The line after it stops in the middle of a word.',p:1,f:'x_bells'},
     {l:'Light the cellar and look below',need:'oil',r:'Casks, a broom, and on the wall in chalk, over and over, in a hand that gets larger and more frightened: MY NAME IS TOM HARRIDAY I KEEP THIS INN. You say the name aloud once, so that it has been said.',p:2,f:'x_tom'},
     {l:'Eat your own bread at their table',need:'bread',r:'It seems only manners to leave a crust on the counter. When you look back from the door the room seems less like a held breath, though nothing in it has moved.',p:1}]}
]},
'x1.a':{stops:[
 {name:'the first blaze',art:'oak',t:w=>['The surveyor marked her trees with a notched square, and forty years on you can still find them if you know to look above your own head, where the bark has carried them up.','At the first one there is also a white painted mark, fresh. Someone has been keeping her trail clear.'],
  c:[{l:'Search the ground beneath it',r:'A brass button and the stub of a good pencil. She stopped here to draw something. From where you stand there is only one thing to draw, which is the crown of Grandmother Oak, far off above the others.',g:1},
     {l:'Light the hollow in the trunk',need:'oil',r:'A twist of oilcloth, and inside it a page. “Day 4. The forest folk say there is always somebody at the fire by the great oak. I asked who. They said, whoever she calls.”',p:1,f:'x_calls'}]},
 {name:'the split rock',art:'snow',t:w=>['The blazes lead to a rock as big as a cottage, split down the middle. The gap is just wide enough for a thin person, and the wind comes through it singing one low note.'],
  c:[{l:'Squeeze through',r:'You leave a button and some skin behind. On the inside face of the rock she has drawn a map of the whole valley, with every spring marked, and one small flame where your camp stands.',p:1},
     {l:'Rope your pack over the top and climb',need:'rope',r:'From the top you find her cairn, and under the top stone her compass, still true. It does not point north. You watch it for some time, and it points, steadily, at home.',g:3,f:'x_compass'}]}
]},
'x2.a':{stops:[
 {name:'the post road',art:'snow',t:w=>['An imperial post road climbs into the hills, its milestones all still standing. Every tenth one has a little iron box for letters. The boxes are full.'],
  c:[{l:'Take only the one that has fallen out',r:'“Mother, I am coming on the ninth. Keep the blue blanket.” You put it back in the box it was going to travel from, and shut the lid hard against the weather.',p:1},
     {l:'Stop to dry the soaked ones',need:'oil',r:'You spend an hour warming pages by the lamp. Most are about money, weather and who has had a baby. It is the most ordinary hour you have spent since you came up the river, and it nearly undoes you.',p:1,g:1,f:'x_ordinary'}]},
 {name:'the ford at the top',art:'river',t:w=>['The road used to cross a gorge by a bridge. The bridge is gone, and on the far side you can see the post house with its roof still on.'],
  c:[{l:'Go the long way round',r:'It is very long. You arrive footsore, having had plenty of time to think about who you would write to, if you could be sure they would remember you when it came.'},
     {l:'Throw the rope across',need:'rope',r:'On the fourth throw it catches. You cross hand over hand with the water roaring underneath, and feel more alive at the other side than you have in weeks.',p:2},
     {l:'Feed the goatherd and ask the way',need:'bread',r:'She knows a ledge. She also knows that a light shows in the post house some nights, and that her grandmother said it was the postmistress, still sorting.',p:1,f:'x_light'}]}
]}
};
Object.assign(TRIPS,{
 'x1.a':{to:[215,300],name:'the surveyor’s last camp',h:3,who:[],why:'Forty years ago a surveyor named Aldith Reeve walked the Mossdeep and listed every camp in it. Her trail markers are still on the trees. Follow them and see where she stopped.'},
 'x2.a':{to:[700,330],name:'the post house',h:4,who:[],why:'High in the hills stands an imperial post house where nothing has been delivered in three hundred years. The letters should still be there, and one of them may say what really happened on the last day.'}
});
CHAPTERS.push(
{id:'x1',n:'The Surveyor’s Trail',book:'An expedition',side:true,when:()=>!!S.st.done.c4,hint:'Old marks on the trees.',start:'a',nodes:{
 a:{t:()=>['Her last camp is a ring of stones, a rotted tent pole and a tin box with the lid tied down. Nothing has disturbed it. It looks as if she stepped away to fetch water.','Inside the box is her book of camps. The final entry is longer than the rest. “The fire by the great oak is empty. I sat by it three nights and it would not warm me. I am not the one. I have left the kindling stacked for whoever is.”','You remember, now that you think of it, that there was dry kindling under a flat stone when you first arrived. You thought you were lucky.'],
  c:[{l:'Take her book home',to:'book'},{l:'Stack fresh kindling for the next traveller',to:'wood'}]},
 book:{fx:()=>{earn(8);set('x_book')},t:()=>['You tie the lid down again and carry the box under your arm. She spent a season writing down who lived where, so that it would be known. It seems wrong to leave that to the weather.','In the lining of the box are the last of her wages, which she will not be needing.'],c:[{l:'Start for home',to:'end'}]},
 wood:{fx:()=>{set('x_wood');give('salve')},t:()=>['You gather until your arms are full and stack it as neatly as you know how, under the flat stone, where the rain will not reach. Then you put her tin box on top.','In the box, wrapped in wax paper, is a pot of feverleaf salve, still good. You think she would want it used.'],c:[{l:'Start for home',to:'end'}]},
 end:{end:true,t:()=>['You walk back along her blazes, renewing the white paint where it is thin. At your own fire you sit for a long while before lighting it, and it catches at the first spark.'],sum:()=>'You followed a surveyor’s old trail to her last camp.'}}},
{id:'x2',n:'Letters Never Sent',book:'An expedition',side:true,when:()=>!!S.st.done.d3,hint:'The old post road.',start:'a',nodes:{
 a:{t:()=>['The post house is one long room of pigeonholes from floor to rafters, each one stuffed. At the end of it a high stool, a candle stub and a woman’s grey shawl.','Only one letter lies on the sorting table, set apart and squared to the edge. The seal is a closed eye over a sheaf of wheat. It is addressed, in a fine and shaking hand, to “Whoever will remember for me.”'],
  c:[{l:'Break the seal',to:'read'},{l:'Leave it sealed and sort it with the others',to:'kept'}]},
 read:{fx:()=>{set('x_read');earn(5)},t:()=>['“I am going to do a thing tonight that I cannot undo,” it says. “I will take something from everyone so that they may go on living. If you are reading this then someone has begun, a little, to remember. Be gentle with them. It will hurt.”','“And if anyone should ever speak of the one I am doing this for, let the first thing said be that rain was a joy.” There is no signature. You fold it the way it was folded.'],c:[{l:'Carry it home with care',to:'end'}]},
 kept:{fx:()=>{set('x_kept');give('clear')},t:()=>['It was not written to you, or you are not yet sure that it was. You find the pigeonhole for letters with no street, and slide it in, and stand there with your hand on it for longer than you meant to.','On the stool, under the shawl, is a stoppered flask of something clear and sharp, left for whoever had to work late.'],c:[{l:'Close the door behind you',to:'end'}]},
 end:{end:true,t:()=>['On the way down you find that you are saying the names of the people at your own camp, one after another, in time with your feet.'],sum:()=>'You found the old post house and the letter left on its table.'}}}
);
Object.assign(SCENE_OF,{x1:'snow',x2:'city','x1.a':'felled','x2.a':'palace'});
// what happened on the way comes back later
(()=>{
 const after=(at,...lines)=>{const [c,n]=at.split('.'),node=CHAPTERS.find(x=>x.id===c).nodes[n],base=node.t;node.t=()=>[...base(),...lines.filter(([k])=>F(k)).map(l=>l[1])]};
 after('c4.a',['x_badge','One of the diggers has a pale patch on her coat where a badge used to be. You have it in your pocket, with the name Wenna on the back.'],['x_tired','You know the one who keeps looking back before you see her face.']);
 after('c7.a',['x_relief','Somewhere above you is a stone seat that has been empty a very long while. Relief is late.'],['x_watch','The watcher’s seat faced this stair. You find that you would rather not turn your back on it either.'],['x_ring','An old iron ring was set in the gully for someone who went down and did not come up. You think about your own rope.']);
 after('c9.a',['x_relief','“I will not leave until I am relieved.” You understand the man on the stone seat better tonight.']);
 after('d3.a',['x_tags','“Cup. Your chair.” You think of the house on stilts, and of tags tied on with thread, and wonder who would tie them for you.'],['x_lamp','Somewhere out there burns a lamp you filled, for a girl.']);
 after('d4.a',['x_shirt','In this house there is a child’s shirt that nobody owns.'],['x_toys','You saw the shrine on the salt road. It is not only the queen.'],['x_oldtoys','This has happened before, to many houses at once. The oldest toys on the salt road are black with age.']);
 after('d8.a',['x_bells','Bells all day, the innkeeper wrote. Every tower in sight still has its rope hanging.'],['x_boat','The clay boat is still in your pocket.'],['x_tom','TOM HARRIDAY, you say to yourself, to have said it. There were so many more.']);
 after('c7.door',['x_keknew','Kestra does not look about her like someone seeing a place for the first time.'],['x_counted','Orrin is counting something on his fingers again, and stops when he sees you look.']);
 after('d8.desk',['x_marks','“It was what they gave,” Orrin told you at the fallen arch, about the marks.']);
 after('d4.cellar',['x_gate','The oil store, just as the boat’s master said.']);
 after('d3.a',['x_eel','You are lit, you remind yourself. Somebody at your own fire would light a lamp for you.']);
 after('x1.a',['x_calls','“Whoever she calls.” You read the entry again.'],['x_compass','Her compass, in your pocket, swings toward home and stays there.']);
 after('x2.a',['x_light','The candle stub is soft. It was burning not long ago.'],['x_ordinary','After all those ordinary letters on the road, you notice how unlike them this one looks.']);
 after('d9.truth',['x_read','“Rain was a joy.” So this is who her mother was writing about, at a sorting table in the hills.']);
 after('d10.a',['x_read','“Be gentle with them,” she wrote. You wonder if she remembers asking it.'],['x_kept','A sealed letter sits in a pigeonhole in the hills, and its writer is walking toward you.']);
 after('d10.end',['x_book','The surveyor’s book sits open by your fire. There is room under her last entry for one more line.'],['x_wood','Far off, under a flat stone, there is dry wood stacked for someone. It will wait there for whoever comes after you.']);
})();
