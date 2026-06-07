import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ICON_BG = '#EAF6FA';

export const VideoTagsIcon = () => (
  <View style={[styles.iconBox, { backgroundColor: ICON_BG }]}>
    <View style={styles.browser}>
      <View style={styles.browserBar}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      <View style={styles.browserBody}>
        <View style={styles.playCircle}>
          <View style={styles.playTriangle} />
        </View>
      </View>
    </View>
    <View style={styles.yellowTag}>
      <View style={styles.tagHole} />
    </View>
  </View>
);

export const KeywordIcon = () => (
  <View style={[styles.iconBox, { backgroundColor: ICON_BG }]}>
    <View style={styles.browser}>
      <View style={styles.browserBar}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      <View style={styles.keywordBody}>
        <View style={styles.line} />
        <View style={[styles.line, styles.lineShort]} />
        <View style={styles.line} />
        <View style={styles.magnifier}>
          <View style={styles.magnifierCircle} />
          <View style={styles.magnifierHandle} />
        </View>
      </View>
    </View>
  </View>
);

export const HashtagIcon = () => (
  <View style={[styles.iconBox, { backgroundColor: ICON_BG }]}>
    <View style={styles.hashtagBubble}>
      <Text style={styles.hashText}>#</Text>
    </View>
    <View style={styles.rocket}>
      <View style={styles.rocketBody} />
      <View style={styles.rocketFin} />
    </View>
  </View>
);

export const AITagsIcon = () => (
  <View style={[styles.iconBox, { backgroundColor: ICON_BG }]}>
    <View style={styles.browser}>
      <View style={styles.browserBar}>
        <View style={styles.dot} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>
      <View style={styles.browserBodyLight}>
        <View style={styles.aiTag}>
          <Text style={styles.aiTagLabel}>AI</Text>
        </View>
      </View>
    </View>
  </View>
);

export const ThumbnailDownloaderIcon = () => (
  <View style={[styles.iconBox, { backgroundColor: ICON_BG }]}>
    <View style={styles.thumbFrame}>
      <View style={styles.thumbMountain} />
      <View style={styles.thumbSun} />
    </View>
    <View style={styles.downloadBadge}>
      <Text style={styles.downloadArrow}>↓</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  iconBox: {
    width: 72,
    height: 72,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  browser: {
    width: 52,
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#B8D4E3',
    overflow: 'hidden',
  },
  browserBar: {
    height: 10,
    backgroundColor: '#5BA4C9',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 4,
    gap: 2,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: '#fff',
    marginRight: 2,
  },
  browserBody: {
    flex: 1,
    backgroundColor: '#D6EAF2',
    alignItems: 'center',
    justifyContent: 'center',
  },
  browserBodyLight: {
    flex: 1,
    backgroundColor: '#EEF6FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#E74C3C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playTriangle: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderTopWidth: 4,
    borderBottomWidth: 4,
    borderLeftColor: '#fff',
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 2,
  },
  yellowTag: {
    position: 'absolute',
    bottom: 4,
    right: 2,
    width: 22,
    height: 14,
    backgroundColor: '#F5C518',
    borderRadius: 2,
    transform: [{ rotate: '-12deg' }],
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingLeft: 3,
  },
  tagHole: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#fff',
  },
  keywordBody: {
    flex: 1,
    backgroundColor: '#EEF6FA',
    padding: 4,
    justifyContent: 'center',
  },
  line: {
    height: 2,
    backgroundColor: '#A8C8D8',
    borderRadius: 1,
    marginBottom: 3,
    width: '80%',
  },
  lineShort: {
    width: '55%',
  },
  magnifier: {
    position: 'absolute',
    right: 4,
    bottom: 4,
  },
  magnifierCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#4A90A4',
  },
  magnifierHandle: {
    position: 'absolute',
    width: 8,
    height: 2,
    backgroundColor: '#4A90A4',
    bottom: -1,
    right: -4,
    transform: [{ rotate: '45deg' }],
  },
  hashtagBubble: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#2ECC71',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hashText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
    marginTop: -2,
  },
  rocket: {
    position: 'absolute',
    right: 6,
    top: 8,
  },
  rocketBody: {
    width: 10,
    height: 18,
    backgroundColor: '#3498DB',
    borderRadius: 5,
  },
  rocketFin: {
    position: 'absolute',
    bottom: -2,
    left: 1,
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#E67E22',
  },
  aiTag: {
    width: 30,
    height: 18,
    backgroundColor: '#F5C518',
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-8deg' }],
  },
  aiTagLabel: {
    fontSize: 9,
    fontWeight: '800',
    color: '#333',
  },
  thumbFrame: {
    width: 48,
    height: 36,
    backgroundColor: '#D6EAF2',
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#B8D4E3',
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  thumbMountain: {
    width: 0,
    height: 0,
    borderLeftWidth: 24,
    borderRightWidth: 24,
    borderBottomWidth: 18,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: '#5BA4C9',
    alignSelf: 'center',
  },
  thumbSun: {
    position: 'absolute',
    top: 6,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#F5C518',
  },
  downloadBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#1DB9A8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  downloadArrow: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '800',
    marginTop: -1,
  },
});
