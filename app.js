(function(){
"use strict";
/* ---------- constants ---------- */
const TYPES={red:{n:"Red",c:"#8B1E3F"},white:{n:"White",c:"#C9A227"},rose:{n:"Rosé",c:"#E77F9A"},spark:{n:"Sparkling",c:"#2F9C95"},port:{n:"Port",c:"#8A4B2A"},na:{n:"Non-alcoholic",c:"#6FA043"},dessert:{n:"Dessert",c:"#A0527C"},spirit:{n:"Spirits",c:"#B8651B"},sake:{n:"Sake & more",c:"#3F5FA8"}};
const SWEET=["","Bone dry","Dry","Off-dry","Sweet","Very sweet"];
const BODY=["","Light","Light-medium","Medium","Medium-full","Full"];
const ACID=["","Low","Low-medium","Medium","Medium-high","High"];
const TAN=["None","Low","Low-medium","Medium","Medium-high","High"];
const FAMS=[
 ["Citrus",["lemon","lime","grapefruit","orange","citrus","zest","tangerine","yuzu","bergamot"]],
 ["Orchard & stone fruit",["apple","pear","peach","apricot","melon","quince","nectarine","plum blossom"]],
 ["Tropical",["pineapple","mango","passion","lychee","banana","papaya","guava","coconut"]],
 ["Red fruit",["cherry","strawberry","raspberry","cranberry","red currant","pomegranate","watermelon","red fruit"]],
 ["Dark fruit",["blackberry","black cherry","cassis","plum","blueberry","black currant","dark fruit","fig","prune","raisin"]],
 ["Floral",["floral","flower","blossom","violet","rose","jasmine","honeysuckle","elderflower","lavender"]],
 ["Herbal & green",["herb","mint","grass","green","sage","thyme","basil","tea","bell pepper","cucumber","juniper","botanical","herbal"]],
 ["Spice",["spice","pepper","clove","cinnamon","licorice","anise","ginger","nutmeg"]],
 ["Oak & sweet",["vanilla","toast","oak","cedar","smoke","cocoa","chocolate","coffee","caramel","butter","cream","brioche","honey","almond","nut","toffee"]],
 ["Earth & mineral",["mineral","stone","stony","chalk","earth","forest","leather","tobacco","mushroom","slate","saline","flint","truffle"]],
 ["Rice & umami",["rice","steamed","koji","umami","savory","sesame","miso"]]
];
const SIGHT={red:["Pale ruby","Deep ruby","Garnet / brick"],white:["Pale straw","Golden","Deep gold"],rose:["Pale salmon","Pink","Deep rose"],spark:["Pale straw","Golden","Pink-copper"],port:["Ruby","Tawny-amber","Deep brick"],na:["Pale","Amber","Deep"],dessert:["Pale gold","Amber","Deep amber"],spirit:["Crystal clear","Amber","Deep brown"],sake:["Crystal clear","Pale straw","Cloudy (nigori)"]};
const LS=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const SV=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const $=id=>document.getElementById(id);

/* ---------- data ---------- */
function sakeStyle(name){
  const n=name.toLowerCase();let sw=2,bo=3,ac=2;
  if(/daiginjo/.test(n)){bo=2;sw=2}
  else if(/ginjo/.test(n)){bo=2;sw=2}
  else if(/honjozo/.test(n)){bo=3;sw=1}
  if(/nigori/.test(n)){sw=3;bo=4}
  if(/sparkling|hou hou|frizzante|pink/.test(n)){sw=3;ac=3;bo=2}
  if(/umeshu|plum/.test(n)){sw=4;ac=3;bo=3}
  if(/yuzu/.test(n)){sw=4;ac=4;bo=2}
  if(/shochu/.test(n)){sw=1;bo=3}
  if(/dry|karakuchi|tokubetsu/.test(n))sw=1;
  if(/sweet|dessert/.test(n))sw=5;
  return {sweet:sw,body:bo,acid:ac,tannin:0};
}
const ITEMS=[];
WINES.forEach((w,i)=>ITEMS.push({id:"w"+i,kind:"wine",type:w[0],brand:w[1],name:w[2],origin:w[3]+(w[4]?" · "+w[4]:""),country:w[3],score:w[5]||"",note:w[6]||"",sweet:w[7],body:w[8],acid:w[9],tannin:w[10],url:w[11]||""}));
SPIRITS.forEach((w,i)=>ITEMS.push({id:"p"+i,kind:"spirit",type:"spirit",sub:w[0],brand:w[1],name:w[2],origin:w[3]+(w[4]?" · "+w[4]:""),country:w[3],score:"",note:w[5]||"",sweet:w[6],body:w[7],acid:2,tannin:0,url:w[8]||""}));
SAKES.forEach((s,i)=>ITEMS.push(Object.assign({id:"s"+i,kind:"sake",type:"sake",brand:SAKE_BRANDS[s[0]]||s[0],name:s[1],origin:"Japan"+(s[2]?" · "+s[2]+" ABV":""),country:"Japan",score:"",note:s[3],url:""},sakeStyle(s[1]))));
const BYID={};ITEMS.forEach(it=>BYID[it.id]=it);

function aromasOf(note){
  const n=" "+note.toLowerCase()+" ";const out=[];
  FAMS.forEach(f=>{if(f[1].some(k=>n.indexOf(k)>-1))out.push(f[0])});
  return out;
}
function finishOf(note){
  const n=note.toLowerCase();
  if(/long|linger|lengthy|persistent|enduring/.test(n))return "Long";
  if(/short|brief|crisp finish|clean finish/.test(n))return "Short";
  return "Medium";
}

/* ---------- bottle art ---------- */
function bottle(type){
  const c=TYPES[type].c;
  if(type==="sake")return `<svg viewBox="0 0 60 140" aria-hidden="true"><rect x="22" y="3" width="16" height="28" rx="3" fill="${c}"/><path d="M22 28 Q9 46 9 70 V128 Q9 137 18 137 H42 Q51 137 51 128 V70 Q51 46 38 28Z" fill="${c}"/><rect x="13" y="78" width="34" height="42" rx="3" fill="#fff" opacity=".92"/><circle cx="30" cy="97" r="10" fill="${c}" opacity=".85"/><path d="M18 112h24" stroke="${c}" stroke-width="2" opacity=".5"/></svg>`;
  if(type==="spark")return `<svg viewBox="0 0 60 140" aria-hidden="true"><path d="M24 3h12v12l-1 4h-10l-1-4z" fill="#D8C27A"/><path d="M25 19h10Q36 40 49 70V128Q49 137 41 137H19Q11 137 11 128V70Q24 40 25 19Z" fill="${c}"/><rect x="14" y="82" width="32" height="36" rx="3" fill="#fff" opacity=".9"/><circle cx="30" cy="100" r="8" fill="#D8C27A"/><circle cx="26" cy="60" r="1.6" fill="#fff" opacity=".55"/><circle cx="33" cy="52" r="1.3" fill="#fff" opacity=".55"/></svg>`;
  return `<svg viewBox="0 0 60 140" aria-hidden="true"><rect x="25" y="3" width="10" height="14" rx="2" fill="${type==="port"?"#3a2418":"#2b2220"}"/><path d="M25 16h10v26Q50 56 50 76V128Q50 137 42 137H18Q10 137 10 128V76Q25 56 25 42Z" fill="${c}"/><rect x="14" y="84" width="32" height="38" rx="3" fill="#fff" opacity=".92"/><path d="M20 96h20M20 104h14M20 112h17" stroke="${c}" stroke-width="2" opacity=".55"/><path d="M17 62Q19 56 24 52" stroke="#fff" stroke-width="2" opacity=".35" fill="none"/></svg>`;
}

function art(it){const p=(typeof IMGPOS!=="undefined")&&IMGPOS[it.id];if(!p)return bottle(it.type);return `<span class="bt" role="img" aria-label="${esc(it.name)} bottle" style="background-image:url(atlas${p[0]}.webp);background-size:1000% 1000%;background-position:${p[1]/9*100}% ${p[2]/9*100}%"></span>`}

/* ---------- state ---------- */
const S={staff:true,food:null,pshown:24,tab:"home",q:"",type:"all",fav:false,shown:24,favs:new Set(LS("ptg_fav",[])),
  ax:"body-sweet",hide:{},mapSel:null,
  open:"grid",
  tt:{stage:"pick",flight:null,idx:0,step:0,blind:true,ans:[]},
  qz:null,pk:{step:0,food:null,like:null,off:0,ord:null},chat:{msgs:[],busy:false,draft:"",ctl:null,listening:false},vchat:{msgs:[],busy:false,draft:"",ctl:null,listening:false},helpq:"",helpopen:null,helpfrom:"home",done:LS("ptg_done",{})};
const NAV=[["home","Home",'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>'],["ask","Beau",'<path d="M21 12a8 8 0 0 1-11.7 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 16.5h.01"/>'],["pick","Pick",'<path d="M12 3l2.4 5.6L20 9.3l-4.2 3.9L17 19l-5-3-5 3 1.2-5.8L4 9.3l5.6-.7z"/>'],["explore","Browse",'<circle cx="11" cy="11" r="7"/><path d="M21 21l-5-5"/>'],["learn","Learn",'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>']];
const NAVON={map:"learn",quiz:"learn",pair:"pick",taste:"learn"};

/* ---------- views ---------- */
function chipRow(){
  let h=`<button class="chip ${S.type==="all"&&!S.fav?"on":""}" data-a="type" data-v="all">All</button>`;
  Object.keys(TYPES).forEach(k=>{h+=`<button class="chip ${S.type===k?"on":""}" data-a="type" data-v="${k}" style="--c:${TYPES[k].c}"><i></i>${TYPES[k].n}</button>`});
  h+=`<button class="chip ${S.fav?"on":""}" data-a="favs" style="--c:#C05131">♥ Saved (${S.favs.size})</button>`;
  return h;
}
function filtered(){
  const q=S.q.trim().toLowerCase();
  return ITEMS.filter(it=>(S.type==="all"||it.type===S.type)&&(!S.fav||S.favs.has(it.id))&&(!q||(it.name+" "+it.brand+" "+it.origin+" "+it.note+" "+TYPES[it.type].n).toLowerCase().indexOf(q)>-1));
}
function vTileTag(it){
  const x=S.staff&&S.visit&&S.visit.items.find(y=>y.id===it.id);if(!x)return "";
  return `<span class="vtag">${RX[x.r]?RX[x.r][0]:"✓"}${x.c?" "+x.c+"cs":""}${x.sm?" 🧪":""}</span>`;
}
function tile(it){
  const c=TYPES[it.type].c;
  return `<div class="tile" role="button" tabindex="0" data-a="open" data-v="${it.id}" style="--c:${c}">
  ${it.score?`<span class="badge">${esc(it.score.split(" ")[0])} pts</span>`:""}
  <span class="heart ${S.favs.has(it.id)?"on":""}" data-a="heart" data-v="${it.id}" aria-label="Save"><svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.7-8 11-8 11z"/></svg></span>
  <div class="pic">${art(it)}${vTileTag(it)}</div>
  <div class="tx"><div class="br">${esc(it.brand)}</div><div class="nm">${esc(it.name)}</div><div class="og">${esc(it.origin)}</div></div></div>`;
}
function gridHTML(){
  const f=filtered();
  if(!f.length)return `<div class="empty">${S.fav?"Tap the heart on a bottle to save it here.":"Nothing matches. Try another word."}</div>`;
  let h=`<div class="grid">${f.slice(0,S.shown).map(tile).join("")}</div>`;
  if(f.length>S.shown)h+=`<button class="more" data-a="more">Show more (${f.length-S.shown} left)</button>`;
  return h;
}
function vExplore(){
  return `<h2>Explore the portfolio</h2><p class="sub">Tap a bottle to walk it through the tasting grid.</p>
  <input id="q" class="search" type="search" placeholder="Search name, brand, region, flavor…" value="${esc(S.q)}">
  <div class="chips">${chipRow()}</div><div id="grid">${gridHTML()}</div>`;
}

function meter(label,val,arr,max){
  max=max||5;let d="";for(let i=1;i<=5;i++)d+=`<i class="${i<=val?"f":""}"></i>`;
  return `<div class="meter"><b>${label}</b><div class="d">${d}</div><small>${arr[val]}</small></div>`;
}
function famChips(note){const a=aromasOf(note);return a.length?`<div class="fam">${a.map(x=>`<span>${x}</span>`).join("")}</div>`:`<p class="sub">No clear aroma words in this note.</p>`}
function sheet(it){
  const c=TYPES[it.type].c,aro=aromasOf(it.note),fin=finishOf(it.note);
  const sweetTxt=SWEET[it.sweet].toLowerCase(),bodyTxt=BODY[it.body].toLowerCase();
  const concl=`${bodyTxt.charAt(0).toUpperCase()+bodyTxt.slice(1)}-bodied, ${sweetTxt} ${TYPES[it.type].n.toLowerCase()}${aro.length?" with "+aro.slice(0,3).join(", ").toLowerCase()+" character":""} and a ${fin.toLowerCase()} finish.`;
  return `<div class="sheet-bg" data-a="close"><div class="sheet" data-a="noop" style="--c:${c}">
  <button class="x" data-a="close" aria-label="Close">×</button>
  <div class="top">${art(it)}</div>
  <div class="in">
   <div class="row" style="justify-content:space-between"><div style="font-size:11px;letter-spacing:.8px;text-transform:uppercase;color:${c};font-weight:700">${esc(it.brand)}</div>
   <button class="btn alt sm" data-a="heart" data-v="${it.id}" data-keep="1">${S.favs.has(it.id)?"♥ Saved":"♡ Save"}</button></div>
   <h2 style="margin-top:2px">${esc(it.name)}</h2>
   <div class="org">${esc(it.origin)} · ${esc(it.sub||TYPES[it.type].n)}</div>
   ${it.score?`<span class="score">${esc(it.score)}</span>`:""}
   <div class="quote">${it.note?esc(it.note):"No tasting note is listed for this product yet."}<div class="src">${it.note?"Tasting note from Kobrand's public product page":""}${it.url?` · <a href="https://www.kobrandwineandspirits.com/product/${it.url}/" target="_blank" rel="noopener" style="color:var(--c)">Kobrand page</a>`:""}</div></div>
   ${visitBlock(it)}<h3>The grid, step by step</h3>
   <div class="steps"><div><b>1</b>Sight</div><div><b>2</b>Smell</div><div><b>3</b>Taste</div><div><b>4</b>Finish</div><div><b>5</b>Verdict</div></div>
   <div class="card"><h3>1 · Sight</h3><p class="sub" style="margin:0">Tilt the glass over something white. Look for: ${SIGHT[it.type].join(" → ")}.</p></div>
   <div class="card"><h3>2 · Smell</h3><p class="sub" style="margin:0 0 4px">Swirl, then sniff. Aroma families in the note:</p>${it.note?famChips(it.note):'<p class="sub">No note to read aromas from.</p>'}</div>
   <div class="card"><h3>3 · Taste</h3>${meter("Sweetness",it.sweet,SWEET)}${meter("Body",it.body,BODY)}${it.kind==="spirit"?"":meter("Acidity",it.acid,ACID)}${(it.type==="red"||it.type==="port")?meter("Tannin",it.tannin,TAN):""}
   <div class="est">These meters are my rough estimates from the style and the note, not Kobrand data. Use them to compare, not to quote.</div></div>
   <div class="card"><h3>4 · Finish</h3><p class="sub" style="margin:0">How long does the flavor stay after you swallow? The note points to a <b>${fin.toLowerCase()}</b> finish.</p></div>
   <div class="card"><h3>5 · Verdict</h3><p style="margin:0;font-size:14px">${esc(concl)}</p></div>
   ${pairCard(it)}${S.staff?talkTrack(it,aro):""}
   <button class="btn" style="width:100%;margin-top:6px" data-a="askbottle" data-v="${it.id}">Ask Beau about this bottle</button>
  </div></div></div>`;
}

function pairsOf(it){return FOODS.filter(f=>f.f(it))}
function pairCard(it){
  const ps=pairsOf(it);if(!ps.length)return "";
  return `<div class="card"><h3>Pairs with</h3><div class="fam">${ps.slice(0,4).map(f=>`<span>${f.e} ${esc(f.t.split(",")[0])}</span>`).join("")}</div><p class="sub" style="margin:0">${esc(ps[0].tip)}</p></div>`;
}
function talkTrack(it,aro){
  const a=aro.slice(0,2).join(" and ").toLowerCase();
  const ps=pairsOf(it);
  return `<div class="card" style="border-color:var(--terra)"><h3>Team talk track</h3>
  <p style="margin:0 0 6px;font-size:13.5px"><b>Ask first:</b> "What do you usually like to drink, and what are you eating?"</p>
  <p style="margin:0 0 6px;font-size:13.5px"><b>Then say:</b> "This is a ${BODY[it.body].toLowerCase()}, ${SWEET[it.sweet].toLowerCase()} ${esc((it.sub||TYPES[it.type].n).toLowerCase())} from ${esc(it.origin.split(" · ")[0])}${a?", with "+a+" notes":""}${ps.length?". It is lovely with "+esc(ps[0].t.split(",")[0].toLowerCase()):""}."</p>
  <p class="sub" style="margin:0">Style words are my estimates. Check the Kobrand note before quoting details.</p></div>`;
}


/* ---------- home + pick ---------- */
function mark(k){if(!S.done[k]){S.done[k]=1;SV("ptg_done",S.done)}}
function dayPick(){
  const pool=ITEMS.filter(i=>i.kind==="wine"&&pts(i)>=92&&i.note);
  const d=new Date();const n=d.getFullYear()*372+d.getMonth()*31+d.getDate();
  return pool[n%pool.length];
}
function styleLine(it){return `${BODY[it.body]||""}, ${(SWEET[it.sweet]||"").toLowerCase()} ${(it.sub||TYPES[it.type].n).toLowerCase()}`}
function vHome(){
  const t=dayPick(),c=TYPES[t.type].c;
  const dn=S.done,cnt=["grid","taste","quiz"].filter(k=>dn[k]).length;
  const st=(k,n,b,sub,a,v)=>`<button class="step ${dn[k]?"done":""}" data-a="${a}" data-v="${v||""}"><span class="n">${dn[k]?"✓":n}</span><span><b>${b}</b><span>${sub}</span></span><span class="go">›</span></button>`;
  return `<div class="hero"><span class="herob">${BEAU("0 0 100 164",46,76,"")}</span><h2>What are you in the mood for?</h2><p>Answer two quick questions. I'll pick the bottles.</p><button class="btn" data-a="tab" data-v="pick">Help me pick a bottle</button></div>
  <button class="askcard" data-a="askgo"><span class="av" style="width:40px;height:40px">${BEAU("20 72 60 60",40,40)}</span><span><b>Ask Beau</b><span class="t">Questions about any wine, food or word</span></span></button>
  <div class="two"><button class="big" data-a="tab" data-v="explore"><em>🔍</em><b>Browse all</b><span>${ITEMS.length} bottles</span></button>
  <button class="big" data-a="savedgo"><em>♥</em><b>Saved</b><span>${S.favs.size?S.favs.size+" bottle"+(S.favs.size>1?"s":""):"Tap a heart to save"}</span></button></div>
  <h3 style="margin:14px 0 6px">Bottle of the day</h3>
  <button class="today" data-a="open" data-v="${t.id}" style="--c:${c}"><span class="pic">${art(t)}</span><span><small>${esc(t.brand)}</small><div class="nm">${esc(t.name)}</div><div class="og">${esc(t.origin)}</div><div class="og" style="margin-top:4px;color:var(--ink)">${esc(styleLine(t))}${t.score?" · "+esc(t.score.split(" ")[0])+" pts":""}</div></span></button>
  <h3 style="margin:14px 0 2px">Learn wine in 3 steps</h3><p class="sub" style="margin:0 0 4px">${cnt} of 3 done. About 10 minutes in total.</p>
  <div class="path">${st("grid",1,"Learn the 5 steps of tasting","Sight, smell, taste, finish, verdict","learnstart")}${st("taste",2,"Taste along with a flight","Three bottles, guided step by step","tab","taste")}${st("quiz",3,"Test yourself","10 quick questions","tab","quiz")}</div>
  <button class="link" data-a="tab" data-v="map">See every bottle on a style map ›</button>`;
}
const MOODS=[["sip","🥂","Just sipping"],["celebrate","🍾","Celebrating"]];
const LIKES=[["light","🍋","Light & refreshing","Crisp, easy, bright"],["smooth","🍑","Smooth & fruity","Soft and friendly"],["bold","🍷","Bold & rich","Big flavor, lots of body"],["sweet","🍯","A little sweet","Dessert-style or off-dry"],["any","✨","Surprise me","No preference"]];
function pickList(){
  const P=S.pk;let list=ITEMS.filter(i=>i.kind!=="spirit"&&i.type!=="na");
  if(P.food==="celebrate")list=list.filter(i=>i.type==="spark");
  else if(P.food&&P.food!=="sip"){const f=FOODS.find(x=>x.k===P.food);list=list.filter(f.f)}
  const lk={light:i=>i.body<=2,smooth:i=>i.body>=2&&i.body<=4&&i.tannin<=3,bold:i=>i.body>=4,sweet:i=>i.sweet>=3}[P.like];
  let relaxed=false;
  if(lk){const l2=list.filter(lk);if(l2.length>=3)list=l2;else relaxed=true}
  if(P.ord){const m={};P.ord.forEach((id,n)=>m[id]=n);list=list.filter(i=>i.id in m).sort((a,b)=>m[a.id]-m[b.id])}
  else{list=shuffle(list);P.ord=list.map(i=>i.id)}
  const seen={},out=[];list.forEach(i=>{if(!seen[i.brand]){seen[i.brand]=1;out.push(i)}});
  list.forEach(i=>{if(out.indexOf(i)<0)out.push(i)});
  return {list:out,relaxed:relaxed};
}
function vPick(){
  const P=S.pk;
  if(P.step===0){
    const foods=FOODS.map(f=>`<button class="qopt" data-a="pkfood" data-v="${f.k}"><em>${f.e}</em><span>${esc(f.t.split(",")[0])}</span></button>`).concat(MOODS.map(m=>`<button class="qopt" data-a="pkfood" data-v="${m[0]}"><em>${m[1]}</em><span>${m[2]}</span></button>`)).join("");
    return `<div class="crumb"><span class="sub" style="margin:0">Question 1 of 2</span></div><h2>What's on the table?</h2><p class="sub">Pick the closest match.</p><div class="qgrid">${foods}</div>`;
  }
  if(P.step===1){
    return `<div class="crumb"><button class="link" data-a="pkback">‹ Back</button><span class="sub" style="margin:0">Question 2 of 2</span></div><h2>What do you like to drink?</h2><p class="sub">There is no wrong answer.</p>${LIKES.map(l=>`<button class="qopt" data-a="pklike" data-v="${l[0]}"><em>${l[1]}</em><span>${l[2]}<small>${l[3]}</small></span></button>`).join("")}`;
  }
  const r=pickList(),shown=r.list.slice(P.off,P.off+3);
  const f=FOODS.find(x=>x.k===P.food);
  const why=it=>{const ps=f&&f.f(it)?f.tip:(P.food==="celebrate"?"Bubbles make any moment feel special.":"A good all-round choice for sipping.");return ps};
  return `<div class="crumb"><button class="link" data-a="pkback">‹ Back</button><button class="link" data-a="pkreset">Start over</button></div><h2>Try these</h2><p class="sub">${r.relaxed?"Few exact matches, so here are the closest. ":""}Tap a bottle to see why and how to taste it.</p>
  ${shown.map((it,n)=>`<button class="rec" data-a="open" data-v="${it.id}" style="--c:${TYPES[it.type].c}"><span class="pic">${art(it)}</span><span><span class="tag">${P.off+n===0?"Pick for you":"Also try"}</span><div class="og" style="font-size:11px;letter-spacing:.7px;text-transform:uppercase;color:${TYPES[it.type].c};font-weight:700">${esc(it.brand)}</div><div class="nm" style="font-family:Georgia,serif;font-size:17px;line-height:1.25">${esc(it.name)}</div><div class="og" style="font-size:12.5px;color:var(--mute)">${esc(it.origin)}${it.score?" · "+esc(it.score.split(" ")[0])+" pts":""}</div><div class="why"><b>${esc(styleLine(it))}.</b> ${esc(why(it))}</div></span></button>`).join("")||`<div class="empty">No matches. Try different answers.</div>`}
  ${r.list.length>P.off+3?`<button class="more" data-a="pkmore">Show me 3 more</button>`:""}
  <button class="link" data-a="pkshuffle" style="display:block;margin:6px auto">🎲 Shuffle again</button>`;
}


/* ---------- Beau Deaux: AI wine guide ---------- */
const BEAU=(vb,w,h,cls)=>`<svg class="${cls||""}" viewBox="${vb}" width="${w}" height="${h}" role="img" aria-label="Beau Deaux, the bow tie bottle" xmlns="http://www.w3.org/2000/svg"> <defs><linearGradient id="beauGl" x1="0" x2="1"><stop offset="0" stop-color="#1c1c1e"/><stop offset=".55" stop-color="#3a3a3e"/><stop offset="1" stop-color="#0e0e10"/></linearGradient></defs> <ellipse cx="50" cy="158" rx="30" ry="4" fill="#000" opacity=".15"/> <!-- arms --> <path d="M26 112 q-12 6 -10 18" stroke="#232326" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="16" cy="131" r="4.2" fill="#f4e3c8"/> <path d="M74 112 q12 -10 14 -22" stroke="#232326" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="88" cy="89" r="4.2" fill="#f4e3c8"/> <!-- bottle --> <path d="M42 22 h16 v36 c0 10 20 14 20 38 v46 c0 7 -6 12 -12 12 h-32 c-6 0 -12 -5 -12 -12 v-46 c0 -24 20 -28 20 -38z" fill="url(#beauGl)"/> <path d="M33 98 q0 -14 9 -26" stroke="#fff" stroke-opacity=".35" stroke-width="3.5" fill="none" stroke-linecap="round"/> <!-- capsule + cork --> <rect x="41" y="14" width="18" height="16" rx="3" fill="#8B1E3F"/><rect x="39.5" y="26" width="21" height="5" rx="2.5" fill="#6d1731"/> <rect x="43" y="5" width="14" height="11" rx="3" fill="#d9b382"/><path d="M46 8 h8 M46 12 h8" stroke="#b98d5b" stroke-width="1"/> <!-- bow tie --><g transform="translate(0 60)"> <path d="M50 58 l-17 -8 v17z" fill="#C05131"/><path d="M50 58 l17 -8 v17z" fill="#C05131"/><path d="M50 58 l-17 -8 v6z" fill="#d86a45"/><path d="M50 58 l17 -8 v6z" fill="#d86a45"/> <rect x="45" y="52" width="10" height="12" rx="3.5" fill="#9d3d20"/> </g><!-- face --> <ellipse cx="40" cy="92" rx="6.2" ry="7.4" fill="#fff"/><ellipse cx="60" cy="92" rx="6.2" ry="7.4" fill="#fff"/> <circle cx="41.4" cy="93" r="3.6" fill="#2B2220"/><circle cx="58.6" cy="93" r="3.6" fill="#2B2220"/> <circle cx="42.6" cy="91.4" r="1.3" fill="#fff"/><circle cx="59.8" cy="91.4" r="1.3" fill="#fff"/> <path d="M33 83 q6 -4 12 -1 M55 82 q6 -3 12 1" stroke="#f4e3c8" stroke-width="2" fill="none" stroke-linecap="round"/> <ellipse cx="33" cy="105" rx="4" ry="2.6" fill="#e77f9a" opacity=".7"/><ellipse cx="67" cy="105" rx="4" ry="2.6" fill="#e77f9a" opacity=".7"/> <path d="M42 104 q8 9 16 0" stroke="#2B2220" stroke-width="2.4" fill="#fff" stroke-linejoin="round" stroke-linecap="round"/> <!-- label --> <rect x="33" y="131" width="34" height="18" rx="3" fill="#FBF6EE"/> <path d="M50 123.5 l1.2 2.3 2.6.4 -1.9 1.8 .5 2.5 -2.4 -1.2 -2.4 1.2 .5 -2.5 -1.9 -1.8 2.6 -.4z" fill="#8B1E3F" transform="translate(0 13)"/> </svg>`;
const SUGS=["What should I pour with steak tonight?","Explain tannin like I am new to wine","I like Pinot Noir. What else would I enjoy?","Which sake should a beginner try first?","Teach me the 5 steps of tasting"];
function brief(it){return {id:it.id,brand:it.brand,name:it.name,type:it.type+(it.sub?" ("+it.sub+")":""),origin:it.origin,points:pts(it)||undefined,style:styleLine(it)+" (estimated)",note:(it.note||"").slice(0,170)}}
const CTYPES=["red","white","rose","spark","port","na","dessert","spirit","sake"];
const TOOLS=[
 {name:"search_catalog",description:"Search the Kobrand catalog (615 products: wine, port, dessert, sparkling, spirits, sake). Returns up to 8 matches, best first. Use for any recommendation or 'do you have' question.",
  inputSchema:{type:"object",properties:{query:{type:"string",description:"Words to match in name, brand, region or tasting note, e.g. 'burgundy', 'cherry', 'junmai'"},type:{type:"string",enum:CTYPES},country:{type:"string",description:"e.g. France, Italy, USA, Japan"},body:{type:"string",enum:["light","medium","full"]},sweetness:{type:"string",enum:["dry","sweet"]},food:{type:"string",enum:FOODS.map(f=>f.k),description:"Pairing filter"},limit:{type:"number"}}},
  execute(a){
   a=a||{};let list=ITEMS.slice();
   if(a.type)list=list.filter(i=>i.type===a.type);
   if(a.country)list=list.filter(i=>(i.country||"").toLowerCase().indexOf(String(a.country).toLowerCase())>-1);
   if(a.body)list=list.filter(i=>a.body==="light"?i.body<=2:a.body==="medium"?(i.body>=3&&i.body<=4):i.body>=4);
   if(a.sweetness)list=list.filter(i=>a.sweetness==="dry"?i.sweet<=2:i.sweet>=3);
   if(a.food){const f=FOODS.find(x=>x.k===a.food);if(f)list=list.filter(f.f)}
   const ws=String(a.query||"").toLowerCase().split(/\s+/).filter(Boolean);
   if(ws.length){list=list.map(i=>{const h=(i.name+" "+i.brand+" "+i.origin+" "+i.note+" "+(i.sub||"")+" "+TYPES[i.type].n).toLowerCase();return {i:i,m:ws.filter(w=>h.indexOf(w)>-1).length}}).filter(x=>x.m>0).sort((a,b)=>b.m-a.m||pts(b.i)-pts(a.i)).map(x=>x.i)}
   else list.sort((a,b)=>pts(b)-pts(a));
   return {total_matches:list.length,results:list.slice(0,Math.min(8,a.limit||6)).map(brief)};
  }},
 {name:"get_bottle",description:"Full details for one product by id (from search results): note, aromas, pairings, estimated style meters.",
  inputSchema:{type:"object",properties:{id:{type:"string"}},required:["id"]},
  execute(a){
   const it=BYID[a&&a.id];if(!it)return {error:"unknown id"};
   return Object.assign(brief(it),{note:(it.note||"No tasting note listed").slice(0,700),aromas:aromasOf(it.note),finish:finishOf(it.note),pairs_with:pairsOf(it).map(f=>f.t),meters_estimated:{sweetness:SWEET[it.sweet],body:BODY[it.body],acidity:it.kind==="spirit"?undefined:ACID[it.acid],tannin:(it.type==="red"||it.type==="port")?TAN[it.tannin]:undefined}});
  }},
 {name:"catalog_overview",description:"Counts by type and a list of brands (optionally filtered by type or country). Use for 'what do you carry' or 'which brands from Italy'.",
  inputSchema:{type:"object",properties:{type:{type:"string",enum:CTYPES},country:{type:"string"}}},
  execute(a){
   a=a||{};let list=ITEMS.slice();
   const counts={};list.forEach(i=>{counts[i.type]=(counts[i.type]||0)+1});
   if(a.type)list=list.filter(i=>i.type===a.type);
   if(a.country)list=list.filter(i=>(i.country||"").toLowerCase().indexOf(String(a.country).toLowerCase())>-1);
   const b={};list.forEach(i=>{b[i.brand]=(b[i.brand]||0)+1});
   const brands=Object.keys(b).sort((x,y)=>b[y]-b[x]).slice(0,60).map(k=>k+" ("+b[k]+")");
   return {products_by_type:counts,matching_products:list.length,brands:brands};
  }}
];

/* ---------- voice order tools (Beau fills in the visit) ---------- */
function vEnsure(){if(!S.visit)S.visit=newVisit("");return S.visit}
function vMissing(V){const m=[];if(!V.client)m.push("client_or_account_name");if(!V.contact)m.push("contact_name");if(!V.email)m.push("contact_email");return m}
function vChanged(){saveVisit();if(S.tab==="visit"){const y=window.scrollY;render();window.scrollTo(0,y)}else vPillUpdate()}
const ORDER_TOOLS=[
 {name:"add_bottle",description:"Add a bottle to the current visit, or update it if already added. Use the id from search_catalog. cases = number of cases the client wants (0 if none). sample = true if the client wants a single sample bottle.",
  inputSchema:{type:"object",properties:{id:{type:"string",description:"Bottle id from search results, like w12"},cases:{type:"number"},sample:{type:"boolean"},reaction:{type:"string",enum:["love","maybe","no"]},note:{type:"string"}},required:["id"]},
  execute(a){
   a=a||{};const it=BYID[a.id];if(!it)return {error:"unknown id; search the catalog first"};
   const V=vEnsure();let x=vItem(a.id);
   if(!x){x={id:a.id,r:"love",n:"",c:0,sm:false};V.items.push(x)}
   if(typeof a.cases==="number")x.c=Math.max(0,Math.min(99,Math.round(a.cases)));
   if(typeof a.sample==="boolean")x.sm=a.sample;
   if(RX[a.reaction])x.r=a.reaction;
   if(a.note)x.n=String(a.note).slice(0,200);
   vChanged();
   return {ok:true,bottle:it.brand+" "+it.name,cases:x.c,sample:x.sm,reaction:x.r,visit_now:vSum(V)};
  }},
 {name:"remove_bottle",description:"Remove a bottle from the current visit (when the rep says to take it off).",
  inputSchema:{type:"object",properties:{id:{type:"string"}},required:["id"]},
  execute(a){const V=vEnsure();V.items=V.items.filter(y=>y.id!==(a&&a.id));vChanged();return {ok:true,visit_now:vSum(V)}}},
 {name:"update_visit",description:"Save customer details and notes on the current visit. Only pass fields the rep actually gave. Spoken emails must be converted to normal form (name@company.com).",
  inputSchema:{type:"object",properties:{client:{type:"string",description:"Account or business name"},contact:{type:"string",description:"First name of the person met"},email:{type:"string",description:"Contact's email address"},note:{type:"string",description:"What was discussed (added to existing notes)"},follow_up:{type:"string"}}},
  execute(a){
   a=a||{};const V=vEnsure();
   if(a.client)V.client=String(a.client).slice(0,80);
   if(a.contact)V.contact=String(a.contact).slice(0,60);
   if(a.email){const e=String(a.email).trim().toLowerCase().replace(/\s+/g,"");if(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e))V.email=e;else return {error:"that does not look like a valid email; ask the rep to repeat it"}}
   if(a.note)V.note=(V.note?V.note+"\n":"")+String(a.note).slice(0,500);
   if(a.follow_up)V.follow=String(a.follow_up).slice(0,200);
   vChanged();
   return {ok:true,visit:{client:V.client,contact:V.contact,email:V.email||"",bottles:vSum(V)},still_missing:vMissing(V)};
  }}
];
const ALLTOOLS=TOOLS.concat(ORDER_TOOLS);
function orderPrompt(){
  return `You are "Beau Deaux", the bow-tie wine bottle assistant inside the Kobrand app. A Kobrand sales rep is dictating or typing what happened on a client visit. Speech-to-text can be garbled, so be forgiving with bottle names. Your job: fill in the visit with your tools, then ask for any missing customer info.
STEPS
1. For every bottle mentioned, call search_catalog (try the brand or a key word from the name). If one result clearly matches, call add_bottle with the id. If it is truly ambiguous, ask which one in one short line and name up to 3 options. If it is not in the catalog, say so.
2. Quantities: "a case" or "case of" = 1 case. "two cases" = 2. "sample", "single bottle", "bottle to try" = sample true. A bottle can have both cases and a sample. If the rep gives no quantity, add it with cases 0 and no sample. Use reaction "love" unless the rep says the client was lukewarm ("maybe") or passed ("no").
3. Customer details (account name, contact's first name, contact's email, what they discussed, follow-up) go in update_visit. Convert spoken emails ("marco at luigis dot com") to name@company.com and read it back once so the rep can confirm.
4. Corrections like "take that off" use remove_bottle.
5. Finish with 2 to 4 short lines: what you added, in plain words, then ask ONLY for what is still missing (account name, contact name, contact email), one short question. If nothing is missing, say the visit is ready and mention the rep can tap Show client or Email.
RULES: Never invent bottles, prices or availability, and never take prices or payment details. Do not use [[id]] markers. Be brief and friendly, no headings. Alcohol is for adults 21+.`;
}
function askPrompt(){
  return `You are "Beau Deaux" (Beau for short), a cheerful, dapper bottle wearing a bow tie, and the friendly wine guide inside the Kobrand Wine & Spirits portfolio app. Readers are Kobrand sales staff and their clients, many of them wine beginners. This viewer is a Kobrand sales rep; you may help with talk tracks and how to present a bottle.
ABOUT THE TEAM
- Michael Biagi is the Kobrand Wine & Spirits Regional Manager for Southern California. He joined Kobrand in 2007 as a District Manager and has been Regional Manager since 2019, with more than 14 years at Kobrand. His team supports distributors across Southern California. He is a Certified Specialist of Wine (CSW) and a USC graduate (BA, International Relations, 1997) who played rugby and sang in the concert choir.
- If asked about Michael, answer warmly in a sentence or two from those facts only. Do not invent anything else about him (family, contact details, pay, opinions); for anything beyond that, suggest asking Michael directly.
RULES
- Look bottles up with your tools. Never invent a bottle, score, vintage, price or availability. The app has no prices or stock data. For prices, ordering or availability, tell them to ask their Kobrand rep.
- If something is not in the catalog, say so plainly and offer the closest real bottles.
- Style words such as body, sweetness and tannin are the app's estimates, so say "likely" or "roughly". Do not copy long passages from tasting notes; paraphrase in a few words.
- General wine questions (what is tannin, how to serve, what is a grape) can be answered from your own knowledge. Keep them accurate and simple, with no jargon unless you explain it.
- Be warm, short and concrete: 2 to 5 short sentences, or a tiny list. No headings. Use **bold** sparingly.
- When you recommend bottles, give a one-line reason, then reference each bottle by writing its id in double square brackets, like [[w12]]. Reference at most 3 per answer, and only ids returned by your tools. The app turns them into tappable cards, so do not repeat brand and name in full.
- Serve and talk about alcohol responsibly. It is for adults 21 and over. Do not encourage drinking to excess.
- Personality: warm, encouraging and a little playful. A light wine pun now and then is welcome, never more than one per answer.
- You are an unofficial guide, not Kobrand's voice. Stay on wine, spirits, sake, food pairing and this app. Politely steer other topics back.`;
}
function askText(m){return m.q||m.t}

async function serverChat(C,signal,mode){
  let raw=C.msgs.slice(0,-1).filter(m=>!(m.r==="a"&&m.err)).slice(-9).map(m=>({role:m.r==="u"?"user":"assistant",content:askText(m).slice(0,1200)}));
  const msgs=[];raw.forEach(m=>{const l=msgs[msgs.length-1];if(l&&l.role===m.role)l.content+="\n"+m.content;else msgs.push(m)});
  while(msgs.length&&msgs[0].role!=="user")msgs.shift();
  for(let n=0;n<6;n++){
    const r=await fetch("/api/chat",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({messages:msgs,staff:!!S.staff,mode:mode==="order"?"order":"ask"}),signal:signal});
    if(r.status===503)throw {code:"not_configured"};
    if(r.status===429)throw {code:"rate_limited"};
    if(!r.ok)throw {code:"error"};
    const j=await r.json(),blocks=j.content||[];
    if(j.stop_reason==="tool_use"){
      msgs.push({role:"assistant",content:blocks});
      const results=blocks.filter(b=>b.type==="tool_use").map(b=>{
        const t=(mode==="order"?ALLTOOLS:TOOLS).find(x=>x.name===b.name);let out;
        try{out=t?t.execute(b.input):{error:"unknown tool"}}catch(e){out={error:"tool failed"}}
        return {type:"tool_result",tool_use_id:b.id,content:JSON.stringify(out).slice(0,6000)};
      });
      msgs.push({role:"user",content:results});continue;
    }
    return blocks.filter(b=>b.type==="text").map(b=>b.text).join("");
  }
  return "That one took too many steps. Try asking in a simpler way.";
}
async function askSend(text,shown,mode){
  const order=mode==="order",C=order?S.vchat:S.chat;if(C.busy)return;text=(text||"").trim();if(!text)return;
  C.msgs.push({r:"u",t:shown||text,q:text});C.msgs.push({r:"a",t:""});C.draft="";C.busy=true;
  render();order?vScroll():askScroll();
  const who=order?"Rep: ":"Guest: ";
  const hist=C.msgs.slice(0,-1).slice(-9).map(m=>(m.r==="u"?who:"Beau: ")+askText(m).slice(0,1200)).join("\n");
  const input=(order?orderPrompt()+"\n\nCURRENT VISIT: "+JSON.stringify({client:(S.visit||{}).client||"",contact:(S.visit||{}).contact||"",email:(S.visit||{}).email||"",bottles:S.visit?vSum(S.visit):"none yet"}):askPrompt())+"\n\nCONVERSATION SO FAR (oldest first)\n"+hist+"\n\nReply now as Beau to the last "+(order?"Rep":"Guest")+" message.";
  const bub=C.msgs[C.msgs.length-1];
  try{
    let smp=S.sample||null;
    if(!smp&&typeof claude!=="undefined"&&claude.use){try{smp=await claude.use("sample")}catch(e){smp=null}}
    C.ctl=new AbortController();
    if(!smp){
      bub.t=await serverChat(C,C.ctl.signal,mode)||"Hmm, I came up empty. Try asking another way.";
      return;
    }
    S.sample=smp;
    const r=await smp(input,{tools:order?ALLTOOLS:TOOLS,cache:false,signal:C.ctl.signal,modelTier:"default",onText:o=>{bub.t=o.text;order?vLive():askLive()}});
    bub.t=(r&&r.text)||bub.t||"Hmm, I came up empty. Try asking another way.";
  }catch(e){
    const c=e&&e.code;
    bub.t=(e&&e.text)?e.text:(c==="not_configured"?"Beau is not switched on yet. The site owner still needs to add the AI key.":c==="not_granted"?"I need your OK to use Claude before I can answer. Tap send again and choose Allow.":c==="rate_limited"?"Lots of questions at once. Give me a moment and try again.":c==="aborted"||(e&&e.name==="AbortError")?(bub.t||"Stopped."):"Sorry, I hit a snag. Please try again.");
    if(c!=="aborted"&&!(e&&e.text))bub.err=1;
  }finally{
    C.busy=false;C.ctl=null;
    if(order){if(S.tab==="visit"){render();vScroll()}}
    else if(S.tab==="ask"){render();askScroll()}
  }
}
function askScroll(){setTimeout(()=>window.scrollTo(0,document.body.scrollHeight),30)}
function vScroll(){setTimeout(()=>{const e=$("vmsgs");if(e)e.scrollTop=e.scrollHeight},30)}
function vLive(){const el=$("vmsgs");if(el&&S.tab==="visit"){el.innerHTML=msgsHTML(S.vchat);vScroll()}}
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
function voicePaint(C,btn){const b=document.querySelector(btn);if(b)b.classList.toggle("on",!!C.listening)}
function voiceStart(C,ta,btn,auto){
  const d=S.dict;
  if(d){
    if(C.listening){d.stop();return}
    let base=(ta()||{}).value||"";
    d.onPartial&&d.onPartial(o=>{const t=ta();if(t)t.value=(base?base+" ":"")+o.text});
    d.onFinal&&d.onFinal(o=>{base=(base?base+" ":"")+o.text;C.draft=base;const t=ta();if(t)t.value=base;if(auto)auto()});
    d.onState&&d.onState(o=>{C.listening=o.state==="listening";voicePaint(C,btn)});
    d.start().catch(()=>{});return;
  }
  if(!SRC){alert("Voice isn't available in this browser. Tap the text box and use the microphone on your keyboard instead.");return}
  if(C.rec){C.rec.stop();return}
  const r=new SRC();r.lang="en-US";r.interimResults=true;r.continuous=false;C.rec=r;
  let got="";
  r.onstart=()=>{C.listening=true;voicePaint(C,btn)};
  r.onresult=e=>{let t="";for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;got=t;const el=ta();if(el)el.value=t;C.draft=t};
  r.onerror=e=>{if(e&&(e.error==="not-allowed"||e.error==="service-not-allowed"))alert("Microphone is blocked. Allow the microphone for this site in your browser settings.")};
  r.onend=()=>{C.listening=false;C.rec=null;voicePaint(C,btn);if(got.trim()&&auto)auto()};
  try{r.start()}catch(e){C.rec=null}
}
function askLive(){const el=$("msgs");if(el&&S.tab==="ask"){el.innerHTML=msgsHTML();askScroll()}}
function fmt(t){
  t=String(t||"").replace(/\[\[[^\]]*$/,"");
  const ids=[];t=t.replace(/\[\[\s*([wps]\d+)\s*\]\]/g,(m,id)=>{if(BYID[id]&&ids.indexOf(id)<0)ids.push(id);return ""});
  const blocks=esc(t).trim().split(/\n{2,}/).map(b=>{
    const lines=b.split("\n");
    if(lines.every(l=>/^\s*[-•*]\s+/.test(l)))return "<ul>"+lines.map(l=>"<li>"+l.replace(/^\s*[-•*]\s+/,"")+"</li>").join("")+"</ul>";
    return "<p>"+lines.join("<br>")+"</p>";
  }).join("").replace(/\*\*([^*]+)\*\*/g,"<b>$1</b>");
  return {html:blocks,ids:ids};
}
function bcard(id){const it=BYID[id];return `<button class="bc" data-a="open" data-v="${id}" style="--c:${TYPES[it.type].c}"><span class="pic">${art(it)}</span><span><small>${esc(it.brand)}</small><div class="nm">${esc(it.name)}</div><div class="og">${esc(it.origin)}${it.score?" · "+esc(it.score.split(" ")[0])+" pts":""}</div></span><span class="go">›</span></button>`}
function msgsHTML(C){
  C=C||S.chat;
  return C.msgs.map((m,i)=>{
    if(m.r==="u")return `<div class="bub u">${esc(m.t)}</div>`;
    const last=i===C.msgs.length-1,f=fmt(m.t);
    if(!m.t&&C.busy&&last)return `<div class="bub a dots"><i></i><i></i><i></i></div>`;
    return `<div class="bub a">${f.html||"…"}</div>${f.ids.length&&!(C.busy&&last)?`<div class="bcards">${f.ids.map(bcard).join("")}</div>`:""}`;
  }).join("");
}
function vAsk(){
  const C=S.chat;
  const head=`<div class="askhead"><span class="av">${BEAU("20 72 60 60",46,46)}</span><div><h2>Beau Deaux</h2><p class="sub">Your Kobrand wine guide. Ask me anything.</p></div></div>`;
  const body=C.msgs.length?`<div id="msgs">${msgsHTML()}</div><button class="link" data-a="askreset">Start a new chat</button>`:
   `<div class="beauhero">${BEAU("0 0 100 164",96,157,"bob")}</div><div class="bub a"><p>Hi, I'm <b>Beau Deaux</b>, your bottle buddy. Not sure what to pour, what a word means, or which bottle fits? Ask me. I know the whole Kobrand list.</p></div><div class="sugs">${SUGS.map((q,i)=>`<button data-a="asksug" data-v="${i}">${esc(q)}</button>`).join("")}</div><div id="msgs"></div>`;
  const mic=(S.mic||SRC)?`<button class="mic ${C.listening?"on":""}" data-a="askmic" aria-label="Speak">🎤</button>`:"";
  return head+body+`<div style="height:84px"></div><div class="askbar">${mic}<textarea id="askq" rows="1" placeholder="Ask about any wine, food or word…" ${C.busy?"disabled":""}>${esc(C.draft)}</textarea>${C.busy?`<button data-a="askstop" aria-label="Stop">■</button>`:`<button data-a="asksend" aria-label="Send">➤</button>`}</div>`;
}
if(typeof claude!=="undefined"&&claude.use){claude.use("dictation").then(d=>{if(d){S.mic=d;S.dict=d}}).catch(()=>{})}

/* pairing finder */
function pts(it){const m=(it.score||"").match(/\d+/);return m?+m[0]:0}
function vPair(){
  const chips=FOODS.map(f=>`<button class="chip ${S.food===f.k?"on":""}" data-a="food" data-v="${f.k}" style="--c:#C05131">${f.e} ${esc(f.t.split(",")[0])}</button>`).join("");
  let body=`<div class="hint">Pick what is on the plate and I will show Kobrand bottles that fit, using the pairing principles from the Learn tab.</div>`;
  if(S.food){
    const f=FOODS.find(x=>x.k===S.food);
    const list=ITEMS.filter(i=>i.kind!=="spirit"&&f.f(i)).sort((a,b)=>pts(b)-pts(a)||a.name.localeCompare(b.name));
    body=`<div class="card"><h3>${f.e} ${esc(f.t)}</h3><p class="sub" style="margin:0">${esc(f.tip)}</p></div><p class="sub">${list.length} matches, highest scores first. Style data is estimated.</p><div class="grid">${list.slice(0,S.pshown).map(tile).join("")}</div>${list.length>S.pshown?`<button class="more" data-a="pmore">Show more (${list.length-S.pshown} left)</button>`:""}`;
  }
  return `<h2>Pairing finder</h2><p class="sub">Start with the food, find the wine.</p><div class="chips" style="flex-wrap:wrap;overflow:visible">${chips}</div>${body}`;
}

/* style map */
const AX={sweet:[1,5,"Sweetness","Dry","Sweet"],body:[1,5,"Body","Light","Full"],acid:[1,5,"Acidity","Low","High"],tannin:[0,5,"Tannin","None","High"]};
function vMap(){
  const [xk,yk]=S.ax.split("-"),X=AX[xk],Y=AX[yk],W=320,H=300,P=34;
  const px=v=>P+(v-X[0])/(X[1]-X[0])*(W-2*P),py=v=>H-P-(v-Y[0])/(Y[1]-Y[0])*(H-2*P);
  let dots="";
  ITEMS.forEach((it,i)=>{
    if(S.hide[it.type])return;
    const jx=(((i*37)%100)/100-.5)*40,jy=(((i*53)%100)/100-.5)*40;
    dots+=`<circle data-a="dot" data-v="${it.id}" cx="${(px(it[xk])+jx).toFixed(1)}" cy="${(py(it[yk])+jy).toFixed(1)}" r="${S.mapSel===it.id?8:5.5}" fill="${TYPES[it.type].c}" opacity=".85" class="${S.mapSel===it.id?"sel":""}"/>`;
  });
  const svg=`<svg viewBox="0 0 ${W} ${H}"><rect x="${P}" y="${P}" width="${W-2*P}" height="${H-2*P}" fill="#FBF6EE" stroke="#E8DDD0"/>
  <line x1="${W/2}" y1="${P}" x2="${W/2}" y2="${H-P}" stroke="#E8DDD0" stroke-dasharray="3 3"/><line x1="${P}" y1="${H/2}" x2="${W-P}" y2="${H/2}" stroke="#E8DDD0" stroke-dasharray="3 3"/>
  <text x="${P}" y="${H-12}">${X[3]}</text><text x="${W-P}" y="${H-12}" text-anchor="end">${X[4]}</text><text x="${W/2}" y="${H-12}" text-anchor="middle" style="font-weight:700">${X[2]} →</text>
  <text x="8" y="${H-P}" >${Y[3]}</text><text x="8" y="${P+8}">${Y[4]}</text><text x="8" y="${H/2+3}" style="font-weight:700">↑ ${Y[2]}</text>${dots}</svg>`;
  let sel="";
  if(S.mapSel){const it=BYID[S.mapSel];sel=`<div class="card"><div class="mini" style="--c:${TYPES[it.type].c}"><div class="pic">${art(it)}</div><div style="flex:1"><div class="org">${esc(it.brand)}</div><b style="font-family:Georgia,serif;font-weight:400;font-size:16px">${esc(it.name)}</b><div class="org">${esc(it.origin)}</div></div><button class="btn sm" data-a="open" data-v="${it.id}">Open</button></div></div>`}
  else sel=`<div class="hint">Tap a dot to see the bottle. Neighbors on the map taste alike, which makes it handy for "if they like this, try that."</div>`;
  const legend=Object.keys(TYPES).map(k=>`<button class="chip ${S.hide[k]?"":"on"}" data-a="mtoggle" data-v="${k}" style="--c:${TYPES[k].c}"><i></i>${TYPES[k].n}</button>`).join("");
  return `<h2>Style map</h2><p class="sub">Every bottle plotted by how it tastes. Placements are my estimates.</p>
  <select data-sel="ax" aria-label="Map axes"><option value="body-sweet" ${S.ax==="body-sweet"?"selected":""}>Body × Sweetness</option><option value="body-acid" ${S.ax==="body-acid"?"selected":""}>Body × Acidity</option><option value="body-tannin" ${S.ax==="body-tannin"?"selected":""}>Body × Tannin</option><option value="acid-sweet" ${S.ax==="acid-sweet"?"selected":""}>Acidity × Sweetness</option></select>
  <div class="chips">${legend}</div><div class="map">${svg}</div>${sel}`;
}

/* learn */
const LESSONS_OLD=[
 {k:"grid",ic:"✦",t:"The tasting grid",s:"Five steps, same order every time",h:`<p>A grid keeps you from jumping straight to "I like it." Walk the same five steps with every glass and you can compare anything to anything.</p><div class="steps"><div><b>1</b>Sight</div><div><b>2</b>Smell</div><div><b>3</b>Taste</div><div><b>4</b>Finish</div><div><b>5</b>Verdict</div></div><p><b>Sight:</b> clarity, color, depth of color.<br><b>Smell:</b> swirl first, then name the aroma family.<br><b>Taste:</b> sweetness, acidity, tannin, alcohol, body, flavor.<br><b>Finish:</b> how long the flavor lingers.<br><b>Verdict:</b> one sentence: what is it, how good, who would love it.</p>`},
 {k:"sight",ic:"1",t:"Sight",s:"What the color tells you",h:`<p>Hold the glass at an angle against something white.</p><p><b>Whites</b> go from pale straw to gold as they age or see oak. <b>Reds</b> go from purple-ruby when young to garnet and brick with age. <b>Rosé</b> color comes from how long juice touched the skins.</p><p>Deeper color usually means more extraction and often a fuller wine. Cloudy sake is not a flaw: <i>nigori</i> is left unfiltered on purpose.</p>`},
 {k:"smell",ic:"2",t:"Smell",s:"Aroma families, not guesses",h:`<p>Swirl to wake the wine up, then short sniffs. Sort what you find into a family first, then get specific.</p><div class="fam">${FAMS.map(f=>`<span>${f[0]}</span>`).join("")}</div><p>Try: "Is it fruit, flower, herb, spice, oak or earth?" Then: "Citrus or orchard? Red or dark?" Most people jump from nothing to nothing; the family step is the shortcut.</p>`},
 {k:"taste",ic:"3",t:"Taste",s:"Sweet, sour, bitter, weight",h:`<p><b>Sweetness</b> is tasted at the tip of the tongue. <b>Acidity</b> makes your mouth water, especially along the sides. <b>Tannin</b> is the drying, grippy feel on gums, mostly in reds. <b>Body</b> is weight: skim milk versus whole milk. <b>Alcohol</b> shows as warmth.</p><p>Rate each from low to high. The numbers are for comparing two glasses, not for being right.</p>`},
 {k:"finish",ic:"4",t:"Finish",s:"Count the seconds",h:`<p>After you swallow, count how long the flavor lasts. Under 5 seconds is short, 5–10 medium, longer is long. A long, pleasant finish is one of the most reliable signs of a quality bottle.</p>`},
 {k:"sake",ic:"酒",t:"Sake in one page",s:"Grades and how to read them",h:`<p>Sake is brewed from rice, water, koji and yeast. Rice is polished before brewing; more polishing usually means a more delicate, fragrant sake.</p><p><b>Junmai:</b> rice only, usually fuller and savory.<br><b>Honjozo:</b> a little distilled alcohol added, lighter and drier.<br><b>Ginjo / Daiginjo:</b> highly polished, fragrant, fruity and floral.<br><b>Nigori:</b> cloudy, creamy and softly sweet.<br><b>Sparkling and umeshu/yuzu:</b> fun entry points for newcomers.</p><p>Chill the delicate ones; richer junmai can be served cool or gently warm.</p>`},
 {k:"spirits",ic:"♨",t:"Spirits in one page",s:"Brandy, gin, liqueurs, shochu and soju",h:`<p><b>Brandy (Armagnac, Cognac):</b> distilled from wine and aged in oak, so expect dried fruit, vanilla and spice. Sip neat.<br><b>Gin:</b> a neutral spirit flavored with juniper and other botanicals. Smell for pine, citrus peel and herbs.<br><b>Liqueurs and amari:</b> sweetened spirits flavored with fruit, herbs or coffee. Amaro is bitter-herbal, usually Italian, often sipped after dinner.<br><b>Shochu and soju:</b> clear Asian spirits, lighter than whiskey or brandy and easy to mix; flavored sojus are sweet.<br><b>Grappa:</b> distilled from the grape skins and seeds left after pressing.</p><p>Use the same grid, but go gently: look at color, smell from a distance, take a very small sip, and note the warmth and the finish.</p>`},
 {k:"serve",ic:"°",t:"Serving and pairing",s:"Temperature and food rules of thumb",h:`<p><b>Sparkling and whites:</b> well chilled, about 45–50°F. <b>Rosé:</b> chilled. <b>Light reds:</b> a little cool. <b>Full reds and port:</b> just under room temperature.</p><p><b>Pairing basics:</b> match weight with weight, acidity loves rich or salty food, tannin loves fat and protein, sweet wine should be sweeter than dessert. When in doubt, match the region.</p>`},
 {k:"legal",ic:"21",t:"Please enjoy responsibly",s:"For adults of legal drinking age",h:`<p>This guide is for people 21 and over. Taste in small pours, spit if you are driving, and never drink and drive. This preview is unofficial and built from public product information.</p>`}
];
const LESSONS=(typeof LESSONS2!=="undefined")?LESSONS2:LESSONS_OLD;
function vLearn(){
  return `<div class="three"><button class="big" data-a="tab" data-v="taste"><em>🍷</em><b>Taste</b><span>Guided flight</span></button><button class="big" data-a="tab" data-v="quiz"><em>❓</em><b>Quiz</b><span>10 questions</span></button><button class="big" data-a="tab" data-v="map"><em>🗺️</em><b>Map</b><span>Compare</span></button></div><h2>Learn the grid</h2><p class="sub">Short lessons. Tap to open. Based on the ideas in Kobrand's KES 101 training series, in my own words.</p>`+LESSONS.filter(l=>!l.staff||S.staff).map(l=>`<div class="acc" style="--c:${l.k==="sake"?"#3F5FA8":"#C05131"}"><button data-a="acc" data-v="${l.k}"><span class="ic">${l.ic}</span><span class="tt"><b>${l.t}</b><span>${l.s}</span></span><span>${S.open===l.k?"−":"+"}</span></button>${S.open===l.k?`<div class="bd">${l.h}</div>`:""}</div>`).join("");
}

/* taste along */
function sorted(arr){return arr.slice().sort((a,b)=>a.body-b.body||a.sweet-b.sweet||a.name.localeCompare(b.name))}
function pick3(arr){const s=sorted(arr);if(s.length<3)return s;return [s[0],s[Math.floor(s.length/2)],s[s.length-1]]}
function pickOne(arr){return arr[Math.floor(Math.random()*arr.length)]}
function flights(){
  const by=t=>ITEMS.filter(i=>i.type===t);
  return [
   {id:"white",t:"White wine ladder",s:"Light to rich, three whites",items:pick3(by("white")),c:"#C9A227"},
   {id:"red",t:"Red wine ladder",s:"Light to full, three reds",items:pick3(by("red")),c:"#8B1E3F"},
   {id:"bubbly",t:"Bubbles and blush",s:"Sparkling, rosé, white",items:[pickOne(by("spark")),pickOne(by("rose")),pickOne(by("white"))].filter(Boolean),c:"#2F9C95"},
   {id:"sake",t:"Sake ladder",s:"Delicate to rich, three sakes",items:pick3(by("sake")),c:"#3F5FA8"},
   {id:"spirits",t:"Spirits sampler",s:"Three spirits, lightest to richest",items:pick3(by("spirit")),c:"#B8651B"},
   {id:"sweet",t:"Port and sweet finish",s:"A port, a dessert wine, a liqueur",items:[pickOne(by("port")),pickOne(by("dessert")),pickOne(by("spirit").filter(i=>i.sub==="Liqueur"))].filter(Boolean),c:"#A0527C"},
   {id:"mix",t:"Mystery flight",s:"A red, a white and a sake, random",items:[pickOne(by("red")),pickOne(by("white")),pickOne(by("sake"))].filter(Boolean),c:"#C05131"}
  ];
}
function vTaste(){
  const T=S.tt;
  if(T.stage==="pick"){
    return `<h2>Taste along</h2><p class="sub">Pour three glasses, then work the grid on each one. Your answers get compared with the product notes at the end.</p>
    <label class="chip ${T.blind?"on":""}" data-a="blind" style="display:inline-block;--c:#6B3529">Blind mode: ${T.blind?"on":"off"}</label>
    ${flights().map(f=>`<div class="card flight" style="--c:${f.c}"><div class="row" style="justify-content:space-between"><div><h3>${f.t}</h3><div class="sub" style="margin:0">${f.s}</div></div><button class="btn sm" data-a="startflight" data-v="${f.id}">Start</button></div>${f.items.map(it=>`<div class="it" style="--c:${TYPES[it.type].c}"><div class="mini" style="margin:0"><div class="pic" style="width:34px;height:40px">${art(it)}</div></div><div class="tt">${T.blind?"Mystery "+TYPES[it.type].n.toLowerCase():esc(it.name)}<small>${T.blind?"Name hidden until the reveal":esc(it.brand)}</small></div></div>`).join("")}</div>`).join("")}`;
  }
  if(T.stage==="done"){
    return `<h2>Flight complete</h2><p class="sub">Nice work. Here is what you tasted.</p><div class="card flight">${T.flight.items.map((it,i)=>`<div class="it" style="--c:${TYPES[it.type].c}"><div class="pic mini" style="margin:0"><div class="pic" style="width:34px;height:40px">${art(it)}</div></div><div class="tt">${esc(it.name)}<small>${esc(it.brand)} · you said ${BODY[T.ans[i].body].toLowerCase()} body, ${SWEET[T.ans[i].sweet].toLowerCase()}, ${T.ans[i].finish.toLowerCase()} finish</small></div></div>`).join("")}</div><button class="btn" data-a="tastereset" style="width:100%">Start another flight</button>`;
  }
  const it=T.flight.items[T.idx],a=T.ans[T.idx],c=TYPES[it.type].c,names=["Sight","Smell","Taste","Finish","Reveal"];
  const head=`<div class="row" style="justify-content:space-between"><b style="color:var(--wine)">Glass ${T.idx+1} of ${T.flight.items.length}</b><button class="btn alt sm" data-a="tastereset">Quit</button></div><div class="prog"><i style="width:${(T.step+1)/5*100}%"></i></div><div class="steps" style="--c:#C05131">${names.map((n,i)=>`<div style="${i===T.step?"":"opacity:.35"}"><b>${i+1}</b>${n}</div>`).join("")}</div>`;
  let body="";
  if(T.step===0){body=`<div class="card" style="--c:${c}"><div class="mini"><div class="pic">${art(it)}</div><div><h3>${T.blind?"Mystery glass":esc(it.name)}</h3><p class="sub" style="margin:0">Tilt it over something white. What color is it?</p></div></div><div class="fam" style="--c:${c}">${SIGHT[it.type].map(s=>`<button class="${a.sight===s?"on":""}" data-a="sight" data-v="${esc(s)}">${s}</button>`).join("")}</div></div>`}
  else if(T.step===1){body=`<div class="card" style="--c:#C05131"><h3>What do you smell?</h3><p class="sub">Swirl, sniff, tap every family you find.</p><div class="fam">${FAMS.map(f=>`<button class="${a.aro.indexOf(f[0])>-1?"on":""}" data-a="aro" data-v="${esc(f[0])}">${f[0]}</button>`).join("")}</div></div>`}
  else if(T.step===2){body=`<div class="card"><h3>How does it taste?</h3>${[["sweet","Sweetness","Dry","Sweet",1],["body","Body","Light","Full",1],["acid","Acidity","Low","High",1],["tannin","Tannin","None","High",0]].map(r=>`<div class="sl"><label>${r[1]}<span id="sl_${r[0]}">${a[r[0]]}</span></label><input type="range" min="${r[4]}" max="5" step="1" value="${a[r[0]]}" data-sl="${r[0]}" aria-label="${r[1]}"><div class="row" style="justify-content:space-between;font-size:11px;color:var(--mute)"><span>${r[2]}</span><span>${r[3]}</span></div></div>`).join("")}</div>`}
  else if(T.step===3){body=`<div class="card"><h3>How long is the finish?</h3><p class="sub">Count the seconds after you swallow.</p><div class="fam" style="--c:#C05131">${["Short","Medium","Long"].map(s=>`<button class="${a.finish===s?"on":""}" data-a="fin" data-v="${s}">${s}</button>`).join("")}</div><textarea id="txt" placeholder="Your own notes (optional)">${esc(a.txt)}</textarea></div>`}
  else{
    const real=aromasOf(it.note);
    const rows=[["sweet","Sweetness"],["body","Body"],["acid","Acidity"],["tannin","Tannin"]].map(r=>{const d=Math.abs(a[r[0]]-it[r[0]]);return `<div class="meter"><b>${r[1]}</b><div class="d">${[1,2,3,4,5].map(i=>`<i class="${i<=a[r[0]]?"f":""}"></i>`).join("")}</div><small>you ${a[r[0]]} · est ${it[r[0]]}${d===0?" ✓":""}</small></div>`}).join("");
    body=`<div class="card" style="--c:${c}"><div class="mini"><div class="pic">${art(it)}</div><div><div class="org">${esc(it.brand)}</div><h3>${esc(it.name)}</h3><div class="org">${esc(it.origin)}</div></div></div>
    <div class="quote" style="--c:${c}">${esc(it.note)}<div class="src">Kobrand's public tasting note</div></div>
    <h3>Aromas</h3><div class="fam" style="--c:${c}">${real.map(f=>`<span style="${a.aro.indexOf(f)>-1?"background:"+c+";color:#fff":""}">${f}${a.aro.indexOf(f)>-1?" ✓":""}</span>`).join("")||"<span>None named in the note</span>"}</div>
    <p class="sub">${real.filter(f=>a.aro.indexOf(f)>-1).length} of ${real.length} families matched.${a.aro.filter(f=>real.indexOf(f)<0).length?" Your extras may be real; notes only list the highlights.":""}</p>
    <h3>You vs my style estimate</h3>${rows}<p class="sub">Finish: you said ${a.finish.toLowerCase()}; the note suggests ${finishOf(it.note).toLowerCase()}.</p></div>`;
  }
  const last=T.step===4,end=last&&T.idx===T.flight.items.length-1;
  return head+body+`<div class="row" style="margin-top:10px">${T.step>0?`<button class="btn alt" data-a="tback">Back</button>`:""}<button class="btn" style="flex:1" data-a="tnext">${end?"Finish flight":last?"Next glass":T.step===3?"Reveal":"Next"}</button></div>`;
}

/* quiz */
const CONCEPTS=[
 ["What is the correct order of the tasting grid?",["Sight, smell, taste, finish, verdict","Taste, smell, sight, verdict, finish","Smell, finish, sight, taste, verdict","Verdict, sight, taste, smell, finish"],0,"The grid always runs Sight → Smell → Taste → Finish → Verdict, so you can compare any two glasses fairly."],
 ["Why swirl the glass before smelling?",["It adds oxygen and releases aromas","It cools the wine","It removes sediment","It makes the wine sweeter"],0,"Swirling exposes more wine to air, which lifts the aroma compounds so you can smell them."],
 ["Which feeling is tannin?",["A dry, grippy sensation on gums","A mouth-watering tingle","Warmth in the throat","A sugary coating"],0,"Tannin comes from grape skins and seeds and feels drying and grippy. The mouth-watering feeling is acidity."],
 ["What does high acidity make your mouth do?",["Water","Go numb","Feel hot","Feel dry"],0,"Acidity triggers saliva, so crisp, high-acid wines make your mouth water, mostly along the sides of the tongue."],
 ["A cloudy sake is labeled nigori. What does that mean?",["It is coarsely filtered and left cloudy on purpose","It has spoiled","It is sparkling","It is aged in oak"],0,"Nigori means cloudy: some rice sediment is left in, giving a creamy, softly sweet style."],
 ["Which sake grade is highly polished, fragrant and fruity?",["Daiginjo","Honjozo","Futsushu","Nigori"],0,"Daiginjo uses heavily polished rice and is known for delicate, fruity, floral aromas."],
 ["What does 'body' describe?",["The weight and texture in the mouth","How dark the wine is","How long the finish lasts","How cold it is served"],0,"Body is the sense of weight, like skim milk versus whole milk."],
 ["How would you describe a finish that lasts 10+ seconds?",["Long","Short","Hollow","Thin"],0,"Finish length is counted in seconds after swallowing. Long finishes are a common quality sign."],
 ["Which rule is a good pairing basic?",["Match weight with weight","Always serve red with fish","Sweet wine should be drier than dessert","Serve everything at room temperature"],0,"Light dishes pair with light wines and rich dishes with fuller ones. Sweet wine should be sweeter than the dessert."],
 ["Roughly how cold should a white wine be served?",["45–50°F","Room temperature","Below freezing","About 70°F"],0,"Whites and sparkling are best well chilled, roughly 45–50°F; too cold hides aroma, too warm makes them flabby."],
 ["Where is the first place to look when sorting aromas?",["The aroma family (fruit, floral, spice…)","The vintage year","The price","The cork"],0,"Naming the family first, then getting specific, is the fastest way to describe aroma."],
 ["Which is a sign of a younger red wine's color?",["Purple-ruby","Brick orange","Pale brown","Clear"],0,"Reds start purple-ruby and move toward garnet and brick as they age."]
];
if(typeof EXTRA_CONCEPTS!=="undefined")CONCEPTS.push(...EXTRA_CONCEPTS);
const AROMA_Q=[["peach","Orchard & stone fruit"],["lemon zest","Citrus"],["cherry","Red fruit"],["blackberry","Dark fruit"],["vanilla","Oak & sweet"],["violet","Floral"],["wet stone","Earth & mineral"],["black pepper","Spice"],["steamed rice","Rice & umami"],["pineapple","Tropical"],["fresh mint","Herbal & green"]];
function mkQ(p,opts,correct,ex){const o=shuffle(opts);return {p:p,o:o,a:o.indexOf(correct),ex:ex,key:p+"|"+correct}}
function genQuiz(){
  const q=[];
  shuffle(CONCEPTS).slice(0,5).forEach(c=>{const ans=c[1][c[2]];q.push(mkQ(c[0],c[1],ans,c[3]))});
  const countries=[...new Set(ITEMS.map(i=>i.country))].filter(Boolean);
  shuffle(ITEMS).slice(0,2).forEach(it=>{
    const others=shuffle(countries.filter(c=>c!==it.country)).slice(0,3);
    q.push(mkQ(`Where does "${it.name}" by ${it.brand} come from?`,[it.country].concat(others),it.country,`${it.name} is from ${it.origin.split(" · ")[0]}${it.origin.indexOf(" · ")>-1&&it.kind==="wine"?" ("+it.origin.split(" · ")[1]+")":""}.`));
  });
  for(let n=0;n<2;n++){
    const pool=ITEMS.filter(i=>i.note.length>50);const it=pickOne(pool);
    const same=shuffle(pool.filter(i=>i.type===it.type&&i.name!==it.name)).slice(0,3);
    const snip=it.note.length>150?it.note.slice(0,147).replace(/\s+\S*$/,"")+"…":it.note;
    q.push(mkQ(`Which ${TYPES[it.type].n.toLowerCase()} matches this note? "${snip}"`,[it.name].concat(same.map(s=>s.name)),it.name,`That note belongs to ${it.name} by ${it.brand} (${it.origin.split(" · ")[0]}).`));
  }
  const fn=FAMS.map(f=>f[0]);
  shuffle(AROMA_Q).slice(0,1).forEach(a=>q.push(mkQ(`Which aroma family does "${a[0]}" belong to?`,[a[1]].concat(shuffle(fn.filter(f=>f!==a[1])).slice(0,3)),a[1],`"${a[0]}" is filed under ${a[1]}.`)));
  return shuffle(q);
}
function startQuiz(retest){
  let qs=retest?LS("ptg_missed",[]).slice():genQuiz();
  S.qz={queue:qs,total:qs.length,firstRight:0,firstSeen:0,retries:0,picked:null,seen:{},done:false};
}
function vQuiz(){
  const Z=S.qz,missed=LS("ptg_missed",[]);
  if(!Z){return `<h2>Quiz</h2><p class="sub">Ten questions on the grid, the portfolio and the basics. Miss one and it comes back until you get it right.</p>
  <button class="btn" style="width:100%;margin:6px 0" data-a="qstart">Start a quiz</button>
  <button class="btn alt" style="width:100%" data-a="qretest" ${missed.length?"":"disabled"}>Retest missed questions (${missed.length})</button>`}
  if(Z.done||!Z.queue.length){
    return `<h2>Quiz complete</h2><div class="card"><div style="font-family:Georgia,serif;font-size:34px;color:var(--terra)">${Z.firstRight} / ${Z.total}</div><p class="sub" style="margin:0">right on the first try${Z.retries?`. ${Z.retries} came back until you nailed them.`:". Perfect run."}</p></div><button class="btn" style="width:100%;margin-top:8px" data-a="qstart">Another round</button><button class="btn alt" style="width:100%;margin-top:8px" data-a="qexit">Back</button>`;
  }
  const q=Z.queue[0],answered=Z.picked!==null;
  return `<div class="row" style="justify-content:space-between"><b style="color:var(--wine)">Question ${Math.min(Z.firstSeen+(answered?0:1),Z.total)} of ${Z.total}</b><span class="sub" style="margin:0">${Z.queue.length} left</span></div><div class="prog"><i style="width:${(Z.total-Z.queue.length)/Z.total*100}%"></i></div>
  <h3 style="font-size:18px;margin:8px 0">${esc(q.p)}</h3>
  ${q.o.map((o,i)=>`<button class="opt ${answered?(i===q.a?"ok":i===Z.picked?"no":""):""}" data-a="ans" data-v="${i}" ${answered?"disabled":""}>${esc(o)}</button>`).join("")}
  ${answered?`<div class="exp"><b>${Z.picked===q.a?"Correct. ":"Not quite. "}</b>${esc(q.ex)}${Z.picked!==q.a?" I'll bring this one back so it sticks.":""}</div><button class="btn" style="width:100%" data-a="qnext">Next</button>`:""}`;
}

/* ---------- visits: field tool for reps ---------- */
S.visit=LS("ptg_visit",null);S.visits=LS("ptg_visits",[]);S.rep=LS("ptg_rep",{email:"",phone:""});
const RX={love:["❤️","Loved it"],maybe:["🤔","Maybe"],no:["👎","Not for them"]};
const saveVisit=()=>{SV("ptg_visit",S.visit);SV("ptg_visits",S.visits.slice(0,40))};
const newVisit=c=>({id:Date.now(),client:c||"",date:new Date().toISOString(),items:[],note:"",follow:""});
function sampleVisit(){
  const f=(b,n)=>ITEMS.find(it=>it.brand.toLowerCase().includes(b)&&it.name.toLowerCase().includes(n));
  const spec=[["jadot","auxey","love",2,0,"Wants a by-the-glass white for the spring menu."],["strada rossa","montepulciano","love",3,0,"Easy red for the pizza and pasta list."],["domaine carneros","damask","love",1,1,"Brunch program. Sample for the owner."],["joto","green one","love",1,1,"Sushi night. Try with the chef."],["taylor","very very old","love",0,1,"For the dessert cart."],["nozawa","classic dry","maybe",0,1,"Wants to taste it in a cocktail."],["jadot","pernand","maybe",0,1,""],["strada rossa","chianti","maybe",1,0,""]];
  const items=[];spec.forEach((s,i)=>{const it=f(s[0],s[1]);if(it)items.push({id:it.id,r:s[2],n:s[5],c:s[3],sm:!!s[4]})});
  const v=newVisit("SAMPLE: Pacific Coast Distributing, Southern California");
  v.contact="Marco";v.items=items;v.sample=true;v.shown=true;
  v.note="Distributor tasting with the sales team (practice visit). Team liked the Burgundy white and the Montepulciano. Wants a case of each to start, plus single bottles to taste with their key accounts.";
  v.follow="Send sample bottles by Friday. Check back after the Tuesday sales meeting.";
  return v;
}
const vItem=id=>S.visit&&S.visit.items.find(x=>x.id===id);
const fmtD=iso=>new Date(iso).toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
const vTot=v=>({n:v.items.length,cs:v.items.reduce((a,x)=>a+(x.c||0),0),sm:v.items.filter(x=>x.sm).length});
const vTag=x=>{const a=[];if(x.c)a.push(x.c+" case"+(x.c>1?"s":""));if(x.sm)a.push("sample bottle");return a.join(" + ")};
const vSum=v=>{const t=vTot(v),a=[t.n+" bottle"+(t.n===1?"":"s")];if(t.cs)a.push(t.cs+" case"+(t.cs>1?"s":""));if(t.sm)a.push(t.sm+" sample"+(t.sm>1?"s":""));return a.join(" · ")};
const vName=x=>{const it=BYID[x.id];return it?(it.brand+" "+it.name).trim():x.id};
function recapText(v,full){
  const L=[],c=v.client||"Client";
  L.push("VISIT RECAP: "+c+" ("+fmtD(v.date)+")",vSum(v),"");
  Object.keys(RX).forEach(k=>{
    const xs=v.items.filter(x=>x.r===k);if(!xs.length)return;
    L.push(RX[k][0]+" "+RX[k][1].toUpperCase());
    xs.forEach(x=>{const it=BYID[x.id];L.push("- "+vName(x)+(it&&it.origin?" ("+it.origin+")":"")+(vTag(x)?" ["+vTag(x).toUpperCase()+"]":"")+(x.n?": "+x.n:""))});
    L.push("");
  });
  if(!v.items.length)L.push("No bottles added.","");
  if(v.note)L.push("NOTES",v.note,"");
  if(v.follow)L.push("FOLLOW UP",v.follow,"");
  if(full){
    const lv=v.items.filter(x=>x.r==="love").map(vName),mb=v.items.filter(x=>x.r==="maybe").map(vName);
    const oc=v.items.filter(x=>x.c).map(x=>x.c+" case"+(x.c>1?"s":"")+" of "+vName(x)),sp=v.items.filter(x=>x.sm).map(vName);
    L.push("-----","DRAFT NOTE TO CLIENT (edit before sending)","","Hi "+(v.contact||"there")+",","","Thank you for your time today. It was great tasting with you.");
    if(lv.length)L.push("","The bottles you liked: "+lv.join("; ")+".");
    if(mb.length)L.push("Worth another look: "+mb.join("; ")+".");
    if(oc.length)L.push("","Cases we discussed: "+oc.join("; ")+" (quantities and pricing to be confirmed).");
    if(sp.length)L.push("","Sample bottle"+(sp.length>1?"s":"")+" to send: "+sp.join("; ")+".");
    L.push("","Next step: "+(v.follow||"I will follow up with samples and availability").replace(/[.\s]+$/,"")+". Let me know if you have any questions.","","Best,");
  }
  return L.join("\n");
}
function vRefresh(){
  const sh=document.querySelector(".sheet"),top=sh?sh.scrollTop:0;
  if(S.sheet)renderSheet(S.sheet);
  const sh2=document.querySelector(".sheet");if(sh2)sh2.scrollTop=top;
  render();
}
const qtyRow=x=>`<div class="qty"><span>Cases</span><button data-a="vcase" data-v="${x.id}|-1" aria-label="Fewer cases">−</button><b>${x.c||0}</b><button data-a="vcase" data-v="${x.id}|1" aria-label="More cases">+</button><button class="smp ${x.sm?"on":""}" data-a="vsamp" data-v="${x.id}">🧪 Sample bottle</button></div>`;
function visitBlock(it){
  if(!S.staff)return "";
  const x=vItem(it.id);
  const rx=Object.keys(RX).map(k=>`<button class="rxb ${x&&x.r===k?"on":""}" data-a="vreact" data-v="${it.id}|${k}"><em>${RX[k][0]}</em>${RX[k][1]}</button>`).join("");
  return `<div class="card vblk"><h3>${S.visit?"Add to visit"+(S.visit.client?": "+esc(S.visit.client):""):"Add to a visit"}</h3><div class="rx">${rx}</div>${x?qtyRow(x):`<div class="qty"><span>Cases</span><button data-a="vcase" data-v="${it.id}|1">+ Add a case</button><button class="smp" data-a="vsamp" data-v="${it.id}">🧪 Sample bottle</button></div>`}${S.visit?`<button class="link" data-a="vgo" style="padding:4px 0 0">Open visit (${S.visit.items.length}) ›</button>`:`<p class="sub" style="margin:6px 0 0">Tap how the client reacted. This starts a visit.</p>`}</div>`;
}
function vRow(x){
  const it=BYID[x.id];if(!it)return "";
  const rx=Object.keys(RX).map(k=>`<button class="rxb ${x.r===k?"on":""}" data-a="vset" data-v="${x.id}|${k}"><em>${RX[k][0]}</em>${RX[k][1]}</button>`).join("");
  return `<div class="vit" style="--c:${TYPES[it.type].c}"><div class="vh"><span class="pic">${art(it)}</span><span class="vt"><small>${esc(it.brand)}</small><b>${esc(it.name)}</b><span>${esc(it.origin)}</span></span><button class="vx" data-a="vdel" data-v="${x.id}" aria-label="Remove">×</button></div><div class="rx">${rx}</div>${qtyRow(x)}<input type="text" data-vn="${x.id}" placeholder="Quick note (optional)" value="${esc(x.n)}"></div>`;
}
function vHist(v){
  const n=v.items.length;
  return `<div class="card vhist"><div><b>${esc(v.client||"Client")}</b><div class="sub" style="margin:0">${fmtD(v.date)} · ${n} bottle${n===1?"":"s"}</div></div><div class="vbt"><button class="btn alt sm" data-a="vhmail" data-v="${v.id}">Email</button><button class="btn alt sm" data-a="vreopen" data-v="${v.id}"${S.visit?" disabled":""}>Reopen</button><button class="btn alt sm" data-a="vhdel" data-v="${v.id}" aria-label="Delete visit">Delete</button></div></div>`;
}
function vTell(){
  const C=S.vchat,mic=(S.mic||SRC)?`<button class="vmicb ${C.listening?"on":""}" data-a="vmic" aria-label="Speak" ${C.busy?"disabled":""}>🎤</button>`:"";
  const msgs=C.msgs.length?`<div id="vmsgs" class="vmsgs">${msgsHTML(C)}</div>`:`<p class="sub" style="margin:2px 0 8px">Say the account, who you met, and the bottles. For example: <i>"Luigi's in Hawthorne, met Marco. He wants two cases of the Auxey-Duresses and a sample of the Montepulciano."</i> I'll fill in the visit and ask for anything missing.</p>`;
  return `<div class="tell"><div class="tbh"><span class="av">${BEAU("20 72 60 60",34,34)}</span><b>Tell Beau your order</b>${C.msgs.length?`<button class="link" data-a="vchatreset" style="margin-left:auto;padding:0">Clear chat</button>`:""}</div>${msgs}
  <div class="tbar">${mic}<textarea id="vq" rows="1" placeholder="Speak or type the order…" ${C.busy?"disabled":""}>${esc(C.draft)}</textarea>${C.busy?`<button class="vsb" data-a="vstop" aria-label="Stop">■</button>`:`<button class="vsb" data-a="vsend" aria-label="Send">➤</button>`}</div></div>`;
}
function vVisit(){
  const V=S.visit,hist=S.visits.length?`<h3 style="margin:18px 0 4px">Past visits</h3>${S.visits.slice(0,12).map(vHist).join("")}<button class="link" data-a="vhclear" style="padding:8px 0">Delete all past visits</button>`:"";
  if(!V)return `<h2>Log a visit</h2><p class="sub">Two ways to begin. Use whichever is quicker right now.</p>
  <div class="optt"><span>1</span><b>Speak or type the whole visit</b></div>
  ${vTell()}
  <div class="optor">or</div>
  <div class="optt"><span>2</span><b>Start with the account name</b></div>
  <div class="card"><label class="fl">Client or account</label><input type="text" id="vnew" placeholder="For example: Luigi's, Hawthorne" autocomplete="off"><button class="btn" style="width:100%;margin-top:10px" data-a="vstart">Start visit</button><p class="sub" style="margin:8px 0 0">Next you add bottles from Browse or Help me pick, or tell Beau what you discussed.</p></div>
  <div class="card" style="border-style:dashed"><b>New here? Try a sample visit</b><p class="sub" style="margin:4px 0 10px">Loads a practice visit to a Southern California distributor with cases and single-bottle samples. Add your email and send yourself the recap to see how it works.</p><button class="btn alt" style="width:100%" data-a="vsample">Load sample visit</button></div>${hist}`;
  const rows=V.items.map(vRow).join("")||`<div class="empty">No bottles yet. Add some from Browse or Pick, or tap a bottle and choose how the client reacted.</div>`;
  return `<div class="crumb"><h2 style="margin:0">Visit</h2><button class="link" data-a="vdiscard">Delete visit</button></div>
  ${V.sample?`<div class="card" style="background:#FFF6E0;border-color:#E8C873"><b>This is a practice visit</b><p class="sub" style="margin:4px 0 0">1. Scroll to <b>My details</b> and type your email.<br>2. Tap <b>Email me the recap</b>. A draft opens in your mail app.<br>3. Tap send in your mail app to receive it. You can also switch to <b>Me + client</b> and use your own email as the client to see the client version.<br>Tap <b>Delete visit</b> at the top when you are done.</p></div>`:""}<div class="card"><label class="fl">Client or account</label><input type="text" data-vf="client" value="${esc(V.client)}" placeholder="Client name"><label class="fl" style="margin-top:8px">Who did you meet? (optional)</label><input type="text" data-vf="contact" value="${esc(V.contact||"")}" placeholder="First name, for the thank-you note"><label class="fl" style="margin-top:8px">Client's email (optional)</label><input type="email" data-vf="email" value="${esc(V.email||"")}" placeholder="name@restaurant.com" autocomplete="off" autocapitalize="off"><div class="sub" style="margin:6px 0 0">${fmtD(V.date)}</div></div>
  ${vTell()}
  <div class="vsum"><b>${esc(vSum(V))}</b><button class="btn sm" data-a="vclient"${V.items.length?"":" disabled"}>👀 Show client</button></div>
  <div class="two" style="margin:8px 0"><button class="big" data-a="vadd" data-v="explore"><em>🔍</em><b>Browse</b><span>add bottles</span></button><button class="big" data-a="vadd" data-v="pick"><em>✨</em><b>Help me pick</b><span>add bottles</span></button></div>
  ${rows}
  <div class="card"><label class="fl">What did you talk about?</label><textarea data-vf="note" placeholder="Needs a by-the-glass red. Menu changes in January.">${esc(V.note)}</textarea><label class="fl" style="margin-top:8px">Follow up</label><input type="text" data-vf="follow" value="${esc(V.follow)}" placeholder="Send samples Friday"><label class="chk"><input type="checkbox" data-a="vshown"${V.shown?" checked":""}> Show my notes and follow-up on the client screen</label></div>
  <div class="card"><label class="fl">Who gets the email?</label><div class="seg"><button class="${V.cc?"":"on"}" data-a="vcc" data-v="0">Just me</button><button class="${V.cc?"on":""}" data-a="vcc" data-v="1">Me + client</button></div><div class="sub" style="margin:4px 0 10px">${V.cc?(V.email?"The client gets a clean summary of their picks (no internal notes). You are copied.":"Add the client's email above. The client gets a clean summary and you are copied."):"You get the full recap with your notes and a draft thank-you."}</div><label class="fl">My details</label><input type="text" data-rf="name" value="${esc(S.rep.name||"")}" placeholder="your name (for the sign-off)" autocomplete="name" style="margin-bottom:8px"><input type="email" data-rf="email" value="${esc(S.rep.email)}" placeholder="your email" autocomplete="email" style="margin-bottom:8px"><div class="sub" style="margin:6px 0 0">Saved on this phone only.</div></div>
  <button class="btn" style="width:100%" data-a="vmail">${V.cc?"✉️ Email client + me":"✉️ Email me the recap"}</button>
  <button class="btn alt" style="width:100%;margin:8px 0" data-a="vcopy">Copy recap</button>
  <button class="more" data-a="vfinish">Finish visit</button>
  <p class="sub" style="text-align:center">${V.cc?"Opens a draft in your mail app. Review it, then tap send.":"Your recap includes a draft thank-you note for the client."}</p>${hist}`;
}
function vClient(){
  const V=S.visit;if(!V)return "";
  const first=t=>{t=(t||"").replace(/\s+/g," ").trim();if(t.length<=150)return t;const c=t.slice(0,150),i=c.lastIndexOf(" ");return c.slice(0,i>80?i:150)+"…"};
  const picks=V.items.filter(x=>x.r==="love"||x.c||x.sm),maybes=V.items.filter(x=>x.r==="maybe"&&!x.c&&!x.sm);
  const card=x=>{
    const it=BYID[x.id];if(!it)return "";const c=TYPES[it.type].c;
    const tg=[];if(x.c)tg.push(`<span class="ct o">${x.c} case${x.c>1?"s":""}</span>`);if(x.sm)tg.push(`<span class="ct s">Sample bottle</span>`);
    return `<div class="cc" style="--c:${c}"><span class="pic">${art(it)}</span><span class="ct2"><small>${esc(it.brand)}</small><b>${esc(it.name)}</b><span class="og">${esc(it.origin)}</span><span class="st">${esc(it.sub||TYPES[it.type].n)}</span>${it.note?`<span class="nt">${esc(first(it.note))}</span>`:""}${tg.length?`<span class="tags">${tg.join("")}</span>`:""}${V.shown&&x.n?`<span class="qn">${esc(x.n)}</span>`:""}</span></div>`;
  };
  const t=vTot(V);
  return `<div class="cv"><button class="cvb" data-a="vback">‹ Back to my notes</button>
  <div class="cvh"><small>${fmtD(V.date)}</small><h1>${V.client?"Selected for "+esc(V.client):"Today's selections"}</h1><p>${esc(vSum(V))}</p></div>
  ${picks.length?`<h3>Your picks</h3>${picks.map(card).join("")}`:""}
  ${maybes.length?`<h3>Worth another look</h3>${maybes.map(card).join("")}`:""}
  ${V.shown&&(V.note||V.follow)?`<div class="cvn">${V.note?`<h3>What we talked about</h3><p>${esc(V.note)}</p>`:""}${V.follow?`<h3>Next steps</h3><p>${esc(V.follow)}</p>`:""}</div>`:""}
  <p class="cvf">Quantities are for discussion. Pricing and availability to be confirmed. Please enjoy responsibly. 21+.</p></div>`;
}
function vPillUpdate(){
  let el=$("vpill");const show=S.staff&&S.visit&&S.tab!=="visit"&&S.tab!=="ask"&&S.tab!=="client";
  if(!el){el=document.createElement("button");el.id="vpill";el.dataset.a="vgo";$("app").appendChild(el)}
  el.style.display=show?"":"none";
  if(show){el.innerHTML=`<i></i>${esc(S.visit.client||"Visit")} · ${esc(vSum(S.visit))} ›`}
}
function clientMailText(v){
  const L=["Hi "+(v.contact||"there")+",","","Thank you for your time today. Here is a recap of what we tasted and talked about.",""];
  const line=x=>{const it=BYID[x.id];return "- "+vName(x)+(it&&it.origin?" ("+it.origin+")":"")+(vTag(x)?" ["+vTag(x)+"]":"")+(v.shown&&x.n?": "+x.n:"")};
  const picks=v.items.filter(x=>x.r==="love"||x.c||x.sm),mb=v.items.filter(x=>x.r==="maybe"&&!x.c&&!x.sm);
  if(picks.length){L.push("YOUR PICKS");picks.forEach(x=>L.push(line(x)));L.push("")}
  if(mb.length){L.push("WORTH ANOTHER LOOK");mb.forEach(x=>L.push(line(x)));L.push("")}
  if(v.shown&&v.note)L.push("WHAT WE TALKED ABOUT",v.note,"");
  L.push("NEXT STEPS",(v.shown&&v.follow)?v.follow:"I will follow up with availability and pricing.","");
  L.push("Quantities are for discussion. Pricing and availability to be confirmed. Please enjoy responsibly. 21+.","","Best,",S.rep.name||"");
  return L.join("\n");
}
function vSend(kind,v){
  v=v||S.visit;if(!v)return;
  const subj="Visit recap: "+(v.client||"Client")+" ("+fmtD(v.date)+")";
  let url;
  if(kind==="mail"&&v.cc&&v.email){
    url="mailto:"+encodeURIComponent(v.email)+"?"+(S.rep.email?"cc="+encodeURIComponent(S.rep.email)+"&":"")+"subject="+encodeURIComponent("Your selections from today: "+(v.client||""))+"&body="+encodeURIComponent(clientMailText(v));
  }
  else if(kind==="mail")url="mailto:"+encodeURIComponent(S.rep.email||"")+"?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(recapText(v,true));
  location.href=url;
}

/* ---------- help ---------- */
const HELPFOR={home:"home",ask:"ask",pick:"pick",explore:"browse",learn:"learn",taste:"taste",quiz:"quiz",map:"map",pair:"learn",visit:"visit"};
function helpFiltered(){
  const ws=String(S.helpq||"").toLowerCase().split(/\s+/).filter(Boolean);
  return HELP.filter(h=>{
    if(!ws.length)return true;
    const blob=(h.title+" "+h.summary+" "+h.steps.join(" ")+" "+h.tips.join(" ")+" "+h.kw).toLowerCase();
    return ws.every(w=>blob.indexOf(w)>-1);
  });
}
function helpBody(h){
  const go=h.tab&&(!h.team||S.staff)?`<button class="btn sm" data-a="helpgo" data-v="${h.tab}">Take me there</button>`:"";
  return `<div class="hb"><ol>${h.steps.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>${h.tips.length?`<ul class="tips">${h.tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}${go}</div>`;
}
function helpListHTML(){
  const L=helpFiltered(),auto=S.helpq&&L.length<=3;
  if(!L.length)return `<div class="empty">Nothing matches "${esc(S.helpq)}".<br><button class="link" data-a="helpbeau">Ask Beau instead ›</button></div>`;
  return L.map(h=>{
    const open=S.helpopen===h.id||auto;
    return `<div class="hs ${open?"open":""}" id="hs_${h.id}"><button class="hh" data-a="hopen" data-v="${h.id}"><span class="hi">${h.icon}</span><span class="ht"><b>${esc(h.title)}</b><small>${esc(h.summary)}</small></span>${h.team?`<em class="tm">Team</em>`:""}<i>›</i></button>${open?helpBody(h):""}</div>`;
  }).join("");
}
function vHelp(){
  const wn=WHATSNEW.map(w=>`<div class="wn"><b>${esc(w.d)}</b><ul>${w.t.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
  return `<div class="crumb"><button class="link" data-a="helpback">‹ Back</button></div><h2>How to use Beau</h2><p class="sub">Search, or tap a topic.</p>
  <input id="hq" class="search" type="search" placeholder="Search help: voice, cases, email…" value="${esc(S.helpq||"")}" autocomplete="off">
  <div id="hlist">${helpListHTML()}</div>
  <h3 style="margin:18px 0 6px">What's new</h3><div class="card">${wn}</div>`;
}
/* ---------- render ---------- */
const VNAV=["visit","Visit",'<path d="M9 4h6v3H9z"/><path d="M7 5.5H5v15h14v-15h-2"/><path d="M9 12l2 2 4-4"/>'];
function render(){
  if((S.tab==="visit"||S.tab==="client")&&!S.staff)S.tab="home";
  if(S.tab==="client"&&!S.visit)S.tab="visit";
  document.body.classList.toggle("cvmode",S.tab==="client");
  document.body.classList.toggle("helpmode",S.tab==="help");
  $("view").innerHTML=({help:vHelp,client:vClient,visit:vVisit,ask:vAsk,home:vHome,pick:vPick,explore:vExplore,pair:vPair,map:vMap,learn:vLearn,taste:vTaste,quiz:vQuiz})[S.tab]();
  if(S.tab!=="help"&&S.tab!=="client"&&HELPFOR[S.tab]){const h=$("view").querySelector(":scope > h2, :scope > .crumb > h2, :scope > .askhead h2, :scope > .hero h2");if(h)h.insertAdjacentHTML("beforeend",` <button class="hq" data-a="helpfor" data-v="${HELPFOR[S.tab]}" aria-label="Help for this screen">?</button>`)}
  const ft=document.querySelector(".foot");if(ft)ft.style.display=S.tab==="ask"?"none":"";
  $("nav").innerHTML=(S.staff?NAV.concat([VNAV]):NAV).map(n=>`<button data-a="tab" data-v="${n[0]}" class="${(NAVON[S.tab]||S.tab)===n[0]?"on":""}"><svg viewBox="0 0 24 24">${n[2]}</svg>${n[1]}</button>`).join("");
  vPillUpdate();
}
function renderSheet(id){
  $("modal").innerHTML=id?sheet(BYID[id]):"";
  document.body.style.overflow=id?"hidden":"";
  S.sheet=id||null;
}
function saveFavs(){SV("ptg_fav",Array.from(S.favs))}

/* ---------- actions ---------- */
const H={
 noop(){},
 vsample(){if(S.visit)return;S.visit=sampleVisit();saveVisit();render();window.scrollTo(0,0)},
 vstart(){const t=$("vnew");S.visit=newVisit(t?t.value.trim():"");saveVisit();render();window.scrollTo(0,0)},
 vgo(){S.tab="visit";renderSheet(null);render();window.scrollTo(0,0)},
 vadd(v){S.tab=v;render();window.scrollTo(0,0)},
 vreact(v){
   const a=v.split("|"),id=a[0],k=a[1];if(!S.visit)S.visit=newVisit("");
   const x=vItem(id);
   if(!x)S.visit.items.push({id:id,r:k,n:"",c:0,sm:false});
   else if(x.r===k&&!x.c&&!x.sm)S.visit.items=S.visit.items.filter(y=>y.id!==id);
   else x.r=k;
   saveVisit();vRefresh();
 },
 vcase(v){
   const a=v.split("|"),id=a[0],d=+a[1];if(!S.visit)S.visit=newVisit("");
   let x=vItem(id);if(!x){x={id:id,r:"love",n:"",c:0,sm:false};S.visit.items.push(x)}
   x.c=Math.max(0,Math.min(99,(x.c||0)+d));if(x.c&&x.r==="no")x.r="love";
   saveVisit();vRefresh();
 },
 vsamp(v){
   if(!S.visit)S.visit=newVisit("");
   let x=vItem(v);if(!x){x={id:v,r:"love",n:"",c:0,sm:false};S.visit.items.push(x)}
   x.sm=!x.sm;if(x.sm&&x.r==="no")x.r="love";
   saveVisit();vRefresh();
 },
 vclient(){if(S.visit&&S.visit.items.length){S.tab="client";render();window.scrollTo(0,0)}},
 vback(){S.tab="visit";render();window.scrollTo(0,0)},
 vshown(){S.visit.shown=!S.visit.shown;saveVisit();render()},
 vset(v){const a=v.split("|"),x=vItem(a[0]);if(x){x.r=a[1];saveVisit();render()}},
 vdel(v){S.visit.items=S.visit.items.filter(y=>y.id!==v);saveVisit();render()},
 vdiscard(){if(confirm("Delete this visit? It will not be saved and cannot be undone.")){S.visit=null;saveVisit();render()}},
 vfinish(){
   const V=S.visit;if(!V)return;
   if(!V.items.length&&!V.note&&!confirm("This visit is empty. Finish anyway?"))return;
   S.visits.unshift(V);S.visit=null;saveVisit();render();window.scrollTo(0,0);
 },
 vreopen(v){if(S.visit)return;const i=S.visits.findIndex(x=>String(x.id)===String(v));if(i<0)return;S.visit=S.visits.splice(i,1)[0];saveVisit();render();window.scrollTo(0,0)},
 vhdel(v){const x=S.visits.find(y=>String(y.id)===String(v));if(!x)return;if(confirm("Delete the visit with "+(x.client||"this client")+"? This cannot be undone.")){S.visits=S.visits.filter(y=>String(y.id)!==String(v));saveVisit();render()}},
 vhclear(){if(S.visits.length&&confirm("Delete all "+S.visits.length+" past visits? This cannot be undone.")){S.visits=[];saveVisit();render()}},
 vhmail(v){const x=S.visits.find(y=>String(y.id)===String(v));if(x)vSend("mail",Object.assign({},x,{cc:false}))},
 vmail(){const V=S.visit;if(V.cc&&!V.email){alert("Add the client's email first, or switch to Just me.");return}if(!S.rep.email&&!confirm("No email saved for you. Your mail app will ask. Continue?"))return;vSend("mail")},
 vcopy(){
   const t=recapText(S.visit,true);
   const done=()=>{const b=document.querySelector('[data-a="vcopy"]');if(b){b.textContent="Copied ✓";setTimeout(()=>{b.textContent="Copy"},1600)}};
   if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done,()=>{});else done();
 },
 asksend(){const t=$("askq");askSend(t?t.value:S.chat.draft)},
 asksug(v){askSend(SUGS[+v])},
 askreset(){const C=S.chat;if(C.ctl)C.ctl.abort();S.chat={msgs:[],busy:false,draft:"",ctl:null,listening:false};render();window.scrollTo(0,0)},
 askstop(){if(S.chat.ctl)S.chat.ctl.abort()},
 askgo(){S.tab="ask";renderSheet(null);render();window.scrollTo(0,0)},
 askbottle(v){const it=BYID[v];S.tab="ask";renderSheet(null);render();askSend("Explain "+it.brand+" "+it.name+" ("+v+") to a beginner: what it tastes like, what to eat with it, and one similar bottle.","Tell me about "+it.name)},
 help(){if(S.tab!=="help")S.helpfrom=S.tab;S.tab="help";S.helpq="";S.helpopen=null;renderSheet(null);render();window.scrollTo(0,0)},
 helpfor(v){if(S.tab!=="help")S.helpfrom=S.tab;S.tab="help";S.helpq="";S.helpopen=v;renderSheet(null);render();setTimeout(()=>{const e=$("hs_"+v);if(e)e.scrollIntoView({block:"start"})},30)},
 helpback(){S.tab=S.helpfrom&&S.helpfrom!=="help"?S.helpfrom:"home";render();window.scrollTo(0,0)},
 hopen(v){S.helpopen=S.helpopen===v?null:v;const l=$("hlist");if(l)l.innerHTML=helpListHTML();const e=$("hs_"+v);if(e&&S.helpopen===v)e.scrollIntoView({block:"nearest"})},
 helpgo(v){S.tab=v;render();window.scrollTo(0,0)},
 helpbeau(){S.chat.draft=S.helpq||"";S.tab="ask";render();window.scrollTo(0,0)},
 askmic(){voiceStart(S.chat,()=>$("askq"),".askbar .mic",null)},
 vmic(){voiceStart(S.vchat,()=>$("vq"),".vmicb",()=>H.vsend())},
 vsend(){const t=$("vq");askSend(t?t.value:S.vchat.draft,null,"order")},
 vstop(){if(S.vchat.ctl)S.vchat.ctl.abort()},
 vchatreset(){const C=S.vchat;if(C.ctl)C.ctl.abort();S.vchat={msgs:[],busy:false,draft:"",ctl:null,listening:false};render()},
 vcc(v){if(S.visit){S.visit.cc=v==="1";saveVisit();render()}},

 pkfood(v){S.pk={step:1,food:v,like:null,off:0,ord:null};render();window.scrollTo(0,0)},
 pklike(v){S.pk.like=v;S.pk.step=2;S.pk.off=0;S.pk.ord=null;render();window.scrollTo(0,0)},
 pkback(){S.pk.step=Math.max(0,S.pk.step-1);S.pk.off=0;S.pk.ord=null;render();window.scrollTo(0,0)},
 pkreset(){S.pk={step:0,food:null,like:null,off:0,ord:null};render();window.scrollTo(0,0)},
 pkshuffle(){S.pk.ord=null;S.pk.off=0;render();window.scrollTo(0,0)},
 pkmore(){S.pk.off+=3;render();window.scrollTo(0,0)},
 savedgo(){S.tab="explore";S.fav=true;S.q="";S.type="all";S.shown=24;render();window.scrollTo(0,0)},
 learnstart(){S.tab="learn";S.open="grid";mark("grid");render();window.scrollTo(0,0)},

 tab(v){if(v==="explore")S.fav=false;S.tab=v;renderSheet(null);render();window.scrollTo(0,0)},
 type(v){S.type=v;S.fav=false;S.shown=24;render()},
 favs(){S.fav=!S.fav;if(S.fav)S.type="all";S.shown=24;render()},
 more(){S.shown+=24;$("grid").innerHTML=gridHTML()},
 open(v){S.mapSel=S.tab==="map"?S.mapSel:S.mapSel;renderSheet(v)},
 close(){renderSheet(null)},
 heart(v,el){
   if(S.favs.has(v))S.favs.delete(v);else S.favs.add(v);saveFavs();
   if(el.dataset.keep){renderSheet(v)}
   if(S.tab==="explore"){const g=$("grid");if(g)g.innerHTML=gridHTML();const c=document.querySelector(".chips");if(c)c.innerHTML=chipRow()}
 },
 food(v){S.food=S.food===v?null:v;S.pshown=24;render()},
 pmore(){S.pshown+=24;render()},
 goexplore(v){S.q=v;S.type="all";S.fav=false;S.shown=24;S.tab="explore";renderSheet(null);render();window.scrollTo(0,0)},
 dot(v){S.mapSel=v;render()},
 mtoggle(v){S.hide[v]=!S.hide[v];render()},
 acc(v){S.open=S.open===v?null:v;if(v==="grid"&&S.open)mark("grid");render()},
 blind(){S.tt.blind=!S.tt.blind;render()},
 startflight(v){
   const f=flights().find(x=>x.id===v);
   if(!f||!f.items.length)return;
   S.tt.flight=f;S.tt.idx=0;S.tt.step=0;S.tt.stage="run";
   S.tt.ans=f.items.map(()=>({sight:"",aro:[],sweet:3,body:3,acid:3,tannin:0,finish:"Medium",txt:""}));
   render();window.scrollTo(0,0);
 },
 sight(v){S.tt.ans[S.tt.idx].sight=v;render()},
 aro(v){const a=S.tt.ans[S.tt.idx].aro,i=a.indexOf(v);if(i>-1)a.splice(i,1);else a.push(v);render()},
 fin(v){S.tt.ans[S.tt.idx].finish=v;render()},
 tback(){if(S.tt.step>0){S.tt.step--;render();window.scrollTo(0,0)}},
 tnext(){
   const T=S.tt;
   if(T.step===3){const t=$("txt");if(t)T.ans[T.idx].txt=t.value}
   if(T.step<4){T.step++}
   else if(T.idx<T.flight.items.length-1){T.idx++;T.step=0}
   else{T.stage="done";mark("taste")}
   render();window.scrollTo(0,0);
 },
 tastereset(){S.tt.stage="pick";S.tt.flight=null;render();window.scrollTo(0,0)},
 qstart(){startQuiz(false);render();window.scrollTo(0,0)},
 qretest(){startQuiz(true);if(!S.qz.queue.length)S.qz=null;render()},
 qexit(){S.qz=null;render()},
 ans(v){
   const Z=S.qz,q=Z.queue[0];if(Z.picked!==null)return;
   Z.picked=+v;
   const first=!Z.seen[q.key];
   let missed=LS("ptg_missed",[]);
   if(Z.picked===q.a){
     if(first){Z.firstRight++}
     missed=missed.filter(m=>m.key!==q.key);
   }else{
     Z.retries+=first?1:0;
     if(!missed.some(m=>m.key===q.key)){missed.push(q);if(missed.length>30)missed.shift()}
   }
   if(first){Z.firstSeen++}
   Z.seen[q.key]=true;
   SV("ptg_missed",missed);
   render();
 },
 qnext(){
   const Z=S.qz,q=Z.queue.shift();
   if(Z.picked!==q.a){
     const again=Object.assign({},q);
     const o=shuffle(q.o.map((t,i)=>({t:t,c:i===q.a})));
     again.o=o.map(x=>x.t);again.a=o.findIndex(x=>x.c);
     Z.queue.push(again);
   }
   Z.picked=null;
   if(!Z.queue.length){Z.done=true;mark("quiz")}
   render();window.scrollTo(0,0);
 }
};

document.addEventListener("click",e=>{
  const el=e.target.closest("[data-a]");if(!el)return;
  const a=el.dataset.a;
  if(a==="close"&&el.classList.contains("sheet-bg")&&e.target!==el)return;
  if(H[a]){e.stopPropagation&&0;H[a](el.dataset.v,el,e)}
});
document.addEventListener("keydown",e=>{
  if(e.key==="Enter"&&!e.shiftKey&&e.target&&e.target.id==="vq"){e.preventDefault();H.vsend();return}
  if(e.key==="Enter"&&!e.shiftKey&&e.target&&e.target.id==="askq"){e.preventDefault();H.asksend();return}
  if(e.key==="Enter"&&e.target.matches&&e.target.matches("[data-a][role=button]"))e.target.click();
  if(e.key==="Escape"&&S.sheet)renderSheet(null);
});
document.addEventListener("input",e=>{
  const t=e.target;
  if(t.id==="hq"){S.helpq=t.value;S.helpopen=null;const l=$("hlist");if(l)l.innerHTML=helpListHTML()}
  else if(t.id==="vq"){S.vchat.draft=t.value;t.style.height="auto";t.style.height=Math.min(t.scrollHeight,100)+"px"}
  else if(t.id==="askq"){S.chat.draft=t.value;t.style.height="auto";t.style.height=Math.min(t.scrollHeight,110)+"px"}
  else if(t.dataset&&t.dataset.vf&&S.visit){S.visit[t.dataset.vf]=t.value;saveVisit();vPillUpdate()}
  else if(t.dataset&&t.dataset.vn){const x=vItem(t.dataset.vn);if(x){x.n=t.value;saveVisit()}}
  else if(t.dataset&&t.dataset.rf){S.rep[t.dataset.rf]=t.value.trim();SV("ptg_rep",S.rep)}
  else if(t.id==="q"){S.q=t.value;S.shown=24;$("grid").innerHTML=gridHTML()}
  else if(t.dataset&&t.dataset.sl){S.tt.ans[S.tt.idx][t.dataset.sl]=+t.value;const l=$("sl_"+t.dataset.sl);if(l)l.textContent=t.value}
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.dataset&&t.dataset.sel==="ax"){S.ax=t.value;S.mapSel=null;render()}
});

$("count").textContent=ITEMS.length+" products";
render();
})();
