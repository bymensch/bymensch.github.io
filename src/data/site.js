// All site content lives here: services, audiences, recommendations and contact topics.
// Pages and components import from this file, so every change is made once.
export const EMAIL='bymensch@proton.me';
export const aud=[['all','Everyone'],['s','Startups'],['g','Growing companies'],['c','Enterprises'],['p','Public & impact']];
export const P=[
  {c:'b',k:'Build',pr:{all:'Frontier AI products people use every day, not demos that die after the pitch.',s:'Get an AI-native product into users’ hands, fast.',g:'AI systems that let a lean team work like a much bigger one.',c:'AI systems that run real parts of your business, not demos.',p:'AI-powered services for citizens and communities that are safe, fair and trusted.'},s:[
    {n:'Frontier AI systems',l:'AI that runs part of your business, not a demo.',a:'sgcp',nw:1,d:'Production-grade products built on the newest models: copilots, multi-agent systems, AI that reasons over your data. Built on your systems and data, with evaluation and guardrails from day one.',g:['A system live with real users','Quality tests, guardrails and monitoring','Your team trained to own and extend it'],t:'8–16 weeks'},
    {n:'10-day AI prototype',l:'See it working on your data before you fund it.',a:'sgcp',d:'A fixed sprint that turns one idea into a working AI prototype on your real data, tested with real users on day ten.',g:['A working prototype, not slides','User feedback from day ten','A build-or-kill recommendation with costs'],t:'10 days'},
    {n:'Zero-to-one product',l:'From napkin sketch to paying users.',a:'sgcp',d:'We lead the whole journey to a first version with AI at the core: scope, design, build and launch, with the few metrics that tell you what’s next.',g:['MVP live with real users','Launch metrics and learning plan','Roadmap for the next version'],t:'8–12 weeks'},
    {n:'Product & experience design',l:'Products people understand in seconds.',a:'sgcp',d:'Research-led UX and UI for AI products, where trust, clarity and control matter more than ever.',g:['User research and flows','Clickable prototype','Design system ready for build'],t:'2–6 weeks'}]},
  {c:'o',k:'Innovate',pr:{all:'Find the bets worth your budget, and turn the best into business.',s:'Find the model that turns your product into a business.',g:'Find your next growth engine before your competitors do.',c:'Spot what AI changes in your market, and launch ventures before others do.',p:'See where your sector is heading and which services to reinvent first.'},s:[
    {n:'AI value scan',l:'The three AI opportunities worth your next budget.',a:'sgcp',d:'A short, sharp scan of your market, customers and operations to find where AI opens new revenue, cuts real cost or threatens your position, with a business case for each opportunity. Also run across portfolios for investors.',g:['Map of AI opportunities and threats in your sector','Top three opportunities, ranked','Business case and first experiment for each'],t:'2–3 weeks'},
    {n:'Venture building',l:'New businesses, built like startups, inside your organization.',a:'cp',d:'From opportunity to launched venture: we validate, design and build new AI-native businesses or public services with a dedicated team and startup speed.',g:['Validated venture concept','Launched first version','Investment case for the next stage'],t:'3–9 months'},
    {n:'Business model design',l:'Who pays, why, and how it grows.',a:'sgc',d:'Pricing, revenue model and unit economics for AI products, where costs and value behave differently from classic software.',g:['Value proposition and pricing','Revenue model and unit economics','One-page business case'],t:'2–4 weeks'},
    {n:'Future scenarios',l:'What your sector looks like in 2030, and what to do on Monday.',a:'gcp',d:'Strategic foresight with your leadership: plausible futures shaped by AI, regulation and behaviour, turned into a short list of no-regret moves.',g:['Three to four future scenarios','Signals to watch','A 90-day action plan'],t:'3–6 weeks'}]},
  {c:'w',k:'Collaborate',pr:{all:'Programs where people build with AI together, and keep going after we leave.',s:'Pitch, partner and grow with the right people around you.',g:'Get your whole team building with AI, fast.',c:'Hackathons and bootcamps that end in pilots, not photos.',p:'Open challenges, incubators and donor programs that turn real problems into pilots.'},s:[
    {n:'AI fluency bootcamp',l:'Your team, building with AI by Friday.',a:'sgcp',d:'A hands-on bootcamp where every participant builds a real AI tool for their own work. No theory decks, just shipped tools and new habits.',g:['A working AI tool per participant','Team playbook and prompt library','Follow-up clinic after 30 days'],t:'1–5 days'},
    {n:'Hackathons with a pilot promise',l:'Every winning team leaves with an owner and a budget.',a:'sgcp',d:'We design the challenge with problem owners, run the event end to end and stay on until the best ideas start as funded pilots.',g:['Challenge framed with owners and data','Event run on site or online','Winning ideas matched to pilots'],t:'6–10 weeks'},
    {n:'Incubators & accelerators',l:'Programs with a thesis and a demo day that leads somewhere.',a:'sgcp',d:'Program design and delivery for enterprises, cities, donors, investors and innovation hubs, or a seat in one for startups: selection, coaching, partners and demo day.',g:['Program design and curriculum','Hands-on founder coaching','Demo day and partner matching'],t:'3–6 months'},
    {n:'Pitch lab',l:'Three minutes that get a yes.',a:'sgcp',d:'Founders, intrapreneurs and public teams learn to tell a story investors, boards and juries remember, then rehearse it until it’s effortless.',g:['Story and deck','Rehearsals with direct feedback','Pitch day with an outside jury'],t:'1 day to 4 weeks'}]}
];
const PS={b:'build',o:'innovate',w:'collaborate'},SL={"Frontier AI systems": "frontier-ai-systems", "10-day AI prototype": "10-day-ai-prototype", "Zero-to-one product": "zero-to-one-product", "Product & experience design": "product-experience-design", "AI value scan": "ai-value-scan", "Venture building": "venture-building", "Business model design": "business-model-design", "Future scenarios": "future-scenarios", "AI fluency bootcamp": "ai-fluency-bootcamp", "Hackathons with a pilot promise": "hackathons", "Incubators & accelerators": "incubators-accelerators", "Pitch lab": "pitch-lab"};
P.forEach(p=>p.s.forEach(s=>s.u=`/${PS[p.c]}/${SL[s.n]}/`));

/* Recommendations from LinkedIn, quoted word for word. q = the highlighted line (must appear in t). */
export const recs=[
 {n:'Marcelo Godinho',r:'VP Fleet Management System',c:'Webfleet',u:'https://www.webfleet.com/en_us/webfleet/',q:'No matter if is a startup or a corporation, I guarantee he brings a ton of fresh air and mind set to drive success.',t:['I worked with Bohdan in several projects, while in Bridgestone and while he was driving new startups. He has an incredible entrepreneurial mindset and behavior, not afraid to fail and always ready to learn, leveraging any one and any possibility he has.','With an incredible ability to get to the point fast, self motivated and results driven, cut to the chase and go straight to business. Impossible not to love work with a person like that, no matter if is a startup or a corporation, I guarantee he brings a ton of fresh air and mind set to drive success.']},
 {n:'Vijayata Dubey',r:'Nordic & Benelux Delivery Head',c:'Diggibyte',u:'https://diggibyte.com/',q:'He is someone who brings people together, creates momentum, and turns ideas into action.',t:['I had the pleasure of working with Bohdan, where he demonstrated great energy, enthusiasm, and a proactive approach as a Business Analyst.','Bohdan brings fresh perspectives, creative ideas, and a strong ability to connect people across teams. Beyond his BA responsibilities, he naturally takes ownership of organizing initiatives, facilitating discussions, driving forums, and coordinating programs to keep things moving forward.','What stands out most is his positive attitude, collaborative mindset, and willingness to take initiative. He is someone who brings people together, creates momentum, and turns ideas into action.','I would gladly recommend Bohdan to any team looking for an energetic, driven, and people-oriented professional who can contribute beyond his defined role.']},
 {n:'Leander Miele',r:'Digital Solutions Procurement',c:'Etex',u:'https://www.etexgroup.com/en/',q:'He has a rare ability to move fluidly between product thinking, innovation strategy, and hands-on automation work.',t:['I had the pleasure of working with Bohdan on several AI process initiatives, and one thing became clear right away: he has a rare ability to move fluidly between product thinking, innovation strategy, and hands-on automation work.','Bohdan brings real depth across product management, innovation management, and intelligent automation, not just in theory, but in how he applies it. He’s someone who can dig into the mechanics of a process, spot where automation or a smarter workflow can create value, and then actually build the case and the solution to get it done. That combination of strategic thinking and execution is what made our collaboration on the AI process projects so effective, and it’s exactly what helped us win a hackathon together.','Beyond the skill set, Bohdan brings a startup mentality to everything he does: fast moving, resourceful, and always looking for the smarter way to solve a problem. He’s a great collaborator and I’d welcome the chance to work with him again.','Thanks for everything, Bohdan. Looking forward to more projects ahead.']},
 {n:'Gustavo Teixeira',r:'Global Digital Solutions Manager',c:'Bekaert',u:'https://www.bekaert.com/en',q:'A professional who can put in place rough ideas in structured products and services!',t:['Bohdan is a unique Innovation-oriented Project Manager. He is always well aware of the new technologies and solutions in the market and ready to implement them in his daily activities.','He is a fast learner that can master new skills in a few weeks! A professional who can put in place rough ideas in structured products and services! He is frequently looking for new things to learn and skills to develop.','A natural leader, who has a systematic view of the process, great team spirit, and remarkable management skills.']},
 {n:'Daniel Costa',r:'Power Platform Analyst / Developer',c:'Raftech',u:'https://www.raftech-solutions.com/',q:'He combines strong leadership and project management skills with a genuinely human approach.',t:['I had the privilege of working with Bohdan, and I can confidently say he is one of those professionals who truly makes a difference, not only through what he delivers but also through the way he brings people together.','He has a remarkable ability to define clear goals, lead projects and initiatives effectively, and ensure that communication remains clear, transparent, and consistent. He knows how to keep everyone aligned, focused, and motivated, creating an environment where people feel supported, valued, and empowered to do their best work.','One of his greatest strengths is his willingness to help, share knowledge, and bring out the best in the people around him. He combines strong leadership and project management skills with a genuinely human approach, always pushing the team towards better results while making the journey enjoyable.','It was truly a privilege to work alongside him, learn from him, and see first-hand the positive impact he has on both people and projects.','I would highly recommend him to any team or organisation looking for someone who brings together leadership, structure, collaboration, and, above all, a genuine commitment to people and results.']},
 {n:'Alexandre Le',r:'Sustainability Portfolio Manager',c:'Bridgestone',u:'https://www.bridgestone.com/regional/europe_cis/',q:'I found Bohdan especially strong at facilitating innovation workshops.',t:['I have been working with Bohdan on multiple projects since he joined Bridgestone some years ago as an intern. I saw him quickly growing thanks to his constant motivation to learn and tackle new challenges. Apart from the hard skills that made him a great product owner and project manager, I was impressed by his energy, his patience and his perseverance to make the change happen on innovation projects. I found Bohdan especially strong at facilitating innovation workshops where he managed to engage the participants and let them unleash their creativity while having fun as a team']},
 {n:'Tairon Santos',r:'Tech Manager',c:'Ahold Delhaize',u:'https://www.linkedin.com/company/10877849/',q:'Bohdan is a brilliant professional with a rare inspiring enthusiasm for results.',t:['Bohdan is a brilliant professional with a rare inspiring enthusiasm for results. I worked with him in two different working environment and I would definitely recommend him to any position related to innovation and/or requiring facilitating skills. He has a very clear focus for customer-oriented solutions and knows many technics to bring value to deliveries.']},
 {n:'Norhan Kelany',r:'Bridging Business & Technology',c:'KBC',u:'https://www.kbc.be/particulieren/nl.html',q:'Everyone loves working with Bohdan, no matter where they are on the organization chart.',t:['I’ve worked alongside Bohdan for close to one year now. In this year, I’ve seen him not only excel at the core elements of his job (project management) but also learn other tasks that extend well beyond the scope of his role, like user experience design, and even championing our Bridgestone’s internal communications. In addition to this rare mix of productivity and ambition, Bohdan is a true team player and always manages to foster positive discussions and brings the best out of the team, which explains why everyone loves working with Bohdan, no matter where they are on the organization chart.']},
 {n:'Iryna Besarab',r:'Director, Brand',c:'NAPA',u:'https://www.napa.fi/',q:'Always ready to challenge and be challenged.',t:['Working together for 1,5 years, I was impressed by Bohdan’s ability to be a solution-oriented team leader who never afraid of taking a responsibility of the project. Always ready to challenge and be challenged. Bohdan is a very good example of how the great manager should look like and I would always be happy to see him as a part of my team.']},
 {n:'Thomas Grill',r:'Senior Product & UX Professional',c:'UXfocus',u:'https://www.uxfocus.at/',q:'As a colleague he was curious about all things.',t:['Bohdan is a goal-oriented and open minded person. He worked with me at UXfocus doing an internship in the marketing department for 3 months. During this time he took over the task to ambitiously enhance UXfocus’s social media presence where he quickly dived into the topic of user experience and came up with lots of ideas and a lot of energy to create concepts and media representing important aspects to be covered.','As a colleague he was curious about all things and grabbed himself all books and materials available to enhance his knowledge.','I was very happy with the work Bohdan did and the input he provided to UXfocus’s marketing department and I give him my full recommendation.']}
];

/* Contact topics, and which topic each service pre-selects. */
export const topics=['Frontier AI systems','AI prototype','Product & design','AI value scan','Ventures & business models','Future scenarios','Bootcamps & training','Hackathons & incubators','Pitch lab'];
export const tmap={'Frontier AI systems':0,'10-day AI prototype':1,'Zero-to-one product':2,'Product & experience design':2,'AI value scan':3,'Venture building':4,'Business model design':4,'Future scenarios':5,'AI fluency bootcamp':6,'Hackathons with a pilot promise':7,'Incubators & accelerators':7,'Pitch lab':8};

/* HTML for the interactive parts of the homepage. The browser script only adds behaviour. */
const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2);
export const segHTML=aud.map(([k,l])=>`<button type="button" data-a="${k}" aria-pressed="${k==='all'}">${l}</button>`).join('');
export const mapHTML=P.map((p,pi)=>`<article class="col ${p.c}"><span class="k">${p.k}</span><p class="pr" id="pr${pi}">${p.pr.all}</p>${p.s.map((s,si)=>`<div class="item" id="svc-${pi}-${si}" data-a="${s.a}"><button type="button" aria-expanded="false" aria-controls="d${pi}${si}"><span class="nm"><b>${s.n}${s.nw?'<span class="badge">Flagship</span>':''}</b><small>${s.l}</small></span><i aria-hidden="true">+</i></button><div class="det" id="d${pi}${si}"><div class="din"><p>${s.d}</p><p class="wa">You walk away with</p><ul>${s.g.map(x=>`<li>${x}</li>`).join('')}</ul><p><b>${s.t}</b> · <a href="${s.u}">Learn more</a> · <a href="#contact" data-t="${s.n}">Ask about this</a></p></div></div></div>`).join('')}</article>`).join('');
export const recsHTML=recs.map((x,i)=>`<article class="vc"><q>${x.q.replace(/\.$/,'')}</q><details><summary>Read the full recommendation</summary>${x.t.map(s=>`<p>${s}</p>`).join('')}</details><div class="who"><i aria-hidden="true" class="tone${i%3}">${ini(x.n)}</i><div><b>${x.n}</b><span>${x.r}, <a href="${x.u}" target="_blank" rel="noopener">${x.c}</a></span></div></div></article>`).join('');
export const topicsHTML=topics.map((t,i)=>`<input type="checkbox" id="t${i}" value="${t}"><label for="t${i}">${t}</label>`).join('');

/* Pillar and service pages */
export const PILLAR = { b: { slug: 'build', color: 'var(--blue)' }, o: { slug: 'innovate', color: 'var(--orange)' }, w: { slug: 'collaborate', color: 'var(--white)' } };
export const AUD = { s: 'Startups', g: 'Growing companies', c: 'Enterprises', p: 'Public & impact' };
export const PILLAR_INTRO = {
  b: 'We design and build AI products and systems that people rely on every day, on your systems and with your data. You own everything we make.',
  o: 'We help you see where AI changes your market, decide which bets are worth your budget, and turn the best ones into new business.',
  w: 'Programs that bring people together to learn, build and pitch, designed so the best ideas keep going after the event ends.'
};

// Extra copy per service: why it matters, how it runs, when it's a good fit.
export const X = {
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

export const pillarUrl=p=>`/${PILLAR[p.c].slug}/`;
export const serviceUrl=(p,s)=>`/${PILLAR[p.c].slug}/${X[s.n].slug}/`;
export const mailFor=name=>`mailto:${EMAIL}?subject=${encodeURIComponent('Hello bymensch: '+name)}&body=${encodeURIComponent(`Hi Bohdan,\n\nI'd like to talk about ${name}.\n\nWhat we want to move:\n\n\nOrganization:\nTiming:\n\nThanks,\n`)}`;
