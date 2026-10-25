import React from 'react';
import { Shield, Gem, ArrowRight, Check } from 'lucide-react';

interface PiercingSectionProps {
  onAskPiercing: () => void;
}

export const PiercingSection: React.FC<PiercingSectionProps> = ({ onAskPiercing }) => {
  const piercingServices = [
    { name: 'Nostril / High Nostril', time: '15 mins', jewelry: 'ASTM F-136 Titanium Flat-Back', heal: '2–4 months' },
    { name: 'Septum', time: '20 mins', jewelry: 'Circular Barbell or Seam Ring', heal: '6–8 weeks' },
    { name: 'Earlobe (Single or Pair)', time: '15 mins', jewelry: 'Threadless Studs / Titanium', heal: '6–8 weeks' },
    { name: 'Helix / Forward Helix', time: '20 mins', jewelry: 'Labret Post with Bezel Opal', heal: '3–6 months' },
    { name: 'Tragus / Conch', time: '20 mins', jewelry: 'Implant-Grade Labret', heal: '3–6 months' },
    { name: 'Navel (Belly Button)', time: '25 mins', jewelry: 'Curved Titanium Navel Barbell', heal: '4–6 months' },
    { name: 'Industrial / Specialty', time: '30 mins', jewelry: 'Custom Bent Titanium Bar', heal: '6–9 months' },
  ];

  return (
    <section id="piercings" className="py-24 bg-[#0A0A0A] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <Shield className="w-3.5 h-3.5" />
            <span>Sterile Body Piercing Sanctuary</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
            Precision Piercings & Fine Jewelry
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            Separate from our tattoo stations, our dedicated piercing suite offers a tranquil,
            hygienic environment engineered around needle precision and body-safe hypoallergenic
            metallurgy.
          </p>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Sanitary Standards & Jewelry Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-lg bg-[#121212] border border-[#F1EDE5]/10 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#1C1C1C] text-[#A82424] flex items-center justify-center">
                  <Gem className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-['Syne'] font-bold text-lg text-[#F1EDE5]">
                    Hypoallergenic Jewelry Only
                  </h3>
                  <span className="text-[11px] font-mono text-[#8E8A84]">
                    Zero Mystery Metals or Coated Nickel
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#B3AFA8] leading-relaxed">
                Initial piercings are strictly fitted with internally threaded or threadless
                implant-grade titanium (ASTM F-136) or solid 14k gold. This ensures bio-compatibility,
                prevents allergic contact dermatitis, and promotes swift, irritation-free tissue healing.
              </p>

              <div className="space-y-3 pt-4 border-t border-[#F1EDE5]/10 text-xs font-mono">
                <div className="flex items-start gap-2.5 text-[#D6D1C7]">
                  <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  <span>Autoclave Sterilized In Front Of You</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#D6D1C7]">
                  <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  <span>Single-Use Tri-Bevel Surgical Needles (Zero Guns)</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#D6D1C7]">
                  <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  <span>Gentle Anatomical Mapping & Angle Verification</span>
                </div>
                <div className="flex items-start gap-2.5 text-[#D6D1C7]">
                  <Check className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                  <span>Complimentary Healing Check-Ups & Downsizing</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1EDE5]/10">
                <button
                  onClick={onAskPiercing}
                  className="w-full py-3.5 bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold rounded transition-all shadow-lg shadow-[#A82424]/20 flex items-center justify-center gap-2"
                >
                  <span>Ask About A Piercing</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Age & ID Notice */}
            <div className="p-4 rounded bg-[#161616] border border-[#F1EDE5]/10 text-[11px] font-mono text-[#8E8A84] space-y-1">
              <span className="text-[#F1EDE5] font-semibold block">Indiana Piercing Age Policies:</span>
              <p>
                Ages 18+ require valid government ID. Minors require parent or legal guardian presence,
                matching documentation (birth certificate & state photo IDs) in compliance with Indiana code.
              </p>
            </div>
          </div>

          {/* Right Column: Piercing Menu Table */}
          <div className="lg:col-span-7 bg-[#121212] border border-[#F1EDE5]/10 rounded-lg overflow-hidden">
            <div className="p-6 border-b border-[#F1EDE5]/10 flex items-center justify-between">
              <div>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5] uppercase">
                  Piercing Offerings
                </h3>
                <p className="text-xs font-mono text-[#8E8A84]">
                  Walk-ins welcomed daily or schedule a priority chair
                </p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-[#1C1C1C] text-green-400 border border-green-500/30">
                Walk-Ins Welcome
              </span>
            </div>

            <div className="divide-y divide-[#F1EDE5]/10 text-xs font-mono">
              {piercingServices.map((p) => (
                <div
                  key={p.name}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#181818] transition-colors"
                >
                  <div>
                    <h4 className="font-['Syne'] font-bold text-sm sm:text-base text-[#F1EDE5]">
                      {p.name}
                    </h4>
                    <span className="text-[#8E8A84] text-[11px] block mt-0.5">
                      Fitted With: {p.jewelry}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-left sm:text-right shrink-0">
                    <div>
                      <span className="text-[#8E8A84] text-[10px] block">Est. Heal Time:</span>
                      <span className="text-[#D6D1C7] text-xs font-semibold">{p.heal}</span>
                    </div>

                    <button
                      onClick={onAskPiercing}
                      className="px-3 py-1.5 rounded bg-[#1C1C1C] hover:bg-[#A82424] hover:text-[#F1EDE5] text-[#D6D1C7] border border-[#F1EDE5]/10 transition-colors"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
