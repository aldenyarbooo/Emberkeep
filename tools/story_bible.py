# Builds SPOILERS-story-bible.xlsx. Scenes, flags, quests and lists are read from the game itself.
# The hand-written notes are below: edit them as the story grows, then run: python3 -I tools/story_bible.py
import functools,http.server,pathlib,re,threading
from openpyxl import Workbook
from openpyxl.styles import Alignment,Font,PatternFill
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent

WORLD=[
('Rewritten','January 2027 (v55). The player asked for strict fantasy: no memory loss, no odd time, no lessons about kindness, and no time of day in the story. Everything below is the new version.'),
('The world','Orrowen. The player learns it only as their character does.'),
('Vhal','Empire from the mountains to the sea, with sorcerers and legions. Sign: a closed eye above a sheaf of wheat.'),
('The Tithe','Vhal’s magic. Pay with a piece of your SOUL and get light, fire, a closed wound. Sign of use: your SHADOW goes pale.'),
('The hollow','People with no soul left. No shadow. They still walk, dig and fight. Go for the knees. The dead capital is full of them.'),
('The Devourer','Soul eater, older than the mountains (first named in d6). The first forest people shut it under the roots behind doors, without a name. What has no name cannot be called, and what is not called cannot come through. Iron cannot kill it. It can only be starved.'),
('Secret 1 (revealed d7)','The Tithe is a mouth. The Devourer made Vhal an offer through the door, and every spell since has fed it. There are no dead behind the door: they are eaten.'),
('Secret 2 (revealed d8)','Orrin Ashby was First Tithemaster. He marked houses in white paint and collected souls. Ysolt bound him with her last spell: he cannot die while there is a name to guard. He has served eleven keepers, buried ten, and was two days away buying lamp oil when the eleventh died. He knows all this and hides it badly.'),
('Secret 3 (revealed c7)','A keeper lives by the oak, keeps a fire on the stone and holds the door. The oak calls them. The last, a soldier (a woman), died at the door 40 years ago after 11 years and 4 months. Since then the land has gone bad: grain comes up grey and falls to ash.'),
('Secret 4 (revealed d9)','Ysolt’s daughter died of a fever. Ysolt asked the Tithe for her back. It needed a name, and she gave it the girl’s. It came wearing her face and ate the city. She paid it every soul in the empire in one night (the Quiet). It gorged and could not move, and she shut the doors, had the name cut from every stone, burned it out of her own head and sat down in the iron chair to hold every door at once.'),
('Secret 5 (revealed d9)','Any name will do, if somebody loves it enough to call it and souls are paid. Hesper poisoned Prince Ivo so that his mother would call him. Clues: the fire leans when Seraphe says Ivo (d1), lamp mark sewn in his shoe (d1), he is on the list in the summer and died in the autumn (d3), the nurse with flour on her sleeves (d4), the brown bottle (d4), IVO in glowing chalk (d4).'),
('The name','Never written in the game. It is the daughter’s. A true name that nobody guards writes itself back into the KEEPER’S stone (not the others, which is why the Gleaners’ stone is no use to them). The keeper’s oath takes it out of the stone and into a living person.'),
('The keeper choice','you / oak / Orrin (dies with it) / Skarn (forty singers, one sound each) / queen (it cannot be sold: it burns off the paper and comes back to the player’s wrist).'),
('Doors','Many, all over the old empire. Each has a stair, a carved stone and a great tree on top. Known: under the camp, under the palace at Ilvane, and a silent one under Lowmarch’s cellar (Maren, Tobin and Corin’s interest in it).'),
('Vhal stairs','They let two go by together, but rob anyone who comes alone. Orrin could not go down to the dead keeper because he has nothing left to pay with.'),
('Grandmother trees','Hold the doors down, and keep the souls of the forest’s dead. White mark, never cut. Rootsong and calling: ask, and she lends one (Thorn the hound, d10).'),
('Lantern Fen','Ghosts of the Quiet who slipped away. Yellow lamps keep them at peace. Blue lamps light by themselves for living people the Devourer has asked for.'),
('Ward-mark','A closed eye with a line under it.'),
('Tam','Kestra’s brother, nine. Went down the Hollow Stair on a dare while she counted to a hundred. She heard it breathing and using his voice, and ran. She told people he drowned. She keeps a silver-tipped arrow that he made.'),
('The Quiet','Year 0. Present: year 312.'),
('Hoarfang Mountains','Skarn clans write nothing down. Forty singers carry everything and can sing wards.'),
('Salt Crowns','Quarrelling island kingdoms. Ilvane is strongest. Their grain is going grey as well.'),
('Nameless Spire','Black tower far north-east. The iron chair is now empty.'),
('Four Roads','Bramblefield (bread), Wenlow (mill), Redleaf (timber), Lowmarch (walls). Old oath: no road is shut by one hand; one keeps a fire in the middle. Somebody pushed the ninth stone over on purpose.'),
]
CAST=[
('The player','Always','The twelfth keeper. Never give them a fixed past beyond: harvests failed, walked up the river alone; mother, father’s voice, a copper ring.','Second person. Choices decide who they are.'),
('Kestra Vane','Hunters’ lodge built','Blunt, loyal, funny by accident. Guards the western gully because of Tam. Can die (c9).','Short sentences. “You’d likely be fine.”'),
('Orrin Ashby','Herb hut built (required from c7)','Exact, cheerful, a very bad liar. First Tithemaster. Can die by taking the name (c10).','Precise, polite, evasive.'),
('Brannoc','Joins in d6 (may sing first in c9)','Skarn singer put out for singing the true last line: every spell feeds it. One of his mothers was struck out of the song. Can die (d9).','Flat, exact, dry. “I will stay until I am insulted.”'),
('Sefa','c3 if the stone is buried, else c6','Hollin child with a bone knife. Hears through the roots, which go everywhere. She does NOT see the future.','Matter-of-fact.'),
('Pip Marrowby','c2','Peddler with mule Duchess. Works for the Gleaners because they have his wife Nell’s soul in a jar with a blue ribbon. Saved, lost or cast out.','Chatter. “News is extra unless it’s bad.”'),
('Queen Seraphe','d1','Ruler of Ilvane, sword on her hip. Son Ivo, six, died in the autumn. May refuse the Devourer to its face.','Direct, sleepless, honest.'),
('King Aldric of Ilvane','d4','Mild, sorts fishing lures. Writes letters in s6 and q2.','Plain.'),
('Mother Hesper','d2 (or d3 if refused)','Leads the Gleaners. Flour, cold hands, the kindest face. Poisoned Ivo. After d9: in chains (queenMourns), burned (bargeBurned), or lost in the river.','“Nobody is ever gone. They have only gone somewhere.”'),
('Empress Ysolt','Vision c1; arrives d10','Held every door for 312 years while it begged her in her daughter’s voice. Now lights an unnamed lamp in the fen.','Grand, worn out.'),
('Grandmother Oak','c1','Holds the door, keeps the dead, called the player. Can be badly hurt.','One word at a time, or pictures.'),
('Odile Farrow','fr1','Baker of Bramblefield.','Gossip and bread.'),
('Hamo Penrose','fr2','Miller of Wenlow. Mother tied knots and went out to speak to something in the river. Daughter Ansa writes letters.','Few words.'),
('Corin Vell','fr3','Reeve of Redleaf who wants the river road, and a map of Lowmarch’s cellars. Stops visiting if shown the russet page.','Generous, always counting.'),
('Maren Aldous','fr4','Nineteen, Lady of Lowmarch, in her father’s coat. A door with no handle under her cellar.','Dry, honest, young.'),
('Tobin Crane','fr4','Her steward; ran the toll to feed the keep. May be exposed, spared, kept secret or flee.','Careful, ledgers.'),
('The dragon','Stone found after c7','Grows with days kept. Its mother fought the Devourer. Great dragon can speak.','Rare words.'),
('Mab','Letters, road moment, visitor, bell chain','Ferrywoman at Heron Ford, 31 years. If they are wet before they get in the boat, she does not take them across.','Blunt.'),
('Bette Ashe','Visitor, letter, hive chain','Beekeeper. The bees write warnings in the comb.','Calm on purpose.'),
('Gorran','Visitor, letter','Cuts names in stone so that things stay put. An old woman with flour on her apron once paid him to remove one.','Few, heavy words.'),
('Idony','Visitor, letter','Young scholar of Vhal, three pairs of spectacles. Has noticed that no book says the thing died.','Fast, earnest.'),
('Tamsin and her gran','Letters, visits after m1','Eight-year-old of Wenlow. Her gran remembers the soldier’s fire.','Direct.'),
('Ferro','Letters, visits after m2','Mapmaker. The tower burns itself out of his maps.','Dry, fussy.'),
('Brother Anselm','Letters, visits after m7','Keeper of a far shrine, with a donkey and a mace. Knows other keepers.','Plain.'),
('Man in a grey coat','Visitor after c4','A Gleaner who left. His shadow is growing back: shadows do, if you stop paying.','Careful.'),
('The one on the ridge','Letters m4, m8','Polite, and dead.','Shy.'),
('Aldith Reeve','Expedition x1','Surveyor of forty years ago. Heard the knocking after the soldier died, went for help and did not get far.','Her book only.'),
('Salt Crown sailor','Visitor after Four Roads book one','Stopped being paid to count mills.','Brisk.'),
]
GUIDE={
'c1':'A hot stone with a name cut out, and a knock from underneath. Grandmother Oak. Vision of a woman in an iron chair.',
'c2':'Pip explains the Tithe, pale shadows and the hollow.',
'c3':'What happens to the stone: Orrin, sold, buried (Sefa) or kept (costs the feeling in your left hand). An axe that never rests.',
'c4':'Gleaners and a hollow digger under a felled marked tree.',
'c5':'Ghosts with lamps call names.',
'c6':'The oak grants one request. You become the one who paints the mark. Sefa met here if not before.',
'c7':'The iron door, the knocking, the dead soldier. Tam. Orrin’s handwriting.',
'c8':'The name writes itself back. Read, refused or read by Orrin. Shadows fade.',
'c9':'The Devourer draws souls up the stair. Brannoc may sing. Kestra may die.',
'c10':'Who takes the name. Ysolt turns her head. End of Act I.',
'd1':'Seraphe arrives with her dead son’s shoe.',
'd2':'Mother Hesper and the glass of bone dust.',
'd3':'A lamp with the player’s name; souls poured down a grating; the dated list.',
'd4':'Ilvane: a second door, IVO in chalk, the brown bottle.',
'd5':'A cold fire on a tree. First spell or refusing it. Magic gear opens.',
'd6':'Brannoc joins and names the Devourer.',
'd7':'The Tithe is a mouth. Burn or keep the primer.',
'd8':'The hollow capital. Orrin confesses. The name is a girl’s.',
'd9':'The daughter’s room; the barge; Hesper’s plan; the Devourer in the river.',
'd10':'Ysolt asks for the name. Calling learned. The chair is empty and the doors begin to knock. End of Act II.',
'fr1':'Odile: Lowmarch has chained the river road.','fr2':'Hamo: calm the yard, carry the grievance or burn the post.',
'fr3':'Corin offers timber for support.','fr4':'Maren never ordered the toll.','fr5':'Tobin’s ledger: the grain fed the keep, Redleaf paid for the chain.',
'fr6':'The ninth stone and the old oath. It was pushed over.','fr7':'All four towns at one table in the ford.',
's1':'Kestra’s silver arrow.','s2':'Orrin’s notebooks are three hundred years old.','s3':'Pip confesses why he works for the Gleaners.',
's4':'Sefa’s drawing: look at Ysolt and she looks back.','s5':'Brannoc’s struck-out mother may have tried to warn Vhal.','s6':'The king asks what to do with the boy’s room.',
's7':'Duchess comes home without Pip; saved or lost.','dr1':'An egg on the stair, hidden where nobody would dare look.','dr2':'The hatching.','dr3':'First flight.','dr4':'The great dragon; it speaks.','fr8':'The middle fire. Salt Crown boats counting mills. End of Book One.',
}
THREADS=[
('The empty chair','“Somebody has to sit there. The doors don’t hold themselves.” Core of Act III. If flag saw: Ysolt measured the player for it, and the figure has the player’s face.'),
('The doors are knocking','At the end of d10 the door under the camp knocks, and another to the south answers. Ilvane, Lowmarch and others.'),
('Starve it','The only way to kill the Devourer is to stop everyone feeding it. Flags caster, burnedPrimer, keptPrimer matter.'),
('It can be given a new name','Ysolt says so in d10. Who else is loved enough, and who would try?'),
('Flag rocked','If the queen finished a line in d4, something said “Mama?” through the door.'),
('Ysolt','Alive in the fen, lighting a lamp with no name. The locket kept it off her.'),
('The thumbprint','Something with a very long thumb returned the stone in c5 (gave).'),
('Hesper and the Gleaners','Fate depends on d9. Her people are still about, and their shadows could grow back.'),
('Pip and Nell','Nell is free if the jars broke or Pip opened hers.'),
('Orrin, if alive','Wants to be there when it is finished. Forgiven or accused. Cannot die while there is a name.'),
('Kestra, if alive','The silver arrow has not been used.'),
('Brannoc, if alive','The elders sing a different last line. His struck-out mother went to warn Vhal.'),
('Keeper choice','Act III must honour you / oak / orrin / skarn / queen (then the player has it on their wrist).'),
('Lowmarch’s cellar','A cold iron door nobody has a key to. Corin paid to keep the chain up and asked for a map of the cellars. Good spine for Four Roads, Book Two.'),
('Four Roads, Book Two','Salt Crown boats counting mills; hungry captains; Corin’s grudge; Tobin gone west; who pushed over the ninth stone.'),
('The dragon','Her mother fought the Devourer and hid the egg on its own stair. Part in Act III open.'),
('Letter writers','Tamsin wants to help keep it in at sixteen. The dead one on the ridge. Other keepers through Brother Anselm. Ferro’s burning map.'),
('Empty places','Many map places have nothing yet (see Places). Natural homes for new quests and chapters.'),
]
WISHES=[
('Purpose','The main focus is improving and tracking oneself. The game serves that.'),
('Tone','Dark and epic, strong world building, plot twists. The player wants to be surprised.'),
('Strict fantasy','Monsters, magic, oaths, swords and secrets. No memory loss, nothing odd about time, no lessons about being kind (asked January 2027).'),
('No time of day','Story text never says what time of day or season it is, unless the quest must happen then (asked January 2027).'),
('Feel','Cohesive and simple to understand, but deep and expansive. A world that moves beside real life. Trending toward being its own game.'),
('Pace','About one story piece a day, after a couple of habits. Real-world pace for growth and seasons.'),
('World','Massive; ancient forests are a favourite. Towns with real people; politics as a backbone; prominent companions.'),
('Art','Pixel art. Darker fantasy buildings, short sharp characters, zoomed-out town, very large detailed map, secluded forest.'),
('Sky','Real sun and moon; bright blue by day; gradual sunrise and sunset. Little snow unless it really is snowing.'),
('Gear','Weapons and armour only (no cloaks); stats shown on items; melee, ranger, then magic and summoner much later.'),
('Shop','Locked items just say locked. Never hint how they unlock.'),
('Town','Builds take longer as the game goes on; each level looks bigger and better.'),
('Quests','One list refreshed daily plus chains; some required by the story; results pop up with an Exit button.'),
('Writing','Wants much more text, clear and full, never short or vague: visitors, chains, quests, letters, story.'),
('Journeys','Story trips are walked on the map in real time, and everything should be interactive with the story.'),
('Life','Visitors zero to two a day. Raids fairly common, mild cost. Monuments for streaks.'),
('Set aside','Real-life holidays and feast days: do not add unless asked.'),
]
IDEAS=[
('Next priority','More story: everything written so far lasts about four weeks.'),
('Waiting for a yes','A monthly vow at the campfire that leaves a permanent mark on the town.'),
('Waiting for a yes','More game: expeditions (who goes, what to take, push on or turn back), limited building plots, villager relationships. Habits are the fuel.'),
('Offered','Travellers following roads instead of straight lines.'),
('Parked','A nightly card by the fire, companion arcs, a war table, a yearly arc, Four Roads Book Two, Act III.'),
]

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(ROOT)))
threading.Thread(target=srv.serve_forever,daemon=True).start()

src={f.name:f.read_text() for f in ROOT.glob('*.js')}
flags=sorted({k for s in src.values() for k in re.findall(r"(?:set|F|if_)\('(\w+)'\)?",s) if not k.startswith(('f_','met_'))})
JS=r"""FLAGS=>{
 const strip=f=>f?f.toString().replace(/^\s*\(\)\s*=>\s*/,''):'';
 const configs=[['',{}]],add=(l,c)=>configs.push([l,c]);
 for(const k of FLAGS)if(!['stone','keeper','name'].includes(k))add(k,{flags:{[k]:true}});
 for(const v of ['orrin','sold','buried','kept'])add('stone='+v,{flags:{stone:v}});
 for(const v of ['you','oak','orrin','skarn','queen'])add('keeper='+v,{flags:{keeper:v}});
 for(const v of ['you','refused','orrin'])add('name='+v,{flags:{name:v}});
 add('nothing built',{built:{}});
 for(const w of ['kestra','orrin','brannoc'])add(w+' dead',{dead:{[w]:true}});
 add('several flags',{flags:Object.fromEntries(FLAGS.map(k=>[k,true]))});
 const all=Object.fromEntries(Object.keys(BUILDINGS).map(b=>[b,1])),reads={};
 const use=c=>{S=upgrade(fresh());S.built={...(c.built||all)};S.dead={...(c.dead||{})};S.st.flags={...(c.flags||{})}};
 const variants=(fn,at)=>{const out=[],seen=new Set();let base='';
  for(const [label,c] of configs){use(c);let v=[];try{v=[fn()].flat().filter(Boolean)}catch(e){v=['(error '+e.message+')']}
   if(!label)base=v.join('|');else if(FLAGS.includes(label.split('=')[0])&&v.join('|')!==base)(reads[label.split('=')[0]]=reads[label.split('=')[0]]||new Set()).add(at);
   for(const line of v)if(!seen.has(line)){seen.add(line);out.push(label?'[if '+label+'] '+line:line)}}
  return out.join('\n\n')};
 const scenes=[],chapters=[];
 for(const c of CHAPTERS){
  const arc=c.id.startsWith('fr')?'Four Roads':c.id.startsWith('dr')?'Dragon':c.side?'Side tale':c.id[0]==='c'?'Act I':'Act II';
  chapters.push([c.id,arc,c.n,[c.quest&&'quest '+c.quest,c.build&&'build '+c.build,...STORY_QUESTS.filter(q=>q.need&&q.ch===c.id).map(q=>'quest '+q.id),c.when&&'when '+strip(c.when),c.daily&&'shares daily slot'].filter(Boolean).join('; ')]);
  for(const [id,n] of Object.entries(c.nodes)){const at=c.id+'.'+id;
   const choices=(n.c||[]).map(x=>[x.l,x.if&&'only if '+strip(x.if),x.chk&&x.chk[0]+' '+x.chk[1]+': win '+x.chk[2]+', lose '+x.chk[3],x.to&&'to '+x.to,x.cost&&'costs '+x.cost,x.grim&&'can kill '+x.grim,x.ally&&'ally '+x.ally,x.fx&&'does '+strip(x.fx)].filter(Boolean).join(' · ')).join('\n');
   scenes.push([c.id,id,c.n,variants(()=>n.t(),at),choices,strip(n.fx),n.sum?variants(()=>n.sum(),at):'']);
  }
 }
 use({});
 const q=[...STORY_QUESTS.map(x=>['story',x]),...QUESTS.map(x=>[x.chain?'chain':/^e\d/.test(x.id)?'errand':'quest',x]),...JOBS.map(x=>['job',x])]
  .map(([t,x])=>[x.id,t,x.n,x.cost,x.h,x.sk,x.d,Array.isArray(x.at)?x.at.join(', '):x.at,[QUEST_SAY[x.id]||'',x.ch&&'chapter '+x.ch,x.need&&'required',x.after&&'after '+x.after,x.req&&'needs '+x.req,x.b&&'needs '+x.b,x.cname&&x.cname+' '+x.part+'/'+x.parts].filter(Boolean).join('; '),...x.o]);
 const other=[...PROLOGUE.map(x=>['Prologue','',x,'']),
  ...LETTERS.map(l=>['Letter',l.id+' '+l.from,l.t,l.c.map(c=>c[0]+' → '+c[1]+(c[2]?' ('+c[2]+' gold)':'')).join('\n')+(l.need?'\n[needs '+l.need+']':'')]),
  ...VISITORS.flatMap(v=>v.talks.map((t,i)=>['Visitor',v.n+' · talk '+(i+1),t.say+(t.ask.length?'\n\n'+t.ask.map(q=>'Ask '+q[0]+' → '+q[1]).join('\n'):''),t.c.map(c=>c[0]+' → '+c[1]+(c[2]?' ('+c[2]+' gold)':'')+(c[3]?' [needs '+c[3]+' habits]':'')+(c[4]?' ['+GIFTS[c[4]][0]+']':'')).join('\n')])),
  ...Object.entries(EXP).flatMap(([k,e])=>e.stops.map(s=>['Expedition stop',k+' · '+s.name,s.t(['hero','kestra','orrin']).filter(Boolean).join('\n'),s.c.map(c=>c.l+(c.need?' [needs '+c.need+']':'')+(c.who?' [needs '+c.who+']':'')+' → '+c.r+(c.f?' {'+c.f+'}':'')).join('\n')])),
  ...Object.entries(TRIPS).map(([k,d])=>['Journey',k+' → '+d.name,d.why,d.h+' h; with '+(d.who.join(', ')||'nobody')]),
  ...ROAD.map(m=>['Road moment',m.id,m.t,m.c.map(c=>c[0]+' → '+c[1]).join('\n')]),
  ...Object.entries(CHAIN_END).map(([k,v])=>['Chain ending',k,v,'']),
  ...FESTIVALS.map(f=>['Festival',f[1],f[4],f[2].join('/')+' to '+f[3].join('/')]),
  ...EVENTS.map(e=>['Daily event',e[0],e[1],'']),...RAIDERS.map(r=>['Raiders',r[0],r[1],'']),
  ...Object.values(NEIGHBOURS).map(n=>['Neighbour',n[0],n[1],'']),
  ...Object.entries(RUMORS).map(([k,v])=>['Town tap lines',k,Object.values(v).flat().join('\n'),'']),
  ...DRAGON_LINES.map((l,i)=>['Dragon',DRAGON_N[i],l.join('\n'),DRAGON_DOES[i]])];
 const places=PLACES.map(p=>{const near=[...QUESTS,...STORY_QUESTS,...JOBS].filter(x=>x.at===p.id||(Array.isArray(x.at)&&Math.hypot(widen(...x.at)[0]-p.x,widen(...x.at)[1]-p.y)<90));
  return[p.id,p.n,p.d,p.rumor||'',p.start?'from the start':p.by?'needs '+p.by:p.days?p.days+' days':'story only',near.length?near.map(x=>x.n).join('; '):'NOTHING YET']});
 const items=[...Object.entries(BUILDINGS).map(([id,b])=>['Building',id,b.n,b.c,b.from||'',b.d+' '+b.lore.join(': ')]),
  ...[['Weapon',WEAPONS],['Armour',ARMOR]].flatMap(([t,l])=>Object.entries(l).map(([id,x])=>[t,id,x.n,x.c,x.story?'story gift':x.from||'',x.cls+' '+x.p])),
  ...Object.entries(POTIONS).map(([id,x])=>['Potion',id,x.n,x.c,x.from,x.d]),...Object.entries(ARTIFACTS).map(([id,x])=>['Artifact',id,x.n,'','',x.d]),
  ...Object.entries(RELICS).map(([id,x])=>['Curiosity',id,x[0],'','',x[1]])];
 return{chapters,scenes,quests:q,other,places,items,reads:Object.fromEntries(Object.entries(reads).map(([k,v])=>[k,[...v]]))};
}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_context(service_workers='block').new_page()
    g.goto('http://127.0.0.1:%d/'%srv.server_port);g.wait_for_timeout(700)
    d=g.evaluate(JS,flags);b.close()
srv.shutdown()

act3={'keeper','caster','burnedPrimer','calling','oakHurt','queenMourns','gaveDaughter','forgiven','pipSaved','thirtieth','saw','refusedYsolt'}
where={}
for s in d['scenes']:
    for k in flags:
        if re.search(r"set\('%s'"%k,s[5]+' '+s[4]):where.setdefault(k,[]).append(s[0]+'.'+s[1])
flagrows=[]
for k in flags:
    reads=list(d['reads'].get(k,[]))
    reads+=[s[0]+'.'+s[1]+' (choice)' for s in d['scenes'] if "F('%s')"%k in s[4]]
    reads+=[f for f in ('play.js','life.js','towns.js','game.js','extras.js') if ("F('%s')"%k) in src.get(f,'') and not reads]
    if k in ("kbond","obond","bbond"):reads.append("play.js (quest odds)")
    flagrows.append([k,', '.join(where.get(k,[])),', '.join(reads) or 'nothing yet','yes' if k in act3 else ''])

wb=Workbook();wb.remove(wb.active)
def sheet(title,head,rows,widths):
    ws=wb.create_sheet(title);ws.append(head)
    for r in rows:ws.append([('' if v is None else v) for v in r])
    for i,w in enumerate(widths):ws.column_dimensions[chr(65+i)].width=w
    for row in ws.iter_rows():
        for c in row:
            c.alignment=Alignment(wrap_text=True,vertical='top')
            if isinstance(c.value,str) and c.value.startswith('='):c.data_type='s'
    for c in ws[1]:c.font=Font(bold=True,color='FFFFFF');c.fill=PatternFill('solid',fgColor='3B2A4A')
    ws.freeze_panes='B2';ws.auto_filter.ref=ws.dimensions
    return ws
top=sheet('STOP',['SPOILERS'],[['If you play Emberkeep, close this now. Every other tab gives away the story.'],
 ['For Claude: notes for continuing the game. Read CLAUDE.md for how to build and release. Scenes, flags, quests, lists and places are generated from the code; edit the hand-written tabs in tools/story_bible.py.']],[95])
top['A2'].font=Font(bold=True,size=14)
sheet('Open threads',['Thread','What is unresolved'],THREADS,[28,110])
sheet('World',['Topic','Truth'],WORLD,[28,110])
sheet('Cast',['Who','Arrives','Who they are','Voice'],CAST,[20,28,70,38])
sheet('Chapters',['Id','Arc','Title','Gates','What happens'],[c+[GUIDE.get(c[0],'')] for c in d['chapters']],[7,13,30,38,80])
sheet('Scenes',['Chapter','Scene','Title','Text (with variants)','Choices','Effects','Journal line'],d['scenes'],[9,12,20,90,48,24,30])
sheet('Flags',['Flag','Set in','Read in','For Act III'],flagrows,[18,40,60,11])
sheet('Quests',['Id','Type','Name','Gold','Hours','Skill','Difficulty','Place','Rules','Great','Fine','Poor','Bad'],d['quests'],[9,8,28,6,6,8,9,11,24,34,28,28,28])
sheet('Letters and life',['Kind','Who / what','Text','Replies or notes'],d['other'],[14,28,80,70])
sheet('Places',['Id','Name','Description','Rumour','Appears','Quests nearby'],d['places'],[11,22,50,40,14,50])
sheet('Items',['Kind','Id','Name','Gold','Unlocks after','Notes'],d['items'],[11,11,24,6,13,80])
sheet('Player wishes',['Area','What they asked for'],WISHES,[18,110])
sheet('Ideas',['Status','Idea'],IDEAS,[18,110])
notes=[l for l in (ROOT/'CLAUDE.md').read_text().split('\n') if l.strip()]
sheet('How to build',['CLAUDE.md'],[[l] for l in notes],[130])
wb.save(ROOT/'SPOILERS-story-bible.xlsx')
print({ws.title:ws.max_row-1 for ws in wb})
over=[(ws.title,c.coordinate) for ws in wb for r in ws.iter_rows() for c in r if isinstance(c.value,str) and len(c.value)>32000]
bad=sum('(error ' in str(c.value) for ws in wb for r in ws.iter_rows() for c in r)
print('cells too long:',over,'| extraction errors:',bad,'| flags never read:',sum(r[2]=='nothing yet' for r in flagrows),'of',len(flagrows))
