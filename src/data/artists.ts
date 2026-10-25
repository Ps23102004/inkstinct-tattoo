export interface Artist {
  id: string;
  name: string;
  publicHandle: string;
  role: string;
  specialties: string[];
  experienceYears: number;
  availableDays: string[];
  bookingStatus: 'Open for Consultations' | 'Walk-Ins Welcome' | 'Limited Waitlist';
  bio: string;
  portrait: string;
  portfolioHighlightIds: string[];
  instagram: string;
  verificationStatus: 'demo_placeholder_pending_owner';
}

export const ARTISTS_DATA: Artist[] = [
  {
    id: 'dre',
    name: 'Dre / Andre',
    publicHandle: 'ARTIST 01',
    role: 'Senior Tattoo Artist',
    specialties: ['Black & Grey Realism', 'Dark Surrealism', 'Large Scale Sleeves', 'Portraits'],
    experienceYears: 9,
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    bookingStatus: 'Open for Consultations',
    bio: 'Renowned in local Indianapolis reviews for high-contrast black & grey realism, depth, and patient, collaborative consultation sessions. Specializes in translating personal stories into enduring monumental sleeve art.',
    portrait: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&q=80',
    portfolioHighlightIds: ['bg-1', 'bg-2', 'port-1'],
    instagram: 'inkstinct_dre_indy',
    verificationStatus: 'demo_placeholder_pending_owner'
  },
  {
    id: 'carlos',
    name: 'Carlos',
    publicHandle: 'ARTIST 02',
    role: 'Custom Tattoo Artist',
    specialties: ['Color Neo-Traditional', 'Illustrative Botanicals', 'Japanese Influences', 'Cover-Ups'],
    experienceYears: 7,
    availableDays: ['Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    bookingStatus: 'Open for Consultations',
    bio: 'Celebrated for vivid ink saturation and bold, clean lines that hold up for decades. Expert in transforming older, unwanted pieces into breathtaking illustrative cover-ups.',
    portrait: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    portfolioHighlightIds: ['neo-1', 'neo-2', 'cov-1'],
    instagram: 'carlos_inkstinct',
    verificationStatus: 'demo_placeholder_pending_owner'
  },
  {
    id: 'damian',
    name: 'Damian',
    publicHandle: 'ARTIST 03',
    role: 'Tattoo Specialist',
    specialties: ['Dark Lettering & Script', 'Geometric Blackwork', 'Fine Line', 'Micro-Detail'],
    experienceYears: 6,
    availableDays: ['Tue', 'Thu', 'Fri', 'Sat'],
    bookingStatus: 'Walk-Ins Welcome',
    bio: 'Precision-first artist focused on custom gothic and calligraphic typography, razor-sharp geometric sacred geometry, and modern fine-line blackwork.',
    portrait: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    portfolioHighlightIds: ['let-1', 'let-2', 'fine-1'],
    instagram: 'damian_ink_indy',
    verificationStatus: 'demo_placeholder_pending_owner'
  },
  {
    id: 'haley',
    name: 'Haley',
    publicHandle: 'ARTIST 04',
    role: 'Fine Line & Piercing Specialist',
    specialties: ['Fine Line Botanicals', 'Micro-Realism', 'Curated Ear Piercing', 'Single Needle'],
    experienceYears: 5,
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat'],
    bookingStatus: 'Open for Consultations',
    bio: 'Specializing in delicate, needle-fine botanical compositions, animal portraits, and anatomical body piercings with medical-grade titanium and 14k gold jewelry styling.',
    portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    portfolioHighlightIds: ['fine-2', 'pierce-1', 'pierce-2'],
    instagram: 'haley_inkstinct_studio',
    verificationStatus: 'demo_placeholder_pending_owner'
  },
  {
    id: 'cheeto',
    name: 'Cheeto / Cheetoh',
    publicHandle: 'ARTIST 05',
    role: 'Traditional & Flash Master',
    specialties: ['American Traditional', 'Bold Color Flash', 'Same-Day Walk-Ins', 'Pop Culture Tattoos'],
    experienceYears: 8,
    availableDays: ['Tue', 'Wed', 'Fri', 'Sat', 'Sun'],
    bookingStatus: 'Walk-Ins Welcome',
    bio: 'The South Indy shop favorite for lightning-fast walk-ins, heavy black outlines, timeless American traditional iconography, and conversational, lighthearted chair-side demeanor.',
    portrait: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    portfolioHighlightIds: ['trad-1', 'trad-2', 'flash-1'],
    instagram: 'cheeto_tattoos_indy',
    verificationStatus: 'demo_placeholder_pending_owner'
  }
];
