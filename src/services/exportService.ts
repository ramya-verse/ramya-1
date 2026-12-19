import { toBlob, toPng } from 'html-to-image';
import { getAspectRatioById } from '../data/options';
import type { QuoteItem, QuoteStyleConfig } from '../types/quote';

async function waitForFonts(): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }
}

export function buildCardFilename(quote: QuoteItem): string {
  const slug = quote.text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 5)
    .join('-');
  return `quote-card-${slug || 'daily'}.png`;
}

export async function renderCardToPngDataUrl(
  node: HTMLElement,
  style: QuoteStyleConfig,
): Promise<string> {
  await waitForFonts();
  const ratio = getAspectRatioById(style.aspectRatio);
  const pixelRatio = Math.max(2, ratio.exportWidth / ratio.renderWidth);

  const options = {
    cacheBust: true,
    pixelRatio,
    width: ratio.renderWidth,
    height: ratio.renderHeight,
    style: {
      transform: 'none',
      margin: '0',
    },
  };

  try {
    return await toPng(node, options);
  } catch {
    // Fallback if a cross-origin stylesheet blocks font rule inspection in strict browsers
    return await toPng(node, { ...options, skipFonts: true });
  }
}

export async function downloadCardAsPng(
  node: HTMLElement,
  quote: QuoteItem,
  style: QuoteStyleConfig,
): Promise<void> {
  const dataUrl = await renderCardToPngDataUrl(node, style);
  const link = document.createElement('a');
  link.download = buildCardFilename(quote);
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function renderCardToPngBlob(
  node: HTMLElement,
  style: QuoteStyleConfig,
): Promise<Blob | null> {
  await waitForFonts();
  const ratio = getAspectRatioById(style.aspectRatio);
  const pixelRatio = Math.max(2, ratio.exportWidth / ratio.renderWidth);

  const options = {
    cacheBust: true,
    pixelRatio,
    width: ratio.renderWidth,
    height: ratio.renderHeight,
    style: {
      transform: 'none',
      margin: '0',
    },
  };

  try {
    return await toBlob(node, options);
  } catch {
    return await toBlob(node, { ...options, skipFonts: true });
  }
}

export function formatQuoteForShare(quote: QuoteItem): string {
  const parts = [`“${quote.text}”`];
  if (quote.author.trim()) {
    parts.push(`— ${quote.author.trim()}`);
  }
  if (quote.personalName.trim()) {
    parts.push(`For ${quote.personalName.trim()}`);
  }
  return parts.join('\n');
}
