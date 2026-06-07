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
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import Share from 'react-native-share';
import { fetchVideoMetadata } from '../api/videoApi';

const TEAL = '#1DB9A8';

const TagBadge = ({ tag, onCopy }) => (
  <TouchableOpacity style={styles.tagBadge} onPress={() => onCopy(tag)} activeOpacity={0.7}>
    <Text style={styles.tagText}>{tag}</Text>
  </TouchableOpacity>
);

const VideoTagsExtractor = ({ navigation }) => {
  const [url, setUrl] = useState('');
  const [tags, setTags] = useState(null);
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
    setTags(null);

    try {
      const video = await fetchVideoMetadata(trimmed, 'Video Tags Extractor');
      setTags(video.tags || []);
    } catch (err) {
      Alert.alert('Error', err.message || 'Failed to extract tags');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyTag = tag => {
    Clipboard.setString(tag);
    showToast(`Tag copied: ${tag}`);
  };

  const handleCopyAll = () => {
    if (!tags?.length) return;
    Clipboard.setString(tags.join(', '));
    showToast('All tags copied!');
  };

  const handleShareTags = async () => {
    if (!tags?.length) return;
    try {
      await Share.open({ message: tags.join(', '), title: 'Y TOOL Tags' });
    } catch {
      // cancelled
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Video Tags Extractor</Text>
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

        {tags !== null && (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.cardTitle}>Tags ({tags.length})</Text>
              {tags.length > 0 && (
                <View style={styles.headerActions}>
                  <TouchableOpacity onPress={handleShareTags}>
                    <Text style={styles.cardCopyLink}>Share</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={handleCopyAll}>
                    <Text style={styles.cardCopyLink}>Copy all</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {tags.length > 0 ? (
              <View style={styles.tagsWrap}>
                {tags.map(tag => (
                  <TagBadge key={tag} tag={tag} onCopy={handleCopyTag} />
                ))}
              </View>
            ) : (
              <Text style={styles.emptyText}>No tags available for this video.</Text>
            )}
          </View>
        )}

        {tags === null && (
          <View style={styles.placeholderCard}>
            <Text style={styles.placeholderText}>
              Paste a YouTube URL and tap Extract to see video tags here.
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
    padding: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#222',
  },
  cardCopyLink: {
    fontSize: 13,
    fontWeight: '700',
    color: TEAL,
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  tagsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tagBadge: {
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#F0FAF8',
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#222',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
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

export default VideoTagsExtractor;
