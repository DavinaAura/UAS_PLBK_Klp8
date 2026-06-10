$pythonPath = "C:/Users/Hp/AppData/Local/Programs/Python/Python312/python.exe"
$rootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$services = @(
    @{ Name = 'user_service'; Path = 'backend/user_service'; Port = 8000 },
    @{ Name = 'group_service'; Path = 'backend/group_service'; Port = 8001 },
    @{ Name = 'bill_service'; Path = 'backend/bill_service'; Port = 8002 },
    @{ Name = 'payment_service'; Path = 'backend/payment_service'; Port = 8003 },
    @{ Name = 'gateway_service'; Path = 'backend/gateway_service'; Port = 8004 }
)

foreach ($service in $services) {
    $servicePath = Join-Path $rootDir $service.Path
    Write-Host "Starting $($service.Name) on port $($service.Port)..."

    if ($service.Name -eq 'gateway_service') {
        Start-Job -Name $service.Name -ScriptBlock {
            param($python, $path, $port)
            Set-Location $path
            & $python -m uvicorn main:app --host 0.0.0.0 --port $port
        } -ArgumentList $pythonPath, $servicePath, $service.Port | Out-Null
    } else {
        Start-Job -Name $service.Name -ScriptBlock {
            param($python, $path, $port)
            Set-Location $path
            & $python manage.py runserver $port
        } -ArgumentList $pythonPath, $servicePath, $service.Port | Out-Null
    }
}

Write-Host "Backend services started as background jobs."
Write-Host "Use Get-Job to list jobs, Receive-Job -Name <name> to see output, and Stop-Job -Name <name> to stop."