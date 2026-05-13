@echo off
title KPR AI HUB

echo [1/2] Vite 서버 시작 중...
start "Vite Dev Server" cmd /k "cd /d D:\클로드\kpr-ai-hub && npm run dev"

timeout /t 3 /nobreak > nul

echo [2/2] 터널 시작 중... (자동 재연결 활성화)
:tunnel
ssh -i "%USERPROFILE%\.ssh\kpr_tunnel" -o StrictHostKeyChecking=no -o ServerAliveInterval=30 -o ServerAliveCountMax=3 -R kpr-ai-hub:80:localhost:5173 serveo.net
echo 터널 끊김. 5초 후 재연결...
timeout /t 5 /nobreak > nul
goto tunnel
