/* Beta: audience gate, Day (recruiter) view, Stage lights, Ask Suhas.
   Everything here is added on top of the existing site; main.js is untouched. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const html = document.documentElement;
  const store = {
    get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }
  };

  const L = {
    teardown: 'https://drive.google.com/file/d/1pFHG_OgFqOCusmiTWBLnp6TO3c3O5fOi/view?usp=sharing',
    casestudy: 'https://drive.google.com/file/d/1i5BjPWZA1_ur-jNtXiBsBOxsDsfoFRTR/view?usp=sharing',
    ip: 'https://github.com/suhas107/IP-MANAGEMENT-portal',
    mylab: 'https://github.com/suhas107/laboratory-portal',
    visitor: 'https://github.com/suhas107/VisitorPass',
    portfolabs: 'https://www.portfolabs.com',
    portfolabsCode: 'https://github.com/sandeshreddy2006/Portfolio-automation',
    radius: 'https://github.com/Nearby-Events-Team/Nearby-Events',
    linkedin: 'https://www.linkedin.com/in/suhas-nethi',
    github: 'https://github.com/suhas107',
    email: 'mailto:suhasnethi107@gmail.com',
    sfc: 'https://c46e136a583f7e334124-ac22991740ab4ff17e21daf2ed577041.ssl.cf1.rackcdn.com/Certificate/ScrumFundamentalsCertified-suhasnethi-1209590-20261116.pdf',
    ssyb: 'https://c46e136a583f7e334124-ac22991740ab4ff17e21daf2ed577041.ssl.cf1.rackcdn.com/Certificate/SixSigmaYellowBelt-SuhasNethi-1209642-20261116.pdf',
    bcg: 'https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/4Rfzeut8gXmNwfxXv_SKZxezskWgmFjRvj9_6afd6665e1b8d6d5cbd81801_1795683877771_completion_certificate.pdf'
  };
  const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

  /* ---------- role content ---------- */
  const ROLES = {
    product: {
      tab: 'Product',
      pitch: 'Engineer who thinks like a PM: starts from user evidence, writes the spec and ships the fix.',
      points: [
        `${a(L.teardown, 'LinkedIn Jobs teardown')}: audited 25 search results for a fresher (only 9 were entry-level) and proposed job-card labels with an A/B test plan and guardrail metrics.`,
        `${a(L.casestudy, 'MyLab case study')}: stakeholder map, 20 requirements prioritised with MoSCoW, 10 user stories and 6 success metrics.`,
        'At ICAR, took two real problem statements from user needs to shipped tools, handed over for user testing.'
      ],
      skills: ['User research', 'PRDs & user stories', 'MoSCoW', 'Metrics & A/B tests', 'SQL & Excel'],
      resume: 'resume/Suhas_Nethi_Resume_Product.pdf'
    },
    ba: {
      tab: 'Business Analyst',
      pitch: 'Turns messy processes into clear requirements and working systems.',
      points: [
        `Moved two ICAR teams from paper files and spreadsheets to central systems (${a(L.mylab, 'MyLab')} and ${a(L.ip, 'IP Assets')}).`,
        `${a(L.casestudy, 'Full BA document')}: requirements traced to the client brief, user stories with acceptance criteria, before/after process flows.`,
        'Migrated existing records with a CSV import that checks every column, rejects duplicates and rolls back on any error.'
      ],
      skills: ['Requirements', 'User stories', 'Process flows', 'SQL', 'Excel', 'Scrum'],
      resume: 'resume/Suhas_Nethi_Resume_Business_Analyst.pdf'
    },
    software: {
      tab: 'Software',
      pitch: 'Backend-leaning full-stack developer who ships with tests and monitoring.',
      points: [
        `${a(L.mylab, 'MyLab')}: Node.js/Express REST backend with React, JWT and TOTP 2FA, and scheduled email alerts.`,
        `${a(L.radius, 'Radius')} (hackathon, team of 6): merged six modules into one Cloud Run service with 187 tests in CI, SLO alerts and a 239 ms p95.`,
        `${a(L.visitor, 'VisitorPass')}: encrypted, signed QR passes (AES-256-GCM, RSA-OAEP), Argon2 hashing, RBAC and audit logs.`
      ],
      skills: ['Python', 'JavaScript', 'Node.js / Express', 'Flask / FastAPI', 'PostgreSQL', 'Google Cloud'],
      resume: 'resume/Suhas_Nethi_Resume_Software.pdf'
    },
    ai: {
      tab: 'AI / GenAI',
      pitch: 'Builds AI features people can trust: grounded, guarded and with a fallback.',
      points: [
        `${a(L.ip, 'IP Assets')}: a Gemini assistant that turns plain-English questions into SQL, limited to a single SELECT on a read-only connection.`,
        `${a(L.portfolabs, 'Portfolabs')}: AI writing help that only rewrites the user's own text and never invents facts, with rate limits and prompt-injection defences.`,
        'Snap-a-Poster: Gemini on Vertex AI turns a poster photo into a form, with a timeout and fallback so it never hangs.'
      ],
      skills: ['Gemini API & Vertex AI', 'Prompt design', 'Guardrails', 'Python', 'Google Cloud'],
      resume: 'resume/Suhas_Nethi_Resume_AI.pdf'
    }
  };

  /* ---------- Ask Suhas: answers only from this list ---------- */
  const KB = [
    { k: ['who', 'about him', 'about suhas', 'introduce', 'summary', 'tell me about', 'yourself'],
      a: 'Suhas is a final-year B.Tech CSE student at Amrita (graduating 2027) who is also doing a BBA. He builds software and thinks about the business problem behind it: two tools shipped at ICAR, AI features with guardrails, and a product teardown of LinkedIn Jobs.' },
    { k: ['available', 'availability', 'join', 'start', 'notice', 'when can'],
      a: 'He can start an internship immediately, and graduates in 2027.' },
    { k: ['location', 'relocate', 'remote', 'where', 'based', 'city', 'onsite', 'on-site', 'hybrid'],
      a: 'He is based in Hyderabad and is open to relocating, on-site, hybrid or remote.' },
    { k: ['icar', 'internship', 'intern', 'experience', 'worked'],
      a: `He interned at ICAR-Indian Institute of Rice Research, Hyderabad (April to June 2026). He built ${a(L.mylab, 'MyLab')}, a lab portal with dashboards, reports and alerts, and ${a(L.ip, 'IP Assets')}, which replaced the IP team's spreadsheets and has a Gemini assistant. Both were handed over for user testing.` },
    { k: ['product', ' pm', 'product manager', 'apm', 'teardown', 'product sense'],
      a: `For product roles: his ${a(L.teardown, 'LinkedIn Jobs teardown')} and ${a(L.casestudy, 'MyLab case study')} show how he goes from user evidence to a spec, metrics and an A/B test plan.` },
    { k: ['business analyst', ' ba', 'requirements', 'analysis', 'stakeholder', 'user stories'],
      a: `For BA roles: he wrote a ${a(L.casestudy, 'full BA document')} for MyLab (20 prioritised requirements, 10 user stories, process flows, 6 metrics) and moved two ICAR teams off paper and spreadsheets.` },
    { k: ['ai', 'gemini', 'llm', 'genai', 'generative', 'prompt', 'machine learning'],
      a: 'He has built three Gemini features: LLM-to-SQL with read-only guardrails (IP Assets), AI writing help that never invents facts (Portfolabs), and poster-photo-to-form extraction with a fallback (Radius).' },
    { k: ['skill', 'stack', 'tech', 'language', 'backend', 'frontend', 'software', 'code', 'developer', 'python', 'javascript', 'react', 'node'],
      a: 'Python, JavaScript/TypeScript and SQL; Node.js/Express, Flask, FastAPI and React; PostgreSQL and SQLite; Google Cloud (Cloud Run, Firestore, Vertex AI, Pub/Sub) with CI on GitHub Actions.' },
    { k: ['project', 'built', 'portfolio', 'work samples'],
      a: `Highlights: ${a(L.ip, 'IP Assets')}, ${a(L.mylab, 'MyLab')}, ${a(L.portfolabs, 'Portfolabs')}, Radius (hackathon), ${a(L.visitor, 'VisitorPass')} and the ${a(L.teardown, 'LinkedIn Jobs teardown')}. See the Projects section below.` },
    { k: ['hackathon', 'radius', 'cognizant', 'team'],
      a: 'Radius was built for the Cognizant NPN GCP Hackathon by a team of 6 and was shortlisted. Suhas handled integration, deployment on Google Cloud, CI with 187 tests, monitoring, and the Snap-a-Poster AI feature.' },
    { k: ['portfolabs'],
      a: `${a(L.portfolabs, 'Portfolabs')} is a portfolio builder for non-coders, built with a teammate. Suhas built the editor, publishing, image storage and the Gemini writing help, with 79 backend tests in his part.` },
    { k: ['bba', 'business degree', 'mba', 'osmania'],
      a: 'Alongside B.Tech, he is doing a BBA through Osmania University (distance), which is why he can talk about both the tech and the business side.' },
    { k: ['certif', 'course', 'scrum', 'six sigma', 'bcg', 'forage'],
      a: `Scrum Fundamentals, Six Sigma Yellow Belt and Business Analysis Fundamentals (SCRUMstudy), BCG Strategy Consulting simulation (Forage), Product Management Grade A, AI For Everyone, and Digital Marketing with AI.` },
    { k: ['leader', 'dance', 'extracurricular', 'class rep', 'event', 'anokha', 'eventide', 'communication'],
      a: 'He has been Class Representative since 2023, co-headed Eventide at Anokha 2026 (coordinating vendors, artists and volunteers across three nights), and has been dancing since 2013. Switch to the Night view to see that side.' },
    { k: ['cgpa', 'gpa', 'grade', 'marks', 'percentage', 'academic'],
      a: 'Academic details are on his resume. Download it above or email him for anything specific.' },
    { k: ['salary', 'ctc', 'stipend', 'pay', 'compensation', 'package'],
      a: 'Best discussed with him directly. Email suhasnethi107@gmail.com.' },
    { k: ['why hire', 'why should', 'strength', 'different', 'stand out'],
      a: 'He sits between the business problem and the build: he can talk to users, write the requirements, and also ship the code, including AI features with proper guardrails.' },
    { k: ['contact', 'email', 'reach', 'hire', 'interview', 'phone', 'call', 'linkedin'],
      a: `Email ${a(L.email, 'suhasnethi107@gmail.com')} or message him on ${a(L.linkedin, 'LinkedIn')}. His phone number is on his resume.` },
    { k: ['resume', 'cv'],
      a: 'Pick a role in "What are you hiring for?" above and use the Download resume button. Each role has its own version.' }
  ];
  const FALLBACK = `I only answer from Suhas's resume, and that isn't on it. Email him at ${a(L.email, 'suhasnethi107@gmail.com')} and he'll reply.`;

  function answer(q) {
    const t = ' ' + q.toLowerCase().replace(/[^a-z0-9+ -]/g, ' ').replace(/\s+/g, ' ') + ' ';
    let best = null, score = 0;
    KB.forEach(item => {
      let s = 0;
      item.k.forEach(k => {
        const w = k.trim(), esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp('\\b' + esc + (w.length <= 3 ? '\\b' : ''));
        if (re.test(t)) s += w.includes(' ') ? 2 : 1;
      });
      if (s > score) { score = s; best = item; }
    });
    return best ? best.a : FALLBACK;
  }

  /* ---------- build the Day view ---------- */
  const pro = document.createElement('div');
  pro.className = 'pro';
  pro.setAttribute('data-lenis-prevent', '');
  pro.setAttribute('role', 'dialog');
  pro.setAttribute('aria-label', 'Professional view');
  pro.innerHTML = `
  <div class="pro__bar">
    <span class="pro__logo">SN<span>.</span></span>
    <span class="pro__mode">☀ Day view · for recruiters</span>
    <button class="pro__switch" data-night>☾ See the full show</button>
  </div>
  <div class="pro__wrap">
    <div class="pro__hero">
      <div>
        <p class="pro__eyebrow">The 60-second version</p>
        <h2 class="pro__name">Suhas Nethi</h2>
        <p class="pro__line">An engineer who understands the business.</p>
      </div>
      <div class="pro__actions">
        <a class="pbtn pbtn--dark" href="${L.email}">✉ Email me</a>
        <a class="pbtn" href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a class="pbtn" href="${L.github}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </div>
    <ul class="pro__facts">
      <li class="is-hot">Available immediately</li>
      <li>B.Tech CSE, Amrita · 2027</li>
      <li>BBA, Osmania (in progress)</li>
      <li>Ex-Intern, ICAR-IIRR</li>
      <li>Hyderabad · open to relocate</li>
    </ul>

    <section class="pro__section" aria-labelledby="pro-roles">
      <h3 class="pro__h" id="pro-roles">What are you hiring for?</h3>
      <div class="roles" role="tablist">
        ${Object.entries(ROLES).map(([id, r], i) => `<button role="tab" data-role="${id}" aria-selected="${i === 0}">${r.tab}</button>`).join('')}
      </div>
      <div class="rolecard" role="tabpanel" aria-live="polite"></div>
    </section>

    <section class="pro__section" aria-labelledby="pro-proj">
      <h3 class="pro__h" id="pro-proj">Projects</h3>
      <div class="pgrid">
        <a class="pcard" href="${L.ip}" target="_blank" rel="noopener"><small>Internship · AI</small><h4>IP Assets</h4><p>Replaced the ICAR IP team's spreadsheets: expiry alerts, revenue tracking and a guarded Gemini assistant.</p><span class="go">Code →</span></a>
        <a class="pcard" href="${L.mylab}" target="_blank" rel="noopener"><small>Internship</small><h4>MyLab</h4><p>One portal for a lab's people, projects and inventory, with dashboards, reports and daily alerts.</p><span class="go">Code →</span></a>
        <a class="pcard" href="${L.teardown}" target="_blank" rel="noopener"><small>Product</small><h4>LinkedIn Jobs teardown</h4><p>Data from 25 search results and Play Store reviews, a proposed fix and an A/B test plan.</p><span class="go">Read →</span></a>
        <a class="pcard" href="${L.portfolabs}" target="_blank" rel="noopener"><small>Team of 2 · AI · Live</small><h4>Portfolabs</h4><p>Live portfolio builder; Suhas built the editor, publishing, images and AI writing help.</p><span class="go">Visit live site →</span></a>
        <a class="pcard" href="${L.radius}" target="_blank" rel="noopener"><small>Hackathon · team of 6</small><h4>Radius</h4><p>Events app on Google Cloud with AI poster-to-form, 187 tests in CI and SLO monitoring. Shortlisted.</p><span class="go">Code →</span></a>
        <a class="pcard" href="${L.casestudy}" target="_blank" rel="noopener"><small>Business analysis</small><h4>MyLab case study</h4><p>Requirements, user stories, process flows and success metrics behind MyLab.</p><span class="go">Read →</span></a>
      </div>
    </section>

    <section class="pro__section" aria-labelledby="pro-exp">
      <h3 class="pro__h" id="pro-exp">Experience</h3>
      <ul class="tl">
        <li><span>Apr – Jun 2026</span><div><b>Intern, Computer Applications · ICAR-IIRR, Hyderabad</b><p>Built and handed over MyLab and IP Assets for user testing.</p></div></li>
        <li><span>Oct 2026</span><div><b>Cognizant NPN GCP Hackathon · Radius (shortlisted)</b><p>Integration, deployment, CI and the AI feature for a team of 6.</p></div></li>
        <li><span>2026</span><div><b>Co-Head, Eventide · Anokha (national tech fest)</b><p>Coordinated vendors, artists and volunteers across three nights.</p></div></li>
        <li><span>2023 – now</span><div><b>Class Representative · B.Tech CSE</b><p>Link between classmates, faculty and the department.</p></div></li>
      </ul>
    </section>

    <section class="pro__section" aria-labelledby="pro-certs">
      <h3 class="pro__h" id="pro-certs">Certifications</h3>
      <div class="certs">
        ${a(L.sfc, 'Scrum Fundamentals')}${a(L.ssyb, 'Six Sigma Yellow Belt')}<span>Business Analysis Fundamentals</span>${a(L.bcg, 'BCG Strategy Consulting (Forage)')}<span>Product Management, Grade A</span><span>AI For Everyone</span><span>Digital Marketing with AI</span>
      </div>
    </section>

    <section class="pro__section ask" aria-labelledby="pro-ask">
      <h3 class="pro__h" id="pro-ask">Ask about Suhas</h3>
      <p class="ask__note">Beta · answers come only from Suhas's resume. If it isn't there, it says so.</p>
      <div class="ask__log" data-lenis-prevent aria-live="polite"></div>
      <div class="ask__chips">
        <button>Is he available now?</button><button>What did he do at ICAR?</button><button>What AI has he built?</button><button>Why should we hire him?</button>
      </div>
      <form class="ask__form"><input type="text" placeholder="Ask anything about his work…" aria-label="Your question" maxlength="200"><button type="submit">Ask</button></form>
    </section>

    <footer class="pro__foot">
      <span>Off the clock, he's a dancer. <button data-night>See the Night side →</button></span>
      <span>suhasnethi107@gmail.com</span>
    </footer>
  </div>`;
  document.body.appendChild(pro);

  const card = $('.rolecard', pro);
  function showRole(id) {
    const r = ROLES[id];
    pro.querySelectorAll('.roles button').forEach(b => b.setAttribute('aria-selected', b.dataset.role === id));
    card.innerHTML = `
      <div><p class="rolecard__pitch">${r.pitch}</p><ul>${r.points.map(p => `<li>${p}</li>`).join('')}</ul></div>
      <div class="rolecard__side">
        <div><p class="label">Core skills</p><div class="rolecard__skills">${r.skills.map(s => `<span>${s}</span>`).join('')}</div></div>
        <a class="pbtn pbtn--dark" href="${r.resume}" target="_blank" rel="noopener">↓ Download ${r.tab} resume</a>
      </div>`;
  }
  pro.querySelectorAll('.roles button').forEach(b => b.addEventListener('click', () => showRole(b.dataset.role)));
  showRole('product');

  /* ask */
  const log = $('.ask__log', pro), input = $('.ask__form input', pro);
  function say(text, who) {
    const m = document.createElement('div');
    m.className = 'ask__msg ask__msg--' + who;
    if (who === 'me') m.textContent = text; else m.innerHTML = text;
    log.appendChild(m); log.scrollTop = log.scrollHeight;
  }
  say("Hi! Ask me anything about Suhas's work, skills or availability.", 'bot');
  function ask(q) {
    q = q.trim(); if (!q) return;
    say(q, 'me');
    setTimeout(() => say(answer(q), 'bot'), 350);
  }
  $('.ask__form', pro).addEventListener('submit', e => { e.preventDefault(); ask(input.value); input.value = ''; });
  pro.querySelectorAll('.ask__chips button').forEach(b => b.addEventListener('click', () => ask(b.textContent)));

  /* open / close */
  function openPro() {
    pro.classList.add('is-open'); html.classList.add('pro-open'); document.body.classList.add('pro-open');
    pro.scrollTop = 0; store.set('sn-who', 'recruiter');
  }
  function closePro() {
    pro.classList.remove('is-open'); html.classList.remove('pro-open'); document.body.classList.remove('pro-open');
    store.set('sn-who', 'visitor');
  }
  pro.querySelectorAll('[data-night]').forEach(b => b.addEventListener('click', closePro));
  addEventListener('keydown', e => { if (e.key === 'Escape' && pro.classList.contains('is-open')) closePro(); });

  /* header button on the main site */
  const nav = $('.nav');
  if (nav) {
    const b = document.createElement('button');
    b.className = 'nav__pro'; b.type = 'button'; b.textContent = '☀ Recruiter view';
    b.addEventListener('click', openPro);
    nav.insertBefore(b, $('.nav__burger', nav));
  }

  /* ---------- stage lights ---------- */
  const light = document.createElement('div');
  light.className = 'stagelight'; light.setAttribute('aria-hidden', 'true');
  const hint = document.createElement('div');
  hint.className = 'lights-hint'; hint.textContent = 'Move to light the stage';
  const lb = document.createElement('button');
  lb.className = 'lights-btn'; lb.type = 'button'; lb.setAttribute('aria-pressed', 'false'); lb.textContent = '✦ Stage lights';
  document.body.append(light, hint, lb);
  let lx = innerWidth / 2, ly = innerHeight * .45, lraf = 0;
  const place = () => { light.style.setProperty('--sx', lx + 'px'); light.style.setProperty('--sy', ly + 'px'); lraf = 0; };
  const move = (x, y) => { lx = x; ly = y; if (!lraf) lraf = requestAnimationFrame(place); };
  addEventListener('pointermove', e => move(e.clientX, e.clientY), { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY); }, { passive: true });
  light.style.setProperty('--r', Math.max(200, Math.min(320, innerWidth * .22)) + 'px');
  place();
  lb.addEventListener('click', () => {
    const on = !html.classList.contains('lights-on');
    html.classList.toggle('lights-on', on);
    lb.setAttribute('aria-pressed', on);
    lb.textContent = on ? '✦ Lights off' : '✦ Stage lights';
  });

  /* ---------- gate ---------- */
  const params = new URLSearchParams(location.search);
  const forced = params.get('view') || (location.hash === '#recruiter' ? 'recruiter' : null);
  if (forced === 'recruiter') { openPro(); return; }
  if (forced === 'show') return;
  const seen = store.get('sn-who');
  if (seen === 'recruiter') { openPro(); return; }
  if (seen === 'visitor') return;

  const gate = document.createElement('div');
  gate.className = 'gate'; gate.setAttribute('role', 'dialog'); gate.setAttribute('aria-label', 'Choose your view');
  gate.innerHTML = `
    <div class="gate__inner">
      <p class="eyebrow">Suhas Nethi <i>✦</i> Code by day. Stage by night.</p>
      <h2 class="gate__title">Who's in the <span>audience?</span></h2>
      <p class="gate__sub">Pick the version of me you came for. You can switch any time.</p>
      <div class="gate__choices">
        <button class="gate__card gate__card--day" data-pick="recruiter">
          <span class="gate__icon">☀</span><small>Day</small><b>I'm hiring</b>
          <p>The 60-second version: role-fit, projects, resume and contact. No scrolling through dance videos.</p>
        </button>
        <button class="gate__card" data-pick="visitor">
          <span class="gate__icon">☾</span><small>Night</small><b>Just here for the show</b>
          <p>The full story: on stage, the Amrita years and the work, with the lights down.</p>
        </button>
      </div>
      <p class="gate__note">Recruiters: the ☀ Recruiter view button is always in the top bar.</p>
    </div>`;
  document.body.appendChild(gate);
  html.classList.add('pro-open');
  gate.querySelectorAll('[data-pick]').forEach(b => b.addEventListener('click', () => {
    html.classList.remove('pro-open');
    if (b.dataset.pick === 'recruiter') openPro(); else store.set('sn-who', 'visitor');
    gate.classList.add('is-gone');
    setTimeout(() => gate.remove(), 700);
  }));
  setTimeout(() => $('[data-pick="recruiter"]', gate).focus({ preventScroll: true }), 50);
})();
