// What the player is allowed to see. Secrets live in the SPOILERS file.
const START_GOLD=5;
const WEAPONS={
 knife:{n:'Hunting knife',p:1,c:0},
 bow:{n:'Ash bow',p:3,c:12},
 spear:{n:'Iron spear',p:4,c:22},
 axe:{n:'Forester’s axe',p:5,c:30,req:'smithy'},
 sword:{n:'Vhal-steel sword',p:7,c:55,req:'smithy'},
 rootblade:{n:'Rootsong blade',p:11,story:1},
 frostbow:{n:'Hoarfrost bow',p:10,story:1}};
const ARMOR={
 clothes:{n:'Traveler’s clothes',p:0,c:0},
 leather:{n:'Leather jerkin',p:2,c:15},
 mail:{n:'Ring mail',p:4,c:40,req:'smithy'},
 plate:{n:'Warden’s plate',p:7,c:90,req:'smithy'},
 bark:{n:'Barkweave mail',p:10,story:1}};
const CLOAKS={
 moss:{n:'Moss cloak',col:'#4f6b45',c:0},
 crimson:{n:'Crimson cloak',col:'#8e2f36',c:8},
 midnight:{n:'Midnight cloak',col:'#2f3566',c:8},
 gold:{n:'Sunfire cloak',col:'#b9822f',c:18}};
const BUILDINGS={
 longhouse:{n:'Longhouse',c:12,d:'A roof for more settlers.',lore:['The Quiet','Three hundred and twelve years ago the empire of Vhal fell silent in a single night. Nobody agrees why. Stranger still, nobody’s grandmother has a story about it.']},
 palisade:{n:'Palisade',c:18,d:'Sharpened timber against the dark.',lore:['The Mossdeep','The oldest trees carry a white mark. Forest law says they are never cut. The law is older than anyone who enforces it.']},
 lodge:{n:'Hunters’ lodge',c:20,d:'Kestra’s base. Timed hunts arrive in the next update.',lore:['The Hollow Stair','Kestra says there is a stair west of camp that goes down farther than a rope can measure. She will not say how she knows.']},
 herbs:{n:'Herbalist’s hut',c:25,d:'Orrin’s workroom.',lore:['The Tithe','Magic in Orrowen is paid for with memory. A small working may take the smell of rain. A great one may take your mother’s face.']},
 smithy:{n:'Smithy',c:30,d:'Unlocks stronger weapons and armor.',lore:['Vhal steel','Smiths can still rework imperial steel, but none can make it. Every blade bears a place where a name was filed away.']},
 watch:{n:'Watchtower',c:35,d:'Reveals more of the map.',lore:['The Hoarfangs','The Skarn clans of the high holds recite their ancestors aloud each night. They will trade iron, but never write anything down.']},
 trade:{n:'Trade post',c:50,d:'Opens the river road to the sea.',lore:['The Salt Crowns','Seven island kingdoms, forever at odds. Queen Seraphe of Ilvane pays absurd sums for anything with the Vhal crest.']}};
// by: building that reveals it. rumor: shown as a "?" until then.
const PLACES=[
 {id:'home',n:'Your settlement',x:330,y:470,start:1,d:'A fire, a few tents and the people who followed you here.'},
 {id:'oak',n:'Grandmother Oak',x:262,y:415,start:1,d:'Wider than any hall. The settlers lower their voices near it without knowing why.'},
 {id:'ford',n:'Heron Ford',x:398,y:505,start:1,d:'Shallow water, good fishing and old wheel ruts that lead nowhere.'},
 {id:'wenlow',n:'Wenlow',x:468,y:425,by:'watch',rumor:'Smoke downriver. Someone else lives out there.',d:'A mill village that pays no lord and asks few questions.'},
 {id:'stair',n:'The Hollow Stair',x:205,y:535,by:'lodge',rumor:'Kestra avoids the western gully.',d:'Cut steps spiral into the roots. They are not forest work.'},
 {id:'pass',n:'The Weeping Pass',x:478,y:228,by:'watch',d:'The only road north. Meltwater runs down its walls all year.'},
 {id:'skarn',n:'Skarn Hold',x:372,y:178,by:'watch',rumor:'Lights high in the Hoarfangs.',d:'A fortress carved into the mountain. Its gate has been shut since autumn.'},
 {id:'aqueduct',n:'The Broken Aqueduct',x:600,y:385,by:'watch',rumor:'Something long and straight on the eastern horizon.',d:'Imperial arches marching toward a city nobody visits.'},
 {id:'vhalis',n:'Caer Vhalis',x:722,y:362,rumor:'The old capital. No two maps put it in the same place.'},
 {id:'fen',n:'Lantern Fen',x:505,y:625,rumor:'Travelers speak of lamps floating over the marsh.'},
 {id:'ilvane',n:'Port Ilvane',x:778,y:575,by:'trade',rumor:'A queen across the water is buying relics.',d:'White harbor walls, crowded docks and a palace with its shutters closed.'},
 {id:'gull',n:'Gullmarket',x:878,y:655,by:'trade',d:'A floating market where anything can be bought, including, some say, a memory.'},
 {id:'spire',n:'The Nameless Spire',x:868,y:148,rumor:'A mark on one old map, scratched over many times.'}];
const EVENTS=[ // title, text, quests needed (0 = a gift), gold
 ['A coin in the roots','Orrin digs up an old imperial penny. The face has been filed off.',0,1],
 ['Pip passes through','The merchant overpays for your spare furs and leaves quickly.',0,2],
 ['A quiet day','Woodsmoke, birdsong and no bad news.',0,0],
 ['A stray hound','It decides your fire is its fire now.',0,0],
 ['Kestra’s tracks','“Something big circled us last night.” Finish 2 quests to set a proper watch.',2,3],
 ['Fever in the tents','Orrin needs hands. Finish 1 quest to help him through the night.',1,2],
 ['Fallen timber','A storm-felled trunk blocks the spring. Finish 2 quests to clear it.',2,2],
 ['Wolves at the edge','Finish 3 quests to drive them back into the trees.',3,4],
 ['Lights in the wood','Pale lamps, moving together. Finish 2 quests to keep spirits up.',2,3],
 ['The river gives','A crate washes up at Heron Ford.',0,2]];
const PROLOGUE=[
 'You did not choose the Mossdeep. After the lowland harvests failed you led a handful of families up the river, and when the oxen would go no farther, you stopped beneath an oak too large to see around.',
 'Kestra Vane, who hunts for you, says the white-marked trees must not be touched. Orrin Ashby, who heals for you, writes that down, then reads his own notes from yesterday as if a stranger had left them.',
 'That night, digging a pit for the first fire, your shovel rings on stone. It bears the crest of an empire three centuries dead. Beneath the crest a name has been carefully chiseled away.',
 'You lay the fire over it. By morning, the stone is warm.'];
