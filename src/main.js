/* Shell: chapter navigation, swipe/wheel/keys, parallax, menu */
const PAR={tx:0,ty:0,x:0,y:0,tilt:false};
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const CH=CHAPTERS,trk=$('#track');let cur=-1,lockT=0;
CH.forEach((d,k)=>{const s=document.createElement('section');s.className='chap';s.id='c-'+d.id;s.setAttribute('aria-label',d.t);s.innerHTML=`<div class="scene">${d.html()}</div>`;trk.append(s);d.el=s;d.sc=$('.scene',s);
$$('.fc',d.sc).forEach(c=>c.onclick=()=>{c.classList.toggle('on');c.setAttribute('aria-pressed',c.classList.contains('on'));$('.cn',d.sc).textContent=$$('.fc.on',d.sc).length+' of '+$$('.fc',d.sc).length+' revealed'});
const cn=$('.cn',d.sc);if(cn)cn.textContent='0 of '+$$('.fc',d.sc).length+' revealed';
d.init&&d.init(d.sc)});
const prog=$('#prog');CH.forEach((d,k)=>{const b=document.createElement('button');b.setAttribute('aria-label',d.t);b.onclick=()=>go(k);prog.append(b)});
function go(n,noHash){n=Math.max(0,Math.min(CH.length-1,n));if(n===cur)return;cur=n;
CH.forEach((d,k)=>{const o=k-n;d.el.style.transform=`translate3d(${o*100}%,0,0) scale(${o?.92:1})`;d.el.style.opacity=o?0:1;d.el.style.visibility=Math.abs(o)<=1?'visible':'hidden';d.el.classList.toggle('live',!o);d.el.inert=!!o});
$$('video').forEach(v=>{if(!CH[n].el.contains(v))v.pause()});CH[n].el.scrollTop=0;document.body.classList.toggle('cine',!!CH[n].cine);
$$('#prog button').forEach((b,k)=>{b.classList.toggle('done',k<n);b.classList.toggle('cur',k===n)});
$('#ct').textContent=(n+1)+' / '+CH.length+'   '+CH[n].t;
if(!noHash)history.replaceState(null,'','#'+CH[n].id);
$('#el').hidden=n===0;$('#er').hidden=n===CH.length-1;$$('#menu button').forEach((b,k)=>b.classList.toggle('on',k===n))}
const step=d=>{const c=CH[cur];if(c.swipe&&c.swipe(d,c.sc))return;go(cur+d)};
const fs=()=>{try{document.fullscreenElement?document.exitFullscreen():root.requestFullscreen()}catch(e){}};
const menu=()=>{const m=$('#menu');m.hidden=!m.hidden};
$('#menu .mg').innerHTML=CH.map((d,k)=>`<button>${String(k+1).padStart(2,'0')}<span>${d.t}</span></button>`).join('');
$$('#menu .mg button').forEach((b,k)=>b.onclick=()=>{$('#menu').hidden=true;go(k)});
$('#menu').onclick=e=>{if(e.target.id==='menu')e.target.hidden=true};
$('#bm').onclick=menu;$('#bf').onclick=fs;$('#bh').onclick=()=>go(0);$('#el').onclick=()=>step(-1);$('#er').onclick=()=>step(1);
$('#lbx').onclick=e=>e.currentTarget.hidden=true;
document.addEventListener('click',e=>{if(e.target.closest('[data-next]'))step(1);else if(e.target.closest('[data-prev]'))step(-1)});
/* swipe */
let sx=null,sy=0,sn=null;
addEventListener('touchstart',e=>{const t=e.touches[0];sx=t.clientX;sy=t.clientY;sn=e.target.closest('[data-noswipe],input,video,textarea,[contenteditable],#lbx,#menu')},{passive:true});
addEventListener('touchend',e=>{if(sn||sx==null)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;sx=null;if(Math.abs(dx)>55&&Math.abs(dx)>1.5*Math.abs(dy))step(dx<0?1:-1)},{passive:true});
/* wheel: scroll inside a chapter first, then move on */
addEventListener('wheel',e=>{if(!$('#lbx').hidden||!$('#menu').hidden||e.target.closest('video'))return;
const c=CH[cur].el,h=Math.abs(e.deltaX)>Math.abs(e.deltaY),d=h?e.deltaX:e.deltaY;if(Math.abs(d)<24)return;
if(!h){const can=d>0?c.scrollTop+c.clientHeight<c.scrollHeight-3:c.scrollTop>3;if(can)return}
e.preventDefault();const now=Date.now();if(now-lockT<900)return;lockT=now;step(d>0?1:-1)},{passive:false});
/* keys */
addEventListener('keydown',e=>{const t=e.target;if(t.isContentEditable||t.tagName==='INPUT'||t.tagName==='TEXTAREA')return;const k=e.key,lb=$('#lbx'),mn=$('#menu');
if(k==='Escape'){if(!lb.hidden)lb.hidden=true;else if(!mn.hidden)mn.hidden=true;return}
if(!lb.hidden||!mn.hidden)return;const c=CH[cur];if(c.key)c.key(e,c.sc);
if(k==='ArrowRight'||k==='PageDown'){e.preventDefault();step(1)}else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();step(-1)}else if(k==='Home')go(0);else if(k==='End')go(CH.length-1);else if(k==='f'||k==='F')fs();else if(k==='m'||k==='M')menu()});
addEventListener('hashchange',()=>{const k=CH.findIndex(d=>d.id===location.hash.slice(1));if(k>=0)go(k,true)});
/* parallax: mouse, touch drag (college chapter) and device tilt all feed PAR */
const cg=$('#cg');
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(!PAR.tilt){PAR.tx=(e.clientX/innerWidth-.5)*2;PAR.ty=(e.clientY/innerHeight-.5)*2}cg.style.transform=`translate3d(${e.clientX-180}px,${e.clientY-180}px,0)`});
function enableTilt(cb){const ok=()=>{PAR.tilt=true;let got=0;addEventListener('deviceorientation',e=>{if(e.gamma==null)return;got=1;PAR.tx=Math.max(-1,Math.min(1,e.gamma/25));PAR.ty=Math.max(-1,Math.min(1,(e.beta-50)/25))});setTimeout(()=>cb&&cb(got?'ok':'none'),1500)};
const D=window.DeviceOrientationEvent;if(D&&typeof D.requestPermission==='function')D.requestPermission().then(s=>s==='granted'?ok():cb&&cb('denied')).catch(()=>cb&&cb('none'));else if(D)ok();else cb&&cb('none')}
(function loop(){PAR.x+=(PAR.tx-PAR.x)*.07;PAR.y+=(PAR.ty-PAR.y)*.07;root.style.setProperty('--px',PAR.x.toFixed(3));root.style.setProperty('--py',PAR.y.toFixed(3));if(!reduce)requestAnimationFrame(loop)})();
document.body.classList.add('nt');
go(Math.max(0,CH.findIndex(d=>d.id===location.hash.slice(1))),true);
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.remove('nt')));
