import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// UPDATED: Currency changed to ₹
const HISTORY_DATA = [
  { id: '1', date: '2023-10-24', duration: '2h 15m', cost: '₹120.00', spot: 'A-12' },
  { id: '2', date: '2023-10-22', duration: '45m', cost: '₹50.00', spot: 'B-05' },
  { id: '3', date: '2023-10-20', duration: '1h 30m', cost: '₹85.00', spot: 'C-09' },
];

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>My Parking</Text>
          <Text style={styles.subTitle}>Recent History</Text>
        </View>
        
        <TouchableOpacity 
          style={styles.profileBtn} 
          onPress={() => router.push('/profile')}
        >
          <Ionicons name="person-circle" size={45} color="#3498db" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={HISTORY_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.spot}>Spot: {item.spot}</Text>
            </View>
            <View style={{alignItems: 'flex-end'}}>
              <Text style={styles.cost}>{item.cost}</Text>
              <Text style={styles.duration}>{item.duration}</Text>
            </View>
          </View>
        )}
        contentContainerStyle={{ paddingBottom: 100, paddingTop: 10 }}
      />

      <TouchableOpacity 
        style={styles.fab} 
        onPress={() => router.push('/scan_entry')}
      >
        <Ionicons name="scan-outline" size={24} color="white" />
        <Text style={styles.fabText}>Scan Entry QR</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f0f2f5', paddingTop: 60, paddingHorizontal: 20 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: '#1a1a1a' },
  subTitle: { fontSize: 16, color: '#666', marginTop: 5 },
  profileBtn: { shadowColor: "#000", shadowOffset: {width:0, height:2}, shadowOpacity: 0.1, shadowRadius: 4 },
  
  card: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'white', padding: 20, borderRadius: 12, marginBottom: 15, elevation: 2 },
  date: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  spot: { color: '#666', marginTop: 4 },
  cost: { fontSize: 18, fontWeight: 'bold', color: '#27ae60' },
  duration: { color: '#888', fontSize: 12 },

  fab: { position: 'absolute', bottom: 40, right: 20, left: 20, backgroundColor: '#2980b9', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 18, borderRadius: 30, elevation: 5 },
  fabText: { color: 'white', fontSize: 18, fontWeight: 'bold', marginLeft: 10 }
});