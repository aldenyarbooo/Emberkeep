# Emberkeep: notes for Claude

**The person who owns this repo is the player and wants to be surprised. Never quote or summarise story content to them** (story*.js, towns.js, extras.js, echoes.js, anything named SPOILERS).

Story reference: `SPOILERS-story-bible.xlsx` (every scene, flag, character and open thread). Rebuild it after any story change with `python3 -I tools/story_bible.py`. Hand-written notes live inside that script.

## What it is
A home-screen web app for iPhone that works offline. No build step. GitHub Pages serves `main`. Progress is saved in localStorage under `emberkeep`.

## Files (script order in index.html matters)
world.js (buildings, gear, places, events) · art.js, town.js, clouds.js (a drawing per cloud type), mapart.js, map.js (drawing) · story.js (Act I) · story2.js (Act II) · core.js (saved data, habits) · quests.js · play.js (quest and story engine) · extras.js (sound, letters, chronicle, dragon) · towns.js (Four Roads, neighbours, errands, festivals) · guests.js (visitor conversations) · life.js (raids, visitors, quest chains) · words.js (quest descriptions and results, newer chains) · theirs.js (results told about a villager) · letters.js (all mail, in order) · more.js (longer places, lore, overheard lines, festivals) · echoes.js (lines that recall earlier choices) · scenes.js (extra paragraphs for the Four Roads and the dragon) · journeys.js · exp.js (expeditions) · recap.js (arrivals, closing lines, story so far, who and what you know) · sky.js (real weather) · game.js (town, hero, shop) · movers.js (people on the map) · sw.js (offline cache)

Every new quest needs `Q(id,...)` text in words.js and, for any result that says “you”, a `{N}` version in theirs.js. Every new main chapter needs a `RECAP` line in recap.js, and `KNOWN()` entries for new people and ideas. A visitor has several conversations (`T`) and moves on each time they are answered.

## Every release
1. Bump the cache name in sw.js. Add any new file to its `F` list and to index.html.
2. Test updating from the previous release with an existing save: nothing lost, works offline, no page errors.
3. After story changes run `python3 -I tools/check_story.py`, then rebuild the bible.
4. The repo is public. No private habit names or personal details in any file. Private habits are only ever code names. Search for them before committing (the words are deliberately not written here).
5. Commit, push, confirm the Pages deploy succeeded. To update, the player opens the app online, waits a few seconds, closes it fully and reopens.

## Traps
- Top-level `const` names are shared by all scripts. A duplicate silently breaks a whole file.
- New saved-state keys go in `fresh()` in core.js. `upgrade()` merges them into old saves.
- A node's `fx` runs before its text is drawn, so text must not branch on a flag the same node sets (c6.a uses a second flag).
- `MAIN` is built when play.js loads, so main chapters must be pushed before then (load the story file before core.js).
- `chapterNo()` and `progress()` in play.js assume two acts of ten, and `storyView` says Act III is unwritten. Update all three for Act III. New chapters also need a `SCENE_OF` picture.
- Side chapters with `daily:true` share the one-piece-a-day slot with the main story.
- A chapter can wait on `quest` (must be done while the chapter is waiting), `build`, or a STORY_QUESTS entry with `need:1`.
- Callbacks to earlier choices: `echo('chapter.node',[condition,line,anchor])` in echoes.js. With an anchor (some words from a paragraph) the line goes straight after that paragraph, otherwise at the end.
- The story was rewritten in v55 with every id, flag and check kept. `S.tale` is the version of the tale a save has seen; `retell()` in recap.js rewrites old journal lines once.
- Testing: Playwright with service workers blocked, against a local `python3 -m http.server`.

## Story rules
Strict fantasy: monsters, magic, oaths, swords and secrets. The player asked for no memory loss, nothing odd about time and no lessons about being kind. Keep it that way.
Never say what time of day or season it is in the story, visitors, mail or results: text is read at any hour. Exceptions: the Quiet happened “in one night”, small jobs tied to a time slot, `vigil`, `u5` and `e4`, and town lines in a `night` list. Scene pictures take their sky from the real hour (`sceneArt`).
Explain in plain words: who people are, how things work and why it matters, by the time the player needs it. Mystery comes from what is not known yet, never from vague writing. The settled history is on the World sheet of the bible.
Dark and epic. Plant clues at least two chapters before a twist. Choices have later consequences. Never punish a real-life habit slip. Never assume a companion has arrived unless their building exists or the chapter requires it. Introduce every character before treating them as known, on every path.

## Working with the player
When they say not to start, discuss only. Otherwise build and publish. Plain words, spoiler-free reports, no screenshots of locked or later content. Be efficient.

## Journeys
Expeditions (`exp.js`): a `TRIPS` key that is also in `EXP` is walked in stages, with supplies, optional companions and stops; turning back keeps finds and resumes from that stop. Currently only on chapter start nodes.

`journeys.js`: a chapter node listed in `TRIPS` (key `chapter.node`) is reached on foot before it is read. State: `S.trip` (walking), `S.at` (arrived, chapter open). `busy()` covers both. A new chapter or book that leaves camp needs a `TRIPS` entry; road moments are in `ROAD`.

## Weather
`sky.js` reads the sky in three layers (low, middle, high). Stations cannot see above 12,000 feet, so a station's CLR must never clear the high layer. Each source is its own request, so one failing leaves the rest. `readSky()` is pure and easy to test with made-up readings. Real weather sites cannot be reached from the workspace: mock them.

## Map
`scenery()` in map.js lays everything out from fixed seeds, in order: changing anything that draws on `r()` or blocks a space reshuffles what comes after it. To move things without that, use the tidying step at the end. It keeps land things off water and roads, and ships off land. Roads are sent round water by `walk()`, and only short river crossings become bridges. Things that belong on water need `sea:true`. `drawMap.paint(ox,oy,w,h,ppu)` returns a picture of any part, for checking.
