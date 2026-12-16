'use strict';
const AMALAN = {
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
  return Object.assign({ vibrate: true, sound: true, alarm: true, dark: false, arabicSize: 30 }, loadJSON(SKEY, {}));
}
function applySettings() {
  const st = loadSettings();
  document.body.classList.toggle('dark', !!st.dark);
  document.documentElement.style.setProperty('--arabic-size', st.arabicSize + 'px');
  $('#opt-vibrate').checked = !!st.vibrate; $('#opt-sound').checked = !!st.sound; $('#opt-alarm').checked = st.alarm !== false;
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
  b.dataset.open === 'rotib' ? show('rotib') : openWirid(b.dataset.open);
}));
$('#btn-home').addEventListener('click', () => show('home-screen'));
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
  const hp = window.Capacitor?.Plugins?.Haptics;
  try {
    if (hp) {
      for (let i = 0; i < pattern.length; i += 2) {
        await hp.vibrate({ duration: pattern[i] });
        if (i + 1 < pattern.length) await new Promise(r => setTimeout(r, pattern[i] + pattern[i + 1]));
      }
      return true;
    }
    return !!navigator.vibrate?.(pattern);
  } catch (_) { try { return !!navigator.vibrate?.(pattern); } catch { return false; } }
}
function feedback(done) {
  const st = loadSettings();
  if (st.vibrate) buzz(done ? [90, 70, 90, 70, 220] : [50]);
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
     </div></div>` +
    (a.intro ? `<article class="wirid-card tawassul"><h3>${a.intro.label}</h3><p class="arabic arabic-text" lang="ar" dir="rtl">${a.intro.text}</p><p class="hint">${a.intro.hint}</p></article>` : '') +
    a.items.map((it, i) => `
    <article class="wirid-card" data-card="${i}" style="animation-delay:${i * 70}ms">
      ${it.label ? `<h3>${it.label}</h3>` : ''}
      <p class="${it.latin ? 'latin-text' : 'arabic arabic-text'}" ${it.latin ? '' : 'lang="ar" dir="rtl"'}>${it.text}</p>
      ${it.hint ? `<p class="hint">${it.hint}</p>` : ''}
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
      </div>
    </article>`).join('');
  const counts = a.items.map(() => 0);
  const checkAllDone = () => { if (counts.every((n, i) => n >= targets[i])) markDone(key); };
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
      if (reached) { feedback(true); checkAllDone(); FX.celebrate(btn); }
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
  $('#btn-focus').addEventListener('click', () => {
    document.body.classList.add('focus');
    const first = document.querySelector('.wirid-card[data-card]');
    document.querySelectorAll('.wirid-card').forEach(c => c.classList.toggle('focus-active', c === first));
    window.scrollTo(0, 0);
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
      <input type="time" data-rem-time="${k}" value="${r[k].time}" aria-label="Jam pengingat ${AMALAN_META[k].title}">
      <label class="switch"><input type="checkbox" data-rem-on="${k}" ${r[k].enabled ? 'checked' : ''} aria-label="Aktifkan pengingat ${AMALAN_META[k].title}"><span></span></label>
    </div>`).join('') +
    `<div class="btn-row"><button class="btn" id="reminder-save" type="button">Simpan Pengingat</button></div>`;
  $('#reminder-save').addEventListener('click', async () => {
    const out = {};
    document.querySelectorAll('[data-rem-time]').forEach(inp => {
      const k = inp.dataset.remTime;
      out[k] = { enabled: document.querySelector(`[data-rem-on="${k}"]`).checked, time: inp.value || AMALAN_META[k].defTime };
    });
    saveJSON(REMKEY, out);
    // Jaga kunci lama tetap sinkron untuk versi lama
    saveJSON(RKEY, { enabled: out.rotib.enabled, time: out.rotib.time });
    await scheduleReminders();
    $('#reminder-save').textContent = 'Tersimpan ✓';
    setTimeout(() => { const b = $('#reminder-save'); if (b) b.textContent = 'Simpan Pengingat'; }, 1600);
  });
  // Toggle/jam langsung tersimpan + terjadwal, tanpa harus menekan Simpan
  const persist = async () => {
    const out = {};
    document.querySelectorAll('[data-rem-time]').forEach(inp => {
      const k = inp.dataset.remTime;
      out[k] = { enabled: document.querySelector(`[data-rem-on="${k}"]`).checked, time: inp.value || AMALAN_META[k].defTime };
    });
    saveJSON(REMKEY, out);
    saveJSON(RKEY, { enabled: out.rotib.enabled, time: out.rotib.time });
    await scheduleReminders();
  };
  document.querySelectorAll('[data-rem-on],[data-rem-time]').forEach(el => el.addEventListener('change', persist));
}
async function scheduleReminders() {
  const r = loadReminders(), cap = window.Capacitor?.Plugins?.LocalNotifications;
  const keys = Object.keys(AMALAN_META), alarm = loadSettings().alarm !== false;
  const status = $('#reminder-status');
  const active = keys.filter(k => r[k].enabled);
  if (cap) {
    try {
      const perm = await cap.requestPermissions();
      if (perm.display !== 'granted') {
        if (status) status.textContent = 'Izin notifikasi ditolak. Aktifkan di Pengaturan HP > Aplikasi > Wirid > Notifikasi.';
        return;
      }
      // Channel alarm: kepentingan tinggi, bunyi + getar (Android 8+)
      await cap.createChannel({ id: 'wirid-alarm', name: 'Alarm Pengingat Wirid', description: 'Pengingat amalan harian',
        importance: 5, visibility: 1, vibration: true, sound: 'default' }).catch(() => {});
      await cap.createChannel({ id: 'wirid-reminder', name: 'Pengingat Wirid', importance: 4, visibility: 1, vibration: true }).catch(() => {});
      // Exact alarm (Android 12+/14): bila belum diizinkan, arahkan ke pengaturan
      let exactNote = '';
      if (cap.checkExactNotificationSetting) {
        const ex = await cap.checkExactNotificationSetting().catch(() => null);
        if (ex && ex.exact_alarm !== 'granted') exactNote = ' Alarm tepat waktu belum diizinkan: Pengaturan HP > Aplikasi > Akses khusus > Alarm & pengingat > Wirid.';
      }
      const ids = [];
      keys.forEach((_, i) => { for (let j = 0; j < 3; j++) ids.push({ id: (i + 1) * 10 + j }); });
      await cap.cancel({ notifications: ids }).catch(() => {});
      const notifs = [];
      active.forEach(k => {
        const [h, m] = r[k].time.split(':').map(Number), base = (keys.indexOf(k) + 1) * 10;
        const repeats = alarm ? [0, 1, 2] : [0]; // alarm diulang tiap 1 menit, 3x
        repeats.forEach(j => notifs.push({ id: base + j,
          title: (alarm ? '⏰ ' : '') + AMALAN_META[k].title, body: AMALAN_META[k].body,
          channelId: alarm ? 'wirid-alarm' : 'wirid-reminder',
          schedule: { on: { hour: h, minute: (m + j) % 60 }, allowWhileIdle: true } }));
      });
      if (notifs.length) await cap.schedule({ notifications: notifs });
      if (status) status.textContent = (active.length
        ? 'Pengingat aktif: ' + active.map(k => AMALAN_META[k].title + ' ' + r[k].time).join(', ') + (alarm ? ' (mode alarm)' : '') + '.'
        : 'Semua pengingat nonaktif.') + exactNote;
    } catch (e) {
      if (status) status.textContent = 'Pengingat gagal dijadwalkan: ' + (e?.message || e);
    }
  } else if (status) {
    status.textContent = active.length ? 'Pengingat tersimpan (jadwal notifikasi hanya jalan di aplikasi Android).' : 'Semua pengingat nonaktif.';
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
$('#opt-vibrate').addEventListener('change', e => { patchSettings({ vibrate: e.target.checked });
  $('#feedback-status').textContent = 'Getar counter ' + (e.target.checked ? 'AKTIF' : 'NONAKTIF') + '.'; if (e.target.checked) buzz([50]); });
$('#opt-sound').addEventListener('change', e => { patchSettings({ sound: e.target.checked });
  $('#feedback-status').textContent = 'Suara counter ' + (e.target.checked ? 'AKTIF' : 'NONAKTIF') + '.'; if (e.target.checked) tapSound(); });
$('#opt-alarm').addEventListener('change', async e => { patchSettings({ alarm: e.target.checked });
  $('#feedback-status').textContent = 'Alarm pengingat ' + (e.target.checked ? 'AKTIF (bunyi+getar, 3x)' : 'NONAKTIF (pengingat biasa)') + '.';
  await scheduleReminders(); });
$('#opt-dark').addEventListener('change', e => patchSettings({ dark: e.target.checked }));
$('#theme-btn').addEventListener('click', () => patchSettings({ dark: !loadSettings().dark }));
$('#opt-arabic').addEventListener('input', e => patchSettings({ arabicSize: +e.target.value }));
const DATA_KEYS = [SKEY, RKEY, HKEY, TKEY, REMKEY, 'ratibul_haddad_reader_state_v1'];
$('#btn-export').addEventListener('click', () => {
  const data = { app: 'wirid-as-saidiyyah-2', exportedAt: new Date().toISOString(), data: {} };
  DATA_KEYS.forEach(k => { const v = localStorage.getItem(k); if (v !== null) data.data[k] = v; });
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

/* ---------- Mulai ---------- */
applySettings();
renderReminders();
renderHome();
scheduleReminders();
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
