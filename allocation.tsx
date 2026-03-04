import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { connectMQTT, mqttClient } from './utils/mqttService';

export default function AllocationScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const slotId = params.slotId || "A-01";
  
  const [modalVisible, setModalVisible] = useState(false);
  const [waitingForSensor, setWaitingForSensor] = useState(true);

  useEffect(() => {
    // 1. Connect to MQTT and pass a callback for when the sensor triggers
    connectMQTT((triggeredSlot) => {
      // 2. If the sensor that triggered matches the slot we were assigned...
      if (triggeredSlot === slotId) {
        setWaitingForSensor(false);
        setModalVisible(true); // Auto-open the popup!
      }
    });

    // Cleanup on exit
    return () => {
      if (mqttClient.isConnected()) mqttClient.disconnect();
    };
  }, [slotId]);

  const startTimer = () => {
    setModalVisible(false);
    const startTime = Date.now().toString();
    router.replace({
      pathname: "/timer",
      params: { slotId, startTime }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Please proceed to your slot</Text>
      <View style={styles.card}>
        <Text style={styles.slotText}>{slotId}</Text>
      </View>
      
      {waitingForSensor ? (
        <View style={styles.sensorStatus}>
          <ActivityIndicator size="small" color="#3498db" />
          <Text style={styles.instruction}> Waiting for vehicle at slot...</Text>
        </View>
      ) : (
        <Text style={[styles.instruction, {color: '#2ecc71'}]}>Vehicle Detected!</Text>
      )}

      {/* Manual Override Button just in case sensor fails */}
      <TouchableOpacity style={styles.btn} onPress={() => setModalVisible(true)}>
        <Text style={styles.btnText}>Manual Override</Text>
      </TouchableOpacity>

      {/* AUTO TRIGGERED MODAL */}
      <Modal animationType="slide" transparent={true} visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Ionicons name="car-sport" size={50} color="#2ecc71" />
            <Text style={styles.modalTitle}>Vehicle Detected!</Text>
            <Text style={styles.modalText}>
              Sensor confirms presence at <Text style={{fontWeight: 'bold'}}>{slotId}</Text>. Confirm your parking?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.confirmBtn} onPress={startTimer}>
                <Text style={styles.confirmText}>Yes, Start Timer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ... Keep your existing styles from the previous allocation.tsx, 
// just add this new one for the sensor status:
const styles = StyleSheet.create({
  // ... (paste your old styles here) ...
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f8f9fa' },
  label: { fontSize: 18, color: '#666', marginBottom: 10 },
  card: { backgroundColor: 'white', paddingVertical: 30, paddingHorizontal: 50, borderRadius: 20, elevation: 5, marginBottom: 30, borderWidth: 1, borderColor: '#ddd' },
  slotText: { fontSize: 48, fontWeight: 'bold', color: '#2c3e50' },
  instruction: { fontSize: 16, color: '#7f8c8d' },
  sensorStatus: { flexDirection: 'row', alignItems: 'center', marginBottom: 40, backgroundColor: '#ebf5fb', padding: 15, borderRadius: 10 },
  btn: { backgroundColor: '#bdc3c7', paddingVertical: 12, paddingHorizontal: 30, borderRadius: 30, marginTop: 20 },
  btnText: { color: 'white', fontSize: 14, fontWeight: 'bold' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center', elevation: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginVertical: 15, color: '#333' },
  modalText: { fontSize: 16, color: '#666', marginBottom: 25, textAlign: 'center' },
  modalButtons: { flexDirection: 'row', width: '100%', justifyContent: 'center', marginTop: 10 },
  confirmBtn: { flex: 1, backgroundColor: '#2ecc71', padding: 15, borderRadius: 12, alignItems: 'center' },
  confirmText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});