// SPOILERS. Lines that remember earlier choices. Loaded after every chapter has been written.
(()=>{
const echo=(at,...lines)=>{
 const [c,n]=at.split('.'),node=CHAPTERS.find(x=>x.id===c).nodes[n],base=node.t;
 node.t=()=>[...base(),...lines.filter(([when])=>when()).map(l=>l[1])];
};
const if_=k=>()=>!!F(k);

// Act I
echo('c5.a',[if_('forestAnswered'),'Three of the voices are asking, politely, what their own names are. You have heard that question before, beside a felled tree.']);
echo('c6.a',[if_('named'),'Somewhere in the hum is your own name, said back to you.']);
echo('c6.asked',[if_('late'),'“Late,” she told you, that first day. Someone has been waiting a long while to be relieved.']);
echo('c7.a',[if_('hollow'),'The air coming up smells of wet paper. You have smelled it once before, from under your own fire.']);
echo('c7.tam',[if_('promised'),'Much later she says, without looking at you, “You told me who. I didn’t even shout.”']);
echo('c8.a',[if_('blur'),'Your first morning you could not hold the shape of it for one breath. Tonight it will not let go of you.'],
 [if_('bled'),'The old cut on your palm has begun to ache.']);
echo('c9.a',[if_('resisted'),'You did not answer to your name when the lamps came. You hold on to it the same way now.'],
 [if_('heardYou'),'Since the night you answered the lamps, something has known where to find you.']);

// Act II
echo('d2.a',[if_('letters'),'“Arrive as a friend,” said the letter you read in Pip’s cart. Here is the friend, arriving.']);
echo('d3.chapel',[if_('gleanerTalk'),'The woman who offered you five silver at the felled tree is here, holding a jar. She does not know you.'],
 [if_('diggersWon'),'On a shelf sits a sack crusted with old amber. Whatever the diggers took from those roots, they brought it here.'],
 [if_('boy'),'The boy with her name inked on his wrist is asleep on a pew.']);
echo('d4.cellar',[if_('stairYielded'),'The floor takes hold of your foot, seems to remember you, and thinks better of it.'],
 [if_('sameHand'),'You have seen that neat scratching twice now: under your own fire, and inside the shoe.'],
 [if_('reverent'),'No one has died against this door yet. You are glad you straightened the bones at the other one.']);
echo('d5.a',[if_('watched'),'You know the first shape already. You watched them make it in the drowned chapel, and your lips moved.']);
echo('d7.mouth',[if_('fed'),'“It grows when it is fed.” The old song had it right all along.'],
 [if_('flour'),'“Does it stop being flour?” Down there, it does.'],
 [if_('oil'),'The fen’s oil book said it first: every night the Gleaners worked, twice the lamps.']);
echo('d7.lamp',[if_('snuffed'),'There is no greeting in the note. She has not forgiven you the lamp you put out.']);
echo('d8.a',[if_('gaveRoad'),'Somewhere along the way you try to picture the road that first brought you up the river, and find only the arriving. The stair still has the rest.'],
 [if_('hands'),'You have seen him already: a black robe, inky knuckles, marking which trees to fell.']);
echo('d8.orrin',[if_('voice'),'“Keep it, and never let me ask you for it.” You heard her say that to him, with your hands on the oak.'],
 [if_('doubt'),'He draws things, he told you once, so that he can find them again.'],
 [if_('orrinOld'),'You are less surprised than he is. You have seen how far back his notes go.'],
 [if_('orrinKnows'),'“That is how I make my G,” he says again, very quietly. He has been putting it together since the stair.'],
 [if_('hidFromOrrin'),'“There was writing on the stair,” he says. “You stood so that I could not read it. Thank you.”']);
echo('d8.desk',[if_('words'),'KEEP NOT. You read that much your first morning, by your own fire.']);
echo('d9.truth',[()=>F('pipSaved')&&!F('pipLost'),'At the bottom, in smaller letters: “News is extra. Not this one.”']);
echo('d9.barge',[if_('queenTrust'),'She sees you, and for one breath she wavers.'],
 [if_('rocked'),'Something has rocked in her east hall every night since you were too slow. She has not slept through one.'],
 [if_('brokeJars'),'Hesper has set a man with a pole between you and the jars. She remembers the chapel.']);
echo('d9.grieve',[if_('heard'),'It does not take her long. She heard herself once already, on a cold floor under her own palace.']);
echo('d9.tore',[if_('keptPrimer'),'You know exactly what kind of price that was. You wrote it on the oilcloth yourself.']);
echo('d9.sangdown',[()=>F('mother')&&!F('gapFilled'),'The name you lent him is the one you kept alight in the fen.']);
echo('d10.a',[if_('dreamed'),'You have seen her before: in a high chair, dust on her shoulders, your first day under the oak.'],
 [if_('bargeBurned'),'Behind her the river still smells of burnt oil.'],
 [()=>F('accused')&&O(),'Orrin opens his notebook to the line he underlined, reads it, and does not step back.']);
echo('d10.daughter',[if_('drawing'),'You give her the boy’s drawing too: a tower, a high chair, a small figure climbing into her lap. She holds it a long time.']);
echo('d10.teach',[if_('sang'),'You have sung to the forest before. She knows your voice.'],
 [if_('kept'),'She showed you this once, as a laugh held whole in a ring of her wood.'],
 [if_('gaveVillage'),'Then she gives you back something small, unasked: the name of the village you were born in.']);
echo('d10.end',[if_('oakAsked'),'A doorway, and someone standing in it with their arms braced. The oak showed you that long ago.'],
 [if_('dogs'),'Beside the chair Sefa has added a dog, so that whoever sits there will have company.']);

// side tales and the Four Roads
echo('s3.a',[if_('pipRespects'),'“You kept your mouth shut that first night,” he adds. “I remember thinking, there’s one who might last.”']);
echo('s6.end',[if_('king'),'You know which one. You watched his hands stop on it.']);
echo('fr4.a',[if_('sawwax'),'You show her the wax as well: brown candle stub, where a keep would use red.'],
 [if_('envoy'),'You lay Hamo’s knotted sack-tie beside it. Her face says she knows what that means.']);
echo('fr5.a',[if_('suspect'),'Russet. You remember how Corin’s smile stopped.']);
echo('fr7.a',[()=>F('peace')&&!F('burned'),'Wenlow’s billhooks have stayed on the wall.'],
 [if_('raised'),'All nine stones are standing now, and people have been walking out to look.'],
 [if_('mercy'),'Tobin carries the benches for Hamo, it being his day at the wheel.']);
})();
