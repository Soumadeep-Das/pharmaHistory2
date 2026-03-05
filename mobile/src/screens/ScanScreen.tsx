import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { prescriptionService } from '../services/prescriptionService';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Scan'> };

export default function ScanScreen({ navigation }: Props) {
  const [processing, setProcessing] = useState(false);

  const handleCapture = async () => {
    const result = await ImagePicker.launchCameraAsync({ quality: 1 });
    if (result.canceled) return;

    setProcessing(true);
    try {
      const rawText = 'Sample OCR text';
      const structuredData = await prescriptionService.structureText(rawText);
      navigation.navigate('EditPrescription', { structuredData: { ...structuredData, raw_text: rawText, image_uri: result.assets[0].uri } });
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Scan Prescription</Text>
      {processing ? <ActivityIndicator size="large" /> : (
        <TouchableOpacity style={styles.button} onPress={handleCapture}>
          <Text style={styles.buttonText}>Capture Image</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center' },
  button: { backgroundColor: '#007AFF', padding: 18, borderRadius: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600', textAlign: 'center' },
});
