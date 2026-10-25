import React, { useState } from 'react';
import { Printer, Check, X, HeartHandshake } from 'lucide-react';

export const AftercareHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tattoo' | 'piercing'>('tattoo');

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="aftercare" className="py-24 bg-[#0E0E0E] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Longevity & Healing Protocol</span>
            </div>
            <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
              Aftercare Hub
            </h2>
            <p className="mt-2 text-[#8E8A84] text-sm max-w-2xl font-sans">
              Your artist craft is 50% of the piece — your aftercare diligence is the other 50%. Follow
              our structured healing phases to protect your ink and tissue integrity.
            </p>
          </div>

          {/* Tab Selector & Print Action */}
          <div className="flex items-center gap-3">
            <div className="p-1 rounded bg-[#161616] border border-[#F1EDE5]/10 flex">
              <button
                onClick={() => setActiveTab('tattoo')}
                className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  activeTab === 'tattoo'
                    ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#8E8A84] hover:text-[#F1EDE5]'
                }`}
              >
                Tattoo Care
              </button>
              <button
                onClick={() => setActiveTab('piercing')}
                className={`px-4 py-2 rounded text-xs font-mono uppercase tracking-wider transition-all ${
                  activeTab === 'piercing'
                    ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold shadow'
                    : 'text-[#8E8A84] hover:text-[#F1EDE5]'
                }`}
              >
                Piercing Care
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="p-2.5 rounded bg-[#1A1A1A] hover:bg-[#252525] border border-[#F1EDE5]/10 text-[#F1EDE5] transition-colors"
              title="Print Official Aftercare Instructions"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Content 1: Tattoo Aftercare */}
        {activeTab === 'tattoo' ? (
          <div className="space-y-8 animate-fade-in">
            {/* Phased Timeline Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Phase 01 · Days 1 to 3
                </span>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5]">
                  Initial Wrap & First Wash
                </h3>
                <p className="text-xs text-[#B3AFA8] leading-relaxed">
                  Keep your protective film (Saniderm) on for 24–48 hours unless fluid breaks the seal.
                  When removing, gently peel under warm running water. Wash with lukewarm water and
                  liquid unscented antibacterial soap (Dial Gold). Pat dry with a clean paper towel.
                </p>
                <div className="text-[11px] font-mono text-[#8E8A84] pt-2 border-t border-[#F1EDE5]/10">
                  Tip: Never re-wrap unless specifically advised by your artist.
                </div>
              </div>

              <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Phase 02 · Days 4 to 14
                </span>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5]">
                  Peeling & Hydration
                </h3>
                <p className="text-xs text-[#B3AFA8] leading-relaxed">
                  Your tattoo will begin to flake like a sunburn. Apply a microscopic layer of
                  fragrance-free white lotion (Aquaphor or Lubriderm) 2–3 times daily. Do not
                  over-saturate or suffocate the skin.
                </p>
                <div className="text-[11px] font-mono text-[#8E8A84] pt-2 border-t border-[#F1EDE5]/10">
                  Crucial: Do not pick or scratch flaking skin — let it shed naturally.
                </div>
              </div>

              <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Phase 03 · Weeks 3 & Beyond
                </span>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5]">
                  Sun Protection & Settling
                </h3>
                <p className="text-xs text-[#B3AFA8] leading-relaxed">
                  The deep dermis settles over 4–6 weeks. Ultraviolet sunlight is the #1 cause of ink
                  fading. Apply SPF 50+ mineral sunscreen whenever exposed to sunlight to keep lines
                  crisp and colors radiant for decades.
                </p>
                <div className="text-[11px] font-mono text-[#8E8A84] pt-2 border-t border-[#F1EDE5]/10">
                  Inkstinct offers touch-ups within 90 days of healed work.
                </div>
              </div>
            </div>

            {/* Dos and Don'ts Comparison Table */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              <div className="p-6 rounded-lg bg-[#121814] border border-green-500/20 space-y-3 text-xs font-mono">
                <h4 className="font-['Syne'] font-bold text-base text-green-400 flex items-center gap-2">
                  <Check className="w-4 h-4" />
                  What You MUST Do:
                </h4>
                <ul className="space-y-2 text-[#D6D1C7]">
                  <li>• Wash hands thoroughly before touching your healing tattoo</li>
                  <li>• Wear loose, breathable cotton clothing over the area</li>
                  <li>• Stay hydrated and drink plenty of water</li>
                  <li>• Use fresh paper towels to gently pat dry (never bath towels)</li>
                </ul>
              </div>

              <div className="p-6 rounded-lg bg-[#1C1313] border border-red-500/20 space-y-3 text-xs font-mono">
                <h4 className="font-['Syne'] font-bold text-base text-red-400 flex items-center gap-2">
                  <X className="w-4 h-4" />
                  What You MUST NEVER Do:
                </h4>
                <ul className="space-y-2 text-[#D6D1C7]">
                  <li>• NO swimming pools, hot tubs, baths, or lakes for 3 weeks</li>
                  <li>• NO direct sunbathing or tanning beds during healing</li>
                  <li>• NO heavy gym equipment rubbing against fresh ink</li>
                  <li>• NO heavy ointments like Vaseline or Neosporin</li>
                </ul>
              </div>
            </div>
          </div>
        ) : (
          /* Tab Content 2: Piercing Aftercare */
          <div className="space-y-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Daily Regimen
                </span>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5]">
                  Sterile Saline Spray
                </h3>
                <p className="text-xs text-[#B3AFA8] leading-relaxed">
                  Clean the piercing 2 times daily using packaged sterile saline spray (0.9% USP Sodium
                  Chloride like NeilMed). Spray front and back, then gently pat dry with non-woven
                  gauze or low-heat hair dryer.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Crucial Rule
                </span>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5]">
                  L.I.T.H.A. Protocol
                </h3>
                <p className="text-xs text-[#B3AFA8] leading-relaxed">
                  "Leave It The Heck Alone". Do NOT twist, rotate, or slide jewelry back and forth.
                  Twisting tears newly formed fistula tissue and introduces bacteria from fingers into
                  the wound channel.
                </p>
              </div>

              <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-3">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Jewelry Maintenance
                </span>
                <h3 className="font-['Syne'] font-bold text-xl text-[#F1EDE5]">
                  Post Downsizing
                </h3>
                <p className="text-xs text-[#B3AFA8] leading-relaxed">
                  Initial jewelry is intentionally fitted with extra length to accommodate swelling.
                  Return to INKSTINCT at the 4–8 week mark for a free professional downsize to prevent
                  crooked migration.
                </p>
              </div>
            </div>

            <div className="p-4 rounded bg-[#161616] border border-[#F1EDE5]/10 text-xs font-mono text-[#8E8A84]">
              <span className="text-[#F1EDE5] font-semibold block mb-1">
                Official Studio Health Advisory:
              </span>
              Never use alcohol, hydrogen peroxide, Bactine, tea tree oil, or antibiotic ointments on
              body piercings. If you experience severe redness, heat, or fever, contact our studio or a
              licensed medical professional immediately.
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
