@echo off
cd /d "%~dp0"
if not exist "backend\study_backend.exe" (
  node scripts\build.mjs
  if errorlevel 1 exit /b 1
)
node server.mjs
pause
