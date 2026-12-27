(function(){
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)});
var st=document.getElementById('steps');
if(st){new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){st.style.setProperty('--line','100%');o.disconnect()}})},{threshold:.4}).observe(st)}
document.querySelectorAll('.steps').forEach(function(s){new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){s.style.setProperty('--line','100%');o.disconnect()}})},{threshold:.4}).observe(s)});
var cta=document.getElementById('cta');
if(cta){addEventListener('scroll',function(){var f=document.querySelector('footer');var nearEnd=f&&f.getBoundingClientRect().top<innerHeight;cta.classList.toggle('show',scrollY>700&&!nearEnd&&!/^\/kontakt/.test(location.pathname))},{passive:true})}
var f=document.getElementById('f');
if(f){f.addEventListener('submit',function(e){e.preventDefault();
var m=document.getElementById('mail').value.trim(),t=document.getElementById('msg').value.trim();
var body='Od: '+m+'\n\n'+t;
location.href='mailto:vaclav.holy@zleanujto.cz?subject='+encodeURIComponent('Nezávazná poptávka z webu')+'&body='+encodeURIComponent(body)})}
})();
