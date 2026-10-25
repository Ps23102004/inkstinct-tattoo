import React from 'react';
import { Star, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const trustItems = [
    'CUSTOM TATTOOS',
    'PIERCINGS',
    'WALK-INS WELCOME',
    'INDIANAPOLIS',
    'ESTABLISHED LOCAL STUDIO',
    'HOSPITAL-GRADE AUTOCLAVE',
    '100% DISPOSABLE CARTRIDGES',
    'PRIVATE DESIGN CONCIERGE',
  ];

  return (
    <section className="border-y border-[#F1EDE5]/10 bg-[#121212] overflow-hidden py-4 select-none relative z-10">
      <div className="flex items-center">
        {/* Animated Marquee Strip */}
        <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
          {trustItems.concat(trustItems).map((item, index) => (
            <div key={index} className="flex items-center gap-6">
              <span className="font-['Syne'] font-bold text-xs sm:text-sm tracking-widest text-[#D6D1C7] uppercase flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A82424]" />
                {item}
              </span>
              <span className="text-[#8E8A84] text-xs font-mono">/</span>
            </div>
          ))}
        </div>
      </div>

      {/* Sub-bar with Live Verification Badge */}
      <div className="max-w-7xl mx-auto px-4 mt-3 pt-3 border-t border-[#F1EDE5]/5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#8E8A84]">
        <div className="flex items-center gap-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-current" />
            ))}
          </div>
          <span className="text-[#F1EDE5] font-semibold">4.6 Stars</span>
          <span>from 200+ Google Reviews</span>
          <span className="text-[10px] px-2 py-0.5 rounded bg-[#1C1C1C] border border-[#F1EDE5]/10 text-[#8E8A84]">
            Live Verified Directory Data
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-[#D6D1C7]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A82424]" />
            Strict Health & Sanitation Standards
          </span>
          <span className="hidden md:flex items-center gap-1 text-[#D6D1C7]">
            <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
            South Indianapolis Studio
          </span>
        </div>
      </div>
    </section>
  );
};
