import React from 'react';
import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info' | 'error';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  if (!toast) return null;

  const toneClass =
    toast.tone === 'error'
      ? 'bg-[#7F1D1D] text-white'
      : toast.tone === 'info'
        ? 'bg-[#292524] text-[#F8F5F0]'
        : 'bg-[#1C1917] text-[#F8F5F0]';

  return (
    <div className="fixed right-4 bottom-20 z-50 max-w-sm animate-fade-up md:bottom-6">
      <div className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm shadow-xl ${toneClass}`}>
        {toast.tone === 'info' || toast.tone === 'error' ? (
          <Info className="h-4 w-4 shrink-0 text-amber-300" />
        ) : (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
        )}
        <p className="leading-snug">{toast.text}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="ml-1 rounded-full p-0.5 text-white/60 transition hover:bg-white/10 hover:text-white"
          aria-label="Dismiss notification"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};
