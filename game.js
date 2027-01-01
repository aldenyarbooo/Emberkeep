// Gold, events, town, character, shop, story, weather and map controls.
const SKY='emberkeep-sky';
let sky={};try{sky=JSON.parse(localStorage.getItem(SKY))||{}}catch(e){}
const keepSky=()=>{try{localStorage.setItem(SKY,JSON.stringify(sky))}catch(e){}};
const kindOf=c=>c==null?'clear':c>=95?'storm':(c>=71&&c<=77)||c===85||c===86?'snow':c>=51?'rain':c>=45?'fog':c>=2?'cloudy':'clear';
const hourOf=t=>+t.slice(11,13)+t.slice(14,16)/60;
// Open-Meteo gives a computer model of the sky anywhere, and sunrise and sunset. In the US the
// National Weather Service also gives what the nearest station actually measured, which wins when fresh.
const getJSON=async url=>{
 const stop=new AbortController(),t=setTimeout(()=>stop.abort(),10000);
 try{const r=await fetch(url,{cache:'no-store',signal:stop.signal});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(t)}
};
const CLOUD_AMOUNT={SKC:0,CLR:0,FEW:18,SCT:44,BKN:75,OVC:100,VV:100};
const miles=(a,b)=>{const r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((+a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.hypot(x,y)*3959};
// the nearest stations and the local forecast address only change when you move
async function nearby(s){
 if(s.near)return;
 const at=s.at.map(Number),p=(await getJSON(`https://api.weather.gov/points/${at[0]},${at[1]}`)).properties;
 const list=(await getJSON(p.observationStations)).features.slice(0,4);
 s.hourly=p.forecastHourly;
 s.near=list.map(f=>({id:f.properties.stationIdentifier,n:f.properties.name||'',mi:Math.round(miles(at,[f.geometry.coordinates[1],f.geometry.coordinates[0]]))}));
}
async function station(s){
 await nearby(s);
 for(const st of s.near){
  let o;try{o=(await getJSON(`https://api.weather.gov/stations/${st.id}/observations/latest`)).properties}catch(e){continue}
  if(Date.now()-Date.parse(o.timestamp)>54e5)continue;// older than an hour and a half
  const layers=(o.cloudLayers||[]).map(l=>CLOUD_AMOUNT[l.amount]).filter(x=>x!=null),text=o.textDescription||'';
  if(!layers.length)continue;
  const cloud=Math.max(...layers);
  const code=/thunder/i.test(text)?95:/snow|sleet|ice pellets|flurr/i.test(text)?73:/rain|drizzle|shower/i.test(text)?61:/fog|mist|haze|smoke/i.test(text)?45:cloud>=30?3:0;
  const precip=/heavy/i.test(text)?4:/light|drizzle/i.test(text)?.3:code>=51?1.5:0;
  return{code,cloud,wind:o.windSpeed&&o.windSpeed.value,precip,from:st};
 }
 return null;
}
// how much cloud the forecasters expect this hour
async function forecastCloud(s){
 await nearby(s);
 const now=Date.now(),h=(await getJSON(s.hourly)).properties.periods.find(x=>Date.parse(x.startTime)<=now&&now<Date.parse(x.endTime)),t=h?h.shortForecast:'';
 return /partly sunny/i.test(t)?60:/partly/i.test(t)?45:/mostly (sunny|clear)/i.test(t)?20:/mostly cloudy/i.test(t)?80:/cloudy|overcast/i.test(t)?95:null;
}
let skyBusy=false;
async function weather(force){
 const s=sky;
 if(!s.at||skyBusy||!navigator.onLine||(!force&&s.cloud!=null&&'from' in s&&Date.now()-(s.time||0)<6e5))return;
 skyBusy=true;
 try{
  const [model,seen]=await Promise.allSettled([
   getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${s.at[0]}&longitude=${s.at[1]}&current=weather_code,cloud_cover,wind_speed_10m,precipitation&daily=sunrise,sunset&forecast_days=1&timezone=auto`),
   station(s).then(async seen=>[seen,await forecastCloud(s).catch(()=>null)])]);
  const got={from:null};
  if(model.status==='fulfilled'){const r=model.value,c=r.current;Object.assign(got,{code:c.weather_code,cloud:c.cloud_cover,wind:c.wind_speed_10m,precip:c.precipitation,rise:hourOf(r.daily.sunrise[0]),set:hourOf(r.daily.sunset[0])})}
  const [read,expected]=seen.status==='fulfilled'?seen.value:[null,null],modelCloud=got.cloud;
  if(read)for(const [k,v] of Object.entries(read))if(v!=null)got[k]=v;
  // station lasers see nothing above 12,000 feet, so a station that says clear can be under high cloud: believe whoever sees most
  const most=[got.cloud,modelCloud,expected].filter(x=>x!=null);
  if(most.length)got.cloud=Math.max(...most);
  if(got.code<45)got.code=got.cloud>=30?3:0;
  // turned off or moved while we were asking
  if(s!==sky||got.code==null)return;
  Object.assign(sky,got,{time:Date.now()});
  keepSky();if(tab==='town'&&!document.body.classList.contains('fullmap'))render();
 }finally{skyBusy=false}
}
function locate(){
 navigator.geolocation.getCurrentPosition(
  p=>{sky={at:[p.coords.latitude.toFixed(2),p.coords.longitude.toFixed(2)]};keepSky();skyBusy=false;render();weather(true)},
  ()=>tell(sky.at?'Could not get your location, so the sky stays where it was.':'Location was not allowed, so the sky follows the clock only.'),
  {maximumAge:6e4,timeout:15000});
}
const skyAge=()=>{const m=Math.floor((Date.now()-sky.time)/6e4);return m<1?'Updated just now':m<60?'Updated '+m+' min ago':'Updated over '+Math.floor(m/60)+' h ago'};

const skyFrom=()=>sky.from?`${esc(sky.from.n||sky.from.id)} (${esc(sky.from.id)}), ${sky.from.mi<1?'under a mile':sky.from.mi+' mi'} away`:'Computer estimate for your spot, no station reading';
const skyWord=k=>k==='clear'||k==='cloudy'?(sky.cloud==null?(k==='clear'?'Clear':'Cloudy'):sky.cloud<12?'Clear':sky.cloud<30?'Mostly clear':sky.cloud<65?'Partly cloudy':sky.cloud<88?'Mostly cloudy':'Cloudy'):{fog:'Fog',rain:'Rain',snow:'Snow',storm:'Storm'}[k];

// ---- daily events and gold ----
const eventFor=k=>{let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%100003;// days before the list grew keep the event they had, so gold already earned does not change
 return EVENTS[h%(k<'2027-01-02'?10:EVENTS.length)]};
const questsOn=k=>S.habits.filter(h=>h.type!=='bad'&&(S.log[k]||{})[h.id]===1).length;
const eventWon=k=>questsOn(k)>=eventFor(k)[2]&&Object.values(S.log[k]||{}).includes(1);
function gold(){
 const today=key(day(0));
 let g=START_GOLD-(Number(S.spent)||0)+(Number(S.earned)||0)+healthGold();
 for(const [k,d] of Object.entries(S.log)){
  g+=Object.values(d).filter(v=>v===1).length;
  if(k>='2026-12-30'&&k<=today&&eventWon(k))g+=eventFor(k)[3];
 }
 return g;
}
function eventCard(){
 const k=key(day(0)),[t,x,need,c]=eventFor(k);
 return `<div class="card event"><b>${t}</b><div>${x}</div><div class="dim">${!c?'Nothing to do but enjoy it.':eventWon(k)?'+'+c+' gold earned':need?questsOn(k)+' of '+need+' done · reward '+c+' gold':'Check off anything today to collect '+c+' gold'}</div></div>`;
}

// ---- helpers ----
const heroName=()=>S.hero.name||'Unnamed leader';
const townName=()=>S.hero.town||'Your camp';
const has=(id,item)=>(item.c===0&&!item.story)||!!S.owned[id];
const portrait=()=>'<canvas id="me" width="32" height="30" role="img" aria-label="Your character"></canvas>';
const rank=()=>{const n=Object.keys(BUILDINGS).filter(b=>S.built[b]).length;return n>=9?'Citadel':n>=7?'Stronghold':n>=5?'Town':n>=3?'Village':n>=1?'Steading':'Camp'};
// your scouts map further the more days you show up
const ahead=()=>{const n=litDays();return PLACES.filter(p=>p.days>n&&!S.seen[p.id]).sort((a,b)=>a.days-b.days)};
const placeState=p=>p.start||(p.by&&S.built[p.by])||S.seen[p.id]||(p.days&&litDays()>=p.days)?'known':p.rumor&&(!p.days||ahead().slice(0,3).includes(p))?'rumored':'hidden';
const plural=(n,w)=>n+' '+w+(n===1?'':'s');
const mapped=()=>{const next=ahead()[0];return `${PLACES.filter(p=>placeState(p)==='known').length} of ${PLACES.length} places mapped.`+(next?` Your scouts reach another after ${plural(next.days-litDays(),'more day')} of showing up.`:'')};
// things appear as the tale goes on; until then you only know something is there
const revealed=(type,id,x)=>!!S[type][id]||(!x.story&&(!x.from||!!S.st.done[x.from])&&(!x.req||!!S.built[x.req]));
const unknown=()=>`<div class="card row">${icon(itemArt('lock'))}<div class="grow"><b>???</b><div class="dim">Locked</div></div></div>`;
let shopClass='';
const buyButton=(type,id,cost,req)=>req&&!S.built[req]?`<span class="dim">Needs ${BUILDINGS[req].n}</span>`:`<button class="buy" data-g="buy" data-type="${type}" data-id="${id}" ${gold()<cost?'disabled':''}><span class="coin"></span>${cost}</button>`;

// ---- town and map ----
const home=PLACES[0];
const homeView=()=>({x:home.x-100,y:home.y-78,w:200});
let map=homeView(),picked='home';
function placeInfo(){
 const p=PLACES.find(x=>x.id===picked)||home,st=placeState(p);
 return st==='known'?`<b>${p.n}</b><div>${p.d}</div>`:`<b>Unexplored</b><div>${p.rumor||''}</div><div class="dim">${p.days?`Your scouts will reach it after ${plural(p.days-litDays(),'more day')} of showing up.`:'You have only heard rumors of this place.'}</div>`;
}
function residents(k){
 const hr=hours(),night=hr<6||hr>=21,wet=['rain','storm','snow'].includes(k),n=new Date().getDate()+Math.floor(hr/3);
 const pick=a=>a[n%a.length],mood=m=>pick(night?m.night:wet?[...m.wet,...m.any.slice(0,2)]:hr<11?[...m.morning,...m.any]:m.any);
 const kestra=mood({
  night:['On watch, sitting where the firelight will not spoil her eyes. “Go to bed. The dark is my job. You have your own.”','Still up. She says she is only checking the fletching, and she has checked it four times. “Do not look at me like that. Sleep.”','“Owl’s gone quiet,” she says, without turning round. A long minute passes. The owl starts again, and her shoulders come down.'],
  wet:['Oiling her bowstring under the eaves. “Tracks wash out. Waste of a day.” She pauses. “Not a waste. String wanted doing.”','Watching the weather with personal dislike. “Deer are sensible. Deer are lying down.” She does not lie down.'],
  morning:['Already back from the snares, with frost on her shoulders. “You missed the best part of the day. There is some left.”','“Deer moved east overnight. Something pushed them.” She looks west for a long time.'],
  any:['Skinning hares and pretending very hard not to be humming.','“That oak creaked at me. I did not like it. I said good morning and it stopped.”','“People think hunting is the shooting. It is mostly coming back tomorrow when there was nothing today.”','Showing somebody how to stand still. The lesson has been going on for some time, and neither of them has moved.','“You kept your word yesterday,” she says, not looking up. “I notice. Do not make me say it twice.”']});
 const orrin=mood({
  night:['Writing by one candle, checking each line twice. He looks up and smiles. “I am putting down the good things first. It was a long list tonight.”','“I cannot sleep, so I am labelling jars I have already labelled.” He holds one up. “This one is extremely labelled.”','Reading back through an old page with his finger under the words, moving his lips.'],
  wet:['Counting jars, losing count and starting again, quite cheerfully. “It is something to do that cannot go badly wrong.”','“Damp gets into the roots. Damp gets into the paper. Damp gets into my knees.” He puts on another scarf.'],
  morning:['Picking feverleaf before the dew goes. “It is stronger now. So are most people, though they will not believe it at this hour.”','“Have we met this morning? I did write it down.” He checks. “We have. You said porridge.”'],
  any:['Grinding roots and murmuring the name of each one, so as not to lose it.','“The ground under the fire is warm again,” he says, and writes something, and underlines it, and closes the book.','“If you could keep only one memory of this week, which would it be?” He waits, pencil ready. He really wants to know.','Bandaging a child’s perfectly healthy finger with enormous gravity.','“Drink some water,” he says, before you have said anything at all.']});
 const brannoc=mood({
  night:['Reciting his mothers, very quietly, to the embers. He nods to you without losing his place.','“Sit, if you like. Do not speak until the thirteenth. She was a difficult woman and needs my attention.”'],
  wet:['Standing out in it with his face turned up. “It is only water.” He stays there a long while.','“In the holds, weather like this we call a good reason. For what? For anything. For soup.”'],
  morning:['Eating your breakfast without the smallest apology. “It was getting cold. I saved it from that.”','Splitting wood in time to a song, one stroke to each line. The pile is growing at the speed of a very long ballad.'],
  any:['Telling you, exactly and in order, what you said last week. It is not as wise as you remembered.','“You lowlanders write things down so that you may forget them. It is a strange bargain.”','Teaching two children a round and being very severe about the second entry.','“A song is learned by singing it badly many times,” says Brannoc. “I know of no other door.”','Mending a strap, slowly and perfectly, and refusing all help.']});
 const gone={brannoc:'His boots are still by the fire.',kestra:'Her bow leans against the wall where she left it.',orrin:'His chair is by the fire. His jars are still labelled.'};
 const here=[['lodge','kestra','Kestra Vane','Hunter',kestra],['herbs','orrin','Orrin Ashby','Healer',orrin],['brannoc','brannoc','Brannoc','Skarn singer',brannoc]].filter(r=>r[1]==='brannoc'?S.st.flags.brannoc:S.built[r[0]]);
 return here.length?here.map(([id,who,a,b,c])=>{const r=busy(who),line=S.dead[who]?gone[who]:r?(r.id==='rest'?'Resting.':r.id==='trip'?'Away with you, on the road.':'Away: '+questById(r.id).n.toLowerCase()+'.'):wounded(who)?'Wounded, and pretending otherwise.':c;
  return `<div class="card row">${face(id)}<div class="grow"><b>${a}</b> <span class="dim">${S.dead[who]?'Gone':b}</span><div>${line}</div></div></div>`}).join(''):'<div class="card dim">Nobody else lives here yet. Some buildings draw people in.</div>';
}
const buildTime=h=>[[Math.floor(h/24),'day'],[h%24,'hour']].filter(x=>x[0]).map(([n,w])=>n+' '+w+(n>1?'s':'')).join(' ');
const siteCard=([id,w])=>`<div class="card row" style="margin-top:10px">${icon(buildingArt(id,lv(id)+1),'house')}<div class="grow"><b>${BUILDINGS[id].n}</b><div class="dim">${lv(id)?'Upgrading to level '+(lv(id)+1):'Being built'} · <span data-until="${w.t1}">${left(w.t1)}</span> left</div><div class="track"><i data-from="${w.t0}" data-to="${w.t1}" style="width:${Math.min(100,(Date.now()-w.t0)/(w.t1-w.t0)*100)}%"></i></div></div></div>`;
const buildState=(id,b)=>S.building[id]?`<span class="dim">${lv(id)?'Upgrading':'Building'}</span>`:lv(id)>=MAX_LEVEL?'<span class="dim">Max level</span>':buyButton('built',id,b.c*(lv(id)+1));
function buildCard([id,b]){
 const l=lv(id),next=S.building[id]||l>=MAX_LEVEL?'':l?`Next, level ${l+1}: ${PERKS[id](l+1)} Takes ${buildTime(b.hours[l])}.`:`Takes ${buildTime(b.hours[0])} to build.`;
 return `<div class="card row">${icon(buildingArt(id,l||1),'house')}<div class="grow"><b>${b.n}</b>${l?'<div>'+tag(S.newBuilt[id]?'o2':'','Level '+l+(S.newBuilt[id]?' · just finished':''))+'</div>':`<div class="dim">${b.d}</div>`}<div class="dim perk">${PERKS[id](l||1)}</div>${next?`<div class="dim">${next}</div>`:''}</div>${buildState(id,b)}</div>`;
}
views.town=()=>{
 const k=kindOf(sky.code);
 return `<div class="dim">${esc(rank())} on the edge of the Mossdeep · ${season()[0].toUpperCase()+season().slice(1)}</div><h2 class="first">${esc(townName())}</h2><div class="framed"><canvas id="town" width="${VW}" height="${VH}" role="img" aria-label="Your settlement"></canvas></div>
 <div class="card event" id="say" hidden></div><div class="dim">Tap a building or the fire to listen in.</div>
 ${Object.entries(S.building).map(siteCard).join('')}
 <div class="card row" style="margin-top:10px"><span class="grow">${sky.at?(sky.code==null?'Waiting for your sky':skyWord(k)+(sky.cloud!=null?' · '+sky.cloud+'% cloud':'')):'Match your real sky'}<div class="dim">${sky.at?(sky.time?skyAge()+('from' in sky?'<br>'+skyFrom():''):'Updates when online'):'Real weather and exact sun and moon. Sends your approximate location to Open-Meteo and the US National Weather Service.'}</div></span>${sky.at?'<button data-g="skyon">Update</button>':''}<button data-g="${sky.at?'skyoff':'skyon'}">${sky.at?'Turn off':'Turn on'}</button></div>
 <h2>Residents</h2>${residents(k)}${monumentList()}
 <h2>Orrowen</h2><div class="framed" id="map"><canvas id="mapc" role="img" aria-label="Map of Orrowen"></canvas><canvas id="mapm" aria-hidden="true"></canvas><button id="mapx" data-g="mapclose" aria-label="Close the full screen map">×</button></div>
 <div class="row" style="margin:6px 0"><button data-g="world">Whole world</button><button data-g="homeview">Home</button><span class="grow"></span><button data-g="zin" aria-label="Zoom in">+</button><button data-g="zout" aria-label="Zoom out">−</button></div>
 <div class="dim" style="margin-bottom:8px">Tap the map to fill the screen. Drag to explore, pinch to zoom. ${mapped()}</div>
 <div class="card" id="place">${placeInfo()}</div>
 <h2>Build</h2>${Object.entries(BUILDINGS).filter(([id,b])=>revealed('built',id,b)).map(buildCard).join('')}${Object.entries(BUILDINGS).some(([id,b])=>!revealed('built',id,b))?unknown():''}`;
};

// ---- character and shop ----
views.character=()=>{
 const w=WEAPONS[S.equip.weapon]||WEAPONS.knife,a=ARMOR[S.equip.armor]||ARMOR.clothes,h=S.hero;
 const swatch=(prop,list)=>list.map((c,i)=>`<button class="swatch ${(h[prop]||0)===i?'on':''}" style="background:${c}" data-g="look" data-prop="${prop}" data-v="${i}" aria-label="${prop} ${i+1}"></button>`).join('');
 const worn=(slot,list,cur)=>Object.entries(list).filter(([id,x])=>has(id,x)).map(([id,x])=>`<button class="gear ${cur===id?'on':''}" data-g="equip" data-slot="${slot}" data-id="${id}"><img src="${url(itemArt(id))}" alt="">${x.n}</button>`).join('');
 const arts=Object.entries(ARTIFACTS).filter(([id])=>S.owned[id]),pots=Object.entries(POTIONS).filter(([id])=>S.pots[id]);
 const mate=(who,face_,n,d)=>`<div class="card row">${face(face_)}<div class="grow"><b>${n}</b><div class="dim">${S.dead[who]?'Gone.':d}</div></div></div>`;
 const mates=[S.built.lodge&&mate('kestra','lodge','Kestra Vane','Hunter. Blunt, sharp-eyed and loyal. Does not discuss her family.'),S.built.herbs&&mate('orrin','herbs','Orrin Ashby','Healer. Gentle and exact. Writes everything down.'),S.st.flags.brannoc&&mate('brannoc','brannoc','Brannoc','Skarn singer, put out by his elders. Forgets nothing.')].filter(Boolean);
 return `<div class="card hero"><div class="stage">${portrait()}</div><div><h2 class="first">${esc(heroName())}</h2><div class="dim">Leader of ${esc(townName())}</div><div class="stat">Power <b>${w.p}</b></div><div class="stat">Guard <b>${a.p}</b></div>${wounded('hero')?`<div class="stat slip">Wounded · ${left(S.hurt.hero)}</div>`:''}</div></div>
 <h2>Your gear</h2><div class="card"><div class="dim">Weapon · ${statLine(WEAPONS[S.equip.weapon]?S.equip.weapon:'knife')}</div><div class="chips">${worn('weapon',WEAPONS,S.equip.weapon)}</div><div class="dim">Armor · ${statLine(ARMOR[S.equip.armor]?S.equip.armor:'clothes')}</div><div class="chips">${worn('armor',ARMOR,S.equip.armor)}</div>
 ${arts.length?`<div class="dim">Artifact · ${carrying(S.equip.art)?ARTIFACTS[S.equip.art].d:'none carried'}</div><div class="chips">${arts.map(([id,x])=>`<button class="gear ${S.equip.art===id?'on':''}" data-g="equip" data-slot="art" data-id="${id}"><img src="${url(itemArt(id))}" alt="">${x.n}</button>`).join('')}</div>`:''}
 ${pots.length?`<div class="dim">Potions</div><div class="chips">${pots.map(([id,x])=>`<button class="gear" data-g="drink" data-id="${id}" ${canUse(id)?'':'disabled'}><img src="${url(itemArt(id))}" alt="">${x.n} x${S.pots[id]}</button>`).join('')}</div>`:''}</div>
 ${skillsCard()}
 <div class="card"><label class="dim">Your name<input data-hero="name" maxlength="24" value="${esc(h.name)}" placeholder="Name your leader"></label><label class="dim">Your settlement<input data-hero="town" maxlength="24" value="${esc(h.town)}" placeholder="Name your town"></label>
 <div class="dim">Skin</div><div class="chips">${swatch('skin',SKINS)}</div><div class="dim">Hair</div><div class="chips">${swatch('hair',HAIRS)}</div><div class="dim">Eyes</div><div class="chips">${swatch('eyes',EYES)}</div>
 <div class="chips">${STYLES.map((n,i)=>`<button class="${h.style===i?'on':''}" data-g="look" data-prop="style" data-v="${i}">${n}</button>`).join('')}<button class="${h.hat!==false?'on':''}" data-g="hat">${h.hat!==false?'Hood and helm shown':'Hood and helm hidden'}</button></div></div>
 <h2>Companions</h2>${mates.join('')||'<div class="card dim">You travel alone for now.</div>'}`;
};
views.shop=()=>{
 const shown=([id,x])=>revealed('owned',id,x);
 const classes=Object.keys(CLASSES).filter(c=>Object.entries({...WEAPONS,...ARMOR}).some(e=>e[1].cls===c&&e[1].c&&shown(e)));
 const sec=(title,list)=>{
  const all=Object.entries(list).filter(([,x])=>x.c!==0||x.story);
  const rows=all.filter(e=>shown(e)&&(!shopClass||e[1].cls===shopClass)).sort((a,b)=>a[1].p-b[1].p);
  return `<h2>${title}</h2>`+rows.map(([id,x])=>`<div class="card row">${icon(itemArt(id))}<div class="grow"><b>${x.n}</b><div class="dim">${statLine(id)}</div></div>${S.owned[id]?'<span class="dim">Owned</span>':buyButton('owned',id,x.c,x.req)}</div>`).join('')+(all.every(shown)?'':unknown());
 };
 const potions=Object.entries(POTIONS).filter(([id,x])=>S.st.done[x.from]||S.pots[id]);
 const arts=Object.entries(ARTIFACTS).filter(([id])=>S.owned[id]);
 return `<div class="dim">Each finished deed or held day earns 1 gold. Power and Guard add to your strengths on quests and story choices. Town buildings are sold in the Town tab.</div>
 <div class="chips" style="margin-top:10px">${[['','All'],...classes.map(c=>[c,CLASSES[c]])].map(([c,n])=>`<button class="${shopClass===c?'on':''}" data-g="class" data-id="${c}">${n}</button>`).join('')}</div>`
 +sec('Weapons',WEAPONS)+sec('Armor',ARMOR)
 +'<h2>Potions</h2>'+potions.map(([id,x])=>`<div class="card row">${icon(itemArt(id))}<div class="grow"><b>${x.n}</b><div class="dim">${x.d}${S.pots[id]?' You have '+S.pots[id]+'.':''}</div></div>${canUse(id)?`<button data-g="drink" data-id="${id}">Use</button>`:''}${buyButton('pots',id,x.c)}</div>`).join('')+(potions.length<Object.keys(POTIONS).length?unknown():'')
 +'<h2>Artifacts</h2>'+arts.map(([id,x])=>`<div class="card row">${icon(itemArt(id))}<div class="grow"><b>${x.n}</b><div class="dim">${x.d}</div></div><span class="dim">${S.equip.art===id?'Carried':'Owned'}</span></div>`).join('')+(arts.length<Object.keys(ARTIFACTS).length?unknown():'');
};

// ---- controls ----
function buy(type,id){
 const item=type==='built'?BUILDINGS[id]:type==='pots'?POTIONS[id]:WEAPONS[id]||ARMOR[id],again=type==='pots',work=type==='built',level=work?lv(id):0;
 const taken=()=>!again&&(work?!!S.building[id]||lv(id)!==level||level>=MAX_LEVEL:!!S[type][id]);
 if(!item||taken()||(!again&&!revealed(type,id,item))||(again&&!S.st.done[item.from]))return;
 const cost=work?item.c*(level+1):item.c;
 if(gold()<cost)return;
 const words=level?`Spend ${cost} gold to upgrade ${item.n} to level ${level+1}?`:`Spend ${cost} gold on ${item.n}?`;
 ask(words+(work?` It takes ${buildTime(item.hours[level])}.`:''),()=>{
  if(taken()||gold()<cost)return;
  S.spent=(Number(S.spent)||0)+cost;sfx('coin');
  if(again)pot(id);else if(work)S.building[id]={t0:Date.now(),t1:Date.now()+item.hours[level]*36e5};
  else{S.owned[id]=true;S.equip[WEAPONS[id]?'weapon':'armor']=id}
  save();render();if(work)scrollTo(0,0);
 });
}
// the map fills the screen after a tap, until the × is pressed
const isFull=()=>document.body.classList.contains('fullmap');
const mapTall=()=>{const c=$('#mapc');return isFull()&&c&&c.clientWidth?c.clientHeight/c.clientWidth:.76}; // height over width
let openedAt=0;
function fullMap(on){
 const c=$('#mapc');if(!c||on===isFull())return;
 const wide=c.clientWidth,cx=map.x+map.w/2,cy=map.y+map.w*mapTall()/2;
 document.body.classList.toggle('fullmap',on);document.body.classList.remove('placeup');
 // the same spot stays in the middle, at the same size
 const w=Math.max(90,Math.min(MAP_W,map.w*c.clientWidth/wide));
 map={x:cx-w/2,y:cy-w*mapTall()/2,w};
 if(on)openedAt=Date.now();
 panned(0,0);
}
// the tap that opens the map must not also press whatever appears under the finger
document.addEventListener('click',e=>{if(isFull()&&Date.now()-openedAt<350){e.stopPropagation();e.preventDefault()}},true);
function zoom(f,cx=.5,cy=.5){
 const w=Math.max(90,Math.min(MAP_W,map.w*f));
 drawMap.moved=performance.now();
 map={x:map.x+(map.w-w)*cx,y:map.y+(map.w-w)*mapTall()*cy,w};
 panned(0,0);
}
function panned(dx,dy){
 // keep inside the painted world, centred when the view is wider than it
 const fit=(v,lo,hi,size)=>size>hi-lo?(lo+hi-size)/2:Math.max(lo,Math.min(hi-size,v));
 map.x=fit(map.x+dx,MAP_X,MAP_X+MAP_W,map.w);
 map.y=fit(map.y+dy,MAP_Y,MAP_Y+MAP_H,map.w*mapTall());
 if(dx||dy)drawMap.moved=performance.now();
 showMap();
}
const showMapNow=()=>{const c=$('#mapc');if(c){drawMap(c,map,PLACES,placeState,picked,[],Object.keys(S.building).length>0);mapMovers()}};
// however many times a finger moves, draw no more than once a frame
let mapDue=0;
const showMap=()=>{if(!mapDue)mapDue=requestAnimationFrame(()=>{mapDue=0;showMapNow()})};
const fingers=new Map();let moved=0;
document.addEventListener('pointerdown',e=>{
 if(!e.target.closest('#map')||e.target.closest('button'))return;
 if(!fingers.size)moved=0;else moved=99;
 fingers.set(e.pointerId,[e.clientX,e.clientY]);
});
document.addEventListener('pointermove',e=>{
 const last=fingers.get(e.pointerId);if(!last||!$('#mapc'))return;
 const box=$('#mapc').getBoundingClientRect(),now=[e.clientX,e.clientY];
 const other=[...fingers].find(([id])=>id!==e.pointerId);
 moved+=Math.hypot(now[0]-last[0],now[1]-last[1]);
 if(other){const o=other[1],a=Math.hypot(last[0]-o[0],last[1]-o[1]),b=Math.hypot(now[0]-o[0],now[1]-o[1]);
  if(a&&b)zoom(a/b,((now[0]+o[0])/2-box.left)/box.width,((now[1]+o[1])/2-box.top)/box.height)}
 else panned((last[0]-now[0])*map.w/box.width,(last[1]-now[1])*map.w/box.width);
 fingers.set(e.pointerId,now);
});
const lift=e=>{
 if(!fingers.delete(e.pointerId)||e.type!=='pointerup'||moved>8||fingers.size||!$('#mapc'))return;
 const box=$('#mapc').getBoundingClientRect(),k=box.width/map.w;
 let best=null,far=28;
 for(const p of PLACES){if(placeState(p)==='hidden')continue;const d=Math.hypot(box.left+(p.x-map.x)*k-e.clientX,box.top+(p.y-map.y)*k-e.clientY);if(d<far){far=d;best=p}}
 if(best){picked=best.id;$('#place').innerHTML=placeInfo()}
 if(!isFull())fullMap(true);
 document.body.classList.toggle('placeup',!!best);
 if(best)showMap();
};
document.addEventListener('pointerup',lift);
document.addEventListener('pointercancel',lift);
// ---- animation ----
// without a saved location the sun and moon are estimated from the phone's time zone
function whereAmI(){
 if(sky.at)return sky.at.map(Number);
 const y=new Date().getFullYear();
 return[38,-Math.max(new Date(y,0,1).getTimezoneOffset(),new Date(y,6,1).getTimezoneOffset())/4];
}
const calm=matchMedia('(prefers-reduced-motion: reduce)');
function animate(){
 const frame=calm.matches?0:Math.floor(Date.now()/150);
 const town=$('#town');
 if(town){
  const [lat,lon]=whereAmI(),kind=kindOf(sky.code),h=heroOpts(S.hero,S.equip);
  const cloud=sky.cloud??25;
  const away=who=>!!S.dead[who]||(!!busy(who)&&busy(who).id!=='rest');
  const out={},inside={};
  for(const r of S.q){if(r.id==='rest'){inside[r.who]=true;continue}
   // seen leaving once, and only if you look soon after sending them
   if(Date.now()-r.t0<18e4){const at=arrival('out:'+r.who+':'+r.t0,300);if(at&&Date.now()-at<12000)out[r.who]=at}}
  if(onRoad()&&Date.now()-S.trip.t0<18e4)for(const who of S.trip.who){const at=arrival('out:'+who+':'+S.trip.t0,300);if(at&&Date.now()-at<12000)out[who]=at}
  drawTown(town,{...townExtras(),...lifeTown(),festival:!!festival(),ms:Date.now(),frame,built:S.built,building:Object.fromEntries(Object.entries(S.building).map(([id,w])=>[id,Math.min(1,(Date.now()-w.t0)/(w.t1-w.t0))])),lat,lon,away:{hero:away('hero'),kestra:away('kestra'),orrin:away('orrin'),brannoc:away('brannoc')},inside,leaving:out,brannoc:!!BR(),hero:{hair:h.hair,cloak:(ARMOR[S.equip.armor]||ARMOR.clothes).col[0]},
   weather:{kind,cloud,wind:sky.wind??8,precip:sky.precip??1}});
 }
 const wyrm=$('#wyrm');if(wyrm)drawWyrm(wyrm,frame);
 const me=$('#me');
 if(me){
  const g=me.getContext('2d');g.clearRect(0,0,me.width,me.height);
  g.fillStyle='#00000070';g.fillRect(8,27,18,1);g.fillRect(11,28,12,1);
  g.drawImage(hero(heroOpts(S.hero,S.equip),Math.floor(frame/5)%2),0,0);
 }
}
function paint(){animate();showMap()}
setInterval(()=>{if(!document.hidden&&!calm.matches)animate()},150);
setInterval(()=>{if(!document.hidden&&S.q.length)showMap()},30000);
addEventListener('resize',showMap);
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-g]');if(!b)return;
 const {g,id,type,slot,prop,v}=b.dataset;
 if(g==='buy')buy(type,id);
 else if(g==='equip'){S.equip[slot]=id;save()}
 else if(g==='drink')drink(id);
 else if(g==='class')shopClass=id;
 else if(g==='hat'){S.hero.hat=S.hero.hat===false;save()}
 else if(g==='look'){S.hero[prop]=+v;save()}
 else if(g==='zin'){zoom(.75);return}
 else if(g==='zout'){zoom(1.33);return}
 else if(g==='world'){map={x:MAP_X,y:MAP_Y,w:MAP_W};panned(0,0);return}
 else if(g==='mapclose'){fullMap(false);return}
 else if(g==='homeview'){map=homeView();picked='home';$('#place').innerHTML=placeInfo();panned(0,0);return}
 else if(g==='skyoff'){sky={};keepSky()}
 else if(g==='skyon'){locate();return}
 render();
});
document.addEventListener('input',e=>{const p=e.target.dataset.hero;if(p){S.hero[p]=e.target.value;save()}});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){weather();render()}});
// phones do not always say when an app comes back, so look in several ways
for(const e of ['focus','pageshow','online'])addEventListener(e,()=>weather());
setInterval(()=>{if(!document.hidden)weather()},6e4);

views.character=withDragon(views.character);
views.town=withLife(views.town);
dress();
render();
weather();
document.fonts?.load('16px Pixel').then(render).catch(()=>{});
if('serviceWorker' in navigator){
 let had=!!navigator.serviceWorker.controller;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had){had=false;location.reload()}});
 navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});
}
