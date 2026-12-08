const moods={
 cloud:{front:'package-2.jpg',back:'photo-14.jpg',label:'Молочная нежность',description:'Мягкий свет, светлые ткани и ничего лишнего. Только ваш малыш.',alt:'Малыш в светлом коконе',backAlt:'Нежный образ с белыми цветами'},
 forest:{front:'photo-15.jpg',back:'photo-03.jpg',label:'Лесная сказка',description:'Тёплое дерево, природные оттенки и маленькие сказочные герои.',alt:'Малыш в лесном образе в деревянной корзине',backAlt:'Спящий малыш в костюме лисёнка'},
 dream:{front:'photo-13.jpg',back:'photo-17.jpg',label:'Глубокий сон',description:'От небесно-голубого до глубокого синего. Тишина, которую можно увидеть.',alt:'Малыш в синем коконе',backAlt:'Малыш с игрушкой в голубом коконе'}
};
function animateImage(img,src,alt){img.classList.remove('changing');img.src=`assets/${src}`;img.alt=alt;requestAnimationFrame(()=>img.classList.add('changing'))}
document.querySelectorAll('[data-mood].mood-option').forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.mood,mood=moods[key];document.querySelector('.mood-room').dataset.mood=key;
 document.querySelectorAll('.mood-option').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});
 animateImage(document.querySelector('#mood-front'),mood.front,mood.alt);animateImage(document.querySelector('#mood-back'),mood.back,mood.backAlt);
 document.querySelector('#mood-label').textContent=mood.label;document.querySelector('#mood-description').textContent=mood.description;
}));
const packages=[{name:'Кокон',price:'12 000 ₽',details:'2 образа в обмотках · кадры с родителями',photo:'package-2.jpg'},{name:'Крошка',price:'16 000 ₽',details:'4 образа · 2 костюма · 15 фотографий в ретуши',photo:'package-1.jpg'},{name:'Малыш',price:'20 000 ₽',details:'6 образов · 3 костюма · 20 фотографий в ретуши',photo:'package-0.jpg'}];
let chosenPackage='';let finderIndex=0;
document.querySelectorAll('input[name=frames]').forEach(radio=>radio.addEventListener('change',()=>{
 finderIndex=Number(radio.value);const p=packages[finderIndex];document.querySelector('#finder-name').textContent=p.name;document.querySelector('#finder-price').textContent=p.price;document.querySelector('#finder-details').textContent=p.details;animateImage(document.querySelector('#finder-photo'),p.photo,`Пример съёмки: пакет ${p.name}`);softReveal(document.querySelector('.finder-result'));
}));
function updateEnquiry(){
 const selected=stories.filter(s=>favorites.has(s.src));const output=document.querySelector('.enquiry');if(!chosenPackage&&!selected.length){output.hidden=true;return}const wasHidden=output.hidden;output.hidden=false;if(wasHidden)softReveal(output);
 document.querySelector('#enquiry-text').value=`Здравствуйте, Евгения! Хочу обсудить фотосессию малыша.${chosenPackage?` Интересует пакет «${chosenPackage}».`:''}${selected.length?` Понравились ваши работы: ${selected.map(s=>`«${s.title}»`).join(', ')}. Пришлю выбранные фотографии для обсуждения образов.`:''} Подскажите, пожалуйста, актуальную стоимость и свободные даты.`;
 document.querySelector('#copy-status').textContent='';
}
function selectPackage(name){chosenPackage=name;const output=document.querySelector('#chosen-package');output.textContent=`Вы выбрали пакет «${name}». Текст сообщения уже готов — скопируйте его и отправьте мне.`;output.hidden=false;updateEnquiry()}
document.querySelector('#finder-choose').addEventListener('click',()=>selectPackage(packages[finderIndex].name));
document.querySelector('#copy-enquiry').addEventListener('click',async()=>{const text=document.querySelector('#enquiry-text');const status=document.querySelector('#copy-status');try{await navigator.clipboard.writeText(text.value);status.textContent='Скопировано. Вставьте в сообщение ВКонтакте.'}catch{text.focus();text.select();status.textContent='Текст выделен — скопируйте его вручную.'}});
updateEnquiry();
let scrollFrame=0;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('.reading-progress').style.transform=`scaleX(${max>0?scrollY/max:0})`;document.querySelector('.header').classList.toggle('scrolled',scrollY>30);const contact=document.querySelector('#contact').getBoundingClientRect();document.querySelector('.floating-book').classList.toggle('visible',scrollY>900&&contact.top>innerHeight);scrollFrame=0}
addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll)},{passive:true});addEventListener('resize',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll)});updateScroll();


// Keep native details as a no-JavaScript fallback; enhance with a reversible grid transition.
document.querySelectorAll('.faq-list details').forEach((details,index)=>{
 const item=document.createElement('article');item.className='faq-item';
 const question=document.createElement('button');question.className='faq-question';question.type='button';
 question.innerHTML=details.querySelector('summary').innerHTML;
 question.id=`faq-question-${index}`;question.setAttribute('aria-expanded',String(details.open));question.setAttribute('aria-controls',`faq-answer-${index}`);
 const panel=document.createElement('div');panel.className='faq-panel';panel.id=`faq-answer-${index}`;panel.setAttribute('role','region');panel.setAttribute('aria-labelledby',question.id);
 const inner=document.createElement('div');inner.className='faq-panel-inner';inner.append(details.querySelector('p'));panel.append(inner);
 item.classList.toggle('is-open',details.open);panel.inert=!details.open;
 question.addEventListener('click',()=>{const open=question.getAttribute('aria-expanded')!=='true';question.setAttribute('aria-expanded',String(open));item.classList.toggle('is-open',open);panel.inert=!open});
 item.append(question,panel);details.replaceWith(item);
});
function softReveal(element){
 if(reduced.matches||!element.animate)return;
 element.getAnimations().forEach(animation=>animation.cancel());
 element.animate([{opacity:.3,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});
}
reduced.addEventListener('change',()=>{
 if(!reduced.matches)return;
 if(menuAnimation){menuAnimation.onfinish=null;menuAnimation.cancel();menuAnimation=null;mobileNav.hidden=toggle.getAttribute('aria-expanded')!=='true'}
});
