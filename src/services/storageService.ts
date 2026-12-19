import type { GeneratorPreferences, QuoteItem, SavedQuoteCard } from '../types/quote';

const KEYS = {
  favourites: 'qotd_favourites_v1',
  dailyQuote: 'qotd_daily_quote_v1',
  apiKey: 'qotd_gemini_api_key_v1',
  preferences: 'qotd_preferences_v1',
} as const;

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function loadFavourites(): SavedQuoteCard[] {
  const list = safeRead<SavedQuoteCard[]>(KEYS.favourites, []);
  return Array.isArray(list) ? list : [];
}

export function saveFavourites(items: SavedQuoteCard[]): boolean {
  return safeWrite(KEYS.favourites, items);
}

export interface DailyQuoteCache {
  dateKey: string;
  quote: QuoteItem;
}

export function loadDailyQuoteCache(): DailyQuoteCache | null {
  return safeRead<DailyQuoteCache | null>(KEYS.dailyQuote, null);
}

export function saveDailyQuoteCache(cache: DailyQuoteCache): boolean {
  return safeWrite(KEYS.dailyQuote, cache);
}

export function loadUserApiKey(): string {
  try {
    return window.localStorage.getItem(KEYS.apiKey) ?? '';
  } catch {
    return '';
  }
}

export function saveUserApiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (!trimmed) {
      window.localStorage.removeItem(KEYS.apiKey);
    } else {
      window.localStorage.setItem(KEYS.apiKey, trimmed);
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function getEffectiveGeminiApiKey(): string {
  const userKey = loadUserApiKey().trim();
  if (userKey) return userKey;
  const envKey = (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() ?? '';
  if (!envKey || envKey === 'your_gemini_api_key_here') return '';
  return envKey;
}

export function getConfiguredGeminiModel(): string {
  const envModel = (import.meta.env.VITE_GEMINI_MODEL as string | undefined)?.trim();
  return envModel || 'gemini-2.5-flash';
}

export function loadPreferences(): GeneratorPreferences {
  return safeRead<GeneratorPreferences>(KEYS.preferences, {
    mood: 'motivated',
    category: 'motivation',
    personalName: '',
    customMessage: '',
  });
}

export function savePreferences(prefs: GeneratorPreferences): void {
  safeWrite(KEYS.preferences, prefs);
}
