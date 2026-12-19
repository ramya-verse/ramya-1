import React from 'react';
import { Heart, Home, KeyRound, Palette, Sparkles } from 'lucide-react';
import type { PageView } from '../types/quote';

interface NavbarProps {
  activePage: PageView;
  onNavigate: (page: PageView) => void;
  favouritesCount: number;
  hasApiKey: boolean;
  onOpenApiSettings: () => void;
}

const NAV_ITEMS: { id: PageView; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'generator', label: 'Generator', icon: Sparkles },
  { id: 'editor', label: 'Card Editor', icon: Palette },
  { id: 'favourites', label: 'Favourites', icon: Heart },
];

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  favouritesCount,
  hasApiKey,
  onOpenApiSettings,
}) => {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E8E2D9] bg-[#F8F5F0]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#1C1917] text-[#F8F5F0] shadow-sm transition-transform group-hover:scale-105">
              <span className="font-serif text-xl leading-none font-bold">“</span>
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#D97706]" />
            </div>
            <div className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight text-[#1C1917]">
                AuraQuote
              </span>
              <span className="hidden text-[11px] text-[#78716C] sm:block">
                Quote of the Day Card Maker
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onNavigate(id)}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#1C1917] text-[#F8F5F0] shadow-sm'
                      : 'text-[#57534E] hover:bg-[#EFEAE2] hover:text-[#1C1917]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  {id === 'favourites' && favouritesCount > 0 && (
                    <span
                      className={`ml-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none ${
                        active ? 'bg-[#D97706] text-white' : 'bg-[#E7E0D5] text-[#1C1917]'
                      }`}
                    >
                      {favouritesCount}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action */}
          <button
            type="button"
            onClick={onOpenApiSettings}
            className="flex items-center gap-2 rounded-full border border-[#DDD6CB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#1C1917] shadow-2xs transition hover:border-[#1C1917]/40 hover:bg-[#FAF8F4]"
            title="Configure Gemini API key"
          >
            <span
              className={`h-2 w-2 rounded-full ${hasApiKey ? 'bg-emerald-600' : 'bg-amber-500'}`}
            />
            <KeyRound className="h-3.5 w-3.5 text-[#57534E]" />
            <span className="hidden sm:inline">{hasApiKey ? 'Gemini Live' : 'AI Settings'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E8E2D9] bg-[#F8F5F0]/95 px-2 pt-1.5 pb-2 backdrop-blur-md md:hidden"
      >
        <div className="grid grid-cols-4 gap-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onNavigate(id)}
                className={`relative flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[11px] font-medium transition ${
                  active ? 'bg-[#1C1917] text-[#F8F5F0]' : 'text-[#57534E]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label === 'Card Editor' ? 'Editor' : label}</span>
                {id === 'favourites' && favouritesCount > 0 && (
                  <span
                    className={`absolute top-1 right-3 rounded-full px-1 text-[9px] font-bold leading-tight ${
                      active ? 'bg-[#D97706] text-white' : 'bg-[#1C1917] text-white'
                    }`}
                  >
                    {favouritesCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};
