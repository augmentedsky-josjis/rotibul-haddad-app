'use strict';
const AMALAN = {
  rotib: { title: 'Rotibul Haddad', note: "Dibaca ba'da Maghrib", items: ROTIB_ITEMS },
  fatih: { title: 'Sholawat Fatih', note: 'Dibaca 111x sehari', items: [
    { text: 'اَللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، الْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، الْهَادِي إِلَى صِرَاطٍ مُسْتَقِيمٍ، صَلَّى اللهُ عَلَى آلِهِ وَأَصْحَابِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ', count: 111 } ] },
  doa: { title: 'Doa Dipermudah Urusan', note: 'Dibaca 3x setelah sholat fardhu', items: [
    { text: 'اَللَّهُمَّ سَخِّرْ لِي جَمِيعَ خَلْقِكَ عَلَى مَحَبَّتِي وَمَوَدَّتِي وَقَضَاءِ حَاجَتِي، نَصْرٌ مِنَ اللهِ وَفَتْحٌ قَرِيبٌ', count: 3 } ] },
  tahajjud: { title: 'Wirid Tahajjud', note: 'Kelancaran rizki dan kecerdasan',
    intro: { label: 'Contoh Tawassul (sebelum Al-Fatihah)',
      text: 'إِلَى حَضْرَةِ النَّبِيِّ الْمُصْطَفَى مُحَمَّدٍ صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ، وَإِلَى أَرْوَاحِ مَشَايِخِنَا: أَبَاهْ حَسَن، وَكِيَاهِي بَدْرُ الصَّلَاح، وَغُوسْ دُور، وَكِيَاهِي هَاشِمْ أَشْعَرِي، رَضِيَ اللهُ عَنْهُمْ أَجْمَعِينَ، شَيْءٌ لِلَّهِ لَهُمُ الْفَاتِحَةُ',
      hint: 'Contoh saja, silakan disesuaikan dengan ijazah guru masing-masing.' },
    items: [
    { label: 'Al-Fatihah', text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ﴿١﴾ الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ﴿٢﴾ الرَّحْمَٰنِ الرَّحِيمِ ﴿٣﴾ مَالِكِ يَوْمِ الدِّينِ ﴿٤﴾ إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ﴿٥﴾ اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ﴿٦﴾ صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ ﴿٧﴾', count: 41,
      hint: 'Al-Fatihah terakhir: إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ dibaca tiga kali sambil tafakur hajatnya. Tangan kanan ke dada kiri agar rizki lancar, atau tangan kiri ke kanan untuk kecerdasan.' },
    { label: 'Ya Fattah', text: 'يَا فَتَّاحُ', count: 71 },
    { label: 'Khazaainus Samawati wal Ardh', text: 'خَزَائِنُ السَّمَاوَاتِ وَالْأَرْضِ', count: 71 },
    { label: 'Al-Fatihah untuk', text: 'Abah Hasan, Kyai Badrussoleh, Gus Dur, Kyai Hasyim Asy\'ari, Nabi Muhammad', count: 1, latin: true } ] }
};
const $ = s => document.querySelector(s);
const AMALAN_META = {
  rotib: { title: 'Rotibul Haddad', defTime: '18:15', body: "Waktunya membaca Rotib ba'da Maghrib" },
  fatih: { title: 'Sholawat Fatih', defTime: '05:00', body: 'Waktunya membaca Sholawat Fatih 111x' },
  doa: { title: 'Doa Dipermudah Urusan', defTime: '12:15', body: 'Baca doa dipermudah urusan 3x setelah sholat fardhu' },
  tahajjud: { title: 'Wirid Tahajjud', defTime: '03:00', body: 'Waktunya wirid tahajjud' }
};
const SKEY = 'wirid-settings';           // lama: {vibrate,sound} (+dark,arabicSize baru, kompatibel)
const RKEY = 'rotib-reminder';           // lama: {enabled,time} — dimigrasi, tidak dihapus
const HKEY = 'wirid-history-v2';         // { 'YYYY-MM-DD': {done:{key:true}, taps:n} }
const TKEY = 'wirid-targets-v2';         // {key:[target per item]}
const REMKEY = 'wirid-reminders-v2';     // {key:{enabled,time}}
const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const loadJSON = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) ?? fb; } catch { return fb; } };
const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

function loadSettings() {
  return Object.assign({ vibrate: true, sound: true, dark: false, arabicSize: 30 }, loadJSON(SKEY, {}));
}
function applySettings() {
  const st = loadSettings();
  document.body.classList.toggle('dark', !!st.dark);
  document.documentElement.style.setProperty('--arabic-size', st.arabicSize + 'px');
  $('#opt-vibrate').checked = st.vibrate; $('#opt-sound').checked = st.sound;
  $('#opt-dark').checked = !!st.dark; $('#opt-arabic').value = st.arabicSize;
  $('#arabic-size-val').textContent = st.arabicSize;
}
function patchSettings(p) { saveJSON(SKEY, Object.assign(loadSettings(), p)); applySettings(); }

/* ---------- Riwayat, streak, statistik, kalender ---------- */
function loadHistory() { return loadJSON(HKEY, {}); }
function todayRec(h) { const k = dayKey(); h[k] = h[k] || { done: {}, taps: 0 }; return h[k]; }
function markDone(key) {
  const h = loadHistory(); todayRec(h).done[key] = true; saveJSON(HKEY, h); renderHome();
}
function addTap() {
  const h = loadHistory(); todayRec(h).taps++; saveJSON(HKEY, h);
}
function streakOf(h) {
  let n = 0; const d = new Date();
  if (!h[dayKey(d)]?.done || !Object.keys(h[dayKey(d)].done).length) d.setDate(d.getDate() - 1);
  while (h[dayKey(d)]?.done && Object.keys(h[dayKey(d)].done).length) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
const DAY_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
function renderHome() {
  const h = loadHistory(), today = dayKey(), doneToday = h[today]?.done || {};
  $('#hero-date').textContent = new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const st = streakOf(h);
  $('#streak-chip').textContent = st + ' hari beruntun';
  $('#streak-sub').textContent = Object.keys(doneToday).length
    ? 'Hari ini sudah ' + Object.keys(doneToday).length + ' amalan selesai. Istiqomah terus.'
    : 'Selesaikan amalan hari ini untuk memulai streak.';
  $('#today-chip').textContent = Object.keys(doneToday).length + '/4 hari ini';
  // Baris minggu (Senin–Minggu minggu ini)
  const now = new Date(), monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  $('#week-row').innerHTML = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday); d.setDate(monday.getDate() + i);
    const done = h[dayKey(d)]?.done && Object.keys(h[dayKey(d)].done).length;
    return `<div class="day-dot${done ? ' done' : ''}${dayKey(d) === today ? ' today' : ''}"><b>${done ? '✓' : d.getDate()}</b><span>${DAY_ID[d.getDay()]}</span></div>`;
  }).join('');
  document.querySelectorAll('[data-open]').forEach(b => b.classList.toggle('is-done', !!doneToday[b.dataset.open]));
  // Statistik 7 hari
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return d; });
  const taps = days.map(d => h[dayKey(d)]?.taps || 0), max = Math.max(1, ...taps);
  $('#stats-bars').innerHTML = days.map((d, i) =>
    `<div class="stat-col"><b>${taps[i] || ''}</b><div class="stat-bar" style="height:${Math.max(5, taps[i] / max * 78)}px"></div><span>${DAY_ID[d.getDay()]}</span></div>`).join('');
  const totalTaps = taps.reduce((a, b) => a + b, 0);
  const totalDone = days.reduce((a, d) => a + Object.keys(h[dayKey(d)]?.done || {}).length, 0);
  $('#stats-chip').textContent = totalTaps + ' ketukan';
  $('#stats-sub').textContent = '7 hari terakhir: ' + totalTaps + ' ketukan counter, ' + totalDone + ' amalan selesai.';
  // Kalender bulan ini
  const y = now.getFullYear(), m = now.getMonth(), first = new Date(y, m, 1), dim = new Date(y, m + 1, 0).getDate();
  $('#cal-chip').textContent = now.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  let cells = '<span></span>'.repeat((first.getDay() + 6) % 7);
  for (let d = 1; d <= dim; d++) {
    const k = dayKey(new Date(y, m, d)), done = h[k]?.done && Object.keys(h[k].done).length;
    cells += `<div class="cal-cell${done ? ' done' : ''}${k === today ? ' today' : ''}">${done ? '✓' : d}</div>`;
  }
  $('#cal-grid').innerHTML = cells;
  const rd = $('#rotib-done');
  rd.textContent = doneToday.rotib ? '✓ Rotib selesai hari ini' : '✓ Selesai hari ini';
}

/* ---------- Navigasi ---------- */
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function show(id) {
  document.body.classList.remove('focus');
  const dir = id === 'home-screen' ? 'enter-back' : 'enter-forward';
  document.querySelectorAll('.screen').forEach(e => {
    e.classList.remove('enter-forward', 'enter-back');
    e.classList.toggle('screen--active', e.id === id);
    if (e.id === id && !reducedMotion()) { void e.offsetWidth; e.classList.add(dir); }
  });
  const rotib = id === 'rotib';
  const vc = $('#viewer-container');
  vc.classList.remove('enter-forward');
  if (rotib && !reducedMotion()) { vc.hidden = false; void vc.offsetWidth; vc.classList.add('enter-forward'); }
  $('#viewer-container').hidden = !rotib;
  $('#bottom-bar').hidden = !rotib;
  $('#rotib-done').hidden = !rotib;
  if (rotib) document.querySelectorAll('.screen').forEach(e => e.classList.remove('screen--active'));
  if (id === 'home-screen') renderHome();
  window.scrollTo(0, 0);
}
document.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', () => {
  openWirid(b.dataset.open);
}));
$('#btn-home').addEventListener('click', () => show('home-screen'));
// PDF asli tetap bisa dibuka sebagai rujukan
const openPdf = () => { show('rotib'); window.dispatchEvent(new Event('resize')); };
const back = document.createElement('button');
back.className = 'btn-back btn-back--float'; back.textContent = '‹ Menu Amalan';
back.addEventListener('click', () => show('home-screen'));
document.body.appendChild(back);
new MutationObserver(() => { back.hidden = $('#viewer-container').hidden; })
  .observe($('#viewer-container'), { attributes: true, attributeFilter: ['hidden'] });
back.hidden = true;
$('#rotib-done').addEventListener('click', () => { markDone('rotib'); feedback(true); });

/* ---------- Efek getar & suara ---------- */
let audioCtx = null, master = null;
// Konteks dibuat ulang bila ditutup sistem; resume bila 'suspended'/'interrupted'
async function audioReady() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  try {
    if (!audioCtx || audioCtx.state === 'closed') {
      audioCtx = new AC();
      master = audioCtx.createDynamicsCompressor();
      master.connect(audioCtx.destination);
    }
    if (audioCtx.state !== 'running') await audioCtx.resume();
  } catch (_) { return false; }
  return audioCtx.state === 'running';
}
document.addEventListener('pointerdown', () => { if (loadSettings().sound) audioReady(); }, { passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden && audioCtx) audioReady(); });

// notes: [frekuensi, durasi, jeda, volume]. Dijadwalkan setelah konteks benar-benar jalan.
async function play(notes, type = 'sine') {
  if (!await audioReady()) return false;
  const now = audioCtx.currentTime + 0.01;
  for (const [freq, dur, delay, gain] of notes) {
    const o = audioCtx.createOscillator(), g = audioCtx.createGain(), t = now + delay;
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.006); // attack: tanpa bunyi "klik" pecah
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }
  return true;
}
const tapSound = () => play([[880, .09, 0, .35]], 'triangle');
const doneSound = () => play([[880, .25, 0, .3], [1174.66, .3, .13, .3], [1567.98, .5, .26, .3]]);

// Durasi eksplisit (ms): lebih terasa daripada impact LIGHT
async function buzz(pattern) {
  const native = window.Capacitor?.Plugins?.WiridNative, hp = window.Capacitor?.Plugins?.Haptics;
  try {
    if (native) { await native.vibrate({ pattern }); return true; }
    if (hp) {
      for (let i = 0; i < pattern.length; i += 2) {
        await hp.vibrate({ duration: pattern[i] });
        if (i + 1 < pattern.length) await new Promise(r => setTimeout(r, pattern[i] + pattern[i + 1]));
      }
      return true;
    }
    return !!navigator.vibrate?.(pattern);
  } catch (_) { return false; }
}
function feedback(done) {
  const st = loadSettings();
  if (st.vibrate) buzz(done ? [90, 70, 90, 70, 220] : [35]);
  if (st.sound) done ? doneSound() : tapSound();
}

/* ---------- Layar amalan + counter + target + mode fokus ---------- */
function targetsFor(key) {
  const saved = loadJSON(TKEY, {})[key] || [];
  return AMALAN[key].items.map((it, i) => Math.max(1, saved[i] || it.count));
}
let currentKey = null;
function openWirid(key) {
  currentKey = key;
  const a = AMALAN[key], targets = targetsFor(key);
  $('#wirid-content').innerHTML =
    `<div class="wirid-head"><h2 class="wirid-title">${a.title}</h2><p class="wirid-note">${a.note}</p>
     <div class="wirid-actions">
       <button class="btn" id="btn-focus" type="button">Mode Fokus</button>
       <button class="btn light focus-exit" id="btn-focus-exit" type="button">Keluar Fokus</button>
       <button class="btn ghost" id="btn-mark" type="button">✓ Tandai Selesai</button>
       ${key === 'rotib' ? '<button class="btn ghost" id="btn-pdf" type="button">Kitab PDF</button>' : ''}
     </div></div>` +
    (a.intro ? `<article class="wirid-card tawassul"><h3>${a.intro.label}</h3><p class="arabic arabic-text" lang="ar" dir="rtl">${a.intro.text}</p><p class="hint">${a.intro.hint}</p></article>` : '') +
    a.items.map((it, i) => `
    <article class="wirid-card${key === 'rotib' ? ' compact' : ''}" data-card="${i}" style="animation-delay:${Math.min(i, 5) * 70}ms">
      ${it.label ? `<h3>${it.label}</h3>` : ''}
      <p class="${it.latin ? 'latin-text' : 'arabic arabic-text'}" ${it.latin ? '' : 'lang="ar" dir="rtl"'}>${it.text}</p>
      ${it.hint ? `<p class="hint">${it.hint}</p>` : ''}
      ${key === 'rotib' && it.count === 1 ? '' : `
      <div class="target-row"><span>Target hari ini</span><span class="sp"></span>
        <span class="stepper"><button type="button" data-tdec="${i}" aria-label="Kurangi target">−</button><b data-tval="${i}">${targets[i]}x</b><button type="button" data-tinc="${i}" aria-label="Tambah target">+</button></span>
      </div>
      <div class="counter-row">
        <button class="counter-main" data-count="${i}" type="button" aria-label="Ketuk untuk menghitung">
          <svg class="counter-ring" viewBox="0 0 168 168"><circle class="ring-bg" cx="84" cy="84" r="78"></circle><circle class="ring-fg" cx="84" cy="84" r="78"></circle></svg>
          <span class="counter-num">0</span>
          <span class="counter-label">ketuk · target ${targets[i]}</span>
        </button>
        <button class="counter-btn" data-reset="${i}" type="button">↺ Ulang</button>
      </div>`}
    </article>`).join('');
  const counts = a.items.map(() => 0);
  const counted = [...document.querySelectorAll('[data-count]')].map(b => +b.dataset.count);
  const checkAllDone = () => { if (counted.every(i => counts[i] >= targets[i])) markDone(key); };
  document.querySelectorAll('[data-count]').forEach(btn => {
    const i = +btn.dataset.count, ring = btn.querySelector('.ring-fg'), CIRC = 2 * Math.PI * 78;
    ring.style.strokeDasharray = CIRC; ring.style.strokeDashoffset = CIRC;
    const render = () => {
      btn.querySelector('.counter-num').textContent = counts[i];
      btn.querySelector('.counter-label').textContent = 'ketuk · target ' + targets[i];
      ring.style.strokeDashoffset = CIRC * (1 - Math.min(1, counts[i] / targets[i]));
      btn.classList.toggle('done', counts[i] >= targets[i]);
    };
    btn._render = render; render();
    btn.addEventListener('click', e => {
      document.querySelectorAll('.wirid-card').forEach(c => c.classList.toggle('focus-active', c.dataset.card === String(i)));
      const reached = counts[i] < targets[i] && counts[i] + 1 === targets[i];
      if (counts[i] < targets[i]) { counts[i]++; addTap(); }
      render();
      const num = btn.querySelector('.counter-num');
      num.classList.remove('tick'); void num.offsetWidth; num.classList.add('tick');
      const r = btn.getBoundingClientRect(), rip = document.createElement('span');
      rip.className = 'ripple';
      const d = Math.max(r.width, r.height);
      rip.style.width = rip.style.height = d + 'px';
      rip.style.left = (e.clientX - r.left) + 'px'; rip.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(rip); setTimeout(() => rip.remove(), 600);
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
      if (reached) {
        feedback(true); checkAllDone(); FX.celebrate(btn);
        const card = btn.closest('.wirid-card'), after = card.nextElementSibling;
        if (key === 'rotib' && after?.dataset.card) setTimeout(() => {
          if (!card.isConnected || !btn.offsetParent) return;
          if (document.body.classList.contains('focus')) focusStep(1);
          else after.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 900);
      }
      else { feedback(false); FX.tap(btn); }
    });
    btn.closest('.wirid-card').querySelector('[data-reset]').addEventListener('click', () => { counts[i] = 0; render(); });
  });
  const bumpTarget = (i, delta) => {
    targets[i] = Math.max(1, targets[i] + delta);
    const all = loadJSON(TKEY, {}); all[key] = targets; saveJSON(TKEY, all);
    document.querySelector(`[data-tval="${i}"]`).textContent = targets[i] + 'x';
    document.querySelector(`[data-count="${i}"]`)._render();
  };
  document.querySelectorAll('[data-tinc]').forEach(b => b.addEventListener('click', () => bumpTarget(+b.dataset.tinc, 1)));
  document.querySelectorAll('[data-tdec]').forEach(b => b.addEventListener('click', () => bumpTarget(+b.dataset.tdec, -1)));
  $('#btn-pdf')?.addEventListener('click', openPdf);
  const nav = document.createElement('div');
  nav.className = 'focus-nav';
  nav.innerHTML = '<button type="button" class="btn light">‹ Sebelum</button><span></span><button type="button" class="btn light">Lanjut ›</button>';
  $('#wirid-content').appendChild(nav);
  const cards = [...document.querySelectorAll('.wirid-card[data-card]')];
  nav.hidden = cards.length < 2;
  const focusOn = i => {
    document.querySelectorAll('.wirid-card').forEach(c => c.classList.toggle('focus-active', c === cards[i]));
    nav.querySelector('span').textContent = (i + 1) + ' / ' + cards.length;
    window.scrollTo(0, 0);
  };
  function focusStep(d) {
    const i = cards.findIndex(c => c.classList.contains('focus-active'));
    focusOn(Math.max(0, Math.min(cards.length - 1, i + d)));
  }
  const [prev, next] = nav.querySelectorAll('button');
  prev.addEventListener('click', () => focusStep(-1));
  next.addEventListener('click', () => focusStep(1));
  $('#btn-focus').addEventListener('click', () => {
    // mulai dari bacaan pertama yang sedang tampak
    const i = Math.max(0, cards.findIndex(c => c.getBoundingClientRect().bottom > 160));
    document.body.classList.add('focus');
    focusOn(i);
  });
  $('#btn-focus-exit').addEventListener('click', () => document.body.classList.remove('focus'));
  $('#btn-mark').addEventListener('click', () => { markDone(key); feedback(true); $('#btn-mark').textContent = '✓ Selesai hari ini'; });
  show('wirid-screen');
  FX.reveal();
}

/* ---------- Pengingat per amalan (migrasi dari rotib-reminder lama) ---------- */
function loadReminders() {
  let r = loadJSON(REMKEY, null);
  if (!r) {
    r = {};
    const old = loadJSON(RKEY, null);
    for (const k in AMALAN_META) r[k] = { enabled: false, time: AMALAN_META[k].defTime };
    if (old) r.rotib = { enabled: !!old.enabled, time: old.time || '18:15' };
    saveJSON(REMKEY, r);
  }
  return r;
}
function renderReminders() {
  const r = loadReminders();
  $('#reminder-card').innerHTML = Object.keys(AMALAN_META).map(k => `
    <div class="rem-row"><span class="rem-name">${AMALAN_META[k].title}</span>
      <label class="switch"><input type="checkbox" data-rem-on="${k}" ${r[k].enabled ? 'checked' : ''} aria-label="Aktifkan pengingat ${AMALAN_META[k].title}"><span></span></label>
      <input type="time" data-rem-time="${k}" value="${r[k].time}" aria-label="Jam pengingat ${AMALAN_META[k].title}">
      <select data-rem-mode="${k}" aria-label="Jenis pengingat ${AMALAN_META[k].title}">
        <option value="notif">Notifikasi</option><option value="alarm" ${r[k].alarm ? 'selected' : ''}>Alarm</option>
      </select>
    </div>`).join('') +
    `<div class="btn-row"><button class="btn" id="btn-test-alarm" type="button">Tes Alarm (1 menit)</button></div>
     <p class="sub" style="margin:10px 0 0" id="reminder-status">Perubahan tersimpan otomatis.</p>`;
  $('#reminder-card').querySelectorAll('input,select').forEach(el => el.addEventListener('change', saveReminders));
  $('#btn-test-alarm').addEventListener('click', async () => {
    const native = window.Capacitor?.Plugins?.WiridNative;
    if (!native) return remStatus('Alarm hanya tersedia di aplikasi Android.');
    if (!await allowNotifications()) return remStatus('Izin notifikasi ditolak. Aktifkan di Pengaturan HP.');
    try { await native.testAlarm(); remStatus('Alarm tes berbunyi 1 menit lagi. Boleh kunci layar.'); }
    catch (e) { remStatus('Gagal: ' + e.message); }
  });
}
const remStatus = text => { const p = $('#reminder-status'); if (p) p.textContent = text; };
async function allowNotifications() {
  const cap = window.Capacitor?.Plugins?.LocalNotifications;
  if (cap) return (await cap.requestPermissions().catch(() => null))?.display === 'granted';
  if ('Notification' in window) return (await Notification.requestPermission().catch(() => null)) === 'granted';
  return false;
}
async function saveReminders() {
  const out = {};
  for (const k in AMALAN_META) out[k] = {
    enabled: $(`[data-rem-on="${k}"]`).checked,
    time: $(`[data-rem-time="${k}"]`).value || AMALAN_META[k].defTime,
    alarm: $(`[data-rem-mode="${k}"]`).value === 'alarm'
  };
  saveJSON(REMKEY, out);
  saveJSON(RKEY, { enabled: out.rotib.enabled, time: out.rotib.time });
  if (Object.values(out).some(x => x.enabled) && !await allowNotifications())
    return remStatus('Tersimpan, tetapi izin notifikasi belum diberikan sehingga tidak akan muncul.');
  try { await scheduleReminders(); remStatus('Tersimpan.'); }
  catch (e) { remStatus('Gagal menjadwalkan: ' + e.message); }
}
async function scheduleReminders() {
  const r = loadReminders(), keys = Object.keys(AMALAN_META);
  const cap = window.Capacitor?.Plugins?.LocalNotifications, native = window.Capacitor?.Plugins?.WiridNative;
  const items = keys.filter(k => r[k].enabled).map(k => {
    const [hour, minute] = r[k].time.split(':').map(Number);
    return { id: keys.indexOf(k) + 1, hour, minute, alarm: !!r[k].alarm && !!native,
      title: AMALAN_META[k].title, body: AMALAN_META[k].body };
  });
  if (native) await native.setAlarms({ alarms: items.filter(x => x.alarm) });
  if (cap) {
    await cap.cancel({ notifications: keys.map((_, i) => ({ id: i + 1 })) }).catch(() => {});
    const notifications = items.filter(x => !x.alarm).map(x => (
      { id: x.id, title: x.title, body: x.body, schedule: { on: { hour: x.hour, minute: x.minute }, allowWhileIdle: true } }));
    if (notifications.length) await cap.schedule({ notifications });
  }
}
setInterval(() => {  // fallback saat aplikasi terbuka (web/browser)
  const r = loadReminders(), now = new Date();
  const hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  for (const k in AMALAN_META) {
    if (r[k].enabled && hhmm === r[k].time && localStorage.getItem(REMKEY + '-fired-' + k) !== dayKey()) {
      localStorage.setItem(REMKEY + '-fired-' + k, dayKey());
      if ('Notification' in window && Notification.permission === 'granted')
        new Notification("Wirid-wirid As-Sa'idiyyah 2", { body: AMALAN_META[k].body });
    }
  }
}, 20000);

/* ---------- Pengaturan + ekspor/impor ---------- */
$('#btn-test-vibrate').addEventListener('click', async () => {
  const ok = await buzz([90, 70, 220]);
  $('#feedback-status').textContent = ok
    ? 'Perintah getar terkirim. Jika tidak terasa, cek pengaturan getaran dan mode hemat baterai HP.'
    : 'Getar tidak didukung atau ditolak perangkat ini.';
});
$('#btn-test-sound').addEventListener('click', async () => {
  const ok = await doneSound();
  $('#feedback-status').textContent = ok
    ? 'Bunyi tes dimainkan. Jika senyap, naikkan volume MEDIA.'
    : 'Audio belum bisa dijalankan. Ketuk sekali lagi.';
});
$('#opt-vibrate').addEventListener('change', e => { patchSettings({ vibrate: e.target.checked }); feedback(false); });
$('#opt-sound').addEventListener('change', e => { patchSettings({ sound: e.target.checked }); feedback(false); });
$('#opt-dark').addEventListener('change', e => patchSettings({ dark: e.target.checked }));
$('#theme-btn').addEventListener('click', () => patchSettings({ dark: !loadSettings().dark }));
$('#opt-arabic').addEventListener('input', e => patchSettings({ arabicSize: +e.target.value }));
const DATA_KEYS = [SKEY, RKEY, HKEY, TKEY, REMKEY, 'ratibul_haddad_reader_state_v1'];
$('#btn-export').addEventListener('click', async () => {
  const data = { app: 'wirid-as-saidiyyah-2', exportedAt: new Date().toISOString(), data: {} };
  DATA_KEYS.forEach(k => { const v = localStorage.getItem(k); if (v !== null) data.data[k] = v; });
  const native = window.Capacitor?.Plugins?.WiridNative;
  if (native) {
    try {
      const r = await native.saveBackup({ name: 'wirid-backup-' + Date.now() + '.json', text: JSON.stringify(data) });
      $('#data-status').textContent = 'Cadangan tersimpan di ' + r.location + '.';
    } catch (e) { $('#data-status').textContent = 'Gagal menyimpan cadangan: ' + e.message; }
    return;
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'wirid-backup-' + dayKey() + '.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  $('#data-status').textContent = 'Backup terunduh. Simpan file-nya untuk pindah HP.';
});
$('#btn-import').addEventListener('click', () => $('#import-file').click());
$('#import-file').addEventListener('change', async e => {
  const f = e.target.files[0]; if (!f) return;
  try {
    const parsed = JSON.parse(await f.text());
    const data = parsed.data || parsed;
    let n = 0;
    DATA_KEYS.forEach(k => { if (typeof data[k] === 'string') { localStorage.setItem(k, data[k]); n++; } });
    if (!n) throw new Error('kosong');
    applySettings(); renderReminders(); renderHome();
    $('#data-status').textContent = 'Data berhasil diimpor (' + n + ' bagian).';
  } catch { $('#data-status').textContent = 'File tidak valid, impor dibatalkan. Data lama tetap aman.'; }
  e.target.value = '';
});

/* ---------- Tombol kembali Android ----------
   Back dari fokus/PDF/amalan kembali ke menu, bukan keluar.
   Keluar hanya: tutup dari recent apps, back 2x di home, tombol Keluar. */
let lastBackAt = 0, toastTimer = null;
function showToast(text) {
  let t = $('#app-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'app-toast'; t.setAttribute('role', 'status');
    t.style.cssText = 'position:fixed;left:50%;bottom:96px;transform:translateX(-50%);' +
      'background:#111;color:#fff;padding:12px 20px;border-radius:999px;font-size:15px;' +
      'z-index:9999;opacity:0;transition:opacity .25s;pointer-events:none;max-width:88vw;text-align:center';
    document.body.appendChild(t);
  }
  t.textContent = text;
  requestAnimationFrame(() => { t.style.opacity = '1'; });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.style.opacity = '0'; }, 2000);
}
function exitApp() {
  const native = window.Capacitor?.Plugins?.WiridNative;
  if (native?.exitApp) native.exitApp();
  else showToast('Tutup aplikasi dari tab/recent apps.');
}
function handleBack() {
  if (document.body.classList.contains('focus')) {   // mode fokus -> layar amalan
    document.body.classList.remove('focus'); return;
  }
  if (!$('#viewer-container').hidden) { show('home-screen'); return; }  // PDF -> menu
  if ($('#wirid-screen').classList.contains('screen--active')) { show('home-screen'); return; }
  const now = Date.now();                              // di home: back 2x untuk keluar
  if (now - lastBackAt < 2000) { exitApp(); return; }
  lastBackAt = now;
  showToast('Tekan sekali lagi untuk keluar');
}
window.__wiridBack = handleBack;   // dipanggil MainActivity.onBackPressed()
$('#btn-exit').addEventListener('click', exitApp);

/* ---------- Mulai ---------- */
applySettings();
renderReminders();
renderHome();
scheduleReminders().catch(() => {});
/* Splash intro singkat, lalu stagger kartu home; hormati reduced-motion */
(function intro() {
  const splash = $('#splash');
  if (!splash) { document.body.classList.remove('intro'); return; }
  if (reducedMotion()) { splash.remove(); document.body.classList.remove('intro'); return; }
  let closed = false;
  const close = () => {
    if (closed) return; closed = true;
    splash.classList.add('gone');
    setTimeout(() => { splash.remove(); document.body.classList.remove('intro'); FX.reveal(); }, 450);
  };
  splash.addEventListener('click', close);
  setTimeout(close, 1700);
})();
