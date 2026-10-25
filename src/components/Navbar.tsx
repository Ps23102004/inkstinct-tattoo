import React, { useState, useEffect } from 'react';
import { Phone, Calendar, Volume2, VolumeX, Menu, X, Shield, Sparkles } from 'lucide-react';
import type { StudioStatus } from '../types';
import { studioAudio } from '../utils/audio';

interface NavbarProps {
  studioStatus: StudioStatus;
  onOpenBooking: (initialData?: Record<string, string>) => void;
  onOpenAiAssist: () => void;
  onOpenOwnerCms: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  studioStatus,
  onOpenBooking,
  onOpenAiAssist,
  onOpenOwnerCms,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioActive, setAudioActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const active = studioAudio.toggle();
    setAudioActive(active);
  };

  const navLinks = [
    { label: 'Work', href: '#work' },
    { label: 'Artists', href: '#artists' },
    { label: 'Services', href: '#services' },
    { label: 'Piercings', href: '#piercings' },
    { label: 'Aftercare', href: '#aftercare' },
    { label: 'Location', href: '#location' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B0B0B]/90 backdrop-blur-md border-b border-[#F1EDE5]/10 py-3 shadow-2xl'
            : 'bg-gradient-to-b from-[#0B0B0B]/90 via-[#0B0B0B]/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="group flex items-center gap-3">
              <div className="w-9 h-9 rounded-sm bg-[#181818] border border-[#F1EDE5]/20 flex items-center justify-center relative overflow-hidden group-hover:border-[#A82424] transition-colors">
                <span className="font-['Syne'] font-extrabold text-base tracking-tighter text-[#F1EDE5]">IK</span>
                <span className="absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full bg-[#A82424]"></span>
              </div>
              <div>
                <span className="font-['Syne'] font-extrabold text-lg sm:text-xl tracking-wider text-[#F1EDE5] flex items-center gap-1.5">
                  INKSTINCT
                  <span className="text-xs px-1.5 py-0.5 rounded bg-[#A82424]/20 border border-[#A82424]/40 text-[#F1EDE5] tracking-widest uppercase font-mono text-[9px]">
                    INDY
                  </span>
                </span>
                <span className="block text-[10px] uppercase font-mono tracking-widest text-[#8E8A84] -mt-0.5">
                  8305 US 31 S · Tattoo & Piercing
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 whitespace-nowrap">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-xs uppercase tracking-widest font-mono text-[#D6D1C7] hover:text-[#F1EDE5] hover:border-b hover:border-[#A82424] transition-all py-1"
                >
                  {link.label}
                </a>
              ))}

              {/* AI Concierge Trigger */}
              <button
                onClick={onOpenAiAssist}
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-mono text-[#F1EDE5] bg-[#1E1E1E] hover:bg-[#2A2A2A] border border-[#F1EDE5]/20 px-3 py-1.5 rounded transition-all group"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#A82424] group-hover:scale-110 transition-transform" />
                <span>AI Concierge</span>
              </button>
            </nav>

            {/* Right Quick Actions */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Audio Ambience Toggle */}
              <button
                onClick={toggleSound}
                className="hidden md:flex items-center gap-1.5 text-[11px] font-mono px-2.5 py-1.5 rounded bg-[#181818] border border-[#F1EDE5]/10 text-[#8E8A84] hover:text-[#F1EDE5] hover:border-[#F1EDE5]/30 transition-all shrink-0"
                title={audioActive ? 'Mute Studio Ambience' : 'Play Cinematic Studio Ambience'}
              >
                {audioActive ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#A82424] animate-pulse" />
                    <span className="text-[#A82424]">Sound On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span>Ambience</span>
                  </>
                )}
              </button>

              {/* Live Walk-In Pill */}
              <div
                className="hidden 2xl:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono border whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: studioStatus.walkInsActive ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  borderColor: studioStatus.walkInsActive ? 'rgba(34, 197, 94, 0.3)' : 'rgba(239, 68, 68, 0.3)',
                  color: studioStatus.walkInsActive ? '#4ade80' : '#f87171',
                }}
              >
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    studioStatus.walkInsActive ? 'bg-green-500 animate-ping' : 'bg-red-500'
                  }`}
                />
                <span>{studioStatus.walkInMessage}</span>
              </div>

              {/* Call Shop Button */}
              <a
                href="tel:4633283180"
                className="hidden sm:flex items-center gap-1.5 text-xs font-mono px-3 py-2 rounded bg-[#161616] border border-[#F1EDE5]/15 text-[#F1EDE5] hover:border-[#F1EDE5]/40 transition-colors whitespace-nowrap shrink-0"
                aria-label="Call Inkstinct Tattoo at (463) 328-3180"
              >
                <Phone className="w-3.5 h-3.5 text-[#A82424]" />
                <span className="font-semibold">(463) 328-3180</span>
              </a>

              {/* Primary Consultation CTA */}
              <button
                onClick={() => onOpenBooking()}
                className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold font-mono bg-[#A82424] hover:bg-[#C42B2B] text-[#F1EDE5] px-3.5 sm:px-4 py-2 rounded transition-all shadow-lg shadow-[#A82424]/20 active:scale-95 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Request Tattoo</span>
                <span className="sm:hidden">Book</span>
              </button>

              {/* Owner CMS Mode demo toggle button */}
              <button
                onClick={onOpenOwnerCms}
                className="text-[#8E8A84] hover:text-[#F1EDE5] p-2 rounded hover:bg-[#1E1E1E] transition-colors shrink-0"
                title="Studio Owner Demo Mode"
                aria-label="Studio Owner Demo Mode"
              >
                <Shield className="w-4 h-4" />
              </button>

              {/* Mobile Menu Hamburger */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden text-[#F1EDE5] p-2 rounded hover:bg-[#1E1E1E] transition-colors shrink-0"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 xl:hidden bg-[#0B0B0B]/98 backdrop-blur-xl pt-24 px-6 flex flex-col justify-between pb-8 border-b border-[#F1EDE5]/10 animate-fade-in">
          <div className="space-y-4">
            <div className="pb-4 border-b border-[#F1EDE5]/10 flex items-center justify-between">
              <span className="text-xs font-mono text-[#8E8A84] uppercase tracking-widest">
                Navigation Menu
              </span>
              <div className="flex items-center gap-1.5 text-xs text-green-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                <span>{studioStatus.walkInMessage}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 py-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-3 rounded bg-[#161616] border border-[#F1EDE5]/10 text-sm font-['Syne'] font-semibold tracking-wider text-[#F1EDE5] hover:border-[#A82424] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-2 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAiAssist();
                }}
                className="w-full flex items-center justify-center gap-2 p-3 rounded bg-[#1E1E1E] border border-[#F1EDE5]/20 text-[#F1EDE5] text-xs font-mono uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4 text-[#A82424]" />
                <span>Launch AI Tattoo Concierge</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full flex items-center justify-center gap-2 p-3.5 rounded bg-[#A82424] text-[#F1EDE5] text-xs font-mono uppercase tracking-wider font-semibold shadow-lg shadow-[#A82424]/30"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Tattoo Consultation</span>
              </button>
            </div>
          </div>

          <div className="pt-6 border-t border-[#F1EDE5]/10 text-center space-y-2">
            <a
              href="tel:4633283180"
              className="inline-flex items-center gap-2 text-sm font-mono text-[#F1EDE5]"
            >
              <Phone className="w-4 h-4 text-[#A82424]" />
              <span>(463) 328-3180</span>
            </a>
            <p className="text-[11px] font-mono text-[#8E8A84]">
              8305 US 31 S · Indianapolis, IN 46227
            </p>
          </div>
        </div>
      )}
    </>
  );
};
