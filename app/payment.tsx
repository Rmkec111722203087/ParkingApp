import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function PaymentScreen() {
  const { cost, duration } = useLocalSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);

  const handlePayment = () => {
    setLoading(true);
    // Simulate Payment API
    setTimeout(() => {
      setLoading(false);
      setPaid(true);
    }, 2000);
  };

  if (paid) {
    return (
      <View style={styles.container}>
        <Ionicons name="checkmark-circle" size={80} color="#2ecc71" />
        <Text style={styles.successText}>Payment Successful!</Text>
        <Text style={styles.subText}>You may now exit.</Text>
        
        <TouchableOpacity 
          style={styles.scanBtn}
          onPress={() => router.replace('/scan_exit')} 
        >
          <Ionicons name="qr-code-outline" size={24} color="white" />
          <Text style={styles.btnText}>Scan Exit QR</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Payment Due</Text>
      
      <View style={styles.receipt}>
        <View style={styles.row}>
          <Text style={styles.label}>Duration</Text>
          <Text style={styles.value}>{duration}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.label}>Rate</Text>
          {/* UPDATED: Changed to ₹ */}
          <Text style={styles.value}>₹50.00/hr</Text>
        </View>
        <View style={styles.divider} />
        <View style={[styles.row, { marginTop: 20 }]}>
          <Text style={styles.totalLabel}>Total Due</Text>
          {/* UPDATED: Changed to ₹ */}
          <Text style={styles.totalValue}>₹{cost}</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.payBtn} onPress={handlePayment} disabled={loading}>
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.btnText}>Pay Now</Text>}
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f7", padding: 20, justifyContent: 'center' },
  title: { fontSize: 34, fontWeight: "bold", marginBottom: 30, color: "#000", textAlign: "center" },
  receipt: { backgroundColor: "white", borderRadius: 14, padding: 24, marginBottom: 30, elevation: 3 },
  row: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  label: { fontSize: 16, color: "#8e8e93" },
  value: { fontSize: 16, fontWeight: "500" },
  divider: { height: 1, backgroundColor: "#e5e5ea", marginBottom: 15 },
  totalLabel: { fontSize: 20, fontWeight: "bold" },
  totalValue: { fontSize: 32, fontWeight: "bold", color: "#007aff" },
  payBtn: { backgroundColor: "#007aff", padding: 20, borderRadius: 14, alignItems: "center" },
  btnText: { color: "white", fontSize: 18, fontWeight: "bold", marginLeft: 10 },
  
  successText: { fontSize: 24, fontWeight: 'bold', marginTop: 20, color: '#2ecc71' },
  subText: { fontSize: 16, color: '#777', marginBottom: 40 },
  scanBtn: { flexDirection: 'row', backgroundColor: '#8e44ad', paddingVertical: 15, paddingHorizontal: 40, borderRadius: 30, alignItems: 'center' }
});