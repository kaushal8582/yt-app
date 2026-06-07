import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import ToolSearchBar, { ScreenHeader } from '../components/ToolSearchBar';
import { fetchVideoMetadata } from '../api/videoApi';
import { TEAL, PAGE_BG } from '../constants/theme';

export default function AITagsGenerator({ navigation }) {
  const [url, setUrl] = useState('');
  const [existing, setExisting] = useState([]);
  const [suggested, setSuggested] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = msg => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const handlePaste = async () => {
    const text = await Clipboard.getString();
    if (!text?.trim()) return Alert.alert('Empty', 'Nothing in clipboard');
    setUrl(text.trim());
    showToast('Pasted');
  };

  const handleExtract = async () => {
    const trimmed = url.trim();
    if (!trimmed) return Alert.alert('Error', 'Enter a YouTube URL');
    Keyboard.dismiss();
    setLoading(true);
    setSuggested(null);
    try {
      const video = await fetchVideoMetadata(trimmed, 'AI Tags Generator');
      setExisting(video.tags || []);
      setSuggested(video.suggestedTags || []);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="AI Tags Generator" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ToolSearchBar url={url} onChangeUrl={setUrl} onPaste={handlePaste} onExtract={handleExtract} loading={loading} extractLabel="Generate" />

        {suggested !== null && (
          <>
            {existing.length > 0 && (
              <View style={[styles.card, styles.mb]}>
                <Text style={styles.cardTitle}>Current Tags ({existing.length})</Text>
                <View style={styles.wrap}>
                  {existing.map(t => (
                    <View key={t} style={styles.existingBadge}>
                      <Text style={styles.existingText}>{t}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardTitle}>Suggested Tags ({suggested.length})</Text>
                {suggested.length > 0 && (
                  <TouchableOpacity onPress={() => {
                    Clipboard.setString(suggested.join(', '));
                    showToast('Suggested tags copied!');
                  }}>
                    <Text style={styles.link}>Copy all</Text>
                  </TouchableOpacity>
                )}
              </View>
              {suggested.length > 0 ? (
                <View style={styles.wrap}>
                  {suggested.map(t => (
                    <TouchableOpacity key={t} style={styles.badge} onPress={() => {
                      Clipboard.setString(t);
                      showToast(`Copied: ${t}`);
                    }}>
                      <Text style={styles.badgeText}>{t}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              ) : (
                <Text style={styles.empty}>No extra tag suggestions.</Text>
              )}
            </View>
          </>
        )}

        {suggested === null && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>Get AI-suggested tags based on video title and existing tags.</Text>
          </View>
        )}
      </ScrollView>
      {toast && <View style={styles.toast}><Text style={styles.toastText}>{toast}</Text></View>}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: PAGE_BG },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: '#E8ECEE', padding: 14 },
  mb: { marginBottom: 14 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#222', marginBottom: 10 },
  link: { fontSize: 13, fontWeight: '700', color: TEAL },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badge: { borderWidth: 1.5, borderColor: TEAL, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#F0FAF8' },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#222' },
  existingBadge: { borderWidth: 1, borderColor: '#DDD', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: '#F5F5F5' },
  existingText: { fontSize: 11, color: '#666' },
  empty: { color: '#999', fontStyle: 'italic' },
  placeholder: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: '#E8ECEE', borderStyle: 'dashed', padding: 24 },
  placeholderText: { textAlign: 'center', color: '#999', lineHeight: 22 },
  toast: { position: 'absolute', bottom: 24, left: 16, right: 16, backgroundColor: '#333', borderRadius: 10, padding: 12, alignItems: 'center' },
  toastText: { color: '#fff', fontWeight: '600', fontSize: 13 },
});
