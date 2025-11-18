// import AsyncStorage from '@react-native-async-storage/async-storage';

// await AsyncStorage.setItem(
//   `progress_${childName}`,
//   JSON.stringify({ score, date: new Date() })
// );


//write it in the childprogress file





//NfcReader

// import React, { useEffect, useState } from 'react';
// import { View, Text, Pressable, StyleSheet, Alert } from 'react-native';
// import NfcManager, { NfcTech } from 'react-native-nfc-manager';

// // Start NFC
// NfcManager.start();

// // 🏷️ Map tag IDs to options (replace with your real tag IDs)
// const TAG_MAP = {
//   '04AABB2298C6': 'A',
//   '0423CD99AF11': 'B',
//   '0477FDEE8810': 'C',
//   '0432EAD199C2': 'D',
// };

// export default function NfcReaderScreen() {
//   const [lastDetected, setLastDetected] = useState(null);

//   useEffect(() => {
//     return () => {
//       NfcManager.unregisterTagEvent().catch(() => 0);
//     };
//   }, []);

//   // 🧠 Start NFC scan
//   async function startScan() {
//     try {
//       setLastDetected('⏳ Scanning for tag...');
//       await NfcManager.requestTechnology(NfcTech.Ndef);
//       const tag = await NfcManager.getTag();

//       if (!tag) {
//         setLastDetected('⚠️ No tag detected. Bring it closer.');
//         Alert.alert('No tag found', 'Please bring the tag closer.');
//         return;
//       }

//       const tagId = tag.id?.toUpperCase();
//       const option = TAG_MAP[tagId];

//       if (option) {
//         setLastDetected(`✅ Option ${option} detected!`);
//       } else {
//         setLastDetected(`❌ Unknown tag: ${tagId}`);
//       }
//     } catch (err) {
//       setLastDetected('⚠️ Could not read tag. Try again.');
//       console.warn(err);
//     } finally {
//       NfcManager.cancelTechnologyRequest();
//     }
//   }

//   return (
//     <View style={styles.container}>
//       <Text style={styles.title}>📡 NFC Reader</Text>

//       <Pressable
//         onPress={startScan}
//         style={({ pressed }) => [
//           styles.button,
//           pressed && { opacity: 0.8 },
//         ]}
//       >
//         <Text style={styles.buttonText}>Scan your option</Text>
//       </Pressable>

//       {lastDetected && <Text style={styles.result}>{lastDetected}</Text>}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#0f2027',
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 20,
//   },
//   title: {
//     fontSize: 28,
//     color: '#fff',
//     fontWeight: 'bold',
//     marginBottom: 40,
//   },
//   button: {
//     backgroundColor: '#FEE715',
//     paddingVertical: 16,
//     paddingHorizontal: 50,
//     borderRadius: 14,
//     elevation: 6,
//   },
//   buttonText: {
//     color: '#101820',
//     fontSize: 18,
//     fontWeight: 'bold',
//   },
//   result: {
//     marginTop: 40,
//     fontSize: 20,
//     color: '#fff',
//     textAlign: 'center',
//   },
// });

