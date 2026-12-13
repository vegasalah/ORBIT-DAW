@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo          ORBIT DAW - WINDOWS BUILD
echo ==========================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install Node.js LTS first.
  pause
  exit /b 1
)
echo Installing build dependencies...
npm install --ignore-scripts
if errorlevel 1 goto failed
echo.
echo Building the Windows installer...
npm run dist:win
if errorlevel 1 goto failed
echo.
echo SUCCESS. Look in the release folder for the ORBIT DAW Setup EXE.
start "" "%~dp0release"
pause
exit /b 0
:failed
echo.
echo BUILD FAILED. Please send the error shown above.
pause
exit /b 1
