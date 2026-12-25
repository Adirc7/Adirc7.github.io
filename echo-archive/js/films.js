// Pictures that move a little. Each begins as the still picture and comes back to it. It rests while it is out of sight,
// and it stays a still picture for readers who have asked for less motion or to save data.
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!navigator.connection?.saveData){
  const acts=new Map();
  const begin=fig=>{
    const img=fig.querySelector('img'), v=document.createElement('video'); let want=false;
    v.muted=v.defaultMuted=v.loop=v.playsInline=v.disablePictureInPicture=v.disableRemotePlayback=true;
    for(const [a,b] of [['muted',''],['playsinline',''],['aria-hidden','true'],['tabindex','-1']]) v.setAttribute(a,b);
    v.className='film'; v.preload='auto'; v.src=fig.dataset.film; fig.append(v);
    const place=()=>{ const a=img.getBoundingClientRect(), b=fig.getBoundingClientRect(); Object.assign(v.style,{left:a.left-b.left+'px',top:a.top-b.top+'px',width:a.width+'px',height:a.height+'px'}); };
    place(); new ResizeObserver(place).observe(img); new ResizeObserver(place).observe(fig);
    // shown only once its first moment is really on the screen
    const show=()=>{ if(want){ place(); v.classList.add('on'); } };
    v.addEventListener('playing',()=>v.requestVideoFrameCallback?v.requestVideoFrameCallback(show):setTimeout(show,60));
    // a phone that is saving power may ask for a touch first
    const go=()=>v.play().catch(()=>{ if(want&&v.paused) document.addEventListener('pointerup',()=>{ if(want&&v.paused) v.play().catch(()=>{}); },{once:true}); });
    document.addEventListener('visibilitychange',()=>{ if(!document.hidden&&want&&v.paused) go(); });
    return r=>{ if(r>=.4&&!want){ want=true; go(); } else if(r<=.02&&want){ want=false; v.pause(); v.classList.remove('on'); v.currentTime=0; } };
  };
  const seen=new IntersectionObserver(es=>{ for(const e of es) acts.get(e.target)?.(e.intersectionRatio); },{threshold:[0,.02,.2,.4,.6]});
  const near=new IntersectionObserver(es=>{ for(const e of es) if(e.isIntersecting){ near.unobserve(e.target); acts.set(e.target,begin(e.target)); seen.observe(e.target); } },{rootMargin:'800px 0px'});
  for(const f of document.querySelectorAll('figure[data-film]')) near.observe(f);
}
