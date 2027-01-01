// SPOILERS. Longer telling of the smaller things: places, lore, what you overhear, the people who
// live with you, raids and festivals. Loaded after letters.js and before game.js.
(()=>{
// ---------- places on the map ----------
const places={
 home:'Where you lit your first fire, on a stone that had no business being warm. The frost stops a few paces out. Everything else in your life up here has been built outward from that circle, one ordinary day at a time.',
 oak:'Wider than any hall you have slept in, with roots that surface like the backs of animals far from the trunk. White paint on her bark marks her as never to be cut. People lower their voices near her without deciding to.',
 ford:'Shallow, clear water over flat stones, good fishing and a pair of old wheel ruts that climb out of the river and lead nowhere anybody can name. Herons stand here as if they were paid to.',
 wenlow:'A mill village downriver that pays no lord and asks few questions. The great wheel can be heard a mile off when it is turning. They make good bread, long silences and longer memories for who helped them.',
 stair:'Cut steps spiral down into the roots, too square and too tall in the tread to be forest work. No birds sing within a stone’s throw. The moss on the top step is worn in the middle.',
 pass:'The only road north, a cleft between two shoulders of the Hoarfangs. Meltwater runs down its walls all year and freezes into long pale curtains. Travellers sing while they cross it, so as not to hear anything else.',
 skarn:'A fortress cut into the living mountain, with a gate thick as a cart is long. The clans there recite their ancestors each night and write nothing down. Guests are few, well fed and expected to have a good story.',
 aqueduct:'Imperial arches march east across the empty country, some still carrying a trickle of water to a city that no longer drinks. Sheep shelter under them. Nobody builds with the fallen stones if they can help it.',
 vhalis:'The old capital. The roofs are mostly sound and the shutters mostly open. It does not look abandoned so much as interrupted.',
 fen:'Reeds, black water and a hundred low islands. The marsh folk keep lamps burning here for people who have been forgotten, and they do not care to be asked how they know whose to light.',
 ilvane:'White harbour walls, quays thick with masts and the smell of frying fish, and above it all a palace. Seven island crowns quarrel across this water and buy from each other between quarrels.',
 bramble:'Wheat to the horizon, three windmills and more dogs than anyone can account for. Bramblefield bakes for half the river and hears everything while it does.',
 redleaf:'A village under trees where autumn never quite finishes. The timber is the finest anywhere, and everyone is very pleasant, and it is as well to count your fingers after.',
 frost:'Round felt tents, reindeer bells and the best stew north of anything. Nobody knocks. You cough outside, and somebody hands you a bowl.',
 gannet:'A lighthouse kept by one stubborn family for seven generations. They like visitors far more than they will admit, and log every ship in a book nobody has ever asked to see.',
 lowmarch:'A keep with more walls than soldiers and more banners than blankets. It was grand once and knows it. The people there are proud, thin and, lately, trying very hard.',
 stones:'Eight tall stones in a ring, each higher than two people, leaning together like old neighbours. Sheep will not graze inside. The turf in the middle is oddly flat.'};
for(const p of PLACES)if(places[p.id])p.d=places[p.id];

// ---------- what you learn as the town grows ----------
const lore={
 longhouse:'Three hundred and twelve years ago the empire of Vhal fell silent in a single night. No army came and nothing burned. Nobody agrees why. Stranger still, nobody’s grandmother has a story about it, and grandmothers have a story about everything.',
 palisade:'The oldest trees in the Mossdeep carry a white mark, renewed each spring by whoever passes. Forest law says they are never cut, whatever the winter. The law is older than anyone who enforces it, and nobody remembers what it was that happened the last time.',
 lodge:'Kestra says there is a stair west of camp that goes down farther than a rope can measure. Asked how she knows, she says she measured it. Asked who held the other end of the rope, she does not answer for a long while.',
 herbs:'Magic in Orrowen is paid for with memory. A small working may take the smell of rain from you for good. A great one may take your mother’s face. Healers who know how to do it mostly choose to grind roots instead.',
 smithy:'Smiths can rework imperial steel but none can make it. Every old blade bears a small smooth patch where a maker’s name was filed away, always in the same place and always very neatly.',
 watch:'The Skarn clans of the high holds recite their ancestors aloud each night, every one, as far back as they go. They will trade you iron and wool and advice. They will not write anything down, for what is written can be scratched out.',
 trade:'Seven island kingdoms make up the Salt Crowns, forever at odds and forever trading. Queen Seraphe of Ilvane pays absurd sums for anything with the old crest of Vhal on it, and does not seem able to say why she wants it.',
 shrine:'Rootsong is older than the Tithe and much slower. It takes nothing it is not offered. A tree holds what it is given, ring by ring, and sometimes, if asked nicely and by someone it has come to know, gives it back.',
 archive:'Every old village kept its names on a wall: who was born, who married, who was owed a favour. After the Quiet every wall was found scraped clean, and the people standing in front of them did not seem troubled.'};
for(const id in lore)if(BUILDINGS[id]&&BUILDINGS[id].lore)BUILDINGS[id].lore[1]=lore[id];

// ---------- what you overhear when you tap the town ----------
const heard={
 fire:['Someone has set boots to dry at a sensible distance, and someone else has moved them closer.','Two people are arguing, warmly, about the right way to stack wood. Neither will ever be persuaded.','The flat stone underneath ticks now and then, like something cooling that never cools.'],
 tent:['The blanket is folded the way you folded it. That is not nothing, on some mornings.','A smooth river pebble sits on your pack. You do not remember putting it there. You leave it.'],
 longhouse:['“I told him, I said, you do not lend a ladder to a man with no house.” A long pause. “He had a plan.”','Somebody is teaching a card game and changing the rules as it suits her.','A slate by the door reads WHOEVER FINISHED THE HONEY. Nothing further has been added.'],
 palisade:['One stake has sprouted a green shoot. Nobody has the heart to trim it.','Somebody’s child has measured themselves against the gatepost, and added a finger for hope.'],
 lodge:['A pot of glue simmers. It smells dreadful and holds for a lifetime.','Seven fletchings laid in a row, sorted by a system known only to one person.'],
 herbs:['A note on the door: BACK SOON. Under it, in the same hand: WAS I ALREADY HERE.','Bundles of yarrow hang head down from the rafters, each with a careful date.'],
 smithy:['“Again,” says a patient voice. “You were angry that time. The iron can tell.”','A bucket of bent nails waits to be made straight. Nothing here is thrown away.'],
 watch:['The sentry has carved a small notch for every night nothing happened. There are a great many.','Somebody has left a blanket at the top for whoever comes up next.'],
 trade:['“Is that the real price?” “It is one of them.”','A list of debts is pinned up. Half are crossed off and one is crossed off twice, with thanks.'],
 shrine:['A child has left a drawing of a goat. It has been given the best spot.','Somebody has been here early and swept the step, and gone without lighting anything.'],
 archive:['A new shelf, labelled in three hands: THINGS WE ONCE DID NOT KNOW.','Someone has written their grandmother’s whole recipe for dumplings, and a warning about her oven.']};
for(const id in heard)if(RUMORS[id])RUMORS[id].any.push(...heard[id]);
const dragon=[['It is the warmest thing in the camp. The cat has noticed.'],['Something inside is tapping, three and then three, as though counting.'],['It has fallen asleep in the cooking pot. The clean one.','It follows your hand with both eyes, one slightly after the other.'],['It brings you a fish, drops it on your foot and waits to be admired.','It has learned the sound of your step and lifts its head before you come round the tent.'],['The children use its tail as a bench. It pretends to be asleep so that they will stay.','It breathes out and the frost retreats from half the camp.']];
dragon.forEach((a,i)=>DRAGON_LINES[i]&&DRAGON_LINES[i].push(...a));

// ---------- neighbours ----------
NEIGHBOURS.odile[1]='Baker of Bramblefield. Trades in bread and gossip and undercharges for both. Will walk thirty miles on bad knees when she is angry, and fifteen to bring someone a loaf.';
NEIGHBOURS.hamo[1]='Miller of Wenlow. A very still man who says one thing where others say ten. Slow to speak and slower to forgive a lord, with three grown children and one wheel he loves about equally.';
NEIGHBOURS.corin[1]='Reeve of Redleaf. Generous, patient and warm, and always counting. Has not forgotten his first bad winter and does not intend anyone to see him that poor again.';
NEIGHBOURS.maren[1]='Lady of Lowmarch Keep at nineteen, in a coat that was her father’s. Has more walls than soldiers and more tapestries than blankets, and is learning very fast.';
NEIGHBOURS.tobin[1]='Steward of Lowmarch. Taught its lady to read and kept the keep fed longer than anyone has thanked him for, by means he does not care to describe.';

// ---------- raids ----------
const warn=['A pack has been circling closer in the trees since dawn. You have heard them calling to one another, first on one side and then on the other. A thin winter makes them brave.',
 'Torches have been seen down the south path, going out whenever anyone looks at them too long. Somebody has been counting your stores from the treeline.',
 'Men with billhooks are on the river road, asking politely where you keep your grain. They are wearing a chain badge and they are not asking twice.',
 'Cold lamps are drifting up from the fen with nobody under them, and stopping, and drifting on. They are coming this way.',
 'A long boat has been dragged up the bank below the camp and covered badly with branches. Whoever came in it is hungry and has done this before.'];
warn.forEach((w,i)=>RAIDERS[i]&&(RAIDERS[i][1]=w));
})();
// how a raid went, told by who came
const RAID_END=[
 ['They came low through the snow at dusk and found fire, noise and sharpened things on every side. The big grey one looked at you for a long moment, then turned and took the others with him.','They got in between the tents before anyone could stop them. By the time they were driven off the stores were torn open and the camp was a mess of tracks.'],
 ['They crept up expecting sleepers and found people standing in the dark waiting. There was a short, embarrassed silence, and then the sound of men running, dropping things as they went.','They were in and out before the alarm was fully raised, quick and practised, and they took what they could carry.'],
 ['They marched up with their badge and their billhooks, looked over your defences, looked at one another and remembered that they were not paid enough for this.','They pushed through, helped themselves in the name of the toll and left a receipt that nobody can read.'],
 ['The lamps came to the edge of the light and hung there. Nobody answered to their name. Toward morning they went out one by one, and left a few old coins on the ground.','The lamps came through between the tents, and where they passed, people lost their places and their tools. Something was carried off into the reeds.'],
 ['They came up the bank in the half dark and met a wall of faces. Their captain weighed it, shrugged and took his people back to the boat, leaving a sack behind in the hurry.','They were many and hungry and very quick. They loaded their boat while you were still fighting at the gate.']];
// what joining in each festival was like
const FEST_DAY={
 newfire:'You put your fire out, and for one long minute the camp was truly dark. Then someone came up the path cupping a flame from another hearth, and you lit yours from it.',
 thaw:'You hung what bells you had along the ropes and rang them until your arms gave out. Somewhere under the ground something ticked, as if it had heard.',
 blossom:'You walked the edges of your own ground under whatever was flowering, touching each corner, and argued happily about exactly where one of them was.',
 lamps:'You set a small lamp on the water for one thing you hope to keep. You watched it as far as the bend. You did not tell anybody what it was.',
 loaf:'You baked, or attempted to, and gave the first of it away. It was received with great seriousness and eaten standing up.',
 table:'You laid planks across whatever would hold them and passed bread to the person opposite. It is very hard to stay cross with somebody while they are chewing.',
 stones:'You lit a candle for somebody who kept a road before you did. The wind took it twice. You lit it a third time.',
 longnight:'You sat up through the longest dark and took your turn at a story. Yours wandered. Nobody minded. Toward morning the sky greyed and everyone cheered it as if they had done it themselves.'};
(()=>{
const say={
 newfire:'Every hearth on the river is put out and lit again from a neighbour’s. The old people say it is so that nobody begins a year alone, and so that nobody can claim to have kept warm all by themselves.',
 thaw:'Frosthollow hangs bells on its sledges and drives them round the camps to ring the ice away. It has never been shown not to work.',
 blossom:'Redleaf walks its boundaries under the flowers, beating each marker with a stick, and argues about where they are. Children are bumped gently on the stones so that they will remember.',
 lamps:'Lamps are floated on the fen on the longest evenings, one for each thing you hope to keep. The marsh folk do not count them, and will not let you count them either.',
 loaf:'Bramblefield bakes the first of the new grain and gives it away until it is gone. Refusing a loaf is considered very nearly the worst thing you can do.',
 table:'Planks are laid across Heron Ford and everyone sits down with their feet nearly in the water. No one may refuse bread to the person opposite, whatever has passed between them.',
 stones:'Candles are lit at the Antler Stones for those who kept the roads before, and their names are said aloud by whoever still has them.',
 longnight:'The Wenlow mill is lit from top to bottom and the wheel is tied still. Stories are told in turn until the light comes back, and nobody is allowed to stop at a sad part.'};
for(const f of FESTIVALS)if(say[f[0]])f[4]=say[f[0]];
})();
