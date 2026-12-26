(()=>{
  const root=document.querySelector('.farm-slider');
  if(!root)return;
  const slides=[
    ['Assets/kolamterpal.jpg','Kolam Budidaya','pages/04-kolam.html'],
    ['Assets/2pejantansatubetina.jpg','Indukan Red Claw','pages/01-indukan.html'],
    ['Assets/burayak.jpg','Burayak Red Claw','pages/03-burayak.html'],
    ['Assets/kontrolair.jpg','Kontrol Kualitas Air','pages/kontrol-kualitas-air.html'],
    ['Assets/betina dan pejantan.jpg','Breeding Red Claw','pages/02-breeding.html']
  ];
  const img=root.querySelector('img'),link=root.querySelector('.farm-slide-link'),title=root.querySelector('.slide-caption strong'),dots=root.querySelector('.slide-dots'),pause=root.querySelector('.slide-pause');
  let i=0,timer=null,paused=false;
  function show(n){
    i=(n+slides.length)%slides.length;
    const [src,name,url]=slides[i];
    img.src=src;img.alt=name;link.href=url;title.textContent=name;
    [...dots.children].forEach((b,j)=>b.setAttribute('aria-current',String(j===i)));
  }
  function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
  function start(){stop();if(!paused&&!document.hidden)timer=setInterval(()=>show(i+1),1000);}
  slides.forEach((s,j)=>{
    const preload=new Image();preload.src=s[0];
    const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Banner '+(j+1)+': '+s[1]);b.addEventListener('click',()=>{show(j);start();});dots.append(b);
  });
  root.querySelector('.slide-prev').addEventListener('click',()=>{show(i-1);start();});
  root.querySelector('.slide-next').addEventListener('click',()=>{show(i+1);start();});
  pause.addEventListener('click',()=>{paused=!paused;pause.textContent=paused?'▶':'Ⅱ';pause.setAttribute('aria-label',paused?'Putar banner':'Jeda banner');start();});
  document.addEventListener('visibilitychange',start);
  window.addEventListener('pageshow',start);
  show(0);start();
})();
