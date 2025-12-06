# Start Backend with H2 dev profile
Write-Host "Starting Backend with H2 database on port 8080..."
$backendPath = "C:\Users\manda\Downloads\portfoliomanagement\portfoliomanagement\backend"
cd $backendPath

# Build first
Write-Host "Building backend..."
& "$env:LOCALAPPDATA\Programs\apache-maven-3.9.11\bin\mvn.cmd" -q -DskipTests package

# Start backend
Write-Host "Starting backend JAR..."
Start-Job -ScriptBlock {
    cd 'C:\Users\manda\Downloads\portfoliomanagement\portfoliomanagement\backend'
    & java -jar target\backend-1.0.0.jar --spring.profiles.active=dev 2>&1
} -Name backend

# Wait for backend to start
Start-Sleep -Seconds 8
Write-Host "Backend job started. Checking status..."
$jobState = (Get-Job -Name backend).State
Write-Host "Backend Job State: $jobState"

# Start Frontend
Write-Host "Starting Frontend on port 3000..."
Start-Job -ScriptBlock {
    cd 'C:\Users\manda\Downloads\portfoliomanagement\portfoliomanagement\frontend'
    & npm start 2>&1
} -Name frontend

Write-Host ""
Write-Host "========================================="
Write-Host "Services starting..."
Write-Host "Frontend:  http://localhost:3000"
Write-Host "Backend:   http://localhost:8080"
Write-Host "Database:  H2 In-Memory"
Write-Host "========================================="
Write-Host ""
Write-Host "Check logs with: Get-Job | Receive-Job -Keep"
Write-Host "Monitor with:   Get-Job | Format-Table Id, Name, State, HasMoreData"
