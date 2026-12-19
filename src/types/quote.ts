export type PageView = 'home' | 'generator' | 'editor' | 'favourites';

export type MoodId =
  | 'happy'
  | 'sad'
  | 'motivated'
  | 'confident'
  | 'peaceful'
  | 'stressed';

export type CategoryId =
  | 'motivation'
  | 'love'
  | 'success'
  | 'life'
  | 'friendship'
  | 'happiness'
  | 'self-growth';

export type TemplateId =
  | 'editorial'
  | 'minimal'
  | 'polaroid'
  | 'glass'
  | 'poster'
  | 'letterpress';

export type FontId =
  | 'playfair'
  | 'cormorant'
  | 'dm-serif'
  | 'lora'
  | 'jakarta'
  | 'grotesk'
  | 'caveat'
  | 'mono';

export type AspectRatioId = 'square' | 'portrait' | 'story' | 'wide';

export type TextAlignOption = 'left' | 'center' | 'right';

export type BackgroundCategory = 'gradients' | 'solids' | 'artistic';

export interface MoodOption {
  id: MoodId;
  label: string;
  description: string;
  accent: string;
  bgTint: string;
  defaultThemeId: string;
}

export interface CategoryOption {
  id: CategoryId;
  label: string;
  description: string;
}

export interface FontOption {
  id: FontId;
  label: string;
  family: string;
  styleTag: string;
  sample: string;
  italicAuthor?: boolean;
}

export interface TemplateOption {
  id: TemplateId;
  label: string;
  description: string;
}

export interface BackgroundPreset {
  id: string;
  label: string;
  category: BackgroundCategory;
  cssBackground: string;
  defaultTextColor: string;
  defaultAccentColor: string;
  isDark: boolean;
  previewCss?: string;
}

export interface AspectRatioOption {
  id: AspectRatioId;
  label: string;
  ratioLabel: string;
  exportWidth: number;
  exportHeight: number;
  renderWidth: number;
  renderHeight: number;
}

export interface ThemeSuggestion {
  backgroundId: string;
  fontId: FontId;
  templateId: TemplateId;
  textColor?: string;
  reason: string;
}

export interface QuoteStyleConfig {
  templateId: TemplateId;
  backgroundId: string;
  customBgMode: 'preset' | 'solid' | 'gradient';
  customSolidColor: string;
  customGradientStart: string;
  customGradientEnd: string;
  customGradientAngle: number;
  fontId: FontId;
  fontSize: number; // px on canonical canvas width (540px base)
  textColor: string;
  accentColor: string;
  textAlign: TextAlignOption;
  lineHeight: number;
  letterSpacing: number;
  aspectRatio: AspectRatioId;
  showQuoteMarks: boolean;
  showAuthor: boolean;
  showDate: boolean;
  showMoodBadge: boolean;
  showPersonalNote: boolean;
}

export interface QuoteItem {
  id: string;
  text: string;
  author: string;
  mood: MoodId;
  category: CategoryId;
  personalName: string;
  customMessage: string;
  source: 'gemini' | 'curated' | 'custom' | 'daily';
  createdAt: string;
  themeSuggestion?: ThemeSuggestion;
}

export interface SavedQuoteCard {
  id: string;
  quote: QuoteItem;
  style: QuoteStyleConfig;
  savedAt: string;
}

export interface GeminiQuoteResponse {
  quote: string;
  author: string;
  suggestedBackgroundId?: string;
  suggestedFontId?: FontId;
  suggestedTemplateId?: TemplateId;
  themeReason?: string;
}

export interface GeneratorPreferences {
  mood: MoodId;
  category: CategoryId;
  personalName: string;
  customMessage: string;
}
