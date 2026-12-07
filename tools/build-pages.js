// Builds the pillar pages (/build/, /innovate/, /collaborate/) and one page per service
// from the service data in assets/js/main.js plus the extra copy below.
// Run from the repository root:  node tools/build-pages.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const main = read('assets/js/main.js');
const P = eval(main.match(/const P=(\[[\s\S]*?\n\]);/)[1]);
const home = read('index.html');
const HEADER = home.match(/<header>[\s\S]*?<\/header>/)[0];
const FOOTER = home.match(/<footer[\s\S]*?<\/footer>/)[0];
const V = (home.match(/style\.css\?v=(\d+)/) || [, '1'])[1];
const EMAIL = 'bymensch@proton.me';

const PILLAR = { b: { slug: 'build', color: 'var(--blue)' }, o: { slug: 'innovate', color: 'var(--orange)' }, w: { slug: 'collaborate', color: '#fff' } };
const AUD = { s: 'Startups', g: 'Growing companies', c: 'Enterprises', p: 'Public & impact' };
const PILLAR_INTRO = {
  b: 'We design and build AI products and systems that people rely on every day, on your systems and with your data. You own everything we make.',
  o: 'We help you see where AI changes your market, decide which bets are worth your budget, and turn the best ones into new business.',
  w: 'Programs that bring people together to learn, build and pitch, designed so the best ideas keep going after the event ends.'
};

// Extra copy per service: why it matters, how it runs, when it's a good fit.
const X = {
  'Frontier AI systems': {
    slug: 'frontier-ai-systems',
    why: 'Most AI projects stall between a promising demo and something people rely on. The gap is rarely the model. It’s data access, quality checks, security, and whether the people who use it trust it.',
    steps: [['Pick the job', 'One process or product where AI can carry real work, with a clear owner and a number to move.'], ['Build on your stack', 'We build on your systems and data, with evaluation sets and guardrails from the first week.'], ['Go live with real users', 'A first group uses it in their daily work while we measure quality, cost and adoption.'], ['Hand over', 'Your team gets the code, the tests and the training to run and extend it.']],
    fit: ['You have a process or product where AI could do real work, not just answer questions', 'You want it running on your own systems and data', 'You need someone to own quality, safety and adoption, not just the build']
  },
  '10-day AI prototype': {
    slug: '10-day-ai-prototype',
    why: 'Budgets get spent debating AI ideas on slides. Ten days on your real data tells you more than ten meetings.',
    steps: [['Days 1–2: Frame', 'We agree on the one question the prototype must answer and get access to a sample of real data.'], ['Days 3–8: Build', 'We build in daily cycles and show progress every afternoon.'], ['Day 9: Test', 'Real users try it, and we watch what works and what doesn’t.'], ['Day 10: Decide', 'Demo to decision-makers, with a build-or-kill recommendation and costs.']],
    fit: ['You have one idea and want proof before funding it', 'You can share a sample of real data', 'A decision-maker can join the day-ten demo']
  },
  'Zero-to-one product': {
    slug: 'zero-to-one-product',
    why: 'The first version decides whether a product ever gets a second one. Too much scope and it never ships. Too little and nobody cares.',
    steps: [['Sharpen the bet', 'Who it’s for, the one problem it solves, and the metric that proves it.'], ['Design the smallest real thing', 'Flows and a prototype tested with users before production code.'], ['Build and launch', 'Weekly releases, a launch plan and the first users in.'], ['Learn and plan', 'A metrics review and a roadmap for version two.']],
    fit: ['You have a validated problem and no product yet', 'You want AI at the core, not bolted on later', 'You want a partner who stays through launch']
  },
  'Product & experience design': {
    slug: 'product-experience-design',
    why: 'AI products fail quietly when people don’t understand what the system did, why it did it, or how to correct it. Good design is how trust gets built.',
    steps: [['Research', 'Interviews and observation with the people who will use it.'], ['Flows', 'The key journeys, including what happens when the AI is unsure or wrong.'], ['Prototype', 'A clickable prototype tested with real users.'], ['Design system', 'Components and guidelines your developers can build from.']],
    fit: ['You’re building or fixing a product with AI in it', 'Users are confused, don’t trust it, or don’t come back', 'Your developers need designs they can build without guessing']
  },
  'AI value scan': {
    slug: 'ai-value-scan',
    why: 'Every vendor has an AI pitch. Few organizations have a clear view of where AI changes their own economics, and where it threatens them.',
    steps: [['Listen', 'Interviews with leadership, customers and the teams doing the work.'], ['Map', 'Opportunities and threats across your market, customers and operations.'], ['Rank', 'The top three, scored on value, feasibility and risk.'], ['Make it actionable', 'A business case and a first experiment for each.']],
    fit: ['You’re getting AI proposals and need to know which ones matter', 'Leadership wants a clear AI agenda, not a hype deck', 'You’re an investor who wants a view across a portfolio']
  },
  'Venture building': {
    slug: 'venture-building',
    why: 'Large organizations have the customers, data and brand a startup would envy, but new ventures get slowed by the same processes that protect the core business.',
    steps: [['Find the opportunity', 'Choose the space with leadership, using your assets as the unfair advantage.'], ['Validate', 'Customer interviews, prototypes and early commitments before big spend.'], ['Build', 'A dedicated team ships a first version at startup speed.'], ['Decide the next stage', 'Traction data and an investment case: scale, spin out or stop.']],
    fit: ['You’re an enterprise or public organization with an opportunity outside the core', 'You want startup speed without losing your assets', 'You need a stage-gated case leadership can fund']
  },
  'Business model design': {
    slug: 'business-model-design',
    why: 'AI products don’t price like classic software. Every use has a cost, and the value often shows up in someone else’s budget.',
    steps: [['Value', 'Who gains what, and how much it’s worth to them.'], ['Pricing', 'Models tested in real customer conversations.'], ['Unit economics', 'Model costs, margins and how they change as you grow.'], ['Business case', 'One page that leadership or investors can say yes to.']],
    fit: ['You have a product or prototype but no clear way to charge for it', 'Your AI costs grow with usage and margins are unclear', 'You’re preparing for an investment or budget decision']
  },
  'Future scenarios': {
    slug: 'future-scenarios',
    why: 'Plans built on one expected future break the first time the future does something else. AI, regulation and customer behaviour are all moving at once.',
    steps: [['Scan', 'The signals and drivers that matter for your sector.'], ['Build scenarios', 'Three to four plausible futures, developed with your leadership.'], ['Stress-test', 'How today’s strategy holds up in each of them.'], ['Act', 'No-regret moves and a 90-day plan.']],
    fit: ['Leadership needs to plan for a sector that’s shifting', 'You’re setting a three-to-five-year strategy', 'You want foresight that ends in decisions, not a report']
  },
  'AI fluency bootcamp': {
    slug: 'ai-fluency-bootcamp',
    why: 'Most teams have AI tools and few use them well. Training on theory doesn’t change habits. Building something for your own work does.',
    steps: [['Before', 'Each participant brings one task from their own work.'], ['Learn by building', 'Short demos, then hands-on building with coaching.'], ['Show and share', 'Everyone demos their tool, and the best become team standards.'], ['30 days later', 'A follow-up clinic to fix what broke and spread what worked.']],
    fit: ['Your team has AI tools but uses them for little more than search', 'You want new habits, not a certificate', 'Groups of 8 to 60 people, in any function']
  },
  'Hackathons with a pilot promise': {
    slug: 'hackathons',
    why: 'Most hackathons end with a photo and a slide deck. Ideas die because nobody owned the problem, the data, or the budget to continue.',
    steps: [['Frame', 'Challenges set with problem owners who commit to a pilot if the idea works.'], ['Prepare', 'Data, mentors and jury lined up before day one.'], ['Run', 'On site or online, end to end.'], ['Follow through', 'Winning teams matched with an owner, a budget and a pilot plan.']],
    fit: ['You want ideas from employees, students or startups to reach production', 'You can commit owners and a pilot budget up front', 'Corporates, cities, universities and donors']
  },
  'Incubators & accelerators': {
    slug: 'incubators-accelerators',
    why: 'Programs often measure success in applications and demo-day applause. The ones that matter have a clear thesis and partners ready to act.',
    steps: [['Thesis', 'What the program is for, and which startups or teams it fits.'], ['Selection', 'Sourcing and selecting the right cohort.'], ['Coaching', 'Hands-on founder support, workshops and expert sessions.'], ['Demo day', 'Pitches to partners and investors who came ready to decide.']],
    fit: ['You run or want to launch a program: corporate, city, donor, investor or hub', 'You’re a startup looking for the right program and coaching', 'You want measurable outcomes, not just events']
  },
  'Pitch lab': {
    slug: 'pitch-lab',
    why: 'Good ideas lose to clearer stories every day. Investors, boards and juries decide in minutes.',
    steps: [['Story', 'Find the one thing your audience must remember.'], ['Deck', 'Slides that support the story, not the other way round.'], ['Rehearse', 'Rounds of practice with direct, honest feedback.'], ['Pitch day', 'A full run in front of an outside jury.']],
    fit: ['You have a pitch, board meeting or demo day coming up', 'Founders, intrapreneurs and public teams', 'One person or a whole cohort']
  }
};

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (p, s) => `/${PILLAR[p.c].slug}/${s ? X[s.n].slug + '/' : ''}`;
const mail = name => `mailto:${EMAIL}?subject=${encodeURIComponent('Hello bymensch: ' + name)}&body=${encodeURIComponent(`Hi Bohdan,\n\nI'd like to talk about ${name}.\n\nWhat we want to move:\n\n\nOrganization:\nTiming:\n\nThanks,\n`)}`;

function page({ title, desc, canonical, body, theme }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://bymensch.xyz${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="bymensch studio">
<meta property="og:url" content="https://bymensch.xyz${canonical}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://bymensch.xyz/assets/img/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/css/style.css?v=${V}">
</head>
<body class="t-${theme}">
${HEADER}

<main>
${body}
</main>

${FOOTER}
<script>document.getElementById('yr').textContent=new Date().getFullYear()</script>
<script src="/assets/js/nav.js?v=${V}" defer></script>
</body>
</html>
`;
}

const ctaBand = (h, name) => `<section class="band" style="padding-top:0">
  <div class="wrap">
    <div class="pcta">
      <div><h2>${h}</h2><p>Free 30-minute call. You tell us where things are stuck, we tell you honestly what we’d do.</p></div>
      <div class="ctas"><a class="pill p-white" href="${esc(mail(name))}">Email us about this</a><a class="pill p-ghost" href="/#contact">Other ways to reach us</a></div>
    </div>
  </div>
</section>`;

const written = [];
function write(rel, html) {
  const f = path.join(ROOT, rel, 'index.html');
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
  written.push('/' + rel + '/');
}

for (const p of P) {
  const ps = PILLAR[p.c].slug;
  // Pillar page
  write(ps, page({
    theme: p.c,
    title: `${p.k} | bymensch studio`,
    desc: `${p.pr.all} ${PILLAR_INTRO[p.c]}`,
    canonical: `/${ps}/`,
    body: `<section class="band hero ${p.c}">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/#services">Services</a><span>/</span>${p.k}</nav>
    <span class="pk" style="--pc:${PILLAR[p.c].color}">${p.k}</span>
    <h1>${esc(p.pr.all)}</h1>
    <p class="lead" style="margin-top:20px">${PILLAR_INTRO[p.c]}</p>
  </div>
</section>

<section class="band" style="padding-top:0">
  <div class="wrap">
    <div class="pcards">
${p.s.map(s => `      <a class="pcard" href="${url(p, s)}">${s.nw ? '<span class="badge">Flagship</span>' : ''}<b>${esc(s.n)}</b><span>${esc(s.l)}</span><small>${esc(s.t)}</small><em>Learn more <i class="ic ic-r" aria-hidden="true"></i></em></a>`).join('\n')}
    </div>
  </div>
</section>

<section class="band" style="padding-top:0">
  <div class="wrap">
    <span class="eyebrow2">What it means for you</span>
    <div class="paud">
${Object.entries(AUD).map(([k, l]) => `      <div><b>${l}</b><p>${esc(p.pr[k])}</p></div>`).join('\n')}
    </div>
  </div>
</section>

${ctaBand(`Not sure which ${p.k.toLowerCase()} service fits?`, p.k)}`
  }));

  // Service pages
  for (const s of p.s) {
    const x = X[s.n];
    if (!x) throw new Error('No extra copy for ' + s.n);
    const others = p.s.filter(o => o !== s);
    write(`${ps}/${x.slug}`, page({
      theme: p.c,
      title: `${s.n} | bymensch studio`,
      desc: `${s.l} ${s.d}`,
      canonical: url(p, s),
      body: `<section class="band hero">
  <div class="wrap">
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/#services">Services</a><span>/</span><a href="/${ps}/">${p.k}</a><span>/</span>${esc(s.n)}</nav>
    <span class="pk" style="--pc:${PILLAR[p.c].color}">${p.k}${s.nw ? ' · Flagship' : ''}</span>
    <h1>${esc(s.n)}</h1>
    <p class="slead">${esc(s.l)}</p>
    <p class="lead" style="margin-top:14px">${esc(s.d)}</p>
    <div class="meta"><span><b>Timing</b>${esc(s.t)}</span><span><b>For</b>${[...s.a].map(k => AUD[k]).join(' · ')}</span></div>
    <div class="ctas"><a class="pill p-white" href="${esc(mail(s.n))}">Talk about this</a><a class="pill p-ghost" href="#how-it-runs">How it runs <i class="ic ic-d" aria-hidden="true"></i></a></div>
  </div>
</section>

<section class="band" style="padding-top:0">
  <div class="wrap two">
    <div><span class="eyebrow2">Why it matters</span><p class="why">${esc(x.why)}</p></div>
    <div class="get ${p.c}"><span class="eyebrow2">You walk away with</span><ul>${s.g.map(g => `<li>${esc(g)}</li>`).join('')}</ul></div>
  </div>
</section>

<section class="band" id="how-it-runs" style="padding-top:0">
  <div class="wrap">
    <span class="eyebrow2">How it runs · ${esc(s.t)}</span>
    <ol class="runs">
${x.steps.map(([h, t], i) => `      <li><span>${String(i + 1).padStart(2, '0')}</span><b>${esc(h)}</b><p>${esc(t)}</p></li>`).join('\n')}
    </ol>
  </div>
</section>

<section class="band" style="padding-top:0">
  <div class="wrap two">
    <div><span class="eyebrow2">A good fit when</span><ul class="fit">${x.fit.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>
    <div><span class="eyebrow2">Who it’s for</span><div class="who2">${[...s.a].map(k => `<div><b>${AUD[k]}</b><p>${esc(p.pr[k])}</p></div>`).join('')}</div></div>
  </div>
</section>

<section class="band" style="padding-top:0">
  <div class="wrap">
    <div class="vhead" style="margin-bottom:18px"><span class="eyebrow2" style="margin:0">More in ${p.k}</span><a class="mlink" href="/${ps}/">All ${p.k.toLowerCase()} services <i class="ic ic-r" aria-hidden="true"></i></a></div>
    <div class="pcards three">
${others.map(o => `      <a class="pcard" href="${url(p, o)}">${o.nw ? '<span class="badge">Flagship</span>' : ''}<b>${esc(o.n)}</b><span>${esc(o.l)}</span><small>${esc(o.t)}</small><em>Learn more <i class="ic ic-r" aria-hidden="true"></i></em></a>`).join('\n')}
    </div>
  </div>
</section>

${ctaBand(`Let’s talk about ${esc(s.n)}.`, s.n)}`
    }));
  }
}

// Sitemap
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', '/ai-time-calculator/', ...written];
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>https://bymensch.xyz${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
console.log(`Built ${written.length} pages:\n` + written.join('\n'));
