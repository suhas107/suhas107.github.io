/* Full-show effects for the beta. Desktop pointers only for the heavy ones;
   everything is skipped for people who prefer reduced motion. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const html = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  if (reduced) return;

  /* ---------- 1. SUHAS NETHI in gold particles ---------- */
  function particleName() {
    const name = $('.hero__name'), copy = $('.hero__copy');
    if (!name || !copy || !fine) return;
    const words = $$('.word', name);
    if (!words.length) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'pname'; canvas.setAttribute('aria-hidden', 'true');
    const hint = document.createElement('span');
    hint.className = 'pname-hint'; hint.textContent = 'Move through the name · click to scatter';
    copy.append(canvas, hint);
    const ctx = canvas.getContext('2d');
    const PAD = 70;
    let P = [], W = 0, H = 0, dpr = 1, mx = -9999, my = -9999, running = false, energy = 1;

    function build() {
      const cr = copy.getBoundingClientRect(), nr = name.getBoundingClientRect();
      const ox = nr.left - cr.left - PAD, oy = nr.top - cr.top - PAD;
      W = Math.ceil(nr.width + PAD * 2); H = Math.ceil(nr.height + PAD * 2);
      dpr = Math.min(2, devicePixelRatio || 1);
      Object.assign(canvas.style, { left: ox + 'px', top: oy + 'px', width: W + 'px', height: H + 'px' });
      canvas.width = W * dpr; canvas.height = H * dpr;
      hint.style.left = (nr.left - cr.left) + 'px'; hint.style.top = (nr.bottom - cr.top + 6) + 'px';

      const off = document.createElement('canvas'); off.width = W; off.height = H;
      const o = off.getContext('2d', { willReadFrequently: true });
      const fresh = [];
      words.forEach(w => {
        const cs = getComputedStyle(w), r = w.getBoundingClientRect();
        o.clearRect(0, 0, W, H);
        o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
        if ('letterSpacing' in o) o.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
        const m = o.measureText(w.textContent);
        const A = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * .9, D = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * .2;
        const x = r.left - nr.left + PAD, base = r.top - nr.top + PAD + (r.height - (A + D)) / 2 + A;
        const outline = w.classList.contains('word--outline');
        if (outline) { o.lineWidth = 2.5; o.strokeStyle = '#fff'; o.strokeText(w.textContent, x, base); }
        else { o.fillStyle = '#fff'; o.fillText(w.textContent, x, base); }
        const data = o.getImageData(0, 0, W, H).data;
        const gap = outline ? 3 : Math.max(3, Math.round(parseFloat(cs.fontSize) / 60));
        for (let y = 0; y < H; y += gap) for (let xx = 0; xx < W; xx += gap) {
          if (data[(y * W + xx) * 4 + 3] > 140) {
            const t = Math.random();
            const c = outline ? (t < .7 ? '#d8b25c' : '#f6e0a4') : (t < .82 ? '#f4ede0' : t < .95 ? '#f6e0a4' : '#ff3d8b');
            const jx = xx + (Math.random() - .5) * gap * .6, jy = y + (Math.random() - .5) * gap * .6;
            fresh.push({ hx: jx, hy: jy, x: jx, y: jy, vx: 0, vy: 0, c, s: outline ? 1.6 : 1.9 });
          }
        }
      });
      // keep current positions when rebuilding on resize
      P = fresh;
    }

    function frame() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const R = 95, R2 = R * R;
      energy = 0;
      for (const p of P) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < R2) { const d = Math.sqrt(d2) || 1, f = (R - d) / R * 5.2; p.vx += dx / d * f; p.vy += dy / d * f; }
        p.vx += (p.hx - p.x) * .055; p.vy += (p.hy - p.y) * .055;
        p.vx *= .82; p.vy *= .82;
        p.x += p.vx; p.y += p.vy;
        energy += Math.abs(p.vx) + Math.abs(p.vy);
        ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, p.s, p.s);
      }
      const near = mx > -R && mx < W + R && my > -R && my < H + R;
      if (energy > P.length * .02 || near) requestAnimationFrame(frame); else running = false;
    }
    const wake = () => { if (!running) { running = true; requestAnimationFrame(frame); } };

    addEventListener('pointermove', e => {
      if (!html.classList.contains('particles-on')) return;
      const r = canvas.getBoundingClientRect();
      mx = e.clientX - r.left; my = e.clientY - r.top;
      if (mx > -120 && mx < W + 120 && my > -120 && my < H + 120) wake();
    }, { passive: true });
    $('.hero').addEventListener('click', e => {
      if (!html.classList.contains('particles-on') || e.target.closest('a, button')) return;
      for (const p of P) { const a = Math.random() * Math.PI * 2, v = 10 + Math.random() * 26; p.vx += Math.cos(a) * v; p.vy += Math.sin(a) * v; }
      wake();
    });
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (html.classList.contains('particles-on')) { build(); wake(); } }, 200); });

    // start once the hero intro has finished sliding the words in
    const start = () => {
      const settled = words.every(w => { const t = getComputedStyle(w).transform; return t === 'none' || /^matrix\(1, 0, 0, 1, 0, 0\)$/.test(t); });
      if (!settled) return setTimeout(start, 250);
      (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
        build();
        // entrance: particles drift in from a gentle scatter, then settle exactly on the letters
        for (const p of P) { p.x = p.hx + (Math.random() - .5) * 60; p.y = p.hy + (Math.random() - .5) * 60; }
        html.classList.add('particles-on'); wake();
      });
    };
    setTimeout(start, 1800);
  }

  /* ---------- 2. code-scramble on headings ---------- */
  function scramble() {
    const GLYPHS = '!<>-_\\/[]{}=+*^?#01ABCDEF';
    const targets = $$('main .h2, main .display, main .h3, main .contact__big');
    const run = el => {
      const nodes = [];
      const walk = n => n.childNodes.forEach(c => c.nodeType === 3 ? (c.textContent.trim() && nodes.push(c)) : walk(c));
      walk(el);
      const orig = nodes.map(n => n.textContent);
      const dur = 750, t0 = performance.now();
      el.classList.add('scrambling');
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur);
        nodes.forEach((n, i) => {
          const s = orig[i], cut = Math.floor(s.length * k);
          n.textContent = s.slice(0, cut) + [...s.slice(cut)].map(ch => /\s/.test(ch) ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0]).join('');
        });
        if (k < 1) requestAnimationFrame(tick); else { nodes.forEach((n, i) => n.textContent = orig[i]); el.classList.remove('scrambling'); }
      };
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); setTimeout(() => run(e.target), 180); } }), { threshold: .6 });
    targets.forEach(t => io.observe(t));
  }

  /* ---------- 3. stage-light sweep as each act begins ---------- */
  function sweeps() {
    const secs = ['#story', '#stage', '#journey', '#work', '#contact'].map(s => $(s)).filter(Boolean);
    let last = 0;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || html.classList.contains('pro-open')) return;
      io.unobserve(e.target);
      const now = performance.now(); if (now - last < 900) return; last = now;
      const s = document.createElement('div'); s.className = 'sweep'; s.innerHTML = '<i></i><i></i>';
      document.body.appendChild(s); setTimeout(() => s.remove(), 1700);
    }), { threshold: .18 });
    secs.forEach(s => io.observe(s));
  }

  /* ---------- 4. 3D tilt with a gold shine ---------- */
  function tilt(root = document) {
    if (!fine) return;
    $$('.mini, .project__shot, .pcard', root).forEach(el => {
      if (el.dataset.tilt) return; el.dataset.tilt = '1';
      el.classList.add('tilt', 'tilt-shine');
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        const ax = -(py - .5), ay = (px - .5), mag = Math.min(1, Math.hypot(ax, ay) * 2);
        el.style.setProperty('--tx', ax.toFixed(3)); el.style.setProperty('--ty', ay.toFixed(3));
        el.style.setProperty('--ta', (mag * (el.classList.contains('project__shot') ? 5 : 8)).toFixed(2) + 'deg');
        el.style.setProperty('--mx', (px * 100) + '%'); el.style.setProperty('--my', (py * 100) + '%');
        el.classList.add('is-tilting');
      });
      el.addEventListener('pointerleave', () => { el.classList.remove('is-tilting'); el.style.setProperty('--ta', '0deg'); });
    });
  }

  /* ---------- 5. curtain wipe when jumping between sections ---------- */
  function wipes() {
    const w = document.createElement('div'); w.className = 'wipe'; w.setAttribute('aria-hidden', 'true');
    w.innerHTML = '<span></span><span></span>'; document.body.appendChild(w);
    let busy = false;
    document.addEventListener('click', e => {
      const a = e.target.closest('.nav__links a[href^="#"], .menu a[href^="#"], .hero__cta a[href^="#"]');
      if (!a || busy || a.getAttribute('href') === '#top') return;
      busy = true; w.classList.add('is-closed');
      setTimeout(() => w.classList.remove('is-closed'), 620);
      setTimeout(() => { busy = false; }, 1200);
    }, true);
  }

  const go = () => { particleName(); scramble(); sweeps(); tilt(); wipes(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  // the Playbill is built by beta.js; give its cards the same tilt
  setTimeout(() => tilt($('.pro') || document), 600);
})();
