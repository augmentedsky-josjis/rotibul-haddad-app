'use strict';
/* Motion graphics. Hanya transform/opacity agar ringan di HP; mati bila reduced-motion. */
const FX = (() => {
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const STAR = '<svg viewBox="-50 -50 100 100"><rect x="-30" y="-30" width="60" height="60"/><rect x="-30" y="-30" width="60" height="60" transform="rotate(45)"/><circle r="17"/><circle r="47" stroke-dasharray="2 7"/></svg>';
  const el = (cls, html = '') => { const e = document.createElement('div'); e.className = cls; e.innerHTML = html; e.setAttribute('aria-hidden', 'true'); return e; };

  const bg = el('fx-bg');
  [1, 2, 3].forEach(n => bg.appendChild(el('fx-rosette r' + n, STAR)));
  for (let i = 0; i < 14; i++) {
    const p = el('fx-mote');
    p.style.cssText = `left:${(i * 37) % 100}%;animation-duration:${11 + (i % 5) * 3}s;animation-delay:${-i * 1.7}s;width:${5 + (i % 3) * 3}px;height:${5 + (i % 3) * 3}px`;
    bg.appendChild(p);
  }
  document.body.prepend(bg);
  document.querySelector('.home-hero')?.appendChild(el('fx-hero-star', STAR));
  document.querySelectorAll('.menu-card').forEach(c => c.appendChild(el('fx-tile-star', STAR)));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('fx-paused', document.hidden));

  // Kartu di bawah layar muncul saat digulir
  const io = 'IntersectionObserver' in window && new IntersectionObserver(list => list.forEach(x => {
    if (x.isIntersecting) { x.target.classList.add('fx-in'); io.unobserve(x.target); }
  }), { threshold: 0.12 });
  function reveal() {
    if (!io || calm()) return;
    document.querySelectorAll('#home-screen>.card, #home-screen>.section-title, .wirid-card').forEach(c => {
      if (c.dataset.fx) return;
      c.dataset.fx = '1';
      if (c.getBoundingClientRect().top > innerHeight) { c.classList.add('fx-wait'); io.observe(c); }
    });
  }

  function add(parent, node, ms) { parent.appendChild(node); setTimeout(() => node.remove(), ms); }
  function center(btn) { const r = btn.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, r.width / 2]; }
  function burst(btn, count, spread, ms) {
    const [x, y, rad] = center(btn);
    for (let i = 0; i < count; i++) {
      const s = el('fx-spark' + (i % 3 === 0 ? ' star' : ''), i % 3 === 0 ? STAR : '');
      const a = (Math.PI * 2 * i) / count + Math.random() * 0.5, d = rad + spread * (0.4 + Math.random() * 0.6);
      s.style.cssText = `left:${x}px;top:${y}px;--x0:${Math.cos(a) * rad * .8}px;--y0:${Math.sin(a) * rad * .8}px;--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;animation-duration:${ms}ms`;
      add(document.body, s, ms);
    }
  }
  function shock(btn, cls) {
    const [x, y, rad] = center(btn), ring = el('fx-shock ' + cls);
    ring.style.cssText = `left:${x - rad}px;top:${y - rad}px;width:${rad * 2}px;height:${rad * 2}px`;
    add(document.body, ring, 900);
  }
  function tap(btn) { if (calm()) return; shock(btn, ''); burst(btn, 6, 34, 500); }
  function celebrate(btn) {
    add(document.body, el('fx-toast', '<b lang="ar" dir="rtl">اَلْحَمْدُ لِلَّهِ</b><span>Target tercapai</span>'), 2200);
    if (calm()) return;
    shock(btn, 'big'); setTimeout(() => shock(btn, 'big'), 180);
    burst(btn, 30, 150, 1100);
  }
  return { reveal, tap, celebrate };
})();
