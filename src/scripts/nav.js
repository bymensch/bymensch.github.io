// Header: mega menus (Services, Resources) on desktop, full menu on phones.
(()=>{
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
const nav=document.getElementById('nav');if(!nav)return;
const burger=nav.querySelector('.burger'),tabs=[...nav.querySelectorAll('.mt')];
const hover=matchMedia('(hover:hover) and (min-width:861px)');
let timer,hovered=0,cur=null,fade;
const RM=matchMedia('(prefers-reduced-motion: reduce)');
// Open menu id (or none). The open menu fades out first, then the next one fades in.
const show=id=>{
  tabs.forEach(t=>t.setAttribute('aria-expanded',String(t.getAttribute('aria-controls')===id)));
  if(id===cur)return;
  const prev=cur&&document.getElementById(cur);cur=id;clearTimeout(fade);
  const swap=()=>{nav.querySelectorAll('.mega').forEach(m=>m.classList.remove('on','off'));if(id)document.getElementById(id).classList.add('on');nav.classList.toggle('open',!!id)};
  if(prev&&prev.classList.contains('on')&&!RM.matches){prev.classList.add('off');fade=setTimeout(swap,140)}else swap();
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
