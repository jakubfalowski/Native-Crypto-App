import { MarketsPage } from "./types";

export type MarketItem = {
  id: string;
  name: string;
  symbol: string;
  price: number;
  percentChange24h: number;
  image?: string;
};

export async function fetchMarkets(page: number = 1, query: string = ''): Promise<{ items: Promise<MarketsPage>; nextPage: number | null }> {
  try {
    const response = await fetch('https://api.coinpaprika.com/v1/tickers');
    const data = await response.json();

    const filtered = data
      .filter((coin: any) =>
        coin.name.toLowerCase().includes(query.toLowerCase()) ||
        coin.symbol.toLowerCase().includes(query.toLowerCase())
      )
      .slice((page - 1) * 20, page * 20)
      .map((coin: any) => ({
        id: coin.id,
        name: coin.name,
        symbol: coin.symbol,
        price: coin.quotes?.USD?.price ?? 0,
        percentChange24h: coin.quotes?.USD?.percent_change_24h ?? 0,
      }));

    const hasNext = data.length > page * 20;
    return { items: filtered, nextPage: hasNext ? page + 1 : null };
  } catch {
    return { items: [], nextPage: null };
  }
}
