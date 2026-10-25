import React from 'react';
import { Flame, Sparkles, ArrowRight } from 'lucide-react';
import { FLASH_DROPS_DATA } from '../data/flashDrops';
import type { FlashDrop } from '../data/flashDrops';

interface FlashDropsSectionProps {
  onClaimFlash: (flash: FlashDrop) => void;
}

export const FlashDropsSection: React.FC<FlashDropsSectionProps> = ({ onClaimFlash }) => {
  return (
    <section className="py-24 bg-[#0B0B0B] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
              <Flame className="w-3.5 h-3.5" />
              <span>Limited Release Art</span>
            </div>
            <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
              Available Flash Drops
            </h2>
            <p className="mt-2 text-[#8E8A84] text-sm max-w-2xl font-sans">
              Original hand-drawn concepts by resident artists available for immediate booking. Claim a
              piece before the design is archived.
            </p>
          </div>

          <div className="text-xs font-mono text-[#D6D1C7] flex items-center gap-2 p-3 rounded bg-[#161616] border border-[#F1EDE5]/10">
            <Sparkles className="w-4 h-4 text-[#A82424]" />
            <span>Tattooed only once or in strictly limited editions</span>
          </div>
        </div>

        {/* Flash Drops Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FLASH_DROPS_DATA.map((flash) => (
            <div
              key={flash.id}
              className="group rounded-lg bg-[#141414] border border-[#F1EDE5]/10 overflow-hidden flex flex-col justify-between hover:border-[#A82424]/60 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="relative aspect-square overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={flash.imageUrl}
                    alt={flash.title}
                    className="w-full h-full object-cover filter contrast-120 group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-80" />

                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#0B0B0B]/90 border border-green-500/30 text-green-400">
                      {flash.status}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-[10px] font-mono uppercase text-[#A82424] block">
                      Artist: {flash.artist}
                    </span>
                    <h3 className="font-['Syne'] font-bold text-base text-[#F1EDE5] leading-snug">
                      {flash.title}
                    </h3>
                  </div>
                </div>

                <div className="p-4 space-y-2 text-xs font-mono">
                  <div className="flex justify-between text-[#8E8A84]">
                    <span>Style:</span>
                    <span className="text-[#D6D1C7]">{flash.style}</span>
                  </div>
                  <div className="flex justify-between text-[#8E8A84]">
                    <span>Placement:</span>
                    <span className="text-[#D6D1C7]">{flash.recommendedPlacement}</span>
                  </div>
                  <div className="flex justify-between text-[#8E8A84]">
                    <span>Size:</span>
                    <span className="text-[#D6D1C7]">{flash.recommendedSize}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0">
                <button
                  onClick={() => onClaimFlash(flash)}
                  className="w-full py-2.5 rounded bg-[#1C1C1C] hover:bg-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold border border-[#F1EDE5]/15 hover:border-transparent transition-all flex items-center justify-center gap-1.5"
                >
                  <span>Claim / Inquire Flash</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
