(function(){
  var d=document.documentElement;
  document.querySelectorAll('.lang button').forEach(function(b){
    b.setAttribute('aria-pressed',d.className===b.dataset.lang);
    b.addEventListener('click',function(){
      var l=b.dataset.lang;
      d.className=l; d.lang=l==='pt'?'pt-BR':'en';
      try{localStorage.setItem('lang',l);}catch(e){}
      document.querySelectorAll('.lang button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});
    });
  });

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

  var ck=document.querySelectorAll('[data-clock]');
  if(ck.length){
    var tz='America/Sao_Paulo';
    var o={timeZone:tz,weekday:'long',month:'short',day:'numeric',year:'numeric'};
    var fEn=new Intl.DateTimeFormat('en-US',o);
    var fPt=new Intl.DateTimeFormat('pt-BR',o);
    var fT=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
    var parts=function(f,dt){var r={};f.formatToParts(dt).forEach(function(p){r[p.type]=p.value;});return r;};
    var tick=function(){
      var n=new Date(),t=fT.format(n),e=parts(fEn,n),p=parts(fPt,n);
      var en=e.weekday+' '+e.month+' '+e.day+' '+e.year+', '+t;
      var pt=p.weekday+', '+p.day+' '+p.month.replace('.','')+' '+p.year+', '+t;
      ck.forEach(function(el){el.textContent=el.dataset.clock==='pt'?pt:en;});
    };
    tick(); setInterval(tick,1000);
  }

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
