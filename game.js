(()=>{
const SKY='emberkeep-sky';
let sky={};try{sky=JSON.parse(localStorage.getItem(SKY))||{}}catch(e){}
const keep=()=>{try{localStorage.setItem(SKY,JSON.stringify(sky))}catch(e){}};
const kind=c=>c==null?'clear':c>=95?'storm':(c>=71&&c<=77)||c===85||c===86?'snow':c>=51?'rain':c>=45?'fog':c>=2?'cloudy':'clear';
const WORDS={clear:'Clear',cloudy:'Cloudy',fog:'Fog',rain:'Rain',snow:'Snow',storm:'Storm'};
async function weather(){
 if(!sky.at||!navigator.onLine||Date.now()-(sky.time||0)<36e5)return;
 try{
  const r=await(await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${sky.at[0]}&longitude=${sky.at[1]}&current=weather_code`)).json();
  sky.code=r.current.weather_code;sky.time=Date.now();keep();if(tab==='Town')render();
 }catch(e){}
}
const BUILD=[[0,'Emberwell'],[5,'Cottage'],[15,'Library'],[30,'Training yard'],[50,'Chapel'],[80,'Watchtower'],[120,'Great hall']];
const PLANTS={Moonbell:'#8fb8ff',Fireweed:'#ff8a4c',Duskrose:'#d676b8',Goldcap:'#ffd166'};
const house=(x,w,h,c,lit)=>`<rect x="${x}" y="${170-h}" width="${w}" height="${h}" fill="${c}"/><path d="M${x-4} ${170-h}L${x+w/2} ${150-h}L${x+w+4} ${170-h}Z" fill="#4a2f3d"/><rect x="${x+w/2-4}" y="${158-h/2}" width="8" height="10" fill="${lit?'#ffd27a':'#241d2e'}"/>`;
function scene(n){
 const hr=new Date().getHours(),night=hr<6||hr>=19,dusk=!night&&(hr<8||hr>=17),w=kind(sky.code);
 let s=`<svg viewBox="0 0 360 220" width="100%" role="img" aria-label="Your town" style="border-radius:14px;display:block"><rect width="360" height="220" fill="${night?'#0d0b1c':dusk?'#6b3a56':'#4f6d8f'}"/>`;
 if(w==='clear')s+=night?[30,80,140,205,260,330].map((x,i)=>`<circle cx="${x}" cy="${18+i*13%40}" r="1.5" fill="#fff"/>`).join('')+'<circle cx="300" cy="38" r="14" fill="#e8e4d4"/>':'<circle cx="300" cy="38" r="18" fill="#ffd27a"/>';
 if(w!=='clear'&&w!=='fog')s+=[60,170,290].map(x=>`<g fill="${w==='storm'?'#3a3548':'#8d8a9e'}"><ellipse cx="${x}" cy="38" rx="42" ry="13"/><ellipse cx="${x+10}" cy="29" rx="22" ry="12"/></g>`).join('');
 s+='<path d="M0 150Q90 100 180 145T360 130V220H0Z" fill="#2c2a3d"/><rect y="170" width="360" height="50" fill="#233329"/>';
 const lit=night||dusk;
 if(n>=120)s+=house(128,70,72,'#6d5f73',lit);
 if(n>=80)s+=house(318,22,88,'#5d5866',lit);
 if(n>=5)s+=house(22,38,32,'#7a5c4a',lit);
 if(n>=15)s+=house(72,42,48,'#56607a',lit);
 if(n>=30)s+=house(222,40,28,'#6e4b3a',lit);
 if(n>=50)s+=house(274,32,52,'#8a8478',lit);
 s+='<ellipse cx="180" cy="180" rx="22" ry="8" fill="#55505e"/><path d="M180 146Q198 168 188 178H172Q162 168 180 146Z" fill="#e8893a"><animate attributeName="opacity" values="1;.7;1" dur="1.6s" repeatCount="indefinite"/></path>';
 S.garden.forEach((p,i)=>{const g=Math.max(0,Math.min(3,Math.floor((n-p.at)/3))),x=30+i*60,c=PLANTS[p.kind]||'#fff';
  s+=`<ellipse cx="${x}" cy="208" rx="17" ry="4" fill="#3b2a22"/>`+(g?`<path d="M${x} 208v-${g*7}" stroke="#6fae6a" stroke-width="2"/>`:'')+(g===3?`<circle cx="${x}" cy="187" r="7" fill="${c}"/><circle cx="${x}" cy="187" r="2.5" fill="#fff4cc"/>`:`<circle cx="${x}" cy="${206-g*7}" r="${2+g}" fill="${g?'#8fcf7f':c}"/>`)});
 if(w==='rain'||w==='storm'||w==='snow')for(let i=0;i<40;i++){const x=i*47%360,y=i*29%160+40,snow=w==='snow';
  s+=`<g>${snow?`<circle cx="${x}" cy="${y}" r="2" fill="#fff"/>`:`<path d="M${x} ${y}l-3 9" stroke="#a9c4ee" stroke-width="1.2"/>`}<animateTransform attributeName="transform" type="translate" from="0 -30" to="0 30" dur="${snow?3:.6}s" repeatCount="indefinite"/></g>`}
 if(w==='fog')s+='<rect y="80" width="360" height="140" fill="#cfcbd8" opacity=".35"/>';
 return s+'</svg>';
}
views.Town=()=>{
 S.garden=S.garden||[];const n=embers(),next=BUILD.find(b=>b[0]>n),w=kind(sky.code);
 return `<h1>Your town</h1><div class="dim" style="margin-bottom:10px">${n} embers${next?` · ${next[1]} rises at ${next[0]}`:' · every building stands'}</div>${scene(n)}
 <div class="card row" style="margin-top:10px"><span class="grow">${sky.at?'Your sky: '+(sky.code==null?'waiting for a connection':WORDS[w]):'Match the sky to your real weather'}<div class="dim">${sky.at?'Updates when online':'Sends a rough location to Open-Meteo'}</div></span><button data-g="${sky.at?'off':'on'}">${sky.at?'Turn off':'Turn on'}</button></div>
 <h2>Garden</h2><div class="card">${S.garden.length<6?`<div class="dim">Plant up to 6. Each blooms after 9 more embers.</div><div class="chips">${Object.keys(PLANTS).map(p=>`<button data-g="plant" data-p="${p}">${p}</button>`).join('')}</div>`:'<div class="dim">Your garden is full.</div><div class="chips"><button data-g="clear">Replant the garden</button></div>'}</div>`;
};

// [title, text, quests needed (0 = a gift), bonus embers]
const EVENTS=[
['Wandering merchant','A peddler leaves a coal that never cools.',0,1],
['Falling star','Something bright lands in the well.',0,2],
['A quiet day','Smoke, bread and nothing on the horizon.',0,0],
['A stray hound','It curls up by your fire and stays the night.',0,0],
['Creeping fog','The east road is vanishing. Finish 2 quests to drive it back.',2,3],
['Cracked lantern','The watch is going dark. Finish 1 quest to relight it.',1,2],
['Wolves at the gate','Finish 3 quests to send them running.',3,4],
['Harvest festival','The town wants a hero. Finish 2 quests to lead the dance.',2,2]];
const eventFor=k=>{let h=0;for(const c of k)h=(h*31+c.charCodeAt(0))%100003;return EVENTS[h%EVENTS.length]};
const quests=k=>S.habits.filter(h=>h.type!=='bad'&&(S.log[k]||{})[h.id]===1).length;
window.bonus=()=>Object.keys(S.log).filter(k=>k>='2026-12-30'&&k<=key(day(0))).reduce((a,k)=>{const e=eventFor(k);return a+(quests(k)>=e[2]&&Object.values(S.log[k]).includes(1)?e[3]:0)},0);
const eventCard=()=>{const k=key(day(0)),[t,x,need,b]=eventFor(k),won=quests(k)>=need&&Object.values(S.log[k]||{}).includes(1);
 return `<div class="card" style="margin-top:12px;border-color:var(--ember)"><b>${t}</b><div>${x}</div><div class="dim">${!b?'Nothing to do but enjoy it.':won?'+'+b+' bonus embers earned':need?quests(k)+' of '+need+' done · reward '+b+' embers':'Check off anything today to collect '+b}</div></div>`};
const today=views.Today;views.Today=()=>back?today():today().replace('<h2>',()=>eventCard()+'<h2>');
const CHAPTERS=[
[0,'I. The Mark',"You wake with a burn on your palm shaped like a flame. By noon, Warden Ysolde of the Ashen Order is at your door. \"The last Kindler vanished forty nights ago,\" she says. \"The well is cold. You will not ask what he saw down there.\""],
[10,'II. The Cold Well',"The Emberwell takes your first spark and roars. In its light you find words scratched inside the rim, low where only a kneeling person would see them: DO NOT LET THEM COUNT YOUR FIRES. Above you, Ysolde is writing in a small black book."],
[30,'III. The Girl in the Ash',"A rebel of the Unlit waits by your garden wall. Her name is Sable. She does not ask you to stop feeding the well. She asks a stranger thing: \"When did you last see the Warden cast a shadow?\""],
[60,'IV. Forty Nights',"Sable leads you beneath the chapel to a cell with a fresh candle, a warm bowl and a flame-shaped burn pressed into the dust. The old Kindler did not vanish. He was here this morning. On the wall he has written your name, and the date is a year before you were born."]];
views.Story=()=>{const n=embers();return '<h1>The Hollow Crown</h1><div class="dim">'+n+' embers gathered</div>'+CHAPTERS.map(([at,t,x])=>n>=at?`<div class="card" style="margin-top:10px"><b style="color:var(--ember)">${t}</b><p>${x}</p></div>`:`<div class="card dim" style="margin-top:10px">Sealed · opens at ${at} embers</div>`).join('')};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-g]');if(!b)return;const g=b.dataset.g;
 if(g==='plant'){S.garden.push({kind:b.dataset.p,at:embers()});save()}
 else if(g==='clear'){S.garden=[];save()}
 else if(g==='off'){sky={};keep()}
 else if(g==='on'){navigator.geolocation.getCurrentPosition(p=>{sky={at:[p.coords.latitude.toFixed(1),p.coords.longitude.toFixed(1)]};keep();render();weather()},()=>alert('Location was not allowed, so the sky follows the clock only.'));return}
 render();
});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)weather()});
S.garden=S.garden||[];render();weather();
})();
