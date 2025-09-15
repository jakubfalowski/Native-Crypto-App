import { CoinListItem } from '@/components/CoinListItem';
import { fetchMarkets } from '@/lib/api/fetchMarkets';
import { CoinTicker } from '@/lib/api/types';
import { FlashList } from '@shopify/flash-list';
import { useInfiniteQuery } from '@tanstack/react-query';
import { router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, ListRenderItemInfo, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ITEM_HEIGHT = 76;

export default function MarketsScreen() {
  const [query, setQuery] = useState('');

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage, isRefetching } = useInfiniteQuery({
    queryKey: ['markets', query],
    queryFn: ({ pageParam = 1 }) => fetchMarkets(pageParam, query),
    getNextPageParam: (lastPage) => lastPage?.nextPage ?? false,
    initialPageParam: 1,
  });

  const coins = useMemo<CoinTicker[]>(
    () => data?.pages.flatMap((p) => (p as { items: CoinTicker[] }).items) ?? [],
    [data]
  );

  const renderItem  = useCallback(
    ({ item }: ListRenderItemInfo<CoinTicker>) => (
      <CoinListItem coin={item} onPress={() => router.push(`/coin/${item.id}`)} />
    ),
    []
  );

  if (isLoading || isRefetching) {
    return <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}><ActivityIndicator size="large" /></View>;
  }

  if (!coins.length) {
    return <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}><Text>Brak wyników.</Text></View>;
  }

  return (
    <SafeAreaView style={{ flex: 1 }} edges={['top']}>
      <View style={{ flex: 1, padding: 12 }}>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Szukaj kryptowaluty…"
          placeholderTextColor="#8B97A8"
          style={{ padding: 12, marginTop: 8, marginBottom: 8, backgroundColor: '#121821', borderRadius: 10, color: '#fff' }}
        />
        <FlashList
          data={coins}
          keyExtractor={(i)=>i.id}
          renderItem={renderItem}
          estimatedItemSize={ITEM_HEIGHT}
          onEndReached={() => hasNextPage && !isFetchingNextPage && fetchNextPage()}
          onEndReachedThreshold={0.3}
          ListFooterComponent={isFetchingNextPage ? <ActivityIndicator style={{ margin:16 }} /> : null}
        />
      </View>
    </SafeAreaView>
  );
}
