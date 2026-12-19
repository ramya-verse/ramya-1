import type { BackgroundPreset, CategoryId, FontId, MoodId, QuoteStyleConfig, TemplateId } from '../types/quote';

export const MOOD_OPTIONS = [
  {
    id: 'happy' as MoodId,
    label: 'Happy',
    description: 'Warm, sunlit, joyful energy',
    accent: '#D97706',
    bgTint: '#FEF3C7',
    defaultThemeId: 'dawn-peach',
  },
  {
    id: 'sad' as MoodId,
    label: 'Sad',
    description: 'Gentle comfort and quiet solace',
    accent: '#475569',
    bgTint: '#E2E8F0',
    defaultThemeId: 'coastal-mist',
  },
  {
    id: 'motivated' as MoodId,
    label: 'Motivated',
    description: 'Bold clarity and forward spark',
    accent: '#C2410C',
    bgTint: '#FFEDD5',
    defaultThemeId: 'terracotta-sun',
  },
  {
    id: 'confident' as MoodId,
    label: 'Confident',
    description: 'Grounded strength and poise',
    accent: '#1E293B',
    bgTint: '#F1F5F9',
    defaultThemeId: 'midnight-ink',
  },
  {
    id: 'peaceful' as MoodId,
    label: 'Peaceful',
    description: 'Soft stillness and calm breath',
    accent: '#3F6212',
    bgTint: '#ECFCCB',
    defaultThemeId: 'matcha-cream',
  },
  {
    id: 'stressed' as MoodId,
    label: 'Stressed',
    description: 'Unwinding focus and reassurance',
    accent: '#6D28D9',
    bgTint: '#EDE9FE',
    defaultThemeId: 'lavender-fog',
  },
];

export const CATEGORY_OPTIONS = [
  { id: 'motivation' as CategoryId, label: 'Motivation', description: 'Momentum and purpose' },
  { id: 'love' as CategoryId, label: 'Love', description: 'Tenderness and connection' },
  { id: 'success' as CategoryId, label: 'Success', description: 'Craft and perseverance' },
  { id: 'life' as CategoryId, label: 'Life', description: 'Perspective and wonder' },
  { id: 'friendship' as CategoryId, label: 'Friendship', description: 'Loyalty and shared joy' },
  { id: 'happiness' as CategoryId, label: 'Happiness', description: 'Gratitude and light' },
  { id: 'self-growth' as CategoryId, label: 'Self-Growth', description: 'Becoming and resilience' },
];

export const FONT_OPTIONS: {
  id: FontId;
  label: string;
  family: string;
  styleTag: string;
  sample: string;
  italicAuthor?: boolean;
}[] = [
  {
    id: 'playfair',
    label: 'Playfair Display',
    family: '"Playfair Display", Georgia, serif',
    styleTag: 'Editorial Serif',
    sample: 'Graceful & timeless',
    italicAuthor: true,
  },
  {
    id: 'cormorant',
    label: 'Cormorant Garamond',
    family: '"Cormorant Garamond", Georgia, serif',
    styleTag: 'Literary Serif',
    sample: 'Delicate & poetic',
    italicAuthor: true,
  },
  {
    id: 'dm-serif',
    label: 'DM Serif Display',
    family: '"DM Serif Display", Georgia, serif',
    styleTag: 'Magazine Serif',
    sample: 'Bold & classic',
  },
  {
    id: 'lora',
    label: 'Lora',
    family: '"Lora", Georgia, serif',
    styleTag: 'Warm Serif',
    sample: 'Balanced & calm',
    italicAuthor: true,
  },
  {
    id: 'jakarta',
    label: 'Plus Jakarta Sans',
    family: '"Plus Jakarta Sans", "Inter", sans-serif',
    styleTag: 'Modern Sans',
    sample: 'Clean & inviting',
  },
  {
    id: 'grotesk',
    label: 'Space Grotesk',
    family: '"Space Grotesk", "Inter", sans-serif',
    styleTag: 'Contemporary',
    sample: 'Sharp & expressive',
  },
  {
    id: 'caveat',
    label: 'Caveat',
    family: '"Caveat", cursive',
    styleTag: 'Handwritten',
    sample: 'Personal & warm',
  },
  {
    id: 'mono',
    label: 'JetBrains Mono',
    family: '"JetBrains Mono", ui-monospace, monospace',
    styleTag: 'Typewriter',
    sample: 'Crisp & deliberate',
  },
];

export const TEMPLATE_OPTIONS: {
  id: TemplateId;
  label: string;
  description: string;
}[] = [
  { id: 'editorial', label: 'Editorial', description: 'Issue header, serif mark & crisp rule' },
  { id: 'minimal', label: 'Minimal', description: 'Gallery whitespace & calm alignment' },
  { id: 'polaroid', label: 'Polaroid', description: 'Matte white frame & print caption' },
  { id: 'glass', label: 'Glass', description: 'Frosted floating panel over gradient' },
  { id: 'poster', label: 'Poster', description: 'Bold magazine quote & meta bar' },
  { id: 'letterpress', label: 'Letterpress', description: 'Double-ruled classic stationery' },
];

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  // Gradients
  {
    id: 'dawn-peach',
    label: 'Dawn Peach',
    category: 'gradients',
    cssBackground: 'linear-gradient(140deg, #FDE8D7 0%, #F9C6B8 48%, #F4D8C7 100%)',
    defaultTextColor: '#3B1D14',
    defaultAccentColor: '#B45309',
    isDark: false,
  },
  {
    id: 'matcha-cream',
    label: 'Matcha Cream',
    category: 'gradients',
    cssBackground: 'linear-gradient(155deg, #EEF3E2 0%, #CFE0BE 55%, #B2CCA1 100%)',
    defaultTextColor: '#1E2F1A',
    defaultAccentColor: '#3F6212',
    isDark: false,
  },
  {
    id: 'coastal-mist',
    label: 'Coastal Mist',
    category: 'gradients',
    cssBackground: 'linear-gradient(160deg, #E2EBF2 0%, #BDD1DF 52%, #8EAEC2 100%)',
    defaultTextColor: '#162736',
    defaultAccentColor: '#1E4E6E',
    isDark: false,
  },
  {
    id: 'terracotta-sun',
    label: 'Terracotta Sun',
    category: 'gradients',
    cssBackground: 'linear-gradient(145deg, #D96B43 0%, #A9442A 55%, #6B281B 100%)',
    defaultTextColor: '#FFF7F1',
    defaultAccentColor: '#FDE68A',
    isDark: true,
  },
  {
    id: 'midnight-ink',
    label: 'Midnight Ink',
    category: 'gradients',
    cssBackground: 'linear-gradient(150deg, #0F172A 0%, #1E293B 55%, #334155 100%)',
    defaultTextColor: '#F8FAFC',
    defaultAccentColor: '#F59E0B',
    isDark: true,
  },
  {
    id: 'lavender-fog',
    label: 'Lavender Fog',
    category: 'gradients',
    cssBackground: 'linear-gradient(145deg, #F3EEFA 0%, #DCD1F0 52%, #BFAFE0 100%)',
    defaultTextColor: '#291D3E',
    defaultAccentColor: '#6D28D9',
    isDark: false,
  },
  {
    id: 'golden-hour',
    label: 'Golden Hour',
    category: 'gradients',
    cssBackground: 'linear-gradient(140deg, #FEF3C7 0%, #FCD34D 45%, #EA580C 100%)',
    defaultTextColor: '#3A1905',
    defaultAccentColor: '#7C2D12',
    isDark: false,
  },
  {
    id: 'forest-canopy',
    label: 'Forest Canopy',
    category: 'gradients',
    cssBackground: 'linear-gradient(155deg, #132A1F 0%, #1E4432 52%, #2F5D46 100%)',
    defaultTextColor: '#ECF7EE',
    defaultAccentColor: '#D4E09B',
    isDark: true,
  },
  {
    id: 'rosewater',
    label: 'Rosewater',
    category: 'gradients',
    cssBackground: 'linear-gradient(150deg, #FDF2F4 0%, #F6CED6 55%, #E7A9B8 100%)',
    defaultTextColor: '#3E1A26',
    defaultAccentColor: '#9D174D',
    isDark: false,
  },
  {
    id: 'velvet-dusk',
    label: 'Velvet Dusk',
    category: 'gradients',
    cssBackground: 'linear-gradient(140deg, #2B193D 0%, #56284F 52%, #B55464 100%)',
    defaultTextColor: '#FFF5F6',
    defaultAccentColor: '#FDE68A',
    isDark: true,
  },

  // Solids
  {
    id: 'warm-parchment',
    label: 'Warm Parchment',
    category: 'solids',
    cssBackground: '#F4EFE6',
    defaultTextColor: '#1C1917',
    defaultAccentColor: '#9A3412',
    isDark: false,
  },
  {
    id: 'pure-ivory',
    label: 'Pure Ivory',
    category: 'solids',
    cssBackground: '#FCFBF8',
    defaultTextColor: '#18181B',
    defaultAccentColor: '#B45309',
    isDark: false,
  },
  {
    id: 'charcoal-slate',
    label: 'Charcoal Slate',
    category: 'solids',
    cssBackground: '#1C1B1A',
    defaultTextColor: '#F5F2EB',
    defaultAccentColor: '#E5A952',
    isDark: true,
  },
  {
    id: 'sage-linen',
    label: 'Sage Linen',
    category: 'solids',
    cssBackground: '#DCE4D7',
    defaultTextColor: '#1E2A1E',
    defaultAccentColor: '#3F6212',
    isDark: false,
  },
  {
    id: 'dusty-rose',
    label: 'Dusty Rose',
    category: 'solids',
    cssBackground: '#EBD3CE',
    defaultTextColor: '#3B1E1A',
    defaultAccentColor: '#9F3A32',
    isDark: false,
  },
  {
    id: 'deep-espresso',
    label: 'Deep Espresso',
    category: 'solids',
    cssBackground: '#261C17',
    defaultTextColor: '#F7EDE2',
    defaultAccentColor: '#DDA15E',
    isDark: true,
  },

  // Artistic mesh / layered radial gradients
  {
    id: 'aurora-soft',
    label: 'Aurora Soft',
    category: 'artistic',
    cssBackground:
      'radial-gradient(at 15% 20%, #FDE68A 0px, transparent 55%), radial-gradient(at 88% 18%, #FBCFE8 0px, transparent 50%), radial-gradient(at 80% 85%, #BFDBFE 0px, transparent 55%), radial-gradient(at 18% 82%, #D9F99D 0px, transparent 50%), #FFFBF5',
    defaultTextColor: '#1F2937',
    defaultAccentColor: '#B45309',
    isDark: false,
  },
  {
    id: 'desert-dunes',
    label: 'Desert Dunes',
    category: 'artistic',
    cssBackground:
      'radial-gradient(circle at 20% 25%, #F6D6B0 0%, transparent 52%), radial-gradient(circle at 82% 78%, #C97A57 0%, transparent 54%), linear-gradient(135deg, #EAD1BA 0%, #DFB496 55%, #B86B4B 100%)',
    defaultTextColor: '#2E1810',
    defaultAccentColor: '#7C2D12',
    isDark: false,
  },
  {
    id: 'botanical-glow',
    label: 'Botanical Glow',
    category: 'artistic',
    cssBackground:
      'radial-gradient(at 10% 10%, #A7C4A0 0px, transparent 52%), radial-gradient(at 92% 20%, #F3E8C8 0px, transparent 48%), radial-gradient(at 70% 90%, #607E5F 0px, transparent 55%), #263A29',
    defaultTextColor: '#F6F4EC',
    defaultAccentColor: '#E8D5A3',
    isDark: true,
  },
  {
    id: 'starlit-velvet',
    label: 'Starlit Velvet',
    category: 'artistic',
    cssBackground:
      'radial-gradient(at 22% 18%, #4F46E5 0px, transparent 48%), radial-gradient(at 84% 25%, #9D4E6C 0px, transparent 45%), radial-gradient(at 50% 92%, #0F172A 0px, transparent 60%), #111827',
    defaultTextColor: '#F8FAFC',
    defaultAccentColor: '#FCD34D',
    isDark: true,
  },
];

export const ASPECT_RATIO_OPTIONS = [
  {
    id: 'square' as const,
    label: 'Square',
    ratioLabel: '1:1',
    exportWidth: 1080,
    exportHeight: 1080,
    renderWidth: 540,
    renderHeight: 540,
  },
  {
    id: 'portrait' as const,
    label: 'Portrait',
    ratioLabel: '4:5',
    exportWidth: 1080,
    exportHeight: 1350,
    renderWidth: 540,
    renderHeight: 675,
  },
  {
    id: 'story' as const,
    label: 'Story',
    ratioLabel: '9:16',
    exportWidth: 1080,
    exportHeight: 1920,
    renderWidth: 480,
    renderHeight: 853,
  },
  {
    id: 'wide' as const,
    label: 'Wide',
    ratioLabel: '16:9',
    exportWidth: 1280,
    exportHeight: 720,
    renderWidth: 640,
    renderHeight: 360,
  },
];

export const QUICK_TEXT_SWATCHES = [
  '#1C1917',
  '#3B1D14',
  '#162736',
  '#1E2F1A',
  '#291D3E',
  '#FFFFFF',
  '#F8F5F0',
  '#FEF3C7',
  '#D97706',
  '#B45309',
];

export const DEFAULT_STYLE: QuoteStyleConfig = {
  templateId: 'editorial',
  backgroundId: 'warm-parchment',
  customBgMode: 'preset',
  customSolidColor: '#F4EFE6',
  customGradientStart: '#FDE8D7',
  customGradientEnd: '#E7A9B8',
  customGradientAngle: 135,
  fontId: 'playfair',
  fontSize: 30,
  textColor: '#1C1917',
  accentColor: '#9A3412',
  textAlign: 'center',
  lineHeight: 1.4,
  letterSpacing: 0,
  aspectRatio: 'square',
  showQuoteMarks: true,
  showAuthor: true,
  showDate: true,
  showMoodBadge: true,
  showPersonalNote: true,
};

export function getBackgroundById(id: string): BackgroundPreset {
  return BACKGROUND_PRESETS.find((b) => b.id === id) ?? BACKGROUND_PRESETS[0];
}

export function getFontById(id: FontId) {
  return FONT_OPTIONS.find((f) => f.id === id) ?? FONT_OPTIONS[0];
}

export function getMoodById(id: MoodId) {
  return MOOD_OPTIONS.find((m) => m.id === id) ?? MOOD_OPTIONS[0];
}

export function getCategoryById(id: CategoryId) {
  return CATEGORY_OPTIONS.find((c) => c.id === id) ?? CATEGORY_OPTIONS[0];
}

export function getAspectRatioById(id: QuoteStyleConfig['aspectRatio']) {
  return ASPECT_RATIO_OPTIONS.find((r) => r.id === id) ?? ASPECT_RATIO_OPTIONS[0];
}
