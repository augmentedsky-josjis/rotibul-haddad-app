#!/usr/bin/env bash
set -e
echo "[1/4] Menginstal dependensi Capacitor & PDF.js..."
npm install

echo "[2/4] Menyiapkan proyek Android & ikon kitab..."
npm run prepare:android

echo "[3/4] Membangun APK Debug via Gradle..."
cd android
chmod +x gradlew
./gradlew assembleDebug

echo "[4/4] Selesai! APK siap di: android/app/build/outputs/apk/debug/app-debug.apk"
