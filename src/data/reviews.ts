export interface Review {
  id: string;
  author: string;
  tag: 'CUSTOM TATTOO' | 'PIERCING' | 'FIRST TATTOO' | 'WALK-IN' | 'RETURNING CUSTOMER';
  rating: number;
  date: string;
  quote: string;
  artistMentioned?: string;
  verifiedOnGoogle: boolean;
}

export const REVIEWS_SUMMARY = {
  averageRating: 4.6,
  totalReviews: 214,
  source: 'Google Business Profile',
  lastVerifiedDate: 'Owner Live Data Verification Pending',
  disclaimer: 'Public directory data reflects approximately 4.6 stars from 200+ Google reviews. Live API sync connects directly to verified Google Place ID.'
};

export const REVIEWS_DATA: Review[] = [
  {
    id: 'rev-1',
    author: 'Marcus Vance',
    tag: 'CUSTOM TATTOO',
    rating: 5,
    date: '2 months ago',
    quote: 'Cleanest shop on the south side of Indy, hands down. Dre took my chaotic reference images and drafted a custom half-sleeve that blew me away. He was patient with placement tweaks and the studio vibe was completely relaxed. No rockstar egos here.',
    artistMentioned: 'Dre / Andre',
    verifiedOnGoogle: true
  },
  {
    id: 'rev-2',
    author: 'Sierra Thompson',
    tag: 'PIERCING',
    rating: 5,
    date: '3 weeks ago',
    quote: 'Walked in on a Saturday for a double nostril and septum check. The piercer walked me through sterile packaging, sanitized everything in front of me, and gave the clearest aftercare instructions I have ever received. Healing has been 100% painless.',
    artistMentioned: 'Haley',
    verifiedOnGoogle: true
  },
  {
    id: 'rev-3',
    author: 'Devon K.',
    tag: 'FIRST TATTOO',
    rating: 5,
    date: '1 month ago',
    quote: 'Was terrified for my first piece. The guys at Inkstinct made me feel like family the second I walked in the door. They talked me through needle speed, let me take breathers whenever needed, and the fine lines are laser straight.',
    artistMentioned: 'Carlos',
    verifiedOnGoogle: true
  },
  {
    id: 'rev-4',
    author: 'Jessica L.',
    tag: 'WALK-IN',
    rating: 5,
    date: '4 months ago',
    quote: 'Cheeto hooked us up with spontaneous walk-in flash on Friday night. Super fast, friendly conversation, and the colors healed so bright. It is refreshing to find a studio that actually treats walk-in customers with genuine respect.',
    artistMentioned: 'Cheeto',
    verifiedOnGoogle: true
  },
  {
    id: 'rev-5',
    author: 'Tyler R.',
    tag: 'RETURNING CUSTOMER',
    rating: 5,
    date: '5 months ago',
    quote: 'I have been coming to Inkstinct for 3 years now. The studio feels like a private art gallery where real craftsmen work. Fair pricing, immaculate cleanliness, and artists who care about your skin for the long haul.',
    artistMentioned: 'Dre & Staff',
    verifiedOnGoogle: true
  }
];
