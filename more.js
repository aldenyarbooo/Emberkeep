// SPOILERS. Longer telling of the smaller things: places, lore, what you overhear, the people who
// live with you, raids and festivals. Loaded after letters.js and before game.js.
(()=>{
// ---------- places on the map ----------
const places={
 home:'Where you lit your first fire, on a stone that had no business being warm. Frost never comes within ten paces of it. Nor does anything else that can help it, unless it is invited.',
 oak:'Wider than any hall you have slept in, with roots that surface like the backs of animals far from the trunk. White paint on her bark marks her as never to be cut. People lower their voices near her without deciding to.',
 ford:'Shallow, clear water over flat stones, good fishing and a pair of old wheel ruts that climb out of the river and lead nowhere anybody can name. Herons stand here as if they were paid to.',
 wenlow:'A mill village downriver that pays no lord and asks few questions. The great wheel can be heard a mile off when it is turning. They make good bread and long silences, and nobody swims in the mill pond.',
 stair:'Cut steps spiral down into the roots, too square and too tall in the tread to be forest work. No birds sing within a stone’s throw. The moss on the top step is worn in the middle.',
 pass:'The only road north, a cleft between two shoulders of the Hoarfangs. Meltwater runs down its walls all year and freezes into long pale curtains. Travellers sing while they cross it, so as not to hear anything else.',
 skarn:'A fortress cut into the living mountain, with a gate thick as a cart is long. The clans there write nothing down and sing everything, and their songs can hold a gate. Guests are few, well fed and expected to have a good story.',
 aqueduct:'Imperial arches march east across the empty country, some still carrying a trickle of water to a city that no longer drinks. Sheep shelter under them. Nobody builds with the fallen stones if they can help it.',
 vhalis:'The old capital. The roofs are sound and the tables are laid. There are people standing in the doorways. They have been standing there for three hundred and twelve years.',
 fen:'Reeds, black water and a hundred low islands. The marsh folk burn a lamp here for every ghost of the Quiet, because a ghost with a light to stay beside does no harm.',
 ilvane:'White harbour walls, quays thick with masts and the smell of frying fish, and above it all a palace. Seven island crowns quarrel across this water and buy from each other between quarrels.',
 bramble:'Wheat to the horizon, three windmills and more dogs than anyone can account for. Bramblefield bakes for half the river and hears everything while it does.',
 redleaf:'A village under red trees whose leaves never fall. The timber is the finest anywhere, and everyone is very pleasant, and it is as well to count your fingers after.',
 frost:'Round felt tents, reindeer bells and the best stew north of anything. Nobody knocks. You cough outside, and somebody hands you a bowl.',
 gannet:'A lighthouse kept by one stubborn family for seven generations. They like visitors far more than they will admit, and log every ship in a book nobody has ever asked to see.',
 lowmarch:'A keep with more walls than soldiers and more banners than blankets. It was grand once and knows it. The people there are proud, thin and, lately, trying very hard.',
 stones:'Eight tall stones in a ring, each higher than two people, leaning together like old neighbours. Sheep will not graze inside. The turf in the middle is oddly flat.'};
for(const p of PLACES)if(places[p.id])p.d=places[p.id];

// ---------- what you learn as the town grows ----------
const lore={
 longhouse:'Three hundred and twelve years ago the empire of Vhal died in a single night. No army came and nothing burned. Every man, woman and child in it lost their soul between one bell and the next, and then, people say, most of them got up again.',
 palisade:'The oldest trees in the Mossdeep carry a white mark. Forest law says that they are never cut, for any reason. It is the one law that bandits keep. Ask them why, and they look at the ground.',
 lodge:'Kestra says that there is a stair west of camp that goes down farther than a rope can measure. Asked how she knows, she says that she measured it. Asked what became of the rope, she says that something took the other end.',
 herbs:'Vhal’s magic is paid for with pieces of your own soul. The first sign is a pale shadow. The last is no shadow at all. Healers who know how to do it mostly choose to grind roots instead.',
 smithy:'Smiths can rework imperial steel but none can make it. It was forged with the Tithe, they say, one soul to every hundred swords. Every old blade bears a small smooth patch where somebody has filed the closed eye away.',
 watch:'The Skarn clans of the high holds will trade you iron and wool and advice. They will not write anything down, for what is written can be scratched out. Forty singers carry everything they know, and one of those songs, it is said, is older than the mountains.',
 trade:'Seven island kingdoms make up the Salt Crowns, forever at odds and forever trading. Queen Seraphe of Ilvane pays absurd sums for anything with the old crest of Vhal on it, and will not say why she wants it.',
 shrine:'Rootsong is older than the Tithe and much slower. It takes nothing that it is not offered. The Hollin give their dead to the great trees, and the trees keep them safe, and sometimes, for somebody they trust, will lend one.',
 archive:'Every old village kept its names on a wall: who was born, who married, who was owed a favour. A soul whose name is cut in stone is hard to steal. In the last year of the empire soldiers went from village to village with hammers, breaking the walls.'};
for(const id in lore)if(BUILDINGS[id]&&BUILDINGS[id].lore)BUILDINGS[id].lore[1]=lore[id];

// ---------- what you overhear when you tap the town ----------
const heard={
 fire:['Someone has set boots to dry at a sensible distance, and someone else has moved them closer.','Two people are arguing, warmly, about the right way to stack wood. Neither will ever be persuaded.','The flat stone underneath ticks now and then. Everyone pretends not to count.'],
 tent:['Your knife is under the pillow. So is somebody else’s. Kestra denies it.','A smooth river pebble with a hole in it has been hung over the flap. It keeps things out, apparently.'],
 longhouse:['“I told him, I said, you do not lend a ladder to a man with no house.” A long pause. “He had a plan.”','Somebody is teaching a card game and changing the rules as it suits her.','A slate by the door reads WHOEVER FINISHED THE HONEY. Nothing further has been added.'],
 palisade:['One stake has sprouted a green shoot. Nobody dares to trim it.','There are scratches on the outside that go up higher than anyone here can reach.'],
 lodge:['A pot of glue simmers. It smells dreadful and holds for a lifetime.','Seven fletchings laid in a row, sorted by a system known only to one person.'],
 herbs:['A note on the door: BACK SOON. DO NOT OPEN THE BLUE ONE. Under it, in another hand: TOO LATE, SORRY.','Bundles of yarrow hang head down from the rafters, each with a careful date.'],
 smithy:['“Again,” says a patient voice. “You were angry that time. The iron can tell.”','A bucket of bent nails waits to be made straight. Nothing here is thrown away.'],
 watch:['The sentry has carved a small notch for every watch when nothing happened. There is also a tooth mark.','Somebody has left a blanket at the top for whoever comes up next.'],
 trade:['“Is that the real price?” “It is one of them.”','A list of debts is pinned up. Half are crossed off and one is crossed off twice, with thanks.'],
 shrine:['A child has left a drawing of a goat. It has been given the best spot.','Somebody has been here early and swept the step, and gone without lighting anything.'],
 archive:['One of the books is chained shut. Somebody has put a cushion on it.','Someone has written out their grandmother’s whole recipe for dumplings, and a warning about her oven.']};
for(const id in heard)if(RUMORS[id])RUMORS[id].any.push(...heard[id]);
const dragon=[['It is the warmest thing in the camp. The cat has noticed.'],['Something inside is tapping, three and then three, as though counting.'],['It has fallen asleep in the cooking pot. The clean one.','It follows your hand with both eyes, one slightly after the other.'],['It brings you a fish, drops it on your foot and waits to be admired.','It has learned the sound of your step and lifts its head before you come round the tent.'],['The children use its tail as a bench. It pretends to be asleep so that they will stay.','It breathes out and the frost retreats from half the camp.']];
dragon.forEach((a,i)=>DRAGON_LINES[i]&&DRAGON_LINES[i].push(...a));

// ---------- neighbours ----------
NEIGHBOURS.odile[1]='Baker of Bramblefield. Trades in bread and gossip and undercharges for both. Will walk thirty miles on bad knees when she is angry, and fifteen to bring someone a loaf.';
NEIGHBOURS.hamo[1]='Miller of Wenlow. A very still man who says one thing where others say ten. Slow to speak and slower to forgive a lord, with three grown children and one wheel he loves about equally.';
NEIGHBOURS.corin[1]='Reeve of Redleaf. Generous, patient and warm, and always counting. Has not forgotten his first bad year and does not intend anyone to see him that poor again.';
NEIGHBOURS.maren[1]='Lady of Lowmarch Keep at nineteen, in a coat that was her father’s. Has more walls than soldiers and more tapestries than blankets, and is learning very fast.';
NEIGHBOURS.tobin[1]='Steward of Lowmarch. Taught its lady to read and kept the keep fed longer than anyone has thanked him for, by means he does not care to describe.';

// ---------- raids ----------
const warn=['A pack has been circling closer in the trees. You have heard them calling to one another, first on one side and then on the other. Some of them walk upright when they think that nobody is looking.',
 'Torches have been seen down the south path, going out whenever anyone looks at them too long. Somebody has been counting your stores from the treeline.',
 'Men with billhooks are on the river road, asking politely where you keep your grain. They are wearing a chain badge and they are not asking twice.',
 'Cold lamps are drifting up from the fen with nobody under them. Behind them come the hollow, wading, in step. They are coming this way.',
 'A long boat has been dragged up the bank below the camp and covered badly with branches. Whoever came in it is hungry and has done this before.'];
warn.forEach((w,i)=>RAIDERS[i]&&(RAIDERS[i][1]=w));
})();
// how a raid went, told by who came
const RAID_END=[
 ['They came in low from three sides at once and found fire, noise and sharpened things waiting. The big grey one looked at you for a long moment, then turned and took the others with him.','They got in between the tents before anyone could stop them. By the time they were driven off the stores were torn open and the camp was a mess of tracks.'],
 ['They crept up expecting sleepers and found people standing behind every post, waiting. There was a short, embarrassed silence, and then the sound of men running, dropping things as they went.','They were in and out before the alarm was fully raised, quick and practised, and they took what they could carry.'],
 ['They marched up with their badge and their billhooks, looked over your defences, looked at one another and remembered that they were not paid enough for this.','They pushed through, helped themselves in the name of the toll and left a receipt that nobody can read.'],
 ['The hollow came on without a sound until you broke their knees. Then the lamps went out one by one. There were old coins in the mud where they had stood.','The hollow walked straight through the fence as if it were not there. You could not stop all of them. Something was carried off into the reeds.'],
 ['They came up the bank at a run and met a wall of spears. Their captain weighed it, shrugged and took his people back to the boat, leaving a sack behind in the hurry.','They were many and hungry and very quick. They loaded their boat while you were still fighting at the gate.']];
// what joining in each festival was like
const FEST_DAY={
 newfire:'Every fire on the river was put out but yours. They came up the path, one after another, with cold lamps and buckets of sand, and lit them from the fire over the stone, and carried it home.',
 thaw:'You hung what bells you had along the ropes and rang them until your arms gave out. Somewhere under the ground something ticked, as if it had heard.',
 blossom:'You walked the edges of your own ground under whatever was flowering, and hit each corner with a stick. One of the corners hit back.',
 lamps:'You set a small lamp on the water. You watched it as far as the bend. Something pale put out a hand and steadied it over the shallows, and let it go on.',
 loaf:'You baked, or attempted to, and gave the first of it away. It was received with great seriousness and eaten standing up.',
 table:'You laid planks across whatever would hold them and passed bread to the person opposite. It is very hard to stay cross with somebody while they are chewing.',
 stones:'You lit a candle for somebody who kept a road before you did. The wind took it twice. You lit it a third time.',
 longnight:'You sat up through the longest dark and took your turn at a story. Yours had a dragon in it. Something outside the wall had been scratching to be let in, and around the good part it stopped to listen.'};
(()=>{
const say={
 newfire:'Every hearth on the river is put out and lit again from one that has never gone out. The old people say that it used to be the fire by the great oak. Then for forty years there was no fire there. Now there is.',
 thaw:'Frosthollow hangs bells on its sledges and drives them round the camps to ring the ice away. Something under the ice rings back. Everyone is very polite about it.',
 blossom:'Redleaf walks its boundaries under the flowers, beating each marker with a stick, and argues about where they are. What lives in the hedges is supposed to be told, once a year, whose land it is.',
 lamps:'Lamps are floated on the fen at midsummer, so that the ghosts have something to look at. The marsh folk do not count them, and will not let you count them either.',
 loaf:'Bramblefield bakes the first of the new grain and gives it away until it is gone. Refusing a loaf is considered very nearly the worst thing you can do.',
 table:'Planks are laid across Heron Ford and everyone sits down with their feet nearly in the water. No one may refuse bread to the person opposite, whatever has passed between them.',
 stones:'Candles are lit at the Antler Stones for those who kept the roads before, and their names are read out. Now and then one of them answers.',
 longnight:'The Wenlow mill is lit from top to bottom and the wheel is tied still. Stories are told in turn until the light comes back, because the things outside cannot come in while a story is going on.'};
for(const f of FESTIVALS)if(say[f[0]])f[4]=say[f[0]];
})();
