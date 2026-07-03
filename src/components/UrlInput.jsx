import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { TEAL } from '../constants/theme';

export default function UrlInput({
  value,
  onChangeText,
  placeholder = 'Enter video url',
  editable = true,
  containerStyle,
  inputStyle,
  ...rest
}) {
  const showClear = Boolean(value?.length);

  return (
    <View style={[styles.wrap, containerStyle]}>
      <TextInput
        style={[styles.input, inputStyle]}
        placeholder={placeholder}
        placeholderTextColor="#AAAAAA"
        value={value}
        onChangeText={onChangeText}
        editable={editable}
        {...rest}
      />
      {showClear && (
        <TouchableOpacity
          onPress={() => onChangeText('')}
          style={styles.clearBtn}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          activeOpacity={0.7}>
          <Text style={styles.clearIcon}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: TEAL,
    borderRadius: 28,
    paddingLeft: 18,
    paddingRight: 10,
    height: 52,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    paddingVertical: 0,
  },
  clearBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E8ECEE',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 4,
  },
  clearIcon: {
    fontSize: 14,
    color: '#666',
    fontWeight: '700',
    lineHeight: 16,
  },
});
