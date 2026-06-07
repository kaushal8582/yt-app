import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TEAL, PAGE_BG } from '../constants/theme';
import { useDrawer } from '../context/DrawerContext';

export default function AboutScreen({ navigation }) {
  const { openDrawer } = useDrawer();
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <TouchableOpacity onPress={openDrawer} style={styles.iconBtn}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About</Text>
        <View style={styles.iconBtn} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.appName}>Y TOOL</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
          <Text style={styles.desc}>
            YouTube creator toolkit — extract video tags, keywords, thumbnails, compare
            competitors, and analyze channels.
          </Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Tools</Text>
          <Text style={styles.bullet}>• Video Tags Extractor</Text>
          <Text style={styles.bullet}>• Keyword Suggestion</Text>
          <Text style={styles.bullet}>• AI Hashtag Generator</Text>
          <Text style={styles.bullet}>• AI Tags Generator</Text>
          <Text style={styles.bullet}>• Thumbnail Downloader</Text>
          <Text style={styles.bullet}>• Compare Videos</Text>
          <Text style={styles.bullet}>• Channel Analyzer</Text>
        </View>
        <Text style={styles.footer}>Made for YouTube creators</Text>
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
  iconBtn: { width: 40 },
  menuIcon: { fontSize: 22, color: '#333' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: '#111' },
  scroll: { padding: 16 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E8ECEE',
  },
  appName: { fontSize: 24, fontWeight: '800', color: TEAL, marginBottom: 4 },
  version: { fontSize: 13, color: '#888', marginBottom: 12 },
  desc: { fontSize: 14, color: '#444', lineHeight: 22 },
  sectionTitle: { fontSize: 15, fontWeight: '700', marginBottom: 8, color: '#222' },
  bullet: { fontSize: 14, color: '#444', marginBottom: 4 },
  footer: { textAlign: 'center', color: '#AAA', marginTop: 20, fontSize: 13 },
});
