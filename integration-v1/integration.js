(()=>{const root=document.getElementById("icorp-integration");if(!root||root.dataset.ready)return;root.dataset.ready="1";
const tabs = [...root.querySelectorAll('[data-method]')];
function selectMethod(index){tabs.forEach((e,i)=>{e.setAttribute('aria-selected',String(i===index));e.tabIndex=i===index?0:-1});root.querySelectorAll('[data-panel]').forEach((e,i)=>e.hidden=i!==index)}
tabs.forEach((e,i)=>{e.addEventListener('click',()=>selectMethod(i));e.addEventListener('keydown',x=>{if(x.key==='ArrowRight'||x.key==='ArrowLeft'){x.preventDefault();const n=(i+(x.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectMethod(n);tabs[n].focus()}})});selectMethod(0);
const sceneTabs=[...root.querySelectorAll('[data-scene]')];function scene(i){sceneTabs.forEach((x,j)=>{x.setAttribute('aria-selected',String(i===j));x.tabIndex=i===j?0:-1});root.querySelectorAll('[data-scene-panel]').forEach((x,j)=>x.hidden=i!==j)}sceneTabs.forEach((x,i)=>{x.addEventListener('click',()=>scene(i));x.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+sceneTabs.length)%sceneTabs.length;scene(n);sceneTabs[n].focus()}})});scene(0);
const rail=root.querySelector('.case-rail'),cards=[...rail.querySelectorAll('.case3')],prev=root.querySelector('[data-case-prev]'),next=root.querySelector('[data-case-next]'),counter=root.querySelector('.case-counter'),progress=root.querySelector('.rail-progress i');function stride(){return cards[1].offsetLeft-cards[0].offsetLeft}function railState(){const total=rail.scrollWidth-rail.clientWidth,frac=total>0?rail.scrollLeft/total:0;const a=Math.min(cards.length,Math.round(rail.scrollLeft/stride())+1),visible=Math.max(1,Math.round(rail.clientWidth/stride())),b=Math.min(cards.length,a+visible-1);counter.textContent=(a===b?String(a).padStart(2,'0'):String(a).padStart(2,'0')+'–'+String(b).padStart(2,'0'))+' / '+String(cards.length).padStart(2,'0');prev.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft>=total-2;const w=100*rail.clientWidth/rail.scrollWidth;progress.style.width=w+'%';progress.style.left=(100-w)*frac+'%'};prev.addEventListener('click',()=>rail.scrollBy({left:-stride(),behavior:'smooth'}));next.addEventListener('click',()=>rail.scrollBy({left:stride(),behavior:'smooth'}));rail.addEventListener('scroll',railState,{passive:true});window.addEventListener('resize',railState);railState();
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const selector = ['.sec .heading > *','.case-controls','.case3','.rail-footer','.scenario9-controls','.situation-panes','.other-pains','.feature','.secondary-group-title','.system-extra article','.section-action','.method-tabs','.method-stage','.reliability-art','.log3','.guarantees3 article','.server-art','.servercontent','.result-photo','.result-list','.cost-factors','.cost-estimate','.timeline6 article','.supportart','.supportcopy','.industry3 article','.industry-other article','.tdk-nums2 > div','.tdk-sv','.end3 > div','.related-grid > a'].join(',');
 const elements=[...root.querySelectorAll(selector)];
 const compact=matchMedia('(max-width: 640px)').matches;
 const revealed=new WeakSet();
 function show(el,delay=0){
   if(revealed.has(el))return;
   revealed.add(el);
   el.style.setProperty('--reveal-delay',delay+'ms');
   el.classList.remove('motion-wait26');
   el.classList.add('motion-in26');
   const finish=()=>{el.classList.remove('motion-in26');el.style.removeProperty('--reveal-delay')};
   setTimeout(finish,delay+1250);
 }
 // Intro: text in reading order, illustration softly fades without moving.
 if(scrollY<100){
   root.querySelectorAll('.intro-text > *').forEach((el,i)=>show(el,70+i*105));
   const image=root.querySelector('.intro-media');
   if(image)show(image,190);
 }
 // Trigger close to the visible viewport, not far above the fold.
 const observer=new IntersectionObserver(entries=>{
   const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>{
     const d=a.boundingClientRect.top-b.boundingClientRect.top;
     return Math.abs(d)<24?a.boundingClientRect.left-b.boundingClientRect.left:d;
   });
   const groupCounts=new Map();
   for(const entry of visible){
     const el=entry.target;
     observer.unobserve(el);
     const rowKey=el.parentElement;
     const index=groupCounts.get(rowKey)||0;
     groupCounts.set(rowKey,index+1);
     const heading=el.closest('.heading')!==null;
     const delay=heading?index*85:Math.min(index*(compact?65:95),285);
     show(el,delay);
   }
 },{threshold:0,rootMargin:compact?'0px 0px -30px 0px':'0px 0px -52px 0px'});
 const benefits=[...root.querySelectorAll('.hero-benefits > div')];
 benefits.forEach((el,i)=>{
   if(scrollY<100 && el.getBoundingClientRect().top<innerHeight-24)show(el,360+i*90);
   else elements.unshift(el);
 });
 elements.forEach(el=>{
   const bounds=el.getBoundingClientRect();
   // Restoring an already scrolled page must not hide its visible content.
   if(bounds.bottom<=0 || (scrollY>100 && bounds.top<innerHeight))return;
   el.classList.add('motion-wait26');
   observer.observe(el);
 });
 // Make keyboard and anchor navigation fully readable immediately.
 function revealInstant(el){
   observer.unobserve(el);revealed.add(el);
   el.classList.remove('motion-wait26','motion-in26');el.style.removeProperty('--reveal-delay');
 }
 document.addEventListener('focusin',e=>{
   const el=e.target.closest('.motion-wait26,.motion-in26');
   if(el)revealInstant(el);
 });
 // On fast scrolling, don't leave elements behind the viewport hidden.
 let ticking=false;
 addEventListener('scroll',()=>{
   if(ticking)return;ticking=true;
   requestAnimationFrame(()=>{
     ticking=false;
     root.querySelectorAll('.motion-wait26').forEach(el=>{
       if(el.getBoundingClientRect().bottom<0)revealInstant(el);
     });
   });
 },{passive:true});
}
;(()=>{const line=root.querySelector('.timeline6');if(!line||!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion:reduce)').matches)return;const o=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){line.classList.add('timeline-reveal');o.disconnect()}}},{threshold:.25});o.observe(line)})()
;(()=>{const scenario=root.querySelector('.scenario9');if(!scenario)return;const buttons=[...scenario.querySelectorAll('[data-mode]')];for(const btn of buttons){btn.addEventListener('click',()=>{const manual=btn.dataset.mode==='manual';scenario.classList.toggle('is-manual',manual);buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))})}})()

})();