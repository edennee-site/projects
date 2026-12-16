(()=>{const root=document.getElementById("icorp-development");if(!root||root.dataset.ready)return;root.dataset.ready="1";
const detailData=[["Разработка CRM-систем", "Воронки, клиентская база, задачи и аналитика. Подбираем готовую CRM или проектируем собственную."], ["Разработка ERP-систем", "В едином контуре: финансы, закупки, производство, склад и кадры. Проектируем под ваши процессы."], ["Разработка WMS: управление складом", "Адресное хранение, сборка заказов, инвентаризация, интеграция сканеров и учёта."], ["Разработка и внедрение ИИ", "Встраиваем искусственный интеллект в рабочие процессы вашей компании. ИИ берёт на себя рутину, а команда занимается задачами, которые приносят деньги."], ["Разработка мобильных и веб-приложений", "Проектируем веб-приложения, мобильные интерфейсы и личные кабинеты для клиентов и сотрудников."], ["Разработка Telegram mini app", "Запускаем приложения внутри Telegram. Клиент заказывает, записывается и платит без установки. Подходит для магазинов, сервисов, доставки и онлайн-записи."], ["Интеграция систем между собой", "Соединяем CRM, ERP, 1С, склад, телефонию, мессенджеры, платёжные системы и сайт. Данные передаются автоматически, без ручного ввода. Работаем через API и вебхуки. Если готового коннектора нет, пишем свой."]];
(() => {
 const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];

 const detail=$('#dev-details');
 if(detail&&typeof detail.showModal==='function'){
  detail.querySelector('.dialog-close').addEventListener('click',()=>detail.close());
  detail.addEventListener('click',e=>{if(e.target===detail)detail.close()});
  $('#dev-detail-button').addEventListener('click',()=>detail.close());
  $$('[data-detail]').forEach(el=>el.addEventListener('click',()=>{let d=detailData[Number(el.dataset.detail)];$('#dev-detail-title').textContent=d[0];$('#dev-detail-copy').textContent=d[1];$('#dev-detail-button').dataset.topic=d[0];detail.showModal()}));
 }else{
  $$('[data-detail]').forEach(el=>el.addEventListener('click',()=>{const d=root.querySelector('a[href="#form"]');if(d)d.click()}));
 }
 if(!matchMedia('(max-width:760px)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){
 const observer=new IntersectionObserver((entries)=>{for(const entry of entries){if(entry.isIntersecting){let el=entry.target;el.classList.remove('dev-wait');el.classList.add('dev-in');observer.unobserve(el);const done=e=>{if(e.target!==el)return;el.classList.remove('dev-in');el.removeEventListener('animationend',done)};el.addEventListener('animationend',done)}}},{threshold:.08,rootMargin:'0px 0px -12px 0px'});
 $$('.dev-reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight*.9){el.classList.add('dev-wait');observer.observe(el)}});
 }
})();

(() => {
 const $=s=>root.querySelector(s), $$=s=>[...root.querySelectorAll(s)];
 const items=$$('.d31-service-item');
 items.forEach(item=>{
  const summary=item.querySelector('summary');
  summary.addEventListener('click',e=>{
   if(item.open&&!matchMedia('(max-width:760px)').matches)e.preventDefault();
  });
  item.addEventListener('toggle',()=>{
   if(!item.open)return;
   items.forEach(other=>{if(other!==item&&other.open)other.open=false});
  });
 });
 const stageRoot=$('.d3-stage');
 const radios=$$('.d30-stage-radio'),labels=$$('.d3-stage-btn'),panels=$$('.d3-stage-panel');
 const setStage=i=>{i=(i+radios.length)%radios.length;radios[i].checked=true;radios[i].dispatchEvent(new Event('change',{bubbles:true}))};
 function updateStage(i){labels.forEach((label,j)=>label.setAttribute('aria-current',j===i?'step':'false'));panels.forEach((panel,j)=>{panel.classList.toggle('d3-enter',j===i)});}
 radios.forEach((radio,i)=>radio.addEventListener('change',()=>{if(radio.checked)updateStage(i)}));
 $$('.d30-stage-arrow').forEach(label=>label.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();root.querySelector("#"+label.htmlFor).click()}}));
 let start=null;
 const area=$('.d3-stage-panels');
 area.addEventListener('touchstart',e=>{if(e.touches.length===1)start={x:e.touches[0].clientX,y:e.touches[0].clientY};else start=null},{passive:true});
 area.addEventListener('touchend',e=>{if(!start||!e.changedTouches.length)return;const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.5)setStage(radios.findIndex(r=>r.checked)+(dx<0?1:-1))},{passive:true});
 area.addEventListener('touchcancel',()=>{start=null},{passive:true});
 updateStage(radios.findIndex(r=>r.checked));
})();

root.querySelectorAll('.d4-architecture').forEach(el=>{
 if('IntersectionObserver' in window) {const o=new IntersectionObserver(es=>es.forEach(e=>el.classList.toggle('d4-inview',e.isIntersecting)),{threshold:0.12});o.observe(el);}else el.classList.add('d4-inview');
});


(()=>{const el=root.querySelector('.d5-own');if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>el.classList.toggle('d13-inview',e.isIntersecting)),{threshold:.2});observer.observe(el)}else el.classList.add('d13-inview')})();
})();