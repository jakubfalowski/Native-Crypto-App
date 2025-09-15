import React from 'react';
import { Text, type TextProps } from 'react-native';

export function ThemedText(props: TextProps) {
  return <Text {...props} style={[{ color: '#E6ECF4' }, props.style]} />;
}
export default ThemedText;