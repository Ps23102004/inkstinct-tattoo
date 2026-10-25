export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Booking & Walk-Ins' | 'Pricing & Deposits' | 'Preparation & Care' | 'Piercings & Age';
}

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Do you accept walk-ins?',
    answer: 'Yes! Walk-ins are welcomed daily for both tattoos and piercings, subject to artist chair availability. We announce daily walk-in openings on our live indicator and Instagram. For large-scale custom pieces or specific artist preferences, we strongly recommend submitting a consultation request first or calling ahead at (463) 328-3180.',
    category: 'Booking & Walk-Ins'
  },
  {
    id: 'faq-2',
    question: 'How do I book a custom tattoo consultation?',
    answer: 'Simply use our online Consultation Intake system on this site or use our AI Tattoo Concierge to formulate your project brief. Share your concept, placement, approximate dimensions, and inspiration images. We will review your project, match you with the ideal artist, and contact you via your preferred communication method (text, phone, or email) to schedule your private design session.',
    category: 'Booking & Walk-Ins'
  },
  {
    id: 'faq-3',
    question: 'How much does a tattoo cost?',
    answer: 'Tattoo pricing varies depending on scale, placement, detail density, and artist specialization. Small to medium flash designs are quoted as flat rates, while multi-session sleeves and back pieces are priced at custom hourly shop rates. Exact estimates are provided directly by your artist during consultation after evaluating your unique skin and design requirements.',
    category: 'Pricing & Deposits'
  },
  {
    id: 'faq-4',
    question: 'Do I need a deposit to book an appointment?',
    answer: 'Yes. Custom appointments require a non-refundable deposit to secure your chair time and allow your artist to dedicate hours to custom stencil drawing. The deposit is credited toward the final balance of your tattoo session upon completion.',
    category: 'Pricing & Deposits'
  },
  {
    id: 'faq-5',
    question: 'Can I bring my own reference images?',
    answer: 'Absolutely! We encourage clients to upload or bring 2 to 4 reference photos, art styles, or sketches. Our artists will use your references as inspiration to craft a custom, 100% original piece tailored specifically to your body anatomy rather than copying another artist tattoo line-for-line.',
    category: 'Booking & Walk-Ins'
  },
  {
    id: 'faq-6',
    question: 'Do you specialize in cover-ups and re-works?',
    answer: 'Yes. Several of our artists specialize in transforming older, faded, or unwanted tattoos into high-impact botanical, dark blackwork, or neo-traditional artworks. We will evaluate the existing pigmentation in person to advise whether full coverage or partial lightening is optimal.',
    category: 'Booking & Walk-Ins'
  },
  {
    id: 'faq-7',
    question: 'What is the age requirement for tattoos and piercings in Indiana?',
    answer: 'In compliance with Indiana state regulations, you must be at least 18 years of age with a valid government-issued photo ID (Drivers License, State ID, or Passport) to receive a tattoo. For piercings, minors require an accompanying parent/legal guardian with matching documentation and state-compliant identification.',
    category: 'Piercings & Age'
  },
  {
    id: 'faq-8',
    question: 'How should I prepare for my tattoo appointment?',
    answer: 'Get a full night of restful sleep, drink plenty of water 24 hours prior, and eat a hearty meal 1 to 2 hours before arriving. Wear comfortable, loose-fitting clothing that grants easy, unhindered access to the tattoo placement area. Avoid alcohol or blood-thinning medications for at least 24 hours prior.',
    category: 'Preparation & Care'
  },
  {
    id: 'faq-9',
    question: 'How do touch-ups work?',
    answer: 'We stand behind our craftsmanship. Standard touch-ups on fully healed custom tattoos are offered within the first 60 to 90 days of completion, provided official aftercare protocols were adhered to (touch-ups do not apply to hand, finger, or foot friction zones).',
    category: 'Preparation & Care'
  },
  {
    id: 'faq-10',
    question: 'What piercing services and jewelry metals do you use?',
    answer: 'We offer nostril, septum, earlobe, cartilage, helix, tragus, conch, navel, and specialty piercings. We strictly use autoclave-sterilized single-use piercing needles and initial jewelry crafted exclusively from implant-grade ASTM F-136 titanium or nickel-free 14k solid gold to ensure optimal hypoallergenic healing.',
    category: 'Piercings & Age'
  },
  {
    id: 'faq-11',
    question: 'What forms of payment are accepted at INKSTINCT?',
    answer: 'We accept major credit cards (Visa, MasterCard, Amex, Discover), Apple Pay, and cash. Cash is always preferred and greatly appreciated by individual artists.',
    category: 'Pricing & Deposits'
  }
];
