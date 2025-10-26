import { Platform } from 'react-native';

export const API_URL =
  Platform.OS === 'android'
    ? 'http://192.168.1.15:3001' // IP do seu PC na rede local
    : 'http://localhost:3001';   // funciona no iOS em emulador, ou no navegador
