import React, { useState } from 'react';
import { Sparkles, X, ArrowRight, ShieldAlert, CheckCircle2, RotateCcw } from 'lucide-react';
import { ARTISTS_DATA } from '../data/artists';

interface AITattooConciergeProps {
  isOpen: boolean;
  onClose: () => void;
  onSendBriefToBooking: (briefData: Record<string, string>) => void;
}

export const AITattooConcierge: React.FC<AITattooConciergeProps> = ({
  isOpen,
  onClose,
  onSendBriefToBooking,
}) => {
  const [step, setStep] = useState(1);
  const [concept, setConcept] = useState('');
  const [placement, setPlacement] = useState('');
  const [size, setSize] = useState('Medium (4 - 7 inches)');
  const [style, setStyle] = useState('Black & Grey Realism');
  const [colorTone, setColorTone] = useState('Black & Grey');
  const [isCoverUp, setIsCoverUp] = useState('No, Fresh Skin');
  const [preferredArtist, setPreferredArtist] = useState('No Preference (Studio Recommendation)');

  if (!isOpen) return null;

  const handleNext = () => setStep((s) => s + 1);
  const handleBack = () => setStep((s) => Math.max(1, s - 1));

  const handleReset = () => {
    setStep(1);
    setConcept('');
    setPlacement('');
  };

  const handleTransferToBooking = () => {
    onSendBriefToBooking({
      conceptDescription: `[AI Idea Assist Brief] Concept: ${concept} | Placement: ${placement} | Size: ${size} | Color: ${colorTone} | Type: ${isCoverUp}`,
      style,
      placement,
      approxSize: size,
      colorType: colorTone === 'Black & Grey' ? 'Black & Grey' : 'Full Color',
      preferredArtist: preferredArtist.includes('Dre') ? 'Dre / Andre' : preferredArtist.includes('Carlos') ? 'Carlos' : preferredArtist.includes('Damian') ? 'Damian' : preferredArtist.includes('Haley') ? 'Haley' : preferredArtist.includes('Cheeto') ? 'Cheeto / Cheetoh' : 'No Preference',
      tattooType: isCoverUp.includes('Cover') ? 'Cover-Up' : 'New Custom Piece',
    });
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0B0B0B]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-w-2xl w-full bg-[#141414] border border-[#F1EDE5]/20 rounded-xl overflow-hidden shadow-2xl relative my-8"
      >
        {/* Header */}
        <div className="p-6 bg-[#181818] border-b border-[#F1EDE5]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-[#A82424]/20 border border-[#A82424]/40 flex items-center justify-center text-[#A82424]">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-['Syne'] font-extrabold text-lg text-[#F1EDE5] tracking-tight">
                INKSTINCT IDEA ASSIST AI
              </h3>
              <p className="text-[11px] font-mono text-[#8E8A84]">
                Conversational Custom Tattoo Brief Generator
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded bg-[#222222] text-[#8E8A84] hover:text-[#F1EDE5] flex items-center justify-center transition-colors"
            aria-label="Close Concierge"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mandatory Safety & Non-Medical / Non-Binding Pricing Disclaimer */}
        <div className="bg-[#1C1616] border-b border-[#A82424]/20 px-6 py-2.5 flex items-center gap-2.5 text-[11px] font-mono text-[#E5A0A0]">
          <ShieldAlert className="w-4 h-4 text-[#A82424] shrink-0" />
          <span>
            Safety Notice: AI does not diagnose skin conditions, evaluate medical safety, or provide
            binding pricing quotes. All final details are confirmed directly with your artist.
          </span>
        </div>

        {/* Conversational Step Flow */}
        <div className="p-6 sm:p-8 space-y-6">
          {step === 1 && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#A82424]">
                Step 1 of 4 · The Concept
              </span>
              <h4 className="font-['Syne'] font-bold text-xl sm:text-2xl text-[#F1EDE5]">
                What are you thinking about getting?
              </h4>
              <p className="text-xs text-[#8E8A84]">
                Describe your ideas, motifs, symbols, or emotional story. (e.g., "A Japanese koi swimming upstream among dark peonies", "A fine line astronomical star map", "A realism pocket watch with wild roses").
              </p>

              <textarea
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                rows={4}
                placeholder="Describe your vision here in plain English..."
                className="w-full p-4 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 focus:border-[#A82424] focus:outline-none text-[#F1EDE5] placeholder-[#555] text-xs font-mono"
              />

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  disabled={!concept.trim()}
                  onClick={handleNext}
                  className={`flex items-center gap-2 px-6 py-3 rounded text-xs font-mono uppercase tracking-wider font-semibold ${
                    concept.trim()
                      ? 'bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5]'
                      : 'bg-[#222] text-[#666] cursor-not-allowed'
                  }`}
                >
                  <span>Next: Placement & Scale</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#A82424]">
                Step 2 of 4 · Anatomy & Dimension
              </span>
              <h4 className="font-['Syne'] font-bold text-xl sm:text-2xl text-[#F1EDE5]">
                Where on your body should this live?
              </h4>

              <div>
                <label className="block text-xs font-mono text-[#D6D1C7] mb-2">
                  Body Placement:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Outer Forearm',
                    'Inner Forearm',
                    'Upper Arm / Bicep',
                    'Shoulder / Back',
                    'Thigh / Leg',
                    'Calf / Shin',
                    'Ribs / Sternum',
                    'Collarbone / Chest',
                    'Hand / Finger',
                    'Undecided',
                  ].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setPlacement(p)}
                      className={`p-2.5 rounded text-xs font-mono text-left border ${
                        placement === p
                          ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold border-[#F1EDE5]'
                          : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10 hover:text-[#F1EDE5]'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-mono text-[#D6D1C7] mb-2">
                  Approximate Dimensions:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    'Small (1 - 3 inches)',
                    'Medium (4 - 7 inches)',
                    'Large (8+ inches / Full Sleeve)',
                  ].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSize(s)}
                      className={`p-2.5 rounded text-xs font-mono text-left border ${
                        size === s
                          ? 'bg-[#1C1C1C] text-[#F1EDE5] border-[#A82424]'
                          : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-between pt-4 border-t border-[#F1EDE5]/10">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2.5 text-xs font-mono text-[#8E8A84] hover:text-[#F1EDE5]"
                >
                  Back
                </button>
                <button
                  type="button"
                  disabled={!placement}
                  onClick={handleNext}
                  className={`flex items-center gap-2 px-6 py-3 rounded text-xs font-mono uppercase tracking-wider font-semibold ${
                    placement
                      ? 'bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5]'
                      : 'bg-[#222] text-[#666] cursor-not-allowed'
                  }`}
                >
                  <span>Next: Aesthetic Style</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-fade-in">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#A82424]">
                Step 3 of 4 · Style & Specialization
              </span>
              <h4 className="font-['Syne'] font-bold text-xl sm:text-2xl text-[#F1EDE5]">
                Style Preferences & Canvas Type
              </h4>

              <div>
                <label className="block text-xs font-mono text-[#D6D1C7] mb-2">
                  Tattoo Style:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    'Black & Grey Realism',
                    'Color Neo-Traditional',
                    'Fine Line / Single Needle',
                    'American Traditional',
                    'Dark Lettering & Script',
                    'Cover-Up Specialist',
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStyle(st)}
                      className={`p-2.5 rounded text-xs font-mono text-left border ${
                        style === st
                          ? 'bg-[#1C1C1C] text-[#F1EDE5] border-[#A82424]'
                          : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                    Ink Tone:
                  </label>
                  <div className="flex gap-2">
                    {['Black & Grey', 'Full Color', 'Unsure'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setColorTone(t)}
                        className={`flex-1 py-2 text-xs font-mono rounded border ${
                          colorTone === t
                            ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold'
                            : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                    Is this a Cover-Up?
                  </label>
                  <div className="flex gap-2">
                    {['No, Fresh Skin', 'Yes, Cover-Up', 'Touch-Up'].map((cu) => (
                      <button
                        key={cu}
                        type="button"
                        onClick={() => setIsCoverUp(cu)}
                        className={`flex-1 py-2 text-xs font-mono rounded border ${
                          isCoverUp === cu
                            ? 'bg-[#F1EDE5] text-[#0B0B0B] font-bold'
                            : 'bg-[#0E0E0E] text-[#8E8A84] border-[#F1EDE5]/10'
                        }`}
                      >
                        {cu}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-[#D6D1C7] mb-1.5">
                  Artist Preference:
                </label>
                <select
                  value={preferredArtist}
                  onChange={(e) => setPreferredArtist(e.target.value)}
                  className="w-full p-3 rounded bg-[#0E0E0E] border border-[#F1EDE5]/15 text-[#F1EDE5] text-xs font-mono"
                >
                  <option value="No Preference (Studio Recommendation)">
                    No Preference — Recommend best available artist
                  </option>
                  {ARTISTS_DATA.map((a) => (
                    <option key={a.id} value={`${a.name} (${a.specialties[0]})`}>
                      {a.name} — {a.specialties[0]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between pt-4 border-t border-[#F1EDE5]/10">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-4 py-2.5 text-xs font-mono text-[#8E8A84] hover:text-[#F1EDE5]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex items-center gap-2 px-6 py-3 rounded bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold"
                >
                  <span>Generate Brief</span>
                  <Sparkles className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            /* Structured Project Brief Result */
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-green-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Project Brief Formatted & Ready
                  </span>
                  <h4 className="font-['Syne'] font-extrabold text-2xl text-[#F1EDE5] mt-1">
                    Your Structured Tattoo Brief
                  </h4>
                </div>
                <button
                  onClick={handleReset}
                  className="text-xs font-mono text-[#8E8A84] hover:text-[#F1EDE5] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Start Over</span>
                </button>
              </div>

              {/* Styled Summary Ticket */}
              <div className="p-6 rounded-lg bg-[#0E0E0E] border border-[#F1EDE5]/20 space-y-4 font-mono text-xs">
                <div className="border-b border-[#F1EDE5]/10 pb-3">
                  <span className="text-[#8E8A84] uppercase text-[10px] block">Concept Idea:</span>
                  <p className="text-[#F1EDE5] font-sans text-sm mt-0.5">{concept}</p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div>
                    <span className="text-[#8E8A84] text-[10px] uppercase block">Placement:</span>
                    <span className="text-[#F1EDE5] font-semibold">{placement}</span>
                  </div>
                  <div>
                    <span className="text-[#8E8A84] text-[10px] uppercase block">Scale:</span>
                    <span className="text-[#F1EDE5]">{size}</span>
                  </div>
                  <div>
                    <span className="text-[#8E8A84] text-[10px] uppercase block">Ink Style:</span>
                    <span className="text-[#F1EDE5]">{style}</span>
                  </div>
                  <div>
                    <span className="text-[#8E8A84] text-[10px] uppercase block">Color Palette:</span>
                    <span className="text-[#F1EDE5]">{colorTone}</span>
                  </div>
                  <div>
                    <span className="text-[#8E8A84] text-[10px] uppercase block">Canvas Type:</span>
                    <span className="text-[#F1EDE5]">{isCoverUp}</span>
                  </div>
                  <div>
                    <span className="text-[#8E8A84] text-[10px] uppercase block">Artist Preference:</span>
                    <span className="text-[#F1EDE5]">{preferredArtist}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={handleTransferToBooking}
                  className="w-full py-4 bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-widest font-semibold rounded transition-all shadow-xl shadow-[#A82424]/30 flex items-center justify-center gap-2"
                >
                  <span>Send This Brief to INKSTINCT</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <p className="text-center text-[11px] font-mono text-[#8E8A84]">
                  This automatically pre-fills the consultation intake form with your specifications.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
