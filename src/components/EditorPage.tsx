import React, { useRef, useState } from 'react';
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Download,
  Heart,
  LayoutTemplate,
  Loader2,
  Palette,
  RefreshCw,
  Share2,
  Type,
  Wand2,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ASPECT_RATIO_OPTIONS,
  BACKGROUND_PRESETS,
  FONT_OPTIONS,
  QUICK_TEXT_SWATCHES,
  TEMPLATE_OPTIONS,
  getAspectRatioById,
} from '../data/options';
import { downloadCardAsPng } from '../services/exportService';
import type {
  BackgroundCategory,
  QuoteItem,
  QuoteStyleConfig,
  TemplateId,
} from '../types/quote';
import { QuoteCard } from './QuoteCard';
import { ScaledCardPreview } from './ScaledCardPreview';
import { ShareModal } from './ShareModal';

interface EditorPageProps {
  quote: QuoteItem;
  styleConfig: QuoteStyleConfig;
  isSaved: boolean;
  isGenerating: boolean;
  isSuggestingTheme: boolean;
  onQuoteChange: (updates: Partial<QuoteItem>) => void;
  onStyleChange: (updates: Partial<QuoteStyleConfig>) => void;
  onRegenerateQuote: () => void;
  onSuggestTheme: () => void;
  onToggleSave: () => void;
  onNotify: (text: string, tone?: 'success' | 'info' | 'error') => void;
}

type EditorTab = 'templates' | 'background' | 'typography' | 'text';

const TABS: { id: EditorTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'templates', label: 'Templates', icon: LayoutTemplate },
  { id: 'background', label: 'Background', icon: Palette },
  { id: 'typography', label: 'Font', icon: Type },
  { id: 'text', label: 'Text', icon: SlidersHorizontal },
];

export const EditorPage: React.FC<EditorPageProps> = ({
  quote,
  styleConfig,
  isSaved,
  isGenerating,
  isSuggestingTheme,
  onQuoteChange,
  onStyleChange,
  onRegenerateQuote,
  onSuggestTheme,
  onToggleSave,
  onNotify,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('templates');
  const [bgCategory, setBgCategory] = useState<BackgroundCategory>('gradients');
  const [downloading, setDownloading] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);

  const exportNodeRef = useRef<HTMLDivElement>(null);
  const ratio = getAspectRatioById(styleConfig.aspectRatio);

  const handleDownload = async () => {
    const node = exportNodeRef.current;
    if (!node) return;
    setDownloading(true);
    try {
      await downloadCardAsPng(node, quote, styleConfig);
      onNotify(`Downloaded ${ratio.exportWidth}×${ratio.exportHeight} PNG card!`);
    } catch {
      onNotify('Export failed. Please try again in a moment.', 'error');
    } finally {
      setDownloading(false);
    }
  };

  const handleSelectPreset = (id: string) => {
    const preset = BACKGROUND_PRESETS.find((b) => b.id === id);
    if (!preset) return;
    onStyleChange({
      customBgMode: 'preset',
      backgroundId: preset.id,
      textColor: preset.defaultTextColor,
      accentColor: preset.defaultAccentColor,
    });
  };

  const filteredBackgrounds = BACKGROUND_PRESETS.filter((b) => b.category === bgCategory);

  const renderTemplateWireframe = (id: TemplateId) => {
    switch (id) {
      case 'polaroid':
        return (
          <div className="flex h-12 w-full flex-col justify-between rounded-md border border-[#E2DBCF] bg-[#FAF8F4] p-1">
            <div className="flex-1 rounded-[2px] bg-[#E7DED1]" />
            <div className="mt-1 h-1.5 w-8 rounded-full bg-[#A8A29E]" />
          </div>
        );
      case 'glass':
        return (
          <div className="flex h-12 w-full items-center justify-center rounded-md bg-gradient-to-br from-[#F9C6B8] to-[#BFAFE0] p-1.5">
            <div className="h-full w-full rounded-[4px] border border-white/80 bg-white/50" />
          </div>
        );
      case 'poster':
        return (
          <div className="flex h-12 w-full flex-col justify-between rounded-md bg-[#1C1917] p-1.5">
            <div className="h-0.5 w-full bg-white/70" />
            <div className="h-2 w-10 rounded-[1px] bg-amber-400" />
            <div className="h-1 w-6 bg-white/60" />
          </div>
        );
      case 'letterpress':
        return (
          <div className="flex h-12 w-full rounded-md bg-[#F4EFE6] p-1">
            <div className="flex h-full w-full flex-col items-center justify-center border border-[#78716C]/50 p-0.5">
              <div className="h-full w-full border border-[#78716C]/30" />
            </div>
          </div>
        );
      case 'minimal':
        return (
          <div className="flex h-12 w-full flex-col items-center justify-center gap-1 rounded-md border border-[#E2DBCF] bg-white p-1.5">
            <div className="h-1 w-10 rounded-full bg-[#1C1917]/70" />
            <div className="h-0.5 w-4 rounded-full bg-[#B45309]" />
          </div>
        );
      case 'editorial':
      default:
        return (
          <div className="flex h-12 w-full flex-col justify-between rounded-md border border-[#E2DBCF] bg-[#F4EFE6] p-1.5">
            <div className="h-0.5 w-full bg-[#1C1917]/25" />
            <div className="mx-auto h-1.5 w-9 rounded-full bg-[#1C1917]/70" />
            <div className="h-0.5 w-full bg-[#1C1917]/25" />
          </div>
        );
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 lg:px-8 lg:pb-14">
      {/* Studio Action Header */}
      <div className="mb-6 flex flex-col justify-between gap-4 border-b border-[#E8E2D9] pb-5 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B45309]">
            Card Editor Studio
          </p>
          <h1 className="mt-0.5 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
            Refine &amp; export your card
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onSuggestTheme}
            disabled={isSuggestingTheme}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6CB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition hover:border-[#B45309]/50 hover:bg-[#FAF8F4] disabled:opacity-60"
          >
            {isSuggestingTheme ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#B45309]" />
            ) : (
              <Wand2 className="h-3.5 w-3.5 text-[#B45309]" />
            )}
            AI Theme
          </button>

          <button
            type="button"
            onClick={onRegenerateQuote}
            disabled={isGenerating}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6CB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#EFEAE2] disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isGenerating ? 'animate-spin' : ''}`} />
            Regenerate
          </button>

          <button
            type="button"
            onClick={onToggleSave}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
              isSaved
                ? 'border-rose-200 bg-rose-50 text-rose-700'
                : 'border-[#DDD6CB] bg-white text-[#1C1917] hover:bg-[#EFEAE2]'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isSaved ? 'fill-rose-600 text-rose-600' : ''}`} />
            {isSaved ? 'Saved' : 'Save'}
          </button>

          <button
            type="button"
            onClick={() => setShareOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6CB] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#EFEAE2]"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-5 py-2 text-xs font-semibold text-[#F8F5F0] shadow-sm transition hover:bg-[#292524] disabled:opacity-60"
          >
            {downloading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Download className="h-3.5 w-3.5 text-amber-300" />
            )}
            Download PNG
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Live Canvas Stage */}
        <div className="lg:col-span-7">
          <div className="flex flex-col items-center justify-center rounded-[28px] border border-[#E8E2D9] bg-[#EFEAE2]/70 p-5 sm:p-8 lg:sticky lg:top-24">
            <ScaledCardPreview quote={quote} styleConfig={styleConfig} maxHeight={540} />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#78716C]">
              <span>
                Export size: <strong className="text-[#1C1917]">{ratio.exportWidth} × {ratio.exportHeight} px</strong>
              </span>
              <span>·</span>
              <span className="capitalize">Template: <strong className="text-[#1C1917]">{styleConfig.templateId}</strong></span>
            </div>
          </div>
        </div>

        {/* Right Controls Inspector */}
        <div className="rounded-3xl border border-[#E8E2D9] bg-white shadow-2xs lg:col-span-5">
          {/* Tabs */}
          <div className="grid grid-cols-4 border-b border-[#EFEAE2] p-1.5">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`flex flex-col items-center gap-1 rounded-2xl py-2.5 text-[11px] font-semibold transition sm:flex-row sm:justify-center sm:gap-1.5 sm:text-xs ${
                    active ? 'bg-[#1C1917] text-[#F8F5F0]' : 'text-[#57534E] hover:bg-[#FAF8F4]'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-6 p-5 sm:p-6">
            {/* TAB: TEMPLATES */}
            {activeTab === 'templates' && (
              <>
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                    Card Layout
                  </h2>
                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {TEMPLATE_OPTIONS.map((tpl) => {
                      const selected = styleConfig.templateId === tpl.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => onStyleChange({ templateId: tpl.id })}
                          className={`rounded-2xl border p-2.5 text-left transition ${
                            selected
                              ? 'border-[#1C1917] bg-[#FAF8F4] ring-1 ring-[#1C1917]'
                              : 'border-[#E8E2D9] bg-white hover:border-[#1C1917]/35'
                          }`}
                        >
                          {renderTemplateWireframe(tpl.id)}
                          <p className="mt-2 text-xs font-semibold text-[#1C1917]">{tpl.label}</p>
                          <p className="mt-0.5 text-[10px] leading-snug text-[#78716C]">
                            {tpl.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                    Canvas Size
                  </h2>
                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {ASPECT_RATIO_OPTIONS.map((item) => {
                      const selected = styleConfig.aspectRatio === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onStyleChange({ aspectRatio: item.id })}
                          className={`rounded-xl border px-3 py-2.5 text-center transition ${
                            selected
                              ? 'border-[#1C1917] bg-[#1C1917] text-[#F8F5F0]'
                              : 'border-[#E8E2D9] bg-[#FAF8F4] text-[#1C1917] hover:border-[#1C1917]/35'
                          }`}
                        >
                          <span className="block text-xs font-semibold">{item.ratioLabel}</span>
                          <span className={`block text-[10px] ${selected ? 'text-[#D6D3D1]' : 'text-[#78716C]'}`}>
                            {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {quote.themeSuggestion && (
                  <div className="rounded-2xl border border-[#E8E2D9] bg-[#FAF8F4] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                          <Wand2 className="h-3.5 w-3.5 text-[#B45309]" />
                          Suggested Pairing Note
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#57534E]">
                          {quote.themeSuggestion.reason}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB: BACKGROUND */}
            {activeTab === 'background' && (
              <>
                <div>
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                      Curated Palettes
                    </h2>
                    <div className="inline-flex rounded-full bg-[#F4EFE6] p-0.5 text-[11px] font-medium">
                      {(['gradients', 'solids', 'artistic'] as BackgroundCategory[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setBgCategory(cat)}
                          className={`rounded-full px-2.5 py-1 capitalize transition ${
                            bgCategory === cat ? 'bg-white text-[#1C1917] shadow-2xs' : 'text-[#78716C]'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {filteredBackgrounds.map((preset) => {
                      const selected =
                        styleConfig.customBgMode === 'preset' && styleConfig.backgroundId === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => handleSelectPreset(preset.id)}
                          className={`group flex items-center gap-2.5 rounded-xl border p-2 text-left transition ${
                            selected
                              ? 'border-[#1C1917] bg-[#FAF8F4] ring-1 ring-[#1C1917]'
                              : 'border-[#E8E2D9] hover:border-[#1C1917]/35'
                          }`}
                        >
                          <span
                            className="h-9 w-9 shrink-0 rounded-lg shadow-inner ring-1 ring-black/10"
                            style={{ background: preset.cssBackground }}
                          />
                          <span className="truncate text-xs font-medium text-[#1C1917]">
                            {preset.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Color / Gradient */}
                <div className="space-y-4 border-t border-[#EFEAE2] pt-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                      Custom Background
                    </h2>
                    <div className="inline-flex rounded-full bg-[#F4EFE6] p-0.5 text-[11px] font-medium">
                      <button
                        type="button"
                        onClick={() => onStyleChange({ customBgMode: 'solid' })}
                        className={`rounded-full px-3 py-1 transition ${
                          styleConfig.customBgMode === 'solid' ? 'bg-white text-[#1C1917] shadow-2xs' : 'text-[#78716C]'
                        }`}
                      >
                        Solid
                      </button>
                      <button
                        type="button"
                        onClick={() => onStyleChange({ customBgMode: 'gradient' })}
                        className={`rounded-full px-3 py-1 transition ${
                          styleConfig.customBgMode === 'gradient' ? 'bg-white text-[#1C1917] shadow-2xs' : 'text-[#78716C]'
                        }`}
                      >
                        Gradient
                      </button>
                    </div>
                  </div>

                  {styleConfig.customBgMode === 'solid' && (
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={styleConfig.customSolidColor}
                        onChange={(e) =>
                          onStyleChange({ customBgMode: 'solid', customSolidColor: e.target.value })
                        }
                        className="h-10 w-14 cursor-pointer rounded-lg border border-[#DDD6CB] bg-white p-0.5"
                      />
                      <span className="font-mono text-xs uppercase text-[#57534E]">
                        {styleConfig.customSolidColor}
                      </span>
                    </div>
                  )}

                  {styleConfig.customBgMode === 'gradient' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <label className="flex items-center gap-2 rounded-xl border border-[#E8E2D9] bg-[#FAF8F4] px-3 py-2 text-xs">
                          <input
                            type="color"
                            value={styleConfig.customGradientStart}
                            onChange={(e) =>
                              onStyleChange({
                                customBgMode: 'gradient',
                                customGradientStart: e.target.value,
                              })
                            }
                            className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent"
                          />
                          <span className="font-medium text-[#57534E]">Start</span>
                        </label>
                        <label className="flex items-center gap-2 rounded-xl border border-[#E8E2D9] bg-[#FAF8F4] px-3 py-2 text-xs">
                          <input
                            type="color"
                            value={styleConfig.customGradientEnd}
                            onChange={(e) =>
                              onStyleChange({
                                customBgMode: 'gradient',
                                customGradientEnd: e.target.value,
                              })
                            }
                            className="h-7 w-9 cursor-pointer rounded border-0 bg-transparent"
                          />
                          <span className="font-medium text-[#57534E]">End</span>
                        </label>
                      </div>
                      <div>
                        <div className="mb-1 flex justify-between text-xs text-[#57534E]">
                          <span>Gradient Angle</span>
                          <span className="font-mono">{styleConfig.customGradientAngle}°</span>
                        </div>
                        <input
                          type="range"
                          min={0}
                          max={360}
                          value={styleConfig.customGradientAngle}
                          onChange={(e) =>
                            onStyleChange({ customGradientAngle: Number(e.target.value) })
                          }
                          className="studio-slider"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* TAB: TYPOGRAPHY */}
            {activeTab === 'typography' && (
              <>
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                    Font Family
                  </h2>
                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {FONT_OPTIONS.map((font) => {
                      const selected = styleConfig.fontId === font.id;
                      return (
                        <button
                          key={font.id}
                          type="button"
                          onClick={() => onStyleChange({ fontId: font.id })}
                          className={`rounded-xl border px-3.5 py-2.5 text-left transition ${
                            selected
                              ? 'border-[#1C1917] bg-[#FAF8F4] ring-1 ring-[#1C1917]'
                              : 'border-[#E8E2D9] hover:border-[#1C1917]/35'
                          }`}
                        >
                          <p
                            className="text-base leading-tight text-[#1C1917]"
                            style={{ fontFamily: font.family }}
                          >
                            {font.label}
                          </p>
                          <p className="mt-0.5 text-[10px] text-[#78716C]">{font.styleTag}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size / Line height / Letter spacing */}
                <div className="space-y-4 border-t border-[#EFEAE2] pt-5">
                  <div>
                    <div className="mb-1.5 flex justify-between text-xs text-[#57534E]">
                      <span>Font Size</span>
                      <span className="font-mono">{styleConfig.fontSize}px</span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={46}
                      value={styleConfig.fontSize}
                      onChange={(e) => onStyleChange({ fontSize: Number(e.target.value) })}
                      className="studio-slider"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="mb-1.5 flex justify-between text-xs text-[#57534E]">
                        <span>Line Height</span>
                        <span className="font-mono">{styleConfig.lineHeight.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={1.15}
                        max={1.85}
                        step={0.05}
                        value={styleConfig.lineHeight}
                        onChange={(e) => onStyleChange({ lineHeight: Number(e.target.value) })}
                        className="studio-slider"
                      />
                    </div>
                    <div>
                      <div className="mb-1.5 flex justify-between text-xs text-[#57534E]">
                        <span>Spacing</span>
                        <span className="font-mono">{styleConfig.letterSpacing.toFixed(2)}</span>
                      </div>
                      <input
                        type="range"
                        min={-0.04}
                        max={0.12}
                        step={0.01}
                        value={styleConfig.letterSpacing}
                        onChange={(e) => onStyleChange({ letterSpacing: Number(e.target.value) })}
                        className="studio-slider"
                      />
                    </div>
                  </div>
                </div>

                {/* Alignment */}
                <div className="border-t border-[#EFEAE2] pt-5">
                  <h2 className="mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                    Alignment
                  </h2>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'left' as const, label: 'Left', icon: AlignLeft },
                      { id: 'center' as const, label: 'Center', icon: AlignCenter },
                      { id: 'right' as const, label: 'Right', icon: AlignRight },
                    ].map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => onStyleChange({ textAlign: id })}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-semibold transition ${
                          styleConfig.textAlign === id
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#F8F5F0]'
                            : 'border-[#E8E2D9] bg-[#FAF8F4] text-[#57534E] hover:text-[#1C1917]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text & Accent Color */}
                <div className="space-y-4 border-t border-[#EFEAE2] pt-5">
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                        Text Color
                      </span>
                      <input
                        type="color"
                        value={styleConfig.textColor}
                        onChange={(e) => onStyleChange({ textColor: e.target.value })}
                        className="h-7 w-10 cursor-pointer rounded border border-[#DDD6CB] bg-white p-0.5"
                        aria-label="Pick custom text color"
                      />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_TEXT_SWATCHES.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => onStyleChange({ textColor: hex })}
                          className={`h-7 w-7 rounded-full border transition ${
                            styleConfig.textColor.toLowerCase() === hex.toLowerCase()
                              ? 'scale-110 border-[#1C1917] ring-2 ring-[#B45309]/50'
                              : 'border-black/15'
                          }`}
                          style={{ backgroundColor: hex }}
                          aria-label={`Set text color ${hex}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                      Accent Mark Color
                    </span>
                    <input
                      type="color"
                      value={styleConfig.accentColor}
                      onChange={(e) => onStyleChange({ accentColor: e.target.value })}
                      className="h-7 w-10 cursor-pointer rounded border border-[#DDD6CB] bg-white p-0.5"
                      aria-label="Pick custom accent color"
                    />
                  </div>
                </div>
              </>
            )}

            {/* TAB: TEXT & PERSONALIZE */}
            {activeTab === 'text' && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="editor-quote" className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                    Quote Text
                  </label>
                  <textarea
                    id="editor-quote"
                    rows={4}
                    maxLength={320}
                    value={quote.text}
                    onChange={(e) => onQuoteChange({ text: e.target.value })}
                    className="w-full resize-none rounded-2xl border border-[#DDD6CB] bg-[#FAF8F4] p-3 text-sm leading-relaxed text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="editor-author" className="mb-1 block text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                    Author / Attribution
                  </label>
                  <input
                    id="editor-author"
                    type="text"
                    maxLength={60}
                    value={quote.author}
                    onChange={(e) => onQuoteChange({ author: e.target.value })}
                    className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label htmlFor="editor-name" className="mb-1 block text-xs font-medium text-[#57534E]">
                      Personal Name
                    </label>
                    <input
                      id="editor-name"
                      type="text"
                      maxLength={40}
                      value={quote.personalName}
                      onChange={(e) => onQuoteChange({ personalName: e.target.value })}
                      placeholder="e.g. Maya"
                      className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="editor-msg" className="mb-1 block text-xs font-medium text-[#57534E]">
                      Custom Message
                    </label>
                    <input
                      id="editor-msg"
                      type="text"
                      maxLength={80}
                      value={quote.customMessage}
                      onChange={(e) => onQuoteChange({ customMessage: e.target.value })}
                      placeholder="e.g. You’ve got this"
                      className="w-full rounded-xl border border-[#DDD6CB] bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#1C1917] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2 border-t border-[#EFEAE2] pt-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#57534E]">
                    Visible Elements
                  </p>
                  {[
                    { key: 'showQuoteMarks' as const, label: 'Quotation marks' },
                    { key: 'showAuthor' as const, label: 'Author line' },
                    { key: 'showDate' as const, label: 'Date stamp' },
                    { key: 'showMoodBadge' as const, label: 'Mood & category label' },
                    { key: 'showPersonalNote' as const, label: 'Personal name / message' },
                  ].map((item) => {
                    const checked = styleConfig[item.key];
                    return (
                      <label
                        key={item.key}
                        className="flex cursor-pointer items-center justify-between rounded-xl bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#1C1917]"
                      >
                        <span>{item.label}</span>
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => onStyleChange({ [item.key]: e.target.checked })}
                          className="h-4 w-4 rounded border-[#DDD6CB] accent-[#1C1917]"
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Off-screen unscaled canonical card strictly for crisp html-to-image PNG export */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-[-9999px] opacity-100"
      >
        <QuoteCard cardRef={exportNodeRef} quote={quote} styleConfig={styleConfig} />
      </div>

      <ShareModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        quote={quote}
        styleConfig={styleConfig}
        getExportNode={() => exportNodeRef.current}
        onNotify={onNotify}
      />
    </div>
  );
};
