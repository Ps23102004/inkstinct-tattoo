import React, { useState } from 'react';
import { Sparkles, Check, ArrowRight, UserCheck, RefreshCw } from 'lucide-react';
import { ARTISTS_DATA } from '../data/artists';
import type { Artist } from '../data/artists';

interface FindYourArtistProps {
  onMatchedArtist: (artist: Artist, style: string) => void;
}

export const FindYourArtist: React.FC<FindYourArtistProps> = ({ onMatchedArtist }) => {
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [selectedPlacement, setSelectedPlacement] = useState<string>('');
  const [selectedTone, setSelectedTone] = useState<string>('');
  const [matchedArtist, setMatchedArtist] = useState<Artist | null>(null);

  const styleOptions = [
    { label: 'Black & Grey Realism', targetId: 'dre', desc: 'Sculptures, portraits, shadows & rich wash' },
    { label: 'Color Neo-Traditional', targetId: 'carlos', desc: 'Saturated tones, florals, bold animals' },
    { label: 'Fine Line / Botanicals', targetId: 'haley', desc: 'Single-needle delicacy, micro-detail, flora' },
    { label: 'Dark Lettering & Script', targetId: 'damian', desc: 'Custom gothic, chicano lettering, geometry' },
    { label: 'American Traditional', targetId: 'cheeto', desc: 'Bold lines, iconic flash, panther, daggers' },
    { label: 'Cover-Up / Transformation', targetId: 'carlos', desc: 'Masterfully concealing older ink' },
    { label: 'Body Piercing', targetId: 'haley', desc: 'Curated ear suites, titanium, facial piercings' },
    { label: 'Not Sure Yet', targetId: 'dre', desc: 'Open consultation to explore possibilities' },
  ];

  const placementOptions = [
    'Forearm / Arm Sleeve',
    'Leg / Thigh / Calf',
    'Back / Shoulder',
    'Chest / Ribs',
    'Hand / Micro Placement',
    'Facial / Ear Cartilage',
  ];

  const toneOptions = ['Black & Grey Exclusively', 'Rich Vibrant Color', 'Minimalist / Fine Line', 'Unsure'];

  const handleComputeMatch = () => {
    if (!selectedStyle) return;

    const matchedOption = styleOptions.find((opt) => opt.label === selectedStyle);
    const targetId = matchedOption ? matchedOption.targetId : 'dre';
    const found = ARTISTS_DATA.find((a) => a.id === targetId) || ARTISTS_DATA[0];
    setMatchedArtist(found);
  };

  const handleReset = () => {
    setSelectedStyle('');
    setSelectedPlacement('');
    setSelectedTone('');
    setMatchedArtist(null);
  };

  return (
    <section id="match" className="py-20 bg-[#0B0B0B] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-xl bg-[#141414] border border-[#F1EDE5]/15 shadow-2xl relative overflow-hidden">
          {/* Subtle Accent Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#A82424]/10 rounded-full blur-3xl pointer-events-none" />

          {/* Section Kicker */}
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Matchmaking Engine</span>
          </div>

          <h2 className="font-['Syne'] font-extrabold text-3xl sm:text-4xl text-[#F1EDE5] uppercase tracking-tight">
            Find Your Ideal Artist
          </h2>
          <p className="mt-2 text-sm text-[#8E8A84] max-w-2xl font-sans">
            Tell us what you are thinking and we will point you in the right direction. Match with
            resident artists specializing in your desired style.
          </p>

          {!matchedArtist ? (
            <div className="mt-8 space-y-8">
              {/* Question 1: Style */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#F1EDE5] mb-3 font-semibold">
                  01. What aesthetic style speaks to you?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
                  {styleOptions.map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setSelectedStyle(opt.label)}
                      className={`p-3.5 rounded text-left transition-all border ${
                        selectedStyle === opt.label
                          ? 'bg-[#1C1C1C] border-[#A82424] text-[#F1EDE5] shadow-lg shadow-[#A82424]/10'
                          : 'bg-[#111111] border-[#F1EDE5]/10 text-[#8E8A84] hover:text-[#F1EDE5] hover:border-[#F1EDE5]/25'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-['Syne'] font-bold text-xs uppercase text-[#F1EDE5]">
                          {opt.label}
                        </span>
                        {selectedStyle === opt.label && <Check className="w-3.5 h-3.5 text-[#A82424]" />}
                      </div>
                      <p className="text-[10px] font-sans text-[#8E8A84] leading-snug">{opt.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2: Placement */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#F1EDE5] mb-3 font-semibold">
                  02. Preferred Body Placement?
                </label>
                <div className="flex flex-wrap gap-2">
                  {placementOptions.map((place) => (
                    <button
                      key={place}
                      type="button"
                      onClick={() => setSelectedPlacement(place)}
                      className={`px-3.5 py-2 rounded text-xs font-mono transition-all border ${
                        selectedPlacement === place
                          ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold border-[#F1EDE5]'
                          : 'bg-[#111111] border-[#F1EDE5]/10 text-[#8E8A84] hover:text-[#F1EDE5]'
                      }`}
                    >
                      {place}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 3: Tone */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#F1EDE5] mb-3 font-semibold">
                  03. Color or Black & Grey?
                </label>
                <div className="flex flex-wrap gap-2">
                  {toneOptions.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() => setSelectedTone(tone)}
                      className={`px-3.5 py-2 rounded text-xs font-mono transition-all border ${
                        selectedTone === tone
                          ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold border-[#F1EDE5]'
                          : 'bg-[#111111] border-[#F1EDE5]/10 text-[#8E8A84] hover:text-[#F1EDE5]'
                      }`}
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              </div>

              {/* Match CTA */}
              <div className="pt-4 border-t border-[#F1EDE5]/10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#8E8A84]">
                  {selectedStyle ? `Selected: ${selectedStyle}` : 'Please choose an aesthetic above'}
                </span>
                <button
                  type="button"
                  disabled={!selectedStyle}
                  onClick={handleComputeMatch}
                  className={`flex items-center gap-2 px-6 py-3.5 rounded font-mono text-xs uppercase tracking-wider font-semibold transition-all ${
                    selectedStyle
                      ? 'bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] shadow-lg shadow-[#A82424]/30'
                      : 'bg-[#222222] text-[#666666] cursor-not-allowed'
                  }`}
                >
                  <span>Reveal Matched Artist</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Match Result Card */
            <div className="mt-8 p-6 sm:p-8 rounded bg-[#1A1A1A] border border-[#A82424]/50 animate-fade-in">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#F1EDE5]/10">
                <div className="flex items-center gap-4">
                  <img
                    src={matchedArtist.portrait}
                    alt={matchedArtist.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#A82424]"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-[#A82424]/20 text-[#F1EDE5]">
                        Best Match: 98% Compatibility
                      </span>
                      <span className="text-[10px] font-mono text-green-400 flex items-center gap-1">
                        <UserCheck className="w-3 h-3" />
                        {matchedArtist.bookingStatus}
                      </span>
                    </div>
                    <h3 className="font-['Syne'] font-extrabold text-2xl text-[#F1EDE5] mt-1">
                      {matchedArtist.name}
                    </h3>
                    <p className="text-xs font-mono text-[#8E8A84]">{matchedArtist.role}</p>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 text-xs font-mono text-[#8E8A84] hover:text-[#F1EDE5] p-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Try Again</span>
                </button>
              </div>

              <div className="py-6 space-y-3">
                <p className="text-xs sm:text-sm text-[#D6D1C7] leading-relaxed">
                  Based on your preference for <strong className="text-[#F1EDE5]">{selectedStyle}</strong>{' '}
                  {selectedPlacement && `on your ${selectedPlacement}`}, {matchedArtist.name} is your
                  recommended craftsman. With {matchedArtist.experienceYears}+ years of experience, their
                  portfolio demonstrates proven mastery in this discipline.
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {matchedArtist.specialties.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#111111] text-[#F1EDE5] border border-[#F1EDE5]/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#F1EDE5]/10 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => onMatchedArtist(matchedArtist, selectedStyle)}
                  className="w-full sm:w-auto flex-1 py-3.5 bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-wider font-semibold rounded transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#A82424]/30"
                >
                  <span>Book Consultation With {matchedArtist.name.split('/')[0].trim()}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#141414] hover:bg-[#222222] text-[#D6D1C7] font-mono text-xs uppercase tracking-wider rounded border border-[#F1EDE5]/15"
                >
                  Pick Someone Else
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
