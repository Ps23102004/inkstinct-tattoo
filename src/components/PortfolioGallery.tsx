import React, { useState, useMemo } from 'react';
import { Search, X, Eye, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import type { PortfolioItem } from '../data/portfolio';

interface PortfolioGalleryProps {
  onSelectPiece: (piece: PortfolioItem) => void;
  selectedPiece: PortfolioItem | null;
  onCloseLightbox: () => void;
  onRequestSimilar: (piece: PortfolioItem) => void;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  onSelectPiece,
  selectedPiece,
  onCloseLightbox,
  onRequestSimilar,
}) => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showPromptDetails, setShowPromptDetails] = useState(false);

  const categories = [
    'All',
    'Black & Grey',
    'Color',
    'Fine Line',
    'Traditional',
    'Lettering',
    'Portrait',
    'Cover-Up',
    'Piercing',
  ];

  // Natural Language & Category Filtered pieces
  const filteredPieces = useMemo(() => {
    return PORTFOLIO_DATA.filter((item) => {
      // Category match
      const categoryMatch = activeFilter === 'All' || item.category === activeFilter;

      // Natural language search query match
      if (!searchQuery.trim()) return categoryMatch;

      const q = searchQuery.toLowerCase();
      const textMatch =
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.artist.toLowerCase().includes(q) ||
        item.placement.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((tag) => tag.toLowerCase().includes(q));

      return categoryMatch && textMatch;
    });
  }, [activeFilter, searchQuery]);

  // Lightbox navigation
  const currentIndex = selectedPiece
    ? filteredPieces.findIndex((p) => p.id === selectedPiece.id)
    : -1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      onSelectPiece(filteredPieces[currentIndex - 1]);
    } else {
      onSelectPiece(filteredPieces[filteredPieces.length - 1]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (currentIndex < filteredPieces.length - 1) {
      onSelectPiece(filteredPieces[currentIndex + 1]);
    } else {
      onSelectPiece(filteredPieces[0]);
    }
  };

  return (
    <section id="work" className="py-24 bg-[#0B0B0B] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A82424]" />
            <span>Digital Studio Archive</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl md:text-6xl text-[#F1EDE5] uppercase tracking-tight">
            Featured Portfolio
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            Every tattoo represents an intimate collaboration between collector and artist. Explore
            our custom executions, fine line micro-details, and precision body piercings.
          </p>
        </div>

        {/* AI Natural Language Portfolio Search Bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#8E8A84]">
              <Search className="w-4 h-4 text-[#A82424]" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search via natural language (e.g. 'black and grey forearm', 'fine line floral', 'dagger')..."
              className="w-full pl-11 pr-10 py-3.5 rounded bg-[#161616] border border-[#F1EDE5]/15 focus:border-[#A82424] focus:outline-none text-[#F1EDE5] placeholder-[#666666] text-xs font-mono transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-[#8E8A84] hover:text-[#F1EDE5]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Quick AI Suggestion Chips */}
          <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] font-mono text-[#8E8A84]">
            <span className="flex items-center gap-1 text-[#D6D1C7]">
              <Sparkles className="w-3 h-3 text-[#A82424]" />
              Try queries:
            </span>
            {['realism forearm', 'fine line floral', 'panther dagger', 'chicano script', 'septum'].map((term) => (
              <button
                key={term}
                onClick={() => setSearchQuery(term)}
                className="px-2.5 py-1 rounded bg-[#141414] hover:bg-[#1E1E1E] border border-[#F1EDE5]/10 text-[#B3AFA8] hover:text-[#F1EDE5] transition-colors"
              >
                "{term}"
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all whitespace-nowrap ${
                  activeFilter === cat
                    ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold shadow-md'
                    : 'bg-[#141414] text-[#8E8A84] hover:text-[#F1EDE5] hover:bg-[#1C1C1C] border border-[#F1EDE5]/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Editorial Grid */}
        {filteredPieces.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#F1EDE5]/15 rounded bg-[#121212]">
            <p className="font-['Syne'] text-lg text-[#F1EDE5]">No pieces match your search query.</p>
            <p className="text-xs font-mono text-[#8E8A84] mt-2">Try clearing the search or choosing a different style category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('All');
              }}
              className="mt-4 px-4 py-2 rounded bg-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPieces.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => onSelectPiece(item)}
                className={`group relative rounded bg-[#141414] border border-[#F1EDE5]/10 overflow-hidden cursor-pointer hover:border-[#A82424]/60 transition-all duration-300 shadow-xl ${
                  // Vary heights for editorial masonry rhythm
                  idx % 5 === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2 aspect-[3/4]' : 'aspect-[4/5]'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={`${item.title} - ${item.category} Tattoo by ${item.artist} at Inkstinct Tattoo Indianapolis`}
                  className="w-full h-full object-cover filter contrast-110 brightness-90 group-hover:scale-104 group-hover:brightness-100 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                {/* Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-transparent opacity-90 group-hover:opacity-75 transition-opacity" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#0B0B0B]/85 backdrop-blur-sm border border-[#F1EDE5]/20 text-[#F1EDE5]">
                    {item.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#B3AFA8] bg-[#0B0B0B]/85 px-2 py-1 rounded border border-[#F1EDE5]/10">
                    {item.placement}
                  </span>
                </div>

                {/* Bottom Overlay Card Details */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#A82424] mb-1">
                    Artist: {item.artist}
                  </p>
                  <h3 className="font-['Syne'] font-bold text-lg text-[#F1EDE5] leading-snug group-hover:text-white transition-colors">
                    {item.title}
                  </h3>
                  <div className="mt-3 flex items-center justify-between pt-3 border-t border-[#F1EDE5]/10">
                    <span className="text-[11px] font-mono text-[#8E8A84] group-hover:text-[#F1EDE5] transition-colors flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5 text-[#A82424]" />
                      <span>View Work</span>
                    </span>
                    <span className="text-xs text-[#F1EDE5] font-mono group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Demo Content Disclaimer Notice */}
        <div className="mt-12 text-center">
          <p className="text-[11px] font-mono text-[#8E8A84] max-w-2xl mx-auto">
            Design taxonomy and reference portfolio curated for demonstration. Live studio portfolio
            integrates with official artist Instagram feeds and owner-uploaded media assets.
          </p>
        </div>
      </div>

      {/* Fullscreen Immersive Lightbox Modal */}
      {selectedPiece && (
        <div
          onClick={onCloseLightbox}
          className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fade-in"
        >
          {/* Close button */}
          <button
            onClick={onCloseLightbox}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-[#1A1A1A] hover:bg-[#252525] border border-[#F1EDE5]/20 text-[#F1EDE5] flex items-center justify-center transition-colors z-50"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Prev / Next navigation */}
          {filteredPieces.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#1A1A1A]/80 hover:bg-[#252525] border border-[#F1EDE5]/20 text-[#F1EDE5] items-center justify-center transition-colors z-50"
                aria-label="Previous artwork"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNext}
                className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#1A1A1A]/80 hover:bg-[#252525] border border-[#F1EDE5]/20 text-[#F1EDE5] items-center justify-center transition-colors z-50"
                aria-label="Next artwork"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          {/* Modal Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#121212] border border-[#F1EDE5]/20 rounded-lg overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            {/* Left Image Viewport */}
            <div className="md:col-span-7 bg-[#080808] relative flex items-center justify-center overflow-hidden min-h-[350px] md:min-h-[500px]">
              <img
                src={selectedPiece.imageUrl}
                alt={selectedPiece.title}
                className="w-full h-full object-contain max-h-[70vh]"
              />
              <div className="absolute bottom-3 left-3 text-[10px] font-mono px-2 py-1 rounded bg-[#0B0B0B]/80 text-[#8E8A84] border border-[#F1EDE5]/10">
                Piece #{selectedPiece.id} · {selectedPiece.category}
              </div>
            </div>

            {/* Right Information & Inquiry Panel */}
            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh]">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#A82424]/20 border border-[#A82424]/40 text-[#F1EDE5]">
                    {selectedPiece.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#8E8A84]">
                    {selectedPiece.tone}
                  </span>
                </div>

                <h3 className="font-['Syne'] font-extrabold text-2xl sm:text-3xl text-[#F1EDE5] leading-tight">
                  {selectedPiece.title}
                </h3>

                <div className="py-3 border-y border-[#F1EDE5]/10 space-y-2 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-[#8E8A84]">Artist:</span>
                    <span className="text-[#F1EDE5] font-semibold">{selectedPiece.artist}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8A84]">Placement:</span>
                    <span className="text-[#F1EDE5]">{selectedPiece.placement}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#8E8A84]">Studio:</span>
                    <span className="text-[#F1EDE5]">Inkstinct Tattoo Indy</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#B3AFA8] leading-relaxed">
                  {selectedPiece.description}
                </p>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {selectedPiece.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1A1A1A] text-[#8E8A84]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Prompt & Technique Reference Accordion */}
                <div className="pt-2">
                  <button
                    onClick={() => setShowPromptDetails(!showPromptDetails)}
                    className="flex items-center gap-1.5 text-[11px] font-mono text-[#A82424] hover:underline"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{showPromptDetails ? 'Hide Generation Prompt' : 'View GPT 2.5 Reference Prompt'}</span>
                  </button>

                  {showPromptDetails && (
                    <div className="mt-2 p-3 rounded bg-[#0A0A0A] border border-[#F1EDE5]/10 text-[10px] font-mono text-[#8E8A84] leading-relaxed animate-fade-in">
                      <span className="text-[#F1EDE5] block mb-1">Prompt Reference:</span>
                      "{selectedPiece.referencePromptGpt25}"
                    </div>
                  )}
                </div>
              </div>

              {/* Inquiry Action Button */}
              <div className="pt-6 border-t border-[#F1EDE5]/10 mt-6 space-y-2">
                <button
                  onClick={() => {
                    onCloseLightbox();
                    onRequestSimilar(selectedPiece);
                  }}
                  className="w-full py-3.5 bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] text-xs font-mono uppercase tracking-widest font-semibold rounded transition-all shadow-lg shadow-[#A82424]/30"
                >
                  Request Similar Project
                </button>
                <p className="text-center text-[10px] font-mono text-[#8E8A84]">
                  Pre-fills style and artist preference in consultation intake
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
