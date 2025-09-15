import { CoinTicker } from '@/lib/api/types';
import { useWatchlist } from '@/store/watchlist';
import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

type Props = { coin: CoinTicker; onPress?: () => void };

function Item({ coin, onPress }: Props) {
  const scale = useSharedValue(1);
  const has = useWatchlist(s => s.has(coin.id));
  const add = useWatchlist(s => s.add);
  const remove = useWatchlist(s => s.remove);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  const price = typeof coin?.price === 'number' ? coin.price : 0;
  const pct = typeof coin?.percentChange24h === 'number' ? coin.percentChange24h : 0;

  return (
    <Animated.View style={[{ marginVertical: 6, borderRadius: 12, overflow: 'hidden' }, style]}>
      <Pressable
        onPressIn={() => (scale.value = withSpring(0.98))}
        onPressOut={() => (scale.value = withSpring(1))}
        onPress={onPress}
        style={{ backgroundColor: '#fff', padding: 14 }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Image source={{ uri: coin.image || undefined }} style={{ width: 36, height: 36, borderRadius: 18, backgroundColor:'#E6ECF4' }} />
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: '600' }}>{coin.name}</Text>
            <Text style={{ opacity: 0.7 }}>{coin.symbol?.toUpperCase?.() ?? ''}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={{ fontWeight: '700' }}>${price.toLocaleString()}</Text>
            <Text style={{ color: pct >= 0 ? 'green' : 'red' }}>{pct.toFixed(2)}%</Text>
            <Text onPress={() => (has ? remove(coin.id) : add(coin.id))} style={{ fontSize: 10, opacity: 0.7, marginTop: 4 }}>
              {has ? '★ on watchlist' : '☆ add to watchlist'}
            </Text>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export const CoinListItem = React.memo(Item, (prev, next) =>
  prev.coin.id === next.coin.id &&
  prev.coin.price === next.coin.price &&
  prev.coin.percentChange24h === next.coin.percentChange24h &&
  prev.onPress === next.onPress
);
