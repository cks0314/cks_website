document.getElementById('y').textContent=new Date().getFullYear();
const nav=document.getElementById('nav');const onS=()=>nav.classList.toggle('sc',scrollY>20);onS();addEventListener('scroll',onS,{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('.fb').forEach(b=>b.onclick=()=>{document.querySelectorAll('.fb').forEach(x=>x.classList.toggle('on',x===b));
 document.querySelectorAll('.pr').forEach(p=>p.classList.toggle('h',b.dataset.f!=='all'&&p.dataset.k!==b.dataset.f))});
document.querySelectorAll('.vid video').forEach(v=>{['loadeddata','playing'].forEach(ev=>v.addEventListener(ev,()=>v.classList.add('ok')));if(v.readyState>=2)v.classList.add('ok');const b=v.parentNode.querySelector('.vplay');if(b)b.addEventListener('click',()=>{v.preload='auto';v.controls=true;v.currentTime=0;v.play().catch(()=>{});b.remove();});});
const lb=document.getElementById('lb');
document.querySelectorAll('.th,.zoom').forEach(t=>t.onclick=()=>{lb.querySelector('img').src=t.dataset.src;lb.querySelector('p').textContent=t.dataset.cap;lb.showModal()});
lb.onclick=()=>lb.close();
const secs=[...document.querySelectorAll('nav a.l')].map(a=>[a,document.querySelector(a.getAttribute('href'))]);
addEventListener('scroll',()=>{let c=null;secs.forEach(([a,s])=>{if(s&&s.getBoundingClientRect().top<200)c=a});secs.forEach(([a])=>a.classList.toggle('on',a===c))},{passive:true});

document.querySelectorAll('.vid .play').forEach(b=>b.addEventListener('click',()=>{
  const f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+b.dataset.yt+'?autoplay=1&rel=0';
  f.allow='accelerometer; autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;f.title=b.getAttribute('aria-label')||'Video';
  b.parentNode.appendChild(f);b.remove();
}));

document.getElementById('tg').onclick=()=>{const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;const n=dark?'light':'dark';r.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}};
