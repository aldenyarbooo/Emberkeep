// What the player is allowed to see. Secrets live in the SPOILERS file.
const START_GOLD=5;
// cls: melee, ranger, magic, summoner. p: Power on weapons, Guard on armor. b: extra bonuses.
const CLASSES={melee:'Melee',ranger:'Ranger',magic:'Magic',summoner:'Summoner'};
const W=(n,cls,p,c,art,col,more)=>({n,cls,p,c,art,col,...more});
const WEAPONS={
 knife:W('Hunting knife','melee',1,0,'knife',['#e8eef8','#8b96aa']),
 bow:W('Ash bow','ranger',3,12,'bow',['#8a4a2a','#f4efe2']),
 spear:W('Iron spear','melee',4,22,'spear',['#8ef0ff','#3aa8d8']),
 axe:W('Forester’s axe','melee',5,30,'axe',['#c4cede','#7b869c'],{req:'smithy'}),
 longbow:W('Yew longbow','ranger',6,34,'bow',['#b8702f','#f4efe2'],{from:'c3'}),
 daggers:W('Twin fen knives','ranger',6,42,'daggers',['#9ff0d0','#3f9a80'],{from:'c4',b:{resolve:1}}),
 boar:W('Boar spear','melee',6,40,'spear',['#e8d8b0','#a88a58'],{from:'c5'}),
 sword:W('Vhal-steel sword','melee',7,55,'sword',['#8ef0ff','#3aa8d8'],{req:'smithy'}),
 glaive:W('Moonsilver glaive','melee',8,40,'glaive',['#d8e8ff','#8ea8d8'],{from:'c6',b:{spirit:1}}),
 crossbow:W('Skarn crossbow','ranger',9,75,'crossbow',['#a8b4cc','#5a6480'],{req:'smithy',from:'c7'}),
 maul:W('Breaker’s maul','melee',9,85,'maul',['#8d8ab8','#4c4964'],{req:'smithy',from:'d2'}),
 lampbow:W('Lamplight bow','ranger',12,130,'bow',['#2f8f8a','#fff0a0'],{from:'d3',b:{spirit:1}}),
 cutlass:W('Tide cutlass','melee',10,100,'sword',['#8affe0','#2f9a8a'],{from:'d4',b:{wits:1}}),
 warden:W('Warden’s greatblade','melee',13,165,'sword',['#fff0a0','#c29a52'],{from:'d8'}),
 wand:W('Ash wand','magic',6,60,'wand',['#c9a0ff','#6a3ad0'],{from:'d5'}),
 lstaff:W('Lantern staff','magic',9,115,'staff',['#ffcf4a','#ff7a28'],{from:'d7'}),
 codex:W('Tithe codex','magic',12,175,'codex',['#6a3ad0','#c9a0ff'],{from:'d9',b:{lore:1}}),
 rattle:W('Acorn rattle','summoner',6,90,'rattle',['#b7ff8a','#3fae5a'],{from:'d10'}),
 namebell:W('Bell of calling','summoner',9,145,'bell',['#d0fbff','#4ab8e8'],{from:'d10'}),
 rootblade:W('Rootsong blade','melee',11,0,'sword',['#b7ff8a','#3fae5a'],{story:1,b:{spirit:1}}),
 frostbow:W('Hoarfrost bow','ranger',10,0,'bow',['#4ab8e8','#d0fbff'],{story:1,b:{resolve:1}}),
 crook:W('Heartwood crook','summoner',12,0,'crook',['#d8a860','#b7ff8a'],{story:1,b:{spirit:1}})};
const ARMOR={
 clothes:W('Traveler’s clothes','',0,0,'clothes',['#2f5f7a','#1e3d55','#5aa0b8'],{cape:'moss'}),
 leather:W('Leather jerkin','ranger',2,15,'leather',['#6e3f2a','#43241c','#a86a3c'],{cape:'moss',b:{wits:1}}),
 hides:W('Hunter’s hides','ranger',3,28,'leather',['#8a6a42','#5a4028','#c29a62'],{cape:'crimson',from:'c3',b:{wits:1,might:1}}),
 mail:W('Ring mail','melee',4,40,'mail',['#7b869c','#475068','#c4cede'],{cape:'moss',req:'smithy'}),
 fencoat:W('Fen-walker’s coat','ranger',5,75,'leather',['#2f6a62','#1c403c','#58a89a'],{cape:'lamp',from:'d2',b:{wits:2,lore:1}}),
 plate:W('Warden’s plate','melee',7,90,'plate',['#3c3a58','#232138','#8d8ab8'],{cape:'midnight',req:'smithy'}),
 tide:W('Tide-scale harness','melee',8,120,'mail',['#2f8f8a','#155450','#8affe0'],{cape:'snow',from:'d4',b:{wits:1}}),
 legion:W('Vhal legion armor','melee',11,185,'plate',['#8a3040','#541c28','#e0a85a'],{cape:'crimson',req:'smithy',from:'d8'}),
 inkrobe:W('Ink-stitched robe','magic',1,55,'robe',['#3a3a78','#201f4c','#8a8ad0'],{cape:'midnight',from:'d5',b:{lore:2}}),
 vestment:W('Lamplighter’s vestments','magic',2,105,'robe',['#b9822f','#7d5210','#ffcf4a'],{cape:'gold',from:'d7',b:{lore:2,spirit:2}}),
 mantle:W('Caller’s mantle','summoner',3,115,'robe',['#3f7048','#24452f','#b7ff8a'],{cape:'snow',from:'d10',b:{spirit:2,party:2}}),
 bark:W('Barkweave mail','melee',10,0,'bark',['#4c6a34','#2e4420','#8ab85a'],{cape:'moss',story:1,b:{spirit:1}})};
// potions are used up; artifacts are found in the tale and one is carried at a time
const POTIONS={
 salve:{n:'Feverleaf salve',c:8,from:'d1',col:'#6ae890',d:'Heals every wound at once.'},
 tonic:{n:'Quickroot tonic',c:6,from:'d3',col:'#ffb13a',d:'Halves the time left on every quest that is out.'},
 luck:{n:'Heron’s luck',c:10,from:'d4',col:'#8ef0ff',d:'+3 on the next quest you send.'},
 clear:{n:'Clearmind draught',c:12,from:'d6',col:'#c9a0ff',d:'+3 on story choices until midnight.'}};
const ARTIFACTS={
 hourglass:{n:'Bone-dust hourglass',d:'Quests take a fifth less time.'},
 coin:{n:'Two-faced coin',d:'+1 gold on every successful quest.'},
 unlit:{n:'Wickless lantern',d:'+1 on every story choice.'},
 locket:{n:'The empty locket',d:'+2 on every quest.'}};
const BUILDINGS={
 longhouse:{n:'Longhouse Tavern',c:12,hours:[1,8,24],d:'A real roof, a hot hearth and room for others.',lore:['The Quiet','Three hundred and twelve years ago the empire of Vhal died in a single night. Nobody agrees why.']},
 palisade:{n:'Palisade',c:18,hours:[2,10,30],d:'Sharpened timber against the dark.',lore:['The Mossdeep','The oldest trees carry a white mark. Forest law says they are never cut. The law is older than anyone who enforces it.']},
 lodge:{n:'Hunters’ lodge',c:20,hours:[3,12,36],d:'Draws a hunter to your town. Send her on quests, or take her with you.',lore:['The Hollow Stair','Kestra says there is a stair west of camp that goes down farther than a rope can measure. She will not say how she knows.']},
 herbs:{n:'Herbalist’s hut',c:25,hours:[5,16,48],from:'c1',d:'Draws a healer to your town.',lore:['The Tithe','Vhal’s magic is paid for with pieces of your own soul. The first sign is a pale shadow.']},
 smithy:{n:'Smithy',c:30,hours:[8,24,60],from:'c2',d:'Unlocks stronger weapons and armor.',lore:['Vhal steel','Smiths can still rework imperial steel, but none can make it. Every blade bears a place where a mark was filed away.']},
 watch:{n:'Watchtower',c:35,hours:[12,30,72],from:'c3',d:'Reveals more of the map.',lore:['The Hoarfangs','The Skarn clans of the high holds sing what they know. They will trade iron, but never write anything down.']},
 trade:{n:'Trade post',c:50,hours:[16,36,84],from:'c4',d:'Opens the river road to the sea.',lore:['The Salt Crowns','Seven island kingdoms, forever at odds. Queen Seraphe of Ilvane pays absurd sums for anything with the Vhal crest.']},
 shrine:{n:'Oak shrine',c:40,hours:[24,48,96],from:'c6',d:'A small lantern house at Grandmother Oak’s feet.',lore:['Rootsong','Older than the Tithe and much slower. A tree holds what it is given, and sometimes lends it.']},
 archive:{n:'Hall of Names',c:60,hours:[36,72,120],from:'c8',d:'Books, maps and a wall of names. A name cut in stone is hard to steal.',lore:['The wall of names','Every old village kept its names on a wall.']}};
// by: building that reveals it. rumor: shown as a "?" until then.
const PLACES=[
 {id:'home',n:'Your settlement',x:330,y:470,start:1,d:'Where you lit your first fire, over a stone that should not be warm.'},
 {id:'oak',n:'Grandmother Oak',x:262,y:415,start:1,d:'Wider than any hall. You lower your voice near it without deciding to.'},
 {id:'ford',n:'Heron Ford',x:398,y:505,start:1,d:'Shallow water, good fishing and old wheel ruts that lead nowhere.'},
 {id:'wenlow',n:'Wenlow',x:515,y:410,by:'watch',rumor:'Smoke downriver. Someone else lives out there.',d:'A mill village that pays no lord and asks few questions.'},
 {id:'stair',n:'The Hollow Stair',x:205,y:535,by:'lodge',rumor:'No birds sing in the western gully.',d:'Cut steps spiral into the roots. They are not forest work.'},
 {id:'pass',n:'The Weeping Pass',x:478,y:228,by:'watch',d:'The only road north. Meltwater runs down its walls all year.'},
 {id:'skarn',n:'Skarn Hold',x:372,y:178,by:'watch',rumor:'Lights high in the Hoarfangs.',d:'A fortress carved into the mountain. Its gate is nearly always shut.'},
 {id:'aqueduct',n:'The Broken Aqueduct',x:600,y:385,by:'watch',rumor:'Something long and straight on the eastern horizon.',d:'Imperial arches marching toward a city nobody visits.'},
 {id:'vhalis',n:'Caer Vhalis',x:722,y:362,rumor:'The old capital. No two maps put it in the same place.'},
 {id:'fen',n:'Lantern Fen',x:505,y:625,rumor:'Travelers speak of lamps floating over the marsh, with nobody holding them.'},
 {id:'ilvane',n:'Port Ilvane',x:778,y:575,by:'trade',rumor:'A queen across the water is buying relics.',d:'White harbor walls, crowded docks and a palace with its shutters closed.'},
 {id:'gull',n:'Gullmarket',x:878,y:655,by:'trade',d:'A floating market where anything can be bought, including, some say, a soul.'},
 {id:'spire',n:'The Nameless Spire',x:868,y:148,rumor:'A mark on one old map, scratched over many times.'},
 {id:'stones',n:'The Antler Stones',x:80,y:380,days:3,rumor:'Tall grey shapes stand beyond the oak.',d:'Eight stones in a ring, each taller than two people. Sheep will not graze inside.'},
 {id:'bramble',n:'Bramblefield',x:250,y:800,days:5,rumor:'The smell of bread on a south wind.',d:'Wheat to the horizon, three windmills and a baker who trades in gossip.'},
 {id:'redleaf',n:'Redleaf',x:-170,y:420,days:7,rumor:'A line of orange where the forest should be green.',d:'A village under red trees whose leaves never fall.'},
 {id:'frost',n:'Frosthollow',x:-110,y:-200,days:10,rumor:'Smoke from somewhere far too cold.',d:'Round felt tents, deer bells and the best stew north of anything.'},
 {id:'gannet',n:'Gannet Light',x:955,y:-100,days:14,rumor:'A light blinks on the far north shore.',d:'A lighthouse kept by one stubborn family who like visitors more than they let on.'},
 {id:'lowmarch',n:'Lowmarch Keep',x:760,y:60,days:18,rumor:'A banner on a distant tower.',d:'A keep with more walls than soldiers. Its gates are polite, and shut.'},
 {id:'glimmer',n:'Glimmercap Hollow',x:-330,y:650,days:22,rumor:'Travelers mention a wood that glows in the dark.',d:'Mushrooms taller than a house. Sleep here and you dream in green.'},
 {id:'giant',n:'Giant\u2019s Rest',x:-30,y:230,days:27,rumor:'A hill shaped uncomfortably like a face.',d:'Bones as long as ships, half under the turf. Birds nest in one eye.'},
 {id:'oasis',n:'Oru Oasis',x:-180,y:900,days:32,rumor:'A caravan bell from beyond the red rocks.',d:'Palms, cold water and traders who say they have never heard of you, yet.'},
 {id:'mere',n:'The Glass Mere',x:-20,y:-130,days:38,rumor:'They say there is ice that sings.',d:'A lake frozen so clear you can watch the fish not moving.'},
 {id:'shards',n:'The Shardfields',x:885,y:-140,days:45,rumor:'Something glitters to the north-east.',d:'Crystals as tall as spears. They hum when you come close, and stop when you notice.'},
 {id:'cinder',n:'Cinderpeak',x:-372,y:60,days:52,rumor:'A thin black smoke that never stops.',d:'A mountain with a red heart. The ground is warm for a day\u2019s walk around.'},
 {id:'sunsteps',n:'The Sun Steps',x:-40,y:940,days:60,rumor:'A pointed shadow out in the sand.',d:'A stair-sided temple, older than the empire. Its door faces nothing at all.'},
 {id:'maw',n:'Mossmaw',x:545,y:845,days:70,rumor:'Drums, or rain on very large leaves.',d:'A green so thick that paths close behind you.'},
 {id:'bell',n:'The Drowned Bell',x:1100,y:520,days:80,rumor:'Sailors swear a bell rings on the open water.',d:'A great ship on a sandbar, her bell still aboard.'},
 {id:'embers',n:'Isle of Embers',x:1062,y:830,days:90,rumor:'A red glow, far out on the sea.',d:'Black sand, hot springs and one very old tree.'},
 {id:'ysmere',n:'Ysmere',x:1500,y:250,days:100,rumor:'White towers across the sea, if the sailors are not lying.',d:'Pale towers under blossom trees. Its people call your land the Quiet Shore.'},
 {id:'honey',n:'The Honeywoods',x:1520,y:590,days:120,rumor:'A golden leaf washes up, still soft.',d:'A forest where every leaf is the colour of honey.'}];
const EVENTS=[ // title, text, deeds needed (0 = a gift), gold
 ['A coin in the roots','Digging out a root to level the ground, you turn up an old imperial penny, green at the edges. The face on it has been filed away with great care. It still spends.',0,1],
 ['A peddler passes through','A man with a pack stops only long enough to drink, overpays for your spare furs and is gone down the path before you can count the money. You count it anyway. He kept looking behind him.',0,2],
 ['A quiet day','Woodsmoke, birdsong and no bad news. Nothing knocks. Days like this are what all the others are for.',0,0],
 ['A stray hound','A brindled hound walks in out of the trees, looks the place over and lies down by the fire with a sigh. It growls once at the stone, for form’s sake. It has evidently decided that your fire is its fire now.',0,0],
 ['Strange tracks','Something big has circled the camp, twice, and stood for a long while on the north side. It has too many toes. Finish 2 deeds today to set a proper watch.',2,3],
 ['A bitter cold','The cold is creeping closer to the fire than it has any right to. Finish 1 deed today to keep the camp fed and warm.',1,2],
 ['Fallen timber','Something has knocked a great tree flat across the path. There is good wood in it if it can be cleared. Nobody cares to ask what knocked it. Finish 2 deeds today.',2,2],
 ['Wolves at the edge','You can see their breath between the trunks, and they are not moving off. One of them is standing on its back legs. Finish 3 deeds today to drive them into the trees.',3,4],
 ['Lights in the wood','Pale lamps are moving together through the trees, stopping when you look. Finish 2 deeds today to keep your nerve.',2,3],
 ['The river gives','A sealed crate has washed up on the gravel at Heron Ford, with no mark on it and nobody looking for it. Inside, wrapped in oilcloth, are things worth selling.',0,2],
 ['Frost on the stone','There is frost on the hot stone, in the shape of a hand. Everything is slower today, including you. Finish 1 deed today to get the blood moving.',1,2],
 ['A letter to the wrong fire','A courier hands you a parcel meant for somebody three valleys off, and pays you to see that it gets there. It is humming. A neighbour is going that way.',0,2],
 ['The woodpile is low','Lower than you thought, and that fire cannot be let go out. Finish 2 deeds today and there will be enough stacked to hold it.',2,3],
 ['Something going over','Something long and dark passes very high above the clouds, and takes a good while to do it. Everyone stops to watch until the last of it is gone. Nobody says the word, but everyone is thinking it.',0,0],
 ['A dare','Somebody small has dared you to touch the stone with your bare hand and count to ten. Finish 2 deeds today and show them how it is done.',2,3],
 ['A good catch','Somebody has found out what the trout at the ford will do for a bit of cheese. Your share comes to a few coins.',0,1],
 ['A borrowed axe returns','A traveller whom you had forgotten lending it to brings back your axe, sharpened, with a coin tied to the handle. “It saved my life,” he says, and will not say from what.',0,2],
 ['A long dull day','Grey sky, nothing happening and no wish to do anything. These count too. Finish just 1 deed today.',1,2],
 ['Smoke in the larder','The meat rack wants tending all day, or something will be at it. Finish 2 deeds today to keep at it.',2,3],
 ['An old mark','Clearing ground, you find a boundary stone with a road carved on it and a loaf beneath the road. Talk round the fire turns to who set it. A trader buys a rubbing.',0,2],
 ['A song goes round','Someone in the camp starts an old marching song and, one after another, the others find the second part. Far off in the trees, something joins in on the chorus.',0,0],
 ['The roof wants patching','The last gale lifted half the thatch. Or something did. Finish 3 deeds today and the place will be tight before the next one.',3,4],
 ['Tracks of a white stag','A line of very large, very clean prints crosses the camp and stops in the middle of open ground. The hunters will not follow. Somebody pays to see them.',0,2],
 ['Short tempers','Nobody slept well, and everybody had the same dream about a stair. Finish 2 deeds today, and the mood will turn.',2,3]];
const PROLOGUE=[
 'Three harvests failed in a row in the lowlands. The grain came up grey, and when you rubbed it between your hands it fell to ash. When there was nothing left to sell you put a knife and a blanket in a pack and walked north, up the river, because everyone else was walking south.',
 'You walked for nineteen days. People you met told you to turn back at the old forest, the Mossdeep. Nobody lives there, they said, and there are things in it that used to be people. You meant to go round. But something under those trees was pulling at you, the way a rope pulls, and you found yourself walking straight in.',
 'You stopped under an oak so large that you could not see round it. There were white marks painted on the oldest trunks, and cart tracks that led nowhere. You ought to have been afraid. But whatever had been following you since the lowlands stopped at the edge of her shade, and would not come any closer.',
 'You dug a pit for your first fire, and your spade rang on stone. It was a slab with a crest on it, a closed eye above a sheaf of wheat. Everyone knows that crest. It belonged to Vhal, the empire that ruled all of this, with its sorcerers and its legions, until three hundred and twelve years ago. Then, in a single night, every living soul in it was gone. There was no war and no plague. People call it the Quiet, and nobody alive can tell you what caused it.',
 'Under the crest there had once been a name. Someone had cut it out with a chisel. You were too cold to wonder about it. You lit your fire on top of the slab and rolled yourself in your blanket. The stone was warm already.'];
// everything costs a good deal less, so things move along
for(const list of [BUILDINGS,WEAPONS,ARMOR,POTIONS])for(const x of Object.values(list))x.c=Math.round(x.c*.6);
