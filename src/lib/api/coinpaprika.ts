export async function fetchCoinById(id: string) {
  const res = await fetch(`https://api.coinpaprika.com/v1/tickers/${id}`);
  if (!res.ok) throw new Error('Failed to fetch coin');
  return res.json();
}

export async function fetchMarketChart(id: string, days: number = 7) {
  const end = new Date();
  const start = new Date(end.getTime() - days * 24 * 60 * 60 * 1000);
  const startISO = start.toISOString().split('T')[0];
  const res = await fetch(`https://api.coinpaprika.com/v1/tickers/${id}/historical?start=${startISO}&interval=1d`);
  if (!res.ok) return [];
  const hist = await res.json();
  return hist.map((p:any) => ({ time: new Date(p.timestamp).getTime(), price: p.price }));
}

export async function fetchTickersByIds(ids: string[]) {
  const all = await Promise.all(ids.map(async (id) => {
    try {
      const r = await fetch(`https://api.coinpaprika.com/v1/tickers/${id}`);
      if (!r.ok) return null;
      const c = await r.json();
      return {
        id: c.id,
        name: c.name,
        symbol: c.symbol,
        price: c.quotes?.USD?.price ?? 0,
        percentChange24h: c.quotes?.USD?.percent_change_24h ?? 0,
      };
    } catch { return null; }
  }));
  return all.filter(Boolean) as { id:string; name:string; symbol:string; price:number; percentChange24h:number; }[];
}
