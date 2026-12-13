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
function show(id) {
  document.querySelectorAll('.screen').forEach(e => e.classList.toggle('screen--active', e.id === id));
  const rotib = id === 'rotib';
  $('#viewer-container').hidden = !rotib;
  $('#bottom-bar').hidden = !rotib;
  if (rotib) document.querySelectorAll('.screen').forEach(e => e.classList.remove('screen--active'));
  window.scrollTo(0, 0);
}
// Efek getar & suara (bisa dimatikan, tersimpan)
const SKEY = 'wirid-settings';
function loadSettings() {
  try { return Object.assign({ vibrate: true, sound: true }, JSON.parse(localStorage.getItem(SKEY))); }
  catch { return { vibrate: true, sound: true }; }
}
let audioCtx = null;
function beep(freq, dur, delay = 0, gain = 0.12) {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
  const t = audioCtx.currentTime + delay;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = 'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audioCtx.destination);
  o.start(t); o.stop(t + dur);
}
function feedback(done) {
  const st = loadSettings();
  if (st.vibrate) {
    const h = window.Capacitor?.Plugins?.Haptics;
    if (h) h.impact({ style: done ? 'HEAVY' : 'LIGHT' }).catch(() => {});
    else if (navigator.vibrate) navigator.vibrate(done ? [70, 40, 70, 40, 120] : 18);
  }
  if (st.sound) {
    if (done) { beep(880, .18); beep(1174.66, .22, .12); beep(1567.98, .35, .24); }
    else beep(660, .07, 0, 0.06);
  }
}
function renderSettings() {
  const st = loadSettings();
  $('#opt-vibrate').checked = st.vibrate;
  $('#opt-sound').checked = st.sound;
}
['opt-vibrate', 'opt-sound'].forEach(id => $('#' + id).addEventListener('change', () => {
  localStorage.setItem(SKEY, JSON.stringify({
    vibrate: $('#opt-vibrate').checked, sound: $('#opt-sound').checked }));
  feedback(false);
}));
renderSettings();
function openWirid(key) {
  const a = AMALAN[key];
  $('#wirid-content').innerHTML = `<h2 class="wirid-title">${a.title}</h2><p class="wirid-note">${a.note}</p>` +
    (a.intro ? `<article class="wirid-card tawassul"><h3>${a.intro.label}</h3><p class="arabic arabic-text" lang="ar" dir="rtl">${a.intro.text}</p><p class="hint">${a.intro.hint}</p></article>` : '') +
    a.items.map((it, i) => `
    <article class="wirid-card" style="animation-delay:${i * 90}ms">
      ${it.label ? `<h3>${it.label}</h3>` : ''}
      <p class="${it.latin ? 'latin-text' : 'arabic arabic-text'}" ${it.latin ? '' : 'lang="ar" dir="rtl"'}>${it.text}</p>
      ${it.hint ? `<p class="hint">${it.hint}</p>` : ''}
      <div class="counter-row">
        <button class="counter-main" data-count="${i}" data-target="${it.count}" type="button" aria-label="Ketuk untuk menghitung">
          <svg class="counter-ring" viewBox="0 0 168 168"><circle class="ring-bg" cx="84" cy="84" r="78"></circle><circle class="ring-fg" cx="84" cy="84" r="78"></circle></svg>
          <span class="counter-num">0</span>
          <span class="counter-label">ketuk · target ${it.count}</span>
        </button>
        <button class="counter-btn" data-reset="${i}" type="button">↺ Ulang</button>
      </div>
    </article>`).join('');
  document.querySelectorAll('[data-count]').forEach(btn => {
    let n = 0; const target = +btn.dataset.target;
    const ring = btn.querySelector('.ring-fg');
    const CIRC = 2 * Math.PI * 78;
    ring.style.strokeDasharray = CIRC; ring.style.strokeDashoffset = CIRC;
    const render = () => {
      btn.querySelector('.counter-num').textContent = n;
      ring.style.strokeDashoffset = CIRC * (1 - n / target);
    };
    btn.addEventListener('click', e => {
      if (n < target) n++;
      render();
      const r = btn.getBoundingClientRect(), rip = document.createElement('span');
      rip.className = 'ripple';
      const d = Math.max(r.width, r.height);
      rip.style.width = rip.style.height = d + 'px';
      rip.style.left = (e.clientX - r.left) + 'px'; rip.style.top = (e.clientY - r.top) + 'px';
      btn.appendChild(rip); setTimeout(() => rip.remove(), 600);
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
      if (n === target) { btn.classList.add('done'); feedback(true); } else feedback(false);
    });
    btn.closest('.wirid-card').querySelector('[data-reset]').addEventListener('click', () => {
      n = 0; render(); btn.classList.remove('done');
    });
  });
  show('wirid-screen');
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

// Pengingat Rotib ba'da Maghrib (jam bisa diatur sendiri)
const RKEY = 'rotib-reminder';
function loadReminder() {
  try { return JSON.parse(localStorage.getItem(RKEY)) || { enabled: false, time: '18:15' }; }
  catch { return { enabled: false, time: '18:15' }; }
}
function renderReminder() {
  const r = loadReminder();
  $('#reminder-enabled').checked = r.enabled;
  $('#reminder-time').value = r.time;
  $('#reminder-status').textContent = r.enabled ? `Aktif setiap hari pukul ${r.time}` : 'Belum aktif';
}
async function scheduleReminder() {
  const r = loadReminder();
  const cap = window.Capacitor?.Plugins?.LocalNotifications;
  if (cap) {
    await cap.requestPermissions();
    const [h, m] = r.time.split(':').map(Number);
    await cap.cancel({ notifications: [{ id: 1 }] }).catch(() => {});
    if (r.enabled) await cap.schedule({ notifications: [{
      id: 1, title: "Wirid-wirid As-Sa'idiyyah 2", body: "Waktunya membaca Rotib ba'da Maghrib",
      schedule: { on: { hour: h, minute: m }, allowWhileIdle: true } }] });
  } else if (r.enabled && 'Notification' in window) {
    await Notification.requestPermission();
  }
}
$('#reminder-save').addEventListener('click', async () => {
  localStorage.setItem(RKEY, JSON.stringify({
    enabled: $('#reminder-enabled').checked, time: $('#reminder-time').value || '18:15' }));
  await scheduleReminder(); renderReminder();
  $('#reminder-save').textContent = 'Tersimpan ✓';
  setTimeout(() => $('#reminder-save').textContent = 'Simpan', 1600);
});
setInterval(() => {
  const r = loadReminder(); if (!r.enabled) return;
  const now = new Date();
  const hhmm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const today = now.toDateString();
  if (hhmm === r.time && localStorage.getItem(RKEY + '-fired') !== today) {
    localStorage.setItem(RKEY + '-fired', today);
    if ('Notification' in window && Notification.permission === 'granted')
      new Notification("Wirid-wirid As-Sa'idiyyah 2", { body: "Waktunya membaca Rotib ba'da Maghrib" });
    else alert("Waktunya membaca Rotib ba'da Maghrib");
  }
}, 20000);
renderReminder();
