/* Rajasthan Historical Tour Jaipur — shared script for every page */
{
document.documentElement.classList.add('html-js');
const B=document.body.dataset.base||'', PAGE=document.body.dataset.page||'';
const OWNER='917878183643', OWNER_TXT='78781 83643', BRAND='Rajasthan Historical Tour';
/* SMS gateway: put your own backend URL here (e.g. a small server using MSG91 / Fast2SMS).
   The page POSTs {to, message, owner, ownerMessage}; your server sends the SMS. Never put an SMS API key in this file. */
const SMS_ENDPOINT='';
/* FLEET & RATES — every vehicle comes with our own driver (no self-drive). rate = ₹/km, minKm = minimum running km billed per day,
   driverPerDay = driver bata (allowance) per day. All rates are estimates —
   final fare, toll, permit & night charges are confirmed by us on call. */
const quote=(c,km,days)=>{
 if(c.hr){const n=Math.max(1,Math.ceil(km||2));return{m:'hr',price:c.hr,n,rent:c.hr*n,driverAllow:0,total:c.hr*n,name:'Per hour · with driver',unit:'hour'}}
 days=Math.max(1,Math.round(days)||1);
 const minTotal=(c.minKm||250)*days,kmTotal=Math.max(Math.round(km)||0,minTotal),rent=kmTotal*c.rate,driverAllow=(c.driverPerDay||0)*days,total=rent+driverAllow;
 return{m:'km',price:c.rate,n:kmTotal,days,rent,driverAllow,total,name:`${days} day${days>1?'s':''} · with driver`,unit:'km'};
};
const CARS=[
 {id:'sedan',n:'Sedan (Dzire / Etios)',cat:'Sedan',seats:4,bags:2,fuel:'Diesel / Petrol',tr:'Manual',rate:12,cngRate:11,minKm:300,driverPerDay:300,tag:'Budget pick',d:'A comfortable sedan with a roomy boot — the practical choice for city transfers, airport runs and short outstation trips, with our own driver.',f:['Driver included','Air conditioning','Power steering & windows','Music system','Comfortable for 4','CNG option available']},
 {id:'suv',n:'Ertiga',cat:'SUV',seats:7,bags:3,fuel:'Diesel',tr:'Manual',rate:15,minKm:300,driverPerDay:400,tag:'Family favourite',d:'A spacious 7-seater with extra legroom and boot space — ideal for families and small groups on multi-day outstation tours.',f:['Driver included','7 comfortable seats','Air conditioning','Good luggage space','Music system','Smooth highway ride']},
 {id:'innova-crysta',n:'Innova Crysta',cat:'SUV',seats:7,bags:4,fuel:'Diesel',tr:'Manual',rate:18,minKm:300,driverPerDay:450,tag:'Premium 7-seater',d:'Our premium 7-seater — extra cabin space, a smoother ride and more boot room, for families and small groups who want a bit more comfort on outstation trips.',f:['Driver included','7 plush seats','Air conditioning','Extra luggage space','Music system','Smoothest highway ride']},
 {id:'innova-hycross',n:'Innova Hycross',cat:'SUV',seats:7,bags:4,fuel:'Petrol Hybrid',tr:'Automatic',rate:20,minKm:300,driverPerDay:460,tag:'Latest model',d:'The newest Innova — a petrol-hybrid 7-seater with a smoother, quieter ride, extra cabin refinement and better mileage, for families who want the latest option.',f:['Driver included','7 plush seats','Petrol-hybrid engine','Air conditioning','Extra luggage space','Smooth, quiet ride']},
 {id:'tempo-12',n:'Tempo Traveller (12 Seater)',cat:'Tempo Traveller',seats:12,bags:8,fuel:'Diesel',tr:'Manual',rate:24,minKm:250,driverPerDay:500,tag:'Small group tours',d:'A 12-seater Tempo Traveller with pushback seats and ample luggage room — built for small group tours and corporate outings.',f:['Driver included','Pushback reclining seats','Air conditioning','Large luggage boot','Reading lights','Charging points']},
 {id:'tempo-17',n:'Tempo Traveller (17 Seater)',cat:'Tempo Traveller',seats:17,bags:12,fuel:'Diesel',tr:'Manual',rate:27,minKm:250,driverPerDay:500,tag:'Mid-size groups',d:'A 17-seater Tempo Traveller for mid-size groups — comfortable seating with enough room to stretch out on long routes.',f:['Driver included','Pushback reclining seats','Air conditioning','Large luggage boot','Reading lights','Charging points']},
 {id:'tempo-26',n:'Tempo Traveller (26 Seater)',cat:'Tempo Traveller',seats:26,bags:18,fuel:'Diesel',tr:'Manual',rate:30,minKm:250,driverPerDay:600,tag:'Large groups',d:'A 26-seater Tempo Traveller for bigger groups — family functions, school trips and large tour groups travelling together.',f:['Driver included','Pushback reclining seats','Air conditioning','Extra-large luggage space','Reading lights','Charging points']},
 {id:'mini-bus-32',n:'Mini Bus (32 Seater)',cat:'Mini Bus',seats:32,bags:20,fuel:'Diesel',tr:'Manual',rate:40,minKm:250,driverPerDay:700,tag:'Group tours',d:'A 32-seater mini bus for bigger tour groups, office outings and wedding parties travelling together across Rajasthan and beyond.',f:['Driver included','Air conditioning','Comfortable high-back seats','Large luggage hold','PA system available']},
 {id:'luxury-bus-52',n:'Luxury Bus (52 Seater)',cat:'Luxury Bus',seats:52,bags:30,fuel:'Diesel',tr:'Manual',rate:65,minKm:250,driverPerDay:800,tag:'Big groups & schools',d:'A 52-seater luxury bus for large groups — school trips, corporate events and big family functions needing one vehicle for everyone.',f:['Driver included','Air conditioning','Pushback seats','Large luggage hold','PA system available']},
 {id:'volvo-bus-washroom',n:'Volvo Bus (Attached Washroom)',cat:'Luxury Bus',seats:45,bags:28,fuel:'Diesel',tr:'Automatic',rate:120,minKm:250,driverPerDay:900,tag:'Premium · Onboard washroom',d:'Our top-of-the-line Volvo coach with an attached washroom onboard — pushback seats, extra legroom and a smoother ride for long-distance group travel without a stop needed for the washroom.',f:['Driver included','Attached onboard washroom','Air conditioning','Pushback reclining seats','Extra legroom','PA system available']},
];
const CATS=['All','Sedan','SUV','Tempo Traveller','Mini Bus','Luxury Bus'];
const minD=c=>c.hr?c.hr:Math.round((c.minKm||250)*c.rate+(c.driverPerDay||0)), priceTxt=c=>c.hr?`${inr(c.hr)}/hour`:`${inr(c.rate)}/km${c.cngRate?` (CNG ${inr(c.cngRate)}/km)`:''}`;
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const byId=id=>CARS.find(c=>c.id===id);
/* checked, model-exact photos -- tried before the Wikipedia lead photo */
const WM={'suv':['Suzuki Ertiga NC FL 1.5 GLX Hybrid Snow White Pearl.jpg'],'innova-crysta':['Toyota Innova Crysta 2.4 Z front right.jpg','Toyota Innova Crysta 2.4 Z side.jpg','Toyota Innova Crysta 2.4 Z rear left.jpg']};
const wmName=f=>encodeURIComponent(f.replace(/ /g,'_'));
const wmURL=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+wmName(f)+'?width=960';
const wmPage=f=>'https://commons.wikimedia.org/wiki/File:'+wmName(f);
/* ---------- real photos ----------
   Order for every picture: 1) your own file in images/ (cars: images/<car-id>.jpg, places: images/places/<place-id>.jpg)
   2) the lead photo of the matching Wikipedia article (free licence, credited on credits.html)  3) extra Wikimedia Commons photos.
   If none can load (e.g. offline), a plain coloured box with the name is shown. */
const WIKI={'sedan':'Maruti Suzuki Dzire','suv':'Suzuki Ertiga','innova-hycross':'Toyota Innova Hycross','tempo-12':'Force Traveller','tempo-17':'Force Traveller','tempo-26':'Force Traveller','mini-bus-32':'Tata Starbus','luxury-bus-52':'Volvo B9R','volvo-bus-washroom':'Volvo B11R'};
const PLACES={jaipur:'Jaipur','amer':'Amer Fort','old-city':'Hawa Mahal','nahargarh':'Nahargarh Fort','khatu-shyam':'Khatu Shyam Temple','pushkar':'Pushkar Lake','ranthambore':'Ranthambore National Park','salasar':'Salasar Balaji Temple','agra':'Taj Mahal','delhi':'India Gate','chittorgarh':'Chittor Fort','jodhpur':'Mehrangarh','udaipur':'Lake Pichola','mount-abu':'Nakki Lake','jaisalmer':'Jaisalmer Fort','city-palace':'City Palace, Jaipur','desert':'Thar Desert',
 /* ---- all-India destinations ---- */
 'amritsar':'Golden Temple','rishikesh':'Rishikesh','shimla':'Shimla','manali':'Manali, Himachal Pradesh','leh':'Leh','varanasi':'Varanasi',
 'khajuraho':'Khajuraho Group of Monuments','sanchi':'Sanchi',
 'mumbai':'Gateway of India','goa':'Goa','ajanta':'Ajanta Caves','ellora':'Ellora Caves',
 'hampi':'Hampi','mysore':'Mysore Palace','madurai':'Meenakshi Amman Temple','kerala':'Kerala backwaters',
 'kolkata':'Victoria Memorial, Kolkata','darjeeling':'Darjeeling','konark':'Konark Sun Temple','puri':'Puri, Odisha','andaman':'Andaman Islands',
 'kedarnath':'Kedarnath Temple','srinagar':'Dal Lake'};
/* ---- region grouping for the destinations page + India map ---- */
const REGIONS={raj:'Rajasthan',north:'North India',central:'Central India',west:'West India',south:'South India',east:'East India & Islands'};
const REGION_COLOR={raj:'#fca311',north:'#1e325c',central:'#16a34a',west:'#0ea5e9',south:'#db2777',east:'#7c3aed'};
const PLACE_REGION={amer:'raj','old-city':'raj',nahargarh:'raj','khatu-shyam':'raj',pushkar:'raj',ranthambore:'raj',salasar:'raj',chittorgarh:'raj',jodhpur:'raj',udaipur:'raj','mount-abu':'raj',jaisalmer:'raj',
 agra:'north',delhi:'north',amritsar:'north',rishikesh:'north',shimla:'north',manali:'north',leh:'north',varanasi:'north',
 khajuraho:'central',sanchi:'central',
 mumbai:'west',goa:'west',ajanta:'west',ellora:'west',
 hampi:'south',mysore:'south',madurai:'south',kerala:'south',
 kolkata:'east',darjeeling:'east',konark:'east',puri:'east',andaman:'east'};
/* destinations we can drive to ourselves (own car + driver) — everything else is sold as a fly-in tour package */
const DRIVABLE=new Set(['amer','old-city','nahargarh','khatu-shyam','pushkar','ranthambore','salasar','chittorgarh','jodhpur','udaipur','mount-abu','jaisalmer','agra','delhi','amritsar','rishikesh','shimla','manali']);
/* short, original one-line description + approx road distance (km, one way from Jaipur) for every destination card */
const DEST_INFO={
 amer:{d:'Hilltop forts with grand palaces, mirror work and sunrise views over Maota Lake.',tag:'Sheesh Mahal · Jaigarh Fort · Panna Meena ka Kund',km:0,best:['sedan','suv']},
 'old-city':{d:"The Pink City's heart — the Palace of Winds, City Palace, Jantar Mantar and colourful bazaars.",tag:'Hawa Mahal · City Palace · Johari Bazaar',km:0,best:['sedan','suv']},
 nahargarh:{d:'A winding drive up the Aravalli hills to the best sunset view over Jaipur.',tag:'Sunset point · Madhavendra Bhawan · City lights',km:0,best:['sedan','suv']},
 'khatu-shyam':{d:'A favourite pilgrimage drive from Jaipur — busy on Ekadashi and during the Phalgun mela.',tag:'Shyam Mandir · Shyam Kund',km:80,best:['suv','tempo-12']},
 pushkar:{d:'Ajmer Sharif Dargah and holy Pushkar Lake with its ghats and Brahma Temple.',tag:'Ajmer Sharif · Pushkar Lake · Brahma Temple',km:145,best:['suv','tempo-12']},
 ranthambore:{d:"Tiger safaris, an ancient hill fort and lakes inside one of India's best-known tiger reserves.",tag:'Tiger safari · Ranthambore Fort · Padam Talao',km:160,best:['suv','tempo-12']},
 salasar:{d:'Famous Hanuman temple — an easy same-day pilgrimage by car from Jaipur.',tag:'Salasar Balaji Temple · Anjani Mata Temple',km:170,best:['suv','tempo-12']},
 chittorgarh:{d:"One of India's largest forts, full of stories of Rajput courage.",tag:'Vijay Stambh · Rani Padmini Palace',km:310,best:['tempo-12','tempo-17']},
 jodhpur:{d:'Mighty Mehrangarh Fort towering over a sea of blue houses.',tag:'Mehrangarh · Umaid Bhawan · Clock Tower',km:335,best:['tempo-12','tempo-17']},
 udaipur:{d:"Lake Pichola, the City Palace and sunset boat rides in Rajasthan's most romantic city.",tag:'Lake Pichola · City Palace · Sajjangarh',km:395,best:['tempo-12','tempo-17']},
 'mount-abu':{d:"Rajasthan's only hill station — Nakki Lake, Dilwara temples and cool evenings.",tag:'Nakki Lake · Dilwara Temples · Guru Shikhar',km:500,best:['tempo-12','tempo-17']},
 jaisalmer:{d:'Golden fort, carved havelis and a night under the stars at the Sam sand dunes.',tag:'Sonar Qila · Patwon ki Haveli · Sam dunes',km:560,best:['tempo-12','tempo-17']},
 agra:{d:'A day trip to the Taj Mahal and Agra Fort, with Fatehpur Sikri on the way.',tag:'Taj Mahal · Agra Fort · Fatehpur Sikri',km:240,best:['suv','tempo-12']},
 delhi:{d:'India Gate, Red Fort, Qutub Minar and great food — a smooth expressway drive.',tag:'India Gate · Red Fort · Qutub Minar',km:280,best:['suv','tempo-12']},
 amritsar:{d:'The glowing Golden Temple and the evening Wagah Border ceremony — a deeply moving road trip.',tag:'Golden Temple · Jallianwala Bagh · Wagah Border',km:650,best:['tempo-12','tempo-17']},
 rishikesh:{d:'Ganga aarti at the ghats, Haridwar temples and the Himalayan foothills.',tag:'Triveni Ghat · Laxman Jhula · Haridwar',km:480,best:['tempo-12','tempo-17']},
 shimla:{d:'Colonial hill station — Mall Road, toy train views and pine-covered ridges.',tag:'Mall Road · Ridge · Jakhu Temple',km:570,best:['tempo-12','tempo-17']},
 manali:{d:'Snow-capped peaks, apple orchards and the Beas river — a classic Himalayan road trip.',tag:'Solang Valley · Hadimba Temple · Old Manali',km:670,best:['tempo-12','tempo-17']},
 leh:{d:'High-altitude desert, monasteries and some of the highest motorable passes on earth.',tag:'Pangong Lake · Khardung La · Leh Palace',km:1020,best:['innova-crysta']},
 varanasi:{d:'The ghats of the Ganga at dawn and the Ganga aarti by night — India at its most timeless.',tag:'Dashashwamedh Ghat · Kashi Vishwanath · Sarnath',km:900,best:[]},
 khajuraho:{d:'World-famous temple carvings, a UNESCO World Heritage Site in the heart of India.',tag:'Western Group of Temples · UNESCO site',km:520,best:[]},
 sanchi:{d:'The great Buddhist stupa built by Emperor Ashoka, one of the oldest stone structures in India.',tag:'Great Stupa · Ashokan pillar',km:600,best:[]},
 mumbai:{d:'Gateway of India, Marine Drive and Bollywood energy on the Arabian Sea coast.',tag:'Gateway of India · Marine Drive · Elephanta Caves',km:0,best:[]},
 goa:{d:'Golden beaches, Portuguese churches and the most relaxed coastline in India.',tag:'Baga Beach · Old Goa churches · Fort Aguada',km:0,best:[]},
 ajanta:{d:'Ancient Buddhist cave paintings and sculptures carved into a horseshoe gorge.',tag:'Rock-cut caves · UNESCO site',km:0,best:[]},
 ellora:{d:'Hindu, Buddhist and Jain cave temples side by side, led by the giant Kailasa temple.',tag:'Kailasa Temple · Rock-cut caves',km:0,best:[]},
 hampi:{d:'Boulder-strewn ruins of the once-mighty Vijayanagara Empire.',tag:'Virupaksha Temple · Stone Chariot · Hampi Bazaar',km:0,best:[]},
 mysore:{d:'A magnificent royal palace, famous for its lights during Dasara.',tag:'Mysore Palace · Chamundi Hills',km:0,best:[]},
 madurai:{d:'Towering temple gopurams and one of South India\u2019s most sacred temple towns.',tag:'Meenakshi Temple · Thirumalai Nayakkar Palace',km:0,best:[]},
 kerala:{d:'Houseboats drifting through palm-lined canals and calm backwaters.',tag:'Alleppey houseboats · Kumarakom',km:0,best:[]},
 kolkata:{d:'Colonial grandeur, trams and the cultural capital of eastern India.',tag:'Victoria Memorial · Howrah Bridge',km:0,best:[]},
 darjeeling:{d:'Tea gardens, the toy train and sunrise views of the Kanchenjunga range.',tag:'Tiger Hill · Toy Train · Tea gardens',km:0,best:[]},
 konark:{d:'The 13th-century Sun Temple, built as a giant stone chariot facing the sea.',tag:'Sun Temple · UNESCO site',km:0,best:[]},
 puri:{d:'The sacred Jagannath Temple and a wide, lively beach on the Bay of Bengal.',tag:'Jagannath Temple · Puri Beach',km:0,best:[]},
 andaman:{d:'Turquoise water, coral reefs and some of India\u2019s best beaches, out in the Bay of Bengal.',tag:'Radhanagar Beach · Cellular Jail · Scuba diving',km:0,best:[]},
};
/* India map pin positions, pre-projected (Web Mercator) onto the OSM embed bbox 68,6,98,36 */
const MAP_PINS=[
 {"id": "amer", "n": "Amer Fort", "x": 28.2, "y": 37.7},
 {"id": "old-city", "n": "Jaipur", "x": 28.1, "y": 37.9, "m": 1, "s": "l"},
 {"id": "nahargarh", "n": "Nahargarh", "x": 28.0, "y": 37.9},
 {"id": "khatu-shyam", "n": "Khatu Shyam Ji", "x": 27.0, "y": 35.7},
 {"id": "pushkar", "n": "Ajmer & Pushkar", "x": 24.0, "y": 39.3},
 {"id": "ranthambore", "n": "Ranthambore", "x": 30.2, "y": 40.7},
 {"id": "salasar", "n": "Salasar Balaji", "x": 25.1, "y": 34.8},
 {"id": "chittorgarh", "n": "Chittorgarh", "x": 24.3, "y": 44.2},
 {"id": "jodhpur", "n": "Jodhpur", "x": 19.2, "y": 39.9, "m": 1, "s": "l"},
 {"id": "udaipur", "n": "Udaipur", "x": 21.3, "y": 45.1, "m": 1, "s": "b"},
 {"id": "mount-abu", "n": "Mount Abu", "x": 18.2, "y": 45.1},
 {"id": "jaisalmer", "n": "Jaisalmer", "x": 12.5, "y": 37.9, "m": 1, "s": "t"},
 {"id": "agra", "n": "Agra", "x": 35.1, "y": 37.1, "m": 1},
 {"id": "delhi", "n": "Delhi", "x": 32.5, "y": 32.6, "m": 1},
 {"id": "amritsar", "n": "Amritsar", "x": 25.1, "y": 22.9, "m": 1, "s": "l"},
 {"id": "shimla", "n": "Shimla", "x": 32.3, "y": 24.6},
 {"id": "manali", "n": "Manali", "x": 32.4, "y": 20.9, "m": 1},
 {"id": "leh", "n": "Leh-Ladakh", "x": 33.6, "y": 14.5, "m": 1},
 {"id": "rishikesh", "n": "Rishikesh", "x": 35.8, "y": 27.9, "m": 1},
 {"id": "varanasi", "n": "Varanasi", "x": 50.7, "y": 42.9, "m": 1},
 {"id": "khajuraho", "n": "Khajuraho", "x": 41.0, "y": 44.4, "m": 1, "s": "l"},
 {"id": "sanchi", "n": "Sanchi", "x": 34.1, "y": 48.5, "m": 1},
 {"id": "mumbai", "n": "Mumbai", "x": 18.6, "y": 62.1, "m": 1, "s": "l"},
 {"id": "goa", "n": "Goa", "x": 21.8, "y": 72.1, "m": 1, "s": "l"},
 {"id": "hampi", "n": "Hampi", "x": 30.1, "y": 72.6, "m": 1},
 {"id": "mysore", "n": "Mysore", "x": 30.7, "y": 81.3, "m": 1},
 {"id": "madurai", "n": "Madurai", "x": 35.3, "y": 88.1, "m": 1},
 {"id": "kerala", "n": "Kerala", "x": 29.7, "y": 89.2, "m": 1, "s": "l"},
 {"id": "kolkata", "n": "Kolkata", "x": 67.7, "y": 51.3, "m": 1},
 {"id": "darjeeling", "n": "Darjeeling", "x": 67.4, "y": 37.6, "m": 1},
 {"id": "konark", "n": "Konark", "x": 60.6, "y": 59.3},
 {"id": "andaman", "n": "Andaman", "x": 81.5, "y": 83.2, "m": 1, "s": "l"},
 {"id": "ajanta", "n": "Ajanta Caves", "x": 27.7, "y": 57.3},
 {"id": "ellora", "n": "Ellora Caves", "x": 26.0, "y": 58.9, "m": 1, "s": "l"},
 {"id": "puri", "n": "Puri", "x": 59.7, "y": 59.5, "m": 1}
];
const keyTitles=k=>{const [t,id]=k.split(':');const v=t==='car'?WIKI[id]:PLACES[id];return v?(Array.isArray(v)?v:[v]):[]};
function probe(u){return new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth>40);im.onerror=()=>r(false);im.src=u})}
async function wikiLoad(){
 const titles=[...new Set([...Object.values(WIKI),...Object.values(PLACES)].flat())];
 const cache=store.get('rajasthan-historical-tour_wiki_v2',null);
 // only a title that previously resolved to a real image counts as "cached" -- a title with no
 // image yet is retried on the next visit instead of being stuck on a stale miss for days.
 if(cache&&Date.now()-cache.t<3*864e5&&titles.every(t=>t in cache.m))return cache.m;
 const m={};let ok=false;
 for(let i=0;i<titles.length;i+=45){const part=titles.slice(i,i+45);
  try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=1600&pilimit=50&titles='+encodeURIComponent(part.join('|')));
   const j=await r.json(),q=j.query||{},fwd={},byT={};ok=true;
   (q.normalized||[]).forEach(n=>fwd[n.from]=n.to);(q.redirects||[]).forEach(n=>fwd[n.from]=n.to);
   Object.values(q.pages||{}).forEach(p=>{if(p.thumbnail)byT[p.title]={s:p.thumbnail.source,f:p.pageimage}});
   part.forEach(t=>{let x=t,g=0;while(fwd[x]&&g++<4)x=fwd[x];if(byT[x])m[t]=byT[x]});
  }catch(e){}
 }
 if(ok)store.set('rajasthan-historical-tour_wiki_v2',{t:Date.now(),m:{...(cache&&cache.m||{}),...m}});
 return {...(cache&&cache.m||{}),...m};
}
let WP=null;const RES={};
function resolve(k){
 if(RES[k])return RES[k];
 return RES[k]=(async()=>{
  const [t,id]=k.split(':');
  const local=`${B}images/${t==='car'?'':'places/'}${id}.jpg`;
  if(await probe(local))return{s:local};
  if(t==='car')for(const f of (WM[id]||[])){const u=wmURL(f);if(await probe(u))return{s:u,f}}
  WP=WP||wikiLoad();const m=await WP;
  for(const title of keyTitles(k)){
   let w=m[title];
   if(!w){
    /* per-title REST summary lookup -- a different Wikipedia endpoint from the bulk
       pageimages query above; not batched, so it sometimes finds a lead image the
       bulk query missed for a particular article. */
    try{const r=await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title.replace(/ /g,'_')));
     const j=await r.json();
     if(j&&j.thumbnail&&j.thumbnail.source)w={s:j.thumbnail.source};
    }catch(e){}
   }
   if(w&&await probe(w.s))return w;
  }
  return null})();
}
const ph=(k,label,cls)=>`<div class="pimg ${cls||''}" data-photo="${k}" data-alt="${esc(label)}"><span>${esc(label)}</span></div>`;
/* Always-available local silhouette icons -- no network needed, so a vehicle/place
   never shows a blank box even if the live Wikipedia photo fetch above can't run
   (e.g. opened as a local file, or no internet reaching Wikipedia). */
const CAT_ICON={
 'Sedan':'<svg viewBox="0 0 270 190"><ellipse cx="135" cy="145" rx="95" ry="10" fill="#000" opacity=".28"/><g transform="translate(35,55)" fill="#fca311"><path d="M0 70 Q0 55 15 55 L35 55 L55 20 Q65 8 85 8 L150 8 Q172 8 182 22 L200 55 L220 55 Q235 55 235 70 L235 85 L0 85 Z"/><path d="M60 55 L75 22 L148 22 L170 55 Z" fill="#13203b"/></g><circle cx="95" cy="143" r="20" fill="#13203b" stroke="#fca311" stroke-width="6"/><circle cx="215" cy="143" r="20" fill="#13203b" stroke="#fca311" stroke-width="6"/></svg>',
 'SUV':'<svg viewBox="0 0 270 190"><ellipse cx="135" cy="150" rx="100" ry="10" fill="#000" opacity=".28"/><g transform="translate(25,40)" fill="#fca311"><path d="M0 90 Q0 75 15 75 L25 75 L35 25 Q40 12 58 12 L178 12 Q196 12 206 28 L222 75 L230 75 Q245 75 245 90 L245 100 L0 100 Z"/><path d="M42 75 L50 25 L95 25 L95 75 Z M105 75 L105 25 L150 25 L158 75 Z" fill="#13203b"/></g><circle cx="95" cy="158" r="21" fill="#13203b" stroke="#fca311" stroke-width="6"/><circle cx="215" cy="158" r="21" fill="#13203b" stroke="#fca311" stroke-width="6"/></svg>',
 'Tempo Traveller':'<svg viewBox="0 0 270 190"><ellipse cx="135" cy="152" rx="105" ry="10" fill="#000" opacity=".28"/><g transform="translate(20,35)" fill="#fca311"><path d="M0 95 L0 40 Q0 20 22 20 L205 20 Q230 20 230 44 L230 95 L245 95 Q250 95 250 103 L250 108 L0 108 Z"/><path d="M50 20 L50 95 L95 95 L95 20 Z M115 20 L115 95 L160 95 L160 20 Z M180 20 L180 95 L210 95 L210 44 Q210 20 190 20 Z" fill="#13203b"/></g><circle cx="80" cy="160" r="20" fill="#13203b" stroke="#fca311" stroke-width="6"/><circle cx="220" cy="160" r="20" fill="#13203b" stroke="#fca311" stroke-width="6"/></svg>',
 'Mini Bus':'<svg viewBox="0 0 270 190"><ellipse cx="135" cy="152" rx="110" ry="10" fill="#000" opacity=".28"/><g transform="translate(15,30)" fill="#fca311"><path d="M0 100 L0 35 Q0 15 24 15 L216 15 Q240 15 240 38 L240 100 L255 100 Q260 100 260 108 L260 112 L0 112 Z"/><path d="M30 15 L30 100 L62 100 L62 15 Z M80 15 L80 100 L112 100 L112 15 Z M130 15 L130 100 L162 100 L162 15 Z M180 15 L180 100 L212 100 L212 15 Z" fill="#13203b"/></g><circle cx="75" cy="164" r="20" fill="#13203b" stroke="#fca311" stroke-width="6"/><circle cx="225" cy="164" r="20" fill="#13203b" stroke="#fca311" stroke-width="6"/></svg>'};
CAT_ICON['Luxury Bus']=CAT_ICON['Mini Bus'];
const PLACE_ICON='<svg viewBox="0 0 270 190"><circle cx="205" cy="55" r="30" fill="#fca311" opacity=".9"/><path d="M0 150 Q60 130 135 148 T270 140 V190 H0 Z" fill="#17244a"/><g fill="#0d1526"><path d="M70 150 L70 95 Q70 72 92 72 L178 72 Q200 72 200 95 L200 150 Z"/><path d="M92 72 q0 -22 16 -22 q16 0 16 22 Z"/><path d="M128 72 q0 -22 16 -22 q16 0 16 22 Z"/><path d="M164 72 q0 -22 16 -22 q16 0 16 22 Z"/></g><g fill="#fca311"><circle cx="108" cy="100" r="3"/><circle cx="135" cy="100" r="3"/><circle cx="162" cy="100" r="3"/><circle cx="100" cy="122" r="3"/><circle cx="127" cy="122" r="3"/><circle cx="154" cy="122" r="3"/><circle cx="181" cy="122" r="3"/></g></svg>';
function catIcon(k){const [t,id]=k.split(':');if(t==='car'){const c=CARS.find(x=>x.id===id);return (c&&CAT_ICON[c.cat])||CAT_ICON.Sedan}return PLACE_ICON}
function fill(root){(root||document).querySelectorAll('[data-photo]:not([data-f])').forEach(el=>{el.dataset.f=1;const done=()=>{el.classList.add('none');el.insertAdjacentHTML('beforeend',catIcon(el.dataset.photo))};resolve(el.dataset.photo).then(r=>{if(!r){done();return}
 const im=new Image();im.alt=el.dataset.alt||'';im.decoding='async';im.onload=()=>{el.classList.add('has');im.classList.add('on')};im.onerror=done;im.src=r.s;el.appendChild(im)}).catch(done)})}
const fileLink=f=>'https://en.wikipedia.org/wiki/File:'+wmName(f);


/* ---------- car photo set (lead photo + more photos from the car's Wikipedia article) ---------- */
async function carPhotos(c){
 const out=[],seen=new Set(),add=p=>{const k=p.f?wmName(p.f).toLowerCase():p.s;if(seen.has(k))return;seen.add(k);out.push(p)};
 const r=await resolve('car:'+c.id);if(r)add(r);
 if(WIKI[c.id])try{
  const u='https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&generator=images&gimlimit=80&prop=imageinfo&iiprop=url%7Csize%7Cmime&iiurlwidth=1200&titles='+encodeURIComponent(WIKI[c.id]);
  const j=await (await fetch(u)).json();
  Object.values((j.query||{}).pages||{}).filter(p=>p.imageinfo&&/jpe?g|png|webp/.test(p.imageinfo[0].mime||'')&&p.imageinfo[0].width>=640&&(c.id!=='innova-hycross'||/zenix|hycross/i.test(p.title))&&!/logo|icon|emblem|badge|map|flag|chart|diagram|crash|ncap|engine|wordmark|commons|wiki|signature|graph/i.test(p.title))
  .map(p=>{const f=p.title.replace(/^File:/,''),y=+((f.match(/(?:19|20)\d\d/)||[0])[0]);let sc=0;if(/india/i.test(f))sc+=3;if(y>=2020)sc+=2;else if(y>=2016)sc+=1;else if(y&&y<2012)sc-=3;if(/interior|dashboard|cabin|seats?\b|boot|trunk/i.test(f))sc-=1;if(/rear/i.test(f))sc-=.5;return{s:p.imageinfo[0].thumburl||p.imageinfo[0].url,f,sc}})
  .sort((a,b)=>b.sc-a.sc).forEach(p=>{if(out.length<5)add(p)});
 }catch(e){}
 for(const f of (WM[c.id]||[])){if(out.length>=5)break;const u=wmURL(f);if(seen.has(wmName(f).toLowerCase()))continue;if(await probe(u))add({s:u,f})}
 return out;
}
/* ---------- full-screen photo viewer ---------- */
function lightbox(list,start,alt){
 let lb=$('#lb');
 if(!lb){document.body.insertAdjacentHTML('beforeend',`<div id="lb" class="lb" role="dialog" aria-modal="true" aria-label="Car photos"><button class="lbx" aria-label="Close">×</button><button class="lbp" aria-label="Previous photo">‹</button><div class="lbs"></div><button class="lbn" aria-label="Next photo">›</button><div class="lbc"></div></div>`);lb=$('#lb');
  const s=lb.querySelector('.lbs'),upd=()=>{const i=Math.round(s.scrollLeft/s.clientWidth);lb.querySelector('.lbc').textContent=`${i+1} / ${s.children.length}`};
  const close=()=>{lb.classList.remove('on');document.body.style.overflow=''};
  s.addEventListener('scroll',upd,{passive:true});lb._upd=upd;
  lb.querySelector('.lbx').addEventListener('click',close);
  lb.querySelector('.lbp').addEventListener('click',()=>s.scrollBy({left:-s.clientWidth,behavior:'smooth'}));
  lb.querySelector('.lbn').addEventListener('click',()=>s.scrollBy({left:s.clientWidth,behavior:'smooth'}));
  lb.addEventListener('click',e=>{if(e.target.classList.contains('lbslide'))close()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')s.scrollBy({left:-s.clientWidth,behavior:'smooth'});if(e.key==='ArrowRight')s.scrollBy({left:s.clientWidth,behavior:'smooth'})});
 }
 const s=lb.querySelector('.lbs');s.innerHTML=list.map((p,i)=>`<div class="lbslide"><img src="${p.s}" alt="${esc(alt)} photo ${i+1}"></div>`).join('');
 lb.classList.toggle('one',list.length<2);lb.classList.add('on');document.body.style.overflow='hidden';
 requestAnimationFrame(()=>{s.scrollLeft=s.clientWidth*start;lb._upd();lb.querySelector('.lbx').focus()});
}

/* ---------- India map (our own images/india-map.svg + pins placed on it; nothing loads from another website) ---------- */
function renderIndiaMap(root,linkBase){
 linkBase=linkBase||'';
 const box=root.querySelector('.pins');if(!box)return;
 const regOf=p=>PLACE_REGION[p.id]||'raj';
 box.innerHTML=MAP_PINS.map(p=>`<a class="pin${p.m?' mj':''}${p.s?' s-'+p.s:''}" style="left:${p.x}%;top:${p.y}%;--c:${REGION_COLOR[regOf(p)]}" href="${linkBase}#${p.id}" data-pin="${p.id}" aria-label="${esc(p.n)}"><i></i><b>${esc(p.n)}</b></a>`).join('');
 const leg=root.querySelector('.imapLegend');if(!leg)return;
 leg.innerHTML=Object.keys(REGIONS).map(r=>`<div class="lgd" style="--c:${REGION_COLOR[r]}"><h3><i></i>${REGIONS[r]}</h3><p>${MAP_PINS.filter(p=>regOf(p)===r).map(p=>`<a href="${linkBase}#${p.id}" data-go="${p.id}">${esc(p.n)}</a>`).join('')}</p></div>`).join('');
 const hot=(e,on)=>{const a=e.target.closest('[data-go]');if(!a)return;const pin=box.querySelector(`[data-pin="${a.dataset.go}"]`);if(pin)pin.classList.toggle('hot',on)};
 leg.addEventListener('mouseover',e=>hot(e,true));leg.addEventListener('mouseout',e=>hot(e,false));
 leg.addEventListener('focusin',e=>hot(e,true));leg.addEventListener('focusout',e=>hot(e,false));
}
$$('.imapBox').forEach(box=>renderIndiaMap(box.closest('.imap')||box,box.dataset.base||''));

/* ---------- tour packages (all-India, fly-drive) ---------- */
const TOURS=[
 {id:'golden-triangle',n:'Golden Triangle Tour',days:'4 Days / 3 Nights',route:['delhi','agra','old-city'],cover:'agra',tag:'Most popular',d:'Delhi, Agra and Jaipur — the classic first India tour. We handle the Jaipur-Agra-Delhi driving legs ourselves.',hl:['Agra Fort & Taj Mahal sunrise visit','Amer Fort & Hawa Mahal in Jaipur','India Gate, Red Fort & Qutub Minar','Own AC car with driver throughout'],price:'From \u20b914,200 (Sedan, car only)',pnote:'Vehicle hire estimate for the full tour, with driver. Excludes hotel, entry tickets &amp; meals.'},
 {id:'royal-rajasthan',n:'Royal Rajasthan Heritage Tour',days:'7 Days / 6 Nights',route:['old-city','pushkar','jodhpur','udaipur','jaisalmer'],cover:'jodhpur',tag:'Historical circuit',d:'A full loop of Rajasthan\u2019s forts, lakes and desert — Jaipur, Pushkar, Jodhpur, Udaipur and Jaisalmer, all by road in our own car.',hl:['Amer & Nahargarh Forts, Jaipur','Mehrangarh Fort, Jodhpur','Lake Pichola & City Palace, Udaipur','Jaisalmer Fort & Sam sand dunes'],price:'From \u20b924,850 (Sedan, car only)',pnote:'Vehicle hire estimate for the full 7-day loop, with driver. Excludes hotel, entry tickets &amp; meals. SUV/Tempo Traveller available for bigger groups.'},
 {id:'spiritual-north',n:'Rishikesh, Haridwar & Char Dham Base',days:'5 Days / 4 Nights',route:['rishikesh'],cover:'rishikesh',tag:'Spiritual',d:'Ganga aarti, yoga and the Himalayan foothills — a peaceful road trip from Jaipur via Delhi.',hl:['Ganga Aarti at Har Ki Pauri, Haridwar','Laxman Jhula & Triveni Ghat, Rishikesh','Yoga & riverside stay options','Own car with driver from Jaipur'],price:'From \u20b917,750 (Sedan, car only)',pnote:'Vehicle hire estimate for the full tour, with driver. Excludes hotel, entry tickets &amp; meals.'},
 {id:'amritsar-himachal',n:'Golden Temple & Himachal Tour',days:'6 Days / 5 Nights',route:['amritsar','shimla','manali'],cover:'manali',tag:'Hills & faith',d:'The glowing Golden Temple in Amritsar, then up into the pine-covered hills of Shimla and Manali.',hl:['Golden Temple & Wagah Border ceremony','Shimla Mall Road & the Ridge','Solang Valley & Old Manali','Own car with driver, start from Jaipur'],price:'From \u20b921,300 (Sedan, car only)',pnote:'Vehicle hire estimate for the full tour, with driver. Excludes hotel, entry tickets &amp; meals. SUV recommended for hill roads.'},
 {id:'varanasi-spiritual',n:'Varanasi Spiritual Tour',days:'3 Days / 2 Nights',route:['varanasi'],cover:'varanasi',tag:'Fly-in tour',d:'Sunrise boat ride on the Ganga and the evening Ganga Aarti — we arrange flights and a local car on the ground.',hl:['Dawn boat ride at Dashashwamedh Ghat','Kashi Vishwanath Temple darshan','Sarnath day trip','Flights + local car arranged for you'],price:'\u20b911,000\u2013\u20b915,000 per person approx.',pnote:'Indicative package per person (twin sharing) — flights, hotel &amp; local car. Varies by season; confirmed by us on call.'},
 {id:'south-temples-backwaters',n:'South India Temples & Backwaters',days:'8 Days / 7 Nights',route:['hampi','mysore','madurai','kerala'],cover:'kerala',tag:'Fly-in tour',d:'Hampi\u2019s ruins, Mysore Palace, Madurai\u2019s temple towers and a Kerala houseboat stay — flights with a local car and driver arranged throughout.',hl:['Hampi ruins & Virupaksha Temple','Mysore Palace','Meenakshi Temple, Madurai','Alleppey houseboat stay, Kerala'],price:'\u20b938,000\u2013\u20b948,000 per person approx.',pnote:'Indicative package per person (twin sharing) — flights, hotel &amp; local car. Varies by season; confirmed by us on call.'},
 {id:'goa-beaches',n:'Goa Beach Holiday',days:'4 Days / 3 Nights',route:['goa'],cover:'goa',tag:'Fly-in tour',d:'Sun, sand and old Portuguese churches — flights plus a local car and driver arranged on the ground in Goa.',hl:['Baga & Calangute beaches','Old Goa churches (UNESCO)','Fort Aguada sunset','Flights + local car arranged for you'],price:'\u20b914,000\u2013\u20b919,000 per person approx.',pnote:'Indicative package per person (twin sharing) — flights, hotel &amp; local car. Varies by season; confirmed by us on call.'},
 {id:'east-india-odisha-bengal',n:'Kolkata, Konark & Puri Tour',days:'5 Days / 4 Nights',route:['kolkata','konark','puri'],cover:'konark',tag:'Fly-in tour',d:'Kolkata\u2019s colonial heart, the stone chariot of Konark and the sacred Jagannath Temple in Puri.',hl:['Victoria Memorial & Howrah Bridge','Konark Sun Temple (UNESCO)','Jagannath Temple, Puri','Flights + local car arranged for you'],price:'\u20b918,000\u2013\u20b924,000 per person approx.',pnote:'Indicative package per person (twin sharing) — flights, hotel &amp; local car. Varies by season; confirmed by us on call.'},
 {id:'char-dham-yatra',n:'Char Dham Yatra',days:'10 Days / 9 Nights',route:['kedarnath'],cover:'kedarnath',tag:'Pilgrimage',d:'Yamunotri, Gangotri, Kedarnath and Badrinath — the sacred Char Dham circuit in the Himalayas, with flights/road travel to Dehradun and a trusted local vehicle &amp; driver for the hill circuit.',hl:['Yamunotri & Gangotri darshan','Kedarnath Temple (trek/pony/helicopter options)','Badrinath Temple','Flights/road + local car arranged for you'],price:'\u20b922,000\u2013\u20b932,000 per person approx.',pnote:'Indicative package per person (twin sharing) — travel, hotel &amp; local car for the hill circuit. Helicopter darshan extra. Varies by season; confirmed by us on call.'},
 {id:'kashmir-tour',n:'Kashmir Tour',days:'6 Days / 5 Nights',route:['srinagar'],cover:'srinagar',tag:'Fly-in tour',d:'Dal Lake shikara rides, the meadows of Gulmarg and the valley views of Pahalgam — flights plus a trusted local car and driver arranged on the ground in Kashmir.',hl:['Dal Lake shikara ride & houseboat stay','Gulmarg gondola & meadows','Pahalgam & Betaab Valley','Flights + local car arranged for you'],price:'\u20b920,000\u2013\u20b928,000 per person approx.',pnote:'Indicative package per person (twin sharing) — flights, hotel &amp; local car. Varies by season; confirmed by us on call.'},
];
const tourDrivable=t=>t.route.every(r=>DRIVABLE.has(r));
function waTour(t){const L=[`\ud83d\uddfa\ufe0f *Tour Enquiry — ${BRAND}*`,``,`Hello! I'm interested in this tour:`,``,`\ud83c\udfde\ufe0f Tour: ${t.n}`,`\ud83d\udcc5 Duration: ${t.days}`,`\ud83d\udccd Route: ${t.route.map(r=>PLACES[r]||r).join(' \u2192 ')}`,``,`Please share the itinerary and price. Thank you!`];return `https://wa.me/${OWNER}?text=${encodeURIComponent(L.join('\n'))}`}
function tourCard(t){return `<article class="tcard rv" id="${t.id}">
 <div class="ph">${ph('place:'+t.cover,t.n)}<span class="tag">${esc(t.tag)}</span></div>
 <div class="cb"><div class="rpill" style="align-self:flex-start"><b>${esc(t.days)}</b></div><h3>${esc(t.n)}</h3><p style="margin:0;color:var(--mute)">${t.d}</p>
 <div class="routes" style="margin:4px 0 2px">${t.route.map(r=>`<span>${esc(PLACES[r]||r)}</span>`).join('')}</div>
 ${t.price?`<div class="rpill" style="align-self:flex-start;background:var(--goldg);color:#080d18"><b>${esc(t.price)}</b></div>`:''}
 <details class="dmore"><summary>Full itinerary, inclusions &amp; price details \u25be</summary>
 <ul class="checks" style="grid-template-columns:1fr;margin-top:8px">${t.hl.map(h=>`<li>${esc(h)}</li>`).join('')}</ul>
 ${t.pnote?`<p class="small" style="margin:8px 0 0">${t.pnote}</p>`:''}
 </details>
 <div class="bs" style="margin-top:auto"><a class="btn bo" href="${waTour(t)}">Enquire on WhatsApp</a><a class="btn bl" href="tel:+917878183643">Call us</a></div></div></article>`}
if(PAGE==='tours'){$('#tgrid').innerHTML=TOURS.map(tourCard).join('')}

/* ---------- destinations page: region tabs ---------- */
if(PAGE==='destinations'){
 const activeFor=h=>h&&PLACE_REGION[h]?PLACE_REGION[h]:(Object.keys(REGIONS).includes(h)?h:'all');
 const show=active=>{$$('.rtab').forEach(b=>b.classList.toggle('on',b.dataset.r===active));$$('.rsec').forEach(s=>s.hidden=!(active==='all'||s.dataset.r===active))};
 const applyHash=scroll=>{const h=location.hash.slice(1),active=activeFor(h);show(active);if(scroll&&h)setTimeout(()=>{const el=$('#'+h);if(el)el.scrollIntoView({behavior:'smooth',block:'center'})},60)};
 applyHash(true);
 $('#rtabs').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;history.replaceState(null,'','#'+(b.dataset.r==='all'?'':b.dataset.r));show(b.dataset.r)});
 window.addEventListener('hashchange',()=>applyHash(true));
}

/* ---------- helpers ---------- */
const pad=n=>String(n).padStart(2,'0');
const dLocal=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dtLocal=d=>`${dLocal(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const fmt=d=>d.toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
let wish=store.get('rajasthan-historical-tour_wish',[]), bookings=store.get('rajasthan-historical-tour_bookings',[]);
function toast(t){const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)}
function badge(){const n=wish.length+bookings.length;$$('.wCount').forEach(e=>{e.textContent=n;e.classList.toggle('on',n>0)})}
const I={seat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',fuel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 22h12M15 10h2a2 2 0 0 1 2 2v6a2 2 0 0 0 4 0V9l-3-3"/><path d="M6 6h6v4H6z"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v10M18 7v5H6M12 12v5"/></svg>',heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5L20 7"/></svg>'};
const url=c=>`${B}cars/${c.id}.html`;
const WA_ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5l-.8-.3zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2z"/></svg>';
/* one-tap WhatsApp booking message for a car (customer → owner) */
function waCar(c,o){o=o||{};const L=[`🚗 *Vehicle Enquiry — ${BRAND}*`,``,`Hello! I want to book this vehicle:`,``,`🚘 Vehicle: ${c.n} (${c.seats} seater, with driver)`,`💰 Rate: ${o.plan||(c.hr?inr(c.hr)+' per hour (with driver)':inr(c.rate)+'/km (with driver)')}`];
 if(o.from&&o.to)L.push(`📅 Dates: ${o.from} to ${o.to}${o.days?` (${o.days})`:''}`);else if(o.days)L.push(`📅 Duration: ${o.days}`);else L.push(`📅 Dates: please share availability`);
 if(o.total)L.push(`💵 Estimated fare: ${inr(o.total)}`);
 L.push(``,`Please confirm. Thank you!`);return `https://wa.me/${OWNER}?text=${encodeURIComponent(L.join('\n'))}`}
function card(c){return `<article class="card rv">
 <div class="ph"><a href="${url(c)}" class="pl" aria-label="${c.n} details">${ph('car:'+c.id,c.n)}</a>
 <span class="tag">${c.tag}</span><span class="seatb">${I.seat}${c.seats} Seater</span>
 <button class="heart ${wish.includes(c.id)?'on':''}" data-w="${c.id}" aria-label="Save ${c.n}">${I.heart}</button></div>
 <div class="cb"><div><h3><a href="${url(c)}">${c.n}</a></h3><div class="cat">${c.seats} Seater · ${c.cat} · ${c.fuel}</div></div>
 <div class="specs"><span>${I.seat}${c.seats} seats</span><span>${I.fuel}${c.fuel}</span><span>${I.gear}${c.tr}</span></div>
 ${c.hr?`<div class="pr"><b>${inr(c.hr)}</b><small>/hour</small></div><div class="p12"><b>With driver only</b></div>`
 :`<div class="pr"><b>${inr(c.rate)}</b><small>/km</small></div><div class="p12">From <b>${inr(minD(c))}</b>/day (${c.minKm} km)${c.cngRate?` <span style="color:var(--green,#16a34a);font-weight:700">· CNG ${inr(c.cngRate)}/km</span>`:''}</div>`}
 <div class="acts"><a class="btn bl" href="${url(c)}">Details</a><a class="btn bo" href="${B}booking.html#${c.id}">Book now</a><a class="btn bg wab" href="${waCar(c)}" aria-label="Book ${c.n} on WhatsApp" title="Book on WhatsApp">${WA_ICON}</a></div></div></article>`}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
function reveal(){$$('.rv:not(.in)').forEach(el=>io.observe(el))}

/* ---------- shared UI ---------- */
document.addEventListener('click',e=>{
 const w=e.target.closest('[data-w]');if(w){e.preventDefault();const id=w.dataset.w;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];store.set('rajasthan-historical-tour_wish',wish);$$(`[data-w="${id}"]`).forEach(b=>b.classList.toggle('on',wish.includes(id)));toast(wish.includes(id)?'Saved to your list ♥':'Removed from saved');badge();if(PAGE==='saved')savedPage()}
 if(e.target.closest('[data-menu]')){$('#drawer').classList.add('on');document.body.style.overflow='hidden'}
 if(e.target.closest('[data-close]')){$('#drawer').classList.remove('on');document.body.style.overflow=''}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#drawer')){$('#drawer').classList.remove('on');document.body.style.overflow=''}});
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
const mqIn=$('#mqIn');if(mqIn){const m=['Rajasthan Historical Tour','4 to 52 seater fleet','All with driver','Open 24 hours','Jaipur ⇄ Delhi one-way & round trip','Sedan to Luxury Bus','Rajasthan & All India tours','Easy WhatsApp booking'];mqIn.innerHTML=[...m,...m].map(t=>`<span>${t}</span>`).join('')}
$$('[data-cars]').forEach(el=>{el.innerHTML=el.dataset.cars.split(',').map(id=>byId(id)).filter(Boolean).map(card).join('')});
badge();

/* ---------- auto slider ---------- */
$$('.slider').forEach(sl=>{
 const tr=sl.querySelector('.slides'),n=tr.children.length,dots=sl.querySelector('.sdots');let i=0,hold=false;
 dots.innerHTML=Array.from({length:n},(_,j)=>`<button aria-label="Slide ${j+1}" class="${j?'':'on'}" data-s="${j}"></button>`).join('');
 const go=j=>{i=(j+n)%n;tr.scrollTo({left:tr.clientWidth*i,behavior:'smooth'})};
 const syncS=()=>{i=Math.round(tr.scrollLeft/tr.clientWidth);dots.querySelectorAll('button').forEach((d,j)=>d.classList.toggle('on',j===i));[...tr.children].forEach((s,j)=>s.classList.toggle('cur',j===i))};
 tr.addEventListener('scroll',syncS,{passive:true});syncS();
 dots.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(+b.dataset.s)});
 sl.querySelector('.sprev').addEventListener('click',()=>go(i-1));sl.querySelector('.snext').addEventListener('click',()=>go(i+1));
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
 ['mouseenter','touchstart','focusin'].forEach(ev=>sl.addEventListener(ev,()=>hold=true,{passive:true}));
 ['mouseleave','touchend','focusout'].forEach(ev=>sl.addEventListener(ev,()=>{setTimeout(()=>hold=false,2500)},{passive:true}));
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!hold&&!document.hidden)go(i+1)},4500);
});

/* ---------- home ---------- */
if(PAGE==='home'){
 const words=['Rajasthan historical tours & all-India travel.','Jaipur ⇄ Delhi, one-way or round trip.','Fleet from ₹'+Math.min(...CARS.filter(c=>!c.hr).map(c=>c.rate)).toLocaleString('en-IN')+'/km — 4 to 52 seater.','All India tour packages available.','Sedan, SUV, Tempo Traveller, Bus — all with driver.','Open 24 hours in Heerapura.'];
 let wi=0,ci=0,del=false;const t=$('#typed');
 (function type(){const w=words[wi];ci+=del?-1:1;t.textContent=w.slice(0,ci);let d=del?35:70;if(!del&&ci===w.length){del=true;d=1700}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(type,d)})();
 const now=new Date(),a=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),b=new Date(now.getFullYear(),now.getMonth(),now.getDate()+2);
 $('#fFrom').value=dLocal(a);$('#fFrom').min=dLocal(now);$('#fTo').value=dLocal(b);$('#fTo').min=dLocal(a);
 /* fix: return date can never be before the pick-up date */
 $('#fFrom').addEventListener('change',()=>{const f=$('#fFrom').value;if(!f)return;const n=new Date(f+'T00:00');n.setDate(n.getDate()+1);$('#fTo').min=f;if(!$('#fTo').value||$('#fTo').value<=f)$('#fTo').value=dLocal(n)});
 $('#finder').addEventListener('submit',e=>{e.preventDefault();if($('#fTo').value<$('#fFrom').value){toast('Return date must be after pick-up date');$('#fTo').focus();return}store.set('rajasthan-historical-tour_pre',{from:$('#fFrom').value,to:$('#fTo').value});const c=$('#fType').value;location.href=`cars.html${c==='All'?'':'#'+slug(c)}`});
}

/* ---------- cars list ---------- */
if(PAGE==='cars'){
 let cat='All',q='',sort='pop',seat=0,lim=12;
 const fromHash=()=>{const h=location.hash.slice(1).toLowerCase();cat=CATS.find(c=>slug(c)===h)||'All'};
 const chips=()=>{$('#chips').innerHTML=CATS.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c==='All'?'All vehicles':c}</button>`).join('')};
 const render=()=>{let L=CARS.filter(c=>(cat==='All'||c.cat===cat)&&(c.n+' '+c.cat+' '+c.fuel).toLowerCase().includes(q)&&c.seats>=seat);
  if(sort==='lo')L.sort((a,b)=>minD(a)-minD(b));if(sort==='hi')L.sort((a,b)=>minD(b)-minD(a));if(sort==='seat')L.sort((a,b)=>b.seats-a.seats);
  $('#count').textContent=`${L.length} vehicle${L.length===1?'':'s'} available`;
  $('#grid').innerHTML=L.length?L.slice(0,lim).map(card).join(''):`<div class="empty">No vehicles match your filters. <button class="btn bl" id="reset" style="margin-top:12px">Clear filters</button></div>`;
  $('#more').hidden=L.length<=lim;$('#more').textContent=`Show more vehicles (${Math.max(0,L.length-lim)} more)`;fill();reveal()};
 const re=()=>{lim=12;render()};
 fromHash();chips();render();
 window.addEventListener('hashchange',()=>{fromHash();chips();re()});
 $('#more').addEventListener('click',()=>{lim+=12;render()});
 $('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;chips();re()});
 $('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();re()});
 $('#sort').addEventListener('change',e=>{sort=e.target.value;re()});
 $('#seat').addEventListener('change',e=>{seat=+e.target.value;re()});
 document.addEventListener('click',e=>{if(e.target.closest('#reset')){cat='All';q='';seat=0;$('#q').value='';$('#seat').value='0';chips();re()}});
}

/* ---------- car detail ---------- */
if(PAGE==='car'){
 const c=byId(document.body.dataset.car),gal=$('#gal');
 gal.innerHTML=`<div>${ph('car:'+c.id,c.n)}</div>`;
 let cur=[];
 const draw=list=>{cur=list;gal.innerHTML=list.map((p,i)=>`<div class="pimg has zoomable" data-i="${i}"><img class="on" src="${p.s}" alt="${esc(c.n)} photo ${i+1}"></div>`).join('');
  $('#galDots').innerHTML=list.length>1?list.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''):'';
  $('#thumbs').style.gridTemplateColumns=`repeat(${Math.max(list.length,3)},1fr)`;
  $('#thumbs').innerHTML=list.length>1?list.map((p,i)=>`<button class="${i?'':'on'}" data-t="${i}" aria-label="Photo ${i+1}"><img src="${p.s}" alt=""></button>`).join(''):'';
  $('#gcount').textContent=`1 / ${list.length}`;$('#gcount').hidden=false;gal.scrollLeft=0};
 carPhotos(c).then(list=>{if(list.length)draw(list)});
 gal.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d&&cur.length)lightbox(cur,+d.dataset.i,c.n)});
 const sync=()=>{const i=Math.round(gal.scrollLeft/gal.clientWidth);$$('#thumbs button').forEach((b,j)=>b.classList.toggle('on',j===i));$$('#galDots i').forEach((b,j)=>b.classList.toggle('on',j===i));if(cur.length)$('#gcount').textContent=`${i+1} / ${cur.length}`};
 gal.addEventListener('scroll',sync,{passive:true});
 $('#thumbs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)gal.scrollTo({left:gal.clientWidth*+b.dataset.t,behavior:'smooth'})});
 $('#prev').addEventListener('click',()=>gal.scrollBy({left:-gal.clientWidth,behavior:'smooth'}));
 $('#next').addEventListener('click',()=>gal.scrollBy({left:gal.clientWidth,behavior:'smooth'}));
 const calc=()=>{
  if(c.hr){const h=+$('#cHrs').value||2,q=quote(c,h);
   $('#cBill').innerHTML=`<div><span>${inr(q.price)} × ${q.n} hours (driver included)</span><span>${inr(q.rent)}</span></div><div class="t"><span>Estimated total</span><span>${inr(q.total)}</span></div><div><span class="small">Final price confirmed by us on call / WhatsApp</span><span></span></div>`;
   const wl=$('#waCar');if(wl)wl.href=waCar(c,{to:`${q.n} hours`,total:q.total,plan:`${inr(q.price)} per hour × ${q.n} hours (with driver)`});return}
  const km=+$('#cKm').value||c.minKm,days=Math.max(1,+$('#cDays').value||1),q=quote(c,km,days);
  $('#cBill').innerHTML=`<div><span>${q.name}</span><span></span></div><div><span>${inr(q.price)}/km × ${q.n} km</span><span>${inr(q.rent)}</span></div><div><span>Driver allowance × ${q.days} day${q.days>1?'s':''}</span><span>${inr(q.driverAllow)}</span></div><div class="t"><span>Estimated total</span><span>${inr(q.total)}</span></div><div><span class="small">Toll, permit, parking &amp; night halt extra — final price confirmed by us on call</span><span></span></div>`;
  const wl=$('#waCar');if(wl)wl.href=waCar(c,{days:`${q.days} day${q.days>1?'s':''}, ~${q.n} km`,total:q.total,plan:`${inr(q.price)}/km × ${q.n} km`})};
 if(c.hr)$('#cHrs').addEventListener('input',calc);
 else ['cKm','cDays'].forEach(i=>{const el=$('#'+i);if(el)el.addEventListener('input',calc)});
 calc();
 const sim=CARS.filter(x=>x.id!==c.id).sort((a,b)=>((a.cat!==c.cat)-(b.cat!==c.cat))||Math.abs(minD(a)-minD(c))-Math.abs(minD(b)-minD(c))).slice(0,4);
 $('#similar').innerHTML=sim.map(card).join('');
}

/* ---------- booking ---------- */
function bookingPage(){
 const now=new Date(),pre=store.get('rajasthan-historical-tour_pre',{});
 const sel=byId(location.hash.slice(1))?location.hash.slice(1):'sedan';
 $('#bCar').innerHTML=CATS.slice(1).map(g=>`<optgroup label="${g}">${CARS.filter(c=>c.cat===g).map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${c.n} — ${c.hr?inr(c.hr)+'/hour with driver':inr(c.rate)+'/km with driver'}</option>`).join('')}</optgroup>`).join('');
 const a=pre.from?new Date(pre.from+'T10:00'):new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,10),a2=a<now?new Date(now.getTime()+36e5):a;
 $('#bFrom').value=dLocal(a2);$('#bFrom').min=dLocal(now);
 const kw=$('#bKmWrap'),hw=$('#bHrsWrap');
 const setDefaults=()=>{const c=byId($('#bCar').value);
  if(c.hr){if(kw)kw.hidden=true;if(hw)hw.hidden=false;if($('#bHrs')&&!$('#bHrs').value)$('#bHrs').value=3}
  else{if(kw)kw.hidden=false;if(hw)hw.hidden=true;if($('#bKm')&&!$('#bKm').value)$('#bKm').value=c.minKm;if($('#bDays')&&!$('#bDays').value)$('#bDays').value=1}};
 setDefaults();
 const calc=()=>{const c=byId($('#bCar').value),f=new Date($('#bFrom').value+'T10:00');
  if(c.hr){const h=+$('#bHrs').value||2,q=quote(c,h);return{c,f,q,trip:`${q.n} hour${q.n>1?'s':''}`,total:q.total}}
  const km=+$('#bKm').value||c.minKm,days=Math.max(1,+$('#bDays').value||1),q=quote(c,km,days);return{c,f,q,trip:`${q.days} day${q.days>1?'s':''}, ~${q.n} km`,total:q.total}};
 let shown='';
 const bill=()=>{const x=calc();if(shown!==x.c.id){shown=x.c.id;$('#sumImg').innerHTML=ph('car:'+x.c.id,x.c.n);fill($('#sumImg'))}$('#sumName').textContent=x.c.n;$('#sumMeta').textContent=`${x.c.seats} Seater · ${x.c.cat} · with driver`;
  $('#bill').innerHTML=x.c.hr
   ?`<div><span>${inr(x.q.price)} × ${x.q.n} hours (driver included)</span><span>${inr(x.q.rent)}</span></div><div class="t"><span>Estimated total</span><span>${inr(x.total)}</span></div><div><span class="small">Final price confirmed by us on call</span><span></span></div>`
   :`<div><span>${x.q.name}</span><span></span></div><div><span>${inr(x.q.price)}/km × ${x.q.n} km</span><span>${inr(x.q.rent)}</span></div><div><span>Driver allowance × ${x.q.days} day${x.q.days>1?'s':''}</span><span>${inr(x.q.driverAllow)}</span></div><div class="t"><span>Estimated total</span><span>${inr(x.total)}</span></div><div><span class="small">Toll, permit &amp; night halt extra — final price confirmed by us on call</span><span></span></div>`;
  $$('.stp')[1].classList.toggle('on',!!$('#bName').value&&$('#bMob').value.length===10)};
 ['bName','bMob','bKm','bDays','bHrs'].forEach(i=>{const el=$('#'+i);if(el)el.addEventListener('input',bill)});
 $('#bCar').addEventListener('change',()=>{history.replaceState(null,'','#'+$('#bCar').value);setDefaults();bill()});
 $('#bFrom').addEventListener('change',bill);
 $('#bMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 bill();
 $('#bf').addEventListener('submit',e=>{e.preventDefault();
  const n=$('#bName').value.trim(),m=$('#bMob').value.trim(),x=calc();
  if(n.length<2){toast('Please enter your full name');$('#bName').focus();return}
  if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');$('#bMob').focus();return}
  const id='SCR'+String(Date.now()).slice(-6),loc=$('#bLoc').value,note=$('#bNote').value.trim();
  bookings.unshift({id,n,m,car:x.c.id,cn:x.c.n,plan:x.q.name,from:x.f.getTime(),trip:x.trip,loc,total:x.total,at:Date.now()});store.set('rajasthan-historical-tour_bookings',bookings);badge();
  const pu=x.f.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
  const msg=[`🚗 *New Booking — ${BRAND}*`,``,`Hello! I want to book a vehicle. My details:`,``,`🆔 Booking ID: ${id}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,`🚘 Vehicle: ${x.c.n} (${x.c.seats} seater, with driver)`,`📅 Pick-up date: ${pu}`,`📍 Pick-up location: ${loc}`,`🛣️ Trip: ${x.trip}`,`💰 Estimated total: ${inr(x.total)}`,...(note?[`📝 Note: ${note}`]:[]),``,`Please confirm my booking. Thank you!`].join('\n');
  const waLink=`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`;
  let waOpened=false;try{waOpened=!!window.open(waLink,'_blank')}catch(err){}
  const cmsg=`Hi ${n}, thank you for choosing ${BRAND}! Booking ${id}: ${x.c.n}, ${x.trip} from ${pu}. Estimated total ${inr(x.total)}. We will call you to confirm. Help 24/7: ${OWNER_TXT}`;
  let smsNote='Automatic SMS to the customer starts once your SMS gateway is connected.';
  if(SMS_ENDPOINT){smsNote='Sending confirmation SMS to +91 '+esc(m)+'…';fetch(SMS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({to:'91'+m,message:cmsg,owner:OWNER,ownerMessage:msg})}).then(r=>toast(r.ok?'Confirmation SMS sent to +91 '+m:'SMS could not be sent')).catch(()=>toast('SMS could not be sent'))}
  $$('.stp').forEach(s=>s.classList.add('on'));
  $('#bookMain').innerHTML=`<div class="panel" style="text-align:center;max-width:620px;margin:0 auto"><div class="tick">${I.check}</div><h2 style="font-size:32px">Thank you, ${esc(n)}!</h2><p class="lead" style="margin:10px auto 0">Your booking <b>${id}</b> ${waOpened?'is opening in WhatsApp — just tap <b>Send</b> there.':'is ready. Tap the green button to send it on WhatsApp.'} We’ll call you to confirm.</p>
   <div style="border-radius:18px;overflow:hidden;margin:20px 0;aspect-ratio:17/10;position:relative">${ph('car:'+x.c.id,x.c.n)}</div>
   <div class="bill" style="text-align:left"><div><span>Vehicle</span><span>${esc(x.c.n)}</span></div><div><span>Pick-up date</span><span>${pu}</span></div><div><span>Trip</span><span>${esc(x.trip)}</span></div><div><span>Location</span><span>${esc(loc)}</span></div><div><span>Mobile</span><span>+91 ${esc(m)}</span></div><div class="t"><span>Estimated total</span><span>${inr(x.total)}</span></div></div>
   <div class="col"><a class="btn bg" href="${waLink}">${waOpened?'Open WhatsApp again':'Send booking on WhatsApp'}</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send booking by SMS</a><a class="btn bl" href="tel:+${OWNER}">Call ${OWNER_TXT}</a><a class="btn bl" href="saved.html">View my bookings</a></div>
   <p class="small">${smsNote}</p></div>`;
  fill($('#bookMain'));scrollTo({top:0,behavior:'smooth'});
 });
}
if(PAGE==='booking')bookingPage();

/* ---------- saved & bookings ---------- */
function savedPage(){
 const W=CARS.filter(c=>wish.includes(c.id));
 $('#bkList').innerHTML=bookings.length?bookings.map(b=>{const c=byId(b.car)||CARS[0],d=new Date(b.from).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});return`<div class="li"><a class="mini" href="cars/${c.id}.html">${ph('car:'+c.id,c.n)}</a><div style="flex:1"><b>${esc(b.cn)}</b><small>${esc(b.id)} · Pick-up ${d}</small><br><small>${esc(b.trip||'With driver')} · ${esc(b.loc||'')}</small></div><b style="white-space:nowrap;color:var(--blue2)">${inr(b.total)}</b></div>`}).join('')+`<button class="btn bl" id="clr">Clear booking history</button>`:`<div class="panel" style="text-align:center"><p class="lead" style="margin:0 auto 14px">No bookings yet.</p><a class="btn bo" href="cars.html">Browse cars</a></div>`;
 $('#wGrid').innerHTML=W.length?W.map(card).join(''):`<div class="empty">Tap the ♥ on any car to save it here.<br><a class="btn bl" style="margin-top:12px" href="cars.html">Explore the fleet</a></div>`;
 fill();reveal();
 const cl=$('#clr');if(cl)cl.addEventListener('click',()=>{bookings=[];store.set('rajasthan-historical-tour_bookings',[]);badge();savedPage()});
}
if(PAGE==='saved')savedPage();

/* ---------- contact ---------- */
if(PAGE==='contact'){
 $('#cMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 $('#cf').addEventListener('submit',e=>{e.preventDefault();const n=$('#cName').value.trim(),m=$('#cMob').value.trim(),s=$('#cSub').value,t=$('#cMsg').value.trim();
  if(n.length<2){toast('Please enter your name');return}if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');return}
  const msg=[`💬 *New Enquiry — ${BRAND}*`,``,`📌 Subject: ${s}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,...(t?[`📝 ${t}`]:[]),``,`Please call me back. Thank you!`].join('\n');let op=false;try{op=!!window.open(`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`,'_blank')}catch(err){}
  $('#cOut').innerHTML=`<div class="panel" style="margin-top:14px;text-align:center"><div class="tick" style="width:64px;height:64px">${I.check}</div><b>Message ready, ${esc(n)}!</b><p class="small">${op?'WhatsApp is opening — just tap Send.':'Tap below to send it to us.'}</p><div class="col"><a class="btn bg" href="https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send by SMS</a></div></div>`});
}

/* ---------- photo credits ---------- */
if(PAGE==='credits'){
 const rows=[...CARS.map(c=>['car:'+c.id,c.n,`cars/${c.id}.html`]),...Object.keys(PLACES).map(k=>['place:'+k,PLACES[k],'destinations.html'])];
 Promise.all(rows.map(r=>resolve(r[0]))).then(rs=>{const out=rows.map((r,i)=>[r,rs[i]]).filter(x=>x[1]&&x[1].f);
  $('#credits').innerHTML=out.length?out.map(([r,p])=>`<tr><td><a href="${r[2]}">${esc(r[1])}</a></td><td style="overflow-wrap:anywhere"><a href="${fileLink(p.f)}">${esc(p.f)}</a></td></tr>`).join(''):'<tr><td colspan="2">Photo sources appear here on the live website.</td></tr>'});
}

/* ---------- counters ---------- */
const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,to=+el.dataset.count;let i=0;const st=()=>{i++;el.textContent=(to%1?(to*i/30).toFixed(1):Math.round(to*i/30))+(el.dataset.suf||'');if(i<30)requestAnimationFrame(st)};st();co.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));
fill();reveal();

/* ---------- installable web app (PWA) — ---------- */
(()=>{
 if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register(B+'sw.js').catch(()=>{}));
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ua=navigator.userAgent,isIOS=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const isSafari=isIOS&&!/crios|fxios|edgios|opios/i.test(ua),isAndroid=/android/i.test(ua);
 let deferred=null;
 const SNOOZE_KEY='rajasthan-historical-tour_app_popup', snoozed=()=>Date.now()<store.get(SNOOZE_KEY,0);
 const ICON=`${B}icons/icon-192.png`;
 const shareIc='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
 const steps=()=>isIOS
  ?(isSafari?`<ol class="apSteps"><li>Tap the <b>Share</b> button ${shareIc} at the bottom of Safari</li><li>Scroll down and tap <b>Add to Home Screen</b> ➕</li><li>Tap <b>Add</b> — the Rajasthan Historical Tour app is now on your phone</li></ol>`
    :`<ol class="apSteps"><li>Copy this page link and open it in <b>Safari</b></li><li>Tap <b>Share</b> ${shareIc} → <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol>`)
  :`<ol class="apSteps"><li>Tap the browser menu <b>⋮</b> (top right)</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b></li><li>Tap <b>Install</b> — the Rajasthan Historical Tour app is now on your ${isAndroid?'phone':'computer'}</li></ol>`;
 function close(snoozeDays){const el=$('#appPop');if(!el)return;el.classList.remove('on');document.body.classList.remove('apOpen');setTimeout(()=>el.remove(),300);if(snoozeDays)store.set(SNOOZE_KEY,Date.now()+snoozeDays*864e5)}
 function popup(view){
  let el=$('#appPop');if(el)el.remove();
  const main=`<ul class="apPts"><li><span>⚡</span>Book a car in seconds</li><li><span>🚗</span>See all cars &amp; the rate list</li><li><span>📋</span>Your bookings in one place</li><li><span>📶</span>Works on slow internet</li></ul>
   <button class="btn bo apGo" data-ap-go>📲 Download App — Free</button><button class="apLater" data-ap-later>Maybe later</button>`;
  const how=`<h4 class="apHow">Install in 3 easy steps</h4>${steps()}<button class="btn bo apGo" data-ap-later>Got it</button>`;
  document.body.insertAdjacentHTML('beforeend',`<div id="appPop" class="ap" role="dialog" aria-modal="true" aria-labelledby="apT"><div class="apBg" data-ap-later></div>
   <div class="apCard"><button class="apX" aria-label="Close" data-ap-later>×</button>
    <div class="apTop"><img src="${ICON}" alt="Rajasthan Historical Tour app" width="84" height="84"><b id="apT">Download the Rajasthan Historical Tour App</b><small>Free · No Play Store needed · Less than 1 MB</small><div class="apStars">★★★★★ <span>Loved by customers on Google</span></div></div>
    <div class="apBody">${view==='how'?how:main}</div></div></div>`);
  el=$('#appPop');document.body.classList.add('apOpen');requestAnimationFrame(()=>el.classList.add('on'));
  el.querySelectorAll('[data-ap-later]').forEach(b=>b.onclick=()=>close(1));
  const go=el.querySelector('[data-ap-go]');
  if(go)go.onclick=async()=>{
   if(deferred){deferred.prompt();const r=await deferred.userChoice.catch(()=>({}));deferred=null;if(r.outcome==='accepted')close(3650);else close(1);return}
   popup('how')};
  setTimeout(()=>{const f=el.querySelector('.apGo');if(f)f.focus()},350);
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#appPop'))close(1)});
 /* Chrome / Edge / Samsung Internet give a one-tap install prompt (needs HTTPS) */
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
 addEventListener('appinstalled',()=>{deferred=null;close(3650);const bar=$('#appBar');if(bar)bar.remove();store.set(SNOOZE_KEY,Date.now()+3650*864e5);toast('App installed! Find "Rajasthan Historical Tour" on your home screen 🎉')});
 /* show the popup on screen by itself: once a day, until the app is installed */
 if(standalone)$$('.instLink').forEach(a=>a.remove());
 else if(!snoozed()&&PAGE!=='booking'){
  /* SEO-safe (Google "intrusive interstitials" rule): the first page a visitor lands on (e.g. from Google)
     only gets a small banner that does not cover the content. The big popup comes from the 2nd page they open. */
  let pv=0;try{pv=+(sessionStorage.getItem('rajasthan-historical-tour_pv')||0)+1;sessionStorage.setItem('rajasthan-historical-tour_pv',pv)}catch(e){pv=2}
  if(pv>=2)setTimeout(()=>{if(!$('#appPop')&&!$('#drawer.on'))popup('main')},2500);
  else setTimeout(()=>{if($('#appBar')||$('#appPop'))return;
   document.body.insertAdjacentHTML('beforeend',`<div id="appBar" class="abar" role="region" aria-label="Get our app"><img src="${ICON}" alt="" width="40" height="40"><div><b>Rajasthan Historical Tour App</b><small>Free · book in seconds</small></div><button class="btn bo" data-install>Download</button><button class="abX" aria-label="Close">×</button></div>`);
   const bar=$('#appBar');requestAnimationFrame(()=>bar.classList.add('on'));
   bar.querySelector('.abX').onclick=()=>{bar.remove();store.set(SNOOZE_KEY,Date.now()+864e5)};
  },2500);
 }
 /* "Download App" links in the menu, header and footer */
 document.addEventListener('click',e=>{const a=e.target.closest('[data-install]');if(!a)return;e.preventDefault();
  const d=$('#drawer');if(d&&d.classList.contains('on')){d.classList.remove('on');document.body.style.overflow=''}
  const bar=$('#appBar');if(bar)bar.remove();popup('main')});
})();
}
