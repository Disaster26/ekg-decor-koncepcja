(function(){
  var b=document.getElementById('burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('otw');b.classList.toggle('otw',o);b.setAttribute('aria-expanded',o)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('otw');b.classList.remove('otw');b.setAttribute('aria-expanded','false')}});
  var mob=document.getElementById('mob'),cta=document.querySelector('.hero .btn, .ph h1');
  if('IntersectionObserver' in window&&mob&&cta){
    new IntersectionObserver(function(e){mob.classList.toggle('widac',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)}).observe(cta);
  }
  // przeciaganie galerii mysza
  [document.getElementById('galeria'),document.querySelector('.siatka')].forEach(function(g){
    if(!g)return;var x0,s0,d=false;
    g.addEventListener('mousedown',function(e){d=true;x0=e.pageX;s0=g.scrollLeft;g.style.scrollSnapType='none'});
    window.addEventListener('mouseup',function(){if(d){d=false;g.style.scrollSnapType=''}});
    g.addEventListener('mousemove',function(e){if(d){e.preventDefault();g.scrollLeft=s0-(e.pageX-x0)}});
  });
  // powiekszanie zdjec
  var lb=document.getElementById('lb');
  if(lb){
    var li=lb.querySelector('img'),lp=lb.querySelector('p'),grp=[],cur=0,last=null;
    function pokaz(i){cur=(i+grp.length)%grp.length;var x=grp[cur],im=x.querySelector('img'),sp=x.querySelector('span');li.src=x.dataset.lb;li.alt=im?im.alt:'';lp.textContent=(sp?sp.textContent:(im?im.alt:''))+'  ('+(cur+1)+'/'+grp.length+')'}
    function zam(){lb.classList.remove('otw');document.body.style.overflow='';li.removeAttribute('src');if(last)last.focus()}
    document.querySelectorAll('[data-lb]').forEach(function(x){x.addEventListener('click',function(){last=x;grp=[].slice.call((x.closest('[data-grupa]')||document).querySelectorAll('[data-lb]'));pokaz(grp.indexOf(x));lb.classList.add('otw');document.body.style.overflow='hidden';lb.querySelector('.x').focus()})});
    lb.querySelector('.x').addEventListener('click',zam);
    lb.querySelector('.p').addEventListener('click',function(){pokaz(cur-1)});
    lb.querySelector('.n').addEventListener('click',function(){pokaz(cur+1)});
    lb.addEventListener('click',function(e){if(e.target===lb)zam()});
    var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
    lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)pokaz(cur+(d<0?1:-1))});
    document.addEventListener('keydown',function(e){if(!lb.classList.contains('otw'))return;if(e.key==='Escape')zam();if(e.key==='ArrowRight')pokaz(cur+1);if(e.key==='ArrowLeft')pokaz(cur-1)});
  }
  var r=document.getElementById('rok');if(r)r.textContent=new Date().getFullYear();
})();
