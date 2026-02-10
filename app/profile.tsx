import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const router = useRouter();
  const [isEditing, setIsEditing] = useState(false);

  // State: Removed Vehicle Data
  const [userData, setUserData] = useState({
    name: "Alex Johnson",
    email: "alex@example.com",
    phone: "+1 (555) 123-4567",
    address: "42 Parking Lane, Metro City"
  });

  const [tempData, setTempData] = useState(userData);

  const handleEdit = () => {
    setTempData(userData);
    setIsEditing(true);
  };

  const handleSave = () => {
    setUserData(tempData);
    setIsEditing(false);
    Alert.alert("Success", "Profile updated successfully!");
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const renderField = (label: string, key: keyof typeof userData, icon: any) => (
    <View style={styles.infoRow}>
      <View style={styles.iconBox}>
        <Ionicons name={icon} size={20} color="#3498db" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.label}>{label}</Text>
        {isEditing ? (
          <TextInput
            style={styles.input}
            value={tempData[key]}
            onChangeText={(text) => setTempData({ ...tempData, [key]: text })}
            autoCapitalize={key === 'email' ? 'none' : 'words'}
          />
        ) : (
          <Text style={styles.value}>{userData[key]}</Text>
        )}
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{flex: 1}}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#333" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{isEditing ? "Edit Profile" : "My Profile"}</Text>
          
          <TouchableOpacity onPress={isEditing ? handleSave : handleEdit} style={styles.editBtn}>
            <Text style={{ color: isEditing ? '#2ecc71' : '#3498db', fontWeight: 'bold' }}>
              {isEditing ? "Save" : "Edit"}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Avatar Section */}
          <View style={styles.avatarSection}>
            <View style={styles.avatarContainer}>
              <Ionicons name="person" size={60} color="white" />
              {isEditing && (
                <View style={styles.editBadge}>
                  <Ionicons name="camera" size={14} color="white" />
                </View>
              )}
            </View>
            
            {isEditing ? (
              <TextInput 
                style={[styles.input, {textAlign: 'center', fontSize: 20, fontWeight: 'bold'}]} 
                value={tempData.name}
                onChangeText={(text) => setTempData({...tempData, name: text})}
              />
            ) : (
              <Text style={styles.name}>{userData.name}</Text>
            )}
            
            <Text style={styles.membership}>Gold Member</Text>
          </View>

          {/* Personal Details Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Personal Details</Text>
            {renderField("Email", "email", "mail")}
            <View style={styles.divider} />
            {renderField("Phone", "phone", "call")}
            <View style={styles.divider} />
            {renderField("Address", "address", "location")}
          </View>

          {/* Cancel Button (Only in Edit Mode) */}
          {isEditing && (
            <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
              <Text style={styles.cancelText}>Cancel Changes</Text>
            </TouchableOpacity>
          )}

          {/* Log Out (Only in View Mode) */}
          {!isEditing && (
            <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')}>
              <Ionicons name="log-out-outline" size={24} color="#e74c3c" />
              <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
          )}

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f4f6f9' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, backgroundColor: 'white', elevation: 2 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#333' },
  backBtn: { padding: 8 },
  editBtn: { padding: 8 },
  scrollContent: { padding: 20 },

  // Avatar
  avatarSection: { alignItems: 'center', marginBottom: 30 },
  avatarContainer: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#3498db', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 4, borderColor: 'white', elevation: 5 },
  editBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#2ecc71', padding: 6, borderRadius: 15 },
  name: { fontSize: 24, fontWeight: 'bold', color: '#2c3e50' },
  membership: { color: '#f39c12', fontWeight: 'bold', marginTop: 5, backgroundColor: '#fff5e6', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 10 },

  // Sections
  section: { backgroundColor: 'white', borderRadius: 16, padding: 20, marginBottom: 20, elevation: 2 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#95a5a6', marginBottom: 15, textTransform: 'uppercase' },
  
  infoRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 8 },
  iconBox: { width: 40, height: 40, borderRadius: 10, backgroundColor: '#ebf5fb', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  label: { fontSize: 12, color: '#95a5a6' },
  value: { fontSize: 16, color: '#2c3e50', fontWeight: '500', marginTop: 2 },
  input: { borderBottomWidth: 1, borderBottomColor: '#3498db', fontSize: 16, color: '#333', paddingVertical: 4, width: '100%' },
  divider: { height: 1, backgroundColor: '#f0f0f0', marginVertical: 8, marginLeft: 55 },

  // Buttons
  logoutBtn: { flexDirection: 'row', backgroundColor: 'white', padding: 18, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#fadbd8', marginBottom: 20 },
  logoutText: { color: '#e74c3c', fontWeight: 'bold', fontSize: 16, marginLeft: 10 },
  cancelBtn: { backgroundColor: '#e74c3c', padding: 15, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  cancelText: { color: 'white', fontWeight: 'bold' }
});