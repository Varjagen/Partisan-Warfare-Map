{
const $=id=>document.getElementById(id);
const V=/[?&]v=(\w+)/.exec(document.currentScript?.src||'')?.[1]||'',Q=V?'?v='+V:'';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// evidence groups, strongest first
const STR=[
 {n:'Confirmed or strong evidence',st:['Confirmed','Strongly corroborated']},
 {n:'Credible claim',st:['Credible claim']},
 {n:'Claim with photo or video',st:['Claim with photo or video']},
 {n:'Unverified claim',st:['Unverified claim','Discredited']},
 {n:'Disputed',st:['Disputed']}];
const SAY={'Confirmed':'Strong evidence shows that this happened.','Strongly corroborated':'Several sources support that this happened.','Credible claim':'The report is credible, but it has not been confirmed.','Claim with photo or video':'The group or source showed a picture, but the claim has not been confirmed.','Unverified claim':'Only a claim. Nothing found so far backs it up.','Disputed':'Sources disagree about what happened or whether it was resistance.','Discredited':'Shown to be wrong.'};
const PER=[['2014 to 2021',2014,2021],['2022',2022,2022],['2023',2023,2023],['2024',2024,2024],['2025',2025,2025],['2026 on',2026,9999]];
const PAL={light:{s:['#8c0a1c','#e8433c','#f2a024','#8a929b','#2f78d6'],p:['#4a3aa7','#0b7a43','#e0b400','#f07f00','#7a2f0b','#e85fb0'],t:['#8c0a1c', '#e8433c', '#f07f00', '#e0b400', '#1f4fb0', '#4fa8e8', '#8a929b', '#a0601c', '#0b7a43', '#6cc08b', '#e85fb0', '#7d4bd0'],sea:'#dfe5ea',land:'#f1f2f2',ua:'#fbfbfa',edge:'#8d969f',reg:'#b9c0c7',riv:'#b7c8d6',road:'#d9d2c6',ink:'#15181c',mute:'#59616a',halo:'#ffffffe6',gap:'#ffffff',hill:.16,occ:'#d3222f',lib:'#2f78d6'},
 dark:{s:['#ff3347','#ff8f7a','#f7bd4f','#8f98a2','#5fa3ff'],p:['#9385ec','#3fb57c','#ffd92e','#ff9a3d','#c4744c','#f59ad0'],t:['#ff3347', '#ff8f7a', '#ff9a3d', '#ffd92e', '#4d86ff', '#8fd0ff', '#8f98a2', '#c08a55', '#2fa86a', '#a5e6bd', '#f59ad0', '#a98aff'],sea:'#0f1114',land:'#1c1f23',ua:'#25292e',edge:'#6c757e',reg:'#454c54',riv:'#2f3d4a',road:'#3b3a36',ink:'#f2f3f4',mute:'#a9b0b8',halo:'#15181ce0',gap:'#1a1d21',hill:.42,occ:'#ff3347',lib:'#5fa3ff'}};
const mq=matchMedia('(prefers-color-scheme:dark)'),isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':mq.matches};
let P=PAL[isDark()?'dark':'light'];
// name and 24px icon per type, in the order of the database categories
const CAT=[['Armed action','M12 2a1 1 0 0 1 1 1v2.100A7 7 0 0 1 18.900 11H21v2h-2.100A7 7 0 0 1 13 18.900V21h-2v-2.100A7 7 0 0 1 5.100 13H3v-2h2.100A7 7 0 0 1 11 5.100V3a1 1 0 0 1 1-1zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4z'],
['Sabotage','M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 1-10z'],
['Demonstration','M7 5a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zm10 0a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5zm-5 2.500a2.800 2.800 0 1 1 0 5.600 2.800 2.800 0 0 1 0-5.600zM2.500 18c0-4 2-7 4.500-7 .9 0 1.700.3 2.400.9-1.700 1.300-2.700 3.500-2.900 6.100zm19 0h-4c-.2-2.600-1.200-4.800-2.900-6.100.7-.6 1.500-.9 2.400-.9 2.500 0 4.500 3 4.500 7zM8 20c0-3.500 1.700-5.900 4-5.900s4 2.400 4 5.900z'],
['Symbolic act','M5 2h2v1.500c4-2 7 2 12 0V14c-5 2-8-2-12 0v8H5z'],
['Information passing','M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm0-2.200a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z'],
['Leaflets and material','M5 2h10l4 4v16H5zm3 7v1.800h8V9zm0 4v1.800h8V13zm0 4v1.800h5V17z'],
['Other nonviolent resistance','M12 21C5 16 2.500 12.500 2.500 8.800A4.800 4.800 0 0 1 12 6.500a4.800 4.800 0 0 1 9.500 2.300C21.500 12.500 19 16 12 21z'],
['Strike or labor action','M14.500 3a5.500 5.500 0 0 1 5.200 7.300l-3.400-3.400-2.400 2.400 3.200 3.200a5.500 5.500 0 0 1-5.300-.8L5.500 18 6 21l-3-3 7.800-7.600A5.500 5.500 0 0 1 14.500 3z'],
['Refusal to cooperate','M12 2.500a9.500 9.500 0 1 0 0 19 9.500 9.500 0 0 0 0-19zM6 10.500h12v3H6z'],
['Civil disobedience','M7.500 11V5.500a1.300 1.300 0 0 1 2.600 0V10h.6V3.800a1.300 1.300 0 0 1 2.600 0V10h.6V5a1.300 1.300 0 0 1 2.600 0v6.500l1.300-1.600c1-1.200 2.700-.1 2 1.200L16.500 18a6 6 0 0 1-5 3.500c-3.500 0-5.500-2-5.500-5.500V9a1 1 0 0 1 1.500-.9z'],
['Cultural or language act','M12 6C9.500 4.300 6 4 2.500 4.500v14C6 18 9.500 18.300 12 20c2.500-1.700 6-2 9.500-1.500v-14C18 4 14.500 4.300 12 6zm-1 1.700v9.500c-2-.9-4.200-1.200-6.500-1.100V6.300C7 6.200 9.200 6.600 11 7.700z'],
['Resistance to mobilization','M6.500 4 12 9.500 17.500 4 20 6.500 14.500 12l5.500 5.500-2.500 2.500-5.500-5.500L6.500 20 4 17.500 9.500 12 4 6.500z']];
const ALLC=[...CAT.keys()];
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
const day=d=>{const[y,m,g]=d.split('-');return(g?+g+' ':'')+(m?MON[m-1]+' ':'')+y};
const when=r=>{const s=day(r.date),p=r.prec||'';return p==='Week'?'Week of '+s:p.startsWith('Range')?'From '+s:p==='Season'?'About '+s:s};
const num=n=>n.toLocaleString('en-US');
const reg=r=>r.region.replace('Autonomous Republic of Crimea','Crimea').replace(' (city)','');
const place=r=>r.place?r.place.replace(/ Raion$/,' district'):reg(r);
const where=r=>place(r)===reg(r)?reg(r):place(r)+', '+reg(r);
let D=[],F=[],ALL=[],META,GEO,byId=new Map,MAXY=2026;const Y0=2014;
const PN=['Town','District center','No position'];
const GLYPH=['<circle cx="12" cy="12" r="8"/>','<circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="4"/>','<path d="M5 6h14v2.500H5zM5 11h14v2.500H5zM5 16h14v2.500H5z"/>','<path d="M12 3l9 9-9 9-9-9z"/>'];
const S={s:new Set(STR.keys()),c:new Set(ALLC),p:new Set([0,1,2]),free:true,q:'',cc:'',y0:Y0,y1:2026,by:'e'};
const narrow=()=>innerWidth<=860;
// the three ways to color: filter key, heading, value of a record, names, palette, CSS variable
const BY={e:['s','Evidence',r=>r.s,STR.map(x=>x.n),'s','s'],y:['y','Year',r=>r.pe,PER.map(x=>x[0]),'p','p'],t:['c','Type of resistance',r=>r.type,CAT.map(x=>x[0]),'t','t']};
const G=r=>BY[S.by][2](r),NG=()=>BY[S.by][3].length,COL=()=>P[BY[S.by][4]],col=i=>`var(--${BY[S.by][5]}${i})`,GN=i=>BY[S.by][3][i],ecol=i=>`var(--s${i})`;

/* ---------- filtering ---------- */
const text=r=>r.x??=(r.title+' '+r.id+' '+where(r)+' '+(r.text||'')).toLowerCase();
function pass(r,skip){
  if(skip!=='s'&&!S.s.has(r.s))return false;
  if(skip!=='c'&&!S.c.has(r.type))return false;
  if(!r.free&&skip!=='p'&&!S.p.has(r.t))return false;
  if(S.cc&&reg(r)!==S.cc)return false;
  if(skip!=='y'&&(r.y<S.y0||r.y>S.y1))return false;
  if(S.q&&!S.q.split(/\s+/).every(w=>text(r).includes(w)))return false;
  return true;
}
let cur=[],curF=[];
const filtered=()=>S.s.size<STR.length||S.c.size<CAT.length||S.p.size<3||!S.free||S.q||S.cc||S.y0>Y0||S.y1<MAXY;
function apply(play){
  cur=D.filter(r=>pass(r));curF=S.free?F.filter(r=>pass(r)):[];ALL.forEach(r=>r.on=false);cur.forEach(r=>r.on=true);curF.forEach(r=>r.on=true);
  facets();bars();
  $('n').textContent=num(cur.length);
  const nd=cur.filter(r=>r.t===2).length;
  $('span').textContent=S.y0===S.y1?`in ${S.y0}`:`${S.y0} to ${S.y1}`;
  $('mc').textContent=`${num(cur.length)} shown${nd?`, ${nd} of them only in the list`:''}`;
  $('n').title=nd?`${nd} of these have no position and are only in the list`:'';
  $('reset').hidden=!filtered();
  if(!play)layoutKey++;   // while playing, dots keep their seats
  repaint();if(map)settle();
}
function facets(){
  const tally=(skip,f)=>{const m={};for(const r of D)if(pass(r,skip)){const v=f(r);m[v]=(m[v]||0)+1}return m};
  const[gk,gh]=BY[S.by],s=tally(gk,G),ev=tally('s',r=>r.s),c=tally('c',r=>r.type),p=tally('p',r=>r.t),nf=F.filter(r=>pass(r)).length;
  const at=document.activeElement?.dataset?.v&&[document.activeElement.dataset.k,document.activeElement.dataset.v];
  const onG=i=>gk!=='y'?S[gk].has(i):PER[i][1]<=S.y1&&PER[i][2]>=S.y0;
  $('fh').textContent=gh;$('ec').hidden=gk==='s';$('tc').hidden=gk==='c';
  $('mix').innerHTML=Array.from({length:NG()},(_,i)=>`<i style="background:${col(i)};flex:${onG(i)?s[i]||0:0} 0 0"></i>`).join('');
  $('fs').innerHTML=Array.from({length:NG()},(_,i)=>`<button class="f" data-k="${gk}" data-v="${i}" aria-pressed="${onG(i)}"><i style="background:${col(i)}"></i>${GN(i)}<span>${num(s[i]||0)}</span></button>`).join('');
  $('fe').innerHTML=STR.map((x,i)=>`<button class="chip" data-k="s" data-v="${i}" aria-pressed="${S.s.has(i)}">${x.n}<span>${num(ev[i]||0)}</span></button>`).join('');
  $('fc').innerHTML=CAT.map((x,k)=>`<button class="chip" data-k="c" data-v="${k}" aria-pressed="${S.c.has(k)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${x[1]}"/></svg>${x[0]}<span>${num(c[k]||0)}</span></button>`).join('');
  $('fp').innerHTML=PN.map((x,i)=>`<button class="chip" data-k="p" data-v="${i}" aria-pressed="${S.p.has(i)}"><svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[i]}</svg>${x}<span>${num(p[i]||0)}</span></button>`).join('')
    +`<button class="chip" data-k="free" data-v="0" aria-pressed="${S.free}" title="Counted separately"><svg viewBox="0 0 24 24" aria-hidden="true">${GLYPH[3]}</svg>Not occupied at the time<span>+${nf}</span></button>`;
  if(at)$('side').querySelector(`[data-k="${at[0]}"][data-v="${at[1]}"]`)?.focus({preventScroll:true});
}
$('side').addEventListener('click',e=>{const by=e.target.closest('[data-by]');if(by){S.by=by.dataset.by;document.querySelectorAll('[data-by]').forEach(b=>b.setAttribute('aria-checked',b===by));$('bars').innerHTML='';dots.sort((a,b)=>G(a.r)-G(b.r));apply();const o=last,h=sel;if(!$('draw').classList.contains('shut')){if(!h&&o)list(o.r,o.n,o.o)}return}
  const b=e.target.closest('[data-k]');if(!b)return;b.focus();stop();
  const k=b.dataset.k,v=+b.dataset.v;
  if(k==='free')S.free=!S.free;
  else if(k==='y'){const[,a,z]=PER[v],m=Math.min(z,MAXY);if(S.y0===a&&S.y1===m){S.y0=Y0;S.y1=MAXY}else{S.y0=a;S.y1=m}}
  else{const all=k==='c'?ALLC:k==='s'?[...STR.keys()]:[0,1,2],set=S[k];
    if(set.size===all.length)S[k]=new Set([v]);else{set.has(v)?set.delete(v):set.add(v);if(!set.size)S[k]=new Set(all)}} // first click isolates
  apply()});

/* ---------- timeline ---------- */
const N=()=>MAXY-Y0+1;
function bars(){
  const m=NG(),b=Array.from({length:N()},()=>Array(m).fill(0));for(const r of D)if(pass(r,'y'))b[r.y-Y0][G(r)]++;
  const top=Math.max(1,...b.map(x=>x.reduce((a,c)=>a+c)));
  if($('bars').children.length!==b.length)$('bars').innerHTML=b.map(()=>`<i>${Array.from({length:m},(_,j)=>`<u style="background:${col(j)}"></u>`).join('')}</i>`).join('');
  b.forEach((x,i)=>{const e=$('bars').children[i],y=Y0+i;e.className=y<S.y0||y>S.y1?'off':'';x.forEach((c,j)=>{e.children[j].style.height=c/top*94+'%'})});
  $('win').style.left=(S.y0-Y0)/N()*100+'%';$('win').style.right=(MAXY-S.y1)/N()*100+'%';
  for(const k of['y0','y1']){$(k).setAttribute('aria-valuenow',S[k]);$(k).setAttribute('aria-valuemin',Y0);$(k).setAttribute('aria-valuemax',MAXY)}
}
const PL='<svg viewBox="0 0 24 24"><path d="M8 5.200v13.600a1 1 0 0 0 1.500.9l11-6.800a1 1 0 0 0 0-1.800l-11-6.800a1 1 0 0 0-1.500.9z"/></svg>',PA='<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.500" height="14" rx="1.500"/><rect x="13.500" y="5" width="4.500" height="14" rx="1.500"/></svg>';
let timer=0;
const stop=()=>{if(timer){clearInterval(timer);timer=0;layoutKey++;repaint()}$('play').innerHTML=PL;$('play').setAttribute('aria-label','Play the timeline');$('big').className=''};
$('play').onclick=()=>{if(timer)return stop();if(S.y1>=MAXY)S.y1=S.y0<MAXY?S.y0:(S.y0=Y0);$('play').innerHTML=PA;$('play').setAttribute('aria-label','Pause the timeline');
  const show=()=>{$('big').textContent=S.y1;$('big').className='on'};
  if(narrow())shut();apply();show();timer=setInterval(()=>{if(S.y1>=MAXY){stop();return apply()}S.y1++;apply(true);show()},1100)};
{let drag=null;const yr=e=>{const b=$('tw').getBoundingClientRect();return(e.clientX-b.left)/b.width*N()};
 $('tw').addEventListener('pointerdown',e=>{stop();const f=yr(e),k=e.target.id;
   if(k==='y0'||k==='y1')drag={k};else if(k==='win'&&(S.y0>Y0||S.y1<MAXY))drag={k:'win',f,y0:S.y0,y1:S.y1};else{const y=Y0+Math.max(0,Math.min(N()-1,Math.floor(f)));S.y0=S.y1=y;drag={k:'new',y};apply()}
   $('tw').setPointerCapture(e.pointerId);e.preventDefault()});
 $('tw').addEventListener('pointermove',e=>{if(!drag)return;const f=yr(e),o=S.y0+'/'+S.y1;
   if(drag.k==='y0')S.y0=Math.min(S.y1,Math.max(Y0,Y0+Math.round(f)));
   else if(drag.k==='y1')S.y1=Math.max(S.y0,Math.min(MAXY,Y0-1+Math.round(f)));
   else if(drag.k==='win'){const d=Math.max(Y0-drag.y0,Math.min(MAXY-drag.y1,Math.round(f-drag.f)));S.y0=drag.y0+d;S.y1=drag.y1+d}
   else{const y=Y0+Math.max(0,Math.min(N()-1,Math.floor(f)));S.y0=Math.min(y,drag.y);S.y1=Math.max(y,drag.y)}
   if(o!==S.y0+'/'+S.y1)apply()});
 for(const t of['pointerup','pointercancel'])$('tw').addEventListener(t,()=>drag=null);
 for(const k of['y0','y1'])$(k).onkeydown=e=>{const d={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[e.key];if(!d)return;e.preventDefault();stop();const v=S[k]+d;if(k==='y0'?v>=Y0&&v<=S.y1:v<=MAXY&&v>=S.y0){S[k]=v;apply()}}}

let qt;$('q').oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{S.q=e.target.value.trim().toLowerCase();apply()},160)};
$('cty').onchange=e=>{S.cc=e.target.value;apply();if(S.cc)frame(S.cc)};
$('reset').onclick=()=>{stop();Object.assign(S,{s:new Set(STR.keys()),c:new Set(ALLC),p:new Set([0,1,2]),free:true,q:'',cc:'',y0:Y0,y1:MAXY});$('q').value='';$('cty').value='';apply()};
$('about').onclick=()=>{$('dlg').showModal();$('dlg').scrollTop=0};$('dlgx').onclick=()=>$('dlg').close();
$('fb').onclick=()=>document.body.classList.add('filters');$('done').onclick=()=>document.body.classList.remove('filters');

/* ---------- base map ---------- */
let map;
const pad=()=>narrow()?{top:135,bottom:$('draw').classList.contains('shut')?190:innerHeight*.66,left:10,right:10}:{top:40,bottom:165,left:366,right:$('draw').classList.contains('shut')?30:436};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const fly=(b,z)=>map.fitBounds([[b[0],b[1]],[b[2],b[3]]],{padding:pad(),maxZoom:z||10,duration:calm?0:1000});
// the opening view keeps the occupied area whole and uses the rest of the width for the country west of it
const HOME=(()=>{const s=44.1,n=52.2,e=40.4,my=a=>Math.log(Math.tan(Math.PI/4+a*Math.PI/360))*180/Math.PI,p=pad(),h=innerHeight-p.top-p.bottom,w=innerWidth-p.left-p.right;return[Math.max(22,Math.min(30.4,e-w/h*(my(n)-my(s)))),s,e,n]})(),VIEWS={'All':HOME,'Crimea':[32.4,44.3,36.7,46.3],'South':[31.4,45.9,37.3,48],'Donbas':[36.6,46.8,40.3,50.1],'Kharkiv':[35.4,48.9,38.4,50.5],'North, 2022':[29.2,50,35.6,52.4]};
$('gos').innerHTML=Object.keys(VIEWS).map(k=>`<button>${k}</button>`).join('');
$('gos').onclick=e=>{const v=VIEWS[e.target.textContent];if(v)fly(v)};
{const f=$('fold'),set=(shut,save)=>{$('go').classList.toggle('shut',shut);f.setAttribute('aria-expanded',!shut);f.ariaLabel=f.title=(shut?'Show':'Hide')+' the regions';if(save)try{localStorage.regions=shut?'shut':'open'}catch{}};
 f.onclick=()=>set(!$('go').classList.contains('shut'),true);let s;try{s=localStorage.regions}catch{}if(s==='shut')set(true)}
$('zoom').onclick=e=>{if(e.target.ariaLabel==='Zoom in')map.zoomIn();else if(e.target.ariaLabel)map.zoomOut()};
function hatch(c){const v=document.createElement('canvas');v.width=v.height=16;const g=v.getContext('2d');g.strokeStyle=c;g.lineWidth=2;for(const o of[-16,0,16]){g.beginPath();g.moveTo(o,16);g.lineTo(o+16,0);g.stroke()}return g.getImageData(0,0,16,16)}
function paint(){const p=P;if(!map?.getLayer('land'))return;
  const s=(l,k,v)=>map.setPaintProperty(l,k,v);
  s('bg','background-color',p.sea);s('land','fill-color',p.land);s('ua','fill-color',p.ua);s('lib','fill-color',p.lib);s('libL','line-color',p.lib);s('lake','fill-color',p.sea);s('riv','line-color',p.riv);s('road','line-color',p.road);s('inner','line-color',p.reg);s('bord','line-color',p.edge);s('outer','line-color',p.mute);s('hover','line-color',p.ink);s('selL','line-color',p.occ);
  s('hill','raster-opacity',p.hill);if(map.hasImage('hatch'))map.removeImage('hatch');map.addImage('hatch',hatch(p.occ),{pixelRatio:2});
}
function rethem(){P=PAL[isDark()?'dark':'light'];paint();repaint()}
mq.addEventListener('change',rethem);new MutationObserver(rethem).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
const OB={};   // region name: box
const frame=n=>{const b=OB[n];if(b)fly(b)};
const merc=(la,lo)=>[(lo+180)/360*512,(.5-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))/(2*Math.PI))*512];

/* ---------- dots ---------- */
const cv=$('dots'),g=cv.getContext('2d');
let towns=[],dots=[],layoutKey=0,layouts=new Map,queued=false,W2=0,H2=0,labels=[],labT=0,hot=null,sel=null;
const rad=z=>Math.max(narrow()?1.700:2,Math.min(10,(narrow()?2.600:3.300)+(z-5.300)*1.350));
const SOFT=.8;   // how far close piles lean apart: 0 mixes them, 1 parts them
function layout(z){ // every dot finds its own free spot near its place; close piles first lean away from each other
  const key=z+'|'+layoutKey;if(layouts.has(key))return layouts.get(key);
  if(layouts.size>24)layouts.clear();
  const live=timer?dots:dots.filter(d=>d.r.on),step=rad(z)*2+(z<6?.6:1.200),n=live.length,s=2**z,X=new Float64Array(n),Y=new Float64Array(n),HX=new Float64Array(n),HY=new Float64Array(n),pile=new Map;
  for(const d of live){const p=pile.get(d.w);if(p)p.n++;else pile.set(d.w,{x:d.w.m[0]*s,y:d.w.m[1]*s,hx:d.w.m[0]*s,hy:d.w.m[1]*s,n:1,k:0})}
  const L=[...pile.values()];for(const p of L)p.R=step*.56*Math.sqrt(p.n)*SOFT;
  if(SOFT)for(let it=0;it<60;it++){const pull=.08*(1-it/60);
    for(let i=0;i<L.length;i++){const a=L[i];a.x+=(a.hx-a.x)*pull;a.y+=(a.hy-a.y)*pull;for(let j=0;j<i;j++){const b=L[j],m=a.R+b.R;let dx=b.x-a.x,dy=b.y-a.y;if(dx>m||dx<-m||dy>m||dy<-m)continue;let q=Math.hypot(dx,dy);if(q>=m)continue;if(q<.01){dx=.01;dy=0;q=.01}const k=(m-q)/q*.5,f=b.n/(a.n+b.n);a.x-=dx*k*f;a.y-=dy*k*f;b.x+=dx*k*(1-f);b.y+=dy*k*(1-f)}}}
  live.forEach((d,i)=>{const p=pile.get(d.w),k=p.k++,a=k*2.39996,q=step*.56*Math.sqrt(k);HX[i]=p.x;HY[i]=p.y;X[i]=p.x+q*Math.cos(a);Y[i]=p.y+q*Math.sin(a)});
  const H=16384,head=new Int32Array(H),next=new Int32Array(n),T=240,cell=(x,y)=>(Math.imul(x,73856093)^Math.imul(y,19349663))&(H-1);
  for(let it=0;it<T;it++){const pull=it<60?.03*(1-it/60):0;let hit=0;head.fill(-1);
    for(let i=0;i<n;i++){X[i]+=(HX[i]-X[i])*pull;Y[i]+=(HY[i]-Y[i])*pull;const h=cell(Math.floor(X[i]/step),Math.floor(Y[i]/step));next[i]=head[h];head[h]=i}
    for(let i=0;i<n;i++){const cx=Math.floor(X[i]/step),cy=Math.floor(Y[i]/step);
      for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let j=head[cell(cx+a,cy+b)];j>=0;j=next[j])if(j>i){let dx=X[j]-X[i],dy=Y[j]-Y[i],q=dx*dx+dy*dy;if(q<step*step){q=Math.sqrt(q)||.01;if(q<step*.97)hit++;const m=(step-q)/q*.5;dx=dx*m||.1;dy*=m;X[i]-=dx;Y[i]-=dy;X[j]+=dx;Y[j]+=dy}}}
    if(!hit&&!pull)break}
  const o=new Map;live.forEach((d,i)=>o.set(d,[X[i]-d.w.m[0]*s,Y[i]-d.w.m[1]*s]));layouts.set(key,o);return o;
}
const repaint=()=>{if(!queued){queued=true;requestAnimationFrame(draw)}};
const REST=[0,0];let was=true;
function size(){const k=Math.min(2,devicePixelRatio||1);W2=innerWidth;H2=innerHeight;cv.width=W2*k;cv.height=H2*k;g.setTransform(k,0,0,k,0,0)}
function draw(){
  queued=false;if(!towns.length||!map)return;
  const z=map.getZoom(),z0=map.isZooming()?Math.max(3,Math.min(12,Math.floor(z*4)/4)):z,f=Math.max(0,Math.min(1,(2**(z-z0)-1)/(2**.25-1))),A=layout(z0),B=f>.01&&z0<12?layout(z0+.25):A,r=rad(z),C=COL(),n=NG();
  g.clearRect(0,0,W2,H2);let moving=false;
  for(const w of towns){const p=map.project([w.lo,w.la]);w.x=p.x;w.y=p.y;w.v=p.x>-150&&p.y>-150&&p.x<W2+150&&p.y<H2+150}
  const K=[0,1,2].map(()=>Array.from({length:n},()=>[]));   // filled, hollow, diamond
  for(const d of dots){const on=d.r.on;d.a+=((on?1:0)-d.a)*(calm?1:.22);if(Math.abs((on?1:0)-d.a)<.02)d.a=on?1:0;else moving=true;d.vis=false;
    const a=A.get(d)||B.get(d)||REST,b=B.get(d)||a,ox=a[0]+(b[0]-a[0])*f,oy=a[1]+(b[1]-a[1])*f;
    if(d.a===0){d.ox=ox;d.oy=oy;continue}
    const ex=ox-d.ox,ey=oy-d.oy;if(ex*ex+ey*ey>.3&&!calm){d.ox+=ex*.3;d.oy+=ey*.3;moving=true}else{d.ox=ox;d.oy=oy}
    if(!d.w.v)continue;d.x=d.w.x+d.ox;d.y=d.w.y+d.oy;d.vis=true;K[d.r.free?2:d.r.t][G(d.r)].push(d)}
  const disc=(L,k)=>{g.beginPath();for(const d of L){const q=(r+k)*d.a;if(q<=0)continue;g.moveTo(d.x+q,d.y);g.arc(d.x,d.y,q,0,6.2832)}};
  const dia=(L,k)=>{g.beginPath();for(const d of L){const q=(r*1.250+k)*d.a;g.moveTo(d.x,d.y-q);g.lineTo(d.x+q,d.y);g.lineTo(d.x,d.y+q);g.lineTo(d.x-q,d.y);g.closePath()}};
  g.fillStyle=P.gap;disc([...K[0],...K[1]].flat(),r>3?1.100:.6);g.globalAlpha=.9;g.fill();dia(K[2].flat(),1.500);g.fill();g.globalAlpha=1;
  for(let i=n-1;i>=0;i--){g.fillStyle=C[i];disc(K[0][i],0);g.fill();dia(K[2][i],0);g.fill();const lw=Math.max(1.100,r*.38);g.strokeStyle=C[i];g.lineWidth=lw;disc(K[1][i],-lw/2);g.stroke()}
  if(r>=7){for(const[k,Q]of K.entries())if(k<2)for(let i=0;i<n;i++)for(const d of Q[i]){const s=r*(k?1.050:1.250)/24;g.save();g.translate(d.x-12*s,d.y-12*s);g.scale(s,s);g.fillStyle=k?C[i]:P.gap;g.fill(ICON[d.r.type],'evenodd');g.restore()}}
  const mark=(d,w)=>{if(d.vis){g.beginPath();g.arc(d.x,d.y,r+w,0,6.2832);g.strokeStyle=P.ink;g.lineWidth=2;g.stroke()}};
  if(sel)for(const d of dots)if(d.r===sel)mark(d,4);
  if(hot)for(const d of hot)mark(d,hot.length>1?.5:2.500);
  text2();
  if(moving)repaint();else if(was)settle();   // choose labels once the dots have come to rest
  was=moving;
}
const CITY=[['Kyiv',50.45,30.52],['Kharkiv',49.99,36.23],['Chernihiv',51.49,31.29],['Sumy',50.91,34.80],['Poltava',49.59,34.55],['Dnipro',48.46,35.04],['Zaporizhzhia',47.84,35.14],['Kryvyi Rih',47.91,33.39],['Cherkasy',49.44,32.06],['Kramatorsk',48.74,37.58],['Mykolaiv',46.97,32],['Odesa',46.48,30.73]];
const AREA=[['Crimea',45.33,34.1],['Kherson Oblast',46.75,33.2],['Zaporizhzhia Oblast',47.45,35.9],['Donetsk Oblast',48.1,37.5],['Luhansk Oblast',49.05,38.95],['Kharkiv Oblast',49.6,36.4],['Dnipropetrovsk Oblast',48.5,34.7],['Sumy Oblast',51.05,34],['Chernihiv Oblast',51.3,32],['Kyiv Oblast',50.1,30.8],['Mykolaiv Oblast',47.5,31.9],['Odesa Oblast',46.9,30.2],['Russia',51.3,38.9],['Russia',46.6,40.8],['Belarus',52.6,29.5],['Romania',45.2,27],['Moldova',47.1,28.6],['Sea of Azov',46.05,36.7,1],['Black Sea',44.1,32.3,1]];
/* labels are chosen when the map settles, and only follow it in between */
function pick(){
  labels=[];const z=map.getZoom(),cell=22,occ=new Map,r=rad(z),taken=[];
  for(const d of dots)if(d.vis&&d.a>.5){const k=Math.floor(d.x/cell)+','+Math.floor(d.y/cell);occ.set(k,(occ.get(k)||0)+1)}
  const cost=(x0,y0,x1,y1)=>{let c=0;for(let i=Math.floor(x0/cell);i<=Math.floor(x1/cell);i++)for(let j=Math.floor(y0/cell);j<=Math.floor(y1/cell);j++)c+=occ.get(i+','+j)||0;return c};
  const hit=q=>taken.some(o=>q[0]<o[2]&&q[2]>o[0]&&q[1]<o[3]&&q[3]>o[1]);
  const L0=narrow()?0:356,T0=narrow()?130:20,B0=H2-(narrow()?190:165),free=(x,y)=>x>L0&&x<W2-10&&y>T0&&y<B0;
  // towns: the name sits below or above its pile
  const used=new Set,min=z<5.800?(narrow()?25:12):z<6.600?5:z<7.500?2:1;
  for(const w of[...towns].sort((a,b)=>b.live-a.live)){if(!w.v||w.live<min||used.has(w.n))continue;let lo=-1e9,hi=1e9,m=0;for(const d of w.d)if(d.vis&&d.a>.5){lo=Math.max(lo,d.y);hi=Math.min(hi,d.y);m++}if(!m)continue;
    const big=w.live>=12,fs=big?12:11,tw=w.n.length*fs*.53;let best=null,bc=1e9;
    const on=w.live>=40&&z<6.600;if(on&&w.n.endsWith(' district'))continue;   // a big pile carries its name on the town itself
    for(const dy of on?[0,12,-12]:[lo-w.y+r+9,hi-w.y-r-9]){const q=[w.x-tw/2-4,w.y+dy-8,w.x+tw/2+4,w.y+dy+8];if(!free(q[0],w.y+dy)||!free(q[2],w.y+dy)||hit(q))continue;const c=cost(q[0]+6,q[1]+3,q[2]-6,q[3]-3);if(on&&best)continue;if(c<bc){bc=c;best=[dy,q]}}
    if(!best||bc>(w.live>=40?1e9:big?14:4))continue;taken.push(best[1]);used.add(w.n);labels.push({lo:w.lo,la:w.la,t:w.n,dy:best[0],fs,k:big?'c':'t',w0:w})}
  for(const[n,la,lo]of CITY){if(used.has(n))continue;const p=map.project([lo,la]);const q=[p.x-n.length*3.300,p.y-19,p.x+n.length*3.300,p.y+3];if(!free(p.x,p.y)||hit(q)||cost(...q)>1)continue;taken.push(q);labels.push({lo,la,t:n,dy:-10,fs:11,k:'b',pt:1})}
  if(z<9)for(const[n,la,lo,w]of AREA){const p=map.project([lo,la]),q=[p.x-n.length*3.500-6,p.y-9,p.x+n.length*3.500+6,p.y+9];if(!free(q[0],p.y)||!free(q[2],p.y)||hit(q)||cost(...q)>2)continue;taken.push(q);labels.push({lo,la,t:n,fs:11,k:w?'w':'a'})}
  repaint();
}
const settle=()=>{clearTimeout(labT);labT=setTimeout(()=>{for(const w of towns)w.live=w.d.reduce((s,d)=>s+(d.r.on?1:0),0);pick()},timer?0:300)};
function text2(){
  g.textBaseline='middle';g.textAlign='center';g.lineJoin='round';
  for(const l of labels){const p=map.project([l.lo,l.la]),y=p.y+(l.dy||0);
    if(l.pt){g.beginPath();g.arc(p.x,p.y,2.200,0,6.3);g.fillStyle=P.mute;g.fill()}
    g.font=`${l.k==='w'?'italic ':''}${l.k==='c'?600:l.k==='t'?500:400} ${l.fs}px Geist,system-ui,sans-serif`;
    g.lineWidth=l.k==='c'?3.500:3;g.strokeStyle=P.halo;if(l.k!=='w')g.strokeText(l.t,p.x,y);g.fillStyle=l.k==='c'||l.k==='t'?P.ink:P.mute;g.fillText(l.t,p.x,y)}
}

/* ---------- pointer ---------- */
function under(x,y,slack){let b=null,m=slack**2;for(const d of dots)if(d.vis&&d.a>.5){const q=(d.x-x)**2+(d.y-y)**2;if(q<m){m=q;b=d}}
  if(!b)return null;if(rad(map.getZoom())<4.600){const L=b.w.d.filter(d=>d.vis&&d.a>.5);if(L.length>1)return L}return[b]}
const land=pt=>{const n=map.queryRenderedFeatures(pt,{layers:['ua']})[0]?.properties.n;return n&&REGN.has(n)?n:null};
const inReg=(r,n)=>reg(r)===n||n==='Crimea'&&reg(r)==='Sevastopol';
let REGN=new Set,hc=null;
const extra=r=>r.free?' Not occupied at the time.':r.t===1?' Shown at the center of the area, not the exact place.':'';
function over(e){
  if(!D.length)return;const{x,y}=e.point,h=under(x,y,rad(map.getZoom())+3),c=h?null:land(e.point);
  if(c!==hc){map.setFilter('hover',['==',['get','n'],c||'-']);hc=c}
  if((h?.[0])!==(hot?.[0])||h?.length!==hot?.length){hot=h;repaint()}
  map.getCanvas().style.cursor=h||c?'pointer':'';const t=$('tip');if(!h&&!c){t.className='';return}
  if(h?.length===1){const r=h[0].r;t.innerHTML=`${esc(r.title)}<small>${esc(when(r))}, ${esc(place(r))}. ${esc(r.status)}.${extra(r)}</small>`}
  else if(h)t.innerHTML=`${esc(h[0].w.n)}<small>${h.length} incidents. Click to read.</small>`;
  else t.innerHTML=`${esc(c)}<small>${num(cur.filter(r=>inReg(r,c)).length)} incidents. Click to read.</small>`;
  t.className='on';const w=t.offsetWidth,hh=t.offsetHeight;t.style.transform=`translate(${Math.min(innerWidth-w-8,Math.max(8,x+14))}px,${y+18+hh>innerHeight?y-hh-12:y+18}px)`;
}
function click(e){$('tip').className='';const{x,y}=e.point,h=under(x,y,rad(map.getZoom())+(narrow()?9:3));
  if(h){last=null;const w=h[0].w;if(narrow()?y>innerHeight*.3:x>innerWidth-450)setTimeout(()=>focus([w.lo,w.la],map.getZoom()),0);return h.length===1?show(h[0].r.id,null):list(h.map(d=>d.r),w.n,{ll:[w.lo,w.la]})}
  const c=land(e.point);if(c)region(c);else shut()}
function region(c){const L=[...cur,...curF].filter(r=>inReg(r,c));if(L.length)list(L,c,{cc:c});frame(c)}

/* ---------- panel ---------- */
let last=null;
const open=(t,back)=>{$('draw').classList.remove('shut');document.body.classList.add('drawn');document.body.classList.remove('filters');$('dt').textContent=t;$('back').hidden=!back;$('db').scrollTop=0};
const mark=n=>map.setFilter('selL',['==',['get','n'],n||'-']);
function shut(){if($('draw').classList.contains('shut'))return;$('draw').classList.add('shut');document.body.classList.remove('drawn');mark();sel=null;last=null;history.replaceState(null,'','#');repaint()}
$('close').onclick=shut;$('back').onclick=()=>last&&list(last.r,last.n,last.o);
$('listall').onclick=()=>list([...cur,...curF],'All shown',{});
const row=r=>`<button class="row" data-i="${esc(r.id)}"><i style="background:${col(G(r))}"></i><span><b>${esc(r.title)}</b><small>${esc(when(r))}. ${esc(where(r))}${r.free?'. Not occupied at the time':''}</small></span></button>`;
function list(rs,name,o){
  last={r:rs,n:name,o};sel=null;mark(o.cc);const by=(a,b)=>b.date.localeCompare(a.date),B=rs.filter(r=>!r.free&&r.t===2).sort(by),k=o.cc&&B.length<rs.length?B.length:0,s=k?[...rs.filter(r=>r.free||r.t!==2).sort(by),...B]:[...rs].sort(by),at=s.length-k;let n=0;
  open(`${num(s.length)} incident${s.length===1?'':'s'}`,false);$('zoomto').hidden=!(o.cc||o.ll);$('zoomto').onclick=()=>o.cc?frame(o.cc):focus(o.ll,9);history.replaceState(null,'','#');
  const c=Array.from({length:NG()},(_,i)=>s.filter(r=>G(r)===i).length);
  $('db').innerHTML=`<p class="lead">${esc(name)}</p><div class="mix">${c.map((v,i)=>v?`<i title="${GN(i)}: ${v}" style="background:${col(i)};flex:${v} 0 0"></i>`:'').join('')}</div>${k?`<p class="sm">The last ${k} in this list name only the region and are not on the map.</p>`:''}<div id="rows"></div><button class="txt" id="more" style="height:44px">Show more</button>`;
  const add=()=>{let h='';for(const r of s.slice(n,n+80)){if(k&&n===at)h+=`<h4>No position (${k})</h4>`;h+=row(r);n++}$('rows').insertAdjacentHTML('beforeend',h);$('more').hidden=n>=s.length};
  add();$('more').onclick=add;repaint();
}
$('db').addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b)show(b.dataset.i,last)});
const focus=(ll,z)=>map.easeTo({center:ll,zoom:z,padding:pad(),duration:calm?0:900});
function show(id,from){
  const r=byId.get(id);if(!r)return;if(!from)last=null;sel=r;mark();
  const k=[4,3,2,1,0][r.s],pos=r.free?r.free+'. Counted separately.':r.t===2?'No position, because the sources name no place or only a region.':r.t===1?`The dot is at the center of the ${r.gen===2?'community':r.place?'district':'city'}, not where it happened.`:'';
  const link=/^https?:\/\//.test(r.url||'');
  open('Incident '+id,!!from);$('zoomto').hidden=r.lo==null;$('zoomto').onclick=()=>focus([r.lo,r.la],9);
  $('db').innerHTML=`<h3>${esc(r.title)}</h3><p class="sm" style="font-size:14.5px">${esc(when(r))}. ${esc(where(r))}</p>
  <div class="grade"><b><i style="background:${ecol(r.s)}"></i>${esc(r.status)}</b>${SAY[r.status]||''}${r.s<4?`<div class="meter" aria-hidden="true">${[1,2,3,4].map(i=>`<i style="${i<=k?`background:${ecol(r.s)}`:''}"></i>`).join('')}</div><div class="ends sm"><span>Weak evidence</span><span>Strong evidence</span></div>`:''}</div>
  <p>${esc(r.text||'')}</p>${r.note?`<h4>Why it is disputed</h4><p>${esc(r.note)}</p>`:''}
  <dl><dt>Type</dt><dd>${esc(r.tl||CAT[r.type][0])}</dd><dt>Place</dt><dd>${esc(where(r))}${pos?`<br><span class="sm">${esc(pos)}</span>`:''}</dd></dl>
  <h4>Main source</h4>${link?`<a class="src" href="${esc(r.url)}" target="_blank" rel="noopener"><b>${esc(r.org||'Open the source')}</b><span>${esc(new URL(r.url).hostname.replace(/^www\./,''))}</span></a>`:`<div class="src"><b>${esc(r.org||'Not stated')}</b><span>Link withheld because it names a private person</span></div>`}`;
  history.replaceState(null,'','#'+id);repaint();
}
const fromHash=()=>{const r=byId.get(location.hash.slice(1));if(!r)return;show(r.id,null);if(r.lo!=null)focus([r.lo,r.la],8)};
addEventListener('hashchange',fromHash);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('dlg').open){document.body.classList.remove('filters');shut()}});

/* ---------- start ---------- */
const ICON=CAT.map(c=>new Path2D(c[1]));
const get=n=>fetch(n+'.json'+Q).then(r=>{if(!r.ok)throw new Error(n);return r.json()});
async function start(){
  try{
    let done=0;const step=p=>p.then(v=>{$('lb').style.width=++done/4*100+'%';return v});
    const[m,inc,geo]=await Promise.all(['meta','incidents','geo'].map(n=>step(get(n))));
    META=m;GEO=geo;ALL=inc;
    ALL.forEach(r=>{r.s=Math.max(0,STR.findIndex(s=>s.st.includes(r.status)));r.y=+r.date.slice(0,4);r.pe=PER.findIndex(p=>r.y<=p[2]);r.t=r.lo==null?2:r.gen||!r.place?1:0;byId.set(r.id,r);if(r.y>MAXY)MAXY=r.y});
    D=ALL.filter(r=>!r.free);F=ALL.filter(r=>r.free);S.y1=MAXY;REGN=new Set(ALL.map(reg));
    const T=new Map;for(const r of[...ALL].sort((a,b)=>a.s-b.s))if(r.lo!=null){const k=r.la+','+r.lo+','+(r.t===1);let w=T.get(k);if(!w)T.set(k,w={la:r.la,lo:r.lo,n:place(r),d:[],m:merc(r.la,r.lo)});const d={r,w,a:0,ox:0,oy:0};w.d.push(d);dots.push(d)}
    towns=[...T.values()];
    for(const n of REGN){let b=[180,90,-180,-90];const add=(x,y)=>b=[Math.min(b[0],x),Math.min(b[1],y),Math.max(b[2],x),Math.max(b[3],y)];
      for(const f of geo.obl.features)if(f.properties.n===n)JSON.stringify(f.geometry.coordinates).match(/\[[\d.]+,[\d.]+\]/g).forEach(s=>add(...JSON.parse(s)));
      if(b[0]>b[2])ALL.filter(r=>reg(r)===n&&r.lo!=null).forEach(r=>{add(r.lo-.2,r.la-.15);add(r.lo+.2,r.la+.15)});if(b[0]<b[2])OB[n]=b}
    const src=Object.fromEntries(Object.entries(geo).map(([k,d])=>[k,{type:'geojson',data:d,tolerance:.2}])),none=['==',['get','n'],'-'];
    const img=(n,b)=>({type:'image',url:new URL(n+Q,document.baseURI).href,coordinates:[[b[0],b[3]],[b[2],b[3]],[b[2],b[1]],[b[0],b[1]]]});
    const w=(a,b)=>['interpolate',['linear'],['zoom'],5,a,9,b],ln=(id,wd,x={})=>({id,type:'line',source:id,paint:{'line-width':wd},layout:{'line-join':'round'},...x});
    map=new maplibregl.Map({container:'map',attributionControl:false,minZoom:3.500,maxZoom:12,maxBounds:[[2.200,36.200],[63.800,60.800]],dragRotate:false,pitchWithRotate:false,renderWorldCopies:false,fadeDuration:0,bounds:[[HOME[0],HOME[1]],[HOME[2],HOME[3]]],fitBoundsOptions:{padding:pad()},
      style:{version:8,sources:{...src,relief:img('relief.webp',m.relief),front:img('front.webp',m.front),far:img('front-far.webp',m.front)},
      layers:[{id:'bg',type:'background'},{id:'land',type:'fill',source:'land',paint:{'fill-antialias':false}},{id:'ua',type:'fill',source:'obl',paint:{'fill-antialias':false}},{id:'hill',type:'raster',source:'relief'},
        {id:'lib',type:'fill',source:'lib',paint:{'fill-opacity':.2}},{id:'libL',type:'line',source:'lib',paint:{'line-width':w(1,1.800)}},{id:'far',type:'raster',source:'far',maxzoom:6.800,paint:{'raster-fade-duration':0}},{id:'front',type:'raster',source:'front',minzoom:6.800,paint:{'raster-fade-duration':0}},{id:'pre',type:'fill',source:'pre',paint:{'fill-opacity':.34}},
        {id:'lake',type:'fill',source:'lake'},ln('riv',w(.7,1.600)),ln('road',w(.6,1.400)),ln('inner',w(.8,1.400)),ln('bord',w(.8,1.400)),ln('outer',w(1,1.800)),
        {id:'selL',type:'line',source:'obl',filter:none,paint:{'line-width':2.500}},{id:'hover',type:'line',source:'obl',filter:none,paint:{'line-width':1.800}}]}});
    map.touchZoomRotate.disableRotation();map.keyboard.disableRotation?.();
    await new Promise(ok=>{map.once('load',ok);setTimeout(()=>map.isStyleLoaded()?ok():0,8000)});step(Promise.resolve());
    paint();map.setPaintProperty('pre','fill-pattern','hatch');
    size();map.on('render',repaint);map.on('move',repaint);map.on('moveend',settle);map.on('resize',()=>{size();settle();repaint()});map.on('mousemove',over);map.on('mouseout',()=>{$('tip').className='';hot=null;repaint()});map.on('click',click);
    $('up').textContent=`${Y0} to ${MAXY}, updated ${day(m.updated)}`;document.querySelectorAll('.fd').forEach(e=>e.textContent=day(m.frontDate));
    const np=D.filter(r=>r.t===2).length;$('nopos').textContent=`${np} incidents are not on the map, because no source names a place or they cover a whole region. They are counted, and you can read them in the list.`;
    $('free').textContent=`${F.length} acts happened in places that Russia did not hold at the time, such as Odesa, Mykolaiv and Svatove in 2014. They are not part of the ${num(D.length)}.`;
    $('srcs').textContent=`Incident database, version ${m.version}, ${day(m.updated)}.`;
    const cc={};D.forEach(r=>cc[reg(r)]=(cc[reg(r)]||0)+1);Object.keys(cc).sort().forEach(k=>$('cty').add(new Option(`${k} (${cc[k]})`,k)));
    $('yrs').innerHTML=Array.from({length:N()},(_,i)=>Y0+i).filter(y=>!narrow()||(y-Y0)%3===0).map(y=>`<span style="left:${(y-Y0+.5)/N()*100}%">${y}</span>`).join('');
    stop();apply();document.fonts?.ready.then(settle);$('load').className='gone';fromHash();window.mapReady=true;
  }catch(e){console.error(e);$('load').className='';$('lt').textContent=window.WebGLRenderingContext?'The map could not be loaded. Reload the page to try again.':'This browser has 3D graphics turned off, which the map needs.'}
}
start();
}
