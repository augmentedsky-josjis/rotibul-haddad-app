'use strict';
const AMALAN = {
  fatih: { title: 'Sholawat Fatih', note: 'Dibaca 111x sehari', items: [
    { text: 'اَللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى مُحَمَّدٍ الْفَاتِحِ لِمَا أُغْلِقَ، الْخَاتِمِ لِمَا سَبَقَ، نَاصِرِ الْحَقِّ بِالْحَقِّ، الْهَادِي إِلَى صِرَاطٍ مُسْتَقِيمٍ، صَلَّى اللهُ عَلَى آلِهِ وَأَصْحَابِهِ حَقَّ قَدْرِهِ وَمِقْدَارِهِ الْعَظِيمِ', count: 111 } ] },
  doa: { title: 'Doa Dipermudah Urusan', note: 'Dibaca 3x setelah sholat fardhu', items: [
    { text: 'اَللَّهُمَّ سَخِّرْ لِي جَمِيعَ خَلْقِكَ عَلَى مَحَبَّتِي وَمَوَدَّتِي وَقَضَاءِ حَاجَتِي، نَصْرٌ مِنَ اللهِ وَفَتْحٌ قَرِيبٌ', count: 3 } ] },
  tahajjud: { title: 'Wirid Tahajjud', note: 'Kelancaran rizki dan kecerdasan', items: [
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
function openWirid(key) {
  const a = AMALAN[key];
  $('#wirid-content').innerHTML = `<h2 class="wirid-title">${a.title}</h2><p class="wirid-note">${a.note}</p>` +
    a.items.map((it, i) => `
    <article class="wirid-card" style="animation-delay:${i * 90}ms">
      ${it.label ? `<h3>${it.label}</h3>` : ''}
      <p class="${it.latin ? 'latin-text' : 'arabic arabic-text'}" ${it.latin ? '' : 'lang="ar" dir="rtl"'}>${it.text}</p>
      ${it.hint ? `<p class="hint">${it.hint}</p>` : ''}
      <div class="counter-row">
        <button class="counter-btn" data-reset="${i}" type="button" aria-label="Ulang hitungan">↺</button>
        <button class="counter-main" data-count="${i}" data-target="${it.count}" type="button">
          <span class="counter-num">0</span><span class="counter-target">/ ${it.count}</span>
          <span class="progress"><span class="progress-bar"></span></span>
        </button>
      </div>
    </article>`).join('');
  document.querySelectorAll('[data-count]').forEach(btn => {
    let n = 0; const target = +btn.dataset.target;
    btn.addEventListener('click', () => {
      if (n < target) n++;
      btn.querySelector('.counter-num').textContent = n;
      btn.querySelector('.progress-bar').style.width = (n / target * 100) + '%';
      btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop');
      if (n === target) { btn.classList.add('done'); if (navigator.vibrate) navigator.vibrate([60, 40, 60]); }
    });
    btn.closest('.wirid-card').querySelector('[data-reset]').addEventListener('click', () => {
      n = 0; btn.querySelector('.counter-num').textContent = 0;
      btn.querySelector('.progress-bar').style.width = '0%'; btn.classList.remove('done');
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
      id: 1, title: 'Ratibul Haddad', body: "Waktunya membaca Rotib ba'da Maghrib",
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
      new Notification('Ratibul Haddad', { body: "Waktunya membaca Rotib ba'da Maghrib" });
    else alert("Waktunya membaca Rotib ba'da Maghrib");
  }
}, 20000);
renderReminder();
