const one = selector=>document.querySelector(selector);
const menu=one('#menu'),nav=one('nav'),language=one('.language');
function toggleMenu(open){
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',event=>{
  if(!language.contains(event.target)) language.open=false;
  if(!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'){toggleMenu(false);language.open=false}
});
if(one('.hero')){
  const en=document.documentElement.lang==='en';
  const scenes=['serra','lago','lavanda'];
  let current=0;
  function scene(index){
    current=(index+scenes.length)%scenes.length;
    one('#scene').src='assets/'+scenes[current]+'.webp';
    one('#scene').style.objectPosition='center '+[28,24,22][current]+'%';
    one('.dots').replaceChildren(...scenes.map((_,i)=>{
      const dot=document.createElement('span');
      if(i===current)dot.className='current';
      return dot;
    }));
    one('.dots').setAttribute('aria-label',(current+1)+' / '+scenes.length);
  }
  one('#prev').onclick=()=>scene(current-1);
  one('#next').onclick=()=>scene(current+1);
  scene(0);
  const tabs=[...document.querySelectorAll('.tabs button')],panels=[...document.querySelectorAll('.panel')];
  const dialog=one('dialog');
  let slide=0;
  function display(index){
    slide=(index+tabs.length)%tabs.length;
    const source=panels[slide].querySelector('img');
    one('dialog img').src=source.src;
    one('dialog img').alt=source.alt;
    one('#caption').textContent=tabs[slide].textContent;
    one('#count').textContent=(slide+1)+' / '+tabs.length;
    if(!dialog.open)dialog.showModal();
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>tabs.forEach((item,j)=>{
      item.setAttribute('aria-pressed',String(i===j));
      panels[j].hidden=i!==j;
    });
    panels[i].querySelectorAll('button').forEach(b=>b.onclick=()=>display(i));
  });
  one('.watch').onclick=()=>display(0);
  one('#close').onclick=()=>dialog.close();
  one('#forward').onclick=()=>display(slide+1);
  one('#back').onclick=()=>display(slide-1);
  dialog.onkeydown=e=>{
    if(e.key==='ArrowLeft')display(slide-1);
    if(e.key==='ArrowRight')display(slide+1);
  };
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
  one('#copy').onclick=async()=>{
    try{
      await navigator.clipboard.writeText('brave://extensions');
      one('#copied').textContent=en?'Copied!':'Copiado!';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(one('code'));
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      one('#copied').textContent=en?'Copy the selected text.':'Copie o texto selecionado.';
    }
  };
  document.querySelectorAll('.download').forEach(link=>link.addEventListener('click',()=>{
    one('#instalar').scrollIntoView();
  }));
}
