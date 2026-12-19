import React from 'react';
import {
  ArrowRight,
  Download,
  Heart,
  Palette,
  PenLine,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { MOOD_OPTIONS, getBackgroundById } from '../data/options';
import type { MoodId, PageView, QuoteItem, QuoteStyleConfig } from '../types/quote';
import { formatDisplayDate } from '../utils/date';
import { ScaledCardPreview } from './ScaledCardPreview';

interface HomePageProps {
  dailyQuote: QuoteItem;
  dailyStyle: QuoteStyleConfig;
  isDailySaved: boolean;
  onNavigate: (page: PageView) => void;
  onPickMood: (mood: MoodId) => void;
  onCustomizeDaily: () => void;
  onToggleSaveDaily: () => void;
  onOpenCustomMode: () => void;
}

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Gemini AI Quotes',
    description: 'Generate original, thoughtful quotes shaped by your exact mood, category, and personal note.',
  },
  {
    icon: Wand2,
    title: 'AI Theme Pairing',
    description: 'Every generated quote comes with a curated background, font, and template suggestion.',
  },
  {
    icon: Palette,
    title: 'Six Aesthetic Templates',
    description: 'Switch between Editorial, Minimal, Polaroid, Glass, Poster, and Letterpress layouts.',
  },
  {
    icon: Download,
    title: 'Crisp PNG Export',
    description: 'Download print-sharp high-resolution cards in square, portrait, story, or wide ratios.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  dailyQuote,
  dailyStyle,
  isDailySaved,
  onNavigate,
  onPickMood,
  onCustomizeDaily,
  onToggleSaveDaily,
  onOpenCustomMode,
}) => {
  const dailyBg = getBackgroundById(dailyStyle.backgroundId);

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-24 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16">
      {/* Hero Section */}
      <section className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="animate-fade-up lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DBCF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#57534E] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#D97706]" />
            Daily Edition · {formatDisplayDate()}
          </div>

          <h1 className="mt-6 font-serif text-4xl leading-[1.1] font-semibold tracking-tight text-[#1C1917] sm:text-5xl lg:text-[58px]">
            Turn a feeling into a{' '}
            <span className="italic text-[#B45309]">keepsake quote card</span>.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#57534E] sm:text-lg">
            Welcome to the <strong className="font-semibold text-[#1C1917]">Quote of the Day Card Maker</strong>.
            Pick your mood, generate a meaningful quote with Gemini AI, style it with refined
            templates and typography, and export a crisp PNG in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('generator')}
              className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3.5 text-sm font-semibold text-[#F8F5F0] shadow-md transition hover:-translate-y-0.5 hover:bg-[#292524]"
            >
              <Sparkles className="h-4 w-4 text-amber-300" />
              Generate Quote
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCustomMode}
              className="inline-flex items-center gap-2 rounded-full border border-[#D6CEC2] bg-white px-5 py-3.5 text-sm font-semibold text-[#1C1917] transition hover:border-[#1C1917]/40 hover:bg-[#FAF8F4]"
            >
              <PenLine className="h-4 w-4 text-[#57534E]" />
              Write Your Own
            </button>
          </div>

          {/* Quick Mood Selector */}
          <div className="mt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#78716C]">
              Start with your current mood
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {MOOD_OPTIONS.map((mood) => (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => onPickMood(mood.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2DBCF] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1C1917] transition hover:-translate-y-0.5 hover:border-[#1C1917]/40 hover:shadow-xs"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: mood.accent }}
                  />
                  {mood.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Quote Live Card */}
        <div className="animate-fade-up lg:col-span-5">
          <div className="rounded-[28px] border border-[#E8E2D9] bg-white/85 p-5 shadow-[0_24px_60px_rgba(28,25,23,0.08)] sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B45309]">
                  Quote of the Day
                </p>
                <p className="text-xs text-[#78716C]">Styled automatically · {dailyBg.label}</p>
              </div>
              <button
                type="button"
                onClick={onToggleSaveDaily}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                  isDailySaved
                    ? 'border-rose-200 bg-rose-50 text-rose-700'
                    : 'border-[#E2DBCF] bg-[#FAF8F4] text-[#57534E] hover:text-[#1C1917]'
                }`}
                aria-label={isDailySaved ? 'Remove daily quote from favourites' : 'Save daily quote'}
              >
                <Heart className={`h-3.5 w-3.5 ${isDailySaved ? 'fill-rose-600 text-rose-600' : ''}`} />
                {isDailySaved ? 'Saved' : 'Save'}
              </button>
            </div>

            <ScaledCardPreview quote={dailyQuote} styleConfig={dailyStyle} maxHeight={420} />

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onCustomizeDaily}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C1917] px-4 py-2.5 text-xs font-semibold text-[#F8F5F0] transition hover:bg-[#292524]"
              >
                <Palette className="h-3.5 w-3.5" />
                Customize This Card
              </button>
              <button
                type="button"
                onClick={() => onNavigate('generator')}
                className="rounded-full border border-[#DDD6CB] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#EFEAE2]"
              >
                New Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="mt-20">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E8E2D9] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
              Studio Capabilities
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-semibold text-[#1C1917]">
              Everything needed for effortless quote cards
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('editor')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] hover:text-[#B45309]"
          >
            Open Card Editor
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="rounded-2xl border border-[#E8E2D9] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4EFE6] text-[#B45309]">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-[#1C1917]">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#57534E]">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Simple Workflow Banner */}
      <section className="mt-20 rounded-[28px] border border-[#E2DBCF] bg-[#1C1917] px-6 py-10 text-[#F8F5F0] sm:px-10 sm:py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {[
            { step: '01', label: 'Pick a Mood', detail: 'Happy, sad, motivated, confident, peaceful, or stressed.' },
            { step: '02', label: 'Choose a Theme', detail: 'Motivation, love, success, life, friendship, happiness, or growth.' },
            { step: '03', label: 'Style Your Card', detail: 'Apply an AI-suggested theme or fine-tune fonts and gradients.' },
            { step: '04', label: 'Download PNG', detail: 'Save to favourites, share with friends, or export high-res PNG.' },
          ].map((item) => (
            <div key={item.step} className="space-y-2">
              <span className="font-mono text-xs font-medium text-amber-400">{item.step}</span>
              <h3 className="text-base font-semibold">{item.label}</h3>
              <p className="text-sm leading-relaxed text-[#D6D3D1]">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
