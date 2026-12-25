@echo off
cd /d "%~dp0"
node scripts\build-vercel.mjs
if errorlevel 1 (
  pause
  exit /b 1
)
node scripts\preview-vercel.mjs
pause
