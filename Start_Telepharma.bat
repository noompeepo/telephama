@echo off
chcp 65001 >nul
title TELEPHARMA CLINICAL PRO v6.9
cd /d "%~dp0"

echo ========================================================
echo   TELEPHARMA CLINICAL PRO v6.9 - Local Launcher
echo ========================================================
echo.

where python >nul 2>nul
if %errorlevel%==0 (
    echo [OK] พบ Python - กำลังเปิด Local Server ที่ http://localhost:8080
    echo      (ช่วยให้ระบบไมโครโฟน, BroadcastChannel และ Service Worker ทำงานสมบูรณ์)
    echo.
    start "Telepharma Server" /min python -m http.server 8080 --bind 127.0.0.1
    timeout /t 2 /nobreak >nul
    start "" "http://localhost:8080/pharmacist.html"
    timeout /t 1 /nobreak >nul
    start "" "http://localhost:8080/patient.html"
    echo [DONE] เปิดหน้าต่างเภสัชกร และหน้าต่างผู้ป่วยเรียบร้อยแล้ว
    echo        หมายเหตุ: สามารถปิดหน้าต่างสีดำนี้ได้ แต่หากต้องการหยุดเซิร์ฟเวอร์
    echo        ให้ปิดหน้าต่าง "Telepharma Server" บนแถบ Taskbar
) else (
    echo [INFO] ไม่พบ Python ในเครื่อง - กำลังเปิดไฟล์แบบตรง (file://)
    echo        แนะนำ: ติดตั้ง Python เพื่อให้ฟีเจอร์ Service Worker/ไมค์ ทำงานได้เต็มประสิทธิภาพ
    echo.
    start "" "pharmacist.html"
    timeout /t 1 /nobreak >nul
    start "" "patient.html"
)
timeout /t 4 /nobreak >nul
exit
