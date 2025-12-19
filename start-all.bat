@echo off
echo ========================================
echo AI Resume Analyzer - Starting Servers
echo ========================================
echo.

echo Starting Backend (Flask + ML)...
start "Backend Server" cmd /k "cd backend && python app.py"

timeout /t 3 /nobreak >nul

echo Starting Frontend (React)...
start "Frontend Server" cmd /k "cd vite-project && npm run dev"

echo.
echo ========================================
echo Servers Starting...
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:5174
echo.
echo Press any key to open the app in browser...
pause >nul

start http://localhost:5174

echo.
echo Both servers are running in separate windows.
echo Close those windows to stop the servers.
echo.
pause
