# Backend Services Verification Script
# Run this script to check if backend services are running

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Backend Services Verification" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$services = @(
    @{Name="Eureka Server"; Port=8761; URL="http://localhost:8761"},
    @{Name="API Gateway"; Port=8080; URL="http://localhost:8080/actuator/health"},
    @{Name="Auth Service"; Port=9001; URL="http://localhost:9001/actuator/health"},
    @{Name="Flight Service"; Port=9002; URL="http://localhost:9002/actuator/health"},
    @{Name="Booking Service"; Port=9003; URL="http://localhost:9003/actuator/health"},
    @{Name="Seat Service"; Port=9004; URL="http://localhost:9004/actuator/health"},
    @{Name="Notification Service"; Port=9005; URL="http://localhost:9005/actuator/health"}
)

$allRunning = $true

foreach ($service in $services) {
    Write-Host "Checking $($service.Name) (Port $($service.Port))..." -NoNewline
    
    try {
        $response = Invoke-WebRequest -Uri $service.URL -Method Get -TimeoutSec 2 -ErrorAction Stop
        Write-Host " ✅ RUNNING" -ForegroundColor Green
    }
    catch {
        # Check if port is listening
        $portCheck = Get-NetTCPConnection -LocalPort $service.Port -ErrorAction SilentlyContinue
        if ($portCheck) {
            Write-Host " ⚠️  Port in use but not responding" -ForegroundColor Yellow
        } else {
            Write-Host " ❌ NOT RUNNING" -ForegroundColor Red
            $allRunning = $false
        }
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Database Verification" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check MySQL
Write-Host "Checking MySQL (Port 3306)..." -NoNewline
try {
    $mysqlCheck = Test-NetConnection -ComputerName localhost -Port 3306 -WarningAction SilentlyContinue
    if ($mysqlCheck.TcpTestSucceeded) {
        Write-Host " ✅ RUNNING" -ForegroundColor Green
    } else {
        Write-Host " ❌ NOT RUNNING" -ForegroundColor Red
        $allRunning = $false
    }
}
catch {
    Write-Host " ❌ NOT RUNNING" -ForegroundColor Red
    $allRunning = $false
}

# Check MongoDB
Write-Host "Checking MongoDB (Port 27017)..." -NoNewline
try {
    $mongoCheck = Test-NetConnection -ComputerName localhost -Port 27017 -WarningAction SilentlyContinue
    if ($mongoCheck.TcpTestSucceeded) {
        Write-Host " ✅ RUNNING" -ForegroundColor Green
    } else {
        Write-Host " ❌ NOT RUNNING" -ForegroundColor Red
        $allRunning = $false
    }
}
catch {
    Write-Host " ❌ NOT RUNNING" -ForegroundColor Red
    $allRunning = $false
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Summary" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

if ($allRunning) {
    Write-Host "✅ All critical services are running!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Yellow
    Write-Host "1. Open Eureka Dashboard: http://localhost:8761" -ForegroundColor White
    Write-Host "2. Verify services are registered" -ForegroundColor White
    Write-Host "3. Test frontend: http://localhost:5173" -ForegroundColor White
} else {
    Write-Host "❌ Some services are not running!" -ForegroundColor Red
    Write-Host ""
    Write-Host "To start services:" -ForegroundColor Yellow
    Write-Host "1. Follow instructions in START_BACKEND.md" -ForegroundColor White
    Write-Host "2. Start services in order: Eureka → Gateway → Others" -ForegroundColor White
    Write-Host "3. Wait for services to register in Eureka" -ForegroundColor White
}

Write-Host ""
