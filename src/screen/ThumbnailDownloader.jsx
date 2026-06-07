import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  Alert,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import { fetchVideoMetadata } from '../api/videoApi';
import { downloadImage } from '../utils/downloadImage';

const TEAL = '#1DB9A8';

const THUMBNAIL_LABELS = {
  default: 'Default',
  medium: 'Medium',
  high: 'High',
  standard: 'Standard',
  maxres: 'Max Resolution',
};

const ThumbnailCard = ({ label, url, videoId, size }) => {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const result = await downloadImage(url, `${videoId}_${size}`);
      Alert.alert('Downloaded', result.message);
    } catch {
      Alert.alert('Error', 'Failed to download thumbnail');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <View style={styles.thumbCard}>
      <Text style={styles.thumbLabel}>{label}</Text>
      <View style={styles.thumbImageWrap}>
        <Image source={{ uri: url }} style={styles.thumbImage} resizeMode="cover" />
        <TouchableOpacity
          style={styles.downloadBtn}
          onPress={handleDownload}
          disabled={downloading}
          activeOpacity={0.8}>
          {downloading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.downloadIcon}>↓</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
};

const ThumbnailDownloader = ({ navigation }) => {
  const [url, setUrl] = useState('');
  const [thumbnails, setThumbnails] = useState(null);
  const [videoId, setVideoId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = message => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  };

  const handlePaste = async () => {
    const text = await Clipboard.getString();
    if (!text?.trim()) {
      Alert.alert('Empty', 'Nothing found in clipboard');
      return;
    }
    setUrl(text.trim());
    showToast('Pasted from clipboard');
  };

  const handleExtract = async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      Alert.alert('Error', 'Please enter a YouTube video URL');
      return;
    }

    Keyboard.dismiss();
    setLoading(true);
    setThumbnails(null);
    setVideoId(null);

    try {
      const video = await fetchVideoMetadata(trimmed, 'Thumbnail Downloader');
      setVideoId(video.videoId);
      setThumbnails(video.thumbnail || {});
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to extract thumbnails');
    } finally {
      setLoading(false);
    }
  };

  const thumbnailEntries = thumbnails
    ? Object.entries(thumbnails).filter(([, thumbUrl]) => thumbUrl)
    : [];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Thumbnail Downloader</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.searchWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder="Enter video/channel url"
            placeholderTextColor="#AAAAAA"
            value={url}
            onChangeText={setUrl}
            editable={!loading}
            returnKeyType="done"
          />
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.pasteBtn, loading && styles.btnDisabled]}
            onPress={handlePaste}
            disabled={loading}
            activeOpacity={0.7}>
            <Text style={styles.pasteBtnText}>Paste</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.extractBtn, loading && styles.btnDisabled]}
            onPress={handleExtract}
            disabled={loading}
            activeOpacity={0.8}>
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.extractBtnText}>Extract</Text>
            )}
          </TouchableOpacity>
        </View>

        {thumbnails !== null && (
          <View style={styles.resultsSection}>
            <Text style={styles.resultsTitle}>
              Thumbnails ({thumbnailEntries.length})
            </Text>
            {thumbnailEntries.length > 0 ? (
              thumbnailEntries.map(([size, thumbUrl]) => (
                <ThumbnailCard
                  key={size}
                  label={THUMBNAIL_LABELS[size] || size}
                  url={thumbUrl}
                  videoId={videoId}
                  size={size}
                />
              ))
            ) : (
              <View style={styles.card}>
                <Text style={styles.emptyText}>No thumbnails available for this video.</Text>
              </View>
            )}
          </View>
        )}

        {thumbnails === null && (
          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderText}>
              Paste a YouTube URL and tap Extract to see all thumbnails here.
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
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F7F8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 24,
    color: '#333',
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },
  headerSpacer: {
    width: 36,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 28,
    paddingHorizontal: 18,
    height: 52,
    backgroundColor: '#fff',
    marginBottom: 14,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingVertical: 0,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  pasteBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: TEAL,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pasteBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: TEAL,
  },
  extractBtn: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: TEAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  extractBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  btnDisabled: {
    opacity: 0.7,
  },
  resultsSection: {
    gap: 12,
  },
  resultsTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
    marginBottom: 4,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
    padding: 14,
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
  thumbCard: {
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    marginBottom: 4,
  },
  thumbLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#333',
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 6,
  },
  thumbImageWrap: {
    position: 'relative',
  },
  thumbImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#E0E0E0',
  },
  downloadBtn: {
    position: 'absolute',
    bottom: 10,
    right: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: TEAL,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  downloadIcon: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
  },
  placeholderCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
    borderStyle: 'dashed',
    padding: 24,
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    lineHeight: 22,
  },
  toast: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: '#333',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  toastText: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '600',
  },
});

export default ThumbnailDownloader;
