// Header: mega menus (Services, Resources) on desktop, full menu on phones.
(()=>{
const nav=document.getElementById('nav');if(!nav)return;
const burger=nav.querySelector('.burger'),tabs=[...nav.querySelectorAll('.mt')];
const hover=matchMedia('(hover:hover) and (min-width:861px)');
let timer,hovered=0;
const show=id=>{
  tabs.forEach(t=>{const on=t.getAttribute('aria-controls')===id;t.setAttribute('aria-expanded',String(on));document.getElementById(t.getAttribute('aria-controls')).classList.toggle('on',on)});
  nav.classList.toggle('open',!!id);
};
const closeAll=()=>{show(null);nav.classList.remove('mopen');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu')};
tabs.forEach(t=>{
  t.addEventListener('click',()=>{const open=t.getAttribute('aria-expanded')==='true';if(open&&Date.now()-hovered<600)return;show(open?null:t.getAttribute('aria-controls'))});
  t.addEventListener('mouseenter',()=>{if(hover.matches){clearTimeout(timer);if(t.getAttribute('aria-expanded')!=='true'){hovered=Date.now();show(t.getAttribute('aria-controls'))}}});
});
nav.addEventListener('mouseleave',()=>{if(hover.matches)timer=setTimeout(()=>show(null),180)});
nav.addEventListener('mouseenter',()=>clearTimeout(timer));
burger.addEventListener('click',()=>{const o=!nav.classList.contains('mopen');closeAll();if(o){nav.classList.add('mopen');burger.setAttribute('aria-expanded','true');burger.setAttribute('aria-label','Close menu')}});
nav.addEventListener('click',e=>{if(e.target.closest('.mega a,.menu a'))closeAll()});
document.addEventListener('click',e=>{if(!nav.contains(e.target))closeAll()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const t=tabs.find(x=>x.getAttribute('aria-expanded')==='true');closeAll();t&&t.focus()}});
})();
