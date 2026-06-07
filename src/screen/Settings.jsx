import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/api';
import { clearHistory } from '../utils/history';
import { TEAL, PAGE_BG } from '../constants/theme';
import { useDrawer } from '../context/DrawerContext';

const CUSTOM_URL_KEY = '@ytool_custom_api_url';

export default function SettingsScreen({ navigation }) {
  const [customUrl, setCustomUrl] = useState('');
  const { openDrawer } = useDrawer();

  React.useEffect(() => {
    AsyncStorage.getItem(CUSTOM_URL_KEY).then(v => setCustomUrl(v || ''));
  }, []);

  const handleClearHistory = async () => {
    await clearHistory();
    Alert.alert('Done', 'History cleared');
  };

  const handleSaveUrl = async () => {
    if (customUrl.trim()) {
      await AsyncStorage.setItem(CUSTOM_URL_KEY, customUrl.trim());
      Alert.alert('Saved', 'Custom URL saved. Update api.js to read from storage on launch.');
    } else {
      await AsyncStorage.removeItem(CUSTOM_URL_KEY);
      Alert.alert('Reset', 'Using default API URL');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={openDrawer} style={styles.iconBtn}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.iconBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.label}>Current API URL</Text>
          <Text style={styles.value}>{API_BASE_URL}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Custom API URL (optional)</Text>
          <Text style={styles.hint}>Override for testing on physical device</Text>
          <TextInput
            style={styles.textInput}
            placeholder="http://192.168.1.5:3000"
            value={customUrl}
            onChangeText={setCustomUrl}
            placeholderTextColor="#AAA"
            autoCapitalize="none"
          />
          <TouchableOpacity style={styles.btn} onPress={handleSaveUrl}>
            <Text style={styles.btnText}>Save / Reset URL</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.dangerBtn} onPress={handleClearHistory}>
          <Text style={styles.dangerText}>Clear Recent History</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: PAGE_BG },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  iconBtn: { width: 40 },
  menuIcon: { fontSize: 22, color: '#333' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  scroll: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
  },
  label: { fontSize: 14, fontWeight: '700', color: '#222', marginBottom: 6 },
  hint: { fontSize: 12, color: '#888', marginBottom: 8 },
  value: { fontSize: 13, color: TEAL, fontWeight: '600' },
  textInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 13,
    color: '#444',
  },
  btn: {
    backgroundColor: TEAL,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: '700' },
  dangerBtn: {
    borderWidth: 1.5,
    borderColor: '#E74C3C',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  dangerText: { color: '#E74C3C', fontWeight: '700' },
});
