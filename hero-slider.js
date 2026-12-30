(function(){
 const slider=document.querySelector('.gh-slider');if(!slider)return;
 const slides=Array.from(slider.querySelectorAll('.gh-slide'));
 const dots=Array.from(slider.querySelectorAll('[data-slide]'));
 let active=0,timer=null;
 function show(index){
   active=(index+slides.length)%slides.length;
   slides.forEach((slide,i)=>{slide.classList.toggle('is-active',i===active);slide.setAttribute('aria-hidden',String(i!==active));});
   dots.forEach((dot,i)=>dot.setAttribute('aria-current',String(i===active)));
 }
 function schedule(){clearInterval(timer);timer=null;if(!document.hidden)timer=setInterval(()=>show(active+1),3000);}
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>{show(i);schedule();}));
 document.addEventListener('visibilitychange',schedule);
 show(0);schedule();
})();
