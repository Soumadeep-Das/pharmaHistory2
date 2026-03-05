import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { authService } from '../services/authService';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Home'> };

export default function HomeScreen({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Medical History</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Scan')}>
        <Text style={styles.buttonText}>Scan Prescription</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.navigate('Timeline')}>
        <Text style={styles.buttonTextSecondary}>View Timeline</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => authService.logout()}>
        <Text style={styles.logout}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 40, textAlign: 'center' },
  button: { backgroundColor: '#007AFF', padding: 18, borderRadius: 8, marginBottom: 15 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  buttonSecondary: { backgroundColor: '#fff', padding: 18, borderRadius: 8, borderWidth: 2, borderColor: '#007AFF' },
  buttonTextSecondary: { color: '#007AFF', fontSize: 16, fontWeight: '600', textAlign: 'center' },
  logout: { color: '#FF3B30', fontSize: 16, textAlign: 'center', marginTop: 20 },
});
