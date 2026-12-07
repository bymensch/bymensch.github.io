// Homepage behaviour: audience switch, service accordion, recommendations carousel, contact.
// Content is rendered at build time from src/data/site.js; this script only adds interaction.
(()=>{
const EMAIL='bymensch@proton.me';
const $=id=>document.getElementById(id);
const D=JSON.parse($('home-data').textContent);
const P=D.pr.map(pr=>({pr})),tmap=D.tmap;

let A='all';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const setA=a=>{
  A=a;
  document.querySelectorAll('#seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a===a)));
  // Services that don't fit this audience are dimmed, closed and locked.
  document.querySelectorAll('.item').forEach(it=>{
    const off=a!=='all'&&!it.dataset.a.includes(a),b=it.querySelector('button');
    it.classList.toggle('dim',off);b.disabled=off;
    if(off){it.classList.remove('open');b.setAttribute('aria-expanded','false')}
  });
  // Old line fades out, new line fades in.
  P.forEach((p,i)=>{const e=$('pr'+i);clearTimeout(e._t);if(e.textContent===p.pr[a]){e.classList.remove('out');return}e.classList.add('out');e._t=setTimeout(()=>{e.textContent=p.pr[a];e.classList.remove('out')},RM?0:180)});
};
$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setA(b.dataset.a)});
// Open a service from a menu link (/#svc-pillar-service)
const openSvc=()=>{
  const m=location.hash.match(/^#svc-(\d)-(\d)$/);if(!m)return;
  const it=$(`svc-${m[1]}-${m[2]}`);if(!it)return;
  setA('all');it.classList.add('open');it.querySelector('button').setAttribute('aria-expanded','true');
  requestAnimationFrame(()=>it.scrollIntoView({block:'center'}));
};
addEventListener('hashchange',openSvc);openSvc();
$('map').addEventListener('click',e=>{
  const b=e.target.closest('.item>button');if(!b||b.disabled)return;
  const it=b.parentElement,open=!it.classList.contains('open');
  it.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open));
});

const vrow=$('vrow');
const vstep=d=>{const c=vrow.querySelector('.vc');vrow.scrollBy({left:d*((c?c.offsetWidth:400)+12),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})};
$('vprev').addEventListener('click',()=>vstep(-1));
$('vnext').addEventListener('click',()=>vstep(1));
vrow.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();vstep(1)}if(e.key==='ArrowLeft'){e.preventDefault();vstep(-1)}});

document.addEventListener('click',e=>{const a=e.target.closest('[data-t]');if(!a)return;const i=tmap[a.dataset.t];if(i!=null){$('t'+i).checked=true;mailto()}});

// Contact: no form, no third-party service. "Email us" opens the visitor's email app with a template.
function mailto(){
  const picks=[...document.querySelectorAll('#topics input:checked')].map(x=>x.value);
  const subject='Hello bymensch'+(picks.length?': '+picks.join(', '):'');
  const body=`Hi Bohdan,\n\n${picks.length?'I’m interested in: '+picks.join(', ')+'\n\n':''}What we want to move:\n\n\nOrganization:\nTiming:\n\nThanks,\n`;
  $('mailbtn').href=`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
$('topics').addEventListener('change',mailto);mailto();
$('copybtn').addEventListener('click',async()=>{
  const b=$('copybtn'),h=$('hint');
  try{await navigator.clipboard.writeText(EMAIL);b.classList.add('done');h.textContent='Copied. Paste it into any email app.'}
  catch(_){const r=document.createRange();r.selectNodeContents(b.querySelector('span'));const sel=getSelection();sel.removeAllRanges();sel.addRange(r);h.textContent='Press Ctrl+C or ⌘C to copy.'}
  clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.remove('done');h.textContent='Click the address to copy it.'},2500);
});
})();
