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
import Share from 'react-native-share';
import ToolSearchBar, { ScreenHeader } from '../components/ToolSearchBar';
import { fetchKeywords } from '../api/videoApi';
import { TEAL, PAGE_BG } from '../constants/theme';

export default function KeywordSuggestion({ navigation }) {
  const [url, setUrl] = useState('');
  const [keywords, setKeywords] = useState(null);
  const [title, setTitle] = useState('');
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
    setKeywords(null);
    try {
      const data = await fetchKeywords(trimmed);
      setTitle(data.title);
      setKeywords(data.keywords || []);
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyAll = () => {
    if (!keywords?.length) return;
    Clipboard.setString(keywords.map(k => k.keyword).join(', '));
    showToast('Keywords copied!');
  };

  const shareKeywords = async () => {
    if (!keywords?.length) return;
    try {
      await Share.open({
        message: `Keywords for "${title}":\n${keywords.map(k => k.keyword).join(', ')}`,
        title: 'Y TOOL Keywords',
      });
    } catch {
      // user cancelled
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Keyword Suggestion" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ToolSearchBar
          url={url}
          onChangeUrl={setUrl}
          onPaste={handlePaste}
          onExtract={handleExtract}
          loading={loading}
        />

        {keywords !== null && (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Keywords ({keywords.length})</Text>
              <View style={styles.headerActions}>
                <TouchableOpacity onPress={shareKeywords}>
                  <Text style={styles.link}>Share</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={copyAll}>
                  <Text style={styles.link}>Copy all</Text>
                </TouchableOpacity>
              </View>
            </View>
            {title ? <Text style={styles.videoTitle} numberOfLines={2}>{title}</Text> : null}
            {keywords.length > 0 ? (
              <View style={styles.wrap}>
                {keywords.map(k => (
                  <TouchableOpacity
                    key={k.keyword}
                    style={styles.badge}
                    onPress={() => {
                      Clipboard.setString(k.keyword);
                      showToast(`Copied: ${k.keyword}`);
                    }}>
                    <Text style={styles.badgeText}>{k.keyword}</Text>
                    <Text style={styles.score}>{k.score}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : (
              <Text style={styles.empty}>No keywords derived.</Text>
            )}
          </View>
        )}

        {keywords === null && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Extract keywords from any YouTube video's title, tags, and description.
            </Text>
          </View>
        )}
      </ScrollView>
      {toast && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: PAGE_BG },
  scroll: { padding: 16, paddingBottom: 32 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
    padding: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerActions: { flexDirection: 'row', gap: 12 },
  cardTitle: { fontSize: 15, fontWeight: '700', color: '#222' },
  link: { fontSize: 13, fontWeight: '700', color: TEAL },
  videoTitle: { fontSize: 13, color: '#666', marginBottom: 10 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F0FAF8',
    gap: 6,
  },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#222' },
  score: { fontSize: 10, fontWeight: '700', color: TEAL },
  empty: { color: '#999', fontStyle: 'italic' },
  placeholder: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
    borderStyle: 'dashed',
    padding: 24,
  },
  placeholderText: { textAlign: 'center', color: '#999', lineHeight: 22 },
  toast: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
  },
  toastText: { color: '#fff', fontWeight: '600', fontSize: 13 },
});
