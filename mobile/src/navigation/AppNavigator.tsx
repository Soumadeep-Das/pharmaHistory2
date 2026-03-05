import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { authService } from '../services/authService';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import ScanScreen from '../screens/ScanScreen';
import EditPrescriptionScreen from '../screens/EditPrescriptionScreen';
import TimelineScreen from '../screens/TimelineScreen';

export type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Scan: undefined;
  EditPrescription: { structuredData: any };
  Timeline: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    const token = await authService.getToken();
    setIsAuthenticated(!!token);
    setLoading(false);
  };

  useEffect(() => {
    checkAuth();
  }, []);

  if (loading) return null;

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!isAuthenticated ? (
        <Stack.Screen name="Login">
          {(props) => <LoginScreen {...props} onLoginSuccess={checkAuth} />}
        </Stack.Screen>
      ) : (
        <>
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Scan" component={ScanScreen} />
          <Stack.Screen name="EditPrescription" component={EditPrescriptionScreen} />
          <Stack.Screen name="Timeline" component={TimelineScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
