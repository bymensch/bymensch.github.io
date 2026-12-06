// bymensch site script. Services, audiences and form topics are defined in the data below.
(()=>{
const EMAIL='bymensch@proton.me';
const $=id=>document.getElementById(id);
const aud=[['all','Everyone'],['s','Startups'],['g','Growing companies'],['c','Enterprises'],['p','Public & impact']];
const P=[
  {c:'b',k:'Build',pr:{all:'Frontier AI products, made for everyday use on your own systems.',s:'Get an AI-native product into users’ hands, fast.',g:'AI systems that let a lean team work like a much bigger one.',c:'AI systems that run real parts of your business, not demos.',p:'AI-powered services for citizens and communities that are safe, fair and trusted.'},s:[
    {n:'Frontier AI systems',l:'AI that runs part of your business, not a demo.',a:'sgcp',nw:1,d:'Production-grade products built on the newest models: copilots, multi-agent systems, AI that reasons over your data. Built on your systems and data, with evaluation and guardrails from day one.',g:['A system live with real users','Quality tests, guardrails and monitoring','Your team trained to own and extend it'],t:'8–16 weeks'},
    {n:'10-day AI prototype',l:'See it working on your data before you fund it.',a:'sgcp',d:'A fixed sprint that turns one idea into a working AI prototype on your real data, tested with real users on day ten.',g:['A working prototype, not slides','User feedback from day ten','A build-or-kill recommendation with costs'],t:'10 days'},
    {n:'Zero-to-one product',l:'From napkin sketch to paying users.',a:'sgcp',d:'We lead the whole journey to a first version with AI at the core: scope, design, build and launch, with the few metrics that tell you what’s next.',g:['MVP live with real users','Launch metrics and learning plan','Roadmap for the next version'],t:'8–12 weeks'},
    {n:'Product & experience design',l:'Products people understand in seconds.',a:'sgcp',d:'Research-led UX and UI for AI products, where trust, clarity and control matter more than ever.',g:['User research and flows','Clickable prototype','Design system ready for build'],t:'2–6 weeks'}]},
  {c:'o',k:'Innovate',pr:{all:'Spot the opportunities AI opens up, and turn the best into business.',s:'Find the model that turns your product into a business.',g:'Find your next growth engine before your competitors do.',c:'Spot what AI changes in your market, and launch ventures before others do.',p:'See where your sector is heading and which services to reinvent first.'},s:[
    {n:'AI value scan',l:'The three AI opportunities worth your next budget.',a:'sgcp',d:'A short, sharp scan of your market, customers and operations to find where AI opens new revenue, cuts real cost or threatens your position, with a business case for each opportunity. Also run across portfolios for investors.',g:['Map of AI opportunities and threats in your sector','Top three opportunities, ranked','Business case and first experiment for each'],t:'2–3 weeks'},
    {n:'Venture building',l:'New businesses, built like startups, inside your organization.',a:'cp',d:'From opportunity to launched venture: we validate, design and build new AI-native businesses or public services with a dedicated team and startup speed.',g:['Validated venture concept','Launched first version','Investment case for the next stage'],t:'3–9 months'},
    {n:'Business model design',l:'Who pays, why, and how it grows.',a:'sgc',d:'Pricing, revenue model and unit economics for AI products, where costs and value behave differently from classic software.',g:['Value proposition and pricing','Revenue model and unit economics','One-page business case'],t:'2–4 weeks'},
    {n:'Future scenarios',l:'What your sector looks like in 2030, and what to do on Monday.',a:'gcp',d:'Strategic foresight with your leadership: plausible futures shaped by AI, regulation and behaviour, turned into a short list of no-regret moves.',g:['Three to four future scenarios','Signals to watch','A 90-day action plan'],t:'3–6 weeks'}]},
  {c:'w',k:'Collaborate',pr:{all:'Programs that get people building with AI, together.',s:'Pitch, partner and grow with the right people around you.',g:'Get your whole team building with AI, fast.',c:'Hackathons and bootcamps that end in pilots, not photos.',p:'Open challenges, incubators and donor programs that turn real problems into pilots.'},s:[
    {n:'AI fluency bootcamp',l:'Your team, building with AI by Friday.',a:'sgcp',d:'A hands-on bootcamp where every participant builds a real AI tool for their own work. No theory decks, just shipped tools and new habits.',g:['A working AI tool per participant','Team playbook and prompt library','Follow-up clinic after 30 days'],t:'1–5 days'},
    {n:'Hackathons with a pilot promise',l:'Every winning team leaves with an owner and a budget.',a:'sgcp',d:'We design the challenge with problem owners, run the event end to end and stay on until the best ideas start as funded pilots.',g:['Challenge framed with owners and data','Event run on site or online','Winning ideas matched to pilots'],t:'6–10 weeks'},
    {n:'Incubators & accelerators',l:'Programs with a thesis and a demo day that leads somewhere.',a:'sgcp',d:'Program design and delivery for enterprises, cities, donors, investors and innovation hubs, or a seat in one for startups: selection, coaching, partners and demo day.',g:['Program design and curriculum','Hands-on founder coaching','Demo day and partner matching'],t:'3–6 months'},
    {n:'Pitch lab',l:'Three minutes that get a yes.',a:'sgcp',d:'Founders, intrapreneurs and public teams learn to tell a story investors, boards and juries remember, then rehearse it until it’s effortless.',g:['Story and deck','Rehearsals with direct feedback','Pitch day with an outside jury'],t:'1 day to 4 weeks'}]}
];
let A='all';
$('seg').innerHTML=aud.map(([k,l])=>`<button type="button" data-a="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
$('map').innerHTML=P.map((p,pi)=>`<article class="col ${p.c}"><span class="k">${p.k}</span><p class="pr" id="pr${pi}">${p.pr.all}</p>${p.s.map((s,si)=>`<div class="item" data-a="${s.a}"><button type="button" aria-expanded="false" aria-controls="d${pi}${si}"><span class="nm"><b>${s.n}${s.nw?'<span class="badge">Flagship</span>':''}</b><small>${s.l}</small></span><i aria-hidden="true">+</i></button><div class="det" id="d${pi}${si}"><p>${s.d}</p><p class="wa">You walk away with</p><ul>${s.g.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>${s.t}</b> · <a href="#contact" data-t="${s.n}">Ask about this</a></p></div></div>`).join('')}</article>`).join('');
const setA=a=>{
  A=a;
  document.querySelectorAll('#seg button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.a===a)));
  document.querySelectorAll('.item').forEach(it=>it.classList.toggle('dim',a!=='all'&&!it.dataset.a.includes(a)));
  P.forEach((p,i)=>{const e=$('pr'+i);e.textContent=p.pr[a];e.classList.remove('swap');void e.offsetWidth;e.classList.add('swap')});
};
$('seg').addEventListener('click',e=>{const b=e.target.closest('button');if(b)setA(b.dataset.a)});
$('map').addEventListener('click',e=>{
  const b=e.target.closest('.item>button');if(!b)return;
  const it=b.parentElement,open=!it.classList.contains('open');
  it.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open));
});

const topics=['Frontier AI systems','AI prototype','Product & design','AI value scan','Ventures & business models','Future scenarios','Bootcamps & training','Hackathons & incubators','Pitch lab'];
const tmap={'Frontier AI systems':0,'10-day AI prototype':1,'Zero-to-one product':2,'Product & experience design':2,'AI value scan':3,'Venture building':4,'Business model design':4,'Future scenarios':5,'AI fluency bootcamp':6,'Hackathons with a pilot promise':7,'Incubators & accelerators':7,'Pitch lab':8};
$('topics').innerHTML=topics.map((t,i)=>`<input type="checkbox" id="t${i}" value="${t}"><label for="t${i}">${t}</label>`).join('');
document.addEventListener('click',e=>{const a=e.target.closest('[data-t]');if(!a)return;const i=tmap[a.dataset.t];if(i!=null)$('t'+i).checked=true;$('f-msg').placeholder=`About ${a.dataset.t}: the goal, timing and your organization`});
$('yr').textContent=new Date().getFullYear();

const form=$('form');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const v=id=>$(id).value.trim();
  const name=v('f-name'),email=v('f-email'),msg=v('f-msg');
  if(!name||!msg||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){$('err').textContent='Please add your name, a valid email and a few words.';return}
  $('err').textContent='';
  const picks=[...document.querySelectorAll('#topics input:checked')].map(x=>x.value).join(', ')||'Not sure yet';
  const endpoint=form.dataset.endpoint;
  const ok=$('ok'),btn=form.querySelector('button[type=submit]');
  if(endpoint){
    btn.disabled=true;btn.textContent='Sending…';
    try{
      const r=await fetch(endpoint,{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json'},body:JSON.stringify({name,email,message:msg,interested_in:picks,_subject:'Website enquiry from '+name})});
      if(!r.ok)throw new Error(r.status);
      form.reset();ok.textContent=`Thanks, ${name}. Your message is on its way, and you’ll hear back within two working days.`;
    }catch(_){ok.textContent=`Sorry, something went wrong. Please email ${EMAIL} directly.`}
    ok.classList.add('on');btn.disabled=false;btn.textContent='Send';
    return;
  }
  const body=`${msg}\n\nName: ${name}\nEmail: ${email}\nInterested in: ${picks}`;
  ok.textContent=`Your email app should open with the message ready. If it doesn't, write to ${EMAIL}.`;
  ok.classList.add('on');
  location.href=`mailto:${EMAIL}?subject=${encodeURIComponent('Hello from '+name)}&body=${encodeURIComponent(body)}`;
});
})();
