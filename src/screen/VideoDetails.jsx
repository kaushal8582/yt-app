import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Clipboard from '@react-native-clipboard/clipboard';
import { downloadImage } from '../utils/downloadImage';

const TEAL = '#1DB9A8';

const THUMBNAIL_LABELS = {
  default: 'Default',
  medium: 'Medium',
  high: 'High',
  standard: 'Standard',
  maxres: 'Max Resolution',
};

function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatCount(n) {
  if (!n) return '—';
  const num = parseInt(n, 10);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}

function seoColor(label) {
  if (label === 'Good') return '#2ECC71';
  if (label === 'Average') return '#F39C12';
  return '#E74C3C';
}

function buildAllDetailsText(video) {
  const tags = video.tags?.length ? video.tags.join(', ') : 'None';
  return [
    `Title: ${video.title}`,
    `Channel: ${video.channelTitle}`,
    `Published: ${formatDate(video.publishedAt)}`,
    '',
    'Description:',
    video.description || 'No description',
    '',
    `Tags: ${tags}`,
  ].join('\n');
}

const CopyBtn = ({ label, onPress }) => (
  <TouchableOpacity style={styles.copyBtn} onPress={onPress} activeOpacity={0.7}>
    <Text style={styles.copyBtnIcon}>⎘</Text>
    <Text style={styles.copyBtnText}>{label}</Text>
  </TouchableOpacity>
);

const TagBadge = ({ tag, onCopy }) => (
  <TouchableOpacity style={styles.tagBadge} onPress={() => onCopy(tag)} activeOpacity={0.7}>
    <Text style={styles.tagText}>{tag}</Text>
  </TouchableOpacity>
);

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

const VideoDetails = ({ route, navigation }) => {
  const { video } = route.params;
  const [expanded, setExpanded] = useState(false);
  const [toast, setToast] = useState(null);

  const thumbnails = Object.entries(video.thumbnail || {}).filter(([, url]) => url);

  const showToast = message => {
    setToast(message);
    setTimeout(() => setToast(null), 2000);
  };

  const copyText = (text, label) => {
    Clipboard.setString(text);
    showToast(`${label} copied!`);
  };

  const handleCopyTag = tag => {
    Clipboard.setString(tag);
    showToast(`Tag copied: ${tag}`);
  };

  const handleCopyTitle = () => copyText(video.title, 'Title');
  const handleCopyDescription = () =>
    copyText(video.description || '', 'Description');
  const handleCopyTags = () =>
    copyText(video.tags?.join(', ') || '', 'Tags');
  const handleCopyAll = () => copyText(buildAllDetailsText(video), 'All details');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.7}>
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Video Details</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        {/* Info card */}
        <View style={styles.card}>
          <Text style={styles.title}>{video.title}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.channel}>{video.channelTitle}</Text>
            <Text style={styles.date}>{formatDate(video.publishedAt)}</Text>
          </View>
          {(video.viewCount || video.duration) && (
            <View style={styles.statsRow}>
              {video.viewCount ? (
                <Text style={styles.stat}>👁 {formatCount(video.viewCount)} views</Text>
              ) : null}
              {video.likeCount ? (
                <Text style={styles.stat}>👍 {formatCount(video.likeCount)}</Text>
              ) : null}
              {video.duration ? (
                <Text style={styles.stat}>⏱ {video.duration}</Text>
              ) : null}
              {video.definition ? (
                <Text style={styles.stat}>{video.definition.toUpperCase()}</Text>
              ) : null}
            </View>
          )}
        </View>

        {/* Copy actions */}
        <View style={styles.copySection}>
          <Text style={styles.copySectionLabel}>Quick Copy</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.copyRow}>
            <CopyBtn label="Title" onPress={handleCopyTitle} />
            <CopyBtn label="Description" onPress={handleCopyDescription} />
            <CopyBtn label="Tags" onPress={handleCopyTags} />
            <CopyBtn label="Copy All" onPress={handleCopyAll} />
          </ScrollView>
        </View>

        {/* Description card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Description</Text>
            <TouchableOpacity onPress={handleCopyDescription} activeOpacity={0.7}>
              <Text style={styles.cardCopyLink}>Copy</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.descriptionBox}>
            <Text style={styles.description} numberOfLines={expanded ? undefined : 4}>
              {video.description || 'No description available.'}
            </Text>
          </View>
          {video.description?.length > 120 && (
            <TouchableOpacity onPress={() => setExpanded(!expanded)} activeOpacity={0.7}>
              <Text style={styles.readMore}>{expanded ? 'Read less' : 'Read more'}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Tags card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Tags ({video.tags?.length || 0})</Text>
            <View style={styles.tagHeaderRight}>
              {video.tagSeo && (
                <View style={[styles.seoBadge, { borderColor: seoColor(video.tagSeo.label) }]}>
                  <Text style={[styles.seoText, { color: seoColor(video.tagSeo.label) }]}>
                    SEO: {video.tagSeo.label} ({video.tagSeo.score})
                  </Text>
                </View>
              )}
              {video.tags?.length > 0 && (
                <TouchableOpacity onPress={handleCopyTags} activeOpacity={0.7}>
                  <Text style={styles.cardCopyLink}>Copy all</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
          {video.tags?.length > 0 ? (
            <View style={styles.tagsWrap}>
              {video.tags.map(tag => (
                <TagBadge key={tag} tag={tag} onCopy={handleCopyTag} />
              ))}
            </View>
          ) : (
            <Text style={styles.emptyText}>No tags available for this video.</Text>
          )}
        </View>

        {/* Thumbnails */}
        <Text style={styles.sectionTitle}>Thumbnails</Text>
        {thumbnails.map(([size, url]) => (
          <ThumbnailCard
            key={size}
            label={THUMBNAIL_LABELS[size] || size}
            url={url}
            videoId={video.videoId}
            size={size}
          />
        ))}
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
  card: {
    backgroundColor: '#fff',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
    padding: 14,
    marginBottom: 14,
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
    marginBottom: 10,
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
  title: {
    fontSize: 17,
    fontWeight: '800',
    color: '#111',
    lineHeight: 24,
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  channel: {
    fontSize: 13,
    fontWeight: '600',
    color: TEAL,
    flex: 1,
  },
  date: {
    fontSize: 12,
    color: '#888',
    marginLeft: 8,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  stat: {
    fontSize: 12,
    fontWeight: '600',
    color: '#555',
  },
  tagHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flexShrink: 1,
  },
  seoBadge: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  seoText: {
    fontSize: 11,
    fontWeight: '700',
  },
  copySection: {
    marginBottom: 14,
  },
  copySectionLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
    marginLeft: 2,
  },
  copyRow: {
    flexDirection: 'row',
    gap: 8,
    paddingRight: 4,
  },
  copyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 5,
  },
  copyBtnIcon: {
    fontSize: 14,
    color: TEAL,
    fontWeight: '700',
  },
  copyBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: TEAL,
  },
  descriptionBox: {
    backgroundColor: '#F8FAFB',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EEF2F4',
    padding: 12,
  },
  description: {
    fontSize: 14,
    color: '#444',
    lineHeight: 22,
  },
  readMore: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '700',
    color: TEAL,
    textAlign: 'right',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#222',
    marginBottom: 10,
    marginTop: 4,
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
  thumbCard: {
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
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

export default VideoDetails;
