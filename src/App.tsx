import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { HorizontalPortfolio } from './components/HorizontalPortfolio';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ArtistsSection } from './components/ArtistsSection';
import { FindYourArtist } from './components/FindYourArtist';
import { ServicesSection } from './components/ServicesSection';
import { HowItWorks } from './components/HowItWorks';
import { PiercingSection } from './components/PiercingSection';
import { AftercareHub } from './components/AftercareHub';
import { FlashDropsSection } from './components/FlashDropsSection';
import { StudioExperience } from './components/StudioExperience';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { FAQSection } from './components/FAQSection';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { MobileStickyBar } from './components/MobileStickyBar';
import { BookingConsultationModal } from './components/BookingConsultationModal';
import { AITattooConcierge } from './components/AITattooConcierge';
import { OwnerCMSModal } from './components/OwnerCMSModal';
import type { StudioStatus, ConsultationLead, ConsultationFormData } from './types';
import type { PortfolioItem } from './data/portfolio';
import type { Artist } from './data/artists';
import type { FlashDrop } from './data/flashDrops';

export const App: React.FC = () => {
  // Studio Live Status State
  const [studioStatus, setStudioStatus] = useState<StudioStatus>({
    walkInsActive: true,
    walkInMessage: 'Walk-Ins Welcome Today · 2 Chairs Open',
    chairsAvailable: 2,
    announcement: 'Walk-in chairs currently open for tattoos & piercings. Call (463) 328-3180 for wait times.',
  });

  // Leads Store
  const [leads, setLeads] = useState<ConsultationLead[]>([
    {
      id: 'INK-8291',
      fullName: 'Devon K.',
      phone: '(317) 555-0144',
      email: 'devon@example.com',
      preferredContact: 'Text',
      tattooType: 'New Custom Piece',
      style: 'Black & Grey Realism',
      preferredArtist: 'Dre / Andre',
      placement: 'Outer Forearm',
      approxSize: 'Medium (4 - 7 inches)',
      colorType: 'Black & Grey',
      conceptDescription: 'Greek statue marble portrait with cracked textures and smoke fade.',
      preferredDays: ['Friday', 'Saturday'],
      referenceImages: [],
      consentGiven: true,
      submittedAt: '11:42 AM',
      status: 'New',
      urgencyScore: 'Standard',
      routingTag: 'Realism_Forearm_Standard',
    },
  ]);

  // Modal States
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingInitialData, setBookingInitialData] = useState<Partial<ConsultationFormData>>({});
  const [isAiAssistOpen, setIsAiAssistOpen] = useState(false);
  const [isOwnerCmsOpen, setIsOwnerCmsOpen] = useState(false);
  const [selectedPiece, setSelectedPiece] = useState<PortfolioItem | null>(null);

  // Handlers
  const handleOpenBooking = (initial?: Partial<ConsultationFormData>) => {
    setBookingInitialData(initial || {});
    setIsBookingOpen(true);
  };

  const handleSaveLead = (newLead: ConsultationLead) => {
    setLeads((prev) => [newLead, ...prev]);
  };

  const handleUpdateStudioStatus = (newStatus: Partial<StudioStatus>) => {
    setStudioStatus((prev) => ({ ...prev, ...newStatus }));
  };

  const handleSelectPiece = (piece: PortfolioItem) => {
    setSelectedPiece(piece);
  };

  const handleCloseLightbox = () => {
    setSelectedPiece(null);
  };

  const handleRequestSimilarPiece = (piece: PortfolioItem) => {
    handleOpenBooking({
      style: piece.category === 'Black & Grey' ? 'Black & Grey Realism' : piece.category === 'Color' ? 'Color Neo-Traditional' : piece.category,
      preferredArtist: piece.artist,
      placement: piece.placement,
      colorType: piece.tone === 'Black & Grey' ? 'Black & Grey' : 'Full Color',
      conceptDescription: `Inspired by portfolio piece: ${piece.title} (${piece.category}). Looking for similar anatomical composition.`,
    });
  };

  const handleMatchedArtist = (artist: Artist, style: string) => {
    handleOpenBooking({
      preferredArtist: artist.name,
      style,
      conceptDescription: `Matched via Find Your Artist wizard for ${style}.`,
    });
  };

  const handleClaimFlash = (flash: FlashDrop) => {
    handleOpenBooking({
      style: flash.style,
      preferredArtist: flash.artist,
      placement: flash.recommendedPlacement,
      approxSize: flash.recommendedSize,
      conceptDescription: `Claiming Flash Design: ${flash.title} (${flash.style}) by ${flash.artist}.`,
    });
  };

  const handleSendBriefToBooking = (briefData: Record<string, string>) => {
    handleOpenBooking(briefData as Partial<ConsultationFormData>);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsBookingOpen(false);
        setIsAiAssistOpen(false);
        setIsOwnerCmsOpen(false);
        setSelectedPiece(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F1EDE5] flex flex-col font-sans selection:bg-[#A82424] selection:text-[#F1EDE5]">
      {/* Top Shop Announcement Bar */}
      {studioStatus.announcement && (
        <div className="bg-[#181818] border-b border-[#F1EDE5]/10 text-center py-2 px-4 text-[11px] font-mono text-[#D6D1C7] flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A82424] animate-pulse" />
          <span>{studioStatus.announcement}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar
        studioStatus={studioStatus}
        onOpenBooking={() => handleOpenBooking()}
        onOpenAiAssist={() => setIsAiAssistOpen(true)}
        onOpenOwnerCms={() => setIsOwnerCmsOpen(true)}
      />

      {/* Main Experience Stream */}
      <main className="flex-1">
        {/* 1. Cinematic Hero */}
        <Hero
          studioStatus={studioStatus}
          onExploreArtists={() => scrollToSection('artists')}
          onRequestTattoo={() => handleOpenBooking()}
          onWalkInClick={() => scrollToSection('location')}
          onOpenAiAssist={() => setIsAiAssistOpen(true)}
        />

        {/* 2. Trust Strip */}
        <TrustStrip />

        {/* Horizontal Portfolio Sequence on Desktop */}
        <HorizontalPortfolio
          onSelectPiece={handleSelectPiece}
          onRequestTattoo={() => handleOpenBooking()}
        />

        {/* 3. Featured Work / Editorial Masonry & Lightbox */}
        <PortfolioGallery
          onSelectPiece={handleSelectPiece}
          selectedPiece={selectedPiece}
          onCloseLightbox={handleCloseLightbox}
          onRequestSimilar={handleRequestSimilarPiece}
        />

        {/* 4. Artists Roster */}
        <ArtistsSection
          onSelectArtist={(artist) =>
            handleOpenBooking({ preferredArtist: artist.name, style: artist.specialties[0] })
          }
          onRequestTattooWithArtist={(artist) =>
            handleOpenBooking({ preferredArtist: artist.name, style: artist.specialties[0] })
          }
        />

        {/* 5. Find Your Artist Matchmaking Engine */}
        <FindYourArtist onMatchedArtist={handleMatchedArtist} />

        {/* 6. Services */}
        <ServicesSection
          onStartTattoo={() => handleOpenBooking()}
          onAskPiercing={() => scrollToSection('piercings')}
          onCallShop={() => (window.location.href = 'tel:4633283180')}
        />

        {/* 7. How It Works */}
        <HowItWorks />

        {/* 11. Piercing Sanctuary Section */}
        <PiercingSection
          onAskPiercing={() =>
            handleOpenBooking({ tattooType: 'Piercing Consultation', style: 'Curated Piercing Setup' })
          }
        />

        {/* 12. Aftercare Hub */}
        <AftercareHub />

        {/* 21. Available Flash Drops */}
        <FlashDropsSection onClaimFlash={handleClaimFlash} />

        {/* 14. Studio Experience & Atmosphere */}
        <StudioExperience />

        {/* 13. Authentic Google Reviews */}
        <GoogleReviewsSection />

        {/* 15. FAQ Accordion */}
        <FAQSection />

        {/* 16. Studio Location & Contact */}
        <LocationSection
          studioStatus={studioStatus}
          onRequestTattoo={() => handleOpenBooking()}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* 17. Mobile Sticky Bottom Navigation */}
      <MobileStickyBar onOpenBooking={() => handleOpenBooking()} />

      {/* 8. Multi-Step Consultation & Booking Modal */}
      <BookingConsultationModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onSaveLead={handleSaveLead}
        initialData={bookingInitialData}
      />

      {/* 9. AI Tattoo Concierge (INKSTINCT IDEA ASSIST) */}
      <AITattooConcierge
        isOpen={isAiAssistOpen}
        onClose={() => setIsAiAssistOpen(false)}
        onSendBriefToBooking={handleSendBriefToBooking}
      />

      {/* 20. Owner CMS Modal */}
      <OwnerCMSModal
        isOpen={isOwnerCmsOpen}
        onClose={() => setIsOwnerCmsOpen(false)}
        leads={leads}
        studioStatus={studioStatus}
        onUpdateStudioStatus={handleUpdateStudioStatus}
      />
    </div>
  );
};

export default App;
