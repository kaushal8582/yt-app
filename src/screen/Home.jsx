import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import {
  VideoTagsIcon,
  KeywordIcon,
  HashtagIcon,
  AITagsIcon,
  ThumbnailDownloaderIcon,
} from '../components/ToolIcons';
import AdBanner from '../components/AdBanner';
import { fetchVideoMetadata } from '../api/videoApi';
import { getHistory } from '../utils/history';
import { TEAL, RED } from '../constants/theme';
import { useDrawer } from '../context/DrawerContext';

const POPULAR_TOOLS = [
  { id: '1', label: 'Video Tags\nExtractor', Icon: VideoTagsIcon, screen: 'VideoTagsExtractor' },
  { id: '2', label: 'Keyword\nSuggestion', Icon: KeywordIcon, screen: 'KeywordSuggestion' },
  { id: '3', label: 'AI Hashtag\nGenerator', Icon: HashtagIcon, screen: 'AIHashtagGenerator' },
  { id: '4', label: 'Thumbnail\nDownloader', Icon: ThumbnailDownloaderIcon, screen: 'ThumbnailDownloader' },
  { id: '5', label: 'AI Tags\nGenerator', Icon: AITagsIcon, screen: 'AITagsGenerator' },
  { id: '6', label: 'Compare\nVideos', Icon: KeywordIcon, screen: 'CompareVideos' },
];

const ToolCard = ({ label, Icon, screen, navigation }) => (
  <TouchableOpacity
    style={styles.toolCard}
    activeOpacity={0.7}
    onPress={() => screen && navigation.navigate(screen)}>
    <Icon />
    <Text style={styles.toolLabel}>{label}</Text>
  </TouchableOpacity>
);

const ToolSection = ({ title, tools, navigation }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    <View style={styles.sectionCard}>
      <View style={styles.toolsRow}>
        {tools.map(tool => (
          <ToolCard
            key={tool.id}
            label={tool.label}
            Icon={tool.Icon}
            screen={tool.screen}
            navigation={navigation}
          />
        ))}
      </View>
    </View>
  </View>
);

const Home = ({ navigation }) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [recent, setRecent] = useState([]);
  const { openDrawer } = useDrawer();

  useFocusEffect(
    useCallback(() => {
      getHistory().then(h => setRecent(h.slice(0, 3)));
    }, []),
  );

  const handleGo = async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      Alert.alert('Error', 'Please enter a YouTube video URL');
      return;
    }

    Keyboard.dismiss();
    setLoading(true);

    try {
      const video = await fetchVideoMetadata(trimmed, 'Home');
      navigation.navigate('VideoDetails', { video });
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to fetch video data');
    } finally {
      setLoading(false);
    }
  };

  const openRecent = async item => {
    setLoading(true);
    try {
      const video = await fetchVideoMetadata(item.url, item.tool);
      navigation.navigate('VideoDetails', { video });
    } catch (err) {
      Alert.alert('Error', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.menuBtn} activeOpacity={0.7} onPress={openDrawer}>
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
            <View style={styles.menuLine} />
          </TouchableOpacity>

          <View style={styles.logoWrap}>
            <View style={styles.logoIcon}>
              <View style={styles.logoPlay} />
            </View>
            <Text style={styles.logoText}>TOOL</Text>
          </View>

          <TouchableOpacity
            style={styles.bookmarkBtn}
            activeOpacity={0.7}
            onPress={() => navigation.navigate('History')}>
            <View style={styles.bookmarkBody}>
              <View style={styles.bookmarkCorner} />
              <Text style={styles.bookmarkStar}>★</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.searchWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder="Enter video url"
            placeholderTextColor="#AAAAAA"
            value={url}
            onChangeText={setUrl}
            editable={!loading}
            onSubmitEditing={handleGo}
            returnKeyType="go"
          />
          <TouchableOpacity
            style={[styles.goBtn, loading && styles.goBtnDisabled]}
            activeOpacity={0.8}
            onPress={handleGo}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.goBtnText}>Go</Text>
            )}
          </TouchableOpacity>
        </View>

        {recent.length > 0 && (
          <View style={styles.recentSection}>
            <View style={styles.recentHeader}>
              <Text style={styles.recentTitle}>Recent</Text>
              <TouchableOpacity onPress={() => navigation.getParent()?.navigate('History')}>
                <Text style={styles.seeAll}>See all</Text>
              </TouchableOpacity>
            </View>
            {recent.map((item, i) => (
              <TouchableOpacity
                key={`${item.url}-${i}`}
                style={styles.recentItem}
                onPress={() => openRecent(item)}
                activeOpacity={0.7}>
                <Text style={styles.recentText} numberOfLines={1}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <ToolSection title="Popular Tool" tools={POPULAR_TOOLS} navigation={navigation} />

        {/* <AdBanner /> */}

        <TouchableOpacity
          style={styles.channelBtn}
          onPress={() => navigation.navigate('ChannelAnalyzer')}
          activeOpacity={0.8}>
          <Text style={styles.channelBtnText}>Channel Analyzer</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFFFFF' },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 24 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  menuBtn: { width: 36, height: 36, justifyContent: 'center', gap: 5, paddingLeft: 4 },
  menuLine: { width: 22, height: 2.5, backgroundColor: '#333', borderRadius: 2 },
  logoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 3,
    elevation: 2,
  },
  logoIcon: {
    width: 32,
    height: 32,
    backgroundColor: RED,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },
  logoPlay: {
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderTopWidth: 6,
    borderBottomWidth: 6,
    borderLeftColor: '#fff',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 3,
  },
  logoText: { fontSize: 22, fontWeight: '800', color: '#111', letterSpacing: 0.5 },
  bookmarkBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  bookmarkBody: {
    width: 28,
    height: 28,
    backgroundColor: '#1A1A1A',
    borderRadius: 4,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookmarkCorner: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 0,
    height: 0,
    borderTopWidth: 12,
    borderLeftWidth: 12,
    borderTopColor: RED,
    borderLeftColor: 'transparent',
  },
  bookmarkStar: { color: '#fff', fontSize: 12, marginTop: 2 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 6,
    marginBottom: 12,
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 28,
    paddingLeft: 18,
    paddingRight: 6,
    height: 52,
    backgroundColor: '#fff',
  },
  searchInput: { flex: 1, fontSize: 15, color: '#333', paddingVertical: 0 },
  goBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: TEAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goBtnDisabled: { opacity: 0.7 },
  goBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  recentSection: { marginHorizontal: 16, marginBottom: 16 },
  recentHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  recentTitle: { fontSize: 14, fontWeight: '700', color: '#333' },
  seeAll: { fontSize: 13, fontWeight: '700', color: TEAL },
  recentItem: {
    backgroundColor: '#F8FAFB',
    borderRadius: 8,
    padding: 10,
    marginBottom: 6,
    borderWidth: 1,
    borderColor: '#EEF2F4',
  },
  recentText: { fontSize: 13, color: '#444' },
  section: { marginHorizontal: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '600', color: '#222', marginBottom: 10 },
  sectionCard: {
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 14,
    backgroundColor: '#fff',
    paddingVertical: 16,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  toolsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    rowGap: 16,
  },
  toolCard: { alignItems: 'center', width: '33.33%' },
  toolLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
    lineHeight: 16,
  },
  channelBtn: {
    marginHorizontal: 16,
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  channelBtnText: { fontSize: 15, fontWeight: '700', color: TEAL },
});

export default Home;
