import React from 'react';
import { Sparkles, Shield, Compass, Phone, ArrowRight } from 'lucide-react';

interface ServicesSectionProps {
  onStartTattoo: () => void;
  onAskPiercing: () => void;
  onCallShop: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onStartTattoo,
  onAskPiercing,
  onCallShop,
}) => {
  return (
    <section id="services" className="py-24 bg-[#0E0E0E] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A82424]" />
            <span>Studio Offerings</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
            Craftsmanship & Services
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            Every procedure is conducted within hospital-grade sanitary environments with strict
            autoclave compliance and single-use sterile consumables.
          </p>
        </div>

        {/* 3 Core Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service 1: Custom Tattoos */}
          <div className="group rounded-lg bg-[#141414] border border-[#F1EDE5]/10 hover:border-[#A82424]/60 p-8 flex flex-col justify-between transition-all duration-300 shadow-xl relative overflow-hidden">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded bg-[#1C1C1C] border border-[#F1EDE5]/15 flex items-center justify-center text-[#A82424]">
                <Sparkles className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8E8A84] block mb-1">
                  01 / Flagship Discipline
                </span>
                <h3 className="font-['Syne'] font-extrabold text-2xl text-[#F1EDE5] uppercase tracking-tight">
                  Custom Tattoos
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#B3AFA8] leading-relaxed">
                From intimate single-needle fine line memories to monumental multi-session sleeves
                and full back compositions. We collaborate closely on anatomy, longevity, and
                personalized visual narrative.
              </p>

              <ul className="space-y-2 text-xs font-mono text-[#8E8A84] border-t border-[#F1EDE5]/10 pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#A82424]" />
                  <span>Free Initial Design Consultation</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#A82424]" />
                  <span>Custom Hand-Drawn Anatomical Stencils</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#A82424]" />
                  <span>Expert Cover-Up & Re-Work Capabilities</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={onStartTattoo}
                className="w-full py-3.5 rounded bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#A82424]/20"
              >
                <span>Start Your Tattoo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 2: Piercings */}
          <div className="group rounded-lg bg-[#141414] border border-[#F1EDE5]/10 hover:border-[#A82424]/60 p-8 flex flex-col justify-between transition-all duration-300 shadow-xl relative overflow-hidden">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded bg-[#1C1C1C] border border-[#F1EDE5]/15 flex items-center justify-center text-[#A82424]">
                <Shield className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8E8A84] block mb-1">
                  02 / Sterile Body Art
                </span>
                <h3 className="font-['Syne'] font-extrabold text-2xl text-[#F1EDE5] uppercase tracking-tight">
                  Body Piercings
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#B3AFA8] leading-relaxed">
                Precision needle body piercing performed in a serene, private procedure room. Customer
                feedback praises our nose, septum, navel, helix, tragus, and curated ear cartilage
                work with medical-grade jewelry.
              </p>

              <ul className="space-y-2 text-xs font-mono text-[#8E8A84] border-t border-[#F1EDE5]/10 pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#A82424]" />
                  <span>ASTM F-136 Implant-Grade Titanium Jewelry</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#A82424]" />
                  <span>Single-Use Sterile Tri-Bevel Needles</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-[#A82424]" />
                  <span>Comprehensive Phased Healing Protocols</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={onAskPiercing}
                className="w-full py-3.5 rounded bg-[#1C1C1C] hover:bg-[#282828] border border-[#F1EDE5]/20 hover:border-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2"
              >
                <span>Ask About Piercings</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Service 3: Walk-Ins */}
          <div className="group rounded-lg bg-[#141414] border border-[#F1EDE5]/10 hover:border-[#A82424]/60 p-8 flex flex-col justify-between transition-all duration-300 shadow-xl relative overflow-hidden">
            <div className="space-y-6">
              <div className="w-12 h-12 rounded bg-[#1C1C1C] border border-[#F1EDE5]/15 flex items-center justify-center text-[#A82424]">
                <Compass className="w-6 h-6" />
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#8E8A84] block mb-1">
                  03 / Spontaneous Ink
                </span>
                <h3 className="font-['Syne'] font-extrabold text-2xl text-[#F1EDE5] uppercase tracking-tight">
                  Walk-Ins Welcome
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#B3AFA8] leading-relaxed">
                No appointment? No problem. We welcome spontaneous clients daily subject to current
                artist chair availability. Perfect for flash designs, quotes, personal symbols, or
                same-day piercings.
              </p>

              <ul className="space-y-2 text-xs font-mono text-[#8E8A84] border-t border-[#F1EDE5]/10 pt-4">
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-green-500" />
                  <span>Daily First-Come First-Served Openings</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-green-500" />
                  <span>Extensive Flash Sheet Books on Site</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-green-500" />
                  <span>Friendly, Non-Intimidating Shop Culture</span>
                </li>
              </ul>
            </div>

            <div className="pt-8">
              <button
                onClick={onCallShop}
                className="w-full py-3.5 rounded bg-[#1C1C1C] hover:bg-[#282828] border border-[#F1EDE5]/20 hover:border-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#A82424]" />
                <span>Call Before You Come</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
