/* Chapters: each has id, title, html(), init(scene) and optional swipe(dir,scene) / key(e,scene) */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const cards=l=>`<div class="grid">${l.map(c=>`<button class="fc" aria-pressed="false"><span class="in"><span class="f"><span class="ic">${c[0]}</span><span><strong>${c[1]}</strong><small>Tap to reveal</small></span></span><span class="k"><strong>${c[1]}</strong><span>${c[2]}</span></span></span></button>`).join('')}</div><p class="cn"></p>`;
function tabs(el,names,cb,start=0){el.innerHTML=names.map(n=>`<button class="tab">${n}</button>`).join('');const t=$$('.tab',el);const sel=k=>{t.forEach((b,x)=>b.classList.toggle('on',x===k));cb(k)};t.forEach((b,k)=>b.onclick=()=>sel(k));sel(start)}
const ed=t=>`<span class="ed" contenteditable="true">${t}</span>`;
function openImg(s){const o=$('#lbx');$('img',o).src=s;o.hidden=false}
const OLD={
intro:{html:()=>`<div class="ctr"><div class="disc"></div><h1>Unlock your campus</h1><p class="lead" style="font-size:clamp(18px,2vw,28px);font-weight:600">A better storage experience for Applied Arts students.</p><button class="cta" id="st">Let’s start</button><p class="lead" style="font-size:14px">Creative Thinking · swipe or use the arrow keys</p></div>`,init(r){$('#st',r).onclick=()=>{r.classList.add('unl');setTimeout(()=>go(1),700)}}},
problem:{html:()=>`<h2>The problem</h2><p class="lead">A university day is long. Students carry everything with them between lectures and activities. Tap to see what ends up in the bag.</p><div class="bag" id="bg"></div><p class="beat" id="bt">Where does it all go?</p><div><button class="mini" id="ad" style="background:#ffc531;color:#1c1240">Add to the bag</button><button class="mini" id="rs" style="background:rgba(255,255,255,.2)">Empty bag</button></div>`,init(r){
const L=[['📚 Books','Heavy books go in first.'],['💻 Laptop','Then the laptop.'],['👜 Personal belongings','Then personal belongings.'],['📐 Drawing tools','Applied Arts students add drawing tools.'],['🖼️ Large materials','And large materials.'],['🗿 Models','And models.']];let n=0;
const bg=$('#bg',r),bt=$('#bt',r);
$('#ad',r).onclick=()=>{if(n>=L.length){bt.textContent='All of this, all day. Students need an accessible place to store it.';return}
bg.insertAdjacentHTML('beforeend',`<span>${L[n][0]}</span>`);bt.textContent=n===L.length-1?'All of this, all day. Students need an accessible place to store it.':L[n][1];n++};
$('#rs',r).onclick=()=>{n=0;bg.innerHTML='';bt.textContent='Where does it all go?'}}},
stats:{html:()=>`<img class="sw" src="${IMG2.swirl}" alt=""><h2>The numbers</h2><p class="lead">From our project. Tap each card to reveal.</p><div class="stats">${STATS.map((s,k)=>`<button class="sc" aria-label="Reveal statistic ${k+1}"><svg viewBox="0 0 120 120"><circle class="tr" cx="60" cy="60" r="54"/><circle class="rg" cx="60" cy="60" r="54"/></svg><b class="pc">0%</b><p>${s[1]}</p><span class="hid">Tap to reveal</span></button>`).join('')}</div><div><button class="mini" id="ra">Reveal all</button></div>`,init(r){
const run=(el,v)=>{let t0;const f=t=>{t0=t0||t;const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(v*(1-Math.pow(1-p,3)))+'%';p<1&&requestAnimationFrame(f)};requestAnimationFrame(f)};
const show=(c,k)=>{if(c.classList.contains('on'))return;c.classList.add('on');$('.rg',c).style.strokeDashoffset=339.3*(1-STATS[k][0]/100);run($('.pc',c),STATS[k][0])};
const cs=$$('.sc',r);cs.forEach((c,k)=>c.onclick=()=>show(c,k));
$('#ra',r).onclick=()=>cs.forEach((c,k)=>setTimeout(()=>show(c,k),k*500))}},
problems:{html:()=>`<h2>The three main problems</h2><div class="tabs" id="tb"></div><div class="pn" id="pv"></div>`,init(r){
const pv=$('#pv',r);const P=[
()=>{pv.innerHTML=`<div class="row"><div><h3>Unsuitable locker dimensions for Applied Arts tools</h3><p>Existing lockers are usually designed for books and regular bags. They cannot adequately accommodate large drawing boards, T-squares, or 3D models.</p><p><b>Try it: tap an item to put it in the locker.</b></p><div id="it"></div><p id="ms" style="font-weight:800"></p></div><div class="lkb" id="lb"></div></div>`;
const it=[['📚','Books',1],['🎒','Regular bag',1],['🖼️','Drawing board',0],['📐','T-square',0],['🗿','3D model',0]];
$('#it',pv).innerHTML=it.map((x,k)=>`<button class="mini" data-k="${k}">${x[0]} ${x[1]}</button>`).join('');
$$('[data-k]',pv).forEach(b=>b.onclick=()=>{const x=it[b.dataset.k],lb=$('#lb',pv);if(x[2]){lb.insertAdjacentHTML('afterbegin',`<span>${x[0]}</span>`);$('#ms',pv).textContent=x[1]+' fits.'}else{lb.classList.remove('shake');void lb.offsetWidth;lb.classList.add('shake');$('#ms',pv).textContent=x[0]+' '+x[1]+' doesn’t fit.'}})},
()=>{pv.innerHTML=`<div class="row"><div><h3>Limited internal space and lack of compartments</h3><p>The inside of lockers is often an empty box without shelves. Tools are placed on top of each other, potentially causing colors to spill and drawing boards to break or bend.</p><button class="mini" id="sa">Stack another tool</button><button class="mini" id="sh">Show shelves</button><button class="mini" id="sr">Reset</button><p id="ms" style="font-weight:800"></p></div><div class="lkb"><div class="stk" id="sk"></div></div></div>`;
const T=['📚','🎨','📐','🖼️','🧴','🗿'];let n=0,sf=false;const sk=$('#sk',pv),m=$('#ms',pv);
const up=()=>{sk.className='stk'+(sf?' sf':'')+(n>3&&!sf?' bad':'');sk.innerHTML=T.slice(0,n).map(x=>`<span>${x}</span>`).join('');m.textContent=sf?'Compartments keep tools apart.':n>3?'Colors may spill. Boards may bend.':''};
$('#sa',pv).onclick=()=>{n=Math.min(n+1,6);up()};$('#sh',pv).onclick=()=>{sf=!sf;up()};$('#sr',pv).onclick=()=>{n=0;sf=false;up()}},
()=>{pv.innerHTML=`<div class="row"><div><h3>Insufficient number of lockers compared to the number of students</h3><p>The continuous increase in Applied Arts students means available lockers are fewer than needed, leaving many students unable to find one.</p><button class="mini" id="go2">Hand out the lockers</button><button class="mini" id="rs2">Reset</button><p style="font-size:14px">Illustration only. Real numbers: ${ed('[add if available]')}</p></div><div class="dots" id="dt"></div></div>`;
const d=$('#dt',pv),draw=h=>d.innerHTML=Array.from({length:12},(_,k)=>`<span>${h?(k<5?'🔑':'😟'):'🧑‍🎨'}</span>`).join('');draw(0);
$('#go2',pv).onclick=()=>draw(1);$('#rs2',pv).onclick=()=>draw(0)}];
tabs($('#tb',r),['1. Dimensions','2. Internal space','3. Number of lockers'],k=>P[k]())}},
process:{html:()=>`<h2>The creative thinking process</h2><p class="lead">We used morphological analysis: split the locker into parts, explore ideas for each part, then combine them. Tap a part to see our sketches.</p><div class="tabs" id="tb"></div><div class="sk" id="sk"></div><div><button class="mini" id="sf">Shuffle a combination</button><button class="mini" id="fl">View the full sketch</button></div><div id="cb"></div>`,init(r){
const sk=$('#sk',r);const opn=openImg;
tabs($('#tb',r),CATS,k=>{const c=CATS[k];sk.innerHTML=IMG[c].map((s,n)=>`<figure data-s="${n}"><img src="${s}" alt="${c} sketch ${n+1}"><figcaption>${c==='Solutions'?'Alternative '+(n+1):c+' option '+(n+1)}</figcaption></figure>`).join('');$$('figure',sk).forEach(f=>f.onclick=()=>opn(IMG[c][f.dataset.s]))});
$('#fl',r).onclick=()=>opn(IMG.full);
$('#sf',r).onclick=()=>{const p=()=>Math.floor(Math.random()*4);$('#cb',r).innerHTML=`<p class="lead">A random mix of one Body, one Door and one Lock. Just an experiment, not a design decision.</p><div class="sk" style="margin-top:10px">${['Body','Door','Lock'].map(c=>`<figure><img src="${IMG[c][p()]}" alt=""><figcaption>${c}</figcaption></figure>`).join('')}</div>`}}},
alt:{key(e,r){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();r._mv(e.key==='ArrowDown'?1:-1)}},html:()=>`<h2>Exploring the alternatives</h2><p class="lead">Four different concepts. They are alternatives, not stages, and none has been selected. Use the buttons or the up and down keys.</p><div class="gal" style="margin-top:20px"><div><div class="fr"><img id="gi" alt=""></div><div class="th" id="th"></div></div><div class="pn" style="max-width:360px"><h3 id="gt"></h3><p>Notes: ${ed('[add notes about this concept]')}</p><button class="mini" id="gp">Previous</button><button class="mini" id="gn">Next concept</button></div></div>`,init(r){
let k=0;const show=n=>{k=(n+4)%4;$('#gi',r).src=IMG.Solutions[k];$('#gi',r).alt='Alternative '+(k+1);$('#gt',r).textContent='Alternative '+(k+1)+' of 4';$$('#th button',r).forEach((b,x)=>b.classList.toggle('on',x===k))};
$('#th',r).innerHTML=IMG.Solutions.map((s,n)=>`<button aria-label="Alternative ${n+1}"><img src="${s}" alt=""></button>`).join('');
$$('#th button',r).forEach((b,n)=>b.onclick=()=>show(n));$('#gp',r).onclick=()=>show(k-1);$('#gn',r).onclick=()=>show(k+1);r._mv=d=>show(k+d);show(0)}},
importance:{html:()=>`<h2>Why lockers matter</h2><p class="lead">Lockers play an important role in organizing university space. They help prevent bags and personal belongings from being left anywhere, and help universities use available space more efficiently.</p>${cards(IMPORT)}`},
design:{html:()=>`<h2>Design considerations</h2><p class="lead">Several factors should be considered for lockers.</p><div class="tabs" id="tb"></div><div class="pn" id="dp"></div>`,init(r){tabs($('#tb',r),DESIGN.map(d=>d[0]+' '+d[1]),k=>{$('#dp',r).innerHTML=`<h3>${DESIGN[k][0]} ${DESIGN[k][1]}</h3><p style="font-size:clamp(20px,2.4vw,32px);font-weight:600;line-height:1.25">${DESIGN[k][2]}</p>`})}}};

/* ===================== NEW CHAPTERS ===================== */
const hatSvg=(c,k)=>`<svg viewBox="0 0 200 140" aria-hidden="true"><ellipse cx="100" cy="116" rx="94" ry="18" fill="${c}" stroke="${k}" stroke-width="3"/><path d="M42 112C40 46 68 14 100 14s60 32 58 98c-18 12-98 12-116 0z" fill="${c}" stroke="${k}" stroke-width="3"/><path d="M42 98c20 12 96 12 116 0l1 14c-20 12-98 12-118 0z" fill="${k}" opacity=".55"/><ellipse cx="78" cy="48" rx="14" ry="22" fill="#fff" opacity=".28" transform="rotate(-24 78 48)"/></svg>`;
const hats={id:'hats',t:'Thinking hats',html:()=>`<h2>Six thinking hats</h2><p class="lead">Tap a hat to lift it and see what is underneath.</p><div class="hats">${HATS.map((h,k)=>`<button class="hb2" style="--c:${h.c==='#1d1d22'?'#9a9aa8':h.c}" aria-expanded="false" aria-label="${h.n} hat">${hatSvg(h.c,h.n==='Black'?'#9a9aa8':'rgba(0,0,0,.45)')}<b>${h.n}</b><small>${h.s}</small></button>`).join('')}</div><div class="tp" id="tp"><p>Pick a hat.</p></div><div><button class="mini" id="hs">See our original sheet</button></div>`,
init(r){const tp=$('#tp',r),bs=$$('.hb2',r);let cur=-1;
const off=()=>bs.forEach(b=>{b.classList.remove('on');b.setAttribute('aria-expanded','false')});
const close=()=>{off();cur=-1;tp.className='tp';tp.style.removeProperty('--c');tp.innerHTML='<p>Pick a hat.</p>'};
bs.forEach((b,k)=>b.onclick=()=>{if(cur===k)return close();off();b.classList.add('on');b.setAttribute('aria-expanded','true');cur=k;const h=HATS[k];
tp.className='tp';void tp.offsetWidth;tp.className='tp full';tp.style.setProperty('--c',h.c==='#1d1d22'?'#9a9aa8':h.c);
tp.innerHTML=`<h3>${h.n} hat: ${h.s}</h3>${h.b.map(x=>`<h4>${x[0]}</h4><ul>${x[1].map((y,j)=>`<li style="--i:${j}">${y}</li>`).join('')}</ul>`).join('')}<button class="mini" id="hc">Put the hat back</button>`;$('#hc',tp).onclick=close});
$('#hs',r).onclick=()=>openImg(HATS_SHEET)}};

function gallery(id,t,lead,items){return{id,t,html:()=>`<h2>${t}</h2>${lead?`<p class="lead">${lead}</p>`:''}<div class="gl"><div class="gs"><div class="gf"></div></div><div class="gc"><div class="gx"><h3 class="gt"></h3><p class="gd"></p></div><div class="gb"><button class="mini gp">Previous</button><span class="gn"></span><button class="mini gnx">Next</button><button class="mini gz">Full screen</button></div></div></div>`,
init(r){let k=0;const f=$('.gf',r);
const show=(n,d)=>{k=n;const it=items[n];f.className='gf';void f.offsetWidth;f.className='gf '+(d<0?'lt':'rt');
f.innerHTML=it.v?`<video src="${it.v}" controls playsinline preload="metadata"></video>`:`<img src="${it.s}" alt="${it.t}">`;
if(!it.v)$('img',f).onclick=()=>openImg(it.s);
$('.gt',r).textContent=it.t;$('.gd',r).textContent=it.c||'';$('.gn',r).textContent=(n+1)+' / '+items.length;$('.gz',r).hidden=!!it.v;
$('.gp',r).disabled=n===0;$('.gnx',r).disabled=n===items.length-1};
r._sw=d=>{const n=k+d;if(n<0||n>=items.length)return false;show(n,d);return true};
$('.gp',r).onclick=()=>r._sw(-1);$('.gnx',r).onclick=()=>r._sw(1);$('.gz',r).onclick=()=>{if(!items[k].v)openImg(items[k].s)};show(0,1)},
swipe:(d,r)=>r._sw(d)}}

const msg={id:'msg',t:'A message',cine:true,html:()=>`<div class="ctr msgb"><div class="cvig"></div><h1>${'SOMEONE HAS A MESSAGE FOR YOU.'.split(' ').map((w,i)=>`<span style="--i:${i}">${w}</span>`).join(' ')}</h1><button class="cta swb" data-next>Tap to listen ›</button><p class="swh">or swipe, or press the right arrow</p></div>`};
const vtype=s=>s.startsWith('data:')?s.slice(5,s.indexOf(';')):({mp4:'video/mp4',m4v:'video/mp4',webm:'video/webm',ogv:'video/ogg',ogg:'video/ogg',mov:'video/quicktime'})[(s.split('?')[0].split('.').pop()||'').toLowerCase()]||'';
const interview={id:'interview',t:'The interview',cine:true,html:()=>`<div class="cin" data-noswipe>${INTERVIEW.src?`<video id="iv" controls playsinline preload="metadata"${INTERVIEW.poster?` poster="${INTERVIEW.poster}"`:''}><source src="${INTERVIEW.src}"${vtype(INTERVIEW.src)?` type="${vtype(INTERVIEW.src)}"`:''}></video><button class="bigplay" aria-label="Play the interview"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="rgba(255,255,255,.92)"/><path d="M26 20l20 12-20 12z" fill="#141414"/></svg></button>`:`<div class="vph"><div><b>Interview video placeholder</b><br>Save your video as <code>assets/video/interview.mp4</code> and set <code>INTERVIEW.src</code> in <code>src/data.js</code>.</div></div>`}</div>`,
init(r){const v=$('#iv',r);if(!v)return;const b=$('.bigplay',r);b.onclick=()=>v.play();v.onplay=()=>{b.hidden=true};v.onpause=()=>{b.hidden=false}}};
const arrow=h=>`<button class="arw ${h.dir==='back'?'back':''}" data-to="${h.to}" style="left:${h.x*100}%;top:${h.y*100}%" aria-label="${h.label}"><svg viewBox="0 0 44 44" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path class="c1" d="M8 32 22 18 36 32"/><path class="c2" d="M8 20 22 6 36 20"/></svg><span>${h.label}</span></button>`;
const college={id:'college',t:'The college',html:()=>`<div class="cfull" data-noswipe>${LOCATIONS.map((l,i)=>`<div class="loc${i?'':' show'}" data-i="${i}"><div class="world"><img class="pb" src="${l.src}" alt="${l.alt}" draggable="false"><div class="fgw"><img class="pf" src="${l.src}" alt="" draggable="false"></div><div class="hsl">${arrow(l.hot)}</div></div></div>`).join('')}<div class="lgt"></div><div class="vig"></div><p class="chint" id="chint">Drag or move your mouse to look around. Tap the arrow to walk forward.</p><div class="cbar"><div class="cchip"><b id="cl"></b><span id="cs"></span></div><div class="cacts"><button class="mini" id="tl" hidden>Enable tilt</button><button class="mini" data-prev aria-label="Previous chapter">‹</button><button class="mini" data-next>Continue ›</button></div></div></div>`,
init(r){const st=$('.cfull',r),L=$$('.loc',r),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur=0,busy=false,base=.5,bty=0,p=.5,ty=0,vw=0,vh=0,drag=null,dims=[];
const cl=v=>Math.max(0,Math.min(1,v));
const size=()=>{vw=st.clientWidth;vh=st.clientHeight;if(!vw)return;L.forEach((l,i)=>{const im=$('.pb',l);if(!im.naturalWidth)return;const ar=im.naturalWidth/im.naturalHeight,H=Math.max(vh*1.1,vw*1.06/ar),W=H*ar,w=$('.world',l);w.style.width=W+'px';w.style.height=H+'px';dims[i]={W,H}})};
$$('.pb',r).forEach(im=>{im.complete?size():im.addEventListener('load',size)});addEventListener('resize',size);size();
const label=()=>{$('#cl',r).textContent='Location '+(cur+1)+' of '+LOCATIONS.length;$('#cs',r).textContent=' '+LOCATIONS[cur].name};label();
(function frame(){if(r.parentNode.classList.contains('live')){if(!vw)size();const d=dims[cur];if(d){const tx=cl(base+(PAR.tilt?PAR.tx*.35:0)),tY=Math.max(-1,Math.min(1,bty+(PAR.tilt?PAR.ty:0)));const k=reduce?1:.08;p+=(tx-p)*k;ty+=(tY-ty)*k;
const x=-(d.W-vw)*p,y=-(d.H-vh)*(.5+ty*.4),l=L[cur];$('.world',l).style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;$('.fgw',l).style.transform=`translate3d(${((p-.5)*-34).toFixed(1)}px,${(ty*-14).toFixed(1)}px,0) scale(1.03)`;st.style.setProperty('--lx',(p*100).toFixed(1)+'%');st.style.setProperty('--ly',(40+ty*25).toFixed(1)+'%')}}requestAnimationFrame(frame)})();
const hint=()=>{const h=$('#chint',r);if(h)h.classList.add('gone')};
st.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||drag)return;base=cl(.5+(e.clientX/vw-.5)*1.15);bty=(e.clientY/vh-.5)*2;hint()});
st.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'||e.target.closest('button'))return;const d=dims[cur];drag={x:e.clientX,y:e.clientY,b:base,t:bty,range:d?Math.max(1,d.W-vw):1};st.setPointerCapture(e.pointerId);hint()});
st.addEventListener('pointermove',e=>{if(!drag)return;base=cl(drag.b-(e.clientX-drag.x)/drag.range);bty=Math.max(-1,Math.min(1,drag.t-(e.clientY-drag.y)/(vh*.5)))});
const end=()=>{drag=null};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
const to=(n,btn)=>{if(busy||n===cur)return;busy=true;const from=L[cur],nx=L[n],back=btn.classList.contains('back'),bb=btn.getBoundingClientRect(),sb=st.getBoundingClientRect();
from.style.transformOrigin=nx.style.transformOrigin=`${bb.left+bb.width/2-sb.left}px ${bb.top+bb.height/2-sb.top}px`;
nx.classList.add('pre');if(back)nx.classList.add('b');void nx.offsetWidth;nx.classList.remove('pre','b');nx.classList.add('show');from.classList.add(back?'outb':'out');
const fin=()=>{from.classList.remove('show','out','outb');cur=n;base=.5;bty=0;p=.5;ty=0;label();busy=false};reduce?fin():setTimeout(fin,1000);hint()};
$$('.arw',r).forEach(b=>b.onclick=()=>to(+b.dataset.to,b));
const tl=$('#tl',r);if('DeviceOrientationEvent' in window&&matchMedia('(pointer:coarse)').matches)tl.hidden=false;
tl.onclick=()=>enableTilt(s=>{$('#cs',r).textContent=s==='ok'?' Tilt is on':s==='denied'?' Motion access denied. Drag instead.':' No motion sensors. Drag instead.';if(s==='ok')tl.hidden=true})}};

const scamper={id:'scamper',t:'SCAMPER',html:()=>`<h2>SCAMPER</h2><p class="lead">Seven ways to rethink the Applied Arts locker. Tap a letter to see our ideas.</p><div class="sl7" role="tablist" aria-label="SCAMPER letters">${SCAMPER.map(s=>`<button role="tab" class="sl" style="--c:${s[2]}" aria-selected="false"><b>${s[0]}</b><small>${s[1]}</small></button>`).join('')}</div><div class="sp" id="sp" role="tabpanel"></div>`,
init(r){const sp=$('#sp',r),ts=$$('.sl',r);
const show=k=>{const s=SCAMPER[k];ts.forEach((t,i)=>t.setAttribute('aria-selected',i===k));sp.className='sp';void sp.offsetWidth;sp.className='sp in';sp.style.setProperty('--c',s[2]);
sp.innerHTML=`<div class="spl">${s[0]}</div><div class="spb"><h3>${s[1]}</h3>${s[3].length?`<ul>${s[3].map((x,i)=>`<li style="--i:${i}">${x}</li>`).join('')}</ul>`:`<p class="phd">${ed('[Placeholder: add your “'+s[1]+'” idea here.]')}</p>`}<button class="mini" id="ss">See our sketch</button></div>`;$('#ss',sp).onclick=()=>openImg(SCAMPER_SKETCH)};
ts.forEach((t,k)=>t.onclick=()=>show(k));show(0)}};

const QRW=u=>`<div class="qrb">${QR.svg(u)}</div><p><b>Scan to open this presentation</b></p><small>${u}</small>`;
const siteUrl=()=>SITE_URL||(QR_AUTO&&/^https?:$/.test(location.protocol)&&!/^(localhost|127\.|10\.|192\.168\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)?location.origin+location.pathname.replace(/index\.html$/,''):'');
const end={id:'end',t:'The end',html:()=>`<img class="sw big" src="${IMG2.swirl}" alt=""><div class="row endr"><div style="flex:1.6"><h1 class="fin">UNLOCK A BETTER CAMPUS EXPERIENCE.</h1><p class="lead" style="font-size:clamp(18px,2vw,28px)">Small spaces, big benefits. Thank you for exploring with us.</p><div style="display:flex;gap:12px;flex-wrap:wrap"><button class="cta" id="q">Questions?</button><button class="cta ghost" id="rp">Restart</button><button class="cta lime" data-next>One more thing ›</button></div><div class="pn" id="qa" hidden style="margin-top:22px;max-width:520px"><h3>Questions?</h3><p>We’d love to hear them. Team: ${ed(TEAM)}</p></div></div></div>`,
init(r){$('#q',r).onclick=()=>$('#qa',r).hidden=!$('#qa',r).hidden;$('#rp',r).onclick=()=>go(0);}};

const xform={id:'transform',t:'BEFORE & AFTER',html:()=>`<h2>BEFORE &amp; AFTER</h2><p class="lead">From the problem we photographed to the locker we propose. Drag across the picture, or press Transform.</p><div class="row xr"><div class="ba big" id="xb" data-noswipe><img class="xa" alt="After: our Applied Arts locker concept sketch" src="${IMG2.ba[1]}"><img class="b xbf" alt="Before: a real campus photo" src=""><em style="left:10px">Before</em><em style="right:10px">After</em><input type="range" min="0" max="100" value="100" id="xr" aria-label="Compare before and after"></div><div class="pn xp"><div class="tabs" id="xt" style="margin-top:0"></div><div id="xc"></div><div class="xbt"><button class="mini" id="xg">Transform</button><button class="mini" id="xz">Show whole sketch</button></div></div></div>`,
init(r){const ba=$('#xb',r),rg=$('#xr',r),im=$('.xbf',r),af=$('.xa',r),chap=r.parentNode;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let raf=0,zoom=true,cur=0,tm=0;
const set=v=>{rg.value=v;ba.style.setProperty('--p',v+'%');$('#xg',r).textContent=v>50?'Transform':'Back to before'};
const anim=(to,ms=1400)=>{cancelAnimationFrame(raf);if(reduce)return set(to);const from=+rg.value,t0=performance.now();const f=t=>{const k=Math.min((t-t0)/ms,1),e=1-Math.pow(1-k,3);set(from+(to-from)*e);if(k<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)};
rg.oninput=()=>{cancelAnimationFrame(raf);set(+rg.value)};rg.onpointerup=()=>rg.blur();
const zm=()=>{af.style.transform=zoom?'scale(1.9)':'none';$('#xz',r).textContent=zoom?'Show whole sketch':'Zoom to detail'};
tabs($('#xt',r),TRANSFORM.map((x,i)=>`${i+1}. ${x.tag}`),k=>{cur=k;const T=TRANSFORM[k];im.src=T.before;af.style.transformOrigin=T.o;zoom=T.z!==0;zm();
$('#xc',r).innerHTML=`<p class="xl bf">Before</p><p>${T.bt}</p><p class="xl af">After</p><p>${T.at}</p>`;clearTimeout(tm);set(100);tm=setTimeout(()=>anim(0,1600),450)});
$('#xg',r).onclick=()=>anim(+rg.value>50?0:100);$('#xz',r).onclick=()=>{zoom=!zoom;zm()};
let was=false;new MutationObserver(()=>{const l=chap.classList.contains('live');if(l&&!was){set(100);setTimeout(()=>anim(0,1600),500)}was=l}).observe(chap,{attributes:true,attributeFilter:['class']})}};
const nm=n=>ALIAS[n]||n,PEOPLE={};
const addP=(n,b)=>{n=nm(n);const p=PEOPLE[n]=PEOPLE[n]||{b:[],t:[]};if(!p.b.includes(b))p.b.push(b)};
Object.entries(MEMBERS).forEach(([b,l])=>l.forEach(n=>addP(n,b)));
Object.entries(LEADERS).forEach(([b,[n,t]])=>{addP(n,b);PEOPLE[nm(n)].t.push(t)});
const pos=k=>{const a=(-90+k*40)*Math.PI/180;return[+(50+39*Math.cos(a)).toFixed(1),+(50+37*Math.sin(a)).toFixed(1)]};
function people(b){let a;
if(b==='Everyone')a=Object.entries(PEOPLE).sort((x,y)=>x[0].localeCompare(y[0])).map(([n,p])=>[n,p.t.join(', '),p.b.join(', ')]);
else if(b==='Team Leadership')a=Object.values(LEADERS).map(([n,t])=>[n,t,'']);
else a=Object.entries(PEOPLE).filter(([n,p])=>p.b.includes(b)).map(([n,p])=>{const L=LEADERS[b];return[n,L&&nm(L[0])===n?L[1]:'',p.b.filter(x=>x!==b).join(', ')]}).sort((x,y)=>(!x[1])-(!y[1])||x[0].localeCompare(y[0]));
return a}
const chips=b=>people(b).map((x,i)=>`<span class="nm${x[1]&&b!=='Everyone'?' ld':''}" style="--i:${i}"><b>${x[0]}</b>${x[1]?`<i>${x[1]}</i>`:''}${x[2]?`<small>${b==='Everyone'?'':'also '}${x[2]}</small>`:''}</span>`).join('');
const team={id:'team',t:'The team',html:()=>`<h2>The people behind the project</h2><p class="lead">A collaborative effort to unlock a better campus experience.</p><div class="mm"><div class="mmc"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${BRANCHES.map(([b,c],k)=>{const[x,y]=pos(k);return`<line x1="50" y1="50" x2="${x}" y2="${y}" stroke="${c}" pathLength="1" style="--d:${k*.09}s"/>`}).join('')}</svg><div class="mnc">UNLOCK YOUR CAMPUS</div>${BRANCHES.map(([b,c],k)=>{const[x,y]=pos(k);return`<button class="mn" data-b="${b}" style="left:${x}%;top:${y}%;--c:${c};--d:${k*.09}s" aria-expanded="false">${b}</button>`}).join('')}</div><div class="mmp" id="mmp"></div><div class="mma">${[['Everyone','#ffffff'],...BRANCHES].map(([b,c])=>`<div class="ac" style="--c:${c}"><button class="ah" aria-expanded="false" data-b="${b}">${b}<span>${people(b).length}</span></button><div class="ab" hidden></div></div>`).join('')}</div></div>`,
init(r){const mp=$('#mmp',r);let cur='';
const idle=()=>{cur='';$$('.mn',r).forEach(n=>{n.classList.remove('on');n.setAttribute('aria-expanded','false')});mp.style.removeProperty('--c');mp.innerHTML=`<p>Tap a branch to meet the team.</p><button class="mini" data-e>Show everyone (${Object.keys(PEOPLE).length} people)</button>`;$('[data-e]',mp).onclick=()=>show('Everyone','#ffffff')};
const show=(b,c)=>{if(cur===b)return idle();cur=b;$$('.mn',r).forEach(n=>{const on=n.dataset.b===b;n.classList.toggle('on',on);n.setAttribute('aria-expanded',on)});mp.style.setProperty('--c',c);mp.innerHTML=`<h3>${b} <small>${people(b).length}</small></h3><div class="nms">${chips(b)}</div><button class="mini" data-x>Close</button>`;$('[data-x]',mp).onclick=idle};
$$('.mn',r).forEach(n=>n.onclick=()=>show(n.dataset.b,getComputedStyle(n).getPropertyValue('--c').trim()));
$$('.ah',r).forEach(h=>h.onclick=()=>{const ab=h.nextElementSibling,o=ab.hidden;if(o&&!ab.innerHTML)ab.innerHTML=`<div class="nms">${chips(h.dataset.b)}</div>`;ab.hidden=!o;h.setAttribute('aria-expanded',o);h.parentNode.classList.toggle('open',o)});
idle()}};

const fillQR=el=>{const u=siteUrl();el.innerHTML=u?`<div class="qrb">${QR.svg(u)}</div><p>Scan to open on your phone</p>`:`<div class="qrph"><div><b>QR placeholder</b><br>Appears once the site is deployed</div></div><p>Scan to open on your phone</p>`};
const intro={...OLD.intro,id:'intro',t:'Intro',html:()=>OLD.intro.html()+`<aside class="qri" id="qri" aria-label="QR code to open this presentation"></aside>`,init(r){OLD.intro.init(r);fillQR($('#qri',r))}};
const CHAPTERS=[
intro,
{id:'problem',t:'The problem',...OLD.problem},
gallery('photos','The problem in photos','Photos from our campus. They show where students’ belongings end up. Swipe or use the arrow keys.',PROBLEM_PHOTOS.map(a=>({s:a[0],t:a[1],c:a[2]}))),
{id:'stats',t:'The numbers',...OLD.stats},
{id:'problems',t:'Three problems',...OLD.problems},
{id:'importance',t:'Why lockers matter',...OLD.importance},
{id:'design',t:'Design considerations',...OLD.design},
hats,
{id:'sketches',t:'Exploring sketches',...OLD.process},
{id:'alternatives',t:'Alternatives',...OLD.alt},
scamper,
xform,
college,
gallery('behind','Behind the scenes','Our team brainstorming, sketching and discussing in class.',TEAM_ITEMS),
team,
end,msg,interview];
