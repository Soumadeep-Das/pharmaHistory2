import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';
const API_BASE_URL = 'http://192.168.0.104:3000/api';


export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

apiClient.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync('jwt_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) await SecureStore.deleteItemAsync('jwt_token');
    return Promise.reject(error);
  }
);
