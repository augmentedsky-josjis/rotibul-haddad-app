# Ratibul Haddad (Android Offline PDF Reader)

Proyek Capacitor siap-build yang sudah menanamkan file asli Anda di `www/assets/pdf/ratibul-haddad.pdf` (6 halaman, tanpa perubahan sedikit pun).

## Cara 1: Build Otomatis di Windows / Linux / macOS (Jika sudah terpasang Node.js & Android SDK)
- **Windows:** Klik ganda `build-apk.bat`
- **Linux / macOS:** Jalankan `bash build-apk.sh`
- Hasil APK akan muncul di: `android/app/build/outputs/apk/debug/app-debug.apk`

## Cara 2: Build di Cloud Tanpa Instal Android Studio (Gratis via GitHub Actions)
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder proyek ini (termasuk folder `.github/`).
2. Buka tab **Actions** pada repository GitHub tersebut dan jalankan workflow **Build Ratibul Haddad APK**.
3. Setelah selesai (~2–3 menit), unduh file **Ratibul-Haddad-APK** (`app-debug.apk`) pada bagian **Artifacts**.

## Fitur v1.1.0
- Layar awal pilihan amalan: Rotibul Haddad, Sholawat Fatih (111x), Doa Dipermudah Urusan (3x setelah sholat fardhu), Wirid Tahajjud (Al-Fatihah 41x, Ya Fattah 71x, Khazaainus Samawati wal Ardh 71x) dengan counter ketuk + progress.
- Teks wirid memakai font Amiri, sama dengan font isi PDF Rotibul Haddad.
- Pengingat Rotib ba'da Maghrib: jam bisa diatur sendiri di layar awal, tersimpan di perangkat. Di Android memakai Capacitor LocalNotifications (izin notifikasi diminta saat menyimpan); di browser memakai Web Notification saat aplikasi terbuka.
- Animasi transisi layar, kartu, dan counter; responsif mobile-first dan menghormati prefers-reduced-motion.
