# Testing PaperScanner on Physical Android Device

## Why Test on a Physical Device?

The Android emulator camera often shows a green pixelated screen or doesn't work properly. Testing on a real Android phone ensures the camera works correctly.

## Step-by-Step Instructions

### Step 1: Enable USB Debugging on Your Android Phone

1. **Enable Developer Options:**
   - Go to **Settings** → **About Phone**
   - Find **Build Number** (might be under Software Information)
   - Tap **Build Number** 7 times until you see "You are now a developer!"

2. **Enable USB Debugging:**
   - Go back to **Settings**
   - Find **Developer Options** (usually under System or Advanced)
   - Turn on **USB Debugging**
   - Turn on **Install via USB** (if available)
   - Turn off **Verify apps over USB** (optional, but helps avoid issues)

### Step 2: Connect Your Phone to Your PC

1. Connect your Android phone to your computer using a USB cable
2. On your phone, you'll see a prompt: **"Allow USB debugging?"**
   - Check **"Always allow from this computer"**
   - Tap **"Allow"** or **"OK"**

### Step 3: Verify Connection

Open PowerShell/Command Prompt in your project folder and run:

```bash
adb devices
```

You should see your device listed, for example:
```
List of devices attached
ABC123XYZ    device
```

If you see "unauthorized", check your phone for the USB debugging authorization prompt.

### Step 4: Run the App on Your Phone

1. **Make sure Metro bundler is running:**
   ```bash
   npm start
   ```

2. **In a new terminal, run:**
   ```bash
   npm run android
   ```

   The app will automatically install and launch on your connected phone.

### Step 5: Test the Camera

1. Open the app on your phone
2. Tap **"Test Camera Permissions"** to verify permissions
3. Tap **"Scan Paper"** to open the camera
4. The camera should work properly on your physical device!

## Troubleshooting

### Device Not Detected

1. **Install USB Drivers:**
   - Install your phone manufacturer's USB drivers (Samsung, Google, etc.)
   - Or install universal ADB drivers

2. **Try Different USB Cable:**
   - Use a data cable (not just charging cable)
   - Try a different USB port

3. **Restart ADB:**
   ```bash
   adb kill-server
   adb start-server
   adb devices
   ```

### Permission Issues

- Make sure you granted camera permissions when prompted
- Go to **Settings** → **Apps** → **PaperScanner** → **Permissions** → Enable **Camera**

### App Won't Install

- Make sure **"Install via USB"** is enabled in Developer Options
- Check if there's enough storage on your phone
- Try uninstalling the app first: `adb uninstall com.paperscanner`

### Still Having Issues?

1. Check if your phone and React Native version are compatible
2. Try using **Wireless Debugging** (Android 11+):
   - Enable **Wireless debugging** in Developer Options
   - Pair your device using the pairing code
   - Connect via `adb connect <IP>:<PORT>`

## Alternative: Build APK and Install Manually

If USB debugging doesn't work, you can build an APK:

```bash
cd android
./gradlew assembleDebug
```

The APK will be in: `android/app/build/outputs/apk/debug/app-debug.apk`

Transfer this file to your phone and install it manually.





