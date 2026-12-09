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
    var dEn=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
        dPt=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],
        mEn=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        mPt=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],
        z=function(n){return (n<10?'0':'')+n;};
    var tick=function(){
      var n=new Date(Date.now()-3*3600*1000),
          w=n.getUTCDay(),m=n.getUTCMonth(),dd=n.getUTCDate(),y=n.getUTCFullYear(),
          t=z(n.getUTCHours())+':'+z(n.getUTCMinutes())+':'+z(n.getUTCSeconds()),
          en=dEn[w]+' '+mEn[m]+' '+dd+' '+y+', '+t,
          pt=dPt[w]+', '+dd+' '+mPt[m]+' '+y+', '+t;
      for(var i=0;i<ck.length;i++)ck[i].textContent=ck[i].getAttribute('data-clock')==='pt'?pt:en;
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
