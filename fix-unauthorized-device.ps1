# Script to help fix unauthorized Android device
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Fix Unauthorized Android Device" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check current status
Write-Host "Step 1: Checking device status..." -ForegroundColor Yellow
$devices = adb devices
Write-Host $devices

Write-Host ""
Write-Host "Step 2: Restarting ADB server..." -ForegroundColor Yellow
adb kill-server
Start-Sleep -Seconds 2
adb start-server
Start-Sleep -Seconds 2

Write-Host ""
Write-Host "Step 3: Checking devices again..." -ForegroundColor Yellow
$devicesAfter = adb devices
Write-Host $devicesAfter

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  MANUAL STEPS - Please do these on your phone:" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. DISCONNECT the USB cable from your phone" -ForegroundColor White
Write-Host ""
Write-Host "2. On your phone, go to:" -ForegroundColor White
Write-Host "   Settings → Developer Options" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Find 'Revoke USB debugging authorizations' and tap it" -ForegroundColor White
Write-Host "   (This clears old authorization attempts)" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Make sure these are enabled:" -ForegroundColor White
Write-Host "   ✓ USB debugging" -ForegroundColor Green
Write-Host "   ✓ Install via USB (if available)" -ForegroundColor Green
Write-Host "   ✓ USB debugging (Security settings) - if available" -ForegroundColor Green
Write-Host ""
Write-Host "5. RECONNECT the USB cable to your phone" -ForegroundColor White
Write-Host ""
Write-Host "6. On your phone, you should see a popup:" -ForegroundColor White
Write-Host "   'Allow USB debugging?'" -ForegroundColor Yellow
Write-Host ""
Write-Host "7. IMPORTANT: Check the box:" -ForegroundColor White
Write-Host "   ☑ Always allow from this computer" -ForegroundColor Green
Write-Host ""
Write-Host "8. Tap 'Allow' or 'OK'" -ForegroundColor White
Write-Host ""
Write-Host "9. After authorizing, run this command to verify:" -ForegroundColor White
Write-Host "   .\check-device.ps1" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "If the popup doesn't appear:" -ForegroundColor Yellow
Write-Host "  - Try a different USB cable" -ForegroundColor White
Write-Host "  - Try a different USB port" -ForegroundColor White
Write-Host "  - Make sure USB mode is set to 'File Transfer' or 'MTP'" -ForegroundColor White
Write-Host "  - Restart your phone" -ForegroundColor White
Write-Host ""
Write-Host "Press any key when you've completed the steps above..." -ForegroundColor Cyan
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

Write-Host ""
Write-Host "Checking device status again..." -ForegroundColor Yellow
$finalCheck = adb devices
Write-Host $finalCheck

if ($finalCheck -match "device" -and $finalCheck -notmatch "unauthorized" -and $finalCheck -notmatch "emulator") {
    Write-Host ""
    Write-Host "✅ SUCCESS! Device is now authorized!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now run: npm run android" -ForegroundColor Yellow
} elseif ($finalCheck -match "unauthorized") {
    Write-Host ""
    Write-Host "❌ Still unauthorized. Please check:" -ForegroundColor Red
    Write-Host "  1. Did you see and accept the popup on your phone?" -ForegroundColor White
    Write-Host "  2. Did you check 'Always allow from this computer'?" -ForegroundColor White
    Write-Host "  3. Try disconnecting and reconnecting the USB cable" -ForegroundColor White
    Write-Host "  4. Make sure USB debugging is enabled in Developer Options" -ForegroundColor White
} else {
    Write-Host ""
    Write-Host "⚠️  Device not detected. Make sure:" -ForegroundColor Yellow
    Write-Host "  1. USB cable is connected" -ForegroundColor White
    Write-Host "  2. USB debugging is enabled" -ForegroundColor White
    Write-Host "  3. USB mode is set to File Transfer/MTP" -ForegroundColor White
}

