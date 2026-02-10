import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, Modal } from 'react-native';
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
// IMPORT THE NEW LOGIC
import { getAssignedSlot } from './utils/parkingLogic';

export default function ScanEntryScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [modalVisible, setModalVisible] = useState(false); // Controls the dialog
  const [scannedData, setScannedData] = useState("");
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      setIsActive(true);
      setScanned(false);
      setModalVisible(false);
      return () => setIsActive(false);
    }, [])
  );

  const handleScan = (data: string) => {
    if (scanned) return;
    setScanned(true);
    setScannedData(data);
    setModalVisible(true);
  };

  const confirmEntry = () => {
    setModalVisible(false);
    
    // CALL THE INTELLIGENT ALGORITHM HERE
    const smartSlot = getAssignedSlot(); 

    router.replace({
      pathname: '/allocation',
      params: { slotId: smartSlot } // Pass the calculated slot
    });
  };

  const cancelScan = () => {
    setModalVisible(false);
    setScanned(false); // Allow scanning again
  };

  if (!permission) return <View style={styles.center}><ActivityIndicator /></View>;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{color:'white', marginBottom: 20}}>Camera permission required</Text>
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
          onBarcodeScanned={scanned ? undefined : ({ data }) => handleScan(data)}
        />
      )}

      {/* Camera Overlay */}
      <View style={styles.overlay}>
        <View style={styles.scanFrame} />
        <Text style={styles.text}>Scan Entry QR</Text>
      </View>

      {/* Simulator Button */}
      <TouchableOpacity 
        style={styles.simBtn} 
        onPress={() => handleScan("GATE-A")}
      >
         <Text style={styles.simText}>Simulate Scan</Text>
      </TouchableOpacity>

      {/* --- CUSTOM DIALOG BOX --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={cancelScan}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="checkmark-circle" size={60} color="#2ecc71" />
            <Text style={styles.modalTitle}>Entry Confirmed</Text>
            <Text style={styles.modalText}>Gate ID: {scannedData}</Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={cancelScan}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.confirmBtn} onPress={confirmEntry}>
                <Text style={styles.confirmText}>Proceed</Text>
              </TouchableOpacity>
            </View>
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
  scanFrame: { width: 250, height: 250, borderWidth: 2, borderColor: '#00ff00', backgroundColor: 'transparent', marginBottom: 20 },
  text: { color: 'white', fontSize: 18, fontWeight: 'bold', backgroundColor: 'rgba(0,0,0,0.6)', padding: 10, borderRadius: 5 },
  simBtn: { position: 'absolute', bottom: 50, alignSelf: 'center', padding: 15, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10 },
  simText: { color: 'white', fontWeight: 'bold' },
  btn: { backgroundColor: '#3498db', padding: 15, borderRadius: 8 },
  btnText: { color: 'white', fontWeight: 'bold' },

  // MODAL STYLES
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '80%', backgroundColor: 'white', borderRadius: 20, padding: 30, alignItems: 'center', elevation: 5 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginVertical: 10, color: '#333' },
  modalText: { fontSize: 16, color: '#666', marginBottom: 20, textAlign: 'center' },
  modalButtons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between' },
  cancelBtn: { flex: 1, padding: 15, alignItems: 'center' },
  confirmBtn: { flex: 1, backgroundColor: '#2ecc71', padding: 15, borderRadius: 10, alignItems: 'center', marginLeft: 10 },
  cancelText: { color: '#e74c3c', fontWeight: 'bold', fontSize: 16 },
  confirmText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});