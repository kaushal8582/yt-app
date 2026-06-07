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
  Keyboard,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import { ScreenHeader } from '../components/ToolSearchBar';
import { compareVideos } from '../api/videoApi';
import { TEAL, PAGE_BG } from '../constants/theme';

const TagList = ({ title, tags, color, onCopy }) => (
  <View style={styles.tagSection}>
    <Text style={styles.tagSectionTitle}>{title} ({tags.length})</Text>
    <View style={styles.wrap}>
      {tags.map(t => (
        <TouchableOpacity key={t} style={[styles.badge, { borderColor: color }]} onPress={() => onCopy(t)}>
          <Text style={styles.badgeText}>{t}</Text>
        </TouchableOpacity>
      ))}
    </View>
  </View>
);

export default function CompareVideos({ navigation }) {
  const [url1, setUrl1] = useState('');
  const [url2, setUrl2] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCompare = async () => {
    if (!url1.trim() || !url2.trim()) return Alert.alert('Error', 'Enter both video URLs');
    Keyboard.dismiss();
    setLoading(true);
    setResult(null);
    try {
      setResult(await compareVideos(url1.trim(), url2.trim()));
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  const copyTag = tag => Clipboard.setString(tag);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Compare Videos" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.inputWrap}>
          <Text style={styles.inputLabel}>Video 1 URL</Text>
          <TextInput style={styles.input} placeholder="YouTube URL" value={url1} onChangeText={setUrl1} placeholderTextColor="#AAA" />
        </View>
        <View style={styles.inputWrap}>
          <Text style={styles.inputLabel}>Video 2 URL</Text>
          <TextInput style={styles.input} placeholder="YouTube URL" value={url2} onChangeText={setUrl2} placeholderTextColor="#AAA" />
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleCompare} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Compare Tags</Text>}
        </TouchableOpacity>

        {result && (
          <View style={styles.card}>
            <Text style={styles.videoLabel} numberOfLines={1}>{result.video1.title}</Text>
            <Text style={styles.vs}>vs</Text>
            <Text style={styles.videoLabel} numberOfLines={1}>{result.video2.title}</Text>
            <TagList title="Common Tags" tags={result.common} color="#2ECC71" onCopy={copyTag} />
            <TagList title="Only Video 1" tags={result.onlyVideo1} color={TEAL} onCopy={copyTag} />
            <TagList title="Only Video 2" tags={result.onlyVideo2} color="#3498DB" onCopy={copyTag} />
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: PAGE_BG },
  scroll: { padding: 16, paddingBottom: 32 },
  inputWrap: { marginBottom: 12 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#444', marginBottom: 6 },
  input: {
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
    backgroundColor: '#fff',
    fontSize: 14,
    color: '#333',
  },
  btn: {
    backgroundColor: TEAL,
    borderRadius: 24,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  card: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: '#E8ECEE', padding: 14 },
  videoLabel: { fontSize: 13, fontWeight: '700', color: '#222' },
  vs: { textAlign: 'center', color: '#999', marginVertical: 6, fontWeight: '700' },
  tagSection: { marginTop: 14 },
  tagSectionTitle: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 8 },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badge: { borderWidth: 1.5, borderRadius: 20, paddingHorizontal: 10, paddingVertical: 5, backgroundColor: '#F8FAFB' },
  badgeText: { fontSize: 11, fontWeight: '600', color: '#333' },
});
