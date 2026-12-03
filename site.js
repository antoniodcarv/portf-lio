// Idioma (EN / PT), player do YouTube e vídeos sob demanda.
(function(){
  var d=document.documentElement;
  // Troca de idioma
  document.querySelectorAll('.lang button').forEach(function(b){
    b.setAttribute('aria-pressed',d.className===b.dataset.lang);
    b.addEventListener('click',function(){
      var l=b.dataset.lang;
      d.className=l; d.lang=l==='pt'?'pt-BR':'en';
      try{localStorage.setItem('lang',l);}catch(e){}
      document.querySelectorAll('.lang button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    });
  });

  // YouTube: o player só funciona com o site hospedado (http/https).
  if(/^https?:$/.test(location.protocol)){
    document.querySelectorAll('[data-yt]').forEach(function(el){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+el.dataset.yt+'?rel=0';
      f.title='YouTube';
      f.allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.referrerPolicy='strict-origin-when-cross-origin';
      f.allowFullscreen=true;
      el.innerHTML=''; el.appendChild(f);
    });
  }

  // Vídeos sem áudio, em loop: carregam e tocam só quando entram na tela.
  var vids=document.querySelectorAll('video[data-lazy]');
  function load(v){
    if(v.dataset.loaded)return; v.dataset.loaded='1';
    v.querySelectorAll('source[data-src]').forEach(function(s){s.src=s.dataset.src;});
    v.load();
  }
  function play(v){var p=v.play(); if(p&&p.catch)p.catch(function(){});}
  if(!('IntersectionObserver' in window)){vids.forEach(function(v){load(v);play(v);});return;}
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      var v=e.target;
      if(e.isIntersecting){load(v);play(v);}
      else if(v.dataset.loaded){v.pause();}
    });
  },{rootMargin:'300px 0px'});
  vids.forEach(function(v){io.observe(v);});
})();
