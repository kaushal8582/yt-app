import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import { getHistory, clearHistory } from '../utils/history';
import { fetchVideoMetadata } from '../api/videoApi';
import { TEAL, PAGE_BG } from '../constants/theme';
import { useDrawer } from '../context/DrawerContext';

function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function HistoryScreen({ navigation }) {
  const [history, setHistory] = useState([]);
  const [loadingUrl, setLoadingUrl] = useState(null);
  const { openDrawer } = useDrawer();

  const load = useCallback(async () => {
    setHistory(await getHistory());
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  const handleOpen = async item => {
    setLoadingUrl(item.url);
    try {
      const video = await fetchVideoMetadata(item.url, item.tool);
      navigation.navigate('VideoDetails', { video });
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoadingUrl(null);
    }
  };

  const handleClear = () => {
    Alert.alert('Clear History', 'Remove all recent items?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Clear',
        style: 'destructive',
        onPress: async () => {
          await clearHistory();
          setHistory([]);
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={openDrawer} style={styles.iconBtn}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Recent History</Text>
        {history.length > 0 ? (
          <TouchableOpacity onPress={handleClear}>
            <Text style={styles.clearBtn}>Clear</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.iconBtn} />
        )}
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {history.length === 0 ? (
          <Text style={styles.empty}>No history yet. Extract a video to see it here.</Text>
        ) : (
          history.map((item, i) => (
            <TouchableOpacity
              key={`${item.url}-${i}`}
              style={styles.card}
              onPress={() => handleOpen(item)}
              disabled={loadingUrl === item.url}
              activeOpacity={0.7}>
              <Text style={styles.cardTitle} numberOfLines={2}>
                {item.title}
              </Text>
              <Text style={styles.cardMeta}>
                {item.tool} · {formatDate(item.date)}
              </Text>
              {loadingUrl === item.url && (
                <ActivityIndicator size="small" color={TEAL} style={styles.loader} />
              )}
            </TouchableOpacity>
          ))
        )}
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
  iconBtn: { width: 40, alignItems: 'center' },
  menuIcon: { fontSize: 22, color: '#333' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  clearBtn: { fontSize: 14, fontWeight: '700', color: TEAL, width: 40, textAlign: 'right' },
  scroll: { padding: 16, paddingBottom: 32 },
  empty: { textAlign: 'center', color: '#999', marginTop: 40, fontSize: 15 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E8ECEE',
  },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#222', marginBottom: 4 },
  cardMeta: { fontSize: 12, color: '#888' },
  loader: { marginTop: 8 },
});
