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
      tab: 'AI Solutions',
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

  /* ---------- Questions from the audience: fixed, written answers ---------- */
  const FAQ = [
    ['When can you start, and where?',
     `<p>Immediately. I'm in the final year of my B.Tech in Computer Science at Amrita Vishwa Vidyapeetham, graduating in 2027, and I can commit full-time hours to an internship.</p><p>I'm based in Hyderabad and open to relocating, and to on-site, hybrid or remote work.</p>`],
    ['What roles are you looking for?',
     `<p>Roles where the business problem and the technology meet: Product (APM / product intern), Business Analyst, Software Engineering, and AI solutions roles.</p><p>My strongest fit is a team that needs someone who can understand users, write clear requirements, and also build or speak credibly with engineers.</p>`],
    ['What did you do during your internship at ICAR?',
     `<p>At ICAR-Indian Institute of Rice Research, Hyderabad (April to June 2026), I took two real problem statements from user needs to working software:</p><p><a href="${L.mylab}" target="_blank" rel="noopener">MyLab</a> replaced lab records scattered across paper files and computers with one portal: a live dashboard, Excel and Word reports, and daily email alerts. <a href="${L.ip}" target="_blank" rel="noopener">IP Assets</a> replaced the IP team's spreadsheets with expiry alerts, revenue tracking, a deadline calendar and a Gemini assistant. Both were handed over for user testing, with staff loading their real records when I left.</p>`],
    ['How do you approach a product problem?',
     `<p>I start from evidence, not opinions. In my <a href="${L.teardown}" target="_blank" rel="noopener">LinkedIn Jobs teardown</a>, I counted all 25 results for a fresher's search, read the Play Store reviews, separated what I observed from what I was guessing, and only then proposed a fix with a primary metric, guardrail metrics and an A/B test plan.</p><p>The <a href="${L.casestudy}" target="_blank" rel="noopener">MyLab case study</a> shows the same approach on a product I actually shipped.</p>`],
    ['What have you built with AI?',
     `<p>Three Gemini features, each designed so it can't mislead the user or break the product:</p><p>An assistant in IP Assets that turns plain-English questions into SQL, restricted to a single read-only query. AI writing help in <a href="${L.portfolabs}" target="_blank" rel="noopener">Portfolabs</a> that only rewrites the user's own text and never invents facts, with rate limits. And Snap-a-Poster in Radius, which reads a poster photo into a form, with a timeout and fallback if the model fails.</p>`],
    ['Have you worked in a team?',
     `<p>Yes. In the Cognizant NPN GCP Hackathon, our team of six built <a href="${L.radius}" target="_blank" rel="noopener">Radius</a> and was shortlisted; I integrated everyone's work, deployed it on Google Cloud and set up CI with 187 tests. Portfolabs was built with one teammate.</p><p>Outside tech, I co-headed Eventide at Anokha 2026, coordinating vendors, artists and volunteers across three nights, and I've been Class Representative since 2023.</p>`],
    ['Why a BBA alongside a B.Tech?',
     `<p>Because the most useful engineers I've seen understand why something is being built, not just how. The BBA gives me the business vocabulary (markets, operations, stakeholders) to sit between a client's problem and the team building the solution.</p>`],
    ['Where can I see your work, and how do I reach you?',
     `<p>Code is on <a href="${L.github}" target="_blank" rel="noopener">GitHub</a>, and Portfolabs is live at <a href="${L.portfolabs}" target="_blank" rel="noopener">portfolabs.com</a>. Pick a ticket above to download the resume for your role.</p><p>Email <a href="${L.email}">suhasnethi107@gmail.com</a> or message me on <a href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn</a>. I reply quickly.</p>`]
  ];

  /* ---------- build the Playbill ---------- */
  const pro = document.createElement('div');
  pro.className = 'pro';
  pro.setAttribute('data-lenis-prevent', '');
  pro.setAttribute('role', 'dialog');
  pro.setAttribute('aria-label', 'The Playbill: recruiter view');
  const roman = ['I', 'II', 'III', 'IV'];
  pro.innerHTML = `
  <div class="pro__bar">
    <span class="pro__logo">SN<span>.</span></span>
    <span class="pro__mode">The Playbill · for recruiters</span>
    <button class="pro__switch" data-night>☾ See the full show</button>
  </div>
  <div class="bill"><div class="bill__frame">

    <header class="mast">
      <p class="mast__presents">Amrita Vishwa Vidyapeetham <span style="color:var(--rose)">✦</span> Coimbatore · presents</p>
      <span class="mast__casting">Now casting</span>
      <h2 class="mast__name">Suhas Nethi</h2>
      <p class="mast__line">An engineer who understands the business.</p>
      <ul class="mast__billing">
        <li class="hot">Available immediately</li><li>B.Tech CSE · 2027</li><li>BBA (in progress)</li><li>Ex-Intern, ICAR-IIRR</li><li>Hyderabad · open to relocate</li>
      </ul>
      <div class="mast__cta">
        <a class="gbtn gbtn--solid" href="${L.email}">✉ Email me</a>
        <a class="gbtn" href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
        <a class="gbtn" href="${L.github}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </header>

    <div class="act-h"><h3><small>Choose your ticket</small>What are you casting for?</h3></div>
    <div class="tickets" role="tablist" aria-label="Role">
      ${Object.entries(ROLES).map(([id, r], i) => `
        <button class="ticket" role="tab" data-role="${id}" aria-selected="${i === 0}">
          <span class="ticket__main"><small>Admit one</small><b>${r.tab}</b><em>Seat 0${i + 1}</em></span>
          <span class="ticket__stub"><span>No. 0${i + 1}</span></span>
        </button>`).join('')}
    </div>
    <div class="rolebill" role="tabpanel" aria-live="polite"></div>

    <div class="act-h"><h3><small>The story so far</small>In four acts</h3></div>
    <ol class="acts">
      <li><span class="num">I</span><div><b>Intern, Computer Applications · ICAR-IIRR, Hyderabad</b><p>Built and handed over MyLab and IP Assets for user testing.</p></div><span class="when">Apr – Jun 2026</span></li>
      <li><span class="num">II</span><div><b>Radius · Cognizant NPN GCP Hackathon (shortlisted)</b><p>Integration, deployment, CI and the AI feature for a team of six.</p></div><span class="when">Oct 2026</span></li>
      <li><span class="num">III</span><div><b>Portfolabs · live portfolio builder</b><p>Editor, publishing, images and guarded AI writing help, built with a teammate.</p></div><span class="when">Nov 2026</span></li>
      <li><span class="num">IV</span><div><b>Co-Head, Eventide · Anokha · and Class Representative</b><p>Vendors, artists and volunteers across three nights; class rep since 2023.</p></div><span class="when">2023 – now</span></li>
    </ol>

    <div class="act-h"><h3><small>Now showing</small>The repertoire</h3></div>
    <div class="rep">
      <a class="pcard" href="${L.portfolabs}" target="_blank" rel="noopener"><small>Team of 2 · AI · Live</small><h4>Portfolabs</h4><p>Live portfolio builder; I built the editor, publishing, images and AI writing help.</p><span class="go">Visit live site →</span></a>
      <a class="pcard" href="${L.ip}" target="_blank" rel="noopener"><small>Internship · AI</small><h4>IP Assets</h4><p>Replaced the IP team's spreadsheets: expiry alerts, revenue tracking and a guarded Gemini assistant.</p><span class="go">Code →</span></a>
      <a class="pcard" href="${L.teardown}" target="_blank" rel="noopener"><small>Product</small><h4>LinkedIn Jobs teardown</h4><p>Evidence from 25 search results and Play Store reviews, a proposed fix and an A/B test plan.</p><span class="go">Read →</span></a>
      <a class="pcard" href="${L.radius}" target="_blank" rel="noopener"><small>Hackathon · team of 6</small><h4>Radius</h4><p>Events app on Google Cloud with AI poster-to-form, 187 tests in CI and SLO monitoring.</p><span class="go">Code →</span></a>
      <a class="pcard" href="${L.mylab}" target="_blank" rel="noopener"><small>Internship</small><h4>MyLab</h4><p>One portal for a lab's people, projects and inventory, with dashboards, reports and alerts.</p><span class="go">Code →</span></a>
      <a class="pcard" href="${L.casestudy}" target="_blank" rel="noopener"><small>Business analysis</small><h4>MyLab case study</h4><p>Requirements, user stories, process flows and success metrics behind MyLab.</p><span class="go">Read →</span></a>
    </div>

    <div class="act-h"><h3><small>With thanks to</small>Credits</h3></div>
    <ul class="credits">
      <li class="credits__group">Certifications</li>
      <li>${a(L.sfc, 'Scrum Fundamentals Certified')}<span class="dots"></span><span class="by">SCRUMstudy</span></li>
      <li>${a(L.ssyb, 'Six Sigma Yellow Belt')}<span class="dots"></span><span class="by">SCRUMstudy</span></li>
      <li>Business Analysis Fundamentals<span class="dots"></span><span class="by">SCRUMstudy</span></li>
      <li>${a(L.bcg, 'Strategy Consulting Job Simulation')}<span class="dots"></span><span class="by">BCG · Forage</span></li>
      <li>Product Management, Grade A<span class="dots"></span><span class="by">NSDC</span></li>
      <li>AI For Everyone<span class="dots"></span><span class="by">DeepLearning.AI</span></li>
      <li>Digital Marketing with AI<span class="dots"></span><span class="by">MSME, Govt. of India</span></li>
      <li class="credits__group">Toolkit</li>
      <li>Python · JavaScript · TypeScript · SQL<span class="dots"></span><span class="by">Languages</span></li>
      <li>Node.js · Express · Flask · FastAPI · React<span class="dots"></span><span class="by">Build</span></li>
      <li>PostgreSQL · Google Cloud · Gemini · GitHub Actions<span class="dots"></span><span class="by">Data & cloud</span></li>
      <li>Requirements · User stories · Metrics · A/B tests<span class="dots"></span><span class="by">Product</span></li>
    </ul>

    <div class="act-h"><h3><small>Q &amp; A</small>Questions from the audience</h3></div>
    <div class="faq">
      ${FAQ.map(([q, ans], i) => `<details${i === 0 ? ' open' : ''}><summary><span class="q">Q${String(i + 1).padStart(2, '0')}</span>${q}</summary><div class="a">${ans}</div></details>`).join('')}
    </div>

    <footer class="call">
      <h3>Curtain call<em>Let's talk.</em></h3>
      <p>The fastest way to reach me is email. I'll reply within a day.</p>
      <div class="mast__cta">
        <a class="gbtn gbtn--solid" href="${L.email}">✉ suhasnethi107@gmail.com</a>
        <a class="gbtn" href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
      </div>
      <button class="back" data-night>Off the clock, I dance. ☾ See the full show →</button>
    </footer>

  </div></div>`;
  document.body.appendChild(pro);

  const panel = $('.rolebill', pro);
  function showRole(id) {
    const r = ROLES[id];
    pro.querySelectorAll('.ticket').forEach(b => b.setAttribute('aria-selected', b.dataset.role === id));
    panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in');
    panel.innerHTML = `
      <div><p class="rolebill__tonight">Tonight's role · ${r.tab}</p><p class="rolebill__pitch">${r.pitch}</p><ul>${r.points.map(p => `<li>${p}</li>`).join('')}</ul></div>
      <div class="rolebill__side">
        <div><p class="label">Core skills</p><div class="chips">${r.skills.map(s => `<span>${s}</span>`).join('')}</div></div>
        <a class="gbtn gbtn--solid" href="${r.resume}" target="_blank" rel="noopener">↓ Collect your stub: ${r.tab} resume</a>
      </div>`;
  }
  pro.querySelectorAll('.ticket').forEach(b => b.addEventListener('click', () => { showRole(b.dataset.role); window.__buzz && window.__buzz(10); }));
  showRole('product');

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
    b.className = 'nav__pro'; b.type = 'button'; b.textContent = '🎟 Recruiter view';
    b.addEventListener('click', openPro);
    nav.insertBefore(b, $('.nav__burger', nav));
  }

  /* ---------- stage lights ---------- */
  const light = document.createElement('div');
  light.className = 'stagelight'; light.setAttribute('aria-hidden', 'true');
  const hint = document.createElement('div');
  hint.className = 'lights-hint'; hint.textContent = matchMedia('(pointer: fine)').matches ? 'Move to light the stage' : 'Drag to light the stage';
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
  const ready = () => html.classList.toggle('lights-ready', scrollY > innerHeight * .7 || html.classList.contains('lights-on'));
  addEventListener('scroll', ready, { passive: true }); ready();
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
          <p>The Playbill: role-fit, projects, resume and contact in 60 seconds. No scrolling through dance videos.</p>
        </button>
        <button class="gate__card" data-pick="visitor">
          <span class="gate__icon">☾</span><small>Night</small><b>Just here for the show</b>
          <p>The full story: on stage, the Amrita years and the work, with the lights down.</p>
        </button>
      </div>
      <p class="gate__note">Recruiters: the 🎟 Recruiter view button is always in the top bar.</p>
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
