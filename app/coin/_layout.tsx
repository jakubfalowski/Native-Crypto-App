import { Stack } from 'expo-router';
import React from 'react';

export default function CoinLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerTitle: '',
        headerTintColor: '#fff',
        headerStyle: { backgroundColor: '#0B0D12' },
        contentStyle: { backgroundColor: '#0B0D12' },
        gestureEnabled: true,
      }}
    />
  );
}