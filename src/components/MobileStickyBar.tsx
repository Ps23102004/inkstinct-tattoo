import React from 'react';
import { Phone, Navigation, Calendar } from 'lucide-react';

interface MobileStickyBarProps {
  onOpenBooking: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenBooking }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-[#0B0B0B]/95 backdrop-blur-lg border-t border-[#F1EDE5]/15 px-4 py-2.5 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Shop Button */}
        <a
          href="tel:4633283180"
          className="flex flex-col items-center justify-center min-h-[44px] py-2 px-1 rounded bg-[#161616] border border-[#F1EDE5]/10 text-[#F1EDE5] active:scale-95 transition-transform"
          aria-label="Call Inkstinct Studio"
        >
          <Phone className="w-4 h-4 text-[#A82424] mb-0.5" />
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">
            Call Shop
          </span>
        </a>

        {/* Directions Button */}
        <a
          href="https://maps.google.com/?q=8305+US+31+S+Indianapolis+IN+46227"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[44px] py-2 px-1 rounded bg-[#161616] border border-[#F1EDE5]/10 text-[#F1EDE5] active:scale-95 transition-transform"
          aria-label="Get Directions to 8305 US 31 S Indianapolis"
        >
          <Navigation className="w-4 h-4 text-[#A82424] mb-0.5" />
          <span className="text-[10px] font-mono uppercase tracking-wider font-semibold">
            Directions
          </span>
        </a>

        {/* Book Button */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center min-h-[44px] py-2 px-1 rounded bg-[#A82424] text-[#F1EDE5] active:scale-95 transition-transform shadow-md shadow-[#A82424]/30"
          aria-label="Book Tattoo Consultation"
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span className="text-[10px] font-mono uppercase tracking-wider font-bold">
            Book In
          </span>
        </button>
      </div>
    </div>
  );
};
