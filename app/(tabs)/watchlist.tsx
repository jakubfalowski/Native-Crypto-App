import { FlashList } from '@shopify/flash-list';
import { useQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CoinListItem } from '@/components/CoinListItem';
import { fetchTickersByIds } from '@/lib/api/coinpaprika';
import { useWatchlist } from '@/store/watchlist';

export default function WatchlistScreen() {
  const ids = useWatchlist((s) => s.ids);

  const { data, isLoading, isError, isRefetching } = useQuery({
    queryKey: ['watchlist', ids],
    queryFn: () => fetchTickersByIds(ids),
    enabled: ids.length > 0,
  });

  if (!ids.length) {
    return (
      <SafeAreaView style={{ flex: 1 }} edges={['top']}>
        <View style={{ flex: 1, padding: 16, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ color: '#C9D4E3', fontSize: 16, marginBottom: 10 }}>
            Watchlista jest pusta
          </Text>
          <Pressable
            onPress={() => router.replace('/(tabs)/markets')}
            style={{
              backgroundColor: '#121821',
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderRadius: 10,
            }}
          >
            <Text style={{ color: '#E6ECF4' }}>Przejdź do Markets i dodaj.</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  if (isLoading || isRefetching) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (isError || !data?.length) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 }}>
        <Text style={{ color: '#C9D4E3' }}>Nie udało się wczytać watchlisty.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <FlashList
        data={data}
        keyExtractor={(i) => i.id}
        estimatedItemSize={72}
        renderItem={({ item }) => (
          <CoinListItem coin={item} onPress={() => router.push(`/coin/${item.id}`)} />
        )}
      />
    </SafeAreaView>
  );
}