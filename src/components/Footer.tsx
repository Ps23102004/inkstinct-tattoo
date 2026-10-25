import React from 'react';
import { ArrowUp, MapPin, Phone, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const seoLandingPages = [
    { title: 'Tattoo Shop Indianapolis', href: '#work' },
    { title: 'Custom Tattoos South Indy', href: '#services' },
    { title: 'Body Piercing Indianapolis', href: '#piercings' },
    { title: 'Walk-In Tattoos Indy', href: '#location' },
    { title: 'Black & Grey Realism Studio', href: '#work' },
    { title: 'Tattoo Cover-Up Specialists', href: '#services' },
  ];

  return (
    <footer className="bg-[#080808] text-[#F1EDE5] border-t border-[#F1EDE5]/15 pt-16 pb-24 lg:pb-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#F1EDE5]/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#181818] border border-[#F1EDE5]/20 flex items-center justify-center font-['Syne'] font-extrabold text-sm text-[#F1EDE5]">
                IK
              </div>
              <span className="font-['Syne'] font-extrabold text-xl tracking-wider text-[#F1EDE5]">
                INKSTINCT TATTOO
              </span>
            </div>

            <p className="text-xs text-[#8E8A84] leading-relaxed max-w-sm">
              South Indianapolis premier destination for custom tattoo art, fine line precision, and
              sterile body piercings. Founded on the principle of treating body art as enduring craft
              in an ego-free, welcoming atmosphere.
            </p>

            <div className="pt-2 text-xs font-mono text-[#D6D1C7] space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#A82424]" />
                <span>8305 US 31 S, Indianapolis, IN 46227</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#A82424]" />
                <a href="tel:4633283180" className="hover:text-[#A82424] transition-colors">
                  (463) 328-3180
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-[#A82424] uppercase tracking-widest text-[11px] font-bold block">
              Navigation
            </span>
            <ul className="space-y-2 text-[#8E8A84]">
              <li><a href="#work" className="hover:text-[#F1EDE5] transition-colors">Featured Portfolio</a></li>
              <li><a href="#artists" className="hover:text-[#F1EDE5] transition-colors">Resident Artists</a></li>
              <li><a href="#match" className="hover:text-[#F1EDE5] transition-colors">Matchmaking Wizard</a></li>
              <li><a href="#services" className="hover:text-[#F1EDE5] transition-colors">Studio Services</a></li>
              <li><a href="#piercings" className="hover:text-[#F1EDE5] transition-colors">Piercing Sanctuary</a></li>
              <li><a href="#aftercare" className="hover:text-[#F1EDE5] transition-colors">Aftercare Hub</a></li>
            </ul>
          </div>

          {/* Local Indianapolis SEO Pages */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-[#A82424] uppercase tracking-widest text-[11px] font-bold block">
              Indianapolis Specialty Areas
            </span>
            <ul className="space-y-2 text-[#8E8A84]">
              {seoLandingPages.map((p) => (
                <li key={p.title}>
                  <a href={p.href} className="hover:text-[#F1EDE5] transition-colors">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Compliance */}
          <div className="space-y-3 font-mono text-xs">
            <span className="text-[#A82424] uppercase tracking-widest text-[11px] font-bold block">
              Hours of Operation
            </span>
            <div className="text-[#8E8A84] space-y-1 text-[11px]">
              <div>Tue – Sat: 12:00 PM – 8:00 PM</div>
              <div>Sun – Mon: Walk-Ins & Appts</div>
            </div>

            <div className="pt-3">
              <span className="text-[#D6D1C7] flex items-center gap-1.5 text-[10px]">
                <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                Indiana Health Dept. Compliant
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Sub-bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#8E8A84]">
          <p>
            © {new Date().getFullYear()} INKSTINCT TATTOO. All rights reserved. 8305 US 31 S, Indianapolis, IN.
          </p>

          <div className="flex items-center gap-6">
            <span className="text-[10px] text-[#666]">
              Demo Architecture & Prototype
            </span>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#F1EDE5] hover:text-[#A82424] transition-colors"
              aria-label="Back to Top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
