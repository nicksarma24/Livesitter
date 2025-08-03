@echo off
echo Setting up MongoDB using Docker...
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed or not running.
    echo Please install Docker Desktop from: https://www.docker.com/products/docker-desktop
    pause
    exit /b 1
)

echo ✅ Docker is available

REM Check if MongoDB container is already running
docker ps --filter "name=mongodb" --format "table {{.Names}}" | findstr "mongodb" >nul 2>&1
if %errorlevel% equ 0 (
    echo ✅ MongoDB container is already running
    goto :end
)

REM Check if MongoDB container exists but is stopped
docker ps -a --filter "name=mongodb" --format "table {{.Names}}" | findstr "mongodb" >nul 2>&1
if %errorlevel% equ 0 (
    echo 🔄 Starting existing MongoDB container...
    docker start mongodb
    goto :end
)

REM Create and start new MongoDB container
echo 🚀 Creating and starting MongoDB container...
docker run -d -p 27017:27017 --name mongodb mongo:latest

:end
echo.
echo ✅ MongoDB should now be running on localhost:27017
echo.
echo You can now start the backend server with:
echo   cd backend
echo   npm start
echo.
pause 