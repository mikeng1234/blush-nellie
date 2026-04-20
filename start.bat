@echo off
title Blush — Dev Server

:: Start the Next.js dev server in a new window
start "Blush Dev Server" cmd /k "cd /d "%~dp0" && npm run dev -- --port 3003"

:: Wait a few seconds for the server to be ready
timeout /t 4 /nobreak >nul

:: Open in Chrome
start "" "chrome.exe" "http://localhost:3003"

exit
