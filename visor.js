'use strict';
import { getEdition, pageLayout, pageLabel, manualTarget } from './reader-model.mjs';
const q = s => document.querySelector(s);
const params = new URLSearchParams(location.search);
const config = getEdition(params.get('edicion'));
const { journal } = config;
if (config.theme) document.body.classList.add(config.theme);
if (journal) {
  document.body.classList.add('journal');
  q('#reader-title').textContent = 'Páginas de muestra';
  q('#help').textContent = 'Pasa las páginas con los botones, el teclado o arrastra una esquina. Una pequeña selección del diario.';
}
q('#season').textContent = config.season;
q('#title').textContent = config.title;
q('#subtitle').textContent = config.subtitle;
document.title = config.title + ' · Book Showcase';
q('#pending').hidden = true;
q('#buy').hidden = false;
q('#buy').href = config.amazon;
const previewMode=params.get('preview')==='1';if(previewMode)document.documentElement.classList.add('thumbnail-preview');
const book=q('#book'),pages=[],sampleCount=config.pages.length;
const {endpaperIndex,backIndex}=pageLayout(sampleCount);
for(const [i,src] of [config.cover,...config.pages,null,config.backCover].entries()){
 const page=document.createElement('div');page.className='page';if(i===0||i===backIndex)page.dataset.density='hard';
 if(i===endpaperIndex){page.classList.add('endpaper');page.setAttribute('aria-hidden','true');book.append(page);pages.push(page);continue}
 const image=new Image();image.src=src;image.alt=i===0?'Portada de '+config.title:i===backIndex?'Contraportada de '+config.title:(journal?'Página de muestra ':'Lámina de muestra ')+i+' de '+config.title;image.draggable=false;page.append(image);book.append(page);pages.push(page)
}
let current=0,flip=null,busy=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function status(index){
 const target=Math.max(0,Math.min(backIndex,Number(index)||0));
 const orientation=flip?.getOrientation?.();
 if(target===endpaperIndex&&orientation==='portrait'){
   if(!busy)flip.turnToPage(current===backIndex?sampleCount:backIndex);
   return;
 }
 current=target;
 q('#count').textContent=pageLabel(current,orientation,sampleCount);
 q('#prev').disabled=current===0||busy;
 q('#next').disabled=current===backIndex||busy;
 const pageWidth=flip?.getBoundsRect?.()?.pageWidth||0;
 book.style.setProperty('--cover-shift',orientation==='landscape'&&current===backIndex?pageWidth/2+'px':orientation==='landscape'&&current===0?-pageWidth/2+'px':'0px');
}
function manual(index){book.classList.add('manual-reader');pages.forEach((p,i)=>{p.hidden=i!==index});status(index)}
if(window.St?.PageFlip&&!reduced.matches){
 try{
   flip=new St.PageFlip(book,{width:265,height:journal?398:342,size:'stretch',minWidth:140,maxWidth:360,minHeight:journal?210:181,maxHeight:journal?540:465,showCover:true,usePortrait:true,maxShadowOpacity:.35,flippingTime:650,mobileScrollSupport:false,autoSize:true});
   flip.on('flip',event=>status(Number(event.data)));flip.on('changeOrientation',()=>status(flip.getCurrentPageIndex()));flip.on('changeState',event=>{busy=event.data!=='read';status(flip.getCurrentPageIndex())});
   flip.loadFromHTML(pages);status(0);if(previewMode){flip.turnToPage(1);status(flip.getCurrentPageIndex())}
 }catch(e){try{flip?.destroy()}catch{}flip=null;book.replaceChildren(...pages);manual(previewMode?1:0)}
}else manual(previewMode?1:0);
if(!flip)q('#help').textContent=journal?'Usa los botones o las flechas del teclado para hojear la selección.':'Usa los botones o las flechas del teclado. Una pequeña selección para ver aquí y colorear en papel.';
function turn(step){
 if(busy)return;
 if(flip){if(step>0)flip.flipNext('bottom');else flip.flipPrev('bottom')}
 else manual(manualTarget(current,step,sampleCount))
}
q('#prev').addEventListener('click',()=>turn(-1));q('#next').addEventListener('click',()=>turn(1));
book.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();if(!q('#next').disabled)turn(1)}if(e.key==='ArrowLeft'){e.preventDefault();if(!q('#prev').disabled)turn(-1)}});

window.addEventListener('resize',()=>{requestAnimationFrame(()=>status(flip?.getCurrentPageIndex?.()??current))});
