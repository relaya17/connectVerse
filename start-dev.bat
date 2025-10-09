@echo off
echo Starting ConnectVerse Development Servers...
echo.

cd /d "%~dp0"

echo [1/2] Starting Backend on port 6000...
start "ConnectVerse Backend" cmd /k "cd apps\backend && set PORT=6000 && pnpm dev"

timeout /t 5 /nobreak > nul

echo [2/2] Starting Frontend on port 5173...
start "ConnectVerse Frontend" cmd /k "cd apps\web && pnpm dev"

echo.
echo ========================================
echo   ConnectVerse Development Started!
echo ========================================
echo.
echo  Frontend: http://localhost:5173
echo  Backend:  http://localhost:6000
echo.
echo Press any key to exit this window...
pause > nul

