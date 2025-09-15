import React from 'react';
import { View, type ViewProps } from 'react-native';

export function ThemedView(props: ViewProps) {
  return <View {...props} style={[{ backgroundColor: '#0B0D12' }, props.style]} />;
}
export default ThemedView;