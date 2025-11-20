import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Camera, useCameraDevice, useCodeScanner } from 'react-native-vision-camera';

export default function QRScanner({ navigation }: any) {
  const [scanned, setScanned] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const device = useCameraDevice('back');
  const SECRET_KEY = "PAPER-SCANNER-SECURE-2025";

  useEffect(() => {
    checkPermissions();
  }, []);

  const checkPermissions = async () => {
    const cameraPermission = await Camera.requestCameraPermission();
    setHasPermission(cameraPermission === 'granted');
    
    if (cameraPermission === 'denied') {
      Alert.alert(
        'Camera Permission Required',
        'Please enable camera permissions in settings to scan QR codes.',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
  };

  const codeScanner = useCodeScanner({
    codeTypes: ['qr'],
    onCodeScanned: (codes) => {
      if (scanned || codes.length === 0) return;
      
      const data = codes[0]?.value;
      if (!data) return;
      
      setScanned(true);
      console.log("QR Detected:", data);

      if (data.includes(SECRET_KEY)) {
        Alert.alert("✅ Valid Page", "QR Verified, starting scan...", [
          {
            text: "Continue",
            onPress: () => {
              navigation.navigate("Home", { startScan: true });
            },
          },
        ]);
      } else {
        Alert.alert("❌ Invalid Page", "This is not a valid notebook page.", [
          {
            text: "Try Again",
            onPress: () => setScanned(false),
          },
          {
            text: "Cancel",
            onPress: () => navigation.goBack(),
          }
        ]);
      }
    }
  });

  if (!hasPermission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#2196f3" />
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!device) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>No camera device found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={!scanned}
        codeScanner={codeScanner}
      />
      <View style={styles.overlay}>
        <View style={styles.scanBox} />
        <Text style={styles.text}>Scan the QR code on your notebook page</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  scanBox: {
    width: 250,
    height: 250,
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 20,
    backgroundColor: 'transparent',
  },
  text: { 
    position: 'absolute',
    bottom: 100,
    backgroundColor: "rgba(0,0,0,0.7)", 
    color: "#fff", 
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    textAlign: 'center',
  },
  loadingText: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
  },
  errorText: {
    color: '#f44336',
    fontSize: 16,
    textAlign: 'center',
  },
});