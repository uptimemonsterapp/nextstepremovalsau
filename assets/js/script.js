
(function(){
  "use strict";
  var header=document.getElementById('siteHeader');
  var burger=document.getElementById('burger');
  var nav=document.getElementById('mainNav');
  var overlay=document.getElementById('navOverlay');
  var dropItem=document.querySelector('.has-dropdown');
  var dropBtn=document.getElementById('servicesBtn');
  var isMobile=function(){return window.matchMedia('(max-width: 900px)').matches;};
  var backTop=document.getElementById('backTop');
  function onScroll(){
    var y=window.scrollY||0;
    if(header)header.classList.toggle('scrolled',y>12);
    if(backTop)backTop.classList.toggle('show',y>600);
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();
  if(backTop)backTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  function setDrop(open){
    if(!dropItem)return;
    dropItem.classList.toggle('open',open);
    if(dropBtn)dropBtn.setAttribute('aria-expanded',open?'true':'false');
  }
  if(dropBtn&&dropItem){
    dropBtn.addEventListener('click',function(e){e.stopPropagation();setDrop(!dropItem.classList.contains('open'));});
    document.addEventListener('click',function(e){if(!isMobile()&&!dropItem.contains(e.target))setDrop(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'){setDrop(false);closeDrawer();}});
    dropItem.addEventListener('mouseenter',function(){if(!isMobile())setDrop(true);});
    dropItem.addEventListener('mouseleave',function(){if(!isMobile())setDrop(false);});
  }
  function openDrawer(){
    if(!nav)return;
    nav.classList.add('open');
    if(overlay)overlay.classList.add('show');
    if(burger){burger.setAttribute('aria-expanded','true');burger.setAttribute('aria-label','Close menu');}
    document.body.style.overflow='hidden';
  }
  function closeDrawer(){
    if(!nav||!nav.classList.contains('open'))return;
    nav.classList.remove('open');
    if(overlay)overlay.classList.remove('show');
    if(burger){burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');}
    document.body.style.overflow='';
    setDrop(false);
  }
  if(burger)burger.addEventListener('click',function(){nav.classList.contains('open')?closeDrawer():openDrawer();});
  if(overlay)overlay.addEventListener('click',closeDrawer);
  var drawerClose=document.getElementById('drawerClose');
  if(drawerClose)drawerClose.addEventListener('click',closeDrawer);
  if(nav)nav.addEventListener('click',function(e){
    var a=e.target.closest?e.target.closest('a'):null;
    if(a&&isMobile())closeDrawer();
  });
  window.addEventListener('resize',function(){if(!isMobile()){closeDrawer();setDrop(false);}});
  var year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
  var faqs=Array.prototype.slice.call(document.querySelectorAll('.faq'));
  faqs.forEach(function(item){
    var summary=item.querySelector('summary');
    var body=item.querySelector('.faq-body');
    if(!summary||!body)return;
    summary.addEventListener('click',function(e){
      e.preventDefault();
      var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(item.open){
        if(reduce){item.open=false;return;}
        body.style.height=body.scrollHeight+'px';
        requestAnimationFrame(function(){body.style.transition='height .32s ease';body.style.height='0px';});
        setTimeout(function(){item.open=false;body.style.cssText='';},340);
      }else{
        faqs.forEach(function(o){if(o!==item)o.open=false;});
        item.open=true;
        if(reduce)return;
        var target=body.scrollHeight;
        body.style.height='0px';
        body.style.transition='height .32s ease';
        requestAnimationFrame(function(){body.style.height=target+'px';});
        setTimeout(function(){body.style.cssText='';},340);
      }
    });
  });
  var revealEls=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add('visible');io.unobserve(en.target);}
      });
    },{threshold:0.05,rootMargin:'0px 0px 60px 0px'});
    revealEls.forEach(function(el){io.observe(el);});
  }else{
    revealEls.forEach(function(el){el.classList.add('visible');});
  }
  var form=document.getElementById('quoteForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var get=function(id){var el=document.getElementById(id);return el?el.value.trim():'';};
      var name=get('fName'),phone=get('fPhone'),email=get('fEmail'),type=get('fType'),
          date=get('fDate'),from=get('fFrom'),to=get('fTo'),msg=get('fMsg');
      var err=document.getElementById('formError');
      if(!name||!phone||!email||!type||!from||!to){if(err)err.hidden=false;return;}
      if(err)err.hidden=true;
      var subject='Moving Quote Request - '+type+' - '+name;
      var body=['Name: '+name,'Phone: '+phone,'Email: '+email,'Move type: '+type,
        'Preferred date: '+(date||'Flexible'),'Pickup: '+from,'Drop-off: '+to,'',
        'Inventory, access and fragile items:',msg||'(no extra details)'].join('\n');
      window.location.href='mailto:hello@nextstepremovals.com.au?subject='+
        encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    });
  }
})();
