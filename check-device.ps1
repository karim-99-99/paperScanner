# Quick script to check Android device connection
Write-Host "Checking for connected Android devices..." -ForegroundColor Cyan
Write-Host ""

$deviceOutput = adb devices 2>&1 | Out-String
$deviceLines = (adb devices) -split "`n" | Where-Object { $_ -match "\t" }

$hasEmulator = $false
$hasUnauthorizedDevice = $false
$hasPhysicalDevice = $false
$physicalDeviceId = $null

foreach ($line in $deviceLines) {
    if ($line -match "emulator-(\d+)\s+device") {
        $hasEmulator = $true
    }
    elseif ($line -match "(\S+)\s+unauthorized") {
        $hasUnauthorizedDevice = $true
    }
    elseif ($line -match "(\S+)\s+device" -and $line -notmatch "emulator") {
        $hasPhysicalDevice = $true
        if ($matches[1]) {
            $physicalDeviceId = $matches[1]
        }
    }
}

if ($hasUnauthorizedDevice) {
    Write-Host "⚠️  Android device detected but UNAUTHORIZED" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "QUICK FIX - Run this script for step-by-step help:" -ForegroundColor Cyan
    Write-Host "  .\fix-unauthorized-device.ps1" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "OR manually follow these steps:" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. On your phone: Settings → Developer Options" -ForegroundColor White
    Write-Host "2. Tap 'Revoke USB debugging authorizations'" -ForegroundColor White
    Write-Host "3. Unplug USB cable, wait 5 seconds, plug back in" -ForegroundColor White
    Write-Host "4. Look for popup: 'Allow USB debugging?'" -ForegroundColor White
    Write-Host "5. CHECK THE BOX: 'Always allow from this computer'" -ForegroundColor Green
    Write-Host "6. Tap 'Allow' or 'OK'" -ForegroundColor White
    Write-Host ""
    Write-Host "If popup doesn't appear:" -ForegroundColor Yellow
    Write-Host "  - Change USB mode to 'File Transfer' or 'MTP'" -ForegroundColor Gray
    Write-Host "  - Try a different USB cable/port" -ForegroundColor Gray
    Write-Host "  - Restart your phone" -ForegroundColor Gray
    Write-Host ""
    Write-Host "See TROUBLESHOOT_UNAUTHORIZED.md for detailed help" -ForegroundColor Cyan
} elseif ($hasPhysicalDevice -and $hasEmulator) {
    Write-Host "✅ Physical Android device detected! (Emulator also running)" -ForegroundColor Green
    Write-Host ""
    if ($physicalDeviceId) {
        Write-Host "Physical Device ID: $physicalDeviceId" -ForegroundColor Gray
    }
    Write-Host "You can now run: npm run android" -ForegroundColor Yellow
    Write-Host "The app will install on your phone and camera will work properly!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Note: React Native will prompt you to choose which device." -ForegroundColor Cyan
    Write-Host "      Select your phone (RZ8T615WSTX) for camera testing." -ForegroundColor Cyan
} elseif ($hasPhysicalDevice) {
    Write-Host "✅ Physical Android device detected!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now run: npm run android" -ForegroundColor Yellow
    Write-Host "The app will install on your phone and camera will work properly!" -ForegroundColor Green
} elseif ($hasEmulator -and -not $hasPhysicalDevice) {
    Write-Host "⚠️  Only emulator detected (camera shows green/pixelated screen)" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "To test camera on a physical device:" -ForegroundColor Cyan
    Write-Host "1. Enable USB Debugging:" -ForegroundColor White
    Write-Host "   - Settings → About Phone → Tap Build Number 7 times" -ForegroundColor Gray
    Write-Host "   - Settings → Developer Options → Enable USB Debugging" -ForegroundColor Gray
    Write-Host "2. Connect phone via USB cable" -ForegroundColor White
    Write-Host "3. Accept USB debugging prompt on your phone" -ForegroundColor White
    Write-Host "4. Run this script again: .\check-device.ps1" -ForegroundColor White
    Write-Host ""
    Write-Host "See TESTING_ON_PHONE.md for detailed instructions" -ForegroundColor Cyan
} else {
    Write-Host "❌ No Android devices found" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please connect your Android phone:" -ForegroundColor Cyan
    Write-Host "1. Enable USB Debugging:" -ForegroundColor White
    Write-Host "   - Settings → About Phone → Tap Build Number 7 times" -ForegroundColor Gray
    Write-Host "   - Settings → Developer Options → Enable USB Debugging" -ForegroundColor Gray
    Write-Host "2. Connect phone via USB cable" -ForegroundColor White
    Write-Host "3. Accept USB debugging prompt on your phone" -ForegroundColor White
    Write-Host "4. Run this script again: .\check-device.ps1" -ForegroundColor White
    Write-Host ""
    Write-Host "See TESTING_ON_PHONE.md for detailed instructions" -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Current devices:" -ForegroundColor Cyan
adb devices

