// Menerapkan override Android, kunci tanda tangan tetap, dan nomor versi.
// Keystore TIDAK disimpan di repo (repo publik: siapa pun bisa menandatangani
// APK atas nama aplikasi ini). Urutan sumber keystore:
//   1. Secret GitHub Actions: ANDROID_KEYSTORE_BASE64 + ANDROID_KEYSTORE_PASSWORD
//   2. File lokal signing/wirid.keystore + signing/password.txt (build di PC)
//   3. Tidak ada: debug key acak, tanda tangan berubah tiap build (peringatan)
const fs = require('fs');
if (fs.existsSync('android/app/src/main')) {
  fs.cpSync('android-overrides/app/src/main', 'android/app/src/main', { recursive: true });
  // Suara alarm disimpan base64 (push teks), di-decode jadi res/raw saat build
  const b64 = 'android/app/src/main/res/raw/wirid_alarm.mp3.b64';
  if (fs.existsSync(b64)) {
    fs.writeFileSync('android/app/src/main/res/raw/wirid_alarm.mp3',
      Buffer.from(fs.readFileSync(b64, 'utf8'), 'base64'));
    console.log('Suara alarm wirid_alarm.mp3 ditulis ke res/raw.');
  }
  // File .b64 apa pun tidak boleh tertinggal di res/raw (aapt menolaknya)
  const rawDir = 'android/app/src/main/res/raw';
  if (fs.existsSync(rawDir))
    for (const f of fs.readdirSync(rawDir))
      if (f.endsWith('.b64')) fs.rmSync(rawDir + '/' + f);
  const version = require('../package.json').version;
  const code = Math.floor(Date.now() / 60000);
  let pw = process.env.ANDROID_KEYSTORE_PASSWORD || '';
  const alias = process.env.ANDROID_KEY_ALIAS || 'wirid';
  const keyPw = process.env.ANDROID_KEY_PASSWORD || pw;
  if (process.env.ANDROID_KEYSTORE_BASE64 && pw) {
    fs.writeFileSync('android/app/wirid.keystore', Buffer.from(process.env.ANDROID_KEYSTORE_BASE64, 'base64'));
  } else if (fs.existsSync('signing/wirid.keystore') && fs.existsSync('signing/password.txt')) {
    fs.copyFileSync('signing/wirid.keystore', 'android/app/wirid.keystore');
    pw = fs.readFileSync('signing/password.txt', 'utf8').trim();
  }
  let signing = '';
  if (fs.existsSync('android/app/wirid.keystore') && pw) {
    signing = "\n    signingConfigs {\n        debug {\n            storeFile file('wirid.keystore')\n" +
      "            storePassword '" + pw + "'\n            keyAlias '" + alias + "'\n" +
      "            keyPassword '" + (keyPw || pw) + "'\n        }\n    }";
    console.log('Signing: keystore tetap dipakai, update bisa di tempat.');
  } else {
    console.log('PERINGATAN: keystore tetap tidak ditemukan (secret belum diisi). APK memakai debug key acak: update harus hapus app lama.');
  }
  const gradle = 'android/app/build.gradle';
  const base = fs.readFileSync(gradle, 'utf8').split('\n// WIRID\n')[0];
  fs.writeFileSync(gradle, base + '\n// WIRID\nandroid {' + signing +
    '\n    defaultConfig {\n        versionCode ' + code + "\n        versionName '" + version + "'\n    }\n}\n");
  console.log('Konfigurasi Android diterapkan, versi ' + version + ' (' + code + ').');
}
