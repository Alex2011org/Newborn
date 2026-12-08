const stories = [
  {src:'photo-10.jpg',title:'Тише, малыш спит',category:'gentle',alt:'Новорождённый в цветочном веночке на светлом фоне'},
  {src:'photo-06.jpg',title:'В самом сердце',category:'gentle',alt:'Малыш в деревянной корзине в форме сердца'},
  {src:'photo-14.jpg',title:'Нежнее облака',category:'gentle',alt:'Малышка в белом веночке с цветами'},
  {src:'photo-01.jpg',title:'Маленький чемпион',category:'character',alt:'Спящий малыш в бейсболке с мягкой игрушкой'},
  {src:'photo-11.jpg',title:'Теперь нас больше',category:'family',alt:'Старшая сестра обнимает новорождённого малыша'},
  {src:'photo-16.jpg',title:'Своя мелодия',category:'character',alt:'Спящий малыш в мягких наушниках'},
  {src:'photo-00.jpg',title:'Самый мягкий сон',category:'gentle',alt:'Малыш в вязаной шапочке с игрушкой-овечкой'},
  {src:'photo-02.jpg',title:'В компании друзей',category:'character',alt:'Спящий малыш в шапочке и ряд маленьких игрушек'},
  {src:'photo-03.jpg',title:'Маленький лисёнок',category:'character',alt:'Малыш в костюме лисёнка на глубоком зелёном фоне'},
  {src:'photo-04.jpg',title:'Цветочный сон',category:'gentle',alt:'Спящая девочка с цветами на сиреневом фоне'},
  {src:'photo-05.jpg',title:'Сон среди звёзд',category:'character',alt:'Малыш в сером костюме на маленькой кроватке'},
  {src:'photo-07.jpg',title:'В ладонях нежности',category:'gentle',alt:'Малыш в белом костюме в деревянной чаше'},
  {src:'photo-08.jpg',title:'Маленький джентльмен',category:'character',alt:'Малыш в бордовом костюме в подвесной люльке'},
  {src:'photo-09.jpg',title:'Розовые сны',category:'gentle',alt:'Спящая малышка в розовом коконе'},
  {src:'photo-12.jpg',title:'Первый аккорд',category:'character',alt:'Малыш с маленькой гитарой'},
  {src:'photo-13.jpg',title:'Синий час',category:'gentle',alt:'Малыш укутан синей тканью на синем фоне'},
  {src:'photo-15.jpg',title:'Лесная история',category:'character',alt:'Малыш в коричневом костюме в деревянной корзине'},
  {src:'photo-17.jpg',title:'Обнимая облака',category:'gentle',alt:'Малыш в голубом коконе с игрушкой'},
  {src:'photo-19.jpg',title:'Изумрудный сон',category:'gentle',alt:'Спящая малышка в изумрудной ткани'},
  {src:'package-0.jpg',title:'Маленькая жемчужина',category:'gentle',alt:'Спящая девочка в белой корзине с жемчужным украшением'},
  {src:'package-1.jpg',title:'Пять минут тишины',category:'gentle',alt:'Малыш спит на маленькой кроватке'},
  {src:'package-2.jpg',title:'Всё начинается с любви',category:'gentle',alt:'Малыш в белом коконе с мягким сердечком'},
];
const gallery=document.querySelector('#gallery');
const dialog=document.querySelector('.lightbox');
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3 14.5 3 8.5a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1C21 14.5 12 20 12 20Z"/></svg>';
let favorites=new Set();
try{const saved=JSON.parse(localStorage.getItem('hellobaby-favorites')||'[]');if(Array.isArray(saved))favorites=new Set(saved.filter(src=>stories.some(s=>s.src===src)))}catch{}
let visibleStories=[...stories],currentPhoto=0,currentFilter='all',shown=9;
const more=document.querySelector('#show-more');
function filteredStories(){return stories.filter(s=>currentFilter==='all'||(currentFilter==='favorites'?favorites.has(s.src):s.category===currentFilter))}
function updateFavoriteCount(){document.querySelector('#favorite-count').textContent=favorites.size}
function toggleFavorite(src){favorites.has(src)?favorites.delete(src):favorites.add(src);try{localStorage.setItem('hellobaby-favorites',JSON.stringify([...favorites]))}catch{}updateFavoriteCount();document.querySelectorAll('.favorite-button').forEach(b=>{if(b.dataset.src===src){b.setAttribute('aria-pressed',String(favorites.has(src)));b.setAttribute('aria-label',(favorites.has(src)?'Убрать из избранного: ':'В избранное: ')+stories.find(s=>s.src===src).title)}});if(currentFilter==='favorites'&&!dialog.open)renderGallery();if(typeof updateEnquiry==='function')updateEnquiry()}
function renderGallery(){
 visibleStories=filteredStories();const displayed=visibleStories.slice(0,shown);
 gallery.replaceChildren(...displayed.map((story,index)=>{
  const tile=document.createElement('article');tile.className='gallery-tile';tile.style.setProperty('--order',index%9);
  const button=document.createElement('button');button.className='gallery-item';button.setAttribute('aria-label',`Открыть: ${story.title}`);
  button.innerHTML=`<span class="photo-window"><img src="assets/${story.src}" alt="${story.alt}" width="510" height="340" loading="lazy"></span><span class="gallery-caption">${story.title}<small>HELLO BABY NEWBORN</small></span>`;
  button.addEventListener('click',()=>{currentPhoto=index;showPhoto();dialog.showModal()});
  const favorite=document.createElement('button');favorite.className='favorite-button';favorite.dataset.src=story.src;favorite.setAttribute('aria-label',(favorites.has(story.src)?'Убрать из избранного: ':'В избранное: ')+story.title);favorite.setAttribute('aria-pressed',String(favorites.has(story.src)));favorite.innerHTML=heart;favorite.addEventListener('click',()=>toggleFavorite(story.src));tile.append(button,favorite);return tile;
 }));
 if(!displayed.length){const empty=document.createElement('div');empty.className='gallery-empty';empty.innerHTML='<h3>Ваша коллекция нежности</h3><p>Нажмите на сердечко рядом с понравившейся фотографией. Все выбранные кадры появятся здесь.</p>';gallery.append(empty)}
 document.querySelector('#gallery-count').textContent=`${displayed.length} из ${visibleStories.length} фотографий`;
 more.hidden=shown>=visibleStories.length;updateFavoriteCount();
}
function showPhoto(){
 const story=visibleStories[currentPhoto];const img=document.querySelector('#lightbox-image');img.src=`assets/${story.src}`;img.alt=story.alt;img.classList.remove('lightbox-img-change');requestAnimationFrame(()=>img.classList.add('lightbox-img-change'));
 document.querySelector('#lightbox-caption').textContent=`${story.title} · ${currentPhoto+1} / ${visibleStories.length}`;
 document.querySelector('.lightbox-prev').hidden=visibleStories.length<2;document.querySelector('.lightbox-next').hidden=visibleStories.length<2;
 const favorite=document.querySelector('#lightbox-favorite');favorite.setAttribute('aria-pressed',String(favorites.has(story.src)));favorite.textContent=favorites.has(story.src)?'Сохранено в избранное':'Сохранить в избранное';
 const thumbs=document.querySelector('.lightbox-thumbnails');thumbs.replaceChildren(...visibleStories.map((s,i)=>{const b=document.createElement('button');b.className='lightbox-thumb';b.setAttribute('aria-label',`Показать: ${s.title}`);b.setAttribute('aria-current',String(i===currentPhoto));b.innerHTML=`<img src="assets/${s.src}" alt="" loading="lazy">`;b.addEventListener('click',()=>{currentPhoto=i;showPhoto()});return b}));
 const active=thumbs.children[currentPhoto];requestAnimationFrame(()=>{thumbs.scrollLeft=Math.max(0,active.offsetLeft-thumbs.offsetLeft-thumbs.clientWidth/2+active.clientWidth/2)});
}
function changePhoto(delta){currentPhoto=(currentPhoto+delta+visibleStories.length)%visibleStories.length;showPhoto()}
renderGallery();more.addEventListener('click',()=>{shown+=9;renderGallery()});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});currentFilter=button.dataset.filter;shown=9;renderGallery()}));
document.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());
document.querySelector('.lightbox-prev').addEventListener('click',()=>changePhoto(-1));
document.querySelector('.lightbox-next').addEventListener('click',()=>changePhoto(1));
document.querySelector('#lightbox-favorite').addEventListener('click',()=>{toggleFavorite(visibleStories[currentPhoto].src);const b=document.querySelector('#lightbox-favorite');b.setAttribute('aria-pressed',String(favorites.has(visibleStories[currentPhoto].src)));b.textContent=favorites.has(visibleStories[currentPhoto].src)?'Сохранено в избранное':'Сохранить в избранное'});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{if(currentFilter==='favorites')renderGallery()});
dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();changePhoto(1)}if(e.key==='ArrowLeft'){e.preventDefault();changePhoto(-1)}});
let touchStart=null;const lightboxImage=document.querySelector('#lightbox-image');
lightboxImage.addEventListener('touchstart',e=>{touchStart={x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}},{passive:true});
lightboxImage.addEventListener('touchend',e=>{if(!touchStart)return;const dx=e.changedTouches[0].clientX-touchStart.x,dy=e.changedTouches[0].clientY-touchStart.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))changePhoto(dx<0?1:-1);touchStart=null},{passive:true});
const toggle=document.querySelector('.menu-toggle');const mobileNav=document.querySelector('#mobile-nav');
let menuAnimation=null;
function setMenu(open){
 const wasHidden=mobileNav.hidden;
 const fromOpacity=wasHidden?0:Number(getComputedStyle(mobileNav).opacity);
 const fromTransform=wasHidden?'translateY(-10px)':getComputedStyle(mobileNav).transform;
 if(menuAnimation){menuAnimation.onfinish=null;menuAnimation.cancel();menuAnimation=null}
 toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Закрыть меню':'Открыть меню');
 mobileNav.inert=!open;
 if(reduced.matches||!mobileNav.animate){mobileNav.hidden=!open;return}
 mobileNav.hidden=false;
 menuAnimation=mobileNav.animate([{opacity:fromOpacity,transform:fromTransform},{opacity:open?1:0,transform:open?'translateY(0)':'translateY(-10px)'}],{duration:open?320:220,easing:'cubic-bezier(.22,1,.36,1)'});
 menuAnimation.onfinish=()=>{mobileNav.hidden=!open;menuAnimation=null};
}
function closeMenu(){setMenu(false)}
toggle.addEventListener('click',()=>setMenu(toggle.getAttribute('aria-expanded')!=='true'));
mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){closeMenu();toggle.focus()}});
document.querySelectorAll('[data-package]').forEach(a=>a.addEventListener('click',()=>selectPackage(a.dataset.package)));
document.querySelector('#year').textContent=new Date().getFullYear();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduced.matches&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('pending');observer.unobserve(entry.target)}}),{threshold:.08});document.querySelectorAll('.intro,.section-top,.about-copy,.experience-grid,.gift,.faq-list').forEach(el=>{el.classList.add('reveal','pending');observer.observe(el)})}
const hero=document.querySelector('.hero');let frame;
hero.addEventListener('pointermove',e=>{if(reduced.matches||e.pointerType!=='mouse'||innerWidth<1000)return;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{const rect=hero.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width-.5;const y=(e.clientY-rect.top)/rect.height-.5;document.querySelectorAll('.floating-photo').forEach((photo,i)=>{photo.style.translate=`${x*(i+1)*9}px ${y*(i+1)*6}px`})})});
hero.addEventListener('pointerleave',()=>{cancelAnimationFrame(frame);document.querySelectorAll('.floating-photo').forEach(photo=>photo.style.translate='0 0')});
