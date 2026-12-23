{
const $=(s,r=document)=>[...r.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(hover:hover)').matches;
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n)),ease='cubic-bezier(.2,.75,.15,1)';

/* every contact click goes to the dataLayer, ready for GTM */
window.dataLayer=window.dataLayer||[];
document.addEventListener('click',e=>{const a=e.target.closest('a[data-t]');if(a)dataLayer.push({event:'contact_click',method:a.dataset.t,location:a.dataset.l||'page',page:location.pathname+location.hash})});

/* screenshot viewer */
const box=document.querySelector('dialog');
if(box){$('.shot button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img'),o=box.querySelector('img');o.src=i.src;o.alt=i.alt;box.showModal()}));box.addEventListener('click',()=>box.close())}


const nav=document.querySelector('.nav'),dock=document.querySelector('.dock'),bar=document.querySelector('.bar'),who=document.querySelector('.who'),hero=document.querySelector('.hero'),work=document.querySelector('.work'),stage=document.querySelector('.stage'),sil=document.querySelector('.sil'),cards=$('.card'),jobs=document.querySelector('.jobs'),ink=document.querySelector('.ink'),ghosts=$('.ghost'),talk=document.querySelector('.talk'),tape=document.querySelector('.tape>div');
const out=t=>1-(1-t)**3,mix=(a,b,t)=>a+(b-a)*t,seen=el=>{const r=el.getBoundingClientRect();return r.height&&r.bottom>-100&&r.top<innerHeight+100?r:null};
let last=scrollY,vel=0;
if(!calm)document.documentElement.classList.add('pin');
if(work&&location.hash==='#work')addEventListener('load',()=>document.getElementById('work').scrollIntoView({behavior:'instant'}));

/* 1. portrait behind reeded glass. the plain <img> stays if webgl is missing */
let glass=null;
if(who&&!calm)(()=>{
 const im=who.querySelector('img'),cv=document.createElement('canvas'),gl=cv.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!gl)return;
 const start=()=>{
  const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);return o},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D t;uniform float T,I,S,M;uniform vec2 m;
  void main(){
   float w=26./960.,x=(u.x-537./960.)/w,i=floor(x),f=fract(x),c=(i+.5)*w+537./960.,side=mod(i,2.)*2.-1.;
   float near=exp(-pow((c-m.x)*5.5,2.))*M,glass=max(step(0.,i),0.);
   float delay=clamp(I*2.1-(1.-abs(c-.45))*.6-fract(sin(i*12.9)*43.)*.35,0.,1.),k=1.-pow(1.-delay,3.);
   float a=glass*.35+near*.95+(1.-k)*1.;a=min(a,1.3);
   float dy=side*(1.-k)*1.15+a*(.016*sin(T*.9+i*.8)+near*side*.05*(.4+sin(T*1.7+i)*.6))+glass*side*S*(.07+.012*i);
   float ff=f-.5,lens=ff*(1.-.62*min(a,1.))+sign(ff)*ff*ff*.55*min(a,1.);
   vec2 q=vec2(c+lens*w+a*.012*sin(u.y*5.+T*.7+i*.5),u.y+dy);
   if(q.x<0.||q.x>1.||q.y<0.){gl_FragColor=vec4(0.);return;}
   q.y=min(q.y,.998);
   float sp=(near*.006+(1.-k)*.012);
   vec4 g=texture2D(t,q),r=texture2D(t,q+vec2(sp,0.)),b=texture2D(t,q-vec2(sp,0.));
   vec3 col=vec3(r.r,g.g,b.b);float al=max(g.a,max(r.a,b.a)*step(.0001,sp));
   float edge=smoothstep(.40,.5,abs(ff))*min(a,1.);
   col*=1.-.32*edge;col+=vec3(.95,.5,.25)*al*smoothstep(.30,.36,ff)*(1.-smoothstep(.36,.46,ff))*min(a,1.)*.17;
   gl_FragColor=vec4(col,al);}`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)}catch(e){return}
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  const U={};for(const n of['T','I','S','M','m'])U[n]=gl.getUniformLocation(pr,n);
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.round(who.clientWidth*d);cv.height=Math.round(who.clientHeight*d);gl.viewport(0,0,cv.width,cv.height)};
  size();addEventListener('resize',size);who.append(cv);document.documentElement.classList.add('gl');
  const t0=performance.now();let mx=.5,my=.4,M=0,S=0;
  cv.addEventListener('webglcontextlost',()=>{document.documentElement.classList.remove('gl');cv.remove();glass=null});
  glass=now=>{const g=glass.p,h=(now-t0)/1000,auto=!fine||!g.on;
   /* with no mouse over it, a slow pass of glass crosses the face */
   mx=mix(mx,auto?.36+Math.sin(h*.55)*.34:g.x,.08);M=mix(M,auto?.34:1,.05);S=mix(S,clamp(scrollY/innerHeight),.12);
   gl.uniform1f(U.T,h);gl.uniform1f(U.I,clamp(h/1.7));gl.uniform1f(U.S,S);gl.uniform1f(U.M,M*clamp((h-1.1)/1.2));gl.uniform2f(U.m,mx,my);
   gl.drawArrays(gl.TRIANGLES,0,3)};
  glass.p={x:.5,on:false}};
 im.complete&&im.naturalWidth?start():im.addEventListener('load',start)
})();
hero?.addEventListener('pointermove',e=>{if(glass&&fine){const r=who.getBoundingClientRect();glass.p.x=(e.clientX-r.left)/r.width;glass.p.on=e.clientX>r.left-40}});
hero?.addEventListener('pointerleave',()=>{if(glass)glass.p.on=false});

/* 2. headings rise line by line. the two poster lines are split into letters */
const lines=h=>{const parts=[[]];[...h.childNodes].forEach(n=>n.nodeName==='BR'?parts.push([]):parts.at(-1).push(n));h.textContent='';return parts.map(p=>{const l=document.createElement('span'),i=document.createElement('i');l.className='ln';i.append(...p);l.append(i);h.append(l,' ');return i})};
const live=[];
const letters=(h,els)=>{h.setAttribute('aria-label',h.textContent.replace(/\s+/g,' ').trim());const cs=[];els.forEach(el=>{const t=el.textContent;el.textContent='';el.setAttribute('aria-hidden','true');for(const c of t){const s=document.createElement('span');s.className='ch';s.textContent=c;el.append(s);cs.push({s,w:300})}});live.push({h,cs,wave:-1})};
if(!calm){const h1=document.querySelector('.hero h1');if(h1){letters(h1,$('i',h1));setTimeout(()=>live[0].wave=performance.now(),1100)}
 $('.head h2,.exp h2,.faq h2,.about h2,.talk h2,.case h1,.xtra h2,.case .band>h2,.ask h2').forEach(h=>{h._l=lines(h)});
 const t2=talk?.querySelector('h2');if(t2)letters(t2,t2._l)}
let cx=-9999,cy=-9999;if(fine)addEventListener('pointermove',e=>{cx=e.clientX;cy=e.clientY},{passive:true});
function weights(now){live.forEach(L=>{const r=seen(L.h);if(!r)return;const age=L.wave>0?(now-L.wave)/1000:9,n=L.cs.length;
 const near=cy>r.top-140&&cy<r.bottom+140;if(!near&&age>2.2&&L.idle)return;let busy=false;
 const box=near?L.cs.map(c=>c.s.getBoundingClientRect()):null;
 L.cs.forEach((c,i)=>{let t=300;if(box){const b=box[i],d=Math.hypot(b.left+b.width/2-cx,b.top+b.height/2-cy);t+=480*Math.exp(-((d/150)**2))}
  if(age<2.2)t+=430*Math.exp(-(((age*1.05-i/n)*5)**2));c.w=mix(c.w,Math.min(t,820),.16);if(Math.abs(t-c.w)>2)busy=true;const v=Math.round(c.w/4)*4;if(v!==c.v){c.v=v;c.s.style.fontVariationSettings=`"wght" ${v}`}});L.idle=!busy})}

/* 3. the work section pins and deals the cards out of one deck */
let dealt=-1;
function deal(){if(!work)return;const r=work.getBoundingClientRect(),H=innerHeight;if(r.bottom<-50||r.top>H+50)return;const pinned=getComputedStyle(stage).position==='sticky';
 if(!pinned){sil.style.transform=`translate3d(-46%,${((r.top/H)*30).toFixed(1)}px,0)`;if(dealt!==-2){dealt=-2;$('.work h2 span').forEach(e=>e.style.transform='');cards.forEach(c=>c.style.transform='')}return}
 const p=clamp((H*.35-r.top)/(r.height-H*.75));if(Math.abs(p-dealt)<.0004)return;dealt=p;
 const W=innerWidth,cw=W/6,a=out(clamp(p/.34)),[s1,s2]=$('.work h2 span');
 s1.style.transform=`translate3d(${((1-a)*-42).toFixed(2)}vw,0,0)`;s2.style.transform=`translate3d(${((1-a)*70).toFixed(2)}vw,0,0)`;
 sil.style.transform=`translate3d(-46%,${mix(30,0,out(clamp(p/.6))).toFixed(2)}%,0) scale(${mix(.86,1.04,p).toFixed(4)})`;
 cards.forEach((c,i)=>{const o=i-2.5,rise=out(clamp((p-.08-i*.012)/.24)),fan=out(clamp((p-.32)/.22)),go=clamp((p-.5-Math.abs(o)*.035)/.3),g=go*go*(3-2*go);
  const x=mix(mix(-o*cw,-o*cw*.62,fan),0,g),y=mix(mix(H*.75,-H*.05+Math.abs(o)*H*.012,rise)+(fan*Math.abs(o)**2*H*.008),0,g),rot=mix(mix(o*1.6,o*9,fan),0,g),sc=mix(mix(.8,.92,fan),1,g);
  c.style.transform=g>=1?'':`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`;c.style.pointerEvents=g>.9?'':'none'})}

/* 4. figures roll like a counter, then return to plain text */
function roll(el){const txt=el.textContent;if(!/\d/.test(txt))return;el.setAttribute('aria-label',txt);el.textContent='';let n=0;
 for(const ch of txt){if(!/\d/.test(ch)){el.append(ch);continue}const o=document.createElement('span'),b=document.createElement('b'),s=document.createElement('span');o.className='od';b.textContent=ch;
  const stop=10+(+ch);for(let k=0;k<=stop;k++){const u=document.createElement('u');u.textContent=k%10;s.append(u)}o.append(b,s);el.append(o);
  s.animate([{transform:'translateY(0)'},{transform:`translateY(-${stop}em)`}],{duration:1300+n*170,easing:'cubic-bezier(.16,.8,.12,1)',fill:'forwards'});n++}
 setTimeout(()=>{el.textContent=txt;el.removeAttribute('aria-label')},1500+n*170)}

/* 5. sentence lights up word by word as it is read */
const say=document.querySelector('.about .big');let words=[];if(say&&!calm){const t=say.textContent;say.textContent='';words=t.split(' ').map(w=>{const s=document.createElement('span');s.className='w';s.textContent=w;say.append(s,' ');return s})}

/* 6. screenshots follow the pointer over the list */
if(fine&&!calm&&document.querySelector('[data-img]')){const pk=document.createElement('div');pk.className='peek';pk.setAttribute('aria-hidden','true');document.body.append(pk);let x=0,y=0,tx=0,ty=0,on=false,go=false;
 const step=()=>{x=mix(x,tx,.13);y=mix(y,ty,.13);pk.style.transform=`translate3d(${x}px,${y}px,0) rotate(${clamp((tx-x)*.05,-9,9)}deg)`;if(on||Math.abs(tx-x)>.5)requestAnimationFrame(step);else go=false};
 $('[data-img]').forEach(a=>{a.addEventListener('pointerenter',e=>{const i=new Image;i.src=a.dataset.img;i.alt='';i.style.clipPath='inset(100% 0 0 0)';pk.append(i);i.getBoundingClientRect();i.style.clipPath='inset(0)';while(pk.children.length>2)pk.firstChild.remove();
   tx=e.clientX-180;ty=e.clientY-250;if(!on){x=tx;y=ty}on=true;pk.classList.add('on');if(!go){go=true;step()}});
  a.addEventListener('pointermove',e=>{tx=clamp(e.clientX-180,10,innerWidth-370);ty=e.clientY>290?e.clientY-250:e.clientY+40});a.addEventListener('pointerleave',()=>{on=false;pk.classList.remove('on')})})}

/* 7. buttons lean to the pointer, habit cards tilt, contact glow follows */
if(fine&&!calm){$('.hero .btn,.talk .btn,.ask .btn,.nda .btn,.fab').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.18}px ${(e.clientY-r.top-r.height/2)*.3}px`});b.addEventListener('pointerleave',()=>{b.animate([{translate:b.style.translate},{translate:'0 0'}],{duration:600,easing:'cubic-bezier(.2,1.9,.4,1)'});b.style.translate=''})});
 $('.four li').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),a=(e.clientX-r.left)/r.width-.5,b=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${a*13}deg) rotateX(${b*-9}deg)`;c.style.background=`radial-gradient(circle at ${a*100+50}% ${b*100+50}%,rgba(223,107,49,.32),rgba(239,231,224,.02) 62%)`});c.addEventListener('pointerleave',()=>{c.animate([{transform:c.style.transform},{transform:'none'}],{duration:700,easing:ease});c.style.transform=c.style.background=''})});
 talk?.addEventListener('pointermove',e=>{const r=talk.getBoundingClientRect();talk.style.setProperty('--x',50+(e.clientX-r.left)/r.width*35+'%');talk.style.setProperty('--y',12+(e.clientY-r.top)/r.height*40+'%')})}

/* 8. the figure on a card grows into the headline figure of its case */
document.addEventListener('click',e=>{const a=e.target.closest('.card,.list a,.next');if(!a||e.metaKey||e.ctrlKey||calm)return;const h=document.querySelector('.case:not([hidden])>header .giant b');if(h)h.style.viewTransitionName='none';const f=a.querySelector('.n,.v');if(f)f.style.viewTransitionName='fig'});
addEventListener('pageshow',e=>{if(e.persisted)$('.n,.v,.giant b').forEach(f=>f.style.viewTransitionName='')});
const morphed='CSSViewTransitionRule' in window&&document.referrer.startsWith(location.origin);

let tx=0,prev=performance.now();
function loop(now){const dt=Math.min(50,now-prev),y=scrollY,H=innerHeight;prev=now;vel=mix(vel,(y-loop.y)/dt,.12);loop.y=y;
 bar.style.transform=`scaleX(${clamp(y/Math.max(1,document.documentElement.scrollHeight-H))})`;
 {const wr=work&&dealt>.5&&work.getBoundingClientRect();fl.classList.toggle('off',foot||!!(wr&&wr.bottom>H*.55&&wr.top<0))}
 if(!calm){if(glass&&y<H*1.05)glass(now);weights(now);deal();
  if(tape&&y<H*2){const half=tape.scrollWidth/2;tx=(tx-dt*(.055+Math.abs(vel)*.32)*(vel<-.05?-1:1))%half;if(tx>0)tx-=half;tape.style.transform=`translate3d(${tx.toFixed(1)}px,0,0) skewX(${clamp(vel*-5,-14,14).toFixed(2)}deg)`}
  ghosts.forEach(g=>{const b=seen(g.parentNode);if(b){const p=clamp((H-b.top)/(H*.95));g.style.transform=`translate3d(${(+g.dataset.x*p+Math.sin(now/900)*1.6*p).toFixed(2)}%,-2%,0) skewX(${clamp(vel*4,-10,10).toFixed(2)}deg)`}});
  if(words.length){const b=seen(say);if(b){const p=clamp((H*.88-b.top)/(H*.26))*words.length;words.forEach((w,i)=>w.style.opacity=clamp(p-i,.18,1))}}
  if(jobs){const b=seen(jobs);if(b)ink.style.transform=`scaleY(${clamp((H*.62-b.top)/b.height)})`}}
 requestAnimationFrame(loop)}
loop.y=scrollY;
const kick=()=>{};
addEventListener('scroll',()=>{const y=scrollY;nav.classList.toggle('on',y>40);dock.classList.toggle('on',y>420);nav.classList.toggle('up',y>last&&y>500);last=y},{passive:true});

const once=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;once.unobserve(e.target);const t=e.target,up=(els,d,f)=>els.forEach((b,i)=>b.animate([{...f},{transform:'none',opacity:1}],{duration:950,delay:i*d,easing:ease,fill:'backwards'}));
 if(t._l){t._l.forEach((l,i)=>l.animate([{transform:'translateY(115%) rotate(3deg)'},{transform:'none'}],{duration:1150,delay:i*110,easing:ease,fill:'backwards'}));if(t.closest('.talk'))setTimeout(()=>{const L=live.find(l=>l.h===t);if(L){L.wave=performance.now();L.idle=false}},700)}
 else if(t.matches('.c'))roll(t);
 else if(t.matches('.bars'))$('i',t).forEach((b,i)=>b.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:1200,delay:i*110,easing:ease,fill:'backwards'}));
 else if(t.matches('.four'))$('li',t).forEach((b,i)=>b.animate([{transform:`translateY(${120+i*50}px) rotateX(-38deg)`,opacity:0},{transform:'none',opacity:1}],{duration:1100,delay:i*110,easing:ease,fill:'backwards'}));
 else if(t.matches('.shot'))t.querySelector('button').animate([{clipPath:'inset(0 100% 0 0 round 14px)'},{clipPath:'inset(0 0 0 0 round 14px)'}],{duration:1200,easing:'cubic-bezier(.7,0,.15,1)'});
 else if(t.matches('.strip'))$('.card',t).forEach((b,i)=>b.animate([{transform:`translateX(${i%2?70:-70}%) rotate(${i%2?8:-8}deg)`,opacity:0},{transform:'none',opacity:1}],{duration:900,delay:i*90,easing:ease,fill:'backwards'}));
 else up([...t.children],70,{transform:'translateY(60px)',opacity:0})
}),{threshold:.18});
if(!calm){$('.head h2,.exp h2,.faq h2,.about h2,.talk h2,.case h1,.xtra h2,.case .band>h2,.ask h2,.bars,.four,.shot,.loop .grid,.takes,.jobs ul').forEach(e=>once.observe(e));$('.c').forEach(e=>{if(!(morphed&&e.closest('.case>header')))once.observe(e)});if(!matchMedia('(min-width:1001px)').matches)$('.strip').forEach(e=>once.observe(e))}

/* cairo time, next to the floating button and in the mobile bar */
const cks=$('.ck'),fmt=new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'numeric',minute:'2-digit'});
(function tick(){const n=new Date,t='Cairo · '+fmt.format(n);cks.forEach(c=>c.textContent=t);setTimeout(tick,60050-n%60000)})();
document.querySelector('.clock').hidden=false;
const fl=document.querySelector('.float');let foot=false;new IntersectionObserver(e=>{foot=e[0].isIntersecting}).observe(document.querySelector('footer'));

nav.classList.toggle('on',scrollY>40);requestAnimationFrame(loop);
}
