import React from 'react';
import { Calendar, Clock, Award, ShieldAlert } from 'lucide-react';
import { ARTISTS_DATA } from '../data/artists';
import type { Artist } from '../data/artists';

interface ArtistsSectionProps {
  onSelectArtist: (artist: Artist) => void;
  onRequestTattooWithArtist: (artist: Artist) => void;
}

export const ArtistsSection: React.FC<ArtistsSectionProps> = ({
  onRequestTattooWithArtist,
}) => {
  return (
    <section id="artists" className="py-24 bg-[#0E0E0E] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A82424]" />
            <span>Studio Resident Craftsmen</span>
          </div>
          <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
            Meet The Artists
          </h2>
          <p className="mt-4 text-[#8E8A84] text-sm sm:text-base leading-relaxed">
            From intricate single-needle fine lines to monumentally scaled black & grey realism, each
            practitioner brings dedicated expertise and an ego-free, collaborative approach.
          </p>

          {/* Roster Verification Disclaimer Banner */}
          <div className="mt-6 p-3.5 rounded bg-[#181818] border border-amber-500/30 flex items-start gap-3 text-xs font-mono text-[#D6D1C7]">
            <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-400 block mb-0.5">
                Roster Verification Protocol:
              </span>
              <span>
                Names below reflect artists frequently highlighted in public Google reviews. In
                adherence to studio policy, individual resident status is displayed with demo
                identifiers (ARTIST 01 – 05) until confirmed by ownership.
              </span>
            </div>
          </div>
        </div>

        {/* Artists Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTISTS_DATA.map((artist) => (
            <div
              key={artist.id}
              className="group rounded bg-[#141414] border border-[#F1EDE5]/10 overflow-hidden flex flex-col justify-between hover:border-[#A82424]/60 transition-all duration-300 shadow-xl"
            >
              <div>
                {/* Artist Portrait Container with Desaturated -> Full Color Transition on Hover */}
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0A0A]">
                  <img
                    src={artist.portrait}
                    alt={`${artist.name} - Tattoo Artist at Inkstinct Tattoo`}
                    className="w-full h-full object-cover filter grayscale contrast-125 brightness-90 group-hover:grayscale-0 group-hover:scale-103 group-hover:brightness-100 transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent opacity-90" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 rounded bg-[#0B0B0B]/90 backdrop-blur-sm border border-[#F1EDE5]/20 text-[#F1EDE5] font-bold">
                      {artist.publicHandle}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        artist.bookingStatus === 'Walk-Ins Welcome'
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : 'bg-[#1C1C1C] text-[#D6D1C7] border-[#F1EDE5]/15'
                      }`}
                    >
                      {artist.bookingStatus}
                    </span>
                  </div>

                  {/* Bottom Portrait Tag */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-xs font-mono text-[#A82424] uppercase tracking-wider block">
                      {artist.role}
                    </span>
                    <h3 className="font-['Syne'] font-extrabold text-2xl text-[#F1EDE5] tracking-tight">
                      {artist.name}
                    </h3>
                  </div>
                </div>

                {/* Details Body */}
                <div className="p-6 space-y-4">
                  {/* Bio */}
                  <p className="text-xs sm:text-sm text-[#B3AFA8] leading-relaxed line-clamp-3">
                    {artist.bio}
                  </p>

                  {/* Specialties Pills */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-mono text-[#8E8A84] uppercase tracking-widest block">
                      Specialties
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {artist.specialties.map((spec) => (
                        <span
                          key={spec}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1C1C1C] text-[#D6D1C7] border border-[#F1EDE5]/10"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metrics Bar */}
                  <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#F1EDE5]/10 text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-[#8E8A84]">
                      <Award className="w-3.5 h-3.5 text-[#A82424]" />
                      <span>{artist.experienceYears}+ Years Inking</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#8E8A84]">
                      <Clock className="w-3.5 h-3.5 text-[#A82424]" />
                      <span>{artist.availableDays.join(', ')}</span>
                    </div>
                  </div>

                  {/* Instagram handle */}
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#8E8A84] pt-1">
                    <svg className="w-3.5 h-3.5 text-[#A82424]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <a
                      href={`https://instagram.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#F1EDE5] underline underline-offset-2 decoration-[#F1EDE5]/20 hover:decoration-[#A82424]"
                    >
                      @{artist.instagram}
                    </a>
                  </div>
                </div>
              </div>

              {/* Consultation CTA */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onRequestTattooWithArtist(artist)}
                  className="w-full py-3 bg-[#1C1C1C] hover:bg-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold rounded border border-[#F1EDE5]/15 hover:border-transparent transition-all flex items-center justify-center gap-2 group-hover:shadow-lg"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Consult with {artist.name.split('/')[0].trim()}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
