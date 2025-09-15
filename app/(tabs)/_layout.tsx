import { Tabs } from 'expo-router';
import React from 'react';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#38BDF8',
        tabBarInactiveTintColor: '#8B97A8',
        tabBarStyle: {
          backgroundColor: '#0F141B',
          borderTopColor: '#121821',
        },
        sceneStyle: { backgroundColor: '#0B0D12' },
      }}
    >
      <Tabs.Screen name="markets" options={{ title: 'Markets' }} />
      <Tabs.Screen name="watchlist" options={{ title: 'Watchlist' }} />
    </Tabs>
  );
}
