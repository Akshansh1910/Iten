(function(){
'use strict';
var els=document.querySelectorAll('.reveal');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){
 els.forEach(function(e){e.classList.add('in');});return;}
var io=new IntersectionObserver(function(entries){entries.forEach(function(en){
 if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.15});
els.forEach(function(e){io.observe(e);});
})();
