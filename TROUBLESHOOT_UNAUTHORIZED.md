# Troubleshooting: Device Unauthorized

If your Android device shows as "unauthorized" when running `adb devices`, follow these steps:

## Quick Fix Steps

### Step 1: Revoke Old Authorizations
1. **On your phone:** Go to **Settings → Developer Options**
2. Find **"Revoke USB debugging authorizations"**
3. Tap it to clear all previous authorization attempts
4. Confirm if prompted

### Step 2: Disconnect and Reconnect
1. **Unplug the USB cable** from your phone
2. Wait 5 seconds
3. **Plug it back in**

### Step 3: Authorize on Phone
1. You should see a popup on your phone: **"Allow USB debugging?"**
2. **IMPORTANT:** Check the box: **☑ Always allow from this computer**
3. Tap **"Allow"** or **"OK"**

### Step 4: Verify
Run this command:
```powershell
adb devices
```

You should see your device as `device` (not `unauthorized`).

## If Popup Doesn't Appear

### Method 1: Change USB Connection Mode
1. When you connect your phone, you might see a notification about USB connection
2. Tap the notification
3. Change from "Charging only" to **"File Transfer"** or **"MTP"**
4. The authorization popup should appear

### Method 2: Check USB Debugging Settings
1. Go to **Settings → Developer Options**
2. Make sure these are enabled:
   - ✅ **USB debugging**
   - ✅ **Install via USB** (if available)
   - ✅ **USB debugging (Security settings)** (if available)

### Method 3: Restart ADB Server
Run these commands:
```powershell
adb kill-server
adb start-server
adb devices
```

### Method 4: Try Different USB Cable/Port
- Some USB cables are "charging only" and don't support data transfer
- Try a different USB cable
- Try a different USB port on your computer
- Avoid USB hubs - connect directly to your computer

### Method 5: Restart Your Phone
- Sometimes a restart helps refresh the USB debugging connection
- Restart your phone and try again

## Advanced Troubleshooting

### Check USB Drivers
If you're on Windows and still having issues:
1. Make sure you have the correct USB drivers installed
2. Install your phone manufacturer's USB drivers:
   - **Samsung:** Samsung USB Drivers
   - **Google Pixel:** Google USB Driver
   - **OnePlus:** OnePlus USB Drivers
   - **Xiaomi:** Mi USB Driver
   - Or use **Universal ADB Driver**

### Check Windows Device Manager
1. Connect your phone
2. Open **Device Manager** (Win + X → Device Manager)
3. Look for your phone under "Portable Devices" or "Android Phone"
4. If it shows with a yellow warning, you need to install drivers

### Alternative: Use Wireless Debugging (Android 11+)
If USB continues to have issues:
1. On your phone: **Settings → Developer Options → Wireless debugging**
2. Enable **Wireless debugging**
3. Tap **"Pair device with pairing code"**
4. Note the IP address and port
5. On your computer, run:
   ```bash
   adb pair <IP>:<PORT>
   ```
6. Enter the pairing code when prompted
7. Then connect:
   ```bash
   adb connect <IP>:<PORT>
   ```

## Using the Fix Script

I've created a PowerShell script to help you:

```powershell
.\fix-unauthorized-device.ps1
```

This script will:
- Restart the ADB server
- Guide you through the manual steps
- Check if the device is authorized after you complete the steps

## Still Not Working?

1. **Check phone model compatibility** - Some phones have additional security settings
2. **Update Android SDK Platform Tools** - Make sure you have the latest ADB
3. **Check phone manufacturer's website** for specific USB debugging instructions
4. **Try on a different computer** to see if it's a computer-specific issue

## Common Issues

### Issue: "Device unauthorized" persists
**Solution:** Make sure you're tapping "Allow" on the phone, not just dismissing the popup

### Issue: Popup appears but disappears immediately
**Solution:** Your phone might have screen timeout - keep the screen on while connecting

### Issue: No popup at all
**Solution:** 
- Revoke USB debugging authorizations
- Disconnect and reconnect
- Change USB mode to File Transfer
- Restart both phone and computer

### Issue: Works on one computer but not another
**Solution:** Each computer needs separate authorization. Accept the popup on the new computer.

## Success Indicators

✅ Device shows as `device` (not `unauthorized`) in `adb devices`
✅ You can run `npm run android` successfully
✅ App installs on your phone

## Next Steps

Once your device is authorized:
1. Run `.\check-device.ps1` to verify
2. Run `npm run android` to install the app
3. Find the app on your phone (see FIND_APP_ON_PHONE.md)





