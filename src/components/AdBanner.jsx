import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TEAL } from '../constants/theme';

export default function AdBanner() {
  return (
    <View style={styles.banner}>
      <Text style={styles.label}>Ad Space</Text>
      <Text style={styles.sub}>Configure AdMob unit ID in src/config/ads.js</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    marginHorizontal: 16,
    height: 60,
    backgroundColor: '#E8ECEE',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#D0D8DC',
    borderStyle: 'dashed',
  },
  label: {
    fontSize: 12,
    fontWeight: '700',
    color: '#888',
  },
  sub: {
    fontSize: 10,
    color: '#AAA',
    marginTop: 2,
  },
});
