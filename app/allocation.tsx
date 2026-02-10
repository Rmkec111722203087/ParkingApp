import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AllocationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const slotId = params.slotId || "B-42";
  const [modalVisible, setModalVisible] = useState(false);

  const startTimer = () => {
    setModalVisible(false); // Close dialog
    const startTime = Date.now().toString();
    router.replace({
      pathname: "/timer",
      params: { slotId, startTime }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Assigned Slot</Text>
      <View style={styles.card}>
        <Text style={styles.slotText}>{slotId}</Text>
      </View>
      <Text style={styles.instruction}>Park your vehicle here.</Text>

      {/* Main Action Button */}
      <TouchableOpacity style={styles.btn} onPress={() => setModalVisible(true)}>
        <Text style={styles.btnText}>Confirm Presence</Text>
      </TouchableOpacity>

      {/* --- CUSTOM DIALOG MODAL --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="car-sport" size={50} color="#3498db" />
            <Text style={styles.modalTitle}>Confirm Parking</Text>
            <Text style={styles.modalText}>
              Are you correctly parked in slot <Text style={{fontWeight: 'bold'}}>{slotId}</Text>?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelBtn} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.confirmBtn} 
                onPress={startTimer}
              >
                <Text style={styles.confirmText}>Yes, Start Timer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' },
  label: { fontSize: 18, color: '#666', marginBottom: 10 },
  card: { backgroundColor: 'white', paddingVertical: 30, paddingHorizontal: 50, borderRadius: 20, elevation: 5, marginBottom: 30, borderWidth: 1, borderColor: '#ddd' },
  slotText: { fontSize: 48, fontWeight: 'bold', color: '#2c3e50' },
  instruction: { fontSize: 16, color: '#7f8c8d', marginBottom: 40 },
  btn: { backgroundColor: '#27ae60', paddingVertical: 16, paddingHorizontal: 40, borderRadius: 30, elevation: 3 },
  btnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

  // MODAL STYLES
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center', elevation: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginVertical: 15, color: '#333' },
  modalText: { fontSize: 16, color: '#666', marginBottom: 25, textAlign: 'center' },
  modalButtons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 10 },
  cancelBtn: { flex: 1, padding: 15, alignItems: 'center' },
  confirmBtn: { flex: 1.5, backgroundColor: '#2ecc71', padding: 15, borderRadius: 12, alignItems: 'center', marginLeft: 10 },
  cancelText: { color: '#e74c3c', fontWeight: 'bold', fontSize: 16 },
  confirmText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});