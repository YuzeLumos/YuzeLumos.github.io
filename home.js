const art={
 mail:'<rect x="1.8" y="4.2" width="20.4" height="15.6" rx="2.3" fill="currentColor" fill-opacity=".07"/><path d="m2.7 5.7 8 6.4a2.1 2.1 0 0 0 2.6 0l8-6.4"/>',
 calendar:'<rect x="2.5" y="4.5" width="19" height="17" rx="2.4"/><path d="M2.5 9.5h19M7 2v5M17 2v5"/><path class="detail" d="m8.3 15.4 2.4 2.4 5-5" stroke-width="2.25"/>',
 mortarboard:'<path d="M5 11.5v5.3c4.4 3.1 9.6 3.1 14 0v-5.3"/><path d="M1 8.7 12 3.5l11 5.2L12 14Z" fill="currentColor" fill-opacity=".09"/><path class="detail" d="M21.8 10.5v6.2m-1 2.2 1-2.2 1 2.2" stroke-width="1.9"/>',
 volume:'<path d="M12 6.2Q7.3 3.5 1.8 4.6v14.2Q7 17.8 12 20.4q5-2.6 10.2-1.6V4.6Q16.7 3.5 12 6.2Zm0 0v14.2"/><path class="detail" stroke="none" fill="currentColor" d="M15.4 3.1 19.6 2.5v9l-2.1-1.65-2.1 2.15Z"/>',
 bars:'<path d="M4.5 16V9.5M12 16V3m7.5 13V7" stroke-width="3.6" stroke-linecap="butt"/><path d="M2.5 20h19" stroke-width="2.4"/>',
 zoom:'<circle cx="10.3" cy="10.3" r="7.3"/><path d="m16 16 5 5M7 10.3h6.6M10.3 7v6.6"/>',
 moon:'<path d="M21 13.8A9.3 9.3 0 0 1 10.2 3 9.35 9.35 0 1 0 21 13.8Z" fill="currentColor" fill-opacity=".08"/>',
 sun:'<circle cx="12" cy="12" r="4.4"/><path d="M12 1.5v2.2M12 20.3v2.2M1.5 12h2.2M20.3 12h2.2M4.6 4.6l1.6 1.6m11.6 11.6 1.6 1.6M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6"/>',
 scholar:'<g stroke="none"><path fill="#4285f4" d="M12 1 0 11l12 10z"/><path fill="#356ac3" d="m12 1 12 10-12 10z"/><circle cx="12" cy="16.3" r="7.3" fill="#a8c8fa"/><path d="M4.7 16.3a7.3 7.3 0 0 0 14.6 0Z" fill="#74a6f5"/></g>',
 github:'<path fill="currentColor" stroke="none" d="M12 .4a11.9 11.9 0 0 0-3.76 23.19c.6.11.81-.26.81-.57v-2.2c-3.31.72-4.01-1.4-4.01-1.4-.54-1.38-1.32-1.74-1.32-1.74-1.08-.74.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.06 1.82 2.79 1.3 3.47.99.11-.77.42-1.3.76-1.6-2.64-.3-5.42-1.32-5.42-5.88 0-1.3.46-2.36 1.23-3.19-.12-.31-.53-1.52.12-3.16 0 0 1-.32 3.28 1.22a11.5 11.5 0 0 1 5.96 0c2.27-1.54 3.27-1.22 3.27-1.22.65 1.64.24 2.85.12 3.16.77.83 1.23 1.89 1.23 3.19 0 4.57-2.79 5.57-5.44 5.87.43.37.81 1.09.81 2.2v3.26c0 .31.22.69.82.57A11.9 11.9 0 0 0 12 .4Z"/>',
 book:'<path d="M3 5c3.2-1.4 6.2-1.2 9 .9 2.8-2.1 5.8-2.3 9-.9v14c-3.2-1.4-6.2-1.2-9 .9C9.2 17.8 6.2 17.6 3 19zM12 6v14"/>',
 library:'<path d="M3 4h4v16H3zM10 4h3v16h-3zM15 5l3-1 4 15-3 1zM3 8h4"/>',
 school:'<path d="M2 8L12 3l10 5v1H2zM5 12v6m5-6v6m4-6v6m5-6v6M2 21h20"/>',
 cap:'<path d="M1 9l11-5 11 5-11 5L1 9zM5 11v6q7 5 14 0v-6M22 10v6"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
 dblp:'<g stroke="none"><path fill="#236c9e" d="M2 6l10-5 6 11-10 5z"/><path fill="#ef9526" d="M6 12l10-5 6 11-10 5z"/><path fill="#164871" d="M6 12l9-4 3 4-10 5z"/></g>',
 orcid:'<circle cx="12" cy="12" r="11.9" stroke="none" fill="#86b32a"/><circle cx="6.9" cy="6.45" r="1.18" fill="white" stroke="none"/><path stroke="white" stroke-width="1.8" stroke-linecap="butt" stroke-linejoin="miter" d="M6.9 9v9M10.8 7.5H14a4.8 4.8 0 0 1 0 9.6h-3.2Z"/>',
 cv:'<path d="M13.5 2.5H5.7A1.7 1.7 0 0 0 4 4.2v15.6a1.7 1.7 0 0 0 1.7 1.7h12.6a1.7 1.7 0 0 0 1.7-1.7V9Z"/><path d="M13.5 2.5V9H20M8 13h8m-8 4h6"/>',
 download:'<path d="M12 2v12.6m-5.2-5.1 5.2 5.2 5.2-5.2M3 15v4a1.5 1.5 0 0 0 1.5 1.5h15A1.5 1.5 0 0 0 21 19v-4"/>',
 go:'<path d="M12 5H4v15h15v-8M10 14L21 3M13 3h8v8"/>',
 camera:'<path d="M2 7h5l2-3h6l2 3h5v13H2z"/><circle cx="12" cy="13" r="4"/>',
 news:'<path d="M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h3m3 0h2M8 17h2"/>',
 user:'<circle cx="12" cy="7" r="4"/><path d="M4 21c0-9 16-9 16 0z"/>',
 reset:'<path d="M4 5v5h5M5 9a8 8 0 1 1 1 9"/>'
};
const ico=k=>'<svg class="ico i-'+k+'" width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+art[k]+'</svg>';
const startCrops={A:[1.78,.534,.46],B:[1.56,.53,.467],C:[1.44,.523,.506],D:[1.34,.525,.51]};
const savedCrops={...startCrops};
const cropKey='ze-yu-academic-layout-crops';
const portraitRatio=id=>id==='A'||id==='B'?1:960/1282;
const limit=(n,a,b)=>Math.max(a,Math.min(b,n));
function fitCrop(id,coords){
 const z=limit(coords[0],1,3);
 const dx=.5/z,dy=.5*960/1282/portraitRatio(id)/z;
 return [z,limit(coords[1],dx,1-dx),limit(coords[2],dy,1-dy)];
}
try{
 const saved=JSON.parse(localStorage.getItem(cropKey)||'{}');
 for(const id of Object.keys(startCrops)){
   const a=saved[id];
   if(Array.isArray(a)&&a.length===3&&a.every(Number.isFinite))savedCrops[id]=fitCrop(id,a);
 }
}catch{}
function cropStyle([z,x,y]){
 return 'width:'+(z*100)+'%;transform:translate('+(-100*x)+'%,'+(-100*y)+'%);';
}
if(typeof module!=='undefined')module.exports={ico,cropStyle,savedCrops};


const dlg=document.querySelector('#cropper'),stage=dlg.querySelector('.stage'),zoom=dlg.querySelector('input');
const pointers=new Map();
let cropId,edit,gesture;
function updatePhoto(id,val){document.querySelector(".portrait img").style.cssText=cropStyle(val)}
function applyCrop(val){
 edit=fitCrop(cropId,val);
 stage.querySelector('img').style.cssText=cropStyle(edit);
 zoom.value=edit[0]*100;
 dlg.querySelector('output').textContent=Math.round(edit[0]*100)+'%';
 updatePhoto(cropId,edit)
}
function openPhoto(id){
 if(dlg.open||!Object.hasOwn(startCrops,id))return;
 cropId=id;
 dlg.querySelector('h2').textContent=isZh()?'调整头像':'Adjust portrait';
 stage.classList.toggle('round',portraitRatio(id)===1);
 stage.style.aspectRatio=String(portraitRatio(id));
 applyCrop(savedCrops[id]);
 dlg.showModal();
}
function scaleTo(z){applyCrop([z,edit[1],edit[2]])}
zoom.oninput=()=>scaleTo(+zoom.value/100);
dlg.querySelector('.shrink').onclick=()=>scaleTo(edit[0]-.08);
dlg.querySelector('.grow').onclick=()=>scaleTo(edit[0]+.08);
dlg.querySelector('.reset').onclick=()=>applyCrop(startCrops[cropId]);
dlg.querySelector('.cancel').onclick=()=>dlg.close();
dlg.querySelector('.commit').onclick=()=>{
 savedCrops[cropId]=edit.slice();
 try{localStorage.setItem(cropKey,JSON.stringify(savedCrops))}catch{}
 dlg.close();
};
dlg.onclose=()=>{pointers.clear();updatePhoto(cropId,savedCrops[cropId]);};
stage.addEventListener('keydown',e=>{
 const move={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[1,0],ArrowRight:[-1,0]}[e.key];
 if(!move)return;
 e.preventDefault();
 const step=(e.shiftKey?.026:.006)/edit[0];
 applyCrop([edit[0],edit[1]+move[0]*step,edit[2]+move[1]*step]);
});
function point(){
 const [a,b]=[...pointers.values()];
 return b?[(a[0]+b[0])/2,(a[1]+b[1])/2,Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]))]:[...a,1];
}
function restartDrag(){gesture=pointers.size?[...point(),...edit]:null}
stage.onpointerdown=e=>{
 if(e.button!==0||pointers.size===2)return;
 stage.setPointerCapture(e.pointerId);
 pointers.set(e.pointerId,[e.clientX,e.clientY]);restartDrag();
};
stage.onpointermove=e=>{
 if(!pointers.has(e.pointerId)||!gesture)return;
 pointers.set(e.pointerId,[e.clientX,e.clientY]);
 const [a,b,r]=point(),[a0,b0,r0,z0,x0,y0]=gesture, z=limit(z0*r/r0,1,3);
 const area=stage.getBoundingClientRect();
 const cx=area.left+area.width/2,cy=area.top+area.height/2;
 applyCrop([z,x0+((a0-cx)/z0-(a-cx)/z)/area.width,y0+((b0-cy)/z0-(b-cy)/z)/area.width*960/1282]);
};
stage.onlostpointercapture=e=>{pointers.delete(e.pointerId);restartDrag()};
stage.onwheel=e=>{e.preventDefault();scaleTo(edit[0]*Math.exp(-e.deltaY*.0014))};
document.querySelector('.reset').insertAdjacentHTML('afterbegin',ico('reset'));

const root=document.documentElement,site=document.querySelector('#site'),other=document.querySelector('#other-language');
const isZh=()=>root.lang==='zh-CN';
function readPref(key){try{return localStorage.getItem('zy-'+key)}catch{return null}}
function savePref(key,val){try{localStorage.setItem('zy-'+key,val)}catch{}}
function selectSection(){
 const name=['#news','#experience','#pub'].includes(location.hash)?location.hash:'#about';
 site.querySelectorAll('nav a').forEach(a=>{
  if(a.hash===name)a.setAttribute('aria-current','location');
  else a.removeAttribute('aria-current');
 });
}
function setTheme(dark){
 root.dataset.theme=dark?'dark':'light';
 site.querySelector('#theme').setAttribute('aria-pressed',String(dark));
}
function setLocale(zh){
 if(zh!==isZh()){
  const old=document.createDocumentFragment();
  old.append(...site.childNodes);
  site.append(other.content);
  other.content.append(old);
  root.lang=zh?'zh-CN':'en';
 }
 const t=(en,cn)=>zh?cn:en;
 document.querySelector('meta[name="description"]').content=t('Ze Yu, a master’s student at the University of Electronic Science and Technology of China, studies representation learning and compositional generalization.','于泽，电子科技大学硕士研究生，研究方向为表征学习和组合泛化。');
 dlg.querySelector('p').textContent=t('Drag to reposition. Scroll, pinch, or use the slider to zoom.','拖动照片调整位置，用滚轮、双指或滑块缩放。');
 stage.setAttribute('aria-label',t('Move the photo with arrow keys','可用方向键移动照片'));
 zoom.setAttribute('aria-label',t('Zoom','缩放比例'));
 dlg.querySelector('.grow').setAttribute('aria-label',t('Zoom in','放大'));
 dlg.querySelector('.shrink').setAttribute('aria-label',t('Zoom out','缩小'));
 dlg.querySelector('.reset').innerHTML=ico('reset')+t('Reset','重置');
 dlg.querySelector('.cancel').textContent=t('Cancel','取消');
 dlg.querySelector('.commit').textContent=t('Done','完成');
 updatePhoto('D',savedCrops.D);
 selectSection();
 setTheme(readPref('theme')==='dark');
}
site.addEventListener('click',event=>{
 const b=event.target.closest('button');
 if(!b)return;
 if(b.matches('.portrait'))openPhoto('D');
 if(b.id==='language'){
  setLocale(!isZh());
  savePref('language',isZh()?'zh':'en');
  site.querySelector('#language').focus({preventScroll:true});
 }else if(b.id==='theme'){
  setTheme(root.dataset.theme!=='dark');
  savePref('theme',root.dataset.theme);
 }
});
addEventListener('hashchange',selectSection);
setLocale(readPref('language')==='zh');

const figureView=document.querySelector('#figure-viewer');
site.addEventListener('click',event=>{
 const diagram=event.target.closest('a.diagram');
 if(diagram&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){
  event.preventDefault();
  figureView.querySelector('h2').textContent=diagram.closest('article').querySelector('h3').textContent;
  figureView.querySelector('button').setAttribute('aria-label',isZh()?'关闭':'Close');
  const image=figureView.querySelector('img');
  image.src=diagram.href;
  image.alt=diagram.querySelector('img').alt;
  figureView.showModal();
 }
});
figureView.addEventListener('click',e=>{
 if(e.target!==figureView)return;
 const r=figureView.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)figureView.close();
});
