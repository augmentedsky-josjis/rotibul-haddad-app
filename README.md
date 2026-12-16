# Wirid-wirid As-Sa'idiyyah 2 (Android Offline)

Proyek Capacitor siap-build yang sudah menanamkan file asli Anda di `www/assets/pdf/ratibul-haddad.pdf` (6 halaman, tanpa perubahan sedikit pun).

## Cara 1: Build Otomatis di Windows / Linux / macOS (Jika sudah terpasang Node.js & Android SDK)
- **Windows:** Klik ganda `build-apk.bat`
- **Linux / macOS:** Jalankan `bash build-apk.sh`
- Hasil APK akan muncul di: `android/app/build/outputs/apk/debug/app-debug.apk`

## Cara 2: Build di Cloud Tanpa Instal Android Studio (Gratis via GitHub Actions)
1. Buat repository baru di GitHub, lalu unggah seluruh isi folder proyek ini (termasuk folder `.github/`).
2. Buka tab **Actions** pada repository GitHub tersebut dan jalankan workflow **Build Wirid-wirid As-Sa'idiyyah 2 APK**.
3. Setelah selesai (~2–3 menit), unduh file **Wirid-wirid-As-Saidiyyah-2-APK** (`app-debug.apk`) pada bagian **Artifacts**.

## Fitur v1.1.0
- Layar awal pilihan amalan: Rotibul Haddad, Sholawat Fatih (111x), Doa Dipermudah Urusan (3x setelah sholat fardhu), Wirid Tahajjud (Al-Fatihah 41x, Ya Fattah 71x, Khazaainus Samawati wal Ardh 71x) dengan counter ketuk + progress.
- Teks wirid memakai font Amiri, sama dengan font isi PDF Rotibul Haddad.
- Pengingat Rotib ba'da Maghrib: jam bisa diatur sendiri di layar awal, tersimpan di perangkat. Di Android memakai Capacitor LocalNotifications (izin notifikasi diminta saat menyimpan); di browser memakai Web Notification saat aplikasi terbuka.
- Animasi transisi layar, kartu, dan counter; responsif mobile-first dan menghormati prefers-reduced-motion.

## Fitur v1.2.0
- Nama aplikasi: Wirid-wirid As-Sa'idiyyah 2 (package id tetap, update menimpa instalasi lama).
- Contoh tawassul di Wirid Tahajjud sebelum Al-Fatihah.
- Efek getar dan suara pada counter, masing-masing bisa dimatikan di layar awal.
- Font Arab Scheherazade New (OFL, gaya Arabic typewriting) disematkan offline. Font Arabic Typesetting asli milik Microsoft tidak berlisensi bebas sehingga tidak dibundel.
- Tombol ketuk counter bulat besar dengan ring progres dan efek ripple.

## Fitur v1.3.0
- UI flat hijau lime + hitam + krem (referensi Har): kartu rounded besar, chip pill, dark card, grid tile amalan.
- Streak istiqomah harian + centang minggu ini + kalender bulan.
- Target harian per amalan bisa diatur (+/− di tiap counter, tersimpan).
- Pengingat per amalan (Rotib, Fatih, Doa, Tahajjud), jam masing-masing bisa diatur; pengingat Rotib lama otomatis termigrasi.
- Mode Fokus: layar penuh gelap, teks + counter besar saja.
- Statistik mingguan: ketukan counter + amalan selesai 7 hari terakhir.
- Ukuran huruf Arab bisa diatur, mode gelap/terang.
- Ekspor/impor data (JSON) untuk cadangan/pindah HP. Data lama (localStorage) tetap kompatibel, package id tidak berubah.

## Fitur v1.4.0
- Motion graphics: latar bintang delapan berputar, splash bergambar garis, kartu muncul saat digulir, efek ketuk dan selebrasi target.
- Perbaikan font: CSP kini mengizinkan font tertanam (sebelumnya diblokir sehingga memakai font HP).
- Perbaikan suara: audio dipulihkan setelah aplikasi ditinggal; volume ketukan dinaikkan.
- Perbaikan getar: durasi eksplisit; suara/getar "selesai" tidak terulang setelah target tercapai.

## Fitur v1.5.0
- Toggle pengingat, suara, getar, dan mode gelap bisa diketuk.
- Pengingat per amalan bisa berupa notifikasi atau alarm (berbunyi sampai dimatikan, maks. 3 menit).
- Getar lewat plugin native; ekspor data tersimpan ke folder Download.
- Kunci tanda tangan tetap di `signing/`: update bisa menimpa tanpa uninstall. **Repo harus Private** dan folder `signing/` jangan dibagikan atau dihapus.

## Fitur v1.6.0
- Rotibul Haddad tampil per bacaan (37 kartu, 23 dengan counter). PDF asli tetap bisa dibuka lewat tombol "Kitab PDF".
- Mode Fokus punya tombol Sebelum/Lanjut.
