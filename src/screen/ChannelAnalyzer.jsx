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
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import ToolSearchBar, { ScreenHeader } from '../components/ToolSearchBar';
import { fetchChannel } from '../api/videoApi';
import { TEAL, PAGE_BG } from '../constants/theme';

function formatCount(n) {
  if (!n) return '0';
  const num = parseInt(n, 10);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}

export default function ChannelAnalyzer({ navigation }) {
  const [url, setUrl] = useState('');
  const [channel, setChannel] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePaste = async () => {
    const text = await Clipboard.getString();
    if (!text?.trim()) return Alert.alert('Empty', 'Nothing in clipboard');
    setUrl(text.trim());
  };

  const handleExtract = async () => {
    const trimmed = url.trim();
    if (!trimmed) return Alert.alert('Error', 'Enter a channel URL (@handle or /channel/ID)');
    Keyboard.dismiss();
    setLoading(true);
    setChannel(null);
    try {
      setChannel(await fetchChannel(trimmed));
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <ScreenHeader title="Channel Analyzer" navigation={navigation} />
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <ToolSearchBar
          url={url}
          onChangeUrl={setUrl}
          onPaste={handlePaste}
          onExtract={handleExtract}
          loading={loading}
          extractLabel="Analyze"
        />

        {channel && (
          <View style={styles.card}>
            <View style={styles.channelHeader}>
              {channel.thumbnail ? (
                <Image source={{ uri: channel.thumbnail }} style={styles.avatar} />
              ) : null}
              <View style={styles.channelInfo}>
                <Text style={styles.channelName}>{channel.title}</Text>
                {channel.customUrl ? <Text style={styles.handle}>@{channel.customUrl.replace('@', '')}</Text> : null}
              </View>
            </View>

            <View style={styles.statsRow}>
              <View style={styles.stat}>
                <Text style={styles.statNum}>{formatCount(channel.subscriberCount)}</Text>
                <Text style={styles.statLabel}>Subscribers</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNum}>{formatCount(channel.viewCount)}</Text>
                <Text style={styles.statLabel}>Total Views</Text>
              </View>
              <View style={styles.stat}>
                <Text style={styles.statNum}>{formatCount(channel.videoCount)}</Text>
                <Text style={styles.statLabel}>Videos</Text>
              </View>
            </View>

            {channel.description ? (
              <Text style={styles.desc} numberOfLines={4}>{channel.description}</Text>
            ) : null}

            <Text style={styles.sectionTitle}>Recent Videos</Text>
            {channel.recentVideos?.map(v => (
              <View key={v.videoId} style={styles.videoRow}>
                {v.thumbnail ? <Image source={{ uri: v.thumbnail }} style={styles.thumb} /> : null}
                <Text style={styles.videoTitle} numberOfLines={2}>{v.title}</Text>
              </View>
            ))}
          </View>
        )}

        {!channel && !loading && (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>
              Paste a channel URL like youtube.com/@handle or youtube.com/channel/UC...
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: PAGE_BG },
  scroll: { padding: 16, paddingBottom: 32 },
  card: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: '#E8ECEE', padding: 14 },
  channelHeader: { flexDirection: 'row', marginBottom: 16 },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 12 },
  channelInfo: { flex: 1, justifyContent: 'center' },
  channelName: { fontSize: 16, fontWeight: '800', color: '#111' },
  handle: { fontSize: 13, color: TEAL, marginTop: 2 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16, paddingVertical: 12, backgroundColor: '#F8FAFB', borderRadius: 10 },
  stat: { alignItems: 'center' },
  statNum: { fontSize: 16, fontWeight: '800', color: '#111' },
  statLabel: { fontSize: 11, color: '#888', marginTop: 2 },
  desc: { fontSize: 13, color: '#555', lineHeight: 20, marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '700', color: '#222', marginBottom: 10 },
  videoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 10, gap: 10 },
  thumb: { width: 64, height: 36, borderRadius: 4, backgroundColor: '#EEE' },
  videoTitle: { flex: 1, fontSize: 12, fontWeight: '600', color: '#333' },
  placeholder: { backgroundColor: '#fff', borderRadius: 14, borderWidth: 1, borderColor: '#E8ECEE', borderStyle: 'dashed', padding: 24 },
  placeholderText: { textAlign: 'center', color: '#999', lineHeight: 22 },
});
