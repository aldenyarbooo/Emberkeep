# Builds SPOILERS-story-bible.xlsx. Scenes, flags, quests and lists are read from the game itself.
# The hand-written notes are below: edit them as the story grows, then run: python3 -I tools/story_bible.py
import functools,http.server,pathlib,re,threading
from openpyxl import Workbook
from openpyxl.styles import Alignment,Font,PatternFill
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent

WORLD=[
('The world','Orrowen. The player learns it only as their character does.'),
('Secret 1 (revealed)','Vhal did not fall to war. Empress Ysolt made the world forget (the Quiet) to bury the Unremembered: what her remaking of a dead daughter became.'),
('Secret 2 (revealed d8)','Orrin Ashby is over 300 years old: Vhal’s First Tithemaster, who has spent his memories to stay alive and keep one thing.'),
('Secret 3 (revealed c7)','Grandmother Oak called the player here. A keeper lives over each door, keeps a fire on the stone and never says the name. The last one here died about 40 years ago (surveyor’s list, x1, the bones in c7).'),
('Secret 4 (revealed d9)','Seraphe’s son died of a fever in the autumn. She could not bear it and had Hesper take the memory of him from the whole palace. She does not know that she asked. Clues: Hesper in d2.ford, the list in d3.chapel (names and what they GAVE), the king’s fever in d4.king, the bottle in d4.cellar.'),
('What is behind the door','Vhal paid memories for 200 years; something below ate them and grew, with no way out. Ysolt’s remaking of her daughter gave it a face, a voice and a name to come by. She made the world forget the name to shut it out; that cost nearly every memory there was, and that was the Quiet.'),
('The doors and the stones','Many doors across the old empire. Each has a stair, a carved stone (bread-board size, same name cut out) and a grandmother tree on top. The Gleaners took the one from c4. Ysolt held them all shut from her chair.'),
('Tam','Kestra’s little brother went down the Hollow Stair ahead of her while she counted to a hundred. She walked home alone and nobody asked.'),
('Magic: the Tithe','Every working costs a memory, chosen by the magic. It is a mouth: all of it feeds the thing (d7). Nothing comes back from it.'),
('Magic: rootsong / calling','Older and slower. A tree holds what it is given and can give it back. Calling lends what was loved about the dead (d10).'),
('The name','Never written in the game. Speaking or remembering it feeds the thing; “it grows when it is FED” (Brannoc’s song).'),
('Age of Roots','Before record. Forest peoples speak with trees through rootsong.'),
('Age of Crowns','Vhal unites the lowlands, builds aqueducts and roads, learns the Tithe from rootsong and industrialises it.'),
('The Quiet','Year 0. The capital Caer Vhalis empties of memory in one night.'),
('Present','Year 312 After Quiet.'),
('The Mossdeep','Ancient forest and grandmother trees. The Hollin, rarely seen, keep rootsong. Law: never fell a marked tree.'),
('Hoarfang Mountains','Skarn clans recite ancestors aloud and distrust writing. Skarn Hold guards the Weeping Pass.'),
('Vhal ruins','Aqueducts, ossuaries, Caer Vhalis. Scavengers, and the Gleaners, who sell recovered memories.'),
('Salt Crowns','Quarrelling island kingdoms. Ilvane is strongest.'),
('Lantern Fen','Marsh folk who light lamps for the forgotten dead.'),
('Nameless Spire','Far north-east. Ysolt sat there 312 years. The chair is now empty.'),
('Four Roads','Bramblefield (bread), Wenlow (mill), Redleaf (timber), Lowmarch (walls). Old oath: no road is shut by one hand; one keeps a fire in the middle.'),
]
CAST=[
('The player','Always','Keeper-to-be. Never give them a fixed past beyond: harvests failed, walked up the river alone; mother, father’s voice.','Second person. Choices decide who they are.'),
('Kestra Vane','Hunters’ lodge built','Blunt, loyal, funny by accident. Lost brother Tam to the Hollow Stair. Can die (c9).','Short sentences. “You’d likely be fine.”'),
('Orrin Ashby','Herb hut built (required from c7)','Gentle, exact, writes everything down. The tithemaster. Can die by taking the name (c10).','Warm, careful, apologetic.'),
('Brannoc','Joins in d6 (may sing first in c9)','Skarn singer put out by his elders. Forgets nothing. A gap after his 29th mother. Can die (d9).','Flat, exact, dry. “I will stay until I am insulted.”'),
('Sefa','c3 if the stone is buried, else c6','Hollin child who remembers things that have not happened.','Matter-of-fact, out of order in time.'),
('Pip Marrowby','c2','Peddler with mule Duchess; carried Gleaner letters to win back a wife he cannot remember. Saved, lost or cast out.','Chatter. “News is extra unless it’s bad.”'),
('Queen Seraphe','d1','Ruler of Ilvane whose son everyone forgot. May choose to grieve.','Direct, sleepless, honest.'),
('King of Ilvane','d4','Mild, sorts fishing lures. Writes letters in s6.','Plain and lost.'),
('Mother Hesper','d2 (or d3 if refused)','Leads the Gleaners. Kind, floury, dangerous. Fate open after the barge.','“Nothing is ever lost. It only goes somewhere.”'),
('Empress Ysolt','Dream c1; arrives d10','Made the Quiet. Gave the name up again and left to hang an unmarked lamp.','Grand voice and a small cracked one.'),
('Grandmother Oak','c1','Keeps memories. Called the player. Can be badly hurt.','One word at a time, or shapes.'),
('Odile Farrow','fr1','Baker of Bramblefield.','Gossip and bread.'),
('Hamo Penrose','fr2','Miller of Wenlow. Daughter Ansa writes letters.','Few words.'),
('Corin Vell','fr3','Reeve of Redleaf who wants the river road. Stops visiting if shown the russet page.','Generous, always counting.'),
('Maren Aldous','fr4','Nineteen, Lady of Lowmarch, in her father’s coat.','Dry, honest, young.'),
('Tobin Crane','fr4','Her steward; ran the toll to feed the keep. May be exposed, spared, kept secret or flee.','Careful, ledgers.'),
('The dragon','Stone found after c7','Grows with days kept. Great dragon can speak.','Rare words.'),
('Mab','Letters, road moment, visitor, bell chain','Ferrywoman at Heron Ford, 31 years. Saw lamps going upstream.','Blunt, likes good mornings and coin.'),
('Bette Ashe','Visitor, letter, hive chain','Beekeeper from the south hedges.','Calm on purpose.'),
('Gorran','Visitor, letter','Cuts names in stone. Once paid to remove one and cannot remember it.','Few, heavy words.'),
('Idony','Visitor, letter','Young scholar of Vhal, three pairs of spectacles.','Fast, earnest.'),
('Tamsin and her gran','Letters, visits after m1','Eight-year-old of Wenlow who can read nearly all words.','Direct.'),
('Ferro','Letters, visits after m2','Mapmaker.','Dry, fussy, kind.'),
('Brother Anselm','Letters, visits after m7','Keeper of a far shrine, arrives on a donkey.','Plain about faith and habit.'),
('Man in a grey coat','Visitor after c4','A Gleaner who left, writing down what comes back.','Careful.'),
('Aldith Reeve','Expedition x1','Surveyor of forty years ago. Sat by the empty fire; it would not warm her.','Her book only.'),
('Salt Crown sailor','Visitor after Four Roads book one','Stopped being paid to count mills. Islands had two bad harvests.','Brisk.'),
]
GUIDE={
'c1':'Stone with a chiselled name under the campfire. Grandmother Oak. Dream of a woman in a high chair.',
'c2':'Pip arrives asking about warm ground.',
'c3':'What happens to the stone: Orrin, sold, buried (Sefa) or kept. An axe at night.',
'c4':'Gleaners dig under a felled marked tree; a scratched name deep in its rings.',
'c5':'Fen lamps call names at night.',
'c6':'Rootsong at the oak; vision of the tithemaster’s hands. Sefa met here if not before.',
'c7':'Door and ring of names with one blank. Tam, Orrin’s handwriting, the rootblade.',
'c8':'The name is read, refused or read by Orrin. The thing wakes.',
'c9':'Memories fade. Brannoc may sing. Kestra may die.',
'c10':'Choose the keeper: you, oak, Orrin, Skarn or the queen. Ysolt turns her head. End of Act I.',
'd1':'Seraphe arrives with a child’s shoe.',
'd2':'Mother Hesper and the sand that runs uphill.',
'd3':'Lantern Fen: a lamp for the player’s mother; Gleaners filling jars.',
'd4':'Ilvane: a second door, and the queen writing the word.',
'd5':'First working or refusing it. Magic gear opens.',
'd6':'Brannoc joins; the song says it grows when fed.',
'd7':'The Tithe is a mouth. Burn or keep the primer.',
'd8':'Empty capital. Orrin was First Tithemaster. The child was a girl.',
'd9':'The daughter’s room; the barge; Seraphe may grieve.',
'd10':'Ysolt asks for the name back. Calling learned. The chair is empty. End of Act II.',
'fr1':'Odile: Lowmarch has chained the river road.','fr2':'Hamo: calm the yard, carry the grievance or burn the post.',
'fr3':'Corin offers timber for support.','fr4':'Maren never ordered the toll.','fr5':'Tobin’s ledger: the grain fed the keep, Redleaf paid for the chain.',
'fr6':'The ninth stone and the old oath.','fr7':'All four towns at one table in the ford.',
's1':'Kestra’s arrow, made by her brother.','s2':'Orrin’s notes to himself to be kind.','s3':'Pip confesses why he carries letters.',
's4':'Sefa draws who will sit in the chair.','s5':'Brannoc’s missing thirtieth mother.','s6':'The king asks what to do with the sewing room.',
's7':'Duchess comes home without Pip; saved or lost.','dr1':'A warm stone with a heartbeat on the stair.','dr2':'The hatching.','dr3':'First flight.','dr4':'The great dragon; it speaks.','fr8':'The middle fire. Salt Crown boats counting mills. End of Book One.',
}
THREADS=[
('The empty chair','“Somebody has to sit. The door doesn’t hold itself.” Core of Act III. If flag saw: the figure has the player’s face.'),
('Why the player is here','The oak called them (told in c7). Still open: why THIS person.'),
('The thing is still there','Under the Mossdeep, fed by every working (flag caster matters).'),
('Other doors','Hollow Stair and under Ilvane’s palace (“one of its sisters”). There may be more.'),
('Flag rocked','If the queen finished a line in d4, something rocked in the empty hall. Did any of it come through?'),
('Ysolt','Alive in the fen, hanging a lamp with nothing written on it. The empty locket.'),
('Sefa’s prophecies','“Next week you’ll cry, but it’s all right, because of the singing.” The figure in the chair.'),
('Hesper and the Gleaners','Her fate after the barge is open. The fen lamps relit.'),
('Pip’s wife','The Gleaners promised to bring her back. Her name is fading on the paper.'),
('Orrin, if alive','“She gave me one thing to keep.” His notebooks. Forgiven or accused.'),
('Kestra, if alive','Tam. The arrow.'),
('Brannoc, if alive','Exiled for singing the true line; the Skarn agreed a different song. The thirtieth mother.'),
('Keeper choice','Act III must honour you / oak / orrin / skarn (forty singers) / queen (the seal closes itself each morning).'),
('Four Roads, Book Two','Salt Crown boats counting mills; the sailor’s warning about spring; Corin’s grudge; Tobin gone west; the oath stone.'),
('The dragon','No dragons in living memory. It speaks once grown. Its part in Act III is open.'),
('Letter writers','Tamsin wants to help keep the fire at sixteen. The unnamed one on the ridge. Brother Anselm. Ferro’s map.'),
('Empty places','Many map places have nothing yet (see Places). Natural homes for new quests and chapters.'),
]
WISHES=[
('Purpose','The main focus is improving and tracking oneself. The game serves that.'),
('Tone','Dark and epic, strong world building, plot twists. The player wants to be surprised.'),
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
