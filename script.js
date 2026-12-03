document.querySelectorAll('.flip').forEach(function(c){
  c.addEventListener('click',function(){c.classList.toggle('on')});
  c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('on')}});
});
if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
  document.querySelectorAll('section').forEach(function(s){s.classList.add('rv');io.observe(s)});
}
(function(){
  var r=document.documentElement,b=document.getElementById('tt');
  function set(t){if(t==='dark')r.setAttribute('data-theme','dark');else r.removeAttribute('data-theme');b.setAttribute('aria-pressed',t==='dark');try{localStorage.setItem('theme',t)}catch(e){}}
  var s=null;try{s=localStorage.getItem('theme')}catch(e){}
  set(s==='dark'?'dark':'light');
  b.addEventListener('click',function(){set(r.getAttribute('data-theme')==='dark'?'light':'dark')});
  document.addEventListener('keydown',function(e){if(e.key==='d'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName))b.click()});
})();
(function(){
  var d=document.getElementById('pm');if(!d)return;
  document.querySelectorAll('.dbtn').forEach(function(b){b.addEventListener('click',function(){
    var a=b.closest('.proj'),pd=a.querySelector('.pd');
    document.getElementById('pmt').textContent=a.querySelector('h3').textContent;
    var h=pd.innerHTML+'<h4>Tech</h4><div class="chips s">'+a.querySelector('.chips').innerHTML+'</div><div class="pm-links">';
    a.querySelectorAll('.plinks a').forEach(function(l){var code=l.textContent==='Code';h+='<a class="btn'+(code?' alt':'')+'" href="'+l.href+'" target="_blank" rel="noopener">'+(code?'View GitHub repository':l.textContent)+'</a>';});
    document.getElementById('pmb').innerHTML=h+'</div>';d.showModal();
  });});
  d.addEventListener('click',function(e){if(e.target===d||e.target.classList.contains('pm-x'))d.close()});
})();
