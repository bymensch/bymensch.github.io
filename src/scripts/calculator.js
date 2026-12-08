// AI time-savings calculator. Runs on /ai-time-calculator/.
(()=>{
const $=id=>document.getElementById(id);
const WEEKS=46,FTE=1650,EMAIL='bymensch@proton.me';
let cur='€';
// Rates per 1 EUR. Fallback values, replaced by today's European Central Bank rates when available.
const FX={'€':1,'$':1.16,'£':0.87};let fxDate='';
const q=new URLSearchParams(location.search);
for(const k of ['ppl','hrs','share','rate'])if(q.has(k)){const v=+q.get(k),el=$(k);if(v>=+el.min&&v<=+el.max)el.value=v}
if(['€','$','£'].includes(q.get('cur')))cur=q.get('cur');
const n=(x,d=0)=>x.toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const money=x=>cur+(x>=1e6?n(x/1e6,1)+'M':x>=1e4?n(Math.round(x/1e3))+'k':n(Math.round(x)));
function calc(){
  document.querySelectorAll('input[type=range]').forEach(r=>r.style.setProperty('--p',(r.value-r.min)/(r.max-r.min)*100+'%'));
  const ppl=+$('ppl').value,hrs=+$('hrs').value,share=+$('share').value/100,rate=+$('rate').value;
  $('o-ppl').textContent=n(ppl);$('o-hrs').textContent=n(hrs,hrs%1?1:0)+' h';$('o-share').textContent=Math.round(share*100)+'%';$('o-rate').textContent=cur+n(rate);
  const week=ppl*hrs*share,year=week*WEEKS,val=year*rate;
  $('r-hours').textContent=n(Math.round(year));
  $('r-money').textContent=money(val);
  $('r-fte').textContent=n(year/FTE,1);
  $('r-week').textContent=n(week,week<10&&week%1?1:0);
  $('r-month').textContent=money(val/12);
  document.querySelectorAll('.cur button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===cur));
  const body=`Hi Bohdan,\n\nI used the AI time-savings calculator on your site. Our numbers:\n\n- ${n(ppl)} people do this task\n- about ${n(hrs,hrs%1?1:0)} hours each per week\n- AI could take over about ${Math.round(share*100)}%\n- hourly cost about ${cur}${n(rate)}\n\nThat comes to roughly ${n(Math.round(year))} hours and ${money(val)} a year.\n\nThe process is:\n\n\nOrganization:\n\nThanks,\n`;
  $('send').href=`mailto:${EMAIL}?subject=${encodeURIComponent('AI time-savings: '+n(Math.round(year))+' hours a year')}&body=${encodeURIComponent(body)}`;
  return {ppl,hrs,share:Math.round(share*100),rate};
}
document.querySelectorAll('input[type=range]').forEach(i=>i.addEventListener('input',calc));
let eur=+$('rate').value/FX[cur];
$('rate').addEventListener('input',()=>{eur=+$('rate').value/FX[cur]});
const fxNote=()=>{$('fx').textContent=cur==='€'?'':`€1 = ${cur}${FX[cur].toFixed(2)} (${fxDate?'today’s ECB rate':'approximate rate'})`};
document.querySelectorAll('.cur button').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.c===cur)return;cur=b.dataset.c;
  $('rate').value=Math.round(eur*FX[cur]);fxNote();calc();
}));
fetch('https://api.frankfurter.dev/v1/latest?base=EUR&symbols=USD,GBP').then(r=>r.ok?r.json():Promise.reject()).then(d=>{
  if(!(d.rates&&d.rates.USD&&d.rates.GBP))return;
  FX['$']=d.rates.USD;FX['£']=d.rates.GBP;fxDate=d.date;
  eur=+$('rate').value/FX[cur];fxNote();
}).catch(()=>{});
fxNote();
$('share-link').addEventListener('click',async()=>{
  const v=calc(),u=new URL(location.href.split('?')[0]);
  Object.entries(v).forEach(([k,x])=>u.searchParams.set(k,x));u.searchParams.set('cur',cur);
  const b=$('share-link');
  try{await navigator.clipboard.writeText(u.toString());b.innerHTML='Link copied <i class="ic ic-check" aria-hidden="true"></i>'}catch(_){history.replaceState(null,'',u);b.textContent='Link is in the address bar'}
  setTimeout(()=>{b.textContent='Copy link to these numbers'},2500);
});
calc();
})();
