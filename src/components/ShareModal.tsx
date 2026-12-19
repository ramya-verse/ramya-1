import React, { useState } from 'react';
import { Check, Copy, Image as ImageIcon, Loader2, Share2, X } from 'lucide-react';
import {
  buildCardFilename,
  formatQuoteForShare,
  renderCardToPngBlob,
} from '../services/exportService';
import type { QuoteItem, QuoteStyleConfig } from '../types/quote';

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  quote: QuoteItem;
  styleConfig: QuoteStyleConfig;
  getExportNode: () => HTMLElement | null;
  onNotify: (text: string, tone?: 'success' | 'info' | 'error') => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  open,
  onClose,
  quote,
  styleConfig,
  getExportNode,
  onNotify,
}) => {
  const [copiedText, setCopiedText] = useState(false);
  const [copyingImage, setCopyingImage] = useState(false);
  const [sharingNative, setSharingNative] = useState(false);

  if (!open) return null;

  const shareText = formatQuoteForShare(quote);
  const encodedText = encodeURIComponent(shareText);

  const handleCopyText = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedText(true);
      onNotify('Quote copied to clipboard.');
      window.setTimeout(() => setCopiedText(false), 1800);
    } catch {
      onNotify('Could not copy quote automatically. Please copy from the preview box.', 'error');
    }
  };

  const handleCopyImage = async () => {
    const node = getExportNode();
    if (!node) return;
    setCopyingImage(true);
    try {
      const blob = await renderCardToPngBlob(node, styleConfig);
      if (!blob) throw new Error('Image creation failed.');
      if ('ClipboardItem' in window && navigator.clipboard?.write) {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        onNotify('Quote card PNG copied to clipboard!');
      } else {
        onNotify('Clipboard image copy is not supported by this browser. Try Download PNG instead.', 'info');
      }
    } catch {
      onNotify('Unable to copy PNG image in this browser. Please use Download PNG.', 'error');
    } finally {
      setCopyingImage(false);
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) {
      onNotify('Native share is unavailable here — use Copy or the quick links below.', 'info');
      return;
    }
    setSharingNative(true);
    try {
      const node = getExportNode();
      if (node && navigator.canShare) {
        const blob = await renderCardToPngBlob(node, styleConfig);
        if (blob) {
          const file = new File([blob], buildCardFilename(quote), { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: 'Quote of the Day',
              text: shareText,
              files: [file],
            });
            setSharingNative(false);
            onClose();
            return;
          }
        }
      }
      await navigator.share({ title: 'Quote of the Day', text: shareText });
      onClose();
    } catch (err) {
      if ((err as Error)?.name !== 'AbortError') {
        onNotify('Share could not be completed. Try copying text or downloading PNG.', 'info');
      }
    } finally {
      setSharingNative(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
    >
      <div className="w-full max-w-md animate-fade-up rounded-3xl border border-[#E8E2D9] bg-[#FAF8F4] p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div>
            <h2 id="share-modal-title" className="text-lg font-semibold text-[#1C1917]">
              Share Quote Card
            </h2>
            <p className="text-xs text-[#78716C]">Send the words or share the card image.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#78716C] transition hover:bg-[#EFEAE2] hover:text-[#1C1917]"
            aria-label="Close share dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 rounded-2xl border border-[#E8E2D9] bg-white p-4 text-sm whitespace-pre-line text-[#1C1917]">
          {shareText}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={handleCopyText}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DDD6CB] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#EFEAE2]"
          >
            {copiedText ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copiedText ? 'Copied Text' : 'Copy Quote'}
          </button>
          <button
            type="button"
            onClick={handleCopyImage}
            disabled={copyingImage}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#DDD6CB] bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition hover:bg-[#EFEAE2] disabled:opacity-60"
          >
            {copyingImage ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <ImageIcon className="h-3.5 w-3.5" />
            )}
            Copy Image PNG
          </button>
        </div>

        {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
          <button
            type="button"
            onClick={handleNativeShare}
            disabled={sharingNative}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full bg-[#1C1917] px-4 py-2.5 text-xs font-semibold text-[#F8F5F0] transition hover:bg-[#292524] disabled:opacity-60"
          >
            {sharingNative ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Share2 className="h-3.5 w-3.5" />
            )}
            Share via Device
          </button>
        )}

        <div className="mt-4 flex items-center justify-center gap-3 border-t border-[#E8E2D9] pt-4 text-xs font-medium">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodedText}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#EFEAE2] px-4 py-1.5 text-[#1C1917] transition hover:bg-[#E2DBCF]"
          >
            Post on X
          </a>
          <a
            href={`https://wa.me/?text=${encodedText}`}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-[#EFEAE2] px-4 py-1.5 text-[#1C1917] transition hover:bg-[#E2DBCF]"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
