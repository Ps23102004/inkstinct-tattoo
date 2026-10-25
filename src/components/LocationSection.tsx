import React from 'react';
import { MapPin, Phone, Clock, Navigation, ExternalLink, Calendar } from 'lucide-react';
import type { StudioStatus } from '../types';

interface LocationSectionProps {
  studioStatus: StudioStatus;
  onRequestTattoo: () => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  studioStatus,
  onRequestTattoo,
}) => {
  return (
    <section id="location" className="py-24 bg-[#0B0B0B] border-b border-[#F1EDE5]/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Studio Contact & Hours Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A82424] mb-3">
                <MapPin className="w-3.5 h-3.5" />
                <span>South Indianapolis Destination</span>
              </div>
              <h2 className="font-['Syne'] font-extrabold text-4xl sm:text-5xl text-[#F1EDE5] uppercase tracking-tight">
                Visit The Studio
              </h2>
              <p className="mt-3 text-sm text-[#8E8A84] leading-relaxed">
                Conveniently located along US 31 South in Indianapolis, with ample private parking and
                easy highway access.
              </p>
            </div>

            {/* Address Box */}
            <div className="p-6 rounded-lg bg-[#141414] border border-[#F1EDE5]/10 space-y-4 font-mono text-xs">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#A82424] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#8E8A84] block text-[10px] uppercase">Physical Address:</span>
                  <span className="text-sm font-['Syne'] font-bold text-[#F1EDE5] block mt-0.5">
                    INKSTINCT TATTOO
                  </span>
                  <span className="text-[#D6D1C7] text-xs">
                    8305 US 31 S, Indianapolis, IN 46227
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-[#F1EDE5]/10">
                <Phone className="w-4 h-4 text-[#A82424] shrink-0" />
                <div>
                  <span className="text-[#8E8A84] block text-[10px] uppercase">Direct Studio Phone:</span>
                  <a
                    href="tel:4633283180"
                    className="text-[#F1EDE5] font-bold text-sm hover:text-[#A82424] transition-colors"
                  >
                    (463) 328-3180
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-[#F1EDE5]/10">
                <Clock className="w-4 h-4 text-[#A82424] shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#8E8A84] block text-[10px] uppercase">Operating Hours:</span>
                  <div className="text-[#D6D1C7] text-xs space-y-1 mt-1">
                    <div className="flex justify-between gap-6">
                      <span>Tuesday – Saturday:</span>
                      <span className="text-[#F1EDE5] font-semibold">12:00 PM – 8:00 PM</span>
                    </div>
                    <div className="flex justify-between gap-6">
                      <span>Sunday – Monday:</span>
                      <span className="text-[#8E8A84]">Walk-Ins & Appointments</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-[#8E8A84] block mt-1.5 italic">
                    *Hours confirmed with shop management. Holiday hours announced on Instagram.
                  </span>
                </div>
              </div>
            </div>

            {/* Live Indicator Banner */}
            <div
              className="p-4 rounded-lg border flex items-center justify-between text-xs font-mono"
              style={{
                backgroundColor: studioStatus.walkInsActive ? 'rgba(34, 197, 94, 0.08)' : 'rgba(239, 68, 68, 0.08)',
                borderColor: studioStatus.walkInsActive ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)',
              }}
            >
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    studioStatus.walkInsActive ? 'bg-green-500 animate-ping' : 'bg-red-500'
                  }`}
                />
                <span className={studioStatus.walkInsActive ? 'text-green-400 font-semibold' : 'text-red-400'}>
                  {studioStatus.walkInMessage}
                </span>
              </div>
              <span className="text-[10px] text-[#8E8A84]">Updated Today</span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=8305+US+31+S+Indianapolis+IN+46227"
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-4 rounded bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#A82424]/20"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href="tel:4633283180"
                className="py-3.5 px-4 rounded bg-[#1C1C1C] hover:bg-[#282828] border border-[#F1EDE5]/15 text-[#F1EDE5] font-mono text-xs uppercase tracking-wider font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#A82424]" />
                <span>Call Shop</span>
              </a>
            </div>
          </div>

          {/* Interactive Visual Map Card Column */}
          <div className="lg:col-span-7">
            <div className="rounded-xl bg-[#141414] border border-[#F1EDE5]/15 overflow-hidden shadow-2xl relative">
              {/* Map Canvas Simulation */}
              <div className="relative aspect-[16/11] bg-[#0E0E0E] flex items-center justify-center overflow-hidden">
                {/* Stylized Dark Cartography SVG Graphic */}
                <svg
                  className="w-full h-full opacity-35"
                  viewBox="0 0 800 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M 50 150 Q 250 100 450 200 T 750 350" stroke="#333" strokeWidth="4" />
                  <path d="M 100 450 L 350 200 L 700 100" stroke="#262626" strokeWidth="3" />
                  <path d="M 400 0 L 400 500" stroke="#3A3A3A" strokeWidth="6" strokeDasharray="10 5" />
                  {/* Highway Marker Label */}
                  <text x="415" y="60" fill="#666" fontSize="14" fontFamily="monospace">
                    US 31 SOUTH (INDY)
                  </text>
                  <text x="415" y="460" fill="#666" fontSize="14" fontFamily="monospace">
                    SOUTHPORT / GREENWOOD
                  </text>
                  <circle cx="400" cy="250" r="14" fill="#A82424" fillOpacity="0.4" />
                  <circle cx="400" cy="250" r="6" fill="#A82424" />
                </svg>

                {/* Pin Card Callout */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 rounded-lg bg-[#0B0B0B]/95 border border-[#A82424] shadow-2xl text-center max-w-xs backdrop-blur-md">
                  <div className="w-8 h-8 rounded-full bg-[#A82424]/20 border border-[#A82424] text-[#A82424] mx-auto flex items-center justify-center mb-2">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <h4 className="font-['Syne'] font-extrabold text-sm text-[#F1EDE5] tracking-wide">
                    INKSTINCT TATTOO
                  </h4>
                  <p className="text-[11px] font-mono text-[#D6D1C7] mt-1">
                    8305 US 31 S, Indianapolis
                  </p>
                  <a
                    href="https://maps.google.com/?q=8305+US+31+S+Indianapolis+IN+46227"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-mono text-[#A82424] hover:underline mt-2"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* Corner Coordinates Watermark */}
                <div className="absolute bottom-3 left-3 text-[10px] font-mono text-[#8E8A84] bg-[#0B0B0B]/80 px-2 py-1 rounded border border-[#F1EDE5]/10">
                  LAT: 39.6468° N · LONG: 86.1311° W
                </div>
              </div>

              {/* Bottom Quick Bar */}
              <div className="p-4 bg-[#181818] border-t border-[#F1EDE5]/10 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <span className="text-[#8E8A84]">Free Client Parking in Front & Rear</span>
                <button
                  onClick={onRequestTattoo}
                  className="text-[#A82424] hover:underline font-semibold flex items-center gap-1"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Schedule Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
