// Menerapkan override Android, kunci tanda tangan tetap, dan nomor versi.
const fs = require('fs');
if (fs.existsSync('android/app/src/main')) {
  fs.cpSync('android-overrides/app/src/main', 'android/app/src/main', { recursive: true });
  fs.copyFileSync('signing/wirid.keystore', 'android/app/wirid.keystore');
  const pw = fs.readFileSync('signing/password.txt', 'utf8').trim();
  const version = require('../package.json').version;
  const code = Math.floor(Date.now() / 60000); // selalu naik tiap build
  const gradle = 'android/app/build.gradle';
  const base = fs.readFileSync(gradle, 'utf8').split('\n// WIRID\n')[0];
  fs.writeFileSync(gradle, `${base}
// WIRID
android {
    signingConfigs {
        debug {
            storeFile file('wirid.keystore')
            storePassword '${pw}'
            keyAlias 'wirid'
            keyPassword '${pw}'
        }
    }
    defaultConfig {
        versionCode ${code}
        versionName '${version}'
    }
}
`);
  console.log('Konfigurasi Android diterapkan, versi ' + version + ' (' + code + ').');
}
