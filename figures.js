(() => {
  'use strict';
  const t=(en,zh)=>document.documentElement.lang.startsWith('zh')?zh:en;
  const dialog=document.getElementById('figure-viewer');
  const info=document.getElementById('score-note');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const folding=new Map();
  reduced.addEventListener('change',()=>{for(const animation of folding.values())animation.finish()});
  function toggleSummary(button){
    const panel=document.getElementById(button.getAttribute('aria-controls'));
    const open=button.getAttribute('aria-expanded')!=='true';
    const motion=!reduced.matches&&document.documentElement.dataset.theme!=='coast';
    for(const control of button.closest('article').querySelectorAll('[aria-expanded]')){
      control.setAttribute('aria-expanded',String(open));
    }
    panel.inert=!open;
    const pending=folding.get(panel);
    if(pending&&motion){pending.reverse();return}
    if(pending){pending.cancel();folding.delete(panel)}
    panel.hidden=false;
    const bounds=panel.getBoundingClientRect();
    if(open&&bounds.bottom>innerHeight-18){
      // Reveal only the missing lines, keeping the trigger below the fixed header.
      const room=button.getBoundingClientRect().top-document.querySelector('.masthead').getBoundingClientRect().bottom-12;
      const distance=Math.min(room,bounds.bottom-innerHeight+18);
      if(distance>0)window.scrollBy({top:distance,behavior:motion?'smooth':'instant'});
    }
    if(!motion){panel.hidden=!open;return}
    const style=getComputedStyle(panel);
    const frames=[
      {height:'0px',marginTop:'0px',paddingBlock:'0px',opacity:0,overflow:'clip'},
      {height:bounds.height+'px',marginTop:style.marginTop,paddingBlock:style.paddingBlock,opacity:1,overflow:'clip'}
    ];
    const animation=panel.animate(open?frames:frames.reverse(),{
      duration:open?190:165,easing:'cubic-bezier(.24,.68,.32,1)',fill:'both'
    });
    folding.set(panel,animation);
    animation.onfinish=()=>{
      panel.hidden=panel.inert;
      animation.cancel();
      folding.delete(panel);
    };
  }
  for(const box of [dialog,info]) if(box)box.addEventListener('click',e=>{
    if(e.target!==box)return;
    const r=box.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
  });
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.read-title,.read-summary');
    if(btn){toggleSummary(btn);return}
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    if(e.target.closest('.score-link')&&info){
      e.preventDefault();info.showModal();return;
    }
    const link=e.target.closest('a.diagram');
    if(link){e.preventDefault();openFigure(link)}
  });

  const img=dialog.querySelector('img'),area=document.createElement('div'),controls=document.createElement('div');
  area.className='image-space';area.tabIndex=-1;area.setAttribute('aria-label',t('Scrollable figure','可拖动的插图'));
  img.replaceWith(area);area.append(img);img.draggable=false;
  controls.className='image-tools';controls.hidden=true;
  controls.innerHTML='<button type="button" data-zoom="out" aria-label="'+t('Zoom out','缩小')+'">−</button><output>100%</output><button type="button" data-zoom="in" aria-label="'+t('Zoom in','放大')+'">+</button><button type="button" data-zoom="fit">'+t('Fit','适应屏幕')+'</button><a target="_blank" rel="noopener noreferrer">'+t('Original','原图')+' ↗</a>';
  dialog.append(controls);
  const pointers=new Map(),percent=controls.querySelector('output');
  let scale=1,pin=0;
  const fit=()=>Math.min(1,area.clientWidth/img.naturalWidth,area.clientHeight/img.naturalHeight);
  const size=z=>{
    scale=Math.max(fit(),Math.min(z,4));
    img.style.width=Math.round(img.naturalWidth*scale)+'px';
    percent.value=Math.round(100*scale)+'%';
    controls.querySelector('[data-zoom="out"]').disabled=scale<=fit()+.001;
    controls.querySelector('[data-zoom="in"]').disabled=scale>=4;
  };
  const point=(x,y)=>{const r=img.getBoundingClientRect();return [(x-r.left)/scale,(y-r.top)/scale]};
  const align=([ix,iy],x,y)=>{
    const r=img.getBoundingClientRect();
    area.scrollBy({left:r.left+ix*scale-x,top:r.top+iy*scale-y,behavior:'instant'});
  };
  const zoom=(z,x,y)=>{const r=area.getBoundingClientRect();x??=r.left+r.width/2;y??=r.top+r.height/2;
    const origin=point(x,y);size(z);align(origin,x,y)};
  function openFigure(link){
    const key=++pin;
    dialog.querySelector('h2').textContent=link.closest('article').querySelector('h3').textContent;
    img.src=link.href;img.alt=link.querySelector('img').alt;
    controls.querySelector('a').href=link.href;controls.hidden=false;
    dialog.classList.add('inspecting');area.tabIndex=0;
    dialog.showModal();
    function show(){
      if(key!==pin||!dialog.open||!img.naturalWidth)return;
      size(matchMedia('(max-width:680px)').matches?1:fit());area.scrollTo(0,0);
    }
    if(img.complete)show();else img.addEventListener('load',show,{once:true});
  }
  dialog.addEventListener('close',()=>{
    pin++;controls.hidden=true;dialog.classList.remove('inspecting');
    img.style.removeProperty('width');area.tabIndex=-1;pointers.clear();area.classList.remove('moving');
  });
  controls.addEventListener('click',e=>{
    const op=e.target.dataset.zoom;if(!op)return;
    zoom(op==='fit'?fit():scale*(op==='in'?1.35:1/1.35));
  });
  dialog.addEventListener('keydown',e=>{
    if(controls.hidden||e.ctrlKey||e.metaKey||e.altKey)return;
    if(['=','+','-','0'].includes(e.key)){
      e.preventDefault();zoom(e.key==='0'?fit():e.key==='-'?scale/1.35:scale*1.35);
    }
    const offset={ArrowDown:[0,64],ArrowUp:[0,-64],ArrowLeft:[-64,0],ArrowRight:[64,0]}[e.key];
    if(offset){e.preventDefault();area.scrollBy(...offset)}
  });
  area.addEventListener('dblclick',e=>{if(!controls.hidden)zoom(scale>fit()+.02?fit():Math.max(1,fit()*2),e.clientX,e.clientY)});
  area.addEventListener('pointerdown',e=>{
    if(controls.hidden||e.button!==0||pointers.size>=2)return;
    pointers.set(e.pointerId,[e.clientX,e.clientY]);area.setPointerCapture(e.pointerId);area.classList.add('moving');
  });
  function gesture(){
    const [a,b]=[...pointers.values()];
    return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(Math.hypot(b[0]-a[0],b[1]-a[1]),1)]:[a[0],a[1],1];
  }
  area.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    const [x,y,d]=gesture(),origin=point(x,y);
    pointers.set(e.pointerId,[e.clientX,e.clientY]);
    const [x2,y2,d2]=gesture();if(d!==d2)size(scale*d2/d);
    align(origin,x2,y2);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])area.addEventListener(type,e=>{
    pointers.delete(e.pointerId);if(!pointers.size)area.classList.remove('moving');
  });
  window.addEventListener('resize',()=>{if(dialog.open&&!controls.hidden&&img.naturalWidth)size(scale)});
})();
