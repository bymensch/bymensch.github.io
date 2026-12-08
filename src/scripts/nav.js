// Header: mega menus (Services, Resources) on desktop, full menu on phones.
(()=>{
const yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
const nav=document.getElementById('nav');if(!nav)return;
const burger=nav.querySelector('.burger'),tabs=[...nav.querySelectorAll('.mt')];
const hover=matchMedia('(hover:hover) and (min-width:861px)');
let timer,hovered=0,cur=null,anim;
const RM=matchMedia('(prefers-reduced-motion: reduce)');
const DUR=220;
// Show menu `id` (or none). Opening and closing animate the panel height; switching
// between menus only crossfades them (CSS), because the panel height stays the same.
const show=id=>{
  tabs.forEach(t=>t.setAttribute('aria-expanded',String(t.getAttribute('aria-controls')===id)));
  if(id===cur)return;
  const was=cur;cur=id;
  nav.querySelectorAll('.mega').forEach(m=>m.classList.toggle('on',m.id===id));
  if(id&&was)return;
  const from=nav.offsetHeight;
  if(anim)anim.cancel();
  nav.classList.toggle('open',!!id);const to=nav.offsetHeight;
  if(RM.matches||from===to)return;
  // While closing, keep the panel open (its content fading out) until the height reaches `to`.
  if(!id)nav.classList.add('open');
  nav.style.overflow='hidden';
  const a=anim=nav.animate([{height:from+'px'},{height:to+'px'}],{duration:DUR,easing:'cubic-bezier(.2,.7,.2,1)'});
  a.onfinish=a.oncancel=()=>{nav.style.overflow='';if(anim===a)anim=null;if(!cur)nav.classList.remove('open')};
};
const closeAll=()=>{show(null);nav.classList.remove('mopen');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu')};
tabs.forEach(t=>{
  t.addEventListener('click',()=>{const open=t.getAttribute('aria-expanded')==='true';if(open&&Date.now()-hovered<600)return;show(open?null:t.getAttribute('aria-controls'))});
  t.addEventListener('mouseenter',()=>{if(hover.matches){clearTimeout(timer);if(t.getAttribute('aria-expanded')!=='true'){hovered=Date.now();show(t.getAttribute('aria-controls'))}}});
});
nav.addEventListener('mouseleave',()=>{if(hover.matches)timer=setTimeout(()=>show(null),120)});
nav.addEventListener('mouseenter',()=>clearTimeout(timer));
burger.addEventListener('click',()=>{const o=!nav.classList.contains('mopen');closeAll();if(o){nav.classList.add('mopen');burger.setAttribute('aria-expanded','true');burger.setAttribute('aria-label','Close menu')}});
nav.addEventListener('click',e=>{if(e.target.closest('.mega a,.menu a'))closeAll()});
document.addEventListener('click',e=>{if(!nav.contains(e.target))closeAll()});
// After a page change the header stays, so close any open menu.
document.addEventListener('astro:after-swap',closeAll);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const t=tabs.find(x=>x.getAttribute('aria-expanded')==='true');closeAll();t&&t.focus()}});
})();
