{
const $=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches;
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),ease='cubic-bezier(.2,.75,.15,1)';

/* every contact click goes to the dataLayer, ready for GTM */
window.dataLayer=window.dataLayer||[];
document.addEventListener('click',e=>{const a=e.target.closest('a[data-t]');if(a)dataLayer.push({event:'contact_click',method:a.dataset.t,location:a.dataset.l||'page',page:location.pathname+location.hash})});

/* screenshot viewer */
const box=document.querySelector('dialog');
if(box){$('.shot button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img'),o=box.querySelector('img');o.src=i.src;o.alt=i.alt;box.showModal()}));box.addEventListener('click',()=>box.close())}

/* hero photo cut into glass strips along the lines already in the picture */
const who=document.querySelector('.who'),strips=[];
if(who&&!calm){const W=960,src=who.querySelector('img').src;
 for(let x=537;x<W;x+=26){const w=Math.min(26,W-x),d=document.createElement('div'),i=new Image;d.className='slit';d.style.cssText=`left:${x/W*100}%;width:${w/W*100+.02}%`;
  i.src=src;i.alt='';i.style.cssText=`left:${-x/w*100}%;width:${W/w*100}%`;d.append(i);who.append(d);strips.push({d,y:(strips.length%2?1:-1)*(90+strips.length*16),c:(x+13)/W})}
 document.documentElement.classList.add('cutjs')}

let px=-9,py=.5,run=false,last=scrollY;
const nav=document.querySelector('.nav'),dock=document.querySelector('.dock'),bar=document.querySelector('.bar'),sil=document.querySelector('.sil'),work=document.querySelector('.work'),cards=$('.card'),jobs=document.querySelector('.jobs'),ink=document.querySelector('.ink'),ghosts=$('.ghost'),talk=document.querySelector('.talk');
const seen=el=>{const r=el.getBoundingClientRect();return r.height&&r.bottom>-100&&r.top<innerHeight+100?r:null};

function frame(){
 let live=false;const H=innerHeight,y=scrollY;
 bar.style.transform=`scaleX(${clamp(y/Math.max(1,document.documentElement.scrollHeight-H))})`;
 if(!calm){
  if(strips.length&&seen(who))strips.forEach((s,i)=>{
   const near=Math.exp(-(((s.c-px)*7)**2)),t=(i%2?1:-1)*(near*46*(py-.2)+y*.11*(1+i*.05));
   s.y+=(t-s.y)*.085;if(Math.abs(t-s.y)>.2)live=true;s.d.style.transform=`translate3d(0,${s.y.toFixed(2)}px,0)`});
  let r;
  if(work&&(r=seen(work))){const p=(H-r.top)/(H+r.height);sil.style.transform=`translate3d(-46%,${((p-.5)*-90).toFixed(1)}px,0)`;
   /* cards fan out from the middle as the section arrives */
   const s=cards[0].parentNode.getBoundingClientRect(),q=1-clamp((H*1.02-s.top)/(H*.42)),k=1-(1-q)**3;
   if(innerWidth>1000)cards.forEach((c,i)=>{c.style.transform=k<.002?'':`translate3d(${(2.5-i)*96*k}%,${Math.abs(2.5-i)*16*k}px,0) rotate(${(i-2.5)*2.6*k}deg)`});else cards.forEach(c=>c.style.transform='')}
  ghosts.forEach(g=>{const b=seen(g.parentNode);if(b){const p=clamp((H-b.top)/(H*.95));g.style.transform=`translate3d(${(+g.dataset.x*p).toFixed(2)}%,-2%,0)`}});
  if(jobs&&(r=seen(jobs)))ink.style.transform=`scaleY(${clamp((H*.62-r.top)/r.height)})`;
 }
 run=live;if(live)requestAnimationFrame(frame)}
const kick=()=>{if(!run){run=true;requestAnimationFrame(frame)}};
addEventListener('scroll',()=>{const y=scrollY;nav.classList.toggle('on',y>40);dock.classList.toggle('on',y>420);nav.classList.toggle('up',y>last&&y>500);last=y;kick()},{passive:true});
addEventListener('resize',kick);
if(fine&&!calm){
 const hero=document.querySelector('.hero');
 hero?.addEventListener('pointermove',e=>{const r=who.getBoundingClientRect();px=(e.clientX-r.left)/r.width;py=(e.clientY-r.top)/r.height;kick()});
 hero?.addEventListener('pointerleave',()=>{px=-9;kick()});
 talk?.addEventListener('pointermove',e=>{const r=talk.getBoundingClientRect();talk.style.setProperty('--x',50+(e.clientX-r.left)/r.width*35+'%');talk.style.setProperty('--y',12+(e.clientY-r.top)/r.height*40+'%')});
}

/* figures count to the value that is already in the html */
function count(el){const txt=el.textContent,m=txt.match(/[\d,]*\.?\d+/);if(!m)return;
 const to=parseFloat(m[0].replace(/,/g,'')),dp=(m[0].split('.')[1]||'').length,pre=txt.slice(0,m.index),post=txt.slice(m.index+m[0].length),c=m[0].includes(','),t0=performance.now();
 el.style.minWidth=el.offsetWidth+'px';
 (function go(t){const p=clamp((t-t0)/1300),v=to*(1-(1-p)**4);el.textContent=p<1?pre+(c?Math.round(v).toLocaleString('en-US'):v.toFixed(dp))+post:txt;if(p<1)requestAnimationFrame(go);else el.style.minWidth=''})(t0)}

const once=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;once.unobserve(e.target);const t=e.target;
 if(t.matches('.c'))count(t);
 else if(t.matches('.bars'))$('i',t).forEach((b,i)=>b.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:1000,delay:i*80,easing:ease,fill:'backwards'}));
 else if(t.matches('.four'))$('li',t).forEach((b,i)=>b.animate([{transform:`translateY(${60+i*50}px)`,opacity:0},{transform:'none',opacity:1}],{duration:900,delay:i*90,easing:ease,fill:'backwards'}));
 else t.animate([{clipPath:'inset(0 0 100% 0)',transform:'translateY(38px)'},{clipPath:'inset(-10% -10% -20% -10%)',transform:'none'}],{duration:1000,easing:ease});
}),{threshold:.2});
if(!calm)$('.c,.bars,.four,.head h2,.exp h2,.faq h2,.about h2,.talk h2,.work h2,.case h1').forEach(e=>once.observe(e));

/* cairo time, next to the floating button and in the mobile bar */
const cks=$('.ck'),fmt=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'numeric',minute:'2-digit'});
(function tick(){const n=new Date,t='Cairo · '+fmt.format(n);cks.forEach(c=>c.textContent=t);setTimeout(tick,60050-n%60000)})();
document.querySelector('.clock').hidden=false;
const fl=document.querySelector('.float');new IntersectionObserver(e=>fl.classList.toggle('off',e[0].isIntersecting)).observe(document.querySelector('footer'));

nav.classList.toggle('on',scrollY>40);kick();
}
