// Real weather. Loaded before game.js.
// No single source sees the whole sky, so it is read in three layers and each source counts only where it can see:
//  - weather stations (US, National Weather Service) measure low cloud with a laser that stops at 12,000 feet
//  - computer models (Open-Meteo) cover every height but are less sure of themselves, so several are averaged
//  - a national blend of models gives the overall amount, used to nudge the total
const SKY='emberkeep-sky';
let sky={};try{sky=JSON.parse(localStorage.getItem(SKY))||{}}catch(e){}
const keepSky=()=>{try{localStorage.setItem(SKY,JSON.stringify(sky))}catch(e){}};
const kindOf=c=>c==null?'clear':c>=95?'storm':(c>=71&&c<=77)||c===85||c===86?'snow':c>=51?'rain':c>=45?'fog':c>=2?'cloudy':'clear';
const hourOf=t=>+t.slice(11,13)+t.slice(14,16)/60;
const getJSON=async url=>{
 const stop=new AbortController(),t=setTimeout(()=>stop.abort(),10000);
 try{const r=await fetch(url,{cache:'no-store',signal:stop.signal});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(t)}
};
const num=x=>typeof x==='number'&&isFinite(x)?x:null,clamp01=x=>Math.max(0,Math.min(1,x));

// ---- models ----
const MODELS={ecmwf_ifs025:2,icon_seamless:1.5,gem_seamless:1};// how much each counts. The best local model counts 3
const LAYERS='cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high';
const meteo=(s,q)=>getJSON(`https://api.open-meteo.com/v1/forecast?latitude=${s.at[0]}&longitude=${s.at[1]}&${q}`);
async function localModel(s){
 const core='weather_code,cloud_cover,wind_speed_10m,precipitation',day_='&daily=sunrise,sunset&forecast_days=1&timezone=auto';
 try{return await meteo(s,`current=${core},cloud_cover_low,cloud_cover_mid,cloud_cover_high,wind_direction_10m,temperature_2m,dew_point_2m,cape,showers${day_}`)}
 catch(e){return meteo(s,`current=${core}${day_}`)}
}
const layersOf=c=>{const a=['low','mid','high'].map(k=>num(c['cloud_cover_'+k]));return a.some(x=>x==null)?null:{l:a[0]/100,m:a[1]/100,h:a[2]/100}};

// ---- stations ----
const miles=(a,b)=>{const r=Math.PI/180,x=(b[1]-a[1])*r*Math.cos((+a[0]+b[0])/2*r),y=(b[0]-a[0])*r;return Math.hypot(x,y)*3959};
// the nearest stations only change when you move
async function nearby(s){
 if(s.near)return;
 const at=s.at.map(Number),p=(await getJSON(`https://api.weather.gov/points/${at[0]},${at[1]}`)).properties;
 const list=(await getJSON(p.observationStations)).features.slice(0,5);
 s.near=list.map(f=>({id:f.properties.stationIdentifier,n:f.properties.name||'',mi:Math.round(miles(at,[f.geometry.coordinates[1],f.geometry.coordinates[0]]))}));
}
const AMOUNT={SKC:0,CLR:0,FEW:.19,SCT:.44,BKN:.75,OVC:1,VV:1};
// one station's report: cloud layers from the ground up, each {a: share of sky covered so far, b: base in metres}
function readStation(o,st,now){
 const age=(now-Date.parse(o.timestamp))/6e4;if(!(age<90))return null;
 const text=o.textDescription||'',body=String(o.rawMessage||'').split(' RMK')[0];
 let list=[...body.matchAll(/\b(FEW|SCT|BKN|OVC|VV)(\d{3})(CB|TCU)?\b/g)].map(m=>({a:AMOUNT[m[1]],b:m[2]*30.48,big:m[3]||''}));
 let clear=/\bSKC\b/.test(body)?'SKC':/\bCLR\b/.test(body)?'CLR':'';
 if(!list.length&&!clear)for(const l of o.cloudLayers||[]){
  if(l.amount==='SKC'||l.amount==='CLR')clear=l.amount;
  else if(AMOUNT[l.amount]!=null)list.push({a:AMOUNT[l.amount],b:num(l.base&&l.base.value)??1000,big:''});
 }
 if(!list.length&&!clear)return null;
 return{st,age,list,clear,text,vis:num(o.visibility&&o.visibility.value),wind:num(o.windSpeed&&o.windSpeed.value),dir:num(o.windDirection&&o.windDirection.value)};
}
async function stations(s){
 await nearby(s);
 const got=await Promise.allSettled(s.near.map(st=>getJSON(`https://api.weather.gov/stations/${st.id}/observations/latest`)));
 return got.map((g,i)=>g.status==='fulfilled'?readStation(g.value.properties||{},s.near[i],Date.now()):null).filter(x=>x&&x.st.mi<=45);
}

// ---- putting them together ----
// high cloud is thin and lets light through, so it counts for less of the total
const THIN=.65,cover=x=>1-(1-x.l)*(1-x.m)*(1-THIN*x.h);
const mean=pairs=>{const w=pairs.reduce((n,p)=>n+p[1],0);return w?pairs.reduce((n,p)=>n+p[0]*p[1],0)/w:null};
// local: Open-Meteo's best model here. others: [{l,m,h,w}]. blend: national blend total, 0 to 1. seen: station reports
function readSky({local,others=[],blend=null,seen=[],day=true}){
 const c=local||{},models=[...others],own=layersOf(c);if(own)models.push({...own,w:3});
 const weigh=(r,near)=>near*Math.exp(-r.st.mi/15)*Math.exp(-r.age/60),W=models.reduce((n,m)=>n+m.w,0)||1;
 const low=models.map(m=>[m.l,m.w/W]),mid=models.map(m=>[m.m,m.w/W]),high=models.map(m=>[m.h,m.w/W]);
 // reports say how much is covered counting up from the ground. Take what each layer adds
 for(const r of seen){
  const upTo=b=>Math.max(0,...r.list.filter(x=>x.b<b).map(x=>x.a)),adds=(a,b)=>a>=.99?null:clamp01((b-a)/(1-a));
  const l=upTo(3000),m=upTo(7500),h=upTo(1e6);
  low.push([l,weigh(r,6)]);r.low=l;
  if(r.list.some(x=>x.b>=3000&&x.b<7500)&&adds(l,m)!=null)mid.push([adds(l,m),weigh(r,1.5)]);
  else if(r.clear)mid.push([0,weigh(r,r.clear==='SKC'?3:.3)]);// a laser that says clear has seen only the bottom of the middle layer
  if(r.list.some(x=>x.b>=7500)&&adds(m,h)!=null)high.push([adds(m,h),weigh(r,3)]);
  else if(r.clear==='SKC')high.push([0,weigh(r,3)]);
 }
 if(!low.length&&num(c.cloud_cover)==null)return null;
 // without layers all there is to go on is the total
 const x=low.length?{l:mean(low),m:mean(mid)??0,h:mean(high)??0}:{l:c.cloud_cover/100,m:0,h:0};
 // weather on the ground: a station close by is believed, otherwise the model
 const close=seen.filter(r=>r.st.mi<=12).sort((a,b)=>a.st.mi-b.st.mi)[0],t=close?close.text:'';
 let code=num(c.weather_code);
 if(close)code=/thunder/i.test(t)?95:/snow|sleet|ice pellets|flurr|wintry/i.test(t)?(/shower/i.test(t)?85:73):/rain|drizzle/i.test(t)?(/shower/i.test(t)?80:/drizzle/i.test(t)?53:61):close.vis!=null?(close.vis<1600?45:0):/^fog|dense fog/i.test(t)?45:0;
 if(code==null)code=0;
 const wet=code>=51,shower=code>=80&&code<=86,storm=code>=95;
 // the national blend has the best overall record for the total, so lean toward it
 // and if a total is all the models gave, it outweighs a station that cannot see the top of the sky
 const bare=!models.length&&num(c.cloud_cover)!=null,first=cover(x),whole=blend??(bare?c.cloud_cover/100:null),share=models.length?.3:.7,want=whole==null?first:first*(1-share)+whole*share;
 if(want>first+.02){const room=(1-x.l)*(1-x.m);x.h=Math.max(x.h,Math.min(1,(1-(1-want)/room)/THIN));if(cover(x)<want-.02){const k=1-(1-want)/Math.max(.01,1-cover(x));x.m=1-(1-x.m)*(1-k)}}
 else if(want<first-.02){let a=0,b=1;for(let i=0;i<12;i++){const k=(a+b)/2;if(cover({l:x.l*k,m:x.m*k,h:x.h*k})<want)a=k;else b=k}x.l*=a;x.m*=a;x.h*=a}
 // rain and snow need something to fall out of
 if(storm)x.l=Math.max(x.l,.6);else if(shower)x.l=Math.max(x.l,.5);else if(wet)x.l=Math.max(x.l,.85);else if(code===45||code===48)x.l=Math.max(x.l,.95);
 const total=cover(x);if(code<45)code=total>=.3?3:0;
 // how far apart the sources are
 const views=models.map(m=>[cover(m),m.w/W]);if(blend!=null)views.push([blend,.5]);if(models.length)for(const r of seen)views.push([cover({l:r.low,m:x.m,h:x.h}),weigh(r,1)]);
 const mid_=mean(views)??total,apart=views.length>1?Math.sqrt(mean(views.map(([v,w])=>[(v-mid_)**2,w]))):null;
 const nearest=[...seen].sort((a,b)=>a.st.mi-b.st.mi)[0];
 // cloud base: measured if anyone did, otherwise from how dry the air is (about 125 m for each degree between air and dew point)
 const bases=seen.flatMap(r=>r.list.length&&r.list[0].b<3000?[[r.list[0].b,weigh(r,1)]]:[]),dry=num(c.temperature_2m)!=null&&num(c.dew_point_2m)!=null?(c.temperature_2m-c.dew_point_2m)*125:null;
 const base=bases.length?mean(bases):dry;
 const big=seen.filter(r=>r.st.mi<=15).flatMap(r=>r.list.map(l=>l.big));
 const wind=nearest&&nearest.st.mi<=25&&nearest.wind!=null?nearest.wind:num(c.wind_speed_10m);
 const rate=close&&wet?(/heavy/i.test(t)?4:/light|drizzle/i.test(t)?.3:1.5):num(c.precipitation);
 const types=cloudTypes(x,{code,base,day,wind:wind??8,cape:num(c.cape)??0,storm:storm||big.includes('CB'),tower:shower||big.includes('TCU'),wet:wet&&!shower&&!storm});
 const pc=v=>Math.round(v*100);
 return{code,cloud:pc(total),low:pc(x.l),mid:pc(x.m),high:pc(x.h),types,wind:wind??undefined,dir:(nearest&&nearest.st.mi<=25&&nearest.wind>5?nearest.dir:null)??num(c.wind_direction_10m),precip:rate??undefined,
  base:base==null?null:Math.round(base),measured:!!bases.length,apart:apart==null?null:pc(apart),from:nearest?nearest.st:null,sources:{st:seen.length,mo:models.length+(bare?1:0)+(blend!=null?1:0)}};
}

// ---- which cloud is it ----
const CLOUDS={
 cumulus:['Cumulus','puffy heaps with flat bottoms, the fair weather cloud'],
 tower:['Towering cumulus','tall piled-up heaps that bring showers'],
 cb:['Cumulonimbus','thunderclouds, flattened at the top like an anvil'],
 strato:['Stratocumulus','low lumpy rolls with a little sky between them'],
 stratus:['Stratus','a flat grey sheet, low enough to feel like a ceiling'],
 nimbo:['Nimbostratus','a thick dark layer with steady rain or snow in it'],
 altocu:['Altocumulus','rows of small puffs, like fish scales'],
 altost:['Altostratus','a smooth grey veil, with the sun pale behind it'],
 cirrus:['Cirrus','thin white wisps of ice, very high up'],
 cirrost:['Cirrostratus','a milky veil of ice that can put a ring round the sun or moon']};
function cloudTypes(x,o){
 const out=[],low=x.l,add=(id,at,n)=>out.push({id,at,n:Math.round(n*100)});
 // what a solid layer hides from the ground is left out
 if(x.h>=.08&&low<.9&&x.m<.9)add(x.h>=.65?'cirrost':'cirrus','high',x.h);
 const thick=o.wet&&low+x.m>=.9;
 if(x.m>=.08&&!thick&&low<.9)add(x.m>=.7?'altost':'altocu','mid',x.m);
 const b=o.base??900;
 if(o.storm)add('cb','low',Math.max(low,.4));
 else if(o.tower)add('tower','low',Math.max(low,.3));
 else if(thick)add('nimbo','low',Math.max(low,.85));
 else if(low>=.08)add(
  low>=.85?(b<600&&o.wind<25?'stratus':'strato'):
  low>=.45?(o.day&&o.cape>=300&&b>=700?'cumulus':b<250?'stratus':'strato'):
  b<200?'stratus':o.day?'cumulus':'strato','low',low);
 return out;
}

// ---- keeping it fresh ----
let skyBusy=false;
const dayNow=s=>{const at=s.at.map(Number);return skyPos(Date.now(),at[0],at[1],'sun').alt>3};
async function weather(force){
 const s=sky;
 if(!s.at||skyBusy||!navigator.onLine||(!force&&s.types&&Date.now()-(s.time||0)<6e5))return;
 skyBusy=true;
 try{
  const ok=p=>p.then(v=>v,()=>null);
  const [main,seen,blend,aloft,...rest]=await Promise.all([
   ok(localModel(s)),ok(stations(s)),
   ok(meteo(s,'current=cloud_cover&models=ncep_nbm_conus')),
   ok(meteo(s,'current=wind_speed_500hPa,wind_direction_500hPa,wind_speed_300hPa,wind_direction_300hPa')),
   ...Object.keys(MODELS).map(m=>ok(meteo(s,`current=${LAYERS}&models=${m}`)))]);
  if(!main&&!(seen&&seen.length))return;
  const others=rest.map((r,i)=>{const l=r&&r.current&&layersOf(r.current);return l&&{...l,w:Object.values(MODELS)[i]}}).filter(Boolean);
  const nb=blend&&blend.current?num(blend.current.cloud_cover):null;
  const got=readSky({local:main&&main.current,others,blend:nb==null?null:nb/100,seen:seen||[],day:dayNow(s)});
  // turned off or moved while we were asking
  if(!got||s!==sky)return;
  if(main&&main.daily){got.rise=hourOf(main.daily.sunrise[0]);got.set=hourOf(main.daily.sunset[0])}
  const a=aloft&&aloft.current||{};
  got.up=[[num(a.wind_speed_500hPa),num(a.wind_direction_500hPa)],[num(a.wind_speed_300hPa),num(a.wind_direction_300hPa)]];
  Object.assign(sky,got,{time:Date.now()});delete sky.station;delete sky.hourly;
  keepSky();if(tab==='town'&&!document.body.classList.contains('fullmap'))render();
 }finally{skyBusy=false}
}
function locate(){
 navigator.geolocation.getCurrentPosition(
  p=>{const at=[p.coords.latitude.toFixed(2),p.coords.longitude.toFixed(2)];
   sky=sky.at&&sky.at.join()===at.join()?{...sky}:{at};keepSky();skyBusy=false;render();weather(true)},
  ()=>tell(sky.at?'Could not get your location, so the sky stays where it was.':'Location was not allowed, so the sky follows the clock only.'),
  {maximumAge:6e4,timeout:15000});
}

// ---- what the town draws ----
// with no location it is a fair day with a few clouds
function skyNow(){
 const w={kind:kindOf(sky.code),cloud:sky.cloud??25,wind:sky.wind??8,dir:sky.dir??270,precip:sky.precip??1,up:sky.up||[]};
 w.types=sky.types||cloudTypes({l:w.cloud/100,m:0,h:0},{day:true,wind:w.wind,cape:0,wet:w.kind==='rain'||w.kind==='snow',storm:w.kind==='storm'});
 // how much of the sky is solid enough to turn the light grey
 w.solid=sky.low==null?w.cloud:Math.round(100*(1-(1-sky.low/100)*(1-.85*sky.mid/100)));
 if(w.kind==='storm'||w.kind==='rain'||w.kind==='snow')w.solid=Math.max(w.solid,w.types.some(t=>t.id==='tower')?60:85);
 return w;
}

// ---- the card ----
const skyAge=()=>{const m=Math.floor((Date.now()-sky.time)/6e4);return m<1?'Updated just now':m<60?'Updated '+m+' min ago':'Updated over '+Math.floor(m/60)+' h ago'};
const skyFrom=()=>sky.from?`${esc(sky.from.n||sky.from.id)} (${esc(sky.from.id)}), ${sky.from.mi<1?'under a mile':sky.from.mi+' mi'} away`:'none with a recent reading';
const skyWord=k=>k==='clear'||k==='cloudy'?(sky.cloud==null?(k==='clear'?'Clear':'Cloudy'):sky.cloud<12?'Clear':sky.cloud<30?'Mostly clear':sky.cloud<65?'Partly cloudy':sky.cloud<88?'Mostly cloudy':'Cloudy'):{fog:'Fog',rain:'Rain',snow:'Snow',storm:'Storm'}[k];
const WHERE={low:'Low',mid:'Middle',high:'High'};
function skyCard(){
 if(!sky.at)return `<div class="card row" style="margin-top:10px"><span class="grow">Match your real sky<div class="dim">Real weather, real clouds and exact sun and moon. Sends your approximate location to Open-Meteo and the US National Weather Service.</div></span><button data-g="skyon">Turn on</button></div>`;
 const k=kindOf(sky.code),types=sky.types||[],names=joinNames(types.slice().reverse().map(t=>CLOUDS[t.id][0]));
 const more=sky.types?fold('sky','Your clouds',`${types.length?types.slice().reverse().map(t=>`<p><b>${CLOUDS[t.id][0]}</b><br>${WHERE[t.at]} cloud, covering about ${t.n}% of the sky: ${CLOUDS[t.id][1]}.</p>`).join(''):'<p>Nothing worth naming up there right now.</p>'}
  <div class="dim">${sky.base!=null&&types.some(t=>t.at==='low')?`Lowest cloud: about ${(Math.round(sky.base*3.281/100)*100).toLocaleString()} feet up, ${sky.measured?'measured':'estimated'}.<br>`:''}
  Nearest station: ${skyFrom()}.<br>Worked out from ${sky.sources.st} station${sky.sources.st===1?'':'s'} and ${sky.sources.mo} forecast model${sky.sources.mo===1?'':'s'}.${sky.apart==null?'':sky.apart<12?' They agree closely.':sky.apart<25?' They roughly agree.':' They disagree a lot right now, so this is a best guess.'}</div>`):'';
 return `<div class="card row" style="margin-top:10px"><span class="grow">${sky.code==null?'Waiting for your sky':skyWord(k)+(sky.cloud!=null?' · '+sky.cloud+'% cloud':'')}<div class="dim">${names?names+'<br>':''}${sky.time?skyAge():'Updates when online'}</div></span><button data-g="skyon">Update</button><button data-g="skyoff">Turn off</button></div>${more}`;
}
