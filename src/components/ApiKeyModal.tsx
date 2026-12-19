import React, { useEffect, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, ExternalLink, KeyRound, Loader2, Trash2, X } from 'lucide-react';
import { testGeminiConnection } from '../services/geminiService';
import { loadUserApiKey, saveUserApiKey } from '../services/storageService';

interface ApiKeyModalProps {
  open: boolean;
  onClose: () => void;
  onKeyChanged: () => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({ open, onClose, onKeyChanged }) => {
  const [inputKey, setInputKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [testing, setTesting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const envConfigured = Boolean(
    (import.meta.env.VITE_GEMINI_API_KEY as string | undefined)?.trim() &&
      import.meta.env.VITE_GEMINI_API_KEY !== 'your_gemini_api_key_here',
  );

  useEffect(() => {
    if (open) {
      setInputKey(loadUserApiKey());
      setFeedback(null);
      setShowKey(false);
    }
  }, [open]);

  if (!open) return null;

  const handleSave = () => {
    saveUserApiKey(inputKey);
    onKeyChanged();
    setFeedback({
      ok: true,
      message: inputKey.trim()
        ? 'API key saved locally in your browser. Live Gemini generation is active!'
        : 'Browser API key cleared.',
    });
  };

  const handleTest = async () => {
    setTesting(true);
    setFeedback(null);
    const result = await testGeminiConnection(inputKey);
    setFeedback(result);
    setTesting(false);
    if (result.ok) {
      saveUserApiKey(inputKey);
      onKeyChanged();
    }
  };

  const handleClear = () => {
    setInputKey('');
    saveUserApiKey('');
    onKeyChanged();
    setFeedback({ ok: true, message: 'Saved key removed. Curated fallback quotes remain available.' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="api-settings-title"
    >
      <div className="w-full max-w-lg animate-fade-up rounded-3xl border border-[#E8E2D9] bg-[#FAF8F4] p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#1C1917] text-[#F8F5F0]">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <h2 id="api-settings-title" className="text-lg font-semibold text-[#1C1917]">
                Gemini AI Settings
              </h2>
              <p className="text-xs text-[#78716C]">
                Stored only in your browser’s local storage — never committed or shared.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-[#78716C] transition hover:bg-[#EFEAE2] hover:text-[#1C1917]"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-[#E8E2D9] bg-white p-4 text-sm text-[#57534E]">
          {envConfigured ? (
            <p className="flex items-center gap-2 text-emerald-700">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              A <code className="rounded bg-emerald-50 px-1.5 py-0.5 text-xs">VITE_GEMINI_API_KEY</code>{' '}
              environment variable is already configured. Entering a key below overrides it locally.
            </p>
          ) : (
            <p className="leading-relaxed">
              Without an API key, AuraQuote gracefully serves curated studio quotes so every feature
              works right away. Add your free Google Gemini key to unlock unlimited live AI quotes and
              theme suggestions.
            </p>
          )}
          <a
            href="https://aistudio.google.com/app/apikey"
            target="_blank"
            rel="noreferrer"
            className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] hover:underline"
          >
            Get a key from Google AI Studio
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-5">
          <label htmlFor="gemini-key-input" className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#57534E]">
            Gemini API Key
          </label>
          <div className="relative mt-2">
            <input
              id="gemini-key-input"
              type={showKey ? 'text' : 'password'}
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
              placeholder="Paste your Gemini API key..."
              className="w-full rounded-xl border border-[#DDD6CB] bg-white py-2.5 pr-11 pl-3.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#1C1917] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowKey((prev) => !prev)}
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-lg p-1 text-[#78716C] hover:bg-[#EFEAE2]"
              aria-label={showKey ? 'Hide API key' : 'Show API key'}
            >
              {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {feedback && (
          <div
            className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs font-medium ${
              feedback.ok
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border border-red-200 bg-red-50 text-red-700'
            }`}
          >
            {feedback.message}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#78716C] transition hover:bg-[#EFEAE2] hover:text-[#B91C1C]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Key
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTest}
              disabled={testing || !inputKey.trim()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD6CB] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition hover:bg-[#EFEAE2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {testing && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Test &amp; Save
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-full bg-[#1C1917] px-5 py-2 text-xs font-semibold text-[#F8F5F0] transition hover:bg-[#292524]"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
