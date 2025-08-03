Write-Host "Setting up MongoDB using Docker..." -ForegroundColor Green
Write-Host ""

# Check if Docker is installed
try {
    $dockerVersion = docker --version 2>$null
    if ($LASTEXITCODE -ne 0) {
        throw "Docker not found"
    }
    Write-Host "✅ Docker is available" -ForegroundColor Green
} catch {
    Write-Host "❌ Docker is not installed or not running." -ForegroundColor Red
    Write-Host "Please install Docker Desktop from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check if MongoDB container is already running
$runningContainer = docker ps --filter "name=mongodb" --format "{{.Names}}" 2>$null
if ($runningContainer -eq "mongodb") {
    Write-Host "✅ MongoDB container is already running" -ForegroundColor Green
} else {
    # Check if MongoDB container exists but is stopped
    $existingContainer = docker ps -a --filter "name=mongodb" --format "{{.Names}}" 2>$null
    if ($existingContainer -eq "mongodb") {
        Write-Host "🔄 Starting existing MongoDB container..." -ForegroundColor Yellow
        docker start mongodb
    } else {
        # Create and start new MongoDB container
        Write-Host "🚀 Creating and starting MongoDB container..." -ForegroundColor Yellow
        docker run -d -p 27017:27017 --name mongodb mongo:latest
    }
}

Write-Host ""
Write-Host "✅ MongoDB should now be running on localhost:27017" -ForegroundColor Green
Write-Host ""
Write-Host "You can now start the backend server with:" -ForegroundColor Cyan
Write-Host "  cd backend" -ForegroundColor White
Write-Host "  npm start" -ForegroundColor White
Write-Host ""
Read-Host "Press Enter to continue" 