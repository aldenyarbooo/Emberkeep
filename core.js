// Habit tracking: saved data, today's list, progress, habit editing and backup.
const KEY='emberkeep';
const TRIGGERS=['Stressed','Bored','Tired','Lonely','Late night','Phone'];
const fresh=()=>({v:2,tale:2,retold:false,retoldNote:false,habits:[
 {id:'a',name:'Work out',type:'good',goal:3},
 {id:'b',name:'Read',type:'good',goal:7},
 {id:'c',name:'Study',type:'good',goal:5},
 {id:'d',name:'Pray',type:'prayer',goal:7},
 {id:'e',name:'The Gnawer',type:'bad'},
 {id:'f',name:'The Whisperer',type:'bad'},
 {id:'g',name:'The Veil',type:'bad'}],log:{},why:{},notes:{},
 hero:{name:'',town:'',skin:1,hair:1,style:0},owned:{},pots:{},luck:false,clear:'',equip:{weapon:'knife',armor:'clothes',art:''},built:{},spent:0,
 health:{},goals:{steps:8000,sleep:7},building:{},newBuilt:{},sound:true,visit:{day:'',done:{}},raid:null,raidDay:'',damage:{},fest:{},mail:{done:{},open:'',last:'',show:''},dragon:null,readWeek:'',board:{},prep:{},
 met:{},guests:null,drill:0,seed:Math.floor(Math.random()*1e9),trip:null,at:null,road:{},supplies:{},pack:[],muster:{},expAt:{},q:[],did:{},daily:{},earned:0,hurt:{},dead:{},relics:{},seen:{},reports:[],st:{done:{},cur:null,flags:{},log:[]}});
// older saves and backups keep their history and gain the new fields
function upgrade(d){
 // tale 2: the story was rewritten in January 2027. retell() in recap.js rewrites the journal once
 if(d.tale==null)d.retold=true;
 const f=fresh();for(const k in f)if(d[k]==null)d[k]=f[k];
 // cloaks are gone: hand back the gold spent on them
 for(const [id,cost] of Object.entries({crimson:8,midnight:8,gold:18,snow:12,lamp:15}))if(d.owned[id]){d.spent-=cost;delete d.owned[id]}
 delete d.equip.cloak;
 // take off anything that was never earned
 for(const [slot,list,start] of [['weapon',WEAPONS,'knife'],['armor',ARMOR,'clothes']]){const id=d.equip[slot],x=list[id];if(!x||((x.c>0||x.story)&&!d.owned[id]))d.equip[slot]=start}
 return d}
let S;
try{S=upgrade(JSON.parse(localStorage.getItem(KEY))||fresh())}catch(e){S=fresh()}
let tab='tasks',sub='Today',back=0,editing=null;
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){tell('Could not save on this phone.')}};
function ask(text,yes,no='Cancel',ok='Yes'){
 document.querySelector('#pop')?.remove();
 const d=document.createElement('div');d.id='pop';
 d.innerHTML=`<div class="card" role="dialog" aria-modal="true"><p></p><div class="row">${yes?`<button data-n>${no}</button>`:''}<button class="main" data-y>${yes?ok:'OK'}</button></div></div>`;
 d.querySelector('p').textContent=text;
 d.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();d.remove();if(b.hasAttribute('data-y')&&yes)yes()});
 document.body.appendChild(d);
}
const tell=text=>ask(text);
const day=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d};
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const val=(h,n)=>(S.log[key(day(n))]||{})[h.id]||0;
const monday=()=>(day(0).getDay()+6)%7;
const weekCount=(h,w)=>{let c=0;const start=monday()+7*w;for(let i=0;i<7;i++){const n=start-i;if(n>=0&&val(h,n)===1)c++}return c};
function streak(h){
 let s=0;
 if(h.type!=='bad'&&h.goal<7){
  if(weekCount(h,0)>=h.goal)s++;
  for(let w=1;w<520&&weekCount(h,w)>=h.goal;w++)s++;
  return s+(s===1?' week':' weeks');
 }
 for(let n=val(h,0)?0:1;val(h,n)===1;n++)s++;
 return s+(s===1?' day':' days');
}
const total=h=>Object.values(S.log).filter(d=>d[h.id]===1).length;

const taskViews={
Today(){
 const d=day(back),k=key(d),L=S.log[k]||{};
 const good=h=>`<div class="card row"><div class="grow">${esc(h.name)}<div class="dim">${h.goal<7?weekCount(h,0)+' of '+h.goal+' this week':'Daily'} · streak ${streak(h)}</div></div>
  <button class="check ${L[h.id]===1?'done':''}" data-a="do" data-id="${h.id}" aria-label="Done: ${esc(h.name)}">${L[h.id]===1?navIcon('tasks'):''}</button></div>`;
 const bad=h=>{const why=(S.why[k]||{})[h.id]||[];return `<div class="card"><div class="row"><div class="grow">${esc(h.name)}<div class="dim">Days held: ${total(h)} · streak ${streak(h)}</div></div>
  <button class="${L[h.id]===1?'held':''}" data-a="held" data-id="${h.id}">Held</button><button class="${L[h.id]===-1?'slip':''}" data-a="slip" data-id="${h.id}">Slipped</button></div>
  ${L[h.id]===-1?`<div class="dim" style="margin-top:8px">It happens. Your held days still count. What was going on?</div><div class="chips">${TRIGGERS.map(t=>`<button class="${why.includes(t)?'on':''}" data-a="why" data-id="${h.id}" data-t="${t}">${t}</button>`).join('')}</div>`:''}</div>`};
 const sec=(title,type,fn)=>{const list=S.habits.filter(h=>h.type===type);return list.length?`<h2>${title}</h2>`+list.map(fn).join(''):''};
 return `${back?'':banner()}<div class="row"><div class="dim">${back?'Yesterday · ':''}${d.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})}</div>
 <button data-a="day">${back?'Go to today':'Yesterday'}</button></div>${back?'':eventCard()}
 ${sec('Daily deeds','good',good)}${sec('Prayer','prayer',good)}${sec('Shadows','bad',bad)}
 ${bodyCard(k)}
 <h2>Note</h2><textarea id="note" placeholder="What helped or got in the way? (optional)">${esc(S.notes[k]||'')}</textarea>`;
},
Progress(){
 return '<div class="dim">Last 5 weeks, Monday to Sunday. Bars show the last 8 weeks.</div>'+S.habits.map(h=>{
  let cal='';const first=monday()+28;
  for(let i=0;i<35;i++){const n=first-i;const v=n<0?0:val(h,n);cal+=`<i class="${n<0?'f':v===1?'y':v===-1?'n':''}"></i>`}
  const bars=[7,6,5,4,3,2,1,0].map(w=>`<i style="height:${weekCount(h,w)/7*100}%"></i>`).join('');
  const now=weekCount(h,0),prev=weekCount(h,1),before=weekCount(h,2);
  const trend=prev>before?'Last week beat the one before':prev<before?'Last week dipped from the one before':'Steady';
  const slips=Object.values(S.why).flatMap(d=>d[h.id]||[]),top=TRIGGERS.map(t=>[t,slips.filter(x=>x===t).length]).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="card" style="margin-top:12px"><div class="row"><b class="grow">${esc(h.name)}</b><span class="dim">${now} this week</span></div>
  <div class="dim">${trend}${h.type==='bad'&&top[1]?' · common trigger: '+top[0]:''}</div><div class="cal">${cal}</div><div class="bars">${bars}</div></div>`}).join('')
  +'<h2>Recent notes</h2>'+(Object.keys(S.notes).sort().reverse().slice(0,7).map(k=>`<div class="card"><div class="dim">${esc(k)}</div>${esc(S.notes[k])}</div>`).join('')||'<div class="dim">None yet.</div>');
},
Habits(){
 const h=S.habits.find(x=>x.id===editing)||{name:'',type:'good',goal:7};
 const opt=(v,l,c)=>`<option value="${v}" ${v==c?'selected':''}>${l}</option>`;
 return `<div class="dim">Names stay on this phone. Code names are fine.</div>
 ${S.habits.map(x=>`<div class="card row" style="margin-top:8px"><span class="grow">${esc(x.name)}</span><button data-a="edit" data-id="${x.id}">Edit</button></div>`).join('')}
 <h2>${editing?'Edit habit':'Add habit'}</h2><div class="card">
 <input id="name" placeholder="Name" maxlength="40" value="${esc(h.name)}">
 <div class="row" style="margin:8px 0"><select id="type">${opt('good','Good habit',h.type)}${opt('prayer','Prayer',h.type)}${opt('bad','Habit to stop',h.type)}</select>
 <select id="goal">${[1,2,3,4,5,6,7].map(n=>opt(n,n===7?'Daily':n+'× a week',h.goal||7)).join('')}</select></div>
 <label class="dim">In the game it builds<select id="feeds">${['might','lore','wits','spirit'].map(a=>opt(a,SKILLS[a],h.name?feedOf({...h,type:h.type==='bad'?'good':h.type}):'wits')).join('')}</select></label>
 <div class="dim" style="margin:8px 0">Habits to stop always build Resolve, and ignore the goal. A slip never takes anything away.</div>
 <button class="main" data-a="savehabit">Save</button>
 ${editing?'<div class="row" style="margin-top:8px"><button data-a="cancel">Cancel</button><button data-a="del">Delete habit</button></div>':''}</div>
 ${goalCard()}
 <h2>Backup</h2><div class="card"><div class="dim" style="margin-bottom:8px">Your history lives only on this phone. Save a backup now and then to Files. The backup is readable, so keep it somewhere private.</div>
 <div class="row"><button data-a="export">Save backup</button><button data-a="import">Restore</button></div></div>`;
}};

const TABS={tasks:'Tasks',story:'Story',town:'Town',character:'Hero',shop:'Shop'};
const views={
 tasks:()=>`<div class="seg">${Object.keys(taskViews).map(n=>`<button class="${n===sub?'on':''}" data-a="sub" data-id="${n}">${n}</button>`).join('')}</div>${taskViews[sub]()}`
};
// building takes real time; anything whose clock has run out is finished
const MAX_LEVEL=3;
function lv(id){return Number(S.built[id])||0}// older saves stored true, which counts as 1
function finishBuilds(){
 for(const [id,w] of Object.entries(S.building))if(Date.now()>=w.t1){delete S.building[id];S.built[id]=lv(id)+1;S.newBuilt[id]=true;save();sfx('chime')}
}
function render(){
 finishBuilds();
 journeyTick();
 mailCheck();
 raidTick();
 if(tab!=='town')document.body.classList.remove('fullmap','placeup');
 const theme=tab==='story'&&ssub==='quests'?'quests':tab;
 document.body.dataset.tab=theme;
 document.querySelector('meta[name=theme-color]').content=THEMES[theme].head;
 $('#top').innerHTML=`<h1>${tab==='tasks'?(sub==='Today'?(back?'Yesterday':'Emberkeep'):sub):TABS[tab]}</h1><button class="mute ${soundOn()?'':'off'}" data-x="mute" aria-label="Sound ${soundOn()?'on':'off'}">♪</button><span class="gold" aria-label="${gold()} gold"><span class="coin"></span>${gold()}</span>`;
 $('#view').innerHTML=views[tab]();
 $('#nav').innerHTML=Object.entries(TABS).map(([id,n])=>`<button class="${id===tab?'on':''}" data-a="tab" data-id="${id}">${navIcon(id)}${n}${badge(id)}</button>`).join('');
 paint();
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');if(!b)return;
 const {a,id,t}=b.dataset,k=key(day(back));
 if(a==='tab'){if(tab==='town'&&id!=='town'){S.newBuilt={};save()}tab=id;back=0;editing=null;scrollTo(0,0)}
 else if(a==='sub'){sub=id;back=0;editing=null}
 else if(a==='day')back=back?0:1;
 else if(a==='do'||a==='held'||a==='slip'){
  const L=S.log[k]||(S.log[k]={}),v=a==='slip'?-1:1;
  if(L[id]===v)delete L[id];else L[id]=v;
  if(L[id]!==-1&&S.why[k])delete S.why[k][id];
  save();
  if(L[id]===1)sfx(perfect(back)?'chime':'coin');
 }
 else if(a==='why'){const W=S.why[k]||(S.why[k]={}),l=W[id]||(W[id]=[]),i=l.indexOf(t);i<0?l.push(t):l.splice(i,1);save()}
 else if(a==='edit'){editing=id;render();$('#name').scrollIntoView();return}
 else if(a==='cancel')editing=null;
 else if(a==='savehabit'){
  const name=$('#name').value.trim();if(!name)return;
  const data={name,type:$('#type').value,goal:+$('#goal').value,feeds:$('#feeds').value};
  const h=S.habits.find(x=>x.id===editing);
  h?Object.assign(h,data):S.habits.push({id:'h'+Date.now(),...data});
  editing=null;save();
 }
 else if(a==='del'){ask('Delete this habit from your list?',()=>{S.habits=S.habits.filter(x=>x.id!==editing);editing=null;save();render()});return}
 else if(a==='export'){backup();return}
 else if(a==='import'){$('#file').click();return}
 render();
});
document.addEventListener('input',e=>{
 if(e.target.id!=='note')return;
 const k=key(day(back));
 e.target.value?S.notes[k]=e.target.value:delete S.notes[k];
 save();
});
function backup(){
 const f=new File([JSON.stringify(S)],'emberkeep-backup-'+key(day(0))+'.json',{type:'application/json'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(()=>{});return}
 const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();
}
document.addEventListener('change',async e=>{
 if(e.target.id!=='file')return;
 const f=e.target.files[0];if(!f)return;
 try{
  const d=JSON.parse(await f.text());
  if(!Array.isArray(d.habits)||!d.log||!d.habits.every(h=>/^\w+$/.test(h.id)))throw 0;
  ask('Replace what is on this phone with this backup?',()=>{S=upgrade(d);save();render()});
 }catch(x){tell('That file is not an Emberkeep backup.')}
 e.target.value='';
});
