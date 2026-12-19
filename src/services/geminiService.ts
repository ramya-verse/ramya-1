import { CURATED_QUOTES } from '../data/fallbackQuotes';
import { BACKGROUND_PRESETS, FONT_OPTIONS, TEMPLATE_OPTIONS, getCategoryById, getMoodById } from '../data/options';
import type {
  CategoryId,
  FontId,
  GeminiQuoteResponse,
  MoodId,
  QuoteItem,
  TemplateId,
  ThemeSuggestion,
} from '../types/quote';
import { getTodayKey, hashDateToIndex } from '../utils/date';
import { suggestThemeForQuote } from '../utils/themeMatcher';
import {
  getConfiguredGeminiModel,
  getEffectiveGeminiApiKey,
  loadDailyQuoteCache,
  saveDailyQuoteCache,
} from './storageService';

export interface GenerateQuoteParams {
  mood: MoodId;
  category: CategoryId;
  personalName?: string;
  customMessage?: string;
  avoidTexts?: string[];
}

export interface GenerateQuoteResult {
  quote: QuoteItem;
  usedFallback: boolean;
  notice?: string;
}

function createId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function extractJsonObject(rawText: string): string | null {
  const trimmed = rawText.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenceMatch ? fenceMatch[1].trim() : trimmed;
  const start = candidate.indexOf('{');
  const end = candidate.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  return candidate.slice(start, end + 1);
}

function normalizeThemeSuggestion(
  raw: GeminiQuoteResponse,
  quoteText: string,
  mood: MoodId,
  category: CategoryId,
): ThemeSuggestion {
  const fallback = suggestThemeForQuote(quoteText, mood, category);
  const backgroundId =
    raw.suggestedBackgroundId && BACKGROUND_PRESETS.some((b) => b.id === raw.suggestedBackgroundId)
      ? raw.suggestedBackgroundId
      : fallback.backgroundId;
  const fontId: FontId =
    raw.suggestedFontId && FONT_OPTIONS.some((f) => f.id === raw.suggestedFontId)
      ? raw.suggestedFontId
      : fallback.fontId;
  const templateId: TemplateId =
    raw.suggestedTemplateId && TEMPLATE_OPTIONS.some((t) => t.id === raw.suggestedTemplateId)
      ? raw.suggestedTemplateId
      : fallback.templateId;
  const bg = BACKGROUND_PRESETS.find((b) => b.id === backgroundId);

  return {
    backgroundId,
    fontId,
    templateId,
    textColor: bg?.defaultTextColor,
    reason: raw.themeReason?.trim() || fallback.reason,
  };
}

async function callGeminiJson(prompt: string, apiKey: string): Promise<string> {
  const model = getConfiguredGeminiModel();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.95,
        topP: 0.92,
        responseMimeType: 'application/json',
      },
    }),
  });

  if (!response.ok) {
    let errorDetail = `Gemini API returned HTTP ${response.status}.`;
    try {
      const errJson = (await response.json()) as { error?: { message?: string } };
      if (errJson?.error?.message) {
        errorDetail = errJson.error.message;
      }
    } catch {
      // keep default HTTP status message
    }
    throw new Error(errorDetail);
  }

  const data = (await response.json()) as {
    candidates?: Array<{
      content?: {
        parts?: Array<{ text?: string }>;
      };
    }>;
  };

  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) {
    throw new Error('Gemini returned an empty response. Please try again.');
  }
  return text;
}

export function pickCuratedQuote(
  mood: MoodId,
  category: CategoryId,
  avoidTexts: string[] = [],
): (typeof CURATED_QUOTES)[number] {
  const avoidSet = new Set(avoidTexts.map((t) => t.trim().toLowerCase()));
  const exactPool = CURATED_QUOTES.filter(
    (q) => q.mood === mood && q.category === category && !avoidSet.has(q.text.toLowerCase()),
  );
  if (exactPool.length > 0) {
    return exactPool[Math.floor(Math.random() * exactPool.length)];
  }
  const moodPool = CURATED_QUOTES.filter(
    (q) => q.mood === mood && !avoidSet.has(q.text.toLowerCase()),
  );
  if (moodPool.length > 0) {
    return moodPool[Math.floor(Math.random() * moodPool.length)];
  }
  const categoryPool = CURATED_QUOTES.filter(
    (q) => q.category === category && !avoidSet.has(q.text.toLowerCase()),
  );
  if (categoryPool.length > 0) {
    return categoryPool[Math.floor(Math.random() * categoryPool.length)];
  }
  const anyRemaining = CURATED_QUOTES.filter((q) => !avoidSet.has(q.text.toLowerCase()));
  const source = anyRemaining.length > 0 ? anyRemaining : CURATED_QUOTES;
  return source[Math.floor(Math.random() * source.length)];
}

export async function generateQuoteWithAI(params: GenerateQuoteParams): Promise<GenerateQuoteResult> {
  const { mood, category, personalName = '', customMessage = '', avoidTexts = [] } = params;
  const moodInfo = getMoodById(mood);
  const categoryInfo = getCategoryById(category);
  const apiKey = getEffectiveGeminiApiKey();

  if (!apiKey) {
    const picked = pickCuratedQuote(mood, category, avoidTexts);
    const themeSuggestion = suggestThemeForQuote(picked.text, mood, category);
    return {
      quote: {
        id: createId('curated'),
        text: picked.text,
        author: picked.author,
        mood,
        category,
        personalName: personalName.trim(),
        customMessage: customMessage.trim(),
        source: 'curated',
        createdAt: new Date().toISOString(),
        themeSuggestion,
      },
      usedFallback: true,
      notice:
        'Using curated studio quotes. Add a Gemini API key in AI Settings (or .env) for fresh live AI quotes.',
    };
  }

  const bgIds = BACKGROUND_PRESETS.map((b) => `${b.id} (${b.label})`).join(', ');
  const fontIds = FONT_OPTIONS.map((f) => f.id).join(', ');
  const templateIds = TEMPLATE_OPTIONS.map((t) => t.id).join(', ');
  const avoidBlock =
    avoidTexts.length > 0
      ? `\nAvoid repeating or closely paraphrasing these quotes:\n${avoidTexts
          .slice(-5)
          .map((t) => `- "${t}"`)
          .join('\n')}`
      : '';
  const personalContext = personalName.trim()
    ? `\nThe quote is being crafted for someone named "${personalName.trim()}"—keep the quote universal and timeless without forcing their name inside it unless natural.`
    : '';
  const customContext = customMessage.trim()
    ? `\nAdditional personal context from the user: "${customMessage.trim()}".`
    : '';

  const prompt = `You are a poetic literary editor creating a single original, deeply meaningful Quote of the Day.
Mood: ${moodInfo.label} (${moodInfo.description})
Category: ${categoryInfo.label} (${categoryInfo.description})${personalContext}${customContext}${avoidBlock}

Requirements:
- Write one unique, memorable quote (14 to 34 words). Avoid clichés like "believe in yourself" or "sky is the limit".
- Provide a refined attribution label for "author" (e.g. "AuraQuote Original" or a short poetic persona such as "Original Reflection"). Do NOT falsely attribute your original text to a real historical celebrity.
- Suggest the best visual card pairing from the exact IDs below:
  - suggestedBackgroundId from: ${bgIds}
  - suggestedFontId from: ${fontIds}
  - suggestedTemplateId from: ${templateIds}
- Include a concise 1-sentence "themeReason" explaining why that theme fits the quote.

Respond strictly as a JSON object with keys:
"quote", "author", "suggestedBackgroundId", "suggestedFontId", "suggestedTemplateId", "themeReason".`;

  try {
    const raw = await callGeminiJson(prompt, apiKey);
    const jsonStr = extractJsonObject(raw);
    if (!jsonStr) {
      throw new Error('Could not parse structured quote from Gemini.');
    }
    const parsed = JSON.parse(jsonStr) as GeminiQuoteResponse;
    const cleanQuote = parsed.quote?.replace(/^["“]|["”]$/g, '').trim();
    if (!cleanQuote) {
      throw new Error('Gemini returned an empty quote text.');
    }
    const author = parsed.author?.trim() || 'AuraQuote Original';
    const themeSuggestion = normalizeThemeSuggestion(parsed, cleanQuote, mood, category);

    return {
      quote: {
        id: createId('gemini'),
        text: cleanQuote,
        author,
        mood,
        category,
        personalName: personalName.trim(),
        customMessage: customMessage.trim(),
        source: 'gemini',
        createdAt: new Date().toISOString(),
        themeSuggestion,
      },
      usedFallback: false,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unable to reach Gemini API.';
    const picked = pickCuratedQuote(mood, category, avoidTexts);
    const themeSuggestion = suggestThemeForQuote(picked.text, mood, category);
    return {
      quote: {
        id: createId('curated'),
        text: picked.text,
        author: picked.author,
        mood,
        category,
        personalName: personalName.trim(),
        customMessage: customMessage.trim(),
        source: 'curated',
        createdAt: new Date().toISOString(),
        themeSuggestion,
      },
      usedFallback: true,
      notice: `Live Gemini generation failed (${message}). Showing a curated quote instead.`,
    };
  }
}

export async function suggestThemeWithAI(
  quoteText: string,
  mood: MoodId,
  category: CategoryId,
  variantOffset = 0,
): Promise<{ suggestion: ThemeSuggestion; usedAI: boolean }> {
  const apiKey = getEffectiveGeminiApiKey();
  if (!apiKey || !quoteText.trim()) {
    return {
      suggestion: suggestThemeForQuote(quoteText, mood, category, variantOffset),
      usedAI: false,
    };
  }

  const bgIds = BACKGROUND_PRESETS.map((b) => `${b.id} (${b.label}, ${b.isDark ? 'dark' : 'light'})`).join(
    ', ',
  );
  const fontIds = FONT_OPTIONS.map((f) => `${f.id} (${f.styleTag})`).join(', ');
  const templateIds = TEMPLATE_OPTIONS.map((t) => `${t.id} (${t.description})`).join(', ');

  const prompt = `You are a visual art director designing a quote card.
Quote: "${quoteText.trim()}"
Mood: ${mood}, Category: ${category}
Choose a fresh aesthetic pairing (creative variation #${variantOffset + 1}) using ONLY these exact IDs:
- suggestedBackgroundId: ${bgIds}
- suggestedFontId: ${fontIds}
- suggestedTemplateId: ${templateIds}

Respond strictly as JSON with keys:
"suggestedBackgroundId", "suggestedFontId", "suggestedTemplateId", "themeReason" (1 crisp sentence).`;

  try {
    const raw = await callGeminiJson(prompt, apiKey);
    const jsonStr = extractJsonObject(raw);
    if (!jsonStr) throw new Error('Invalid JSON');
    const parsed = JSON.parse(jsonStr) as GeminiQuoteResponse;
    return {
      suggestion: normalizeThemeSuggestion(parsed, quoteText, mood, category),
      usedAI: true,
    };
  } catch {
    return {
      suggestion: suggestThemeForQuote(quoteText, mood, category, variantOffset),
      usedAI: false,
    };
  }
}

export function getDailyQuote(): QuoteItem {
  const todayKey = getTodayKey();
  const cached = loadDailyQuoteCache();
  if (cached && cached.dateKey === todayKey && cached.quote?.text) {
    return cached.quote;
  }
  const index = hashDateToIndex(todayKey, CURATED_QUOTES.length);
  const entry = CURATED_QUOTES[index];
  const quote: QuoteItem = {
    id: `daily-${todayKey}`,
    text: entry.text,
    author: entry.author,
    mood: entry.mood,
    category: entry.category,
    personalName: '',
    customMessage: '',
    source: 'daily',
    createdAt: new Date().toISOString(),
    themeSuggestion: suggestThemeForQuote(entry.text, entry.mood, entry.category),
  };
  saveDailyQuoteCache({ dateKey: todayKey, quote });
  return quote;
}

export function createCustomQuote(
  text: string,
  author: string,
  mood: MoodId,
  category: CategoryId,
  personalName: string,
  customMessage: string,
): QuoteItem {
  const cleanText = text.trim();
  return {
    id: createId('custom'),
    text: cleanText,
    author: author.trim() || 'Personal Note',
    mood,
    category,
    personalName: personalName.trim(),
    customMessage: customMessage.trim(),
    source: 'custom',
    createdAt: new Date().toISOString(),
    themeSuggestion: suggestThemeForQuote(cleanText, mood, category),
  };
}

export async function testGeminiConnection(apiKey: string): Promise<{ ok: boolean; message: string }> {
  const trimmed = apiKey.trim();
  if (!trimmed) {
    return { ok: false, message: 'Please enter a Gemini API key first.' };
  }
  try {
    const text = await callGeminiJson(
      'Reply strictly as JSON: {"status": "ok"}',
      trimmed,
    );
    if (text) {
      return { ok: true, message: 'Connected successfully to Gemini API!' };
    }
    return { ok: false, message: 'Unexpected empty response from Gemini.' };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : 'Failed to connect to Gemini API.',
    };
  }
}
