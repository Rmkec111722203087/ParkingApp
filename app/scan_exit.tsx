import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Modal } from 'react-native';
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ScanExitScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      const timeout = setTimeout(() => setIsActive(true), 500);
      setScanned(false);
      setModalVisible(false);
      return () => {
        setIsActive(false);
        clearTimeout(timeout);
      };
    }, [])
  );

  const handleExit = (data: string) => {
    if (scanned) return;
    setScanned(true);
    setModalVisible(true); // Open Dialog
  };

  const finishProcess = () => {
    setModalVisible(false);
    router.dismissAll();
    router.replace('/home'); 
  };

  if (!permission) return <View style={styles.center}><ActivityIndicator /></View>;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
         <TouchableOpacity style={styles.btn} onPress={requestPermission}>
            <Text style={styles.btnText}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {isActive && (
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="back"
          onBarcodeScanned={scanned ? undefined : ({ data }) => handleExit(data)}
        />
      )}

      <View style={styles.overlay}>
        <View style={styles.scanFrame} />
        <Text style={styles.text}>Scan Exit QR</Text>
      </View>
      
      <TouchableOpacity 
        style={styles.simBtn} 
        onPress={() => handleExit("EXIT-GATE")}
      >
         <Text style={styles.simText}>Simulate Exit</Text>
      </TouchableOpacity>

      {/* --- CUSTOM DIALOG BOX --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={finishProcess}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="lock-open" size={60} color="#3498db" />
            <Text style={styles.modalTitle}>Gate Opening</Text>
            <Text style={styles.modalText}>Thank you for parking with us. Have a safe drive!</Text>
            
            <TouchableOpacity style={styles.confirmBtn} onPress={finishProcess}>
              <Text style={styles.confirmText}>Finish & Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'black' },
  overlay: { ...StyleSheet.absoluteFillObject, justifyContent: 'center', alignItems: 'center' },
  scanFrame: { width: 250, height: 250, borderWidth: 2, borderColor: '#3498db', backgroundColor: 'transparent', marginBottom: 20 },
  text: { color: 'white', fontSize: 18, fontWeight: 'bold', backgroundColor: 'rgba(0,0,0,0.6)', padding: 10, borderRadius: 5 },
  simBtn: { position: 'absolute', bottom: 50, alignSelf: 'center', padding: 15, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10 },
  simText: { color: 'white', fontWeight: 'bold' },
  btn: { backgroundColor: '#3498db', padding: 15, borderRadius: 8 },
  btnText: { color: 'white', fontWeight: 'bold' },

  // MODAL STYLES
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 30, alignItems: 'center', elevation: 10 },
  modalTitle: { fontSize: 24, fontWeight: 'bold', marginVertical: 15, color: '#333' },
  modalText: { fontSize: 16, color: '#666', marginBottom: 25, textAlign: 'center', lineHeight: 22 },
  confirmBtn: { backgroundColor: '#3498db', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 30, width: '100%', alignItems: 'center' },
  confirmText: { color: 'white', fontWeight: 'bold', fontSize: 18 }
});