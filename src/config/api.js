import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const CUSTOM_URL_KEY = '@ytool_custom_api_url';
const PROD_URL = 'https://yt-backend-b4tl.onrender.com';

const DEV_URL = Platform.select({
  android: 'http://10.0.2.2:3000',
  ios: 'http://localhost:3000',
  default: 'http://localhost:3000',
});

export const API_BASE_URL = __DEV__ ? PROD_URL : PROD_URL;

export async function getApiBaseUrl() {
  try {
    const custom = await AsyncStorage.getItem(CUSTOM_URL_KEY);
    if (custom?.trim()) return custom.trim();
  } catch {
    // ignore
  }
  return API_BASE_URL;
}

export async function getVideoEndpoint() {
  return `${await getApiBaseUrl()}/api/video`;
}

export const VIDEO_ENDPOINT = `${API_BASE_URL}/api/video`;
