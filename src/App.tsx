import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ApiKeyModal } from './components/ApiKeyModal';
import { EditorPage } from './components/EditorPage';
import { FavouritesPage } from './components/FavouritesPage';
import { Footer } from './components/Footer';
import { GeneratorPage } from './components/GeneratorPage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { Toast, type ToastMessage } from './components/Toast';
import { DEFAULT_STYLE } from './data/options';
import {
  createCustomQuote,
  generateQuoteWithAI,
  getDailyQuote,
  suggestThemeWithAI,
} from './services/geminiService';
import {
  getEffectiveGeminiApiKey,
  loadFavourites,
  loadPreferences,
  saveFavourites,
  savePreferences,
} from './services/storageService';
import type {
  CategoryId,
  MoodId,
  PageView,
  QuoteItem,
  QuoteStyleConfig,
  SavedQuoteCard,
} from './types/quote';
import { applyThemeSuggestionToStyle, suggestThemeForQuote } from './utils/themeMatcher';

export function App() {
  const initialDailyQuote = useMemo(() => getDailyQuote(), []);
  const initialDailyStyle = useMemo(() => {
    const suggestion =
      initialDailyQuote.themeSuggestion ??
      suggestThemeForQuote(initialDailyQuote.text, initialDailyQuote.mood, initialDailyQuote.category);
    return applyThemeSuggestionToStyle(DEFAULT_STYLE, suggestion);
  }, [initialDailyQuote]);

  const initialPrefs = useMemo(() => loadPreferences(), []);

  const [activePage, setActivePage] = useState<PageView>('home');
  const [generatorMode, setGeneratorMode] = useState<'ai' | 'custom'>('ai');
  const [mood, setMood] = useState<MoodId>(initialPrefs.mood);
  const [category, setCategory] = useState<CategoryId>(initialPrefs.category);
  const [personalName, setPersonalName] = useState(initialPrefs.personalName);
  const [customMessage, setCustomMessage] = useState(initialPrefs.customMessage);

  const [activeQuote, setActiveQuote] = useState<QuoteItem>(initialDailyQuote);
  const [activeStyle, setActiveStyle] = useState<QuoteStyleConfig>(initialDailyStyle);
  const [favourites, setFavourites] = useState<SavedQuoteCard[]>(() => loadFavourites());

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSuggestingTheme, setIsSuggestingTheme] = useState(false);
  const [generationNotice, setGenerationNotice] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState<boolean>(() => Boolean(getEffectiveGeminiApiKey()));
  const [apiModalOpen, setApiModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const seenQuotesRef = useRef<string[]>([initialDailyQuote.text]);
  const themeVariantRef = useRef<number>(1);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const notify = useCallback((text: string, tone: 'success' | 'info' | 'error' = 'success') => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), text, tone });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    savePreferences({ mood, category, personalName, customMessage });
  }, [mood, category, personalName, customMessage]);

  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  const navigate = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isQuoteSaved = useCallback(
    (quoteItem: QuoteItem) =>
      favourites.some(
        (f) => f.quote.text.trim().toLowerCase() === quoteItem.text.trim().toLowerCase(),
      ),
    [favourites],
  );

  const handleToggleSave = (quoteItem: QuoteItem, style: QuoteStyleConfig) => {
    const normalized = quoteItem.text.trim().toLowerCase();
    const existing = favourites.find(
      (f) => f.quote.text.trim().toLowerCase() === normalized,
    );
    if (existing) {
      setFavourites((prev) => prev.filter((item) => item.id !== existing.id));
      notify('Removed from favourites.', 'info');
      return;
    }
    const saved: SavedQuoteCard = {
      id: `fav-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      quote: { ...quoteItem },
      style: { ...style },
      savedAt: new Date().toISOString(),
    };
    setFavourites((prev) => [saved, ...prev]);
    notify('Saved to your favourites!');
  };

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    setGenerationNotice(null);
    try {
      const result = await generateQuoteWithAI({
        mood,
        category,
        personalName,
        customMessage,
        avoidTexts: seenQuotesRef.current,
      });

      seenQuotesRef.current = [...seenQuotesRef.current.slice(-12), result.quote.text];
      setActiveQuote(result.quote);
      themeVariantRef.current = 1;

      if (result.quote.themeSuggestion) {
        setActiveStyle((prev) =>
          applyThemeSuggestionToStyle(prev, result.quote.themeSuggestion!),
        );
      }

      if (result.notice) {
        setGenerationNotice(result.notice);
        if (result.usedFallback && hasApiKey) {
          notify('Switched to curated fallback quote.', 'info');
        }
      } else {
        notify('Fresh Gemini AI quote generated!');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleApplyCustomQuote = (text: string, author: string) => {
    const created = createCustomQuote(text, author, mood, category, personalName, customMessage);
    setActiveQuote(created);
    if (created.themeSuggestion) {
      setActiveStyle((prev) => applyThemeSuggestionToStyle(prev, created.themeSuggestion!));
    }
    setGenerationNotice(null);
    notify('Custom quote card created!');
    navigate('editor');
  };

  const handleSuggestTheme = async () => {
    setIsSuggestingTheme(true);
    try {
      const { suggestion, usedAI } = await suggestThemeWithAI(
        activeQuote.text,
        activeQuote.mood,
        activeQuote.category,
        themeVariantRef.current,
      );
      themeVariantRef.current += 1;
      setActiveQuote((prev) => ({ ...prev, themeSuggestion: suggestion }));
      setActiveStyle((prev) => applyThemeSuggestionToStyle(prev, suggestion));
      notify(usedAI ? 'Applied Gemini AI theme suggestion!' : 'Applied a fresh matched theme!');
    } finally {
      setIsSuggestingTheme(false);
    }
  };

  const handlePickMoodFromHome = (selectedMood: MoodId) => {
    setMood(selectedMood);
    setGeneratorMode('ai');
    navigate('generator');
  };

  const handlePersonalNameChange = (value: string) => {
    setPersonalName(value);
    setActiveQuote((prev) => ({ ...prev, personalName: value }));
  };

  const handleCustomMessageChange = (value: string) => {
    setCustomMessage(value);
    setActiveQuote((prev) => ({ ...prev, customMessage: value }));
  };

  const handleEditFavourite = (item: SavedQuoteCard) => {
    setActiveQuote({ ...item.quote });
    setActiveStyle({ ...item.style });
    setMood(item.quote.mood);
    setCategory(item.quote.category);
    setPersonalName(item.quote.personalName);
    setCustomMessage(item.quote.customMessage);
    navigate('editor');
  };

  const handleRemoveFavourite = (id: string) => {
    setFavourites((prev) => prev.filter((item) => item.id !== id));
    notify('Removed card from favourites.', 'info');
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F5F0] text-[#1C1917]">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        favouritesCount={favourites.length}
        hasApiKey={hasApiKey}
        onOpenApiSettings={() => setApiModalOpen(true)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            dailyQuote={initialDailyQuote}
            dailyStyle={initialDailyStyle}
            isDailySaved={isQuoteSaved(initialDailyQuote)}
            onNavigate={navigate}
            onPickMood={handlePickMoodFromHome}
            onCustomizeDaily={() => {
              setActiveQuote(initialDailyQuote);
              setActiveStyle(initialDailyStyle);
              navigate('editor');
            }}
            onToggleSaveDaily={() => handleToggleSave(initialDailyQuote, initialDailyStyle)}
            onOpenCustomMode={() => {
              setGeneratorMode('custom');
              navigate('generator');
            }}
          />
        )}

        {activePage === 'generator' && (
          <GeneratorPage
            mode={generatorMode}
            onModeChange={setGeneratorMode}
            mood={mood}
            category={category}
            personalName={personalName}
            customMessage={customMessage}
            onMoodChange={setMood}
            onCategoryChange={setCategory}
            onPersonalNameChange={handlePersonalNameChange}
            onCustomMessageChange={handleCustomMessageChange}
            activeQuote={activeQuote}
            activeStyle={activeStyle}
            isGenerating={isGenerating}
            generationNotice={generationNotice}
            hasApiKey={hasApiKey}
            isSaved={isQuoteSaved(activeQuote)}
            onGenerateAI={handleGenerateAI}
            onApplyCustomQuote={handleApplyCustomQuote}
            onOpenEditor={() => navigate('editor')}
            onToggleSave={() => handleToggleSave(activeQuote, activeStyle)}
            onApplySuggestion={() => {
              if (activeQuote.themeSuggestion) {
                setActiveStyle((prev) =>
                  applyThemeSuggestionToStyle(prev, activeQuote.themeSuggestion!),
                );
                notify('Applied suggested theme to your card!');
              }
            }}
            onOpenApiSettings={() => setApiModalOpen(true)}
          />
        )}

        {activePage === 'editor' && (
          <EditorPage
            quote={activeQuote}
            styleConfig={activeStyle}
            isSaved={isQuoteSaved(activeQuote)}
            isGenerating={isGenerating}
            isSuggestingTheme={isSuggestingTheme}
            onQuoteChange={(updates) => {
              setActiveQuote((prev) => ({ ...prev, ...updates }));
              if (updates.personalName !== undefined) setPersonalName(updates.personalName);
              if (updates.customMessage !== undefined) setCustomMessage(updates.customMessage);
            }}
            onStyleChange={(updates) => setActiveStyle((prev) => ({ ...prev, ...updates }))}
            onRegenerateQuote={handleGenerateAI}
            onSuggestTheme={handleSuggestTheme}
            onToggleSave={() => handleToggleSave(activeQuote, activeStyle)}
            onNotify={notify}
          />
        )}

        {activePage === 'favourites' && (
          <FavouritesPage
            favourites={favourites}
            onEditFavourite={handleEditFavourite}
            onRemoveFavourite={handleRemoveFavourite}
            onGoToGenerator={() => navigate('generator')}
            onNotify={notify}
          />
        )}
      </main>

      <Footer />

      <ApiKeyModal
        open={apiModalOpen}
        onClose={() => setApiModalOpen(false)}
        onKeyChanged={() => {
          setHasApiKey(Boolean(getEffectiveGeminiApiKey()));
          setGenerationNotice(null);
        }}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
