import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { TEAL } from '../constants/theme';
import { useDrawer } from '../context/DrawerContext';

export default function ToolSearchBar({
  url,
  onChangeUrl,
  onPaste,
  onExtract,
  loading,
  extractLabel = 'Extract',
}) {
  return (
    <>
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Enter video/channel url"
          placeholderTextColor="#AAAAAA"
          value={url}
          onChangeText={onChangeUrl}
          editable={!loading}
          returnKeyType="done"
        />
      </View>
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[styles.pasteBtn, loading && styles.btnDisabled]}
          onPress={onPaste}
          disabled={loading}
          activeOpacity={0.7}>
          <Text style={styles.pasteBtnText}>Paste</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.extractBtn, loading && styles.btnDisabled]}
          onPress={onExtract}
          disabled={loading}
          activeOpacity={0.8}>
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.extractBtnText}>{extractLabel}</Text>
          )}
        </TouchableOpacity>
      </View>
    </>
  );
}

export function ScreenHeader({ title, navigation }) {
  const { openDrawer } = useDrawer();

  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.7}>
        <Text style={styles.backArrow}>←</Text>
      </TouchableOpacity>
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      <TouchableOpacity style={styles.backBtn} onPress={openDrawer} activeOpacity={0.7}>
        <Text style={styles.menuIcon}>☰</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
  menuIcon: {
    fontSize: 20,
    color: '#333',
  },
  headerTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
    textAlign: 'center',
    marginHorizontal: 8,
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
});
