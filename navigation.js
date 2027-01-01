(() => {
// Original, low-resolution coastal landscape. One static layer per palette;
// only the ripples, birds and twinkles are redrawn while the tab is visible.
function buildCoast(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),still=document.createElement('canvas'),pen=still.getContext('2d');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let night=false,w=1,h=1,sun,hz,unit,anim=0,stamp=0,sparks=[],waves=[],birds=[],seed;
 let cached='',previous=null,blendStart=0;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const pick=a=>a[Math.floor(rand()*a.length)],col=(d,n)=>night?n:d;
 function box(x,y,a,b,c){pen.fillStyle=c;pen.fillRect(Math.round(x),Math.round(y),Math.max(1,Math.round(a)),Math.max(1,Math.round(b)))}
 function oval(x,y,a,b,c){
  a=Math.round(a); b=Math.max(1,Math.round(b));
  for(let j=-b;j<=b;j++){const q=Math.round(Math.sqrt(1-j*j/(b*b))*a);box(x-q,y+j,2*q+1,1,c)}
 }
 function ramp(y,length,colors){
  const stops=colors.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
  for(let i=0;i<length;i++){
   const v=(stops.length-1)*i/length,j=Math.floor(v);
   const v1=stops[j].map((x,k)=>Math.round(x+(stops[j+1][k]-x)*(v-j)));
   box(0,y+i,w,1,'rgb('+v1.join(',')+')');
  }
 }
 function cloud(x,y,s){
  const c=col(['#f2aabc','#ffbfba','#ffdfc3','#fff4d3','#fffceb'],['#433d88','#514a99','#6062a7','#8478b9','#a099ce']);
  const bumps=[[0,3,22,11],[-15,5,21,10],[-23,8,26,7],[16,8,27,7],[29,11,25,4],[-4,-3,12,12],[0,1,18,13],[12,3,9,9],[-17,0,10,9],[-28,5,10,7],[23,7,10,5]];
  for(let j=Math.round(-51*s);j<55*s;j++){
    let z=17;
    for(const [a,b,u,v] of bumps){
      const d=(j/s-a)/u;if(Math.abs(d)>1)continue;
      z=Math.min(z,b-v*Math.sqrt(1-d*d));
    }
    if(z>=14)continue;
    const a=Math.round(y+z*s),base=Math.round(y+14*s);
    box(x+j,a,1,base-a,c[3]);
    const cutoff=Math.min(base,Math.round(a+Math.max(1,s*(3.7+1.7*Math.cos(j*.33)))));
    box(x+j,a,1,cutoff-a,c[4]);
    const m=Math.min(base,Math.round((base+a)*.51+s*1.8*Math.cos(j*.18)));
    if(m<base)box(x+j,m,1,base-m,c[2]);
    const low=Math.min(base,Math.round(base-s*(3+1.7*Math.sin(j*.32)+Math.cos(j*.14))));
    if(low<base)box(x+j,low,1,base-low,c[1]);
  }
  for(let j=0;j<18;j++)box(x+(rand()-.55)*97*s,y+s*(10+rand()*8),s*(5+rand()*21),1,pick(c.slice(0,4)));
 }
 function islets(k,amp,base,far){
   const c=far?col('#bc91b0','#393a76'):col('#797eb0','#272e60'),d=far?col('#e4a8a8','#4d477f'):col('#9990b6','#37396c');
   for(let x=0;x<w;x++){
     const t=x/w,edge=1-Math.sin(Math.PI*t),a=amp*(.64*Math.cos(t*21+k)+.33*Math.sin(x*.12+k)+Math.sin(x*.37)*.09+.04*rand()+.3);
     const u=Math.round(hz-base-a-amp*edge);
     if(u<hz)box(x,u,1,hz-u,c);
     if(u<hz-2)box(x,u,1,1+Math.sin(x*.18+k)*1.5+rand(),d);
   }
 }
 function field(x,y,k,front){
   const colors=front?col(['#13385d','#195976','#237774','#369575','#71af6f','#c5cf70'],['#101532','#1b2449','#253366','#2e4976','#45708b','#6996a8']):col(['#45466f','#65577e','#876a88','#538579','#8ba861','#dde47c'],['#151b3e','#222455','#303761','#253869','#354984','#5579a1']);
   const xs=[];
   for(let j=0;j<k;j++){
     const t=j/k,f=Math.round(y(t,j)),px=x(j);
     const bottom=front?h:Math.round(hz+13+j*.16+Math.sin(j*.21)*3);
     const depth=Math.max(1,bottom-f);
     xs.push([px,f,bottom]);
     const tex=Math.sin(j*.46)*2+Math.cos(j*.24)*3+Math.sin(j*.076)*3;
     box(px,f,1,depth,colors[0]);
     box(px,f+1,1,Math.min(depth-1,front?10+tex:20+tex),colors[1]);
     if(tex>0)box(px,f+2,1,Math.min(depth-2,4+tex*1.4),colors[2]);
     box(px,f,1,Math.min(depth,(front?10:4)+rand()*3),colors[3]);
     box(px,f,1,Math.min(depth,rand()*(front?8:4)),pick(colors.slice(4)));
   }
   return xs;
 }
 function tower(x,y,S){
   const b=(a,d,u,v,c)=>box(x+a*S,y+d*S,Math.ceil(u*S),Math.ceil(v*S),c);
   const ink=col('#453459','#121938'),dark=col('#71516b','#292656'),shade=col('#b68a94','#414072'),side=col('#edb9a3','#777199'),
    wall=col('#fff1ca','#bec1de'),rust=col('#a73852','#732951'),red=col('#ea5343','#b33859'),pink=col('#ff8760','#ec7657'),glass=col('#426183','#ffd276'),gold='#ffe288';
   // low keeper's cottage
   b(-32,-3,22,2,ink);b(-30,-13,20,11,wall);b(-30,-13,6,11,shade);b(-24,-12,14,2,side);
   b(-27,-22,4,7,ink);b(-26,-21,2,5,side);
   for(let i=0;i<7;i++){b(-28-i,-18+i,16+2*i,1,ink);b(-27-i,-18+i,14+2*i,1,rust);b(-20-i,-18+i,8+2*i,1,red)}
   b(-26,-18,13,1,pink);b(-20,-8,4,6,dark);b(-14,-9,3,4,glass);b(-27,-9,2,3,glass);
   // tapered masonry, red band and a shaded side
   for(let j=0;j<54;j++){
    const a=6+Math.floor(j*.095),stripe=j>=14&&j<=24||j>46;
    b(-a,-54+j,a*2,1,ink);b(-a+1,-54+j,2*a-2,1,stripe?rust:shade);
    b(-Math.floor(a*.45),-54+j,a*1.36,1,stripe?red:side);
    b(Math.floor(a*.04),-54+j,a*.8,1,stripe?pink:wall);
   }
   for(const j of [0,13,26]){b(-2,-50+j,3,5,ink);b(-1,-49+j,1,3,glass);b(-2,-45+j,4,1,shade)}
   b(-2,-10,6,10,ink);b(-1,-9,4,9,dark);b(0,-8,2,3,glass);b(-13,-2,26,3,ink);b(-12,-2,24,1,side);
   b(-8,-56,16,3,ink);b(-11,-58,22,2,ink);b(-9,-57,17,1,rust);
   b(-6,-69,12,11,ink);b(-5,-68,10,9,glass);
   for(const a of [-2,2])b(a,-68,1,9,dark);
   b(-1,-66,3,6,gold);b(0,-65,2,3,'#fffde7');
   if(night){
     for(const r of [16,10,7])oval(x,y-64*S,r*S,r*S,'#ffd28d22');
     for(let i=0;i<60*S;i++)box(x+5*S+i,y-66*S-i*.09,1,4*S+i*.13,'#ffe79625');
   }
   b(-11,-62,22,1,ink);for(let j=-10;j<=10;j+=4)b(j,-61,1,3,ink);
   b(-8,-70,16,2,ink);for(let j=0;j<6;j++){b(-7+j,-71-j,14-j*2,1,ink);b(-6+j,-71-j,12-j*2,1,red);b(0,-71-j,5-j,1,pink)}
   b(0,-80,1,6,ink);b(-1,-81,3,2,gold);
 }
 function landscape(){
   seed=14831;waves=[];sparks=[];birds=[];
   const mobile=canvas.clientWidth<700,compact=canvas.clientWidth<1100;
   const div=Math.min(3.3,Math.max(mobile?1.65:2.1,canvas.clientWidth/495));
   w=Math.round(canvas.clientWidth/div);h=Math.round(canvas.clientHeight/div);
   if(w<5||h<5)return;
   canvas.width=still.width=w;canvas.height=still.height=h;
   unit=Math.max(.5,Math.min(1.25,w/454,h/220));
   hz=Math.max(50,Math.floor(Math.min(h*.49,Math.max(mobile?100:98,h*(mobile?.235:.43)))));
   if(compact){
     const rim=Math.min(mobile?220:250,Math.max(mobile?166:155,innerHeight*.24));
     hz=Math.round(Math.min(h*.53,rim*.88/div));
   }
   sun=Math.round(w*(compact?.81:.887));
   const sy=Math.round(hz*(compact?.4:.56)),r=Math.round(Math.min(hz*.2,w*.054,25));
   ramp(0,hz,night?['#121439','#262360','#4e4599','#af668e','#eb908c']:['#4864c7','#729cdf','#b7cfee','#f9c0b9','#ffbc85','#ffe3a8']);
   for(let i=0;i<w*.24;i++){
     const a=Math.floor(rand()*w),b=Math.floor(rand()*hz*.69);
     if(night){box(a,b,1,1,pick(['#fff6df','#b7bde5','#847ed5']));if(i%6===0)sparks.push([a,b,rand()*9])}
   }
   for(let i=0;i<9;i++){
    const x=rand()*w, y=rand()*hz*.71+hz*.12;
    for(let j=0;j<5;j++)box(x+rand()*19,y+rand()*5,rand()*w*.09,1,night?'#d4a0d01c':'#fff8db39');
   }
   cloud(w*.02,hz*.22,unit*1.35);cloud(w*.294,hz*.15,unit*.57);cloud(w*.63,hz*.37,unit*1.07);
   cloud(w*.84,hz*.105,unit*.45);cloud(w*.39,hz*.65,unit*.95);cloud(w*.975,hz*.71,unit*.56);
   for(const a of [2.3,1.92,1.65,1.37,1.19])oval(sun,sy,r*a,r*a,night?'#c6d1ff0b':'#ffe6a61c');
   oval(sun,sy,r,r,night?'#ffebcd':'#ffffd1');
   if(night)for(let i=0;i<7;i++)oval(sun+(rand()-.5)*r*1.2,sy+(rand()-.5)*r*1.3,rand()*r*.17+1,rand()*r*.15+1,'#efb68b7d');
   else for(let i=0;i<3;i++)box(sun-r-3+i*4,sy+Math.floor(.44*r)+i*3,r*2+9-i*6,1,'#ffcb92');
   for(let j=0;j<4;j++)birds.push([Math.round(w*(.36+j*.041)),Math.round(hz*[.28,.38,.23,.32][j]),j]);
   islets(1,7*unit,5*unit,true);islets(4,6*unit,1,false);
   ramp(hz,h-hz,night?['#6d669f','#314782','#1b3269','#101937']:['#ffab8c','#67acbe','#387fd0','#29469b','#202e62']);
   box(0,hz,w,1,col('#ffefb5','#a88bc2'));
   for(let i=0;i<w*(h-hz)*.022;i++){
     const a=Math.floor(rand()*w),d=rand(),y=hz+Math.round(d*(h-hz));
     box(a,y,Math.floor(rand()*(5+10*d)),1,rand()>.4?col('#e4ffff33','#7c8bf238'):col('#36388330','#09183444'));
   }
   for(let i=0;i<165;i++){
     const d=rand(),x=sun+(rand()-.5)*(r*1.8+40*d),y=hz+d*(h-hz)*.73;
     box(x,y,rand()*r*.8+1,1,night?pick(['#e3b1b888','#ffd7a877']):pick(['#fff2bcbb','#fca478ae','#ffd699dd']));
   }
   for(let i=0;i<115;i++){
    const x=i<32?sun+Math.round((rand()-.5)*(r*2)):Math.round(rand()*w);
    waves.push([x,hz+Math.round(rand()*(h-hz)*.83),rand()*6,i<32]);
   }
   // A little sailboat in the reflected light
   const bx=Math.round(w*.92),by=Math.round(hz+(h-hz)*.23),m=Math.round(unit*14);
   box(bx,by-m*1.4,1,m*1.4,'#3a3967');
   for(let i=1;i<m;i++){box(bx-i*.65,by-m*1.35+i,i*.65,1,col('#fff5cd','#bbaaca'));box(bx+2,by-m*1.12+i,i*.39,1,col('#f68c65','#b17589'))}
   for(let i=0;i<3;i++)box(bx-m*.71+i,by+i,m*1.36-2*i,1,col('#633c61','#141b47'));
   box(bx-m*.6,by+3,m*1.9,1,'#d4d6fc');
   // Headland and lighthouse
   const lx=Math.round(w*(compact?.173:.086)),ly=hz-Math.round(12*unit);
   const span=Math.floor(w*(compact?.31:.19));
   const shore=field(j=>j,(t,j)=>ly+Math.max(0,(t-.64)/.36)*(hz+13+j*.16+Math.sin(j*.21)*3-ly)+Math.sin(j*.25)*1.2,span,false);
   for(let j=0;j<5;j++){
     const x=lx-28*unit-j*4*unit;
     oval(x,ly-4*unit,4*unit,unit*(7+rand()*14),col('#2e526d','#1d2751'));
   }
   tower(lx,ly,Math.max(.55,Math.min(unit,hz/100,lx/33)));
   // The promontory recedes into the sea below the lighthouse.
   for(const [i,,edge] of shore){
     box(i,edge,2,1,col('#f6e7d7','#aea4cf'));
     for(let j=0;j<3;j++)box(i,edge+rand()*5,rand()*6+1,1,col('#ffffff75','#998cbc66'));
   }
   for(const dir of [1,-1]){
    const length=Math.round(w*(dir===1?.36:.32));
    const near=field(j=>dir===1?j:w-1-j,(t,j)=>h-h*(dir===1?.31:.38)*(1-t**.77)+Math.sin(j*.071)*4+Math.sin(j*.21)*2,length,true);
    for(const [x,y] of near){
      for(let i=0;i<6;i++){
        const v=y+(h-y)*rand(),m=Math.floor(rand()*8+1),c=pick(col(['#307e74','#124960','#174466','#469269','#6aad68','#bad271'],['#222c5c','#1e2750','#1c2252','#405592','#516899']));
        box(x,v-m,1,m,c);box(x+dir,v-m-1,1,Math.max(1,m*.42),c);
        if(rand()<.064&&y<h-9){
          const f=pick(col(['#fff5cd','#ffad78','#ff97a5','#fcdd6a'],['#aab7fd','#fff1c9','#c394dd']));
          box(x-1,v-m-1,3,1,f);box(x,v-m-2,1,3,f);box(x,v-m-1,1,'#f99467');
        }
      }
    }
   }
 }
 function paint(ms){
   const t=ms*.001;ctx.drawImage(still,0,0);
   const b=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
   for(const [x,y,q] of sparks){
     if(Math.sin(q+t*1.35)>.76){b(x-1,y,3,1,'#f4d3f9');b(x,y-1,1,3,'#fff6e5')}
   }
   for(const [x,y,q,near] of waves){
    const a=Math.sin(t*1.85+q*9),j=x+Math.floor(2*a);
    if(a>0)b(j,y,Math.ceil(a*6),1,near?'#fffbd3':'#c2eafa97');
    if(a>.994&&near)b(j+2,y-2,1,5,'#fffbd3');
   }
   if(!night)for(const [x,y,q] of birds){
     const phase=Math.sin(t*3+q*1.7),u=x+Math.round(Math.sin(t*.19+q*.24)*w*.043),v=y+Math.round(1.6*Math.sin(t*.65+q));
     for(let i=-4;i<=4;i++)b(u+i,v-Math.sin(Math.abs(i)*.51)*(1.65+phase*.85),1,1,'#36376b');
   }
   if(night){
    const d=(t%7)/1.4;
    if(d<1)for(let i=0;i<16;i++)b(w*.64-d*72+i,hz*.08+d*33-i*.48,2,1,'rgba(255,232,220,'+((1-i/16)*(1-d))+')');
   }
 }
 function loop(ms){
   if(previous||ms-stamp>=1000/30){paint(ms);stamp=ms}
   if(previous){
     const t=Math.min(1,Math.max(0,(ms-blendStart)/360));
     ctx.globalAlpha=1-t*t*(3-2*t);
     ctx.drawImage(previous,0,0,w,h);
     ctx.globalAlpha=1;
     if(t>=1)previous=null;
   }
   anim=requestAnimationFrame(loop);
 }
 function refresh(warm=false){
   const visible=document.documentElement.dataset.theme==='coast'&&!document.hidden;
   if(!visible||reduce.matches){
     cancelAnimationFrame(anim);anim=0;previous=null;
   }
   if(!visible&&!warm)return;
   const id=[canvas.clientWidth,canvas.clientHeight,innerHeight,night].join('/');
   const changed=id!==cached;
   if(changed){landscape();cached=id}
   if(changed||!anim){
     if(previous)ctx.drawImage(previous,0,0,w,h);
     else paint(reduce.matches?0:performance.now());
   }
   if(visible&&!reduce.matches&&!anim)anim=requestAnimationFrame(loop);
 }
 const resize=()=>refresh();
 new ResizeObserver(resize).observe(canvas);
 reduce.addEventListener('change',resize);document.addEventListener('visibilitychange',resize);
 return (value,warm=false)=>{
   // Save the actual displayed frame, even if a second tap reverses a blend.
   if(value!==night&&anim&&!reduce.matches&&!warm){
     previous=document.createElement('canvas');
     previous.width=w;previous.height=h;
     previous.getContext('2d').drawImage(canvas,0,0);
   }
   night=value;
   if(warm)canvas.classList.add('warming');
   refresh(warm);
   if(warm)canvas.classList.remove('warming');
   if(previous)blendStart=performance.now();
 };
}

  const root=document.documentElement,header=document.querySelector('.masthead');
  const theme=header.querySelector('#theme'),language=header.querySelector('#language');
  const entry=document.getElementById('enter-coast'),local=location.protocol==='file:';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),canvas=document.getElementById('coast');
  const dogs=document.querySelectorAll('.shore-pets button'),minimize=document.getElementById('see-sea'),restore=document.getElementById('bring-back');
  function syncDogs(){
    for(const dog of dogs)dog.setAttribute('aria-pressed',String(night));
  }
  const t=(en,zh)=>root.lang.startsWith('zh')?zh:en;
  const modes=['light','dark','coast'];
  let prior=root.dataset.prior==='dark'?'dark':'light',night=root.dataset.tide==='night',scene=null;
  let travel=null,originY=0;
  function finishTravel(){travel?.skipTransition()}
  for(const event of ['wheel','touchmove','pointerdown','pagehide','resize']){
    window.addEventListener(event,finishTravel,{passive:true});
  }
  reduced.addEventListener('change',finishTravel);
  function crossCoast(entering,change){
    finishTravel();
    if(reduced.matches||document.hidden)return change();
    if(!document.startViewTransition){
      change();
      document.getElementById('site').animate([
        {opacity:.68,transform:'translateY('+(entering?-8:8)+'px)'},
        {opacity:1,transform:'none'}
      ],{duration:200,easing:'cubic-bezier(.22,.68,.25,1)'});
      return;
    }
    // A deep scroll would send the header portrait flying in from offscreen.
    root.dataset.crossing=entry&&scrollY<40&&originY<40&&!root.classList.contains('seascape')
      ? (entering?'in':'out') : 'fade';
    const current=travel=document.startViewTransition(change);
    current.ready.catch(()=>{}); // An interaction can skip the capture itself.
    current.finished.finally(()=>{
      if(travel===current){travel=null;delete root.dataset.crossing}
    });
  }
  function setView(open,focus=false){
    root.classList.toggle('seascape',open);
    document.getElementById('site').inert=open;
    restore.inert=!open;
    if(focus)(open?restore:minimize).focus({preventScroll:true});
  }
  function setQuery(u,mode){
    for(const param of ['theme','tide','prior'])u.searchParams.delete(param);
    if(mode!=='light')u.searchParams.set('theme',mode);
    if(mode==='coast'){
      if(night)u.searchParams.set('tide','night');
      if(prior==='dark')u.searchParams.set('prior','dark');
    }
    return u;
  }
  function updateLocalLinks(mode){
    if(!local)return;
    for(const a of document.querySelectorAll('a[href]')){
      if(a.protocol!=='file:'||!a.pathname.endsWith('.html')||a.getAttribute('href').startsWith('#'))continue;
      const url=setQuery(new URL(a.href),mode);if(url.href!==a.href)a.href=url.href;
    }
  }
  function save(mode){
    try{
      if(local)history.replaceState(history.state,'',setQuery(new URL(location.href),mode));
      else{
        localStorage.setItem('zy-prior',prior);
        localStorage.setItem('zy-tide',night?'night':'day');
        localStorage.setItem('zy-theme',mode);
      }
    }catch{}
  }
  const sailLabel=entry?.title;
  function setPixelSail(active){
    if(!entry||entry.hasAttribute('data-pixel')===active)return;
    entry.toggleAttribute('data-pixel',active);
    entry.title=active?t('Enter Pixel Coast','进入像素海岸'):sailLabel;
    entry.setAttribute('aria-label',entry.title);
    if(active){
      // Prepare the landscape only after discovery. Nothing else changes on tap one.
      const prepare=()=>{
        if(!entry.hasAttribute('data-pixel')||document.hidden||travel)return;
        scene??=buildCoast(canvas);
        scene(false,true);
      };
      if(window.requestIdleCallback)window.requestIdleCallback(prepare);
      else requestAnimationFrame(prepare);
    }
  }
  function applyLook(name,user=false){
    setPixelSail(false);
    const mode=modes.includes(name)?name:'light',old=root.dataset.theme;
    const coast=mode==='coast';
    if(!coast){
      prior=mode;setView(false);
      delete root.dataset.tide;
    }else{
      if(old!=='coast'&&user){prior=old==='dark'?'dark':'light';night=false}
      root.dataset.tide=night?'night':'day';
    }
    const anchor=user&&old==='coast'&&!coast&&scrollY>40?[...document.querySelectorAll('main article, main section, main .direction, #about')].filter(el=>el.getBoundingClientRect().bottom>header.offsetHeight+30)[0]:null;
    const top=anchor?.getBoundingClientRect().top;
    root.dataset.theme=mode;
    if(coast&&!scene)scene=buildCoast(canvas);
    scene?.(night);
    if(anchor)window.scrollBy({top:anchor.getBoundingClientRect().top-top,behavior:'instant'});
    const label=coast?t('Exit Pixel Coast','退出像素海岸'):mode==='dark'?t('Switch to light mode','切换到浅色'):t('Switch to dark mode','切换到深色');
    theme.setAttribute('aria-label',label);theme.title=label;
    theme.removeAttribute('aria-pressed');
    syncDogs();
    updateLocalLinks(mode);
    if(user)save(mode);
  }
  if(entry){
    entry.addEventListener('click',()=>{
      if(!entry.hasAttribute('data-pixel'))return setPixelSail(true);
      originY=scrollY;
      crossCoast(true,()=>{
        applyLook('coast',true);
        window.scrollTo({top:0,behavior:'instant'});
        dogs[0].focus({preventScroll:true});
      });
    });
    entry.addEventListener('keydown',e=>{
      if(e.repeat&&e.key==='Enter')e.preventDefault();
    });
    document.addEventListener('click',e=>{if(!entry.contains(e.target))setPixelSail(false)});
    window.addEventListener('pagehide',()=>setPixelSail(false));
  }
  function exitCoast(){
    const returnToBoat=entry&&scrollY<=40;
    crossCoast(false,()=>{
      applyLook(prior,true);
      if(returnToBoat)window.scrollTo({top:originY,behavior:'instant'});
      const rect=entry?.getBoundingClientRect();
      (rect&&rect.top>=header.offsetHeight&&rect.bottom<=innerHeight?entry:theme).focus({preventScroll:true});
      originY=0;
    });
  }
  theme.addEventListener('click',()=>{
    if(root.dataset.theme==='coast')exitCoast();
    else applyLook(root.dataset.theme==='dark'?'light':'dark',true);
  });
  for(const dog of dogs)dog.addEventListener('click',()=>{
    night=!night;root.dataset.tide=night?'night':'day';
    syncDogs();
    scene(night);updateLocalLinks('coast');save('coast');
    if(reduced.matches)return;
    dog.querySelectorAll('.dog-tail').forEach((pose,i)=>pose.animate(
      [0,1,0,2,0].map(frame=>({opacity:Number(frame===i),easing:'steps(1)'})),
      {duration:330,iterations:3}
    ));
    dog.querySelector('.pet-heart').animate([
      {opacity:0,transform:'translateY(12px) scale(.3)'},{opacity:1,transform:'translateY(2px) scale(1.16)',offset:.28},{opacity:1,transform:'translateY(-6px)' ,offset:.64},{opacity:0,transform:'translateY(-20px) scale(.86)'}
    ],{duration:930});
  });
  minimize.addEventListener('click',()=>setView(true,true));
  restore.addEventListener('click',()=>setView(false,true));
  document.getElementById('leave-coast').addEventListener('click',exitCoast);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape')setPixelSail(false);
    if(e.key==='Escape'&&root.classList.contains('seascape'))setView(false,true);
  });
  header.addEventListener('click',e=>{if(e.target.closest('a')&&root.classList.contains('seascape'))setView(false)});
  window.addEventListener('pageshow',e=>{
    if(!e.persisted)return;
    try{
      const url=new URL(location.href);
      const get=k=>local?url.searchParams.get(k):localStorage.getItem('zy-'+k);
      prior=get('prior')==='dark'?'dark':'light';night=get('tide')==='night';applyLook(get('theme'));
    }catch{}
  });
  applyLook(root.dataset.theme);

  // Local files have no cross-document View Transition. Use the same links
  // and native history, and start the underline at the previous tab's bounds.
  function moveMarker(){
    if(reduced.matches||root.dataset.theme==='coast'||(!local&&'onpagereveal' in window))return;
    const from=window.navigation?.activation?.from?.url||document.referrer;
    if(!from)return;
    const previous=new URL(from);
    if(previous.origin!==location.origin)return;
    const matches=a=>a.pathname===previous.pathname;
    const old=[...document.querySelectorAll('.filters a')].find(matches)||[...header.querySelectorAll('.nav-link')].find(matches)||
      (/\/(selected|publications)\.html$/.test(previous.pathname)&&header.querySelector('#pub-link'));
    if(!old||old.hasAttribute('aria-current'))return;
    const marker=old.parentElement.querySelector('.nav-marker');
    if(!marker)return;
    const a=old.getBoundingClientRect(),b=marker.getBoundingClientRect();
    if(!a.width||!b.width)return;
    const timing=getComputedStyle(root);
    marker.animate([
      {transform:'translateX('+(a.left-b.left)+'px) scaleX('+(a.width/b.width)+')'},
      {transform:'translateX(0) scaleX(1)'}
    ],{duration:Number(timing.getPropertyValue('--marker-ms')),easing:timing.getPropertyValue('--marker-ease')});
  }
  moveMarker();
  window.addEventListener('pageshow',event=>{if(event.persisted)moveMarker()});
  // Apply smooth scrolling only to the user's jump within this document.
  // Inbound links, history restoration and language changes land immediately.
  document.getElementById('news')?.addEventListener('click',event=>{
    if(reduced.matches||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(!event.target.closest('a[href^="#"]'))return;
    root.style.scrollBehavior='smooth';
    requestAnimationFrame(()=>root.style.removeProperty('scroll-behavior'));
  });
  const portrait=document.querySelector('#about .portrait');
  if(portrait) portrait.addEventListener('click',()=>{
    const dialog=document.getElementById('figure-viewer'),img=dialog.querySelector('img'),src=portrait.querySelector('img');
    dialog.querySelector('h2').textContent='Ze Yu · 于泽';img.src=src.src;img.alt=src.alt;
    dialog.showModal();
  });
  const sections=[...document.querySelectorAll('#news, #pub, main article[id], #honors')];
  let moved=false;
  for(const ev of ['wheel','touchmove'])window.addEventListener(ev,()=>{moved=true},{passive:true});
  window.addEventListener('pointerdown',e=>{if(e.clientX>=root.clientWidth)moved=true});
  window.addEventListener('keydown',e=>{
    if(['ArrowUp','ArrowDown','PageDown','PageUp',' ','Home','End'].includes(e.key))moved=true;
  });
  window.addEventListener('hashchange',()=>{moved=false});
  function syncLanguage(){
    const top=header.getBoundingClientRect().bottom;
    const target=location.hash && document.querySelector(':target');
    if(target){
      const r=target.getBoundingClientRect();
      // A fragment near the end cannot scroll up to the sticky header.
      // This also covers a short page that fits in one viewport.
      const atEnd=root.scrollHeight-root.clientHeight-scrollY<3;
      // Some mobile browsers scroll the sticky control's container on focus.
      // Preserve the deep link when this pushes the target down before a tap.
      if((!moved && r.bottom>top) ||
          (r.top>=top-1 && r.top<root.clientHeight && (r.top<top+100 || atEnd))){
        language.hash=location.hash;
        return;
      }
    }
    if(scrollY<3){language.hash=location.hash==='#main'?'main':'';return}
    const here=sections.find(el=>{
      const r=el.getBoundingClientRect();
      return (el.id==='pub'?r.top>top-20:r.bottom>top+32) && r.top<top+100;
    });
    language.hash=here?here.id:'';
  }
  language.hash=location.hash;
  for(const ev of ['pageshow','hashchange','scrollend'])window.addEventListener(ev,syncLanguage);
  for(const ev of ['focus','pointerdown','click','contextmenu'])language.addEventListener(ev,syncLanguage);
  header.addEventListener('click',ev=>{
    const a=ev.target.closest('a');
    if(!a||a.target==='_blank'||a===language||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey) return;
    if(a.pathname===location.pathname && a.search===location.search && !a.hash){
      ev.preventDefault();
      if(location.hash)try{history.replaceState(history.state,'',a.href)}catch{}
      window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
    }
  });

})();
