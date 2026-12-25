function ready(f){var n=0;(function g(){if(document.querySelector('.icorp-crm-v17 #flow .flow9-tabs button')&&document.querySelector('.icorp-crm-v17 #when'))f();else if(++n<80)setTimeout(g,200)})()}
/* блок «Путь заявки»: автопрокрутка этапов по 4 секунды, индикатор, оживление сцены */
ready(function(){var sec=document.querySelector('.icorp-crm-v17 #flow');if(!sec)return;var tabs=[].slice.call(sec.querySelectorAll('.flow9-tabs button'));var scene=sec.querySelector('.flow9-scene');if(tabs.length<2||!scene)return;
 var st=document.createElement('style');st.textContent='#allrecords #flow .flow9-tabs button{position:relative;overflow:hidden}'+
 '#allrecords #flow .flow9-tabs button>*:not(.efl-pr){position:relative;z-index:1}'+
 '#allrecords #flow .efl-pr{position:absolute;inset:0;border-radius:inherit;overflow:hidden;opacity:0;transition:opacity .4s;pointer-events:none;z-index:0}'+
 '#allrecords #flow .efl-pr i{display:block;height:100%;width:100%;background:linear-gradient(90deg,rgba(14,177,138,.05),rgba(14,177,138,.16));transform:scaleX(0);transform-origin:left;border-right:2px solid rgba(14,177,138,.55)}'+
 '#allrecords #flow .flow9-art::before,#allrecords #flow .flow9-art::after{display:none!important}'+
 '#allrecords #flow .efl-glow{position:absolute;left:50%;bottom:4%;width:62%;height:16%;margin-left:-31%;border-radius:50%;background:radial-gradient(closest-side,rgba(14,177,138,.38),rgba(14,177,138,0));filter:blur(6px);animation:eflGl 5s ease-in-out infinite;pointer-events:none;z-index:0}'+
 '@keyframes eflGl{0%,100%{transform:scale(1);opacity:.9}50%{transform:scale(.82);opacity:.55}}'+
 '#allrecords #flow .flow9-art{position:relative}#allrecords #flow .flow9-art img{position:relative;z-index:1}'+
 '#allrecords #flow button[aria-pressed=true] .efl-pr.on{opacity:1}'+
 '#allrecords #flow .flow9-scene{position:relative}'+
 '#allrecords #flow .flow9-art img:not([hidden]){animation:eflArt 1.1s cubic-bezier(.16,1,.3,1) both,eflFloat 5s ease-in-out 1.1s infinite}'+
 '@keyframes eflArt{0%{opacity:0;transform:translateY(46px) scale(.84) rotate(-4deg);filter:blur(10px)}60%{opacity:1;filter:none}100%{opacity:1;transform:none;filter:none}}'+
 '@keyframes eflFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-12px) rotate(.8deg)}}'+
 '#allrecords #flow .efl-in{animation:eflIn .6s cubic-bezier(.2,.8,.2,1) both}'+
 '@keyframes eflIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'+
 '#allrecords #flow .flow9-event .event-dot{position:relative}#allrecords #flow .flow9-event .event-dot::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid #0EB18A;animation:eflPing 1.6s ease-out infinite}'+
 '@keyframes eflPing{from{transform:scale(.6);opacity:1}to{transform:scale(2);opacity:0}}'+
 '#allrecords #flow .flow9-status.efl-wait{opacity:.35}#allrecords #flow .flow9-status.efl-wait span:first-child{animation:eflSpin .8s linear infinite}'+
 '#allrecords #flow .flow9-status.efl-pop span:first-child{animation:eflPop .5s cubic-bezier(.3,1.8,.5,1)}'+
 '@keyframes eflSpin{to{transform:rotate(360deg)}}@keyframes eflPop{0%{transform:scale(.3)}100%{transform:scale(1)}}'+
 '#allrecords #flow .efl-dot{position:absolute;left:0;top:0;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#0EB18A;box-shadow:0 0 14px rgba(14,177,138,.8);pointer-events:none;z-index:3;opacity:0}'+
 '#allrecords #flow .efl-ring{display:none}';
 document.head.appendChild(st);
 tabs.forEach(function(b){var p=document.createElement('span');p.className='efl-pr';p.innerHTML='<i></i>';b.appendChild(p)});
 var art=sec.querySelector('.flow9-art'),ev=sec.querySelector('.flow9-event'),stat=sec.querySelector('.flow9-status');
 var ring=document.createElement('span');ring.className='efl-ring';scene.appendChild(ring);if(art){var gl=document.createElement('span');gl.className='efl-glow';art.insertBefore(gl,art.firstChild)}
 var dots=[0,1,2].map(function(){var d=document.createElement('i');d.className='efl-dot';scene.appendChild(d);return d});
 var D=4000,auto=true,seen=false,t0=performance.now(),cur=-1,timer=0;
 function active(){for(var i=0;i<tabs.length;i++)if(tabs[i].getAttribute('aria-pressed')==='true')return i;return 0}
 function rel(el){var a=el.getBoundingClientRect(),b=scene.getBoundingClientRect();return [a.left-b.left,a.top-b.top,a.width,a.height]}
 function again(el,c){if(!el)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)}
 /* сцена при смене этапа */
 function play(){var copy=sec.querySelectorAll('.flow9-copy h3,.flow9-copy p,.flow9-copy li,.flow9-copy .flow10-next');[].forEach.call(copy,function(e,i){e.style.animationDelay=(i*.07)+'s';again(e,'efl-in')});
  if(ev){var kids=ev.querySelectorAll(':scope>div,:scope>p');[].forEach.call(kids,function(e,i){e.style.animationDelay=(.35+i*.12)+'s';again(e,'efl-in')})}
  if(stat){stat.classList.remove('efl-pop');stat.classList.add('efl-wait');clearTimeout(timer);timer=setTimeout(function(){stat.classList.remove('efl-wait');again(stat,'efl-pop')},1100)}
  var img=art&&art.querySelector('img:not([hidden])');if(img){var r=rel(img),s=Math.max(r[2],r[3])*.9;ring.style.width=ring.style.height=s+'px';ring.style.left=(r[0]+r[2]/2-s/2)+'px';ring.style.top=(r[1]+r[3]/2-s/2)+'px';again(ring,'go')}
  /* точки данных летят от картинки к карточке «Что происходит в CRM» */
  if(img&&ev&&innerWidth>959){var a=rel(img),b=rel(ev),x0=a[0]+a[2]*.72,y0=a[1]+a[3]*.42,x1=b[0]+10,y1=b[1]+b[3]*.38;
   dots.forEach(function(d,i){var st0=performance.now()+300+i*160;(function f(now){var k=(now-st0)/700;if(k<0){requestAnimationFrame(f);return}if(k>1){d.style.opacity=0;return}var e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;d.style.opacity=Math.sin(k*Math.PI);d.style.transform='translate('+(x0+(x1-x0)*e)+'px,'+(y0+(y1-y0)*e-Math.sin(k*Math.PI)*60)+'px)';requestAnimationFrame(f)})(performance.now())})}}
 new MutationObserver(function(){var a=active();if(a!==cur){cur=a;t0=performance.now();play()}}).observe(sec.querySelector('.flow9-tabs'),{attributes:true,subtree:true,attributeFilter:['aria-pressed']});
 /* ручной клик останавливает автопрокрутку до ухода блока с экрана */
 sec.addEventListener('click',function(e){if(!e.isTrusted)return;if(e.target.closest('.flow9-tabs button,[data-flow-next]')){auto=false;tabs.forEach(function(b){b.querySelector('.efl-pr').classList.remove('on')})}},true);
 cur=active();var was=false;
 (function loop(){requestAnimationFrame(loop);var now=performance.now(),r=sec.getBoundingClientRect(),vis=!document.hidden&&r.top<innerHeight*.7&&r.bottom>innerHeight*.3;
  /* блок ушёл с экрана: автопрокрутка снова включится, когда вернётесь */
  if(!vis){if(was)auto=true;was=false;t0=now}else if(!was){was=true;t0=now}
  if(!auto)t0=now;var a=active();tabs.forEach(function(b,i){var p=b.querySelector('.efl-pr');p.classList.toggle('on',auto&&vis&&i===a);if(i===a)p.firstChild.style.transform='scaleX('+Math.min(1,(now-t0)/D).toFixed(3)+')'});
  if(vis&&auto&&now-t0>=D){t0=now;tabs[(a+1)%tabs.length].click()}})();
});
