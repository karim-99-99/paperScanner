// import React, { useState, useEffect } from 'react';
// import {
//   SafeAreaView,
//   Button,
//   View,
//   Text,
//   Alert,
//   Platform,
//   PermissionsAndroid,
//   TextInput,
//   ScrollView,
//   StyleSheet,
//   TouchableOpacity,
//   Linking,
// } from 'react-native';
// import { NavigationContainer } from '@react-navigation/native';
// import { createStackNavigator } from '@react-navigation/stack';
// import DocumentScanner from '@vantezzen/react-native-document-scanner-plugin';
// import RNFS from 'react-native-fs';
// import { createPdf } from 'react-native-images-to-pdf';
// import PDFViewer from './PDFViewer';
// import Share from 'react-native-share';
// import QRScanner from './QRScanner';
// const Stack = createStackNavigator();

// interface SavedPDF {
//   name: string;
//   path: string;
//   folder: string;
// }

// // ---------- MAIN APP SCREEN ----------
// function MainApp({ navigation }: any) {
//   const [selectedFolder, setSelectedFolder] = useState<string>('Default');
//   const [folders, setFolders] = useState<string[]>(['Default']);
//   const [newFolderName, setNewFolderName] = useState<string>('');
//   const [savedPDFs, setSavedPDFs] = useState<SavedPDF[]>([]);
//   const [showFolderInput, setShowFolderInput] = useState<boolean>(false);
//   const [showSavedPDFs, setShowSavedPDFs] = useState<boolean>(false);
//   const [pdfNameInput, setPdfNameInput] = useState<string>('');
//   const [showPdfNameInput, setShowPdfNameInput] = useState<boolean>(false);
//   const [pendingImagePaths, setPendingImagePaths] = useState<string[]>([]);

//   const appImagesDir = `${RNFS.DocumentDirectoryPath}/PaperScanner/Images`;

//   useEffect(() => {
//     const initializeApp = async () => {
//       try {
//         await initializeStorage();
//         await loadFolders();
//         await loadSavedImages();
//       } catch (error) {
//         console.error('Initialization error:', error);
//       }
//     };
//     initializeApp();
//   }, []);

//   useEffect(() => {
//     if (folders.length > 0) {
//       loadSavedImages();
//     }
//   }, [selectedFolder, folders]);

//   async function initializeStorage() {
//     const exists = await RNFS.exists(appImagesDir);
//     if (!exists) await RNFS.mkdir(appImagesDir);
//   }

//   async function loadFolders() {
//     const dirs = await RNFS.readdir(appImagesDir);
//     const folderNames: string[] = [];

//     for (const dir of dirs) {
//       const path = `${appImagesDir}/${dir}`;
//       const stat = await RNFS.stat(path);
//       if (stat.isDirectory()) folderNames.push(dir);
//     }

//     if (!folderNames.includes('Default')) {
//       await RNFS.mkdir(`${appImagesDir}/Default`);
//       folderNames.push('Default');
//     }

//     setFolders(folderNames);
//     if (!folderNames.includes(selectedFolder)) {
//       setSelectedFolder('Default');
//     }
//   }

//   async function createFolder(folderName: string) {
//     if (!folderName.trim()) {
//       Alert.alert('Error', 'Folder name cannot be empty');
//       return;
//     }
//     const sanitized = folderName.trim().replace(/[^a-zA-Z0-9_-]/g, '_');
//     const path = `${appImagesDir}/${sanitized}`;
//     if (await RNFS.exists(path)) {
//       Alert.alert('Error', 'Folder already exists');
//       return;
//     }
//     await RNFS.mkdir(path);
//     setFolders([...folders, sanitized]);
//     setSelectedFolder(sanitized);
//     setNewFolderName('');
//     setShowFolderInput(false);
//   }

//   // async function handleScan() {
//   //   try {
//   //     console.log('Starting scan...');
      
//   //     const hasPermission = await ensurePermissions();
//   //     console.log('Has permission:', hasPermission);
      
//   //     if (!hasPermission) {
//   //       console.log('Permissions denied');
//   //       return;
//   //     }

//   //     console.log('Opening scanner...');
//   //     const result = await DocumentScanner.scanDocument();
//   //     console.log('Scanner result:', result);

//   //     const images = Array.isArray(result)
//   //       ? result
//   //       : result?.scannedImages ?? [];
        
//   //     console.log('Images found:', images.length);

//   //     if (images.length === 0) {
//   //       Alert.alert('No image captured', 'Try scanning again.');
//   //       return;
//   //     }

//   //     const paths = images.map((img: any) =>
//   //       (typeof img === 'string'
//   //         ? img
//   //         : img.path || img.uri || img.filePath
//   //       ).replace(/^file:\/\//, '')
//   //     );
      
//   //     console.log('Image paths:', paths);
//   //     setPendingImagePaths(paths);
//   //     setShowPdfNameInput(true);
//   //   } catch (error) {
//   //     console.error('Scan error:', error);
//   //     Alert.alert(
//   //       'Scan Error',
//   //       `Failed to scan: ${error instanceof Error ? error.message : String(error)}`
//   //     );
//   //   }
//   // }
// async function handleScan() {
//   navigation.navigate('QRScanner');
// }



//   async function ensurePermissions() {
//     if (Platform.OS !== 'android') return true;

//     try {
//       const permissions: string[] = [
//         PermissionsAndroid.PERMISSIONS.CAMERA,
//       ];

//       if (Platform.Version >= 33) {
//         permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
//       } else {
//         permissions.push(
//           PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
//           PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
//         );
//       }

//       const result = await PermissionsAndroid.requestMultiple(permissions);
//       console.log('Permission results:', result);
      
//       const allGranted = permissions.every(
//         permission => result[permission] === PermissionsAndroid.RESULTS.GRANTED
//       );

//       if (!allGranted) {
//         Alert.alert(
//           'Permissions Required',
//           'Camera and storage permissions are needed to scan documents.',
//           [
//             { text: 'Cancel', style: 'cancel' },
//             { text: 'Settings', onPress: () => Linking.openSettings() }
//           ]
//         );
//       }

//       return allGranted;
//     } catch (err) {
//       console.error('Permission error:', err);
//       Alert.alert('Error', 'Failed to request permissions');
//       return false;
//     }
//   }

//   async function createPDFWithName(name: string) {
//     if (!name.trim()) {
//       Alert.alert('Error', 'PDF name cannot be empty');
//       return;
//     }

//     const pdfName = name.endsWith('.pdf') ? name : `${name}.pdf`;
//     const outputPath = `${appImagesDir}/${selectedFolder}/${pdfName}`;
//     const pages = pendingImagePaths.map(path => ({ imagePath: path }));

//     await createPdf({ pages, outputPath });
//     await loadSavedImages();

//     setShowPdfNameInput(false);
//     setPendingImagePaths([]);
//     setPdfNameInput('');
//     Alert.alert('Success', `PDF "${pdfName}" created`, [
//       { text: 'View PDF', onPress: () => openPDF(outputPath) },
//       { text: 'OK' },
//     ]);
//   }

//   async function loadSavedImages() {
//     const pdfs: SavedPDF[] = [];
//     const dirs = await RNFS.readdir(appImagesDir);
//     for (const dir of dirs) {
//       const folderPath = `${appImagesDir}/${dir}`;
//       const stat = await RNFS.stat(folderPath);
//       if (!stat.isDirectory()) continue;

//       const files = await RNFS.readdir(folderPath);
//       for (const file of files) {
//         if (file.endsWith('.pdf'))
//           pdfs.push({ name: file, path: `${folderPath}/${file}`, folder: dir });
//       }
//     }
//     setSavedPDFs(pdfs);
//   }

//   async function openPDF(pdfPath: string) {
//     try {
//       const cleanPath = pdfPath.replace(/^file:\/\//, '');
//       const exists = await RNFS.exists(cleanPath);
//       if (!exists) {
//         Alert.alert('File Missing', 'This PDF file no longer exists.');
//         return;
//       }
//       navigation.navigate('PDFViewer', { path: cleanPath });
//     } catch (err) {
//       console.error(err);
//       Alert.alert('Error', 'Failed to open PDF.');
//     }
//   }

//   // 👇 FIXED: Share PDF Function
//   async function sharePDF(pdf: SavedPDF) {
//     try {
//       const cleanPath = pdf.path.replace(/^file:\/\//, '');
//       const exists = await RNFS.exists(cleanPath);
      
//       if (!exists) {
//         Alert.alert('File Missing', 'This PDF file no longer exists.');
//         return;
//       }

//       // Try copying to public directory first (more reliable for sharing)
//       const publicDir = `${RNFS.DownloadDirectoryPath}/PaperScanner/Shared`;
//       const publicPath = `${publicDir}/${pdf.name}`;
      
//       // Ensure directory exists
//       const dirExists = await RNFS.exists(publicDir);
//       if (!dirExists) {
//         await RNFS.mkdir(publicDir);
//       }
      
//       // Copy file to public directory
//       await RNFS.copyFile(cleanPath, publicPath);
//       console.log('File copied to:', publicPath);

//       // Share from public directory with proper URI
//       const shareOptions = {
//         title: 'Share PDF',
//         message: `Sharing ${pdf.name}`,
//         url: `file://${publicPath}`,
//         type: 'application/pdf',
//         failOnCancel: false,
//       };

//       console.log('Sharing with options:', shareOptions);
//       await Share.open(shareOptions);
      
//       // Clean up after sharing (with delay)
//       setTimeout(async () => {
//         try {
//           const tempExists = await RNFS.exists(publicPath);
//           if (tempExists) {
//             await RNFS.unlink(publicPath);
//             console.log('Cleaned up temporary file');
//           }
//         } catch (err) {
//           console.log('Could not clean up temp file:', err);
//         }
//       }, 5000);
      
//     } catch (error: any) {
//       console.error('Share error:', error);
      
//       // User cancelled
//       if (error.message && (
//           error.message.includes('User did not share') || 
//           error.message.includes('cancelled')
//       )) {
//         console.log('User cancelled share');
//         return;
//       }
      
//       Alert.alert(
//         'Share Error', 
//         'Unable to share PDF. Please try again or open the file in a PDF reader to share.'
//       );
//     }
//   }

//   async function deletePDF(pdf: SavedPDF) {
//     Alert.alert(
//       'Delete PDF',
//       `Are you sure you want to delete "${pdf.name}"?`,
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             try {
//               await RNFS.unlink(pdf.path);
//               await loadSavedImages();
//               Alert.alert('Success', 'PDF deleted successfully');
//             } catch (err) {
//               console.error('Delete error:', err);
//               Alert.alert('Error', 'Failed to delete PDF');
//             }
//           },
//         },
//       ]
//     );
//   }

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
//         <Text style={styles.title}>📄 Paper Scanner</Text>

//         <View style={styles.section}>
//           <Text style={styles.sectionTitle}>Select Folder</Text>
//           <ScrollView horizontal showsHorizontalScrollIndicator={false}>
//             {folders.map(folder => (
//               <TouchableOpacity
//                 key={folder}
//                 style={[
//                   styles.folderButton,
//                   selectedFolder === folder && styles.folderButtonSelected,
//                 ]}
//                 onPress={() => setSelectedFolder(folder)}>
//                 <Text
//                   style={[
//                     styles.folderText,
//                     selectedFolder === folder && styles.folderTextSelected,
//                   ]}>
//                   {folder}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </ScrollView>

//           {showFolderInput ? (
//             <View style={styles.inputContainer}>
//               <TextInput
//                 style={styles.input}
//                 placeholder="Enter folder name"
//                 value={newFolderName}
//                 onChangeText={setNewFolderName}
//               />
//               <View style={styles.buttonRow}>
//                 <TouchableOpacity 
//                   style={styles.smallButton}
//                   onPress={() => createFolder(newFolderName)}>
//                   <Text style={styles.buttonText}>Create</Text>
//                 </TouchableOpacity>
//                 <TouchableOpacity 
//                   style={[styles.smallButton, styles.cancelButton]}
//                   onPress={() => {
//                     setShowFolderInput(false);
//                     setNewFolderName('');
//                   }}>
//                   <Text style={styles.buttonText}>Cancel</Text>
//                 </TouchableOpacity>
//               </View>
//             </View>
//           ) : (
//             <TouchableOpacity 
//               style={styles.primaryButton}
//               onPress={() => setShowFolderInput(true)}>
//               <Text style={styles.buttonText}>+ New Folder</Text>
//             </TouchableOpacity>
//           )}
//         </View>

//         <View style={styles.section}>
//           <TouchableOpacity style={styles.scanButton} onPress={handleScan}>
//             <Text style={styles.scanButtonText}>📷 Scan Document</Text>
//           </TouchableOpacity>
//         </View>

//         {showPdfNameInput && (
//           <View style={styles.section}>
//             <Text style={styles.sectionTitle}>Name Your PDF</Text>
//             <TextInput
//               style={styles.input}
//               placeholder="Enter PDF name"
//               value={pdfNameInput}
//               onChangeText={setPdfNameInput}
//               autoFocus
//             />
//             <View style={styles.buttonRow}>
//               <TouchableOpacity 
//                 style={styles.smallButton}
//                 onPress={() => createPDFWithName(pdfNameInput)}>
//                 <Text style={styles.buttonText}>Save</Text>
//               </TouchableOpacity>
//               <TouchableOpacity 
//                 style={[styles.smallButton, styles.cancelButton]}
//                 onPress={() => {
//                   setShowPdfNameInput(false);
//                   setPendingImagePaths([]);
//                   setPdfNameInput('');
//                 }}>
//                 <Text style={styles.buttonText}>Cancel</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//         )}

//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>
//               Saved PDFs ({savedPDFs.filter(pdf => pdf.folder === selectedFolder).length})
//             </Text>
//             <TouchableOpacity
//               style={styles.toggleButton}
//               onPress={() => setShowSavedPDFs(!showSavedPDFs)}>
//               <Text style={styles.toggleButtonText}>
//                 {showSavedPDFs ? 'Hide' : 'Show'}
//               </Text>
//             </TouchableOpacity>
//           </View>

//           {showSavedPDFs && (
//             <View style={styles.pdfList}>
//               {savedPDFs.filter(pdf => pdf.folder === selectedFolder).length === 0 ? (
//                 <Text style={styles.emptyText}>No PDFs in this folder</Text>
//               ) : (
//                 savedPDFs
//                   .filter(pdf => pdf.folder === selectedFolder)
//                   .map((pdf, idx) => (
//                     <View key={idx} style={styles.pdfItem}>
//                       <Text style={styles.pdfName} numberOfLines={1}>
//                         📄 {pdf.name}
//                       </Text>
//                       <View style={styles.pdfButtons}>
//                         <TouchableOpacity
//                           style={styles.actionButton}
//                           onPress={() => openPDF(pdf.path)}>
//                           <Text style={styles.actionButtonText}>Open</Text>
//                         </TouchableOpacity>
//                         <TouchableOpacity
//                           style={[styles.actionButton, styles.shareButton]}
//                           onPress={() => sharePDF(pdf)}>
//                           <Text style={styles.actionButtonText}>Share</Text>
//                         </TouchableOpacity>
//                         <TouchableOpacity
//                           style={[styles.actionButton, styles.deleteButton]}
//                           onPress={() => deletePDF(pdf)}>
//                           <Text style={styles.actionButtonText}>Delete</Text>
//                         </TouchableOpacity>
//                       </View>
//                     </View>
//                   ))
//               )}
//             </View>
//           )}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// export default function App() {
//   return (
//     <NavigationContainer>
//     <Stack.Navigator initialRouteName="Home">
//   <Stack.Screen name="Home" component={MainApp} options={{ title: 'Paper Scanner' }} />
//   <Stack.Screen name="QRScanner" component={QRScanner} options={{ title: 'QR Scanner' }} />
//   <Stack.Screen name="PDFViewer" component={PDFViewer} options={{ title: 'View PDF' }} />
// </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#f5f5f5' },
//   scrollView: { flex: 1 },
//   content: { padding: 20 },
//   title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
//   section: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3 },
//   sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
//   sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
//   folderButton: { paddingHorizontal: 15, paddingVertical: 8, marginRight: 10, borderRadius: 20, backgroundColor: '#e0e0e0' },
//   folderButtonSelected: { backgroundColor: '#2196f3' },
//   folderText: { color: '#444', fontWeight: '500' },
//   folderTextSelected: { color: '#fff', fontWeight: 'bold' },
//   inputContainer: { marginTop: 10 },
//   input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, backgroundColor: '#fff', marginBottom: 10, fontSize: 16 },
//   buttonRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
//   smallButton: { flex: 1, backgroundColor: '#2196f3', padding: 12, borderRadius: 8, alignItems: 'center' },
//   cancelButton: { backgroundColor: '#757575' },
//   primaryButton: { backgroundColor: '#2196f3', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
//   buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
//   scanButton: { backgroundColor: '#4caf50', padding: 16, borderRadius: 10, alignItems: 'center' },
//   scanButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
//   toggleButton: { backgroundColor: '#2196f3', paddingHorizontal: 15, paddingVertical: 6, borderRadius: 15 },
//   toggleButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
//   pdfList: { marginTop: 10 },
//   pdfItem: { backgroundColor: '#e3f2fd', padding: 12, marginBottom: 10, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#2196f3' },
//   pdfName: { fontWeight: 'bold', color: '#1565c0', fontSize: 16, marginBottom: 8 },
//   pdfButtons: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
//   actionButton: { flex: 1, backgroundColor: '#2196f3', padding: 8, borderRadius: 6, alignItems: 'center' },
//   shareButton: { backgroundColor: '#ff9800' },
//   deleteButton: { backgroundColor: '#f44336' },
//   actionButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
//   emptyText: { textAlign: 'center', color: '#999', fontStyle: 'italic', padding: 20 },
// });



import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  Button,
  View,
  Text,
  Alert,
  Platform,
  PermissionsAndroid,
  TextInput,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import DocumentScanner from '@vantezzen/react-native-document-scanner-plugin';
import RNFS from 'react-native-fs';
import { createPdf } from 'react-native-images-to-pdf';
import PDFViewer from './PDFViewer';
import Share from 'react-native-share';
import QRScanner from './QRScanner';
const Stack = createStackNavigator();

interface SavedPDF {
  name: string;
  path: string;
  folder: string;
}

// ---------- MAIN APP SCREEN ----------
function MainApp({ navigation, route }: any) {
  const [selectedFolder, setSelectedFolder] = useState<string>('Default');
  const [folders, setFolders] = useState<string[]>(['Default']);
  const [newFolderName, setNewFolderName] = useState<string>('');
  const [savedPDFs, setSavedPDFs] = useState<SavedPDF[]>([]);
  const [showFolderInput, setShowFolderInput] = useState<boolean>(false);
  const [showSavedPDFs, setShowSavedPDFs] = useState<boolean>(false);
  const [pdfNameInput, setPdfNameInput] = useState<string>('');
  const [showPdfNameInput, setShowPdfNameInput] = useState<boolean>(false);
  const [pendingImagePaths, setPendingImagePaths] = useState<string[]>([]);

  const appImagesDir = `${RNFS.DocumentDirectoryPath}/PaperScanner/Images`;

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await initializeStorage();
        await loadFolders();
        await loadSavedImages();
      } catch (error) {
        console.error('Initialization error:', error);
      }
    };
    initializeApp();
  }, []);

  useEffect(() => {
    if (folders.length > 0) {
      loadSavedImages();
    }
  }, [selectedFolder, folders]);

  // Handle QR verification result
  useEffect(() => {
    if (route.params?.startScan) {
      // Clear the parameter to prevent repeated scans
      navigation.setParams({ startScan: false });
      // Start the actual document scan
      handleActualDocumentScan();
    }
  }, [route.params?.startScan]);

  async function initializeStorage() {
    const exists = await RNFS.exists(appImagesDir);
    if (!exists) await RNFS.mkdir(appImagesDir);
  }

  async function loadFolders() {
    const dirs = await RNFS.readdir(appImagesDir);
    const folderNames: string[] = [];

    for (const dir of dirs) {
      const path = `${appImagesDir}/${dir}`;
      const stat = await RNFS.stat(path);
      if (stat.isDirectory()) folderNames.push(dir);
    }

    if (!folderNames.includes('Default')) {
      await RNFS.mkdir(`${appImagesDir}/Default`);
      folderNames.push('Default');
    }

    setFolders(folderNames);
    if (!folderNames.includes(selectedFolder)) {
      setSelectedFolder('Default');
    }
  }

  async function createFolder(folderName: string) {
    if (!folderName.trim()) {
      Alert.alert('Error', 'Folder name cannot be empty');
      return;
    }
    const sanitized = folderName.trim().replace(/[^a-zA-Z0-9_-]/g, '_');
    const path = `${appImagesDir}/${sanitized}`;
    if (await RNFS.exists(path)) {
      Alert.alert('Error', 'Folder already exists');
      return;
    }
    await RNFS.mkdir(path);
    setFolders([...folders, sanitized]);
    setSelectedFolder(sanitized);
    setNewFolderName('');
    setShowFolderInput(false);
  }

  // This function navigates to QR scanner
  async function handleScan() {
    navigation.navigate('QRScanner');
  }

  // This function performs the actual document scan after QR verification
  async function handleActualDocumentScan() {
    try {
      console.log('Starting document scan...');
      
      const hasPermission = await ensurePermissions();
      console.log('Has permission:', hasPermission);
      
      if (!hasPermission) {
        console.log('Permissions denied');
        return;
      }

      console.log('Opening document scanner...');
      const result = await DocumentScanner.scanDocument();
      console.log('Scanner result:', result);

      const images = Array.isArray(result)
        ? result
        : result?.scannedImages ?? [];
        
      console.log('Images found:', images.length);

      if (images.length === 0) {
        Alert.alert('No image captured', 'Try scanning again.');
        return;
      }

      const paths = images.map((img: any) =>
        (typeof img === 'string'
          ? img
          : img.path || img.uri || img.filePath
        ).replace(/^file:\/\//, '')
      );
      
      console.log('Image paths:', paths);
      setPendingImagePaths(paths);
      setShowPdfNameInput(true);
    } catch (error) {
      console.error('Scan error:', error);
      Alert.alert(
        'Scan Error',
        `Failed to scan: ${error instanceof Error ? error.message : String(error)}`
      );
    }
  }

  async function ensurePermissions() {
    if (Platform.OS !== 'android') return true;

    try {
      const permissions: string[] = [
        PermissionsAndroid.PERMISSIONS.CAMERA,
      ];

      if (Platform.Version >= 33) {
        permissions.push(PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES);
      } else {
        permissions.push(
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
        );
      }

      const result = await PermissionsAndroid.requestMultiple(permissions);
      console.log('Permission results:', result);
      
      const allGranted = permissions.every(
        permission => result[permission] === PermissionsAndroid.RESULTS.GRANTED
      );

      if (!allGranted) {
        Alert.alert(
          'Permissions Required',
          'Camera and storage permissions are needed to scan documents.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Settings', onPress: () => Linking.openSettings() }
          ]
        );
      }

      return allGranted;
    } catch (err) {
      console.error('Permission error:', err);
      Alert.alert('Error', 'Failed to request permissions');
      return false;
    }
  }

  async function createPDFWithName(name: string) {
    if (!name.trim()) {
      Alert.alert('Error', 'PDF name cannot be empty');
      return;
    }

    const pdfName = name.endsWith('.pdf') ? name : `${name}.pdf`;
    const outputPath = `${appImagesDir}/${selectedFolder}/${pdfName}`;
    const pages = pendingImagePaths.map(path => ({ imagePath: path }));

    await createPdf({ pages, outputPath });
    await loadSavedImages();

    setShowPdfNameInput(false);
    setPendingImagePaths([]);
    setPdfNameInput('');
    Alert.alert('Success', `PDF "${pdfName}" created`, [
      { text: 'View PDF', onPress: () => openPDF(outputPath) },
      { text: 'OK' },
    ]);
  }

  async function loadSavedImages() {
    const pdfs: SavedPDF[] = [];
    const dirs = await RNFS.readdir(appImagesDir);
    for (const dir of dirs) {
      const folderPath = `${appImagesDir}/${dir}`;
      const stat = await RNFS.stat(folderPath);
      if (!stat.isDirectory()) continue;

      const files = await RNFS.readdir(folderPath);
      for (const file of files) {
        if (file.endsWith('.pdf'))
          pdfs.push({ name: file, path: `${folderPath}/${file}`, folder: dir });
      }
    }
    setSavedPDFs(pdfs);
  }

  async function openPDF(pdfPath: string) {
    try {
      const cleanPath = pdfPath.replace(/^file:\/\//, '');
      const exists = await RNFS.exists(cleanPath);
      if (!exists) {
        Alert.alert('File Missing', 'This PDF file no longer exists.');
        return;
      }
      navigation.navigate('PDFViewer', { path: cleanPath });
    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to open PDF.');
    }
  }

  async function sharePDF(pdf: SavedPDF) {
    try {
      const cleanPath = pdf.path.replace(/^file:\/\//, '');
      const exists = await RNFS.exists(cleanPath);
      
      if (!exists) {
        Alert.alert('File Missing', 'This PDF file no longer exists.');
        return;
      }

      // Try copying to public directory first (more reliable for sharing)
      const publicDir = `${RNFS.DownloadDirectoryPath}/PaperScanner/Shared`;
      const publicPath = `${publicDir}/${pdf.name}`;
      
      // Ensure directory exists
      const dirExists = await RNFS.exists(publicDir);
      if (!dirExists) {
        await RNFS.mkdir(publicDir);
      }
      
      // Copy file to public directory
      await RNFS.copyFile(cleanPath, publicPath);
      console.log('File copied to:', publicPath);

      // Share from public directory with proper URI
      const shareOptions = {
        title: 'Share PDF',
        message: `Sharing ${pdf.name}`,
        url: `file://${publicPath}`,
        type: 'application/pdf',
        failOnCancel: false,
      };

      console.log('Sharing with options:', shareOptions);
      await Share.open(shareOptions);
      
      // Clean up after sharing (with delay)
      setTimeout(async () => {
        try {
          const tempExists = await RNFS.exists(publicPath);
          if (tempExists) {
            await RNFS.unlink(publicPath);
            console.log('Cleaned up temporary file');
          }
        } catch (err) {
          console.log('Could not clean up temp file:', err);
        }
      }, 5000);
      
    } catch (error: any) {
      console.error('Share error:', error);
      
      // User cancelled
      if (error.message && (
          error.message.includes('User did not share') || 
          error.message.includes('cancelled')
      )) {
        console.log('User cancelled share');
        return;
      }
      
      Alert.alert(
        'Share Error', 
        'Unable to share PDF. Please try again or open the file in a PDF reader to share.'
      );
    }
  }

  async function deletePDF(pdf: SavedPDF) {
    Alert.alert(
      'Delete PDF',
      `Are you sure you want to delete "${pdf.name}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await RNFS.unlink(pdf.path);
              await loadSavedImages();
              Alert.alert('Success', 'PDF deleted successfully');
            } catch (err) {
              console.error('Delete error:', err);
              Alert.alert('Error', 'Failed to delete PDF');
            }
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <Text style={styles.title}>📄 Paper Scanner</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Select Folder</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {folders.map(folder => (
              <TouchableOpacity
                key={folder}
                style={[
                  styles.folderButton,
                  selectedFolder === folder && styles.folderButtonSelected,
                ]}
                onPress={() => setSelectedFolder(folder)}>
                <Text
                  style={[
                    styles.folderText,
                    selectedFolder === folder && styles.folderTextSelected,
                  ]}>
                  {folder}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {showFolderInput ? (
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Enter folder name"
                value={newFolderName}
                onChangeText={setNewFolderName}
              />
              <View style={styles.buttonRow}>
                <TouchableOpacity 
                  style={styles.smallButton}
                  onPress={() => createFolder(newFolderName)}>
                  <Text style={styles.buttonText}>Create</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[styles.smallButton, styles.cancelButton]}
                  onPress={() => {
                    setShowFolderInput(false);
                    setNewFolderName('');
                  }}>
                  <Text style={styles.buttonText}>Cancel</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.primaryButton}
              onPress={() => setShowFolderInput(true)}>
              <Text style={styles.buttonText}>+ New Folder</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.section}>
          <TouchableOpacity style={styles.scanButton} onPress={handleScan}>
            <Text style={styles.scanButtonText}>📷 Scan Document</Text>
          </TouchableOpacity>
        </View>

        {showPdfNameInput && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Name Your PDF</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter PDF name"
              value={pdfNameInput}
              onChangeText={setPdfNameInput}
              autoFocus
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity 
                style={styles.smallButton}
                onPress={() => createPDFWithName(pdfNameInput)}>
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.smallButton, styles.cancelButton]}
                onPress={() => {
                  setShowPdfNameInput(false);
                  setPendingImagePaths([]);
                  setPdfNameInput('');
                }}>
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Saved PDFs ({savedPDFs.filter(pdf => pdf.folder === selectedFolder).length})
            </Text>
            <TouchableOpacity
              style={styles.toggleButton}
              onPress={() => setShowSavedPDFs(!showSavedPDFs)}>
              <Text style={styles.toggleButtonText}>
                {showSavedPDFs ? 'Hide' : 'Show'}
              </Text>
            </TouchableOpacity>
          </View>

          {showSavedPDFs && (
            <View style={styles.pdfList}>
              {savedPDFs.filter(pdf => pdf.folder === selectedFolder).length === 0 ? (
                <Text style={styles.emptyText}>No PDFs in this folder</Text>
              ) : (
                savedPDFs
                  .filter(pdf => pdf.folder === selectedFolder)
                  .map((pdf, idx) => (
                    <View key={idx} style={styles.pdfItem}>
                      <Text style={styles.pdfName} numberOfLines={1}>
                        📄 {pdf.name}
                      </Text>
                      <View style={styles.pdfButtons}>
                        <TouchableOpacity
                          style={styles.actionButton}
                          onPress={() => openPDF(pdf.path)}>
                          <Text style={styles.actionButtonText}>Open</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.actionButton, styles.shareButton]}
                          onPress={() => sharePDF(pdf)}>
                          <Text style={styles.actionButtonText}>Share</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          style={[styles.actionButton, styles.deleteButton]}
                          onPress={() => deletePDF(pdf)}>
                          <Text style={styles.actionButtonText}>Delete</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={MainApp} options={{ title: 'Paper Scanner' }} />
        <Stack.Screen name="QRScanner" component={QRScanner} options={{ title: 'QR Scanner' }} />
        <Stack.Screen name="PDFViewer" component={PDFViewer} options={{ title: 'View PDF' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  scrollView: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: '#333' },
  section: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 15, elevation: 3 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  folderButton: { paddingHorizontal: 15, paddingVertical: 8, marginRight: 10, borderRadius: 20, backgroundColor: '#e0e0e0' },
  folderButtonSelected: { backgroundColor: '#2196f3' },
  folderText: { color: '#444', fontWeight: '500' },
  folderTextSelected: { color: '#fff', fontWeight: 'bold' },
  inputContainer: { marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, backgroundColor: '#fff', marginBottom: 10, fontSize: 16 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  smallButton: { flex: 1, backgroundColor: '#2196f3', padding: 12, borderRadius: 8, alignItems: 'center' },
  cancelButton: { backgroundColor: '#757575' },
  primaryButton: { backgroundColor: '#2196f3', padding: 12, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  scanButton: { backgroundColor: '#4caf50', padding: 16, borderRadius: 10, alignItems: 'center' },
  scanButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  toggleButton: { backgroundColor: '#2196f3', paddingHorizontal: 15, paddingVertical: 6, borderRadius: 15 },
  toggleButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  pdfList: { marginTop: 10 },
  pdfItem: { backgroundColor: '#e3f2fd', padding: 12, marginBottom: 10, borderRadius: 8, borderLeftWidth: 4, borderLeftColor: '#2196f3' },
  pdfName: { fontWeight: 'bold', color: '#1565c0', fontSize: 16, marginBottom: 8 },
  pdfButtons: { flexDirection: 'row', justifyContent: 'space-between', gap: 8 },
  actionButton: { flex: 1, backgroundColor: '#2196f3', padding: 8, borderRadius: 6, alignItems: 'center' },
  shareButton: { backgroundColor: '#ff9800' },
  deleteButton: { backgroundColor: '#f44336' },
  actionButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  emptyText: { textAlign: 'center', color: '#999', fontStyle: 'italic', padding: 20 },
});