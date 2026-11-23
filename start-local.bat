@echo off
cd /d "%~dp0"

echo Starting McLatest at http://localhost:3000 ...
call npm start

if errorlevel 1 (
  echo.
  echo Port 3000 could not be used. Trying http://localhost:3001 ...
  call npx serve . -l 3001
)

echo.
echo The local server has stopped.
pause
