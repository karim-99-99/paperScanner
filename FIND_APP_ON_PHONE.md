# Where to Find PaperScanner App on Your Phone

## App Name

The app is called **"PaperScanner"** on your phone.

## Where to Find It

### Method 1: App Drawer (Most Common)

1. **Unlock your phone**
2. **Swipe up** from the bottom of the screen (or tap the app drawer icon - usually 6 dots or squares)
3. **Scroll through your apps** or use the search bar
4. **Look for "PaperScanner"** - it should have an app icon
5. **Tap the icon** to open the app

### Method 2: Home Screen

- After installation, the app might automatically appear on your **home screen**
- Look for the **PaperScanner** icon
- If you don't see it, check the **app drawer** (Method 1)

### Method 3: Search

1. **Open your app drawer**
2. **Use the search bar** at the top
3. **Type "PaperScanner"** or "Paper" or "Scanner"
4. **Tap the app** when it appears

### Method 4: Settings → Apps

1. Go to **Settings** → **Apps** (or **Applications**)
2. Scroll down or search for **"PaperScanner"**
3. Tap on it to open

## App Icon

The app will have a default Android app icon (usually a colored square with the letter "P" or the app name).

## If You Can't Find It

### Check if it's installed:

Run this command in PowerShell:

```powershell
adb shell pm list packages | findstr paperscanner
```

If it shows `package:com.paperscanner`, the app is installed.

### Reinstall the app:

```bash
npm run android
```

### Launch the app directly from computer:

```bash
adb shell am start -n com.paperscanner/.MainActivity
```

This will launch the app on your phone even if you can't find the icon.

## First Launch

When you first open the app:

1. You may be asked for **Camera permission** - tap **"Allow"**
2. You may be asked for **Storage permission** - tap **"Allow"**
3. The app will show a button: **"Scan Paper"**
4. Tap it to test the camera!

## Troubleshooting

### App installed but not visible?

- **Restart your phone** - sometimes apps need a restart to appear
- **Check if it's in a folder** - some phones organize apps automatically
- **Clear launcher cache** - Go to Settings → Apps → Your Launcher → Clear Cache

### App won't open?

- Make sure you granted all permissions
- Try uninstalling and reinstalling: `adb uninstall com.paperscanner` then `npm run android`

### Can't find it anywhere?

- The app might be hidden or in a disabled state
- Check Settings → Apps → See all apps → Look for PaperScanner
- If it shows as disabled, enable it




