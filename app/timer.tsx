import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TimerScreen() {
  const router = useRouter();
  const { slotId, startTime } = useLocalSearchParams();
  const [seconds, setSeconds] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const start = startTime ? parseInt(startTime as string) : Date.now();
    const interval = setInterval(() => {
      setSeconds(Math.floor((Date.now() - start) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime]);

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const endParking = () => {
    setModalVisible(false);
    const cost = (5.00 + (seconds * 0.01)).toFixed(2);
    router.push({
      pathname: "/payment",
      params: { cost, duration: formatTime(seconds) }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusBadge}>
        <View style={styles.dot} />
        <Text style={styles.statusText}>ACTIVE</Text>
      </View>

      <Text style={styles.timerText}>{formatTime(seconds)}</Text>
      
      <View style={styles.infoBox}>
        <Text style={styles.label}>Slot Number</Text>
        <Text style={styles.slotVal}>{slotId || "---"}</Text>
      </View>

      {/* Main Action Button */}
      <TouchableOpacity style={styles.stopBtn} onPress={() => setModalVisible(true)}>
        <Text style={styles.stopBtnText}>End Parking</Text>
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
            <Ionicons name="alert-circle" size={60} color="#e74c3c" />
            <Text style={styles.modalTitle}>End Session?</Text>
            <Text style={styles.modalText}>
              This will stop the timer and generate your final bill.
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelBtn} 
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelText}>Go Back</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.confirmBtn} 
                onPress={endParking}
              >
                <Text style={styles.confirmText}>Yes, End It</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#2c3e50', alignItems: 'center', justifyContent: 'center' },
  statusBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(46, 204, 113, 0.2)', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, marginBottom: 40 },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: '#2ecc71', marginRight: 8 },
  statusText: { color: '#2ecc71', fontWeight: 'bold', letterSpacing: 1 },
  timerText: { fontSize: 70, color: 'white', fontWeight: '200', fontVariant: ['tabular-nums'], marginBottom: 50 },
  infoBox: { alignItems: 'center', marginBottom: 60 },
  label: { color: '#bdc3c7', fontSize: 14, textTransform: 'uppercase', marginBottom: 5 },
  slotVal: { color: 'white', fontSize: 32, fontWeight: 'bold' },
  stopBtn: { backgroundColor: '#e74c3c', paddingVertical: 20, paddingHorizontal: 60, borderRadius: 15, width: '80%', alignItems: 'center' },
  stopBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

  // MODAL STYLES (Reused for consistency)
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 25, alignItems: 'center', elevation: 10 },
  modalTitle: { fontSize: 22, fontWeight: 'bold', marginVertical: 15, color: '#333' },
  modalText: { fontSize: 16, color: '#666', marginBottom: 25, textAlign: 'center' },
  modalButtons: { flexDirection: 'row', width: '100%', justifyContent: 'space-between', marginTop: 10 },
  cancelBtn: { flex: 1, padding: 15, alignItems: 'center' },
  confirmBtn: { flex: 1.5, backgroundColor: '#e74c3c', padding: 15, borderRadius: 12, alignItems: 'center', marginLeft: 10 },
  cancelText: { color: '#7f8c8d', fontWeight: 'bold', fontSize: 16 },
  confirmText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});