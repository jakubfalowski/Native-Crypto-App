# 📱 CryptoApp

Aplikacja mobilna napisana w **React Native (Expo + TypeScript)**, prezentująca dane kryptowalut w czasie rzeczywistym z API [Coinpaprika](https://api.coinpaprika.com/).  
Projekt został uporządkowany zgodnie z dobrymi praktykami:

- ✅ **Czysta struktura katalogów** (`src/` na logikę, `app/` dla ekranów)  
- ✅ **Aliasy importów** (`@/…` dzięki `babel-plugin-module-resolver` i `tsconfig.json`)  
- ✅ **State management przez Zustand** (lekki i czytelny store)  
- ✅ **React Query** do obsługi API i cache’owania danych  
- ✅ **Persistencja** przez `AsyncStorage` (watchlista zapisywana między sesjami)  
- ✅ **Optymalizacja list** z `FlashList` (wydajność > FlatList)  
- ✅ **Obsługa SafeArea** i spójny **dark mode**  

---

## ✨ Funkcjonalności

- 🔍 **Markets** – lista kryptowalut z ceną, zmianą % i możliwością wyszukiwania  
- ⭐ **Watchlist** – dodawanie i usuwanie ulubionych kryptowalut, zapisywanych lokalnie  
- 📊 **Szczegóły coina** – widok monety z aktualną ceną i prostym wykresem historycznym  
- 📱 **Responsywny UI** – dopasowany do systemowego motywu, z ciemnym motywem  

---

## 🛠️ Stack technologiczny

- [Expo](https://expo.dev/) (React Native)  
- [TypeScript](https://www.typescriptlang.org/)  
- [Expo Router](https://expo.github.io/router/docs)  
- [React Query](https://tanstack.com/query/latest)  
- [Zustand](https://zustand-demo.pmnd.rs/)  
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)  
- [FlashList](https://shopify.github.io/flash-list/)  

---

## 🚀 Instalacja

```bash
# 1. Klon repozytorium
git clone https://github.com/twoj-user/SeniorCryptoApp.git
cd SeniorCryptoApp

# 2. Instalacja zależności
npm install

# 3. Dołączenie paczek expo
npx expo install @react-native-async-storage/async-storage react-native-safe-area-context

# 4. Start aplikacji
npm run start