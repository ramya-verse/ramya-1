import React from 'react';
import {
  getAspectRatioById,
  getBackgroundById,
  getCategoryById,
  getFontById,
  getMoodById,
} from '../data/options';
import type { QuoteItem, QuoteStyleConfig } from '../types/quote';
import { formatDisplayDate } from '../utils/date';

interface QuoteCardProps {
  quote: QuoteItem;
  styleConfig: QuoteStyleConfig;
  cardRef?: React.Ref<HTMLDivElement>;
  className?: string;
}

function getEffectiveBackground(styleConfig: QuoteStyleConfig) {
  if (styleConfig.customBgMode === 'solid') {
    return {
      cssBackground: styleConfig.customSolidColor,
      isArtistic: false,
      isDark: isHexDark(styleConfig.customSolidColor),
    };
  }
  if (styleConfig.customBgMode === 'gradient') {
    return {
      cssBackground: `linear-gradient(${styleConfig.customGradientAngle}deg, ${styleConfig.customGradientStart} 0%, ${styleConfig.customGradientEnd} 100%)`,
      isArtistic: false,
      isDark: isHexDark(styleConfig.customGradientStart),
    };
  }
  const preset = getBackgroundById(styleConfig.backgroundId);
  return {
    cssBackground: preset.cssBackground,
    isArtistic: preset.category === 'artistic',
    isDark: preset.isDark,
  };
}

function isHexDark(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.5;
}

function withAlpha(color: string, alpha: number): string {
  const clean = color.replace('#', '');
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return color;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({
  quote,
  styleConfig,
  cardRef,
  className = '',
}) => {
  const ratio = getAspectRatioById(styleConfig.aspectRatio);
  const font = getFontById(styleConfig.fontId);
  const mood = getMoodById(quote.mood);
  const category = getCategoryById(quote.category);
  const bg = getEffectiveBackground(styleConfig);

  const isWide = styleConfig.aspectRatio === 'wide';
  const isStory = styleConfig.aspectRatio === 'story';
  const displayDate = formatDisplayDate(quote.createdAt);

  // Subtle contrast-aware adaptive font sizing when quotes are very long
  const lengthAdjustment =
    quote.text.length > 170 ? 0.78 : quote.text.length > 125 ? 0.88 : quote.text.length < 55 ? 1.12 : 1;
  const computedFontSize = Math.max(
    18,
    Math.min(54, Math.round(styleConfig.fontSize * lengthAdjustment * (isWide ? 0.88 : 1))),
  );

  const alignClass =
    styleConfig.textAlign === 'left'
      ? 'items-start text-left'
      : styleConfig.textAlign === 'right'
        ? 'items-end text-right'
        : 'items-center text-center';

  const subtleLineColor = withAlpha(styleConfig.textColor, 0.2);
  const mutedTextColor = withAlpha(styleConfig.textColor, 0.68);
  const badgeBgColor = withAlpha(styleConfig.textColor, 0.08);
  const hasPersonalNote =
    styleConfig.showPersonalNote && (quote.personalName.trim() || quote.customMessage.trim());

  const personalText = [
    quote.personalName.trim() ? `For ${quote.personalName.trim()}` : '',
    quote.customMessage.trim() ? quote.customMessage.trim() : '',
  ]
    .filter(Boolean)
    .join(' · ');

  const quoteTypographyStyle: React.CSSProperties = {
    fontFamily: font.family,
    fontSize: `${computedFontSize}px`,
    lineHeight: styleConfig.lineHeight,
    letterSpacing: `${styleConfig.letterSpacing}em`,
    color: styleConfig.textColor,
  };

  const renderInnerContent = () => {
    switch (styleConfig.templateId) {
      case 'polaroid': {
        const innerPanelText = bg.isDark ? '#1C1917' : styleConfig.textColor;
        const captionColor = '#1C1917';
        const captionMuted = '#57534E';
        return (
          <div
            className="flex h-full w-full flex-col justify-between bg-[#FAF8F4]"
            style={{
              padding: isWide ? '22px 24px 16px' : isStory ? '30px 28px 34px' : '28px 28px 22px',
            }}
          >
            <div
              className={`relative flex flex-1 flex-col justify-between overflow-hidden rounded-[6px] ${
                isWide ? 'p-7' : 'p-9'
              }`}
              style={{
                background: bg.cssBackground,
              }}
            >
              {bg.isArtistic && <div className="card-grain-overlay pointer-events-none absolute inset-0" />}
              <div className={`relative z-10 flex w-full items-center justify-between text-[11px] uppercase tracking-[0.2em]`}>
                {styleConfig.showMoodBadge ? (
                  <span style={{ color: withAlpha(styleConfig.textColor, 0.78) }}>
                    {mood.label} · {category.label}
                  </span>
                ) : (
                  <span />
                )}
                {styleConfig.showQuoteMarks && (
                  <span
                    className="font-serif text-[32px] leading-none"
                    style={{ color: styleConfig.accentColor }}
                  >
                    “
                  </span>
                )}
              </div>

              <div className={`relative z-10 my-auto flex flex-col ${alignClass} py-4`}>
                <p style={quoteTypographyStyle} className="whitespace-pre-wrap break-words font-medium">
                  {quote.text}
                </p>
              </div>

              <div className="relative z-10 flex w-full items-center justify-between">
                {styleConfig.showAuthor && quote.author.trim() ? (
                  <p
                    className="text-[12px] font-medium tracking-[0.08em] uppercase"
                    style={{ color: withAlpha(styleConfig.textColor, 0.8) }}
                  >
                    — {quote.author}
                  </p>
                ) : (
                  <span />
                )}
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: styleConfig.accentColor }}
                />
              </div>
            </div>

            <div className="flex items-end justify-between pt-4" style={{ color: captionColor }}>
              <div className="min-w-0 pr-4">
                <p
                  className="truncate text-[15px] font-semibold"
                  style={{ fontFamily: '"Caveat", cursive', fontSize: '21px', lineHeight: 1.15 }}
                >
                  {hasPersonalNote ? personalText : `${category.label} reflection`}
                </p>
                {styleConfig.showDate && (
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em]" style={{ color: captionMuted }}>
                    {displayDate}
                  </p>
                )}
              </div>
              <span
                className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: innerPanelText === captionColor ? captionMuted : '#78716C' }}
              >
                AuraQuote
              </span>
            </div>
          </div>
        );
      }

      case 'glass': {
        const glassSurface = bg.isDark ? 'rgba(15, 23, 42, 0.34)' : 'rgba(255, 255, 255, 0.56)';
        const glassBorder = bg.isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(255, 255, 255, 0.78)';
        return (
          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{
              background: bg.cssBackground,
              padding: isWide ? '26px 40px' : isStory ? '52px 34px' : '38px',
            }}
          >
            {bg.isArtistic && <div className="card-grain-overlay pointer-events-none absolute inset-0" />}
            {/* Ambient decorative orbs */}
            <div
              className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full opacity-35 blur-2xl"
              style={{ backgroundColor: styleConfig.accentColor }}
            />
            <div
              className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full opacity-25 blur-2xl"
              style={{ backgroundColor: bg.isDark ? '#FFFFFF' : styleConfig.accentColor }}
            />

            <div
              className={`relative z-10 flex h-full w-full flex-col justify-between rounded-[24px] border backdrop-blur-xl ${
                isWide ? 'px-9 py-7' : 'px-10 py-10'
              }`}
              style={{
                backgroundColor: glassSurface,
                borderColor: glassBorder,
                boxShadow: '0 24px 60px rgba(15, 23, 42, 0.16)',
              }}
            >
              <div className="flex w-full items-center justify-between">
                {styleConfig.showMoodBadge ? (
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]"
                    style={{
                      backgroundColor: badgeBgColor,
                      color: styleConfig.textColor,
                    }}
                  >
                    {mood.label} · {category.label}
                  </span>
                ) : (
                  <span />
                )}
                {styleConfig.showDate && (
                  <span className="text-[10px] uppercase tracking-[0.18em]" style={{ color: mutedTextColor }}>
                    {displayDate}
                  </span>
                )}
              </div>

              <div className={`my-auto flex flex-col ${alignClass} py-4`}>
                {styleConfig.showQuoteMarks && (
                  <span
                    className="mb-2 font-serif text-[46px] leading-[0.65] opacity-85"
                    style={{ color: styleConfig.accentColor }}
                  >
                    “
                  </span>
                )}
                <p style={quoteTypographyStyle} className="whitespace-pre-wrap break-words font-medium">
                  {quote.text}
                </p>
                {styleConfig.showAuthor && quote.author.trim() && (
                  <p
                    className="mt-5 text-[12px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: mutedTextColor }}
                  >
                    — {quote.author}
                  </p>
                )}
              </div>

              <div className="flex w-full items-center justify-between border-t pt-4" style={{ borderColor: subtleLineColor }}>
                <span className="truncate pr-3 text-[11px] font-medium" style={{ color: mutedTextColor }}>
                  {hasPersonalNote ? personalText : 'Quote of the Day'}
                </span>
                <span
                  className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.2em]"
                  style={{ color: styleConfig.accentColor }}
                >
                  AuraQuote
                </span>
              </div>
            </div>
          </div>
        );
      }

      case 'poster': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between overflow-hidden"
            style={{
              background: bg.cssBackground,
              padding: isWide ? '30px 44px' : isStory ? '58px 42px' : '44px',
            }}
          >
            {bg.isArtistic && <div className="card-grain-overlay pointer-events-none absolute inset-0" />}
            {/* Oversized editorial background glyph */}
            {styleConfig.showQuoteMarks && (
              <span
                className="pointer-events-none absolute -top-6 right-5 select-none font-serif text-[210px] leading-none opacity-[0.11]"
                style={{ color: styleConfig.textColor }}
              >
                ”
              </span>
            )}

            <div className="relative z-10 flex items-center justify-between border-b-2 pb-4" style={{ borderColor: styleConfig.textColor }}>
              <span className="text-[11px] font-bold uppercase tracking-[0.26em]" style={{ color: styleConfig.textColor }}>
                {styleConfig.showMoodBadge ? `${category.label}` : 'DAILY EDITION'}
              </span>
              {styleConfig.showDate && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em]" style={{ color: mutedTextColor }}>
                  {displayDate}
                </span>
              )}
            </div>

            <div className={`relative z-10 my-auto flex flex-col ${alignClass} py-6`}>
              <div
                className="mb-5 h-[4px] w-12"
                style={{ backgroundColor: styleConfig.accentColor }}
              />
              <p
                style={{
                  ...quoteTypographyStyle,
                  fontSize: `${Math.round(computedFontSize * 1.06)}px`,
                }}
                className="whitespace-pre-wrap break-words font-bold"
              >
                {quote.text}
              </p>
            </div>

            <div
              className="relative z-10 flex items-end justify-between border-t pt-4"
              style={{ borderColor: subtleLineColor }}
            >
              <div>
                {styleConfig.showAuthor && quote.author.trim() && (
                  <p className="text-[14px] font-bold uppercase tracking-[0.12em]" style={{ color: styleConfig.textColor }}>
                    {quote.author}
                  </p>
                )}
                {hasPersonalNote && (
                  <p className="mt-1 text-[11px] font-medium" style={{ color: mutedTextColor }}>
                    {personalText}
                  </p>
                )}
              </div>
              {styleConfig.showMoodBadge && (
                <span
                  className="shrink-0 rounded-sm px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em]"
                  style={{
                    backgroundColor: styleConfig.textColor,
                    color: bg.isDark ? '#18181B' : '#FAF8F4',
                  }}
                >
                  {mood.label}
                </span>
              )}
            </div>
          </div>
        );
      }

      case 'letterpress': {
        return (
          <div
            className="relative flex h-full w-full"
            style={{
              background: bg.cssBackground,
              padding: isWide ? '22px 26px' : isStory ? '36px 28px' : '28px',
            }}
          >
            {bg.isArtistic && <div className="card-grain-overlay pointer-events-none absolute inset-0" />}
            <div
              className="relative z-10 flex h-full w-full flex-col border p-[6px]"
              style={{ borderColor: withAlpha(styleConfig.textColor, 0.34) }}
            >
              <div
                className={`flex h-full w-full flex-col justify-between border ${
                  isWide ? 'px-10 py-6' : 'px-9 py-10'
                }`}
                style={{ borderColor: withAlpha(styleConfig.textColor, 0.22) }}
              >
                <div className="flex flex-col items-center gap-2 text-center">
                  {styleConfig.showMoodBadge && (
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.32em]"
                      style={{ color: styleConfig.accentColor }}
                    >
                      ✦ {category.label} · {mood.label} ✦
                    </span>
                  )}
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8" style={{ backgroundColor: subtleLineColor }} />
                    {styleConfig.showDate && (
                      <span className="text-[10px] italic" style={{ color: mutedTextColor, fontFamily: '"Cormorant Garamond", serif', fontSize: '13px' }}>
                        {displayDate}
                      </span>
                    )}
                    <span className="h-px w-8" style={{ backgroundColor: subtleLineColor }} />
                  </div>
                </div>

                <div className={`my-auto flex flex-col ${alignClass} py-4`}>
                  {styleConfig.showQuoteMarks && (
                    <span
                      className="mb-3 font-serif text-[40px] leading-[0.6]"
                      style={{ color: styleConfig.accentColor }}
                    >
                      “
                    </span>
                  )}
                  <p style={quoteTypographyStyle} className="whitespace-pre-wrap break-words">
                    {quote.text}
                  </p>
                  {styleConfig.showAuthor && quote.author.trim() && (
                    <p
                      className="mt-6 text-[13px] italic tracking-[0.06em]"
                      style={{
                        color: mutedTextColor,
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontSize: '17px',
                      }}
                    >
                      — {quote.author}
                    </p>
                  )}
                </div>

                <div className="flex flex-col items-center gap-1.5 text-center">
                  <div className="h-px w-12" style={{ backgroundColor: styleConfig.accentColor }} />
                  {hasPersonalNote ? (
                    <p className="text-[11px] font-medium tracking-[0.08em]" style={{ color: mutedTextColor }}>
                      {personalText}
                    </p>
                  ) : (
                    <p className="text-[9px] uppercase tracking-[0.3em]" style={{ color: mutedTextColor }}>
                      Quote of the Day
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      }

      case 'minimal': {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between"
            style={{
              background: bg.cssBackground,
              padding: isWide ? '34px 56px' : isStory ? '72px 46px' : '54px',
            }}
          >
            {bg.isArtistic && <div className="card-grain-overlay pointer-events-none absolute inset-0" />}
            <div className={`relative z-10 flex w-full ${styleConfig.textAlign === 'left' ? 'justify-start' : styleConfig.textAlign === 'right' ? 'justify-end' : 'justify-center'}`}>
              {styleConfig.showMoodBadge && (
                <span
                  className="text-[10px] font-medium uppercase tracking-[0.26em]"
                  style={{ color: mutedTextColor }}
                >
                  {mood.label}
                </span>
              )}
            </div>

            <div className={`relative z-10 my-auto flex flex-col ${alignClass} py-6`}>
              <p style={quoteTypographyStyle} className="whitespace-pre-wrap break-words font-normal">
                {styleConfig.showQuoteMarks ? `“${quote.text}”` : quote.text}
              </p>
              <span
                className="mt-7 h-[2px] w-8 rounded-full"
                style={{ backgroundColor: styleConfig.accentColor }}
              />
              {styleConfig.showAuthor && quote.author.trim() && (
                <p
                  className="mt-4 text-[12px] font-medium uppercase tracking-[0.18em]"
                  style={{ color: mutedTextColor }}
                >
                  {quote.author}
                </p>
              )}
            </div>

            <div className="relative z-10 flex w-full items-center justify-between text-[10px] uppercase tracking-[0.2em]" style={{ color: mutedTextColor }}>
              <span className="truncate pr-3">{hasPersonalNote ? personalText : ''}</span>
              {styleConfig.showDate && <span className="shrink-0">{displayDate}</span>}
            </div>
          </div>
        );
      }

      case 'editorial':
      default: {
        return (
          <div
            className="relative flex h-full w-full flex-col justify-between"
            style={{
              background: bg.cssBackground,
              padding: isWide ? '30px 44px' : isStory ? '58px 40px' : '44px',
            }}
          >
            {bg.isArtistic && <div className="card-grain-overlay pointer-events-none absolute inset-0" />}

            {/* Top Editorial Masthead */}
            <div className="relative z-10 flex items-center justify-between border-b pb-3.5" style={{ borderColor: subtleLineColor }}>
              <div className="flex items-center gap-2.5">
                <span
                  className="inline-block h-2 w-2 rounded-full"
                  style={{ backgroundColor: styleConfig.accentColor }}
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em]" style={{ color: styleConfig.textColor }}>
                  {styleConfig.showMoodBadge ? `${mood.label} · ${category.label}` : 'Quote of the Day'}
                </span>
              </div>
              {styleConfig.showDate && (
                <span className="text-[10px] font-medium uppercase tracking-[0.18em]" style={{ color: mutedTextColor }}>
                  {displayDate}
                </span>
              )}
            </div>

            {/* Center Quote Block */}
            <div className={`relative z-10 my-auto flex flex-col ${alignClass} py-6`}>
              {styleConfig.showQuoteMarks && (
                <span
                  className="mb-2 select-none font-serif text-[58px] leading-[0.65]"
                  style={{ color: styleConfig.accentColor }}
                >
                  “
                </span>
              )}
              <p style={quoteTypographyStyle} className="whitespace-pre-wrap break-words font-medium">
                {quote.text}
              </p>
              {styleConfig.showAuthor && quote.author.trim() && (
                <div className="mt-6 flex items-center gap-3">
                  <span className="h-px w-6" style={{ backgroundColor: styleConfig.accentColor }} />
                  <span
                    className="text-[13px] font-medium tracking-[0.06em]"
                    style={{
                      color: mutedTextColor,
                      fontFamily: font.italicAuthor ? font.family : '"Inter", sans-serif',
                      fontStyle: font.italicAuthor ? 'italic' : 'normal',
                      fontSize: font.italicAuthor ? '16px' : '12px',
                      textTransform: font.italicAuthor ? 'none' : 'uppercase',
                    }}
                  >
                    {quote.author}
                  </span>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="relative z-10 flex items-center justify-between border-t pt-3.5" style={{ borderColor: subtleLineColor }}>
              <span className="truncate pr-3 text-[11px] font-medium" style={{ color: mutedTextColor }}>
                {hasPersonalNote ? personalText : 'Crafted with AuraQuote'}
              </span>
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.22em]" style={{ color: styleConfig.accentColor }}>
                QOTD
              </span>
            </div>
          </div>
        );
      }
    }
  };

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden select-none ${className}`}
      style={{
        width: `${ratio.renderWidth}px`,
        height: `${ratio.renderHeight}px`,
        boxSizing: 'border-box',
      }}
    >
      {renderInnerContent()}
    </div>
  );
};
