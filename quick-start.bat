@echo off
echo ========================================
echo    Internal Job Tracker - Quick Start
echo ========================================
echo.

echo Step 1: Setting up MongoDB...
call setup-mongodb.bat
if %errorlevel% neq 0 (
    echo Failed to setup MongoDB. Please check the error above.
    pause
    exit /b 1
)

echo.
echo Step 2: Starting Backend Server...
cd backend
start "Backend Server" cmd /k "npm start"

echo.
echo Step 3: Starting Frontend Application...
cd ../frontend
start "Frontend App" cmd /k "npm start"

echo.
echo ✅ Both servers are starting up!
echo.
echo 📱 Frontend will be available at: http://localhost:3000
echo 🔧 Backend API will be available at: http://localhost:3001
echo.
echo Please wait a moment for both servers to fully start...
echo.
pause 