import React from 'react';
import { View, Text } from 'react-native';
type Pt = { time: number; price: number };
export default function PriceChart({ data }: { data: Pt[] }) {
  const last = data?.[data.length - 1]?.price ?? null;
  return (
    <View style={{ padding:16, height:200, justifyContent:'center', alignItems:'center', backgroundColor:'#111', borderRadius:12 }}>
      <Text style={{ color:'#fff', fontSize:16 }}>{last ? `Ostatnia cena: $${last.toFixed(2)}` : 'Brak danych do wykresu'}</Text>
    </View>
  );
}
