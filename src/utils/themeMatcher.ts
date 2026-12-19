import {
  BACKGROUND_PRESETS,
  FONT_OPTIONS,
  TEMPLATE_OPTIONS,
  getBackgroundById,
} from '../data/options';
import type { CategoryId, FontId, MoodId, QuoteStyleConfig, TemplateId, ThemeSuggestion } from '../types/quote';

const MOOD_THEME_POOL: Record<
  MoodId,
  { backgrounds: string[]; fonts: FontId[]; templates: TemplateId[]; reason: string }
> = {
  happy: {
    backgrounds: ['dawn-peach', 'golden-hour', 'aurora-soft', 'rosewater'],
    fonts: ['playfair', 'caveat', 'jakarta'],
    templates: ['polaroid', 'editorial', 'glass'],
    reason: 'Warm sunlit hues and expressive lettering amplify joyful energy.',
  },
  sad: {
    backgrounds: ['coastal-mist', 'lavender-fog', 'warm-parchment', 'dusty-rose'],
    fonts: ['cormorant', 'lora', 'playfair'],
    templates: ['minimal', 'letterpress', 'editorial'],
    reason: 'Soft muted tones and literary serifs offer quiet warmth and calm.',
  },
  motivated: {
    backgrounds: ['terracotta-sun', 'midnight-ink', 'golden-hour', 'desert-dunes'],
    fonts: ['dm-serif', 'grotesk', 'jakarta'],
    templates: ['poster', 'editorial', 'glass'],
    reason: 'High-contrast warmth and bold typography create forward momentum.',
  },
  confident: {
    backgrounds: ['midnight-ink', 'charcoal-slate', 'deep-espresso', 'velvet-dusk'],
    fonts: ['dm-serif', 'grotesk', 'playfair'],
    templates: ['poster', 'minimal', 'editorial'],
    reason: 'Deep editorial grounds and poised type let strong words command focus.',
  },
  peaceful: {
    backgrounds: ['matcha-cream', 'sage-linen', 'forest-canopy', 'botanical-glow'],
    fonts: ['cormorant', 'lora', 'playfair'],
    templates: ['minimal', 'letterpress', 'polaroid'],
    reason: 'Botanical calm and balanced whitespace echo unhurried stillness.',
  },
  stressed: {
    backgrounds: ['lavender-fog', 'coastal-mist', 'pure-ivory', 'matcha-cream'],
    fonts: ['lora', 'jakarta', 'cormorant'],
    templates: ['minimal', 'glass', 'letterpress'],
    reason: 'Airy low-stress colors and gentle curves help the eye unwind.',
  },
};

export function suggestThemeForQuote(
  quoteText: string,
  mood: MoodId,
  category: CategoryId,
  variantOffset = 0,
): ThemeSuggestion {
  const lower = quoteText.toLowerCase();
  const basePool = MOOD_THEME_POOL[mood] ?? MOOD_THEME_POOL.peaceful;

  let backgroundId = basePool.backgrounds[variantOffset % basePool.backgrounds.length];
  let fontId = basePool.fonts[variantOffset % basePool.fonts.length];
  let templateId = basePool.templates[variantOffset % basePool.templates.length];
  let reason = basePool.reason;

  // Lightweight keyword overrides for smarter contextual suggestions
  if (/night|star|dark|moon|sky|shadow|midnight/.test(lower)) {
    backgroundId = variantOffset % 2 === 0 ? 'starlit-velvet' : 'midnight-ink';
    templateId = 'glass';
    reason = 'Nocturnal imagery pairs beautifully with a luminous dark velvet palette.';
  } else if (/love|heart|warm|tenderness|kiss|adore/.test(lower) || category === 'love') {
    backgroundId = variantOffset % 2 === 0 ? 'rosewater' : 'dusty-rose';
    fontId = variantOffset % 2 === 0 ? 'cormorant' : 'playfair';
    templateId = variantOffset % 2 === 0 ? 'letterpress' : 'polaroid';
    reason = 'Romantic rose tones and poetic serif lettering highlight heartfelt words.';
  } else if (/forest|grow|root|bloom|soil|nature|garden|leaf/.test(lower)) {
    backgroundId = variantOffset % 2 === 0 ? 'botanical-glow' : 'forest-canopy';
    fontId = 'lora';
    reason = 'Organic greens and warm serif curves mirror natural growth and patience.';
  } else if (/sun|light|morning|gold|fire|dawn|spark/.test(lower)) {
    backgroundId = variantOffset % 2 === 0 ? 'golden-hour' : 'dawn-peach';
    fontId = 'dm-serif';
    reason = 'Golden warmth elevates radiant imagery of mornings and fresh starts.';
  } else if (/ocean|rain|water|sea|breeze|calm|breath/.test(lower)) {
    backgroundId = variantOffset % 2 === 0 ? 'coastal-mist' : 'aurora-soft';
    fontId = 'lora';
    templateId = 'glass';
    reason = 'Cool misty blues and frosted glass evoke effortless calm and clarity.';
  } else if (category === 'friendship' && variantOffset === 0) {
    backgroundId = 'aurora-soft';
    fontId = 'caveat';
    templateId = 'polaroid';
    reason = 'Playful aurora hues and a handwritten script feel like a treasured keepsake.';
  } else if (category === 'success' && variantOffset === 0) {
    backgroundId = 'midnight-ink';
    fontId = 'dm-serif';
    templateId = 'poster';
    reason = 'Crisp editorial contrast gives ambition and discipline a timeless presence.';
  }

  // Validate against known catalogs
  const validBg = BACKGROUND_PRESETS.some((b) => b.id === backgroundId)
    ? backgroundId
    : basePool.backgrounds[0];
  const validFont = FONT_OPTIONS.some((f) => f.id === fontId) ? fontId : 'playfair';
  const validTemplate = TEMPLATE_OPTIONS.some((t) => t.id === templateId) ? templateId : 'editorial';

  return {
    backgroundId: validBg,
    fontId: validFont,
    templateId: validTemplate,
    textColor: getBackgroundById(validBg).defaultTextColor,
    reason,
  };
}

export function applyThemeSuggestionToStyle(
  current: QuoteStyleConfig,
  suggestion: ThemeSuggestion,
): QuoteStyleConfig {
  const bg = getBackgroundById(suggestion.backgroundId);
  return {
    ...current,
    customBgMode: 'preset',
    backgroundId: bg.id,
    fontId: suggestion.fontId,
    templateId: suggestion.templateId,
    textColor: suggestion.textColor ?? bg.defaultTextColor,
    accentColor: bg.defaultAccentColor,
  };
}
