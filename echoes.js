// SPOILERS. Lines that remember earlier choices. Loaded after every chapter has been written.
// lines: [when, line, anchor]. With an anchor the line goes straight after the paragraph that contains it, otherwise at the end.
function weave(at,lines){
 const [c,n]=at.split('.'),node=CHAPTERS.find(x=>x.id===c).nodes[n],base=node.t;
 (weave.used=weave.used||[]).push(...lines.filter(l=>l[2]).map(l=>[at,l[2]]));
 node.t=()=>{
  const t=base().filter(Boolean);
  for(const [when,line,anchor] of [...lines].reverse())if(when()){const i=anchor?t.findIndex(p=>p.includes(anchor)):-1;if(i<0&&!anchor)continue;t.splice(i<0?t.length:i+1,0,line)}
  return [...t,...lines.filter(l=>!l[2]&&l[0]()).map(l=>l[1])];
 };
}
(()=>{
const echo=(at,...lines)=>weave(at,lines);
const if_=k=>()=>!!F(k);

// Act I
echo('c5.a',[if_('forestAnswered'),'The ground gives a small twitch under your boots. The roots remember you from the felled tree, and they are ready if you are.']);
echo('c6.a',[if_('named'),'Somewhere in the hum is your own name, said back to you.']);
echo('c6.asked',[if_('late'),'“Late,” she told you, that first day. Forty years late.']);
echo('c7.a',[if_('hollow'),'The air coming up smells of iron and old graves. You have smelled it once before, from under your own fire.']);
echo('c7.tam',[if_('promised'),'“I said I’d tell you,” she adds, over her shoulder. “That’s it. That’s all of it.”']);
echo('c8.a',[if_('blur'),'Your first day here the letters crawled away from you. Now they hold perfectly still, and wait.','The scar is closing'],
 [if_('bled'),'The old cut on your palm has begun to burn.','The scar is closing']);
echo('c9.a',[if_('resisted'),'You did not answer to your name when the lamps came. You set your teeth the same way now.'],
 [if_('heardYou'),'It is worst round your own tent. You answered the lamps once, and something has known the road to you ever since.','It spreads like damp']);

// Act II
echo('d2.a',[if_('letters'),'“Go as a friend,” said the letter in Pip’s cart. Here is the friend.']);
echo('d3.chapel',[if_('gleanerTalk'),'The woman who offered you five silver at the felled tree is here, holding a jar. You can see the wall through her.','A man breathes into an empty jar'],
 [if_('diggersWon'),'On a shelf by itself sits something square, wrapped in a sack crusted with old sap. Whatever the diggers took from those roots, they brought it here.','A man breathes into an empty jar'],
 [if_('boy'),'The boy who carries the grey birds is curled up on a pew. The light goes straight through him.','A man breathes into an empty jar'],
 [()=>!!S.st.done.s3,'One jar on the lowest shelf has a blue ribbon tied round its neck. You have seen that ribbon before.','A man breathes into an empty jar']);
echo('d3.broke',[()=>!!S.st.done.s3,'The jar with the blue ribbon breaks with the rest. The light that comes out of it goes once round your head, like a bee, and then straight up through the hole in the roof.']);
echo('d4.cellar',[if_('stairYielded'),'The floor takes hold of your foot, seems to remember you, and thinks better of it.','At the bottom is a round room'],
 [if_('sameHand'),'You think of a mark sewn inside a small shoe.','You put it in your pocket'],
 [if_('reverent'),'No one has died against this door yet. You find yourself looking round for somewhere to stand.','At the bottom is a round room']);
echo('d5.a',[if_('watched'),'You know the first words already. You watched them do it in the drowned chapel, and your lips moved.']);
echo('d7.mouth',[if_('fed'),'“It can only be starved.” The old song had it right all along.'],
 [if_('flour'),'“Does it stop being flour?” Down there, it does.'],
 [if_('oil'),'The fen’s oil book said it first. Every time the Gleaners worked, something wanted more.']);
echo('d7.lamp',[if_('snuffed'),'Underneath, in smaller writing: “Your other one has lit itself again. We did not touch it.”']);
echo('d8.a',[if_('gaveRoad'),'Your shadow on the wall is paler than it was when you first came up the river. In this place, that frightens you.','None of them moves'],
 [if_('hands'),'You have seen him already: a black robe, inky knuckles, a notebook turned the long way round.']);
echo('d8.orrin',[if_('voice'),'“If I ever come asking for it, do not give it to me.” You heard her say that to him, with your hand in the oak.','There is no change at all in his tone'],
 [if_('doubt'),'“There was no master,” he adds. “The book was mine. I am sorry. I am not a good liar, for a man who has had so much practice.”','There is no change at all in his tone'],
 [if_('orrinOld'),'You are less surprised than he expects. You have seen how far back his notebooks go.','There is no change at all in his tone'],
 [if_('orrinKnows'),'He swore on the stair that he would tell you all of it. He has kept his word.','There is no change at all in his tone'],
 [if_('hidFromOrrin'),'“You saw the hand on the stair,” he says. “I knew that you had. You let me keep my secret a little longer. Thank you.”','There is no change at all in his tone']);
echo('d8.desk',[if_('words'),'KEEP NOT. You read that much on your first day, by your own fire.','In the drawer is an order'],
 [if_('drawing'),'THE GIRL UNDER THE FLOOR SAYS THIS IS HER MOTHER. You take out the dead boy’s drawing, and look at it again.','It is a girl’s name']);
echo('d9.barge',[if_('queenTrust'),'She sees you, and for one breath she wavers.','trying on a boy’s voice'],
 [if_('rocked'),'You have heard that small voice before, through an iron door.'],
 [if_('king'),'A rowing boat is coming out from the bank. The king of Ilvane is in it, rowing very badly, as hard as he can.','trying on a boy’s voice'],
 [if_('brokeJars'),'Hesper has set hollow men between you and the jars. She remembers the chapel.','trying on a boy’s voice']);
echo('d9.grieve',[if_('heard'),'It does not take her long. She heard herself once already, on a cold floor under her own palace.']);
echo('d9.tore',[if_('keptPrimer'),'You knew what kind of price that was, and who it would feed. You wrote it on the oilcloth yourself.']);
echo('d9.sangdown',[if_('mother'),'Far off in the fen, a gold lamp with your name on it burns as high as a house.']);
echo('d10.a',[if_('dreamed'),'You have seen her before: in an iron chair, with light running from her fingers, your first day under the oak.','She stops at your fire'],
 [if_('bargeBurned'),'Behind her the river still smells of burnt oil.','She stops at your fire'],
 [()=>F('accused')&&O(),'Orrin steps in front of you with his hands shaking. “You did this,” he says to her. “And so did I.”']);
echo('d10.daughter',[if_('drawing'),'You give her the boy’s drawing too: a tower, an iron chair, a small figure climbing into her lap. She holds it for a long time.']);
echo('d10.teach',[if_('sang'),'You have sung to the forest before. The hound seems to know your voice.','The oak keeps, and lends'],
 [if_('kept'),'You have seen where he comes from: hundreds of lights, deep in her wood.','The oak keeps, and lends'],
 [if_('gaveVillage'),'In his teeth is a copper ring. He drops it at your feet. It was your mother’s, and the oak is giving it back.','The oak keeps, and lends']);
echo('d10.end',[if_('oakAsked'),'A doorway, and someone standing with their back against the door. The oak showed you that long ago.','Somebody has to sit there'],
 [if_('dogs'),'Beside the chair Sefa has added a dog in a hat, so that whoever sits there will have company.','Somebody has to sit there']);

// side tales and the Four Roads
echo('s3.a',[if_('pipRespects'),'“You kept your mouth shut, that first time,” he adds. “I remember thinking, there’s one who might last.”']);
echo('s6.end',[if_('king'),'You know which one. You watched it fall out of his hand.']);
echo('fr4.a',[if_('sawwax'),'You show her the wax as well: brown candle stub, where a keep would use red.'],
 [if_('envoy'),'You lay Hamo’s knotted sack-tie beside it. Her face says that she knows what it means.']);
echo('fr5.a',[if_('suspect'),'Russet. You remember how Corin’s smile stopped.']);
echo('fr7.a',[()=>F('peace')&&!F('burned'),'Wenlow’s billhooks have stayed on the wall.'],
 [if_('raised'),'All nine stones are standing now, and people have been walking out to look.'],
 [if_('mercy'),'Tobin carries the benches for Hamo, it being his day at the wheel.']);
})();
