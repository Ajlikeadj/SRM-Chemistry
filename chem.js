(()=>{const r=document.documentElement,b=document.body;try{if(localStorage.getItem('cc-theme')==='light')b.classList.add('light')}catch{}
const t=document.getElementById('theme'),u=()=>t.textContent=b.classList.contains('light')?'DARK':'LIGHT';t.onclick=()=>{b.classList.toggle('light');try{localStorage.setItem('cc-theme',b.classList.contains('light')?'light':'dark')}catch{}u()};u();
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:0,rootMargin:'0px 0px -12% 0px'});document.querySelectorAll('.rev').forEach(e=>io.observe(e));
/* reveal on the section's top edge, not on 10% of its area: a 7600px section can never fill 10% of a laptop viewport */
const l=[...document.querySelectorAll('.sub a')].map(a=>[a,document.querySelector(a.getAttribute('href'))]);
const f=()=>{const h=innerHeight,m=r.scrollHeight-h;r.style.setProperty('--read',m>0?Math.min(1,scrollY/m):0);let k=-1;l.forEach(([a,s],i)=>{if(s.getBoundingClientRect().top<=h*.4)k=i});l.forEach(([a],i)=>a.classList.toggle('on',i===k))};
addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});f();
const act=document.querySelector('.top nav a.on'),nav=act&&act.parentElement;
const an=()=>{if(act&&nav&&nav.scrollWidth>nav.clientWidth)nav.scrollLeft=Math.max(0,act.offsetLeft+act.offsetWidth/2-nav.clientWidth/2)};
an();addEventListener('load',an);setTimeout(an,400);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(an)})();
(()=>{const b=document.getElementById('dlBtn'),m=document.getElementById('dlMenu');if(!b)return;const c=()=>{m.hidden=true;b.setAttribute('aria-expanded','false')};
b.onclick=e=>{e.stopPropagation();m.hidden=!m.hidden;b.setAttribute('aria-expanded',String(!m.hidden))};document.addEventListener('click',c);document.addEventListener('keydown',e=>{if(e.key==='Escape'){c();b.focus()}})})();
;(()=>{const q=matchMedia('(max-width:800px)'),es=[...document.querySelectorAll('.eq')];
const end=e=>e.scrollLeft+e.clientWidth>=e.scrollWidth-2;
const u=()=>{const m=q.matches;es.forEach(e=>{e.classList.toggle('is-scrollable',m&&e.scrollWidth>e.clientWidth+1);if(!m)e.classList.remove('at-end');else e.classList.toggle('at-end',end(e))})};
es.forEach(e=>e.addEventListener('scroll',()=>e.classList.toggle('at-end',end(e)),{passive:true}));
u();addEventListener('resize',u);addEventListener('load',u);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(u)})();
