import React, { useState } from 'react';
import { ArrowRight, MapPin, Sparkles, Clock, Compass } from 'lucide-react';
import type { StudioStatus } from '../types';

interface HeroProps {
  studioStatus: StudioStatus;
  onExploreArtists: () => void;
  onRequestTattoo: () => void;
  onWalkInClick: () => void;
  onOpenAiAssist: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  studioStatus,
  onExploreArtists,
  onRequestTattoo,
  onWalkInClick,
  onOpenAiAssist,
}) => {
  // Magnetic button displacement state for desktop
  const [btnOffset1, setBtnOffset1] = useState({ x: 0, y: 0 });
  const [btnOffset2, setBtnOffset2] = useState({ x: 0, y: 0 });

  const handleMagneticMove = (
    e: React.MouseEvent<HTMLButtonElement>,
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * 0.18;
    const deltaY = (e.clientY - centerY) * 0.18;
    setter({ x: deltaX, y: deltaY });
  };

  const handleMagneticLeave = (
    setter: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    setter({ x: 0, y: 0 });
  };

  const kineticStream1 = 'INKSTINCT · INDIANAPOLIS · CUSTOM INK · ESTABLISHED · 8305 US 31 S · ';
  const kineticStream2 = 'PIERCE · CREATE · FINE LINE · BLACK & GREY · REALISM · TRADITIONAL · ';

  return (
    <section className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#0B0B0B]">
      {/* Background Studio Photography with Dark Editorial Mask */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=2000&q=85"
          alt="Inkstinct Tattoo Studio Indianapolis Artist Crafting Custom Tattoo"
          className="w-full h-full object-cover object-center opacity-25 filter contrast-125 brightness-75 scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/80 to-[#0B0B0B]/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-transparent to-[#0B0B0B]" />
        <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />
      </div>

      {/* Kinetic Floating Background Typography (Fixes static sliced text issue) */}
      <div className="absolute inset-0 z-0 flex flex-col justify-around pointer-events-none select-none overflow-hidden opacity-10">
        {/* Stream 1 moving right-to-left */}
        <div className="animate-marquee-slow whitespace-nowrap">
          <span className="font-['Syne'] font-extrabold text-[clamp(2.5rem,7vw,7rem)] tracking-widest text-outline-subtle uppercase">
            {kineticStream1.repeat(4)}
          </span>
        </div>

        {/* Stream 2 moving left-to-right */}
        <div className="animate-marquee-reverse whitespace-nowrap -mt-10">
          <span className="font-['Syne'] font-extrabold text-[clamp(2.5rem,7vw,7rem)] tracking-widest text-outline-red uppercase">
            {kineticStream2.repeat(4)}
          </span>
        </div>
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Top Kicker */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161616]/80 border border-[#F1EDE5]/15 text-[11px] font-mono uppercase tracking-widest text-[#D6D1C7] mb-6 shadow-md backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A82424] animate-pulse" />
          <span>ESTABLISHED SOUTH INDIANAPOLIS STUDIO</span>
          <span className="text-[#8E8A84]">·</span>
          <span className="text-[#A82424]">4.6★ GOOGLE VERIFIED</span>
        </div>

        {/* Primary Headline with Vertical Mask Reveal Motion Design */}
        <h1 className="font-['Syne'] font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-[#F1EDE5] leading-[0.95] uppercase max-w-4xl space-y-1">
          <div className="overflow-hidden">
            <span className="animate-mask-line-1">YOUR IDEA.</span>
          </div>
          <div className="overflow-hidden">
            <span className="animate-mask-line-2 text-transparent bg-clip-text bg-gradient-to-r from-[#F1EDE5] via-[#D6D1C7] to-[#8E8A84]">
              YOUR SKIN.
            </span>
          </div>
          <div className="overflow-hidden relative">
            <span className="animate-mask-line-3 relative inline-block">
              YOUR STORY.
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#A82424] to-transparent" />
            </span>
          </div>
        </h1>

        {/* Supporting Line */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-[#B3AFA8] max-w-2xl font-normal leading-relaxed">
          Custom tattoos, precision body piercings, and walk-ins on the south side of Indianapolis.
          Crafted in a relaxed, hygienic art sanctuary.
        </p>

        {/* Animated Stencil Drawing Line */}
        <div className="h-[1px] bg-gradient-to-r from-transparent via-[#A82424] to-transparent my-7 animate-line-draw" />

        {/* Primary & Secondary Call To Action Buttons with Magnetic Desktop Physics */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          {/* Primary CTA (Magnetic) */}
          <button
            onClick={onExploreArtists}
            onMouseMove={(e) => handleMagneticMove(e, setBtnOffset1)}
            onMouseLeave={() => handleMagneticLeave(setBtnOffset1)}
            style={{
              transform: `translate3d(${btnOffset1.x}px, ${btnOffset1.y}px, 0)`,
              transition: btnOffset1.x === 0 ? 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
            }}
            className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-[#F1EDE5] hover:bg-[#FFFFFF] text-[#0B0B0B] px-8 py-4 rounded font-mono text-xs font-bold uppercase tracking-widest transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-95"
          >
            <span>Explore Artists</span>
            <ArrowRight className="w-4 h-4 text-[#A82424] group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Secondary CTA (Magnetic) */}
          <button
            onClick={onRequestTattoo}
            onMouseMove={(e) => handleMagneticMove(e, setBtnOffset2)}
            onMouseLeave={() => handleMagneticLeave(setBtnOffset2)}
            style={{
              transform: `translate3d(${btnOffset2.x}px, ${btnOffset2.y}px, 0)`,
              transition: btnOffset2.x === 0 ? 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)' : 'none',
            }}
            className="w-full sm:w-auto group flex items-center justify-center gap-3 bg-[#1C1C1C] hover:bg-[#262626] border border-[#F1EDE5]/20 hover:border-[#A82424] text-[#F1EDE5] px-8 py-4 rounded font-mono text-xs font-semibold uppercase tracking-widest transition-all active:scale-95"
          >
            <span>Request a Tattoo</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#A82424] group-hover:scale-125 transition-transform" />
          </button>

          {/* Small Utility CTA */}
          <button
            onClick={onWalkInClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 text-xs font-mono text-[#D6D1C7] hover:text-[#F1EDE5] px-4 py-3 underline underline-offset-4 decoration-[#F1EDE5]/30 hover:decoration-[#A82424] transition-all"
          >
            <Compass className="w-3.5 h-3.5 text-[#A82424]" />
            <span>Walk In Today</span>
          </button>
        </div>

        {/* AI Tattoo Concierge Callout Strip */}
        <div className="mt-8 pt-6 border-t border-[#F1EDE5]/10 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-[#8E8A84]">
          <button
            onClick={onOpenAiAssist}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-[#161616] border border-[#F1EDE5]/10 text-[#D6D1C7] hover:border-[#A82424] hover:text-[#F1EDE5] transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#A82424]" />
            <span>Unsure about your concept? Try INKSTINCT Idea Assist AI</span>
          </button>
        </div>

        {/* Studio Location & Live Hours Bar */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-3xl text-left">
          <div className="p-3.5 rounded bg-[#141414]/80 border border-[#F1EDE5]/10 flex items-center gap-3 card-hover-glow">
            <MapPin className="w-4 h-4 text-[#A82424] shrink-0" />
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#8E8A84]">Studio Location</span>
              <span className="text-xs font-medium text-[#F1EDE5]">8305 US 31 S · Indianapolis, IN</span>
            </div>
          </div>

          <div className="p-3.5 rounded bg-[#141414]/80 border border-[#F1EDE5]/10 flex items-center gap-3 card-hover-glow">
            <Clock className="w-4 h-4 text-[#A82424] shrink-0" />
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#8E8A84]">Studio Hours</span>
              <span className="text-xs font-medium text-[#F1EDE5]">Tue – Sat: 12 PM – 8 PM</span>
            </div>
          </div>

          <div className="p-3.5 rounded bg-[#141414]/80 border border-[#F1EDE5]/10 flex items-center gap-3 sm:col-span-2 md:col-span-1 card-hover-glow">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                studioStatus.walkInsActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'
              }`}
            />
            <div>
              <span className="block text-[11px] font-mono uppercase text-[#8E8A84]">Walk-In Status</span>
              <span className="text-xs font-medium text-[#F1EDE5]">{studioStatus.walkInMessage}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
