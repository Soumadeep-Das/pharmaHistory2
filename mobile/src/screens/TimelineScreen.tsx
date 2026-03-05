import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';
import { prescriptionService } from '../services/prescriptionService';

type Props = { navigation: NativeStackNavigationProp<RootStackParamList, 'Timeline'> };

export default function TimelineScreen({ navigation }: Props) {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prescriptionService.getPrescriptions().then(setPrescriptions).finally(() => setLoading(false));
  }, []);

  if (loading) return <View style={styles.centered}><ActivityIndicator size="large" color="#007AFF" /></View>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Medical Timeline</Text>
      <FlatList
        data={prescriptions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.date}>{item.visit_date || 'No date'}</Text>
            <Text style={styles.doctor}>{item.doctor_name || 'Unknown'}</Text>
            <Text style={styles.diagnosis}>{item.diagnosis || 'No diagnosis'}</Text>
            <Text style={styles.count}>{item.medicines?.length || 0} medicines</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>No prescriptions yet</Text>}
      />
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  card: { backgroundColor: '#f9f9f9', padding: 15, borderRadius: 8, marginBottom: 15 },
  date: { fontSize: 12, color: '#666', marginBottom: 5 },
  doctor: { fontSize: 18, fontWeight: '600', marginBottom: 5 },
  diagnosis: { fontSize: 14, color: '#333', marginBottom: 5 },
  count: { fontSize: 12, color: '#007AFF' },
  empty: { textAlign: 'center', color: '#999', marginTop: 50 },
  back: { color: '#007AFF', fontSize: 16, textAlign: 'center', marginTop: 20, marginBottom: 20 },
});
