@echo off
setlocal
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  start "XUMOed preview" http://localhost:8000
  py -m http.server 8000
) else (
  echo Python was not found. Install Python or open index.html directly in your browser.
  pause
)
