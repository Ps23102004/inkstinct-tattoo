import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, Eye, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { PortfolioItem } from '../data/portfolio';

interface HorizontalPortfolioProps {
  onSelectPiece: (piece: PortfolioItem) => void;
  onRequestTattoo: () => void;
}

export const HorizontalPortfolio: React.FC<HorizontalPortfolioProps> = ({
  onSelectPiece,
  onRequestTattoo,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Pick top 5 featured flagship pieces for horizontal moment
  const flagshipPieces = PORTFOLIO_DATA.slice(0, 6);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 450;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-20 bg-[#0E0E0E] border-b border-[#F1EDE5]/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#A82424] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Showcase · Masterworks</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#F1EDE5] uppercase tracking-tight">
            Flagship Custom Studio Works
          </h2>
          <p className="text-sm font-sans text-[#8E8A84] mt-1">
            Drag or scroll horizontally through recent large-scale and fine-line executions.
          </p>
        </div>

        {/* Scroll Control Arrows */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="w-10 h-10 rounded bg-[#1A1A1A] hover:bg-[#252525] border border-[#F1EDE5]/10 hover:border-[#F1EDE5]/30 text-[#F1EDE5] flex items-center justify-center transition-colors active:scale-95"
            aria-label="Scroll gallery left"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="w-10 h-10 rounded bg-[#1A1A1A] hover:bg-[#252525] border border-[#F1EDE5]/10 hover:border-[#F1EDE5]/30 text-[#F1EDE5] flex items-center justify-center transition-colors active:scale-95"
            aria-label="Scroll gallery right"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8 pb-6 snap-x snap-mandatory cursor-grab active:cursor-grabbing"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {flagshipPieces.map((piece) => (
          <div
            key={piece.id}
            onClick={() => onSelectPiece(piece)}
            className="group relative flex-none w-[300px] sm:w-[380px] md:w-[420px] aspect-[4/5] rounded bg-[#141414] border border-[#F1EDE5]/10 overflow-hidden snap-start shadow-xl cursor-pointer hover:border-[#A82424]/60 transition-all duration-300"
          >
            {/* Image with subtle hover scale */}
            <img
              src={piece.imageUrl}
              alt={piece.title}
              className="w-full h-full object-cover filter contrast-110 brightness-90 group-hover:scale-105 group-hover:brightness-100 transition-transform duration-700 ease-out"
              loading="lazy"
            />

            {/* Dark Vignette Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent opacity-85 group-hover:opacity-75 transition-opacity" />

            {/* Top Badges */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#0B0B0B]/80 backdrop-blur-sm border border-[#F1EDE5]/20 text-[#F1EDE5]">
                {piece.category}
              </span>
              <span className="text-[10px] font-mono text-[#D6D1C7] bg-[#0B0B0B]/80 px-2 py-1 rounded border border-[#F1EDE5]/10">
                {piece.tone}
              </span>
            </div>

            {/* Bottom Piece Details */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="text-[11px] font-mono uppercase tracking-wider text-[#A82424] mb-1 flex items-center gap-1.5">
                <span>By {piece.artist}</span>
                <span className="text-[#8E8A84]">·</span>
                <span className="text-[#8E8A84]">{piece.placement}</span>
              </div>

              <h3 className="font-['Syne'] font-bold text-lg sm:text-xl text-[#F1EDE5] tracking-wide leading-snug group-hover:text-white transition-colors">
                {piece.title}
              </h3>

              <div className="mt-3 flex items-center justify-between pt-3 border-t border-[#F1EDE5]/10">
                <span className="text-[11px] font-mono text-[#8E8A84] group-hover:text-[#D6D1C7] transition-colors flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-[#A82424]" />
                  <span>Inspect Piece</span>
                </span>
                <span className="text-xs text-[#F1EDE5] font-mono group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Final CTA Card in Carousel */}
        <div className="flex-none w-[280px] sm:w-[320px] aspect-[4/5] rounded bg-[#161616] border border-[#F1EDE5]/15 flex flex-col justify-between p-6 snap-start">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A82424]">
              Start Your Project
            </span>
            <h3 className="font-['Syne'] font-bold text-2xl text-[#F1EDE5] uppercase leading-tight">
              Have A Custom Concept In Mind?
            </h3>
            <p className="text-xs font-sans text-[#8E8A84] leading-relaxed">
              Every tattoo at INKSTINCT is hand-drawn to fit your personal contours and aesthetic.
            </p>
          </div>

          <button
            onClick={onRequestTattoo}
            className="w-full py-3 bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold rounded transition-colors"
          >
            Request Tattoo Consult
          </button>
        </div>
      </div>
    </section>
  );
};
