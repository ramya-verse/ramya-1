import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getAspectRatioById } from '../data/options';
import type { QuoteItem, QuoteStyleConfig } from '../types/quote';
import { QuoteCard } from './QuoteCard';

interface ScaledCardPreviewProps {
  quote: QuoteItem;
  styleConfig: QuoteStyleConfig;
  className?: string;
  maxHeight?: number;
}

/**
 * Responsive wrapper that scales the fixed canonical QuoteCard cleanly to fit
 * any container width (including thumbnails and mobile viewports) with crisp edges.
 */
export const ScaledCardPreview: React.FC<ScaledCardPreviewProps> = ({
  quote,
  styleConfig,
  className = '',
  maxHeight,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const ratio = getAspectRatioById(styleConfig.aspectRatio);
  const [scale, setScale] = useState(0.5);

  const computeScale = () => {
    const el = containerRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width <= 0) return;
    let nextScale = width / ratio.renderWidth;
    if (maxHeight && ratio.renderHeight * nextScale > maxHeight) {
      nextScale = maxHeight / ratio.renderHeight;
    }
    setScale(nextScale);
  };

  useLayoutEffect(() => {
    computeScale();
  }, [ratio.renderWidth, ratio.renderHeight, maxHeight]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(computeScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [ratio.renderWidth, ratio.renderHeight, maxHeight]);

  const scaledWidth = ratio.renderWidth * scale;
  const scaledHeight = ratio.renderHeight * scale;

  return (
    <div ref={containerRef} className={`flex w-full justify-center ${className}`}>
      <div
        className="relative overflow-hidden rounded-2xl shadow-[0_20px_50px_rgba(28,25,23,0.12)] ring-1 ring-[#1C1917]/5"
        style={{
          width: `${scaledWidth}px`,
          height: `${scaledHeight}px`,
        }}
      >
        <div
          style={{
            width: `${ratio.renderWidth}px`,
            height: `${ratio.renderHeight}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <QuoteCard quote={quote} styleConfig={styleConfig} />
        </div>
      </div>
    </div>
  );
};
