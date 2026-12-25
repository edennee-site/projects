(function(){
var tpl=null;
var cl=function(x,a,b){a=a||0;b=b==null?1:b;return Math.min(b,Math.max(a,x))},ez=function(x){x=cl(x);return x*x*(3-2*x)},mix=function(a,b,k){return a+(b-a)*k};
var IC={doc:'<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',ok:'<path d="M5 12.5 10 17 19 7.5"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
 db:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',plug:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',coin:'<circle cx="9" cy="9" r="6"/><path d="M15.5 9.5A6 6 0 1 1 9.5 15.5M9 6.5v5M7 8h3.5a1.2 1.2 0 0 1 0 2.4H7"/>',flow:'<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="3" width="6" height="6" rx="1.5"/><rect x="9" y="15" width="6" height="6" rx="1.5"/><path d="M6 9v2a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V9M12 13v2"/>',srv:'<rect x="4" y="3" width="16" height="7" rx="2"/><rect x="4" y="14" width="16" height="7" rx="2"/><path d="M8 6.5h.01M8 17.5h.01"/>'};
var svg=function(n,s){return '<svg class="ic" viewBox="0 0 24 24" style="width:'+(s||16)+'px;height:'+(s||16)+'px">'+IC[n]+'</svg>'};


/* блок «Готовая CRM больше не подходит»: картинка мягко выезжает снизу при прокрутке */
(function(){var img=document.querySelector('.icorp-crm-v17 #when .need-visual img');if(!img)return;var box=img.closest('.need-main')||img.parentNode,tk=false;
 img.style.willChange='transform';img.style.transition='transform .25s linear';
 function upd(){tk=false;var r=box.getBoundingClientRect(),vh=innerHeight;var p=Math.min(1,Math.max(0,(vh-r.top)/(vh*.85)));var e=1-Math.pow(1-p,3);img.style.transform='translate3d(0,'+((1-e)*70).toFixed(1)+'px,0) scale('+(1.06-.06*e).toFixed(3)+')'}
 addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd()})();

/* блок «Путь заявки»: автопрокрутка этапов по 4 секунды, индикатор, оживление сцены */
(function(){var sec=document.querySelector('.icorp-crm-v17 #flow');if(!sec)return;var tabs=[].slice.call(sec.querySelectorAll('.flow9-tabs button'));var scene=sec.querySelector('.flow9-scene');if(tabs.length<2||!scene)return;
 var st=document.createElement('style');st.textContent='#allrecords #flow .flow9-tabs button{position:relative;overflow:hidden}'+
 '#allrecords #flow .efl-pr{position:absolute;left:28px;right:28px;bottom:10px;height:3px;border-radius:3px;background:rgba(14,177,138,.14);overflow:hidden;opacity:0;transition:opacity .3s;pointer-events:none}'+
 '#allrecords #flow .efl-pr i{display:block;height:100%;width:100%;background:#0EB18A;transform:scaleX(0);transform-origin:left}'+
 '#allrecords #flow button[aria-pressed=true] .efl-pr.on{opacity:1}'+
 '#allrecords #flow .flow9-scene{position:relative}'+
 '#allrecords #flow .flow9-art img:not([hidden]){animation:eflArt .9s cubic-bezier(.2,.8,.2,1) both,eflFloat 5s ease-in-out .9s infinite}'+
 '@keyframes eflArt{from{opacity:0;transform:translateY(30px) scale(.9) rotate(-3deg);filter:blur(8px)}to{opacity:1;transform:none;filter:none}}'+
 '@keyframes eflFloat{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-10px) rotate(1deg)}}'+
 '#allrecords #flow .efl-in{animation:eflIn .6s cubic-bezier(.2,.8,.2,1) both}'+
 '@keyframes eflIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'+
 '#allrecords #flow .flow9-event .event-dot{position:relative}#allrecords #flow .flow9-event .event-dot::after{content:"";position:absolute;inset:-5px;border-radius:50%;border:2px solid #0EB18A;animation:eflPing 1.6s ease-out infinite}'+
 '@keyframes eflPing{from{transform:scale(.6);opacity:1}to{transform:scale(2);opacity:0}}'+
 '#allrecords #flow .flow9-status.efl-wait{opacity:.35}#allrecords #flow .flow9-status.efl-wait span:first-child{animation:eflSpin .8s linear infinite}'+
 '#allrecords #flow .flow9-status.efl-pop span:first-child{animation:eflPop .5s cubic-bezier(.3,1.8,.5,1)}'+
 '@keyframes eflSpin{to{transform:rotate(360deg)}}@keyframes eflPop{0%{transform:scale(.3)}100%{transform:scale(1)}}'+
 '#allrecords #flow .efl-dot{position:absolute;left:0;top:0;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;background:#0EB18A;box-shadow:0 0 14px rgba(14,177,138,.8);pointer-events:none;z-index:3;opacity:0}'+
 '#allrecords #flow .efl-ring{position:absolute;border-radius:50%;border:1px solid rgba(14,177,138,.45);pointer-events:none;opacity:0;z-index:0}'+
 '#allrecords #flow .efl-ring.go{animation:eflRing 1.4s ease-out}@keyframes eflRing{from{transform:scale(.55);opacity:.9}to{transform:scale(1.25);opacity:0}}';
 document.head.appendChild(st);
 tabs.forEach(function(b){var p=document.createElement('span');p.className='efl-pr';p.innerHTML='<i></i>';b.appendChild(p)});
 var art=sec.querySelector('.flow9-art'),ev=sec.querySelector('.flow9-event'),stat=sec.querySelector('.flow9-status');
 var ring=document.createElement('span');ring.className='efl-ring';scene.appendChild(ring);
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
 new IntersectionObserver(function(en){seen=en[0].isIntersecting;if(!seen){auto=true}else{t0=performance.now()}},{threshold:.25}).observe(sec);
 cur=active();
 (function loop(now){requestAnimationFrame(loop);var a=active();tabs.forEach(function(b,i){var p=b.querySelector('.efl-pr');p.classList.toggle('on',auto&&i===a);if(i===a&&auto)p.firstChild.style.transform='scaleX('+Math.min(1,(now-t0)/D)+')'});
  if(!auto||!seen||document.hidden){t0=now-Math.min(now-t0,D*.999)*(auto&&seen?1:0)-(auto?0:0);return}
  if(now-t0>=D){t0=now;tabs[(a+1)%tabs.length].click()}})(performance.now());
})();
/* блок «Когда нужна CRM»: вместо галочек смысловые иконки */
(function(){var L=document.querySelectorAll('.icorp-crm-v17 #when .need-list article>span');var N=['db','plug','coin','flow','srv'];
 [].forEach.call(L,function(s,i){if(N[i])s.innerHTML='<svg class="crm-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+IC[N[i]]+'</svg>'})})();

var q=function(r,s){return r.querySelector(s)},qa=function(r,s){return [].slice.call(r.querySelectorAll(s))};
var setT=function(e,v){if(e&&e.textContent!==v)e.textContent=v};
function pos(el,root){var x=0,y=0;while(el&&el!==root){x+=el.offsetLeft;y+=el.offsetTop;el=el.offsetParent}return [x,y]}
/* плавная перестановка элементов: запоминаем места, меняем DOM, анимируем к новым местам */
function flip(list,root,mut){var a=list.map(function(e){return pos(e,root)});mut();list.forEach(function(e,i){var b=pos(e,root),dx=a[i][0]-b[0],dy=a[i][1]-b[1];if(!dx&&!dy)return;e.style.transition='none';e.style.transform='translate('+dx+'px,'+dy+'px)';e.offsetWidth;e.style.transition='transform .55s cubic-bezier(.2,.8,.2,1)';e.style.transform=''})}
function count(el,to,k,fmt){setT(el,fmt(to*ez(k)))}
var sp=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')};
var CUR='<svg viewBox="0 0 24 24" style="width:100%;height:100%"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#1B1D1C" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
function cursor(host){var c=document.createElement('div');c.className='ecf-cur';c.innerHTML=CUR;host.appendChild(c);return c}

var S=[];
/* у каждого экрана короткий сценарий: камера наезжает на место действия, показывает его и отъезжает */
/* 1. Воронка */
S[0]={L:6.8,init:function(r){var bd=q(r,'.bd');bd.style.position='relative';this.bd=bd;this.cur=cursor(bd);this.card=q(r,'.cd.sel');this.cols=qa(r,'.col');var o=pos(this.card,bd);this.o=o;this.cur.style.transform='translate('+(o[0]+this.card.offsetWidth+120)+'px,'+(o[1]+260)+'px)'},
 ev:[[.05,function(){this.zoom(q(this.r,'.bd'),1.45,.62,.3)}],
  [.45,function(){this.cur.classList.add('on','gl');this.cur.style.transform='translate('+(this.o[0]+this.card.offsetWidth*.7)+'px,'+(this.o[1]+60)+'px)'}],
  [1.0,function(){this.cur.classList.remove('gl');this.card.classList.add('ecf-lift');this.cur.classList.add('dn')}],
  [2.05,function(r){var me=this,col3=this.cols[2],first=q(col3,'.cd'),all=qa(r,'.cd');this.cur.classList.remove('dn');this.card.classList.remove('ecf-lift');
   flip(all,this.bd,function(){me.card.style.transform='';col3.insertBefore(me.card,first)});me.card.classList.add('ecf-flash');
   setT(q(this.cols[1],'em'),'(8)');setT(q(this.cols[2],'em'),'(7)');setT(qa(this.cols[1],'.ch small span')[1],'1 900 000 000 сум');setT(qa(this.cols[2],'.ch small span')[1],'2 500 000 000 сум');
   var tg=q(this.card,'.tg');tg.textContent='КП отправлено';tg.className='tg ok'}],
  [2.4,function(){this.cur.classList.remove('on');this.zoom(q(this.r,'.pn'),1.55,.5,.42)}],
  [2.9,function(r){var s=qa(r,'.stg i');if(s[2])s[2].classList.add('d')}],
  [3.2,function(r){var tl=q(r,'.tl'),h=q(tl,'h5'),d=document.createElement('div');var f=q(tl,'div');d.innerHTML=f.innerHTML;d.className='ecf-in ecf-hl';var sp2=q(d,'span');if(sp2)sp2.innerHTML=svg('doc',14);q(d,'p').innerHTML='КП отправлено клиенту<em>Только что</em>';tl.insertBefore(d,h.nextSibling)}],
  [3.6,function(r){var n=q(r,'.nx');n.classList.add('ecf-flash');setT(q(n,'b'),'Ждём ответ по КП');var s=q(n,'span');if(s)s.lastChild.textContent='Напоминание завтра, 10:00'}],
  [4.7,function(){this.zoom(null,1)}]],
 tick:function(r,t){if(t>1.0&&t<2.05){var k=ez((t-1.05)/.95),f=q(this.cols[2],'.cd'),tp=pos(f,this.bd),dx=(tp[0]-this.o[0])*k,dy=(tp[1]-this.o[1])*k;this.card.style.transform='translate('+dx+'px,'+dy+'px) rotate(-1.5deg) scale(1.03)';this.cur.style.transform='translate('+(this.o[0]+this.card.offsetWidth*.7+dx)+'px,'+(this.o[1]+60+dy)+'px)'}}};

/* 2. Телефония */
S[1]={L:7,init:function(r){var me=this;this.kb=qa(r,'.k .v b');this.kv=this.kb.map(function(b){return parseInt(b.textContent,10)});this.kb.forEach(function(b){b.textContent='0'});
 var sv=q(r,'.cb svg');this.paths=qa(sv,'path');this.paths.forEach(function(p,i){if(i===0){p.style.opacity=0;p.style.transition='opacity .6s'}else{var l=p.getTotalLength();p.style.strokeDasharray=l;p.style.strokeDashoffset=l;p.dataset.l=l}});
 this.tip=qa(sv,'g,circle,line[stroke-dasharray]');this.tip.forEach(function(e){e.style.opacity=0;e.style.transition='opacity .4s'});
 this.rg=qa(r,'.ring circle')[1];this.rg.setAttribute('stroke-dasharray','0 289');this.rt=q(r,'.ring text');this.rt.textContent='0%';this.rows=qa(r,'.tbl tr').slice(1);this.rows.forEach(function(e){e.style.opacity=0;e.style.transition='opacity .4s'});
 this.waves=qa(r,'.wave i');this.tm=q(r,'.ac .tm');this.st3=qa(r,'.st3 b')},
 ev:[[.05,function(){this.zoom(q(this.r,'.kp'),1.5,.45,.5)}],
  [1.5,function(){this.zoom(q(this.r,'.cb'),1.45,.5,.45)}],[2.4,function(){this.paths[0].style.opacity=1;this.tip.forEach(function(e){e.style.opacity=1});this.rows.forEach(function(e,k){setTimeout(function(){e.style.opacity=1},k*120)})}],
  [3.1,function(){this.zoom(q(this.r,'.ac'),1.75,.5,.5)}],[3.9,function(){setT(this.st3[1],'4');this.st3[1].parentNode.classList.add('ecf-flash')}],
  [4.6,function(){this.zoom(null,1);this.kv[0]=527;this.kb[0].parentNode.classList.add('ecf-flash')}]],
 tick:function(r,t){var me=this,k=ez((t-.35)/.9);this.kb.forEach(function(b,i){setT(b,String(Math.round(me.kv[i]*k)))});
  this.rg.setAttribute('stroke-dasharray',(271.7*k).toFixed(1)+' 289');setT(this.rt,Math.round(94*k)+'%');
  this.paths.forEach(function(p,i){if(i)p.style.strokeDashoffset=p.dataset.l*(1-ez((t-1.7)/1))});
  var s=137+Math.floor(t);setT(this.tm,('0'+Math.floor(s/60)).slice(-2)+':'+('0'+s%60).slice(-2));
  this.waves.forEach(function(w,i){w.style.height=(18+Math.abs(Math.sin(t*7+i*.8)*Math.sin(t*2.6+i*.33))*82)+'%'})}};

/* 3. Мессенджеры */
S[2]={L:7.4,init:function(r){this.msgs=q(r,'.msgs');this.typ=q(r,'.typ');this.qr=qa(r,'.qr span');this.list=q(r,'.p2');var m=this.msgs;
 this.scroll=function(){var ex=m.scrollHeight-m.clientHeight;qa(m,':scope>*').forEach(function(e){e.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)';e.style.transform=ex>0?'translateY('+(-ex)+'px)':''})}},
 ev:[[.05,function(){this.zoom(q(this.r,'.p3'),1.5,.5,.62)}],[.8,function(){this.qr[0].classList.add('ecf-press')}],
  [1.1,function(){this.typ.style.display='none';this.qr[0].classList.remove('ecf-press');var m=document.createElement('div');m.className='m me ecf-in';m.innerHTML='<small>Вы · 10:25</small><p>Отправляю КП, посмотрите, пожалуйста</p>';this.msgs.appendChild(m);var c=q(this.msgs,'.crd').cloneNode(true);c.classList.add('ecf-in');c.style.alignSelf='flex-end';setT(q(c,'small'),'Отправлено только что · 248 КБ');this.msgs.appendChild(c);this.scroll()}],
  [2.4,function(){this.zoom(q(this.r,'.p2'),1.6,.5,.28)}],
  [2.8,function(r){var it=qa(this.list,'.cv2'),f=it[0],n=f.cloneNode(true);n.classList.add('ecf-in','ecf-hl');f.classList.remove('on');
   setT(q(n,'.av'),'МЮ');q(n,'.av').style.background='#C49A78';setT(q(n,'.t b'),'Мадина Юнусова');setT(q(n,'.t small'),'10:26');setT(q(n,'.t p'),'Здравствуйте! Есть в наличии 20 штук?');setT(q(n,'.n'),'1');
   flip(it,r,function(){f.parentNode.insertBefore(n,f)});setT(q(r,'.p1 .it.on b'),'49');var d=q(r,'.dk .on em');setT(d,'17');setT(q(r,'.tabs .on'),'Все 49')}],
  [3.9,function(){this.zoom(q(this.r,'.p3'),1.5,.5,.62);this.typ.style.display='';this.msgs.appendChild(this.typ);this.scroll()}],
  [4.8,function(){this.typ.style.display='none';var m=document.createElement('div');m.className='m in ecf-in';m.innerHTML='<small>Рустам · 10:27</small><p>Получил, спасибо! Пришлите и счёт, пожалуйста</p>';this.msgs.appendChild(m);this.scroll()}],
  [5.5,function(){this.zoom(null,1)}]],
 tick:function(){}};

/* 4. Интеграции */
S[3]={L:7,init:function(r){this.cards=qa(r,'.gr .c');this.n=q(r,'.ct h1 small');this.st=qa(r,'.bn .st b');this.ic=q(r,'.bn .i svg');this.onHtml=q(this.cards[0],'.bt').innerHTML;this.cnt=4},
 conn:function(c,stage){var b=q(c,'.ebtn');if(stage===0){b.classList.add('ecf-press');b.innerHTML='<i class="ecf-spin"></i>Подключение…'}else{c.classList.add('on');var o=document.createElement('span');o.className='ok ecf-in';o.innerHTML='<i></i>Подключено · только что';c.insertBefore(o,q(c,'p'));q(c,'.bt').innerHTML=this.onHtml;c.classList.add('ecf-flash');this.cnt++;setT(this.n,this.cnt+' подключено из 12')}},
 ev:[[.05,function(){this.zoom(this.cards[4],1.9,.5,.5)}],[.6,function(){this.conn(this.cards[4],0)}],[1.4,function(){this.conn(this.cards[4],1);setT(this.st[2],'только что')}],
  [2.2,function(){this.zoom(this.cards[6],1.9,.5,.5)}],[2.7,function(){this.conn(this.cards[6],0)}],[3.5,function(){this.conn(this.cards[6],1)}],
  [4.2,function(){this.zoom(q(this.r,'.bn'),1.6,.5,.5)}],[5.4,function(){this.zoom(null,1)}]],
 tick:function(r,t){setT(this.st[0],sp(1284+Math.floor(t*(t>4.2?40:5))));if(this.ic)this.ic.style.transform='rotate('+(t*200)+'deg)'}};

/* 5. ИИ-ассистент */
S[4]={L:7.4,init:function(r){var a=q(r,'.chat .a');this.q=q(r,'.chat .q');this.a=a;this.dl=q(a,'.dl');this.ac=q(a,'.ac');
 var tn=null;[].forEach.call(a.childNodes,function(n){if(n.nodeType===3&&n.textContent.trim())tn=n});this.txt=tn.textContent.trim();this.tn=tn;tn.textContent='';
 this.q.style.opacity=0;a.style.opacity=0;this.dl.style.display='none';this.ac.style.display='none';
 this.dots=document.createElement('span');this.dots.className='ecf-dots';this.dots.innerHTML='<i></i><i></i><i></i>';a.insertBefore(this.dots,this.dl);
 this.inp=q(r,'.in .t');q(r,'.orb').classList.add('ecf-orb')},
 ev:[[.05,function(){this.zoom(q(this.r,'.chat'),1.35,.5,.45)}],[.3,function(){this.q.style.opacity='';this.q.classList.add('ecf-in')}],[.75,function(){this.a.style.opacity='';this.a.classList.add('ecf-in')}],[1.3,function(){this.dots.style.display='none'}],
  [2.2,function(){this.dl.style.display='';qa(this.dl,':scope>div').forEach(function(d,i){d.style.animationDelay=(i*.18)+'s';d.classList.add('ecf-in')})}],
  [2.9,function(){this.ac.style.display='';this.ac.classList.add('ecf-in')}],
  [3.5,function(){q(this.ac,'.g').classList.add('ecf-press')}],[3.8,function(){var g=q(this.ac,'.g');g.classList.remove('ecf-press');g.classList.add('ecf-done');g.innerHTML=svg('ok',13)+' 3 задачи созданы'}],
  [4.5,function(){this.zoom(q(this.r,'.in'),1.5,.5,.5)}],[6,function(){this.zoom(null,1)}]],
 tick:function(r,t){if(t>1.3)setT(this.tn,' '+this.txt.slice(0,Math.round(this.txt.length*cl((t-1.3)/.8)))+' ');
  var Q='Сделай сводку звонков за вчера';if(t>4.7){setT(this.inp,Q.slice(0,Math.round(Q.length*cl((t-4.7)/1.1))));this.inp.classList.add('ecf-typing')}}};

/* 6. Аналитика */
S[5]={L:7,init:function(r){this.kb=qa(r,'.kp .v b');this.kt=this.kb.map(function(b){return b.textContent});
 var sv=q(r,'.r2 .cd svg');this.bars=qa(sv,'line').filter(function(l){return l.getAttribute('x1')===l.getAttribute('x2')});this.bars.forEach(function(l){l.dataset.y=l.getAttribute('y1');l.setAttribute('y1',l.getAttribute('y2'))});
 this.dots=qa(sv,'circle');this.dots.forEach(function(c){c.style.opacity=0;c.style.transition='opacity .3s'});
 this.fn=qa(r,'.fn .bar i');this.fn.forEach(function(i){i.dataset.w=i.style.width;i.style.width='0';i.style.transition='width .8s cubic-bezier(.2,.8,.2,1)'});
 this.gb=qa(r,'.gb i');this.gb.forEach(function(i){i.dataset.h=i.style.height;i.style.height='0';i.style.transition='height .5s cubic-bezier(.2,.8,.2,1)'});
 this.rows=qa(r,'.tb tr').slice(1);this.rows.forEach(function(e){e.style.opacity=0;e.style.transition='opacity .4s'});this.big=q(r,'.big')},
 ev:[[.05,function(){this.zoom(q(this.r,'.kp'),1.45,.5,.5)}],[1.4,function(){this.zoom(q(this.r,'.r2 .cd'),1.5,.5,.5)}],[2.4,function(){this.dots.forEach(function(c){c.style.opacity=1})}],
  [2.7,function(){var b=this.big;b.classList.add('ecf-flash');setT(q(b,'b'),'46 млн');setT(q(b,'em'),'+44%');setT(qa(b,'small')[1],'7 сделок оплачено')}],
  [3.4,function(){this.zoom(q(this.r,'.fn'),1.6,.5,.5);var f=this.fn;setTimeout(function(){f.forEach(function(i,k){setTimeout(function(){i.style.width=i.dataset.w},k*110)})},300)}],
  [4.9,function(){this.zoom(null,1);this.gb.forEach(function(i,k){setTimeout(function(){i.style.height=i.dataset.h},k*14)});this.rows.forEach(function(e,k){setTimeout(function(){e.style.opacity=1},k*100)})}]],
 tick:function(r,t){var me=this,k=ez((t-.35)/.9);this.kb.forEach(function(b,i){var s=me.kt[i],m=s.match(/[\d,]+/);if(!m)return;var v=parseFloat(m[0].replace(',','.')),d=(m[0].split(',')[1]||'').length;setT(b,s.replace(m[0],(v*k).toFixed(d).replace('.',',')))});
  this.bars.forEach(function(l,i){var kk=ez((t-1.6-i*.018)/.5);l.setAttribute('y1',mix(+l.getAttribute('y2'),+l.dataset.y,kk))})}};

/* 7. Роли и доступ */
S[6]={L:7,init:function(r){this.rows=qa(r,'table tr').slice(1);this.save=q(r,'.tp .bt.g');this.sm=q(r,'.tp small');this.us=qa(r,'.us');this.lg0=qa(r,'.pn.r .lg')[0]},
 cell:function(ri,ci,st){var c=qa(this.rows[ri],'.tg')[ci];if(c)c.className='tg '+st+' ecf-tg-pop'},
 ev:[[.05,function(){this.zoom(q(this.r,'table'),1.45,.35,.6)}],[.6,function(){this.cell(5,0,'on');setT(qa(this.rows[5],'small')[0],'Только просмотр')}],[1.1,function(){this.cell(4,0,'on');setT(qa(this.rows[4],'small')[0],'Все отделы')}],[1.6,function(){this.cell(1,4,'off')}],
  [2.2,function(){this.zoom(q(this.r,'.tp'),1.6,.75,.5)}],[2.7,function(){this.save.classList.add('ecf-press')}],[2.95,function(){this.save.classList.remove('ecf-press');this.save.textContent='Сохранено ✓';this.save.classList.add('ecf-flash');setT(this.sm,'8 сотрудников · изменено только что')}],
  [3.5,function(){this.zoom(q(this.r,'.pn.r'),1.5,.5,.6)}],[3.8,function(){var d=this.lg0.cloneNode(true);d.classList.remove('wr');d.classList.add('ecf-in','ecf-hl');q(d,'div').innerHTML='Дилшод изменил права роли «Менеджер продаж»<small>Только что</small>';this.lg0.parentNode.insertBefore(d,this.lg0)}],
  [4.4,function(){var s=q(this.us[2],'.s');s.classList.add('on');s.textContent='Онлайн'}],[5.2,function(){this.zoom(null,1)}]],
 tick:function(){}};

/* монтаж: вместо картинок вкладок живые интерфейсы, масштаб под размер блока */
var panels=[],boxes=[];
function mount(){tpl=document.getElementById('ecfT');if(!tpl)return false;var demos=document.querySelectorAll('.icorp-crm-v17 #features .feature-panel .demo');if(demos.length<7)return false;
 var src=document.createElement('div');src.innerHTML=tpl.innerHTML;var scr=qa(src,':scope>.w');
 [].forEach.call(demos,function(d,i){if(!scr[i])return;qa(d,':scope>*').forEach(function(e){e.style.display='none'});var b=document.createElement('div');b.className='ecf-box';var s=document.createElement('div');s.className='ecf-sc';s.appendChild(scr[i]);b.appendChild(s);d.appendChild(b);
  boxes.push({d:d,b:b,s:s,w:scr[i],html:scr[i].innerHTML,i:i});panels.push(d.closest('.feature-panel'))});
 fit();addEventListener('resize',fit);return true}
function fit(){boxes.forEach(function(o){var W=o.d.clientWidth,H=o.d.clientHeight;if(!W)return;var m=Math.max(10,Math.round(W*.022)),k=(W-2*m)/1290,h=Math.max(640,Math.min(1150,(H-2*m)/k));if(h*k>H-2*m)k=(H-2*m)/h;o.k=k;o.H=h;o.w.style.height=h+'px';o.s.style.width=1290*k+'px';o.s.style.height=h*k+'px';apply(o)})}
/* камера: наезд на нужное место экрана и обратно */
function apply(o){var k=o.k||1,z=o.z||1,s=k*z,HH=o.H||850,W=1290*k,H=HH*k,fx=o.fx==null?645:o.fx,fy=o.fy==null?HH/2:o.fy;var tx=W/2-fx*s,ty=H/2-fy*s;tx=Math.min(0,Math.max(W-1290*s,tx));ty=Math.min(0,Math.max(H-HH*s,ty));o.w.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px) scale('+s.toFixed(4)+')'}
var cur=-1,t=0,done={},ctx=null,last=0,vis=false;
function start(i){var o=boxes[i];o.w.classList.add('ecf-nt');o.z=1;o.fx=o.fy=null;apply(o);o.w.innerHTML=o.html;ctx=Object.create(S[i]);ctx.r=o.w;ctx.zoom=function(el,z,ax,ay){if(!el){o.z=1;o.fx=o.fy=null}else{var p=pos(el,o.w);o.z=z;o.fx=p[0]+el.offsetWidth*(ax==null?.5:ax);o.fy=p[1]+el.offsetHeight*(ay==null?.5:ay)}apply(o)};done={};t=0;ctx.init(o.w);o.w.offsetWidth;o.w.classList.remove('ecf-nt','ecf-out')}
function frame(now){requestAnimationFrame(frame);var d=Math.min(.1,(now-last)/1000);last=now;if(!vis||document.hidden||!boxes.length)return;
 var a=-1;panels.forEach(function(p,i){if(p&&!p.hidden&&p.offsetParent!==null)a=i});if(a<0)return;
 if(a!==cur){cur=a;fit();start(a)}
 t+=d;var sc=S[a];if(t>sc.L){start(a);return}
 boxes[a].w.classList.toggle('ecf-out',t>sc.L-.45);
 sc.ev.forEach(function(e,k){if(!done[k]&&t>=e[0]){done[k]=1;e[1].call(ctx,boxes[a].w)}});sc.tick.call(ctx,boxes[a].w,t)}
var tries=0;(function go(){if(mount()){new IntersectionObserver(function(e){vis=e[0].isIntersecting},{rootMargin:'100px'}).observe(document.querySelector('.icorp-crm-v17 #features'));requestAnimationFrame(frame)}else if(++tries<40)setTimeout(go,250)})();
window.__ecf={seek:function(x){if(cur<0)return;start(cur);var st=0;while(st<x){st+=.05;t=st;S[cur].ev.forEach(function(e,k){if(!done[k]&&t>=e[0]){done[k]=1;e[1].call(ctx,boxes[cur].w)}});S[cur].tick.call(ctx,boxes[cur].w,t)}}};
})();
