import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TEAL, RED } from '../constants/theme';

const MENU_ITEMS = [
  { label: 'Home', screen: 'Home' },
  { label: 'Recent History', screen: 'History' },
  { label: 'Compare Videos', screen: 'CompareVideos' },
  { label: 'Channel Analyzer', screen: 'ChannelAnalyzer' },
  { label: 'Settings', screen: 'Settings' },
  { label: 'About', screen: 'About' },
];

export default function DrawerMenu({ onNavigate, onClose }) {
  return (
    <View style={styles.container}>
      <View style={styles.logoRow}>
        <View style={styles.logoIcon}>
          <View style={styles.logoPlay} />
        </View>
        <Text style={styles.logoText}>Y TOOL</Text>
      </View>

      {MENU_ITEMS.map(item => (
        <TouchableOpacity
          key={item.label}
          style={styles.menuItem}
          onPress={() => onNavigate(item.screen)}
          activeOpacity={0.7}>
          <Text style={styles.menuText}>{item.label}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity style={styles.closeBtn} onPress={onClose} activeOpacity={0.7}>
        <Text style={styles.closeText}>Close</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 12,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 8,
  },
  logoIcon: {
    width: 36,
    height: 36,
    backgroundColor: RED,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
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
  logoText: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },
  menuItem: {
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 10,
    marginBottom: 4,
  },
  menuText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  closeBtn: {
    marginTop: 20,
    paddingVertical: 12,
    alignItems: 'center',
  },
  closeText: {
    fontSize: 14,
    fontWeight: '600',
    color: TEAL,
  },
});
