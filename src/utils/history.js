import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@ytool_history';
const MAX_HISTORY = 20;

export async function getHistory() {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export async function addHistory({ url, title, tool = 'Home' }) {
  try {
    const list = await getHistory();
    const filtered = list.filter(item => item.url !== url);
    const entry = {
      url,
      title: title || url,
      tool,
      date: new Date().toISOString(),
    };
    await AsyncStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([entry, ...filtered].slice(0, MAX_HISTORY)),
    );
  } catch {
    // ignore storage errors
  }
}

export async function clearHistory() {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
  } catch {
    // ignore
  }
}
