@echo off
echo [1/4] Menginstal dependensi Capacitor & PDF.js...
call npm install
if errorlevel 1 exit /b 1

echo [2/4] Menyiapkan proyek Android & ikon kitab...
call npm run prepare:android
if errorlevel 1 exit /b 1

echo [3/4] Membangun APK Debug via Gradle...
cd android
call gradlew.bat assembleDebug
if errorlevel 1 exit /b 1

echo [4/4] Selesai! APK siap di:
echo android\app\build\outputs\apk\debug\app-debug.apk
pause
