import PriceChart from '@/components/PriceChart';
import { fetchCoinById, fetchMarketChart } from '@/lib/api/coinpaprika';
import { useWatchlist } from '@/store/watchlist';
import { useQuery } from '@tanstack/react-query';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { ActivityIndicator, Button, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CoinDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data: coin, isLoading, isError } = useQuery({
    queryKey: ['coin', id],
    queryFn: () => fetchCoinById(id!),
  });
  const { data: chart } = useQuery({
    queryKey: ['chart', id, 7],
    queryFn: () => fetchMarketChart(id!, 7),
  });

  const has = useWatchlist((s) => s.has(id!));
  const add = useWatchlist((s) => s.add);
  const remove = useWatchlist((s) => s.remove);

  if (isLoading)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  if (isError || !coin)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Nie udało się załadować danych monety.</Text>
      </View>
    );

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        {/* RĘCZNY BACK */}
        <Pressable
          onPress={() => router.back()}
          hitSlop={8}
          style={{ marginBottom: 12, alignSelf: 'flex-start' }}
        >
          <Text style={{ color: '#8B97A8' }}>← Wróć</Text>
        </Pressable>

        <Text style={{ fontSize: 22, fontWeight: '700', color: '#fff' }}>
          {coin.name} ({coin.symbol})
        </Text>
        <Text style={{ fontSize: 18, marginBottom: 12, color: '#C9D4E3' }}>
          Cena: ${((coin?.quotes?.USD?.price ?? 0) as number).toLocaleString()}
        </Text>

        <View style={{ height: 220, marginBottom: 16 }}>
          {Array.isArray(chart) && chart.length > 0 ? (
            <PriceChart data={chart} />
          ) : (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
              <Text style={{ color: '#C9D4E3' }}>Brak danych wykresu.</Text>
            </View>
          )}
        </View>

        <Button
          title={has ? 'Usuń z watchlisty' : 'Dodaj do watchlisty'}
          onPress={() => (has ? remove(id!) : add(id!))}
        />
      </ScrollView>
    </SafeAreaView>
  );
}