import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import Lenis from 'lenis';
gsap.registerPlugin(ScrollTrigger);const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const S=window.SUSMA,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const wa=(t,i=0)=>`https://wa.me/${S.whatsapp[i]}?text=${encodeURIComponent(t)}`;
// settings
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa||'Hello Susma, I would like to ask about your services.');a.target='_blank';a.rel='noopener'});
$$('[data-price]').forEach(e=>{const v=S.prices[e.dataset.price];e.textContent=v?'From Rs. '+v.toLocaleString('en-IN'):'Ask price'});
const of=$('.offer');if(of&&S.offer.show&&new Date()<=new Date(S.offer.endsOn+'T23:59:59+05:45')){$('span',of).textContent=S.offer.text;of.hidden=false;document.documentElement.style.setProperty('--of',of.offsetHeight+'px')}
// menu
const root=document.documentElement,bg=$('.burger');let lenis;
const menu=o=>{root.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');lenis&&(o?lenis.stop():lenis.start())};
bg.onclick=()=>menu(!root.classList.contains('open'));addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
const nav=$('.nav');const nv=()=>nav.classList.toggle('on',scrollY>60);addEventListener('scroll',nv,{passive:true});nv();
if(!calm){lenis=new Lenis({lerp:.11});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1},{passive:true});
// hero film
const v=$('.hero video');if(v){const tall=innerWidth/innerHeight<.85;v.poster=`assets/img/hero-${tall?'tall':'wide'}.jpg`;v.src=`assets/video/hero-${tall?'tall':'wide'}.mp4`;const b=$('.pause');const ic=()=>{b.innerHTML=v.paused?'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M4 2l12 7-12 7z"/></svg>':'<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor"><path d="M3 2h4v14H3zM11 2h4v14h-4z"/></svg>';b.setAttribute('aria-label',v.paused?'Play film':'Pause film')};v.onplay=v.onpause=ic;b.onclick=()=>v.paused?v.play():v.pause();if(!calm)v.play().catch(()=>{});ic()}
let glP;const GL=()=>glP||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='assets/js/veil.js';s.onload=()=>ok(window.SusmaVeil);s.onerror=no;document.head.append(s)});
// opening veil, once per visit
const cu=$('.curtain');if(cu){let seen;try{seen=sessionStorage.sv;sessionStorage.sv=1}catch{}
 if(calm||seen)cu.remove();else GL().then(({makeVeil})=>{const c=document.createElement('canvas');c.id='veil0';document.body.append(c);const k=makeVeil(c);k.size(innerWidth,innerHeight);k.place(innerWidth/2,-innerHeight*.16,innerWidth*1.35,innerHeight*1.45);k.draw(0,0);cu.remove();
  const o={l:0};gsap.from('.hero h1,.hero .side',{y:70,opacity:0,duration:1.3,stagger:.14,ease:'power3.out',delay:1});gsap.to(o,{l:1,duration:2.3,delay:.25,ease:'power2.inOut',onUpdate(){k.draw(o.l,performance.now()/1000,1-sm(.9,1,o.l),mx,my)},onComplete(){k.end();c.remove()}})}).catch(()=>cu.remove())}
// words light up
$$('.say p').forEach(p=>{const w=p.textContent.trim().split(/\s+/);p.innerHTML=w.map(x=>`<span class="w">${x}</span>`).join(' ');if(calm)return;const e=$$('.w',p);ScrollTrigger.create({trigger:p,start:'top 82%',end:'bottom 48%',scrub:true,onUpdate:s=>e.forEach((x,i)=>x.style.setProperty('--o',(.16+.84*clamp(s.progress*(e.length+5)-i,0,5)/5).toFixed(3)))});e.forEach(x=>x.style.setProperty('--o',.16))});
// veil transformation
const vs=$('.veil');if(vs){const pin=$('.pin',vs),fr=$('.frame',vs),af=$('.aft',vs),be=$('.bef',vs),t1=$('.t1',vs),t2=$('.t2',vs);
 if(calm){af.style.opacity=1;t2.style.opacity=1;t1.style.display='none'}else{let k,ask=false,p=0,on=false,cp=0;
 const size=()=>{if(!k)return;k.size(pin.clientWidth,pin.clientHeight);const a=fr.offsetWidth,b=fr.offsetHeight,r=fr.getBoundingClientRect(),q=pin.getBoundingClientRect();k.place(pin.clientWidth/2,r.top-q.top-b*.07,Math.min(a*1.62,pin.clientWidth*1.12),b*1.13)};
 gsap.ticker.add(t=>{if(!on)return;cp+=(p-cp)*.14;const L=cp<.5?1-sm(.08,.42,cp):sm(.56,.9,cp);af.style.opacity=sm(.44,.54,cp);t1.style.opacity=1-sm(.13,.23,cp);t2.style.opacity=sm(.68,.84,cp);t2.style.translate=`0 ${(1-sm(.68,.84,cp))*40}px`;be.style.scale=1+cp*.08;af.style.scale=1.09-cp*.08;k&&k.draw(L,t,cp<.5?sm(.05,.12,cp):1-sm(.9,.97,cp),mx,my)});
 ScrollTrigger.create({trigger:vs,start:'top top',end:'bottom bottom',onUpdate:s=>p=s.progress});
 new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!ask){ask=true;GL().then(m=>{k=m.makeVeil($('.cloth',vs));size()}).catch(()=>{})}},{rootMargin:'30%'}).observe(vs);addEventListener('resize',size)}}
// 3D ring: turns by itself, can be dragged
const rg=$('.ring');if(rg){const cy=$('.cyl',rg),A=$$('a',cy),n=A.length,st=360/n,now=$('.now',rg),pin=$('.pin',rg),pb=$('[data-p]',rg);let R,d=0,to=0,on=false,last=-1,paused=calm,hold=false,hover=false,drag=null,moved=0,free=0;
 const size=()=>{const h=Math.min(innerHeight,920),m=innerWidth<821,ch=m?Math.min(h*.44,innerWidth*1.02):Math.min(h*.56,540),cw=ch*.7;rg.style.setProperty('--cw',cw+'px');rg.style.setProperty('--ch',ch+'px');R=cw*1.13/2/Math.tan(Math.PI/n);A.forEach((a,i)=>{a.draggable=false;a.style.transform=`rotateY(${i*st}deg) translateZ(${R}px)`});draw()};
 const draw=()=>{cy.style.transform=`translateZ(${-R}px) rotateX(${-5-my}deg) rotateY(${-d+mx*3}deg)`;const k=((Math.round(d/st)%n)+n)%n;A.forEach((a,i)=>{const q=((i*st-d)%360+540)%360-180;a.style.setProperty('--b',(1-.62*clamp(Math.abs(q)/95)).toFixed(2));a.tabIndex=Math.abs(q)<60?0:-1});if(k!==last){last=k;now.textContent=A[k].dataset.n}};
 const ic=()=>{pb.innerHTML=paused?'<svg viewBox="0 0 18 18" fill="currentColor"><path d="M5 2l11 7-11 7z"/></svg>':'<svg viewBox="0 0 18 18" fill="currentColor"><path d="M4 2h3.500v14H4zM10.500 2H14v14h-3.500z"/></svg>';pb.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')};
 addEventListener('resize',size);size();ic();pb.onclick=()=>{paused=!paused;ic()};
 $$('[data-d]',rg).forEach(b=>b.onclick=()=>{to=(Math.round(to/st)+ +b.dataset.d)*st;free=performance.now()+3500;if(calm){d=to;draw()}});
 pin.addEventListener('pointerdown',e=>{if(e.target.closest('button,.more'))return;drag={x:e.clientX,t:to};moved=0;pin.style.cursor='grabbing'});
 addEventListener('pointermove',e=>{if(!drag)return;const q=e.clientX-drag.x;moved=Math.max(moved,Math.abs(q));to=drag.t-q*(innerWidth<821?.16:.09);if(calm){d=to;draw()}});
 const up=()=>{if(!drag)return;drag=null;pin.style.cursor='';if(moved>6){to=Math.round(to/st)*st;free=performance.now()+2500}};addEventListener('pointerup',up);addEventListener('pointercancel',up);
 rg.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation();moved=0}},true);
 if(!calm){let pt=0;gsap.ticker.add(t=>{const dt=Math.min(.05,t-pt);pt=t;if(!on)return;if(!paused&&!drag&&performance.now()>free)to+=dt*11;d+=(to-d)*.1;draw()});new IntersectionObserver(([e])=>on=e.isIntersecting,{rootMargin:'10%'}).observe(rg)}}
if(!calm){
 $$('.soc [data-n]').forEach(e=>{const n=+e.dataset.n,o={v:0},f=n%1?1:0;const w=()=>e.textContent=o.v.toFixed(f)+e.dataset.u;ScrollTrigger.create({trigger:e,start:'top 92%',once:true,onEnter:()=>gsap.to(o,{v:n,duration:1.8,ease:'power3.out',onUpdate:w})})});
 $$('.pack').forEach((e,i)=>gsap.fromTo(e,{rotateX:32,z:-260,y:130},{rotateX:0,z:0,y:0,ease:'none',scrollTrigger:{trigger:'.packs',start:`top ${98-i*0}%`,end:'top 34%',scrub:.6}}));
 $$('.grad .big').forEach(e=>gsap.fromTo(e,{clipPath:'inset(12% 14% 0% 14% round 3px)',scale:1.14},{clipPath:'inset(0% 0% 0% 0% round 0px)',scale:1,ease:'none',scrollTrigger:{trigger:e,start:'top 95%',end:'top 22%',scrub:.5}}));
 $$('.quote .im img,.ptop .im img').forEach(e=>gsap.fromTo(e,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:e.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
 $$('.cards').forEach(e=>gsap.from([...e.children],{y:70,opacity:0,duration:.9,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 84%',once:true}}));
 $$('.bars u').forEach((e,i)=>gsap.from(e,{scaleX:0,duration:1.2,delay:i*.07,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 94%',once:true}}));
 $$('.steps ol').forEach(e=>gsap.from($$('.v',e),{y:80,rotateX:24,transformPerspective:1100,transformOrigin:'50% 100%',opacity:0,duration:1.1,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 80%',once:true}}));
 $$('.meet .p1 img').forEach(e=>gsap.fromTo(e,{yPercent:0,scale:1.07},{yPercent:-4,scale:1.07,ease:'none',scrollTrigger:{trigger:'.meet .p1',start:'top bottom',end:'bottom top',scrub:.4}}));
 $$('[data-depth]').forEach(e=>gsap.fromTo(e,{y:90*e.dataset.depth},{y:-90*e.dataset.depth,ease:'none',scrollTrigger:{trigger:e,start:'top bottom',end:'bottom top',scrub:.4}}));
 const pt=$('.ptop');if(pt){gsap.from('.ptop h1,.ptop .lead,.ptop .row',{y:50,opacity:0,duration:1,stagger:.1,ease:'power3.out'});if($('.ptop .im'))gsap.from('.ptop .im',{y:160,rotateY:-24,transformPerspective:1300,duration:1.4,ease:'power3.out'})}
 $$('.cta h2').forEach(e=>gsap.fromTo(e,{rotateX:-50,transformPerspective:900,transformOrigin:'50% 100%'},{rotateX:0,ease:'none',scrollTrigger:{trigger:e,start:'top 100%',end:'top 66%',scrub:.5}}))}
$$('[data-g]').forEach(e=>{const v=S.google?.[e.dataset.g];if(v)e.textContent=v});
$$('.qs details').forEach(d=>d.addEventListener('toggle',()=>setTimeout(()=>ScrollTrigger.refresh(),420)));
// slider
$$('.ba').forEach(b=>$('input',b).oninput=e=>b.style.setProperty('--x',e.target.value+'%'));
// dialogs
const dl=$('dialog');if(dl){const bx=$('.box',dl);const shut=()=>dl.close();dl.addEventListener('close',()=>{bx.innerHTML='';lenis&&lenis.start()});dl.onclick=e=>{if(e.target===dl)shut()};const open=h=>{bx.innerHTML=h;$('[data-x]',bx).onclick=shut;dl.open||dl.showModal();lenis&&lenis.stop()};
 // On the real website the video plays in a pop-up. Inside a preview frame, or if YouTube is blocked, the link opens YouTube instead.
 let noYT=self!==top||location.protocol==='file:';addEventListener('securitypolicyviolation',e=>{if(!/youtube/.test(e.blockedURI))return;noYT=true;const f=$('iframe',bx);if(f){const p=document.createElement('p');p.textContent='This video opens on YouTube.';f.replaceWith(p)}});
 $$('.reel').forEach(r=>r.onclick=e=>{if(noYT||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();open(`<iframe title="${r.dataset.t}" src="https://www.youtube-nocookie.com/embed/${r.dataset.v}?autoplay=1&rel=0&playsinline=1" allow="autoplay;encrypted-media;fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="row"><a class="btn line" target="_blank" rel="noopener" href="${r.href}">Open on YouTube</a><button class="btn gold" data-x>Close video</button></div>`)});
 const W=$$('.wall button');let i=0;const show=k=>{const L=W.filter(x=>!x.hidden);i=(k+L.length)%L.length;const im=$('img',L[i]);open(`<img alt="${im.alt}" src="${im.dataset.f}"><div class="row"><button class="btn line" data-p>Previous</button><button class="btn line" data-n>Next</button><button class="btn gold" data-x>Close photo</button></div>`);$('[data-p]',bx).onclick=()=>show(i-1);$('[data-n]',bx).onclick=()=>show(i+1)};W.forEach(b=>b.onclick=()=>show(W.filter(x=>!x.hidden).indexOf(b)));addEventListener('keydown',e=>{if(dl.open&&$('[data-n]',bx)){e.key==='ArrowRight'&&show(i+1);e.key==='ArrowLeft'&&show(i-1)}});
 const F=$$('.filters button');const pick=k=>{F.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));W.forEach(b=>b.hidden=k!=='all'&&b.dataset.k!==k);ScrollTrigger.refresh()};F.forEach(b=>b.onclick=()=>pick(b.dataset.k));const h=location.hash.slice(1);if(F.some(b=>b.dataset.k===h))pick(h)}
// map
const mp=$('.map button');if(mp)mp.onclick=()=>{const f=document.createElement('iframe');f.title="Map to Susma's Beauty Academy";f.src='https://www.google.com/maps?q='+encodeURIComponent("Susma's Beauty Parlour & Makeup Studio Hetauda")+'&output=embed';mp.closest('.map').append(f)};
// Nepali calendar: month lengths for 2083, 2084 and 2085 BS. 1 Baisakh 2083 = 14 April 2026.
const BS={2083:[31,31,32,31,31,31,30,29,30,29,30,30],2084:[31,31,32,31,31,30,30,30,29,30,30,30],2085:[31,32,31,32,30,31,30,30,29,30,30,30]},BM=['Baisakh','Jestha','Asar','Shrawan','Bhadra','Asoj','Kartik','Mangsir','Poush','Magh','Falgun','Chaitra'],AM=['January','February','March','April','May','June','July','August','September','October','November','December'],DAY=864e5,B0=Date.UTC(2026,3,14)/DAY;
const months=[];{let d=B0;for(const y in BS)BS[y].forEach((n,m)=>{months.push({y:+y,m,s:d,n});d+=n})}const BEND=months.at(-1).s+months.at(-1).n-1;
const toBS=d=>{const k=months.find(k=>d>=k.s&&d<k.s+k.n);return k&&{y:k.y,m:k.m,d:d-k.s+1}},toAD=d=>{const t=new Date(d*DAY);return{y:t.getUTCFullYear(),m:t.getUTCMonth(),d:t.getUTCDate(),w:t.getUTCDay()}};
const bsT=d=>{const b=toBS(d);return`${b.d} ${BM[b.m]} ${b.y} BS`},adT=d=>new Date(d*DAY).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const adS=d=>new Date(d*DAY).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric',timeZone:'UTC'});
const cal=$('#cal');if(cal){const today=Math.floor((Date.now()+20700e3)/DAY),G=$('.days',cal),fd=$('[name=date]',cal);let mode='bs',sel=null,cur=today,view=today;
 const span=v=>{if(mode==='bs'){const k=months.find(k=>v>=k.s&&v<k.s+k.n);return{s:k.s,n:k.n,t:`${BM[k.m]} ${k.y}`}}const a=toAD(v),s=Date.UTC(a.y,a.m,1)/DAY;return{s,n:Date.UTC(a.y,a.m+1,1)/DAY-s,t:`${AM[a.m]} ${a.y}`}};
 const other=(s,e)=>{if(mode==='bs'){const a=toAD(s),b=toAD(e);return`${AM[a.m]}${a.y!==b.y?' '+a.y:''} to ${AM[b.m]} ${b.y}`}const a=toBS(Math.max(s,B0)),b=toBS(Math.min(e,BEND));return`${BM[a.m]}${a.y!==b.y?' '+a.y:''} to ${BM[b.m]} ${b.y}`};
 const draw=f=>{const k=span(view);$('.cttl b',cal).textContent=k.t;$('.cttl span',cal).textContent=other(k.s,k.s+k.n-1);const tab=cur>=k.s&&cur<k.s+k.n?cur:Math.max(k.s,today);G.innerHTML='';for(let i=0;i<k.n;i++){const d=k.s+i,a=toAD(d),b=toBS(d),x=document.createElement('button');x.type='button';const main=mode==='bs'?b?.d:a.d,sub=mode==='bs'?(a.d===1||i===0?`${a.d} ${AM[a.m].slice(0,3)}`:a.d):b?(b.d===1||i===0?`${b.d} ${BM[b.m].slice(0,3)}`:b.d):'';x.innerHTML=`<b>${main}</b><small>${sub}</small>`;if(i===0)x.style.gridColumnStart=a.w+1;x.className=(a.w===6?'sat ':'')+(d===today?'tdy ':'');x.disabled=d<today||d>BEND;x.tabIndex=d===tab?0:-1;x.setAttribute('aria-pressed',d===sel);x.setAttribute('aria-label',b?`${bsT(d)}, ${adT(d)}`:adT(d));x.onclick=()=>pick(d);x.dataset.d=d;G.append(x)}
  $('[data-s="-1"]',cal).disabled=k.s<=today;$('[data-s="1"]',cal).disabled=k.s+k.n>BEND;if(f)$(`[data-d="${cur}"]`,G)?.focus()};
 const bt=$('.dbtn',cal),bo=$('.cbox',cal);
 const show=on=>{if(on===!bo.hidden)return;bo.hidden=!on;document.body.classList.toggle('cal-open',on);if(on)$('#e-date').textContent='';bt.setAttribute('aria-expanded',on);if(!on)return;view=cur=sel||today;draw();const r=bt.getBoundingClientRect(),h=bo.offsetHeight+12;bo.classList.toggle('up',innerHeight-r.bottom<h&&r.top-90>h);if(!bo.classList.contains('up')&&innerHeight-r.bottom<h){const y=scrollY+r.top-Math.max(100,innerHeight-h-r.height-16);lenis?lenis.scrollTo(y,{duration:.5}):scrollTo(0,y)}$('.days [tabindex="0"]',cal)?.focus({preventScroll:true})};
 const pick=d=>{sel=cur=d;fd.value=d;$('#dval').innerHTML=`<b>${bsT(d)}</b><small>${adS(d)}</small>`;bt.classList.add('has');$('#e-date').textContent='';cal.classList.remove('bad');show(false);bt.focus({preventScroll:true})};
 bt.onclick=()=>show(bo.hidden);cal.addEventListener('keydown',e=>{if(e.key==='Escape'&&!bo.hidden){show(false);bt.focus()}});document.addEventListener('pointerdown',e=>{if(!cal.contains(e.target))show(false)});cal.addEventListener('focusout',e=>{if(e.relatedTarget&&!cal.contains(e.relatedTarget))show(false)});
 $$('[data-m]',cal).forEach(b=>b.onclick=()=>{mode=b.dataset.m;$$('[data-m]',cal).forEach(x=>x.setAttribute('aria-pressed',x===b));if(sel)view=sel;draw()});
 $$('[data-s]',cal).forEach(b=>b.onclick=()=>{const k=span(view);view=+b.dataset.s>0?k.s+k.n:k.s-1;draw()});
 G.onkeydown=e=>{const s={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!s)return;e.preventDefault();cur=clamp(+e.target.dataset.d+s,today,BEND);view=cur;draw(true)};draw()}
// booking
const fm=$('#book');if(fm){const q=new URLSearchParams(location.search).get('for'),s=fm.service;if(q){const o=[...s.options].find(o=>o.value===q)||[...s.options].find(o=>o.value===q+' course');if(o)s.value=o.value}
 const isC=()=>s.selectedOptions[0]?.parentNode.label==='Courses';const lab=()=>$('#dl').textContent=isC()?'When would you like to start?':'Date of your event';s.addEventListener('change',lab);lab();
 const chk=(el,m)=>{const miss=!el.value.trim();$('#e-'+el.name).textContent=miss?m:'';if(el.name==='date')cal.classList.toggle('bad',miss);else el.setAttribute('aria-invalid',miss);return miss};const R=[[fm.name_,'Please write your name.'],[s,'Please choose a service or course.'],[fm.date,'Please choose a date.']];
 [fm.name_,s].forEach((el,i)=>el.addEventListener(i?'change':'input',()=>el.getAttribute('aria-invalid')==='true'&&chk(...R[i])));
 fm.onsubmit=e=>{e.preventDefault();const bad=R.filter(r=>chk(...r));if(bad.length){const t=bad[0][0]===fm.date?$('.dbtn',cal):bad[0][0];const y=(bad[0][0]===fm.date?cal:t).getBoundingClientRect().top+scrollY-130;lenis?lenis.scrollTo(y,{duration:.7}):scrollTo(0,y);t.focus({preventScroll:true});return}
 const c=isC(),d=+fm.date.value;const m=`Hello Susma, I would like to ${c?'join a course':'book an appointment'}.\n\nName: ${fm.name_.value.trim()}\n${c?'Course':'Service'}: ${s.value}\n${c?'Start':'Date'}: ${bsT(d)} (${adT(d)})${fm.time.value?'\nReady by: '+fm.time.value:''}${fm.note.value.trim()?'\nNote: '+fm.note.value.trim():''}`;const u=wa(m,+fm.num.value);$('#sent').innerHTML='Your message is ready in WhatsApp. Press send there to finish. <a href="'+u+'" target="_blank" rel="noopener">Open it again</a>';window.open(u,'_blank','noopener')}}
addEventListener('load',()=>ScrollTrigger.refresh());
