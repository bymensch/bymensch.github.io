// Homepage behaviour: recommendations carousel and contact.
// Content is rendered at build time from src/data/site.js; this script only adds interaction.
// Pages change without a reload, so it runs on the first load and every time the homepage is shown.
const EMAIL='bymensch@proton.me';
const $=id=>document.getElementById(id);
const boot=()=>{
const vrow=$('vrow');if(!vrow||vrow.dataset.on)return;vrow.dataset.on='1';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

// All cards share the height of the tallest closed card; an opened card grows on its own.
const sizeCards=()=>{vrow.style.removeProperty('--vc-h');const open=[...vrow.querySelectorAll('details[open]')];open.forEach(d=>d.open=false);
  const h=Math.max(...[...vrow.querySelectorAll('.vc')].map(c=>c.offsetHeight));open.forEach(d=>d.open=true);vrow.style.setProperty('--vc-h',h+'px')};
sizeCards();addEventListener('resize',sizeCards);document.addEventListener('astro:before-swap',()=>removeEventListener('resize',sizeCards),{once:true});document.fonts&&document.fonts.ready.then(sizeCards);
// "Read the full recommendation" opens and closes smoothly.
vrow.addEventListener('click',e=>{
  const sm=e.target.closest('.vc summary');if(!sm)return;
  const d=sm.parentElement,body=d.querySelector('.vfull');
  if(RM){return}
  e.preventDefault();if(d._a)d._a.cancel();
  const opening=!d.open;
  if(opening)d.open=true;
  const full=body.scrollHeight;
  d._a=body.animate([{height:(opening?0:full)+'px',opacity:opening?0:1},{height:(opening?full:0)+'px',opacity:opening?1:0}],{duration:300,easing:'cubic-bezier(.2,.7,.2,1)'});
  d._a.onfinish=()=>{if(!opening)d.open=false;d._a=null};
});
const vstep=d=>{const c=vrow.querySelector('.vc');vrow.scrollBy({left:d*((c?c.offsetWidth:400)+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
$('vprev').addEventListener('click',()=>vstep(-1));
$('vnext').addEventListener('click',()=>vstep(1));
vrow.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();vstep(1)}if(e.key==='ArrowLeft'){e.preventDefault();vstep(-1)}});

// Contact: no form, no third-party service. "Email me" opens the visitor's email app with a template.
function mailto(){
  const picks=[...document.querySelectorAll('#topics input:checked')].map(x=>x.value);
  const subject='Hello bymensch'+(picks.length?': '+picks.join(', '):'');
  const body=`Hi Bohdan,\n\n${picks.length?'I’m interested in: '+picks.join(', ')+'\n\n':''}What we want to move:\n\n\nOrganization:\nTiming:\n\nThanks,\n`;
  $('mailbtn').href=`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
// Services open as workspace tabs start ticked (see src/components/Tabs.astro).
(window.bmOpenTabs||[]).forEach(n=>{const i=[...document.querySelectorAll('#topics input')].find(x=>x.value===n);if(i)i.checked=true});
$('topics').addEventListener('change',mailto);mailto();
$('copybtn').addEventListener('click',async()=>{
  const b=$('copybtn'),h=$('hint');
  try{await navigator.clipboard.writeText(EMAIL);b.classList.add('done');h.classList.add('sr');h.textContent='Copied.'}
  catch(_){const r=document.createRange();r.selectNodeContents(b.querySelector('span'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);h.classList.remove('sr');h.textContent='Press Ctrl+C or ⌘C to copy.'}
  clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('done');h.classList.remove('sr');h.textContent=''},2500);
});
};
boot();document.addEventListener('astro:page-load',boot);
