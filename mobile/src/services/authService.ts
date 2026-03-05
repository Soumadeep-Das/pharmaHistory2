import * as SecureStore from 'expo-secure-store';
import { apiClient } from './apiClient';

export const authService = {
  async login(phone: string, password: string): Promise<void> {
    const response = await apiClient.post('/auth/login', { phone, password });
    await SecureStore.setItemAsync('jwt_token', response.data.token);
  },
  async getToken(): Promise<string | null> {
    return await SecureStore.getItemAsync('jwt_token');
  },
  async logout(): Promise<void> {
    await SecureStore.deleteItemAsync('jwt_token');
  }
};
