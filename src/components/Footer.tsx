import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="hidden border-t border-[#E8E2D9] bg-[#F8F5F0] py-6 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 text-xs text-[#78716C] sm:px-6 lg:px-8">
        <p>
          <span className="font-semibold text-[#1C1917]">AuraQuote</span> — Quote of the Day Card Maker
        </p>
        <p>Crafted with React, Tailwind CSS, Gemini AI &amp; html-to-image</p>
      </div>
    </footer>
  );
};
