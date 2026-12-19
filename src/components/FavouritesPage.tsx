import React, { useMemo, useRef, useState } from 'react';
import { Download, Heart, Palette, Search, Sparkles, Trash2 } from 'lucide-react';
import { CATEGORY_OPTIONS, MOOD_OPTIONS } from '../data/options';
import { downloadCardAsPng } from '../services/exportService';
import type { CategoryId, MoodId, SavedQuoteCard } from '../types/quote';
import { formatDisplayDate } from '../utils/date';
import { QuoteCard } from './QuoteCard';
import { ScaledCardPreview } from './ScaledCardPreview';

interface FavouritesPageProps {
  favourites: SavedQuoteCard[];
  onEditFavourite: (item: SavedQuoteCard) => void;
  onRemoveFavourite: (id: string) => void;
  onGoToGenerator: () => void;
  onNotify: (text: string, tone?: 'success' | 'info' | 'error') => void;
}

export const FavouritesPage: React.FC<FavouritesPageProps> = ({
  favourites,
  onEditFavourite,
  onRemoveFavourite,
  onGoToGenerator,
  onNotify,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [moodFilter, setMoodFilter] = useState<MoodId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [exportTarget, setExportTarget] = useState<SavedQuoteCard | null>(null);
  const exportNodeRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return favourites.filter((item) => {
      if (moodFilter !== 'all' && item.quote.mood !== moodFilter) return false;
      if (categoryFilter !== 'all' && item.quote.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        item.quote.text.toLowerCase().includes(q) ||
        item.quote.author.toLowerCase().includes(q) ||
        item.quote.personalName.toLowerCase().includes(q)
      );
    });
  }, [favourites, searchQuery, moodFilter, categoryFilter]);

  const handleQuickDownload = (item: SavedQuoteCard) => {
    setExportTarget(item);
    window.setTimeout(async () => {
      try {
        if (exportNodeRef.current) {
          await downloadCardAsPng(exportNodeRef.current, item.quote, item.style);
          onNotify('Saved quote card downloaded as PNG!');
        }
      } catch {
        onNotify('Could not export card PNG. Try opening it in Card Editor.', 'error');
      } finally {
        setExportTarget(null);
      }
    }, 60);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pb-16">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
            Saved Collection
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] sm:text-4xl">
            Favourite Quote Cards
          </h1>
          <p className="mt-1 text-sm text-[#78716C]">
            Stored safely in your browser’s local storage ({favourites.length} saved).
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToGenerator}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1917] px-5 py-2.5 text-xs font-semibold text-[#F8F5F0] transition hover:bg-[#292524]"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          Generate Another
        </button>
      </div>

      {favourites.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#D6CEC2] bg-white/70 px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4EFE6] text-[#B45309]">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-5 font-serif text-2xl font-semibold text-[#1C1917]">
            No saved cards yet
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#78716C]">
            Save quotes from the Home page, Generator, or Card Editor to build your own personal
            gallery and re-download them anytime.
          </p>
          <button
            type="button"
            onClick={onGoToGenerator}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-sm font-semibold text-[#F8F5F0] transition hover:bg-[#292524]"
          >
            <Sparkles className="h-4 w-4 text-amber-300" />
            Create Your First Card
          </button>
        </div>
      ) : (
        <>
          {/* Filter Bar */}
          <div className="mb-7 grid gap-3 rounded-2xl border border-[#E8E2D9] bg-white p-4 sm:grid-cols-12">
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A8A29E]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search quotes, authors, or names..."
                className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] py-2 pr-3.5 pl-10 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1C1917] focus:bg-white focus:outline-none"
              />
            </div>

            <select
              value={moodFilter}
              onChange={(e) => setMoodFilter(e.target.value as MoodId | 'all')}
              className="rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3 py-2 text-sm text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none sm:col-span-3"
              aria-label="Filter by mood"
            >
              <option value="all">All Moods</option>
              {MOOD_OPTIONS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as CategoryId | 'all')}
              className="rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3 py-2 text-sm text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none sm:col-span-3"
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-3xl border border-[#E8E2D9] bg-white p-12 text-center text-sm text-[#78716C]">
              No saved cards match your current filters.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col rounded-3xl border border-[#E8E2D9] bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="flex-1">
                    <ScaledCardPreview quote={item.quote} styleConfig={item.style} maxHeight={280} />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#78716C]">
                    <span className="capitalize">
                      {item.quote.mood} · {item.quote.category}
                    </span>
                    <span>{formatDisplayDate(item.savedAt)}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2 border-t border-[#EFEAE2] pt-3">
                    <button
                      type="button"
                      onClick={() => onEditFavourite(item)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1C1917] px-3 py-2 text-xs font-semibold text-[#F8F5F0] transition hover:bg-[#292524]"
                    >
                      <Palette className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickDownload(item)}
                      className="inline-flex items-center justify-center rounded-full border border-[#DDD6CB] bg-white p-2 text-[#1C1917] transition hover:bg-[#EFEAE2]"
                      title="Download PNG"
                      aria-label="Download quote card PNG"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveFavourite(item.id)}
                      className="inline-flex items-center justify-center rounded-full border border-[#DDD6CB] bg-white p-2 text-[#78716C] transition hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                      title="Remove from favourites"
                      aria-label="Remove favourite quote card"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {/* Hidden export target for quick downloads */}
      {exportTarget && (
        <div aria-hidden="true" className="pointer-events-none fixed top-0 left-[-9999px]">
          <QuoteCard
            cardRef={exportNodeRef}
            quote={exportTarget.quote}
            styleConfig={exportTarget.style}
          />
        </div>
      )}
    </div>
  );
};
