import React from 'react';
import { Sparkles, Shield, Heart, Award } from 'lucide-react';

export const StudioExperience: React.FC = () => {
  return (
    <section className="py-24 bg-[#0B0B0B] border-b border-[#F1EDE5]/10 relative overflow-hidden">
      {/* Background Kinetic Typography */}
      <div className="absolute inset-0 pointer-events-none select-none flex items-center overflow-hidden opacity-5 z-0">
        <div className="animate-marquee-slow whitespace-nowrap">
          <span className="font-['Syne'] font-extrabold text-[12vw] tracking-tighter text-outline-subtle uppercase">
            INK · PIERCE · CREATE · CUSTOM · INDIANAPOLIS · INKSTINCT ·
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>South Indianapolis Sanctuary</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
            A Shop That Feels Like A Studio, <br className="hidden sm:inline" />
            Not A Factory.
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            Forget sterile commercial chains and intimidating biker storefronts. INKSTINCT was founded
            as an intimate, welcoming fine-art haven where conversation flows easily and every piece of
            equipment meets hospital-grade sterility.
          </p>
        </div>

        {/* Visual Storytelling Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-16">
          {/* Main Large Visual */}
          <div className="md:col-span-7 rounded-lg overflow-hidden border border-[#F1EDE5]/10 relative aspect-[16/10] group">
            <img
              src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1200&q=80"
              alt="Inkstinct Tattoo Artist Station and Studio Atmosphere"
              className="w-full h-full object-cover filter contrast-115 brightness-90 group-hover:scale-102 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block mb-1">
                The Environment
              </span>
              <h3 className="font-['Syne'] font-bold text-xl sm:text-2xl text-[#F1EDE5]">
                Private Hydraulic Client Lounges
              </h3>
              <p className="text-xs text-[#8E8A84] mt-1 max-w-md">
                Ergonomic memory-foam seating designed for long sessions, climate controlled with curated ambient audio.
              </p>
            </div>
          </div>

          {/* Side Secondary Visuals */}
          <div className="md:col-span-5 grid grid-cols-1 gap-6">
            <div className="rounded-lg overflow-hidden border border-[#F1EDE5]/10 relative aspect-[16/9] group">
              <img
                src="https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=800&q=80"
                alt="Autoclave and Sterilization Equipment at Inkstinct Tattoo"
                className="w-full h-full object-cover filter contrast-115 brightness-90 group-hover:scale-102 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Equipment
                </span>
                <h4 className="font-['Syne'] font-bold text-base text-[#F1EDE5]">
                  Precision Rotary Machines & Pure Carbon Inks
                </h4>
              </div>
            </div>

            <div className="rounded-lg overflow-hidden border border-[#F1EDE5]/10 relative aspect-[16/9] group">
              <img
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                alt="Gallery Wall Art at Inkstinct Studio"
                className="w-full h-full object-cover filter contrast-115 brightness-90 group-hover:scale-102 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#A82424] block">
                  Art Culture
                </span>
                <h4 className="font-['Syne'] font-bold text-base text-[#F1EDE5]">
                  Original Flash Sheets & Gallery Walls
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Pillars of Studio Culture */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-2">
            <Heart className="w-5 h-5 text-[#A82424]" />
            <h4 className="font-['Syne'] font-bold text-base text-[#F1EDE5]">Welcoming & Ego-Free</h4>
            <p className="text-xs text-[#8E8A84] leading-relaxed">
              First-timers and seasoned collectors are treated with identical warmth, patience, and attentiveness.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-2">
            <Shield className="w-5 h-5 text-[#A82424]" />
            <h4 className="font-['Syne'] font-bold text-base text-[#F1EDE5]">Clinical Sterility</h4>
            <p className="text-xs text-[#8E8A84] leading-relaxed">
              Autoclave spore-tested monthly. All needles and barrier films are single-use and unsealed in your presence.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-2">
            <Award className="w-5 h-5 text-[#A82424]" />
            <h4 className="font-['Syne'] font-bold text-base text-[#F1EDE5]">Custom Hand-Drawn</h4>
            <p className="text-xs text-[#8E8A84] leading-relaxed">
              Zero cookie-cutter internet copies. Every custom design is drawn to harmonize with your body anatomy.
            </p>
          </div>

          <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-2">
            <Sparkles className="w-5 h-5 text-[#A82424]" />
            <h4 className="font-['Syne'] font-bold text-base text-[#F1EDE5]">Relaxed Conversation</h4>
            <p className="text-xs text-[#8E8A84] leading-relaxed">
              Good music, thoughtful conversation, and a calm chair-side presence to ease any session anxieties.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
