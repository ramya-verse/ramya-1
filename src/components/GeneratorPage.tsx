import React, { useState } from 'react';
import {
  ArrowRight,
  Heart,
  KeyRound,
  Loader2,
  Palette,
  PenLine,
  RefreshCw,
  Sparkles,
  Wand2,
} from 'lucide-react';
import {
  CATEGORY_OPTIONS,
  MOOD_OPTIONS,
  getBackgroundById,
  getFontById,
} from '../data/options';
import type {
  CategoryId,
  MoodId,
  QuoteItem,
  QuoteStyleConfig,
} from '../types/quote';
import { ScaledCardPreview } from './ScaledCardPreview';

interface GeneratorPageProps {
  mode: 'ai' | 'custom';
  onModeChange: (mode: 'ai' | 'custom') => void;
  mood: MoodId;
  category: CategoryId;
  personalName: string;
  customMessage: string;
  onMoodChange: (mood: MoodId) => void;
  onCategoryChange: (category: CategoryId) => void;
  onPersonalNameChange: (name: string) => void;
  onCustomMessageChange: (message: string) => void;
  activeQuote: QuoteItem;
  activeStyle: QuoteStyleConfig;
  isGenerating: boolean;
  generationNotice: string | null;
  hasApiKey: boolean;
  isSaved: boolean;
  onGenerateAI: () => void;
  onApplyCustomQuote: (text: string, author: string) => void;
  onOpenEditor: () => void;
  onToggleSave: () => void;
  onApplySuggestion: () => void;
  onOpenApiSettings: () => void;
}

export const GeneratorPage: React.FC<GeneratorPageProps> = ({
  mode,
  onModeChange,
  mood,
  category,
  personalName,
  customMessage,
  onMoodChange,
  onCategoryChange,
  onPersonalNameChange,
  onCustomMessageChange,
  activeQuote,
  activeStyle,
  isGenerating,
  generationNotice,
  hasApiKey,
  isSaved,
  onGenerateAI,
  onApplyCustomQuote,
  onOpenEditor,
  onToggleSave,
  onApplySuggestion,
  onOpenApiSettings,
}) => {
  const [customText, setCustomText] = useState('');
  const [customAuthor, setCustomAuthor] = useState('');
  const [customError, setCustomError] = useState<string | null>(null);

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = customText.trim();
    if (cleaned.length < 8) {
      setCustomError('Please enter at least 8 characters for your quote.');
      return;
    }
    if (cleaned.length > 320) {
      setCustomError('Please keep your quote under 320 characters so it looks crisp on the card.');
      return;
    }
    setCustomError(null);
    onApplyCustomQuote(cleaned, customAuthor.trim());
  };

  const suggestion = activeQuote.themeSuggestion;
  const suggestedBg = suggestion ? getBackgroundById(suggestion.backgroundId) : null;
  const suggestedFont = suggestion ? getFontById(suggestion.fontId) : null;

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-16">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
            Quote Generator
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            Craft words that fit this moment
          </h1>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-full border border-[#E2DBCF] bg-white p-1 shadow-2xs">
          <button
            type="button"
            onClick={() => onModeChange('ai')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              mode === 'ai' ? 'bg-[#1C1917] text-[#F8F5F0]' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            AI Generator
          </button>
          <button
            type="button"
            onClick={() => onModeChange('custom')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition ${
              mode === 'custom' ? 'bg-[#1C1917] text-[#F8F5F0]' : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            Custom Quote
          </button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls Column */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-5 shadow-2xs sm:p-7">
            {/* Step 1: Mood */}
            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                  1. Select Your Mood
                </label>
                <span className="text-xs text-[#A8A29E]">Choose one</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {MOOD_OPTIONS.map((item) => {
                  const selected = mood === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onMoodChange(item.id)}
                      className={`group rounded-2xl border p-3.5 text-left transition ${
                        selected
                          ? 'border-[#1C1917] bg-[#1C1917] text-[#F8F5F0] shadow-sm'
                          : 'border-[#E8E2D9] bg-[#FAF8F4] text-[#1C1917] hover:border-[#1C1917]/35 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className="h-3 w-3 rounded-full ring-2 ring-white/50"
                          style={{ backgroundColor: item.accent }}
                        />
                      </div>
                      <p className="mt-2.5 text-sm font-semibold">{item.label}</p>
                      <p
                        className={`mt-0.5 text-[11px] leading-snug ${
                          selected ? 'text-[#D6D3D1]' : 'text-[#78716C]'
                        }`}
                      >
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Category */}
            <div className="mt-7">
              <label className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                2. Choose a Category
              </label>
              <div className="mt-3 flex flex-wrap gap-2">
                {CATEGORY_OPTIONS.map((item) => {
                  const selected = category === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onCategoryChange(item.id)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                        selected
                          ? 'border-[#B45309] bg-[#B45309] text-white shadow-2xs'
                          : 'border-[#E2DBCF] bg-[#FAF8F4] text-[#1C1917] hover:border-[#1C1917]/35 hover:bg-white'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Personalization */}
            <div className="mt-7 space-y-4">
              <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                3. Personalization <span className="font-normal normal-case text-[#A8A29E]">(Optional)</span>
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="personal-name" className="mb-1 block text-xs font-medium text-[#57534E]">
                    Your Name / Recipient
                  </label>
                  <input
                    id="personal-name"
                    type="text"
                    maxLength={40}
                    value={personalName}
                    onChange={(e) => onPersonalNameChange(e.target.value)}
                    placeholder="e.g. Maya"
                    className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="custom-message" className="mb-1 block text-xs font-medium text-[#57534E]">
                    Custom Message / Note
                  </label>
                  <input
                    id="custom-message"
                    type="text"
                    maxLength={80}
                    value={customMessage}
                    onChange={(e) => onCustomMessageChange(e.target.value)}
                    placeholder="e.g. Keep shining today"
                    className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Mode-Specific Action */}
            {mode === 'ai' ? (
              <div className="mt-7 border-t border-[#EFEAE2] pt-6">
                <div className="mb-4 flex items-center justify-between gap-3 rounded-2xl bg-[#FAF8F4] px-4 py-3 text-xs">
                  <div className="flex items-center gap-2 text-[#57534E]">
                    <span
                      className={`h-2 w-2 rounded-full ${hasApiKey ? 'bg-emerald-600' : 'bg-amber-500'}`}
                    />
                    <span>
                      {hasApiKey
                        ? 'Gemini AI is connected for live quote generation.'
                        : 'Curated mode active — connect Gemini API for unlimited AI quotes.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenApiSettings}
                    className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#B45309] hover:underline"
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    {hasApiKey ? 'Manage' : 'Add Key'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onGenerateAI}
                  disabled={isGenerating}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-sm font-semibold text-[#F8F5F0] shadow-md transition hover:bg-[#292524] disabled:cursor-not-allowed disabled:opacity-65"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Generating meaningful quote...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 text-amber-300" />
                      Generate Quote
                    </>
                  )}
                </button>
              </div>
            ) : (
              <form onSubmit={handleCustomSubmit} className="mt-7 space-y-4 border-t border-[#EFEAE2] pt-6">
                <div>
                  <div className="mb-1 flex items-center justify-between">
                    <label htmlFor="custom-quote-text" className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                      Your Quote
                    </label>
                    <span className="text-[11px] text-[#A8A29E]">{customText.length}/320</span>
                  </div>
                  <textarea
                    id="custom-quote-text"
                    rows={4}
                    maxLength={320}
                    value={customText}
                    onChange={(e) => {
                      setCustomText(e.target.value);
                      if (customError) setCustomError(null);
                    }}
                    placeholder="Write your own quote, affirmation, or favourite line..."
                    className="w-full resize-none rounded-2xl border border-[#DDD6CB] bg-[#FAF8F4] p-3.5 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="custom-quote-author" className="mb-1 block text-xs font-medium text-[#57534E]">
                    Attribution / Author (Optional)
                  </label>
                  <input
                    id="custom-quote-author"
                    type="text"
                    maxLength={50}
                    value={customAuthor}
                    onChange={(e) => setCustomAuthor(e.target.value)}
                    placeholder="e.g. Your name or source"
                    className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                  />
                </div>
                {customError && (
                  <p className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                    {customError}
                  </p>
                )}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-sm font-semibold text-[#F8F5F0] shadow-md transition hover:bg-[#292524]"
                >
                  <PenLine className="h-4 w-4 text-amber-300" />
                  Create Quote Card
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Live Result Column */}
        <div className="space-y-5 lg:col-span-6">
          <div className="rounded-3xl border border-[#E8E2D9] bg-white p-5 shadow-2xs sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#F4EFE6] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                  {activeQuote.source === 'gemini'
                    ? 'Gemini AI'
                    : activeQuote.source === 'custom'
                      ? 'Custom Quote'
                      : activeQuote.source === 'daily'
                        ? 'Daily Quote'
                        : 'Curated Studio'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {mode === 'ai' && (
                  <button
                    type="button"
                    onClick={onGenerateAI}
                    disabled={isGenerating}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6CB] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1917] transition hover:bg-[#EFEAE2] disabled:opacity-60"
                  >
                    <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
                    Regenerate
                  </button>
                )}
                <button
                  type="button"
                  onClick={onToggleSave}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    isSaved
                      ? 'border-rose-200 bg-rose-50 text-rose-700'
                      : 'border-[#DDD6CB] bg-white text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-rose-600 text-rose-600' : ''}`} />
                  {isSaved ? 'Saved' : 'Save'}
                </button>
              </div>
            </div>

            {generationNotice && (
              <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs text-amber-900">
                {generationNotice}
              </div>
            )}

            <ScaledCardPreview quote={activeQuote} styleConfig={activeStyle} maxHeight={440} />

            {/* AI Theme Suggestion Callout */}
            {suggestion && suggestedBg && suggestedFont && (
              <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#E8E2D9] bg-[#FAF8F4] p-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div
                    className="mt-0.5 h-8 w-8 shrink-0 rounded-xl shadow-inner ring-1 ring-black/10"
                    style={{ background: suggestedBg.cssBackground }}
                  />
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                      <Wand2 className="h-3.5 w-3.5 text-[#B45309]" />
                      AI Theme Suggestion: {suggestedBg.label} · {suggestedFont.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#78716C]">{suggestion.reason}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onApplySuggestion}
                  className="shrink-0 rounded-full border border-[#1C1917]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#1C1917] hover:text-white"
                >
                  Apply Theme
                </button>
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={onOpenEditor}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#B45309] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#92400E]"
              >
                <Palette className="h-4 w-4" />
                Customize in Card Editor
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
