import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../navigation/AppNavigator';
import { prescriptionService, Medicine } from '../services/prescriptionService';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'EditPrescription'>;
  route: RouteProp<RootStackParamList, 'EditPrescription'>;
};

export default function EditPrescriptionScreen({ navigation, route }: Props) {
  const { structuredData } = route.params;
  const [doctorName, setDoctorName] = useState(structuredData.doctor_name || '');
  const [visitDate, setVisitDate] = useState(structuredData.visit_date || '');
  const [diagnosis, setDiagnosis] = useState(structuredData.diagnosis || '');
  const [medicines, setMedicines] = useState<Medicine[]>(structuredData.medicines || []);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await prescriptionService.savePrescription({
        doctor_name: doctorName, visit_date: visitDate, diagnosis, raw_text: structuredData.raw_text, medicines, image_uri: structuredData.image_uri
      });
      Alert.alert('Success', 'Prescription saved');
      navigation.navigate('Home');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Edit Prescription</Text>
      <Text style={styles.label}>Doctor Name</Text>
      <TextInput style={styles.input} value={doctorName} onChangeText={setDoctorName} />
      <Text style={styles.label}>Visit Date</Text>
      <TextInput style={styles.input} value={visitDate} onChangeText={setVisitDate} placeholder="YYYY-MM-DD" />
      <Text style={styles.label}>Diagnosis</Text>
      <TextInput style={styles.input} value={diagnosis} onChangeText={setDiagnosis} multiline />
      <Text style={styles.label}>Medicines</Text>
      {medicines.map((med, i) => (
        <View key={i} style={styles.card}>
          <TextInput style={styles.input} value={med.name} onChangeText={(t) => { medicines[i].name = t; setMedicines([...medicines]); }} placeholder="Name" />
          <TextInput style={styles.input} value={med.dosage || ''} onChangeText={(t) => { medicines[i].dosage = t; setMedicines([...medicines]); }} placeholder="Dosage" />
          <TextInput style={styles.input} value={med.duration || ''} onChangeText={(t) => { medicines[i].duration = t; setMedicines([...medicines]); }} placeholder="Duration" />
        </View>
      ))}
      <TouchableOpacity style={styles.button} onPress={handleSave} disabled={saving}>
        <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 15, marginBottom: 5 },
  input: { borderWidth: 1, borderColor: '#ddd', padding: 12, borderRadius: 8, marginBottom: 10 },
  card: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 8, marginBottom: 15 },
  button: { backgroundColor: '#007AFF', padding: 18, borderRadius: 8, marginTop: 20, marginBottom: 40 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600', textAlign: 'center' },
});
