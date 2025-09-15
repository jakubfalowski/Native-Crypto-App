export interface CoinTicker {
  id: string;
  name: string;
  symbol: string;
  price: number;
  percentChange24h: number;
  image?: string;
}

export interface MarketsPage {
  items: CoinTicker[];
  nextPage: number | null;
}
