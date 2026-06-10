$serviceNames = @('user_service', 'group_service', 'bill_service', 'payment_service')

foreach ($name in $serviceNames) {
    $jobs = Get-Job -Name $name -ErrorAction SilentlyContinue
    if ($jobs) {
        Write-Host "Stopping job $name..."
        Stop-Job -Job $jobs | Out-Null
        Remove-Job -Job $jobs | Out-Null
    }
}
Write-Host "Backend service jobs stopped."