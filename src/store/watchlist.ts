import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

type WatchlistStore = {
  ids: string[];
  add: (id: string) => void;
  remove: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
};

export const useWatchlist = create<WatchlistStore>()(
  persist(
    (set, get) => ({
      ids: [],
      add: (id) => { const s = get().ids; if (!s.includes(id)) set({ ids: [...s, id] }); },
      remove: (id) => set({ ids: get().ids.filter(x => x !== id) }),
      has: (id) => get().ids.includes(id),
      clear: () => set({ ids: [] }),
    }),
    { name: 'watchlist', storage: createJSONStorage(() => AsyncStorage) }
  )
);
