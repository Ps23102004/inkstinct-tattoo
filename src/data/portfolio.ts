export interface PortfolioItem {
  id: string;
  title: string;
  category: 'Black & Grey' | 'Color' | 'Fine Line' | 'Traditional' | 'Lettering' | 'Portrait' | 'Cover-Up' | 'Piercing';
  artist: string;
  artistId: string;
  placement: string;
  tone: 'Black & Grey' | 'Full Color' | 'Sterile Titanium';
  imageUrl: string;
  aspect: 'tall' | 'wide' | 'square';
  description: string;
  tags: string[];
  referencePromptGpt25: string;
}

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'bg-1',
    title: 'Mythic Chronos & Roman Marble',
    category: 'Black & Grey',
    artist: 'Dre / Andre',
    artistId: 'dre',
    placement: 'Outer Forearm & Wrist',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'High-contrast micro-sculpture realism featuring Greek mythological bust textures, aged marble cracking, and dynamic deep shadow gradients.',
    tags: ['realism', 'greek mythology', 'forearm', 'sculpture', 'chicano', 'black & grey'],
    referencePromptGpt25: 'Cinematic photograph of a healed hyper-realistic black and grey tattoo on a man outer forearm. Ancient Greek marble statue portrait of Zeus with flowing beard, dramatic chiaroscuro lighting, deep carbon black ink and smooth silver-grey wash shading. Shot on Leica M11, 50mm Summilux, dark moody studio ambient lighting.'
  },
  {
    id: 'bg-2',
    title: 'Surrealist Raven & Bleeding Flora',
    category: 'Black & Grey',
    artist: 'Dre / Andre',
    artistId: 'dre',
    placement: 'Upper Arm / Shoulder Cap',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    description: 'Dark botanical surrealism merging crow plumage with Victorian botanical engravings and smoky background transitions.',
    tags: ['dark art', 'raven', 'botanical', 'arm sleeve', 'surrealism'],
    referencePromptGpt25: 'Intricate dark blackwork tattoo of an anatomical raven perched amidst wild thorny roses on upper arm deltoid. Jet black stippling, velvety whip shading, ink wash fade. Analog film texture, 35mm grain, moody gallery lighting.'
  },
  {
    id: 'fine-1',
    title: 'Constellation & Micro Wildflowers',
    category: 'Fine Line',
    artist: 'Haley',
    artistId: 'haley',
    placement: 'Inner Forearm',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'Delicate single-needle botanical composition using 03-round-liner precision with botanical accuracy and soft micro-pepper shading.',
    tags: ['fine line', 'minimalist', 'floral', 'single needle', 'inner arm'],
    referencePromptGpt25: 'Clean aesthetic photograph of single-needle fine line floral tattoo on inner forearm. Delicate botanical stems with lavender, chamomile, and tiny geometric celestial stars. Minimalist, crisp 1-round liner detail, soft warm studio lighting.'
  },
  {
    id: 'neo-1',
    title: 'Japanese Oni & Peony Mask',
    category: 'Color',
    artist: 'Carlos',
    artistId: 'carlos',
    placement: 'Thigh / Leg Sleeve',
    tone: 'Full Color',
    imageUrl: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'Saturated crimson and ochre pigments with heavy linework and rich Japanese woodblock styling.',
    tags: ['neo-traditional', 'japanese', 'oni mask', 'color', 'thigh piece'],
    referencePromptGpt25: 'Editorial photo of a vibrant Japanese neo-traditional tattoo on thigh. Crimson red demon Oni mask framed by golden yellow chrysanthemums and charcoal wind bars. Heavy bold outlines, smooth saturated color packing, natural skin sheen.'
  },
  {
    id: 'trad-1',
    title: 'South Indy Panther & Dagger',
    category: 'Traditional',
    artist: 'Cheeto / Cheetoh',
    artistId: 'cheeto',
    placement: 'Bicep',
    tone: 'Full Color',
    imageUrl: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    description: 'Iconic American Traditional design executed with 14-gauge needles, solid spit-shade color blocks, and needle-sharp dagger steel.',
    tags: ['american traditional', 'panther', 'dagger', 'bold color', 'classic flash'],
    referencePromptGpt25: 'Classic American traditional tattoo on bicep of a snarling black panther head pierced by a stainless steel dagger. Primary red roses, mustard yellow highlights, heavy black shading, clean stencil linework.'
  },
  {
    id: 'let-1',
    title: 'Custom Chicano Calligraphy Script',
    category: 'Lettering',
    artist: 'Damian',
    artistId: 'damian',
    placement: 'Chest / Collarbone Arch',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
    description: 'Freehand filigree and West Coast chicano script customized specifically to anatomical bone contours.',
    tags: ['lettering', 'custom script', 'calligraphy', 'chest piece', 'chicano'],
    referencePromptGpt25: 'Hand-drawn custom gothic chicano script tattoo arched across the collarbone. Elegant flourishing swirls, razor thin hairline flourishes, solid black drop shadows, editorial underground tattoo shop photography.'
  },
  {
    id: 'port-1',
    title: 'Cinematic Noir Memorial Portrait',
    category: 'Portrait',
    artist: 'Dre / Andre',
    artistId: 'dre',
    placement: 'Outer Calf',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1560707303-4e980ce876ad?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'Lifelike eye reflections, pores, and atmospheric bokeh shading crafted with multi-pass grey wash sets.',
    tags: ['portrait', 'realism', 'memorial', 'black & grey', 'calf'],
    referencePromptGpt25: 'Hyper-detailed realistic human eye and face memorial portrait tattoo on human skin. Photorealistic eyelashes, soulful catchlight in the pupil, smooth tonal skin gradations, authentic tattoo art studio lighting.'
  },
  {
    id: 'fine-2',
    title: 'Geometric Memento & Serpent',
    category: 'Fine Line',
    artist: 'Haley',
    artistId: 'haley',
    placement: 'Back of Arm / Tricep',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1597848212624-a19eb35e2651?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'Intricate snake scales paired with sacred geometric framing, dotwork gradient fills, and organic curves.',
    tags: ['fine line', 'serpent', 'geometric', 'dotwork', 'tricep'],
    referencePromptGpt25: 'Fine line sacred geometry and coiling viper snake tattoo on back of arm. Precise micro dotwork gradient, crisp mathematical circles and lines, modern contemporary tattoo art.'
  },
  {
    id: 'cov-1',
    title: 'Dark Peony & Crow Metamorphosis',
    category: 'Cover-Up',
    artist: 'Carlos',
    artistId: 'carlos',
    placement: 'Upper Shoulder / Shoulder Blade',
    tone: 'Black & Grey',
    imageUrl: 'https://images.unsplash.com/photo-1542385151-efd9000785a0?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    description: '100% complete coverage of older tribal lettering using layered black botanical densities and dark crow wings without needing laser sessions.',
    tags: ['cover-up', 'botanical', 'crow', 'transformation', 'shoulder'],
    referencePromptGpt25: 'Masterful tattoo cover-up transformation on upper back. Heavy solid black plumage of a raven seamlessly concealing old faded ink underneath, surrounded by deep charcoal peonies and smoke wisps.'
  },
  {
    id: 'pierce-1',
    title: 'Curated Titanium Septum & Nostril Duo',
    category: 'Piercing',
    artist: 'Haley',
    artistId: 'haley',
    placement: 'Facial / Nose',
    tone: 'Sterile Titanium',
    imageUrl: 'https://images.unsplash.com/photo-1570158268183-d296b2892211?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
    description: 'Precision needle piercing styled with mirror-polished ASTM F-136 implant-grade titanium seam ring and matching nostril stud.',
    tags: ['piercing', 'septum', 'nostril', 'implant grade', 'facial piercing'],
    referencePromptGpt25: 'Close-up editorial portrait of an aesthetic facial piercing setup. Polished titanium septum clicker with subtle hammered texture and delicate high-polish nostril stud. Clean medical-grade studio environment, high fashion lighting.'
  },
  {
    id: 'pierce-2',
    title: 'Curated Triple Helix & Conch Gold Suite',
    category: 'Piercing',
    artist: 'Haley',
    artistId: 'haley',
    placement: 'Ear Cartilage',
    tone: 'Sterile Titanium',
    imageUrl: 'https://images.unsplash.com/photo-1535295972055-1c762f4483e5?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'Anatomically mapped triple helix piercing array with threadless bezel-set opals and 14k gold accents.',
    tags: ['curated ear', 'helix', 'conch', 'cartilage', 'gold jewelry'],
    referencePromptGpt25: 'High-end jewelry editorial photograph of a fully healed curated ear piercing project. Three graduated gold hoops along the upper helix, central conch stud with genuine Australian white opal cabochon.'
  },
  {
    id: 'neo-2',
    title: 'Ceremonial Dagger & Serpent Bloom',
    category: 'Color',
    artist: 'Carlos',
    artistId: 'carlos',
    placement: 'Forearm / Flexor',
    tone: 'Full Color',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
    description: 'Rich jewel-tone emerald serpent winding through an ornate ceremonial dagger with gold hilt accents.',
    tags: ['color', 'dagger', 'serpent', 'neo-traditional', 'forearm'],
    referencePromptGpt25: 'Emerald green serpent wrapping around an ornate filigree dagger tattoo on forearm. Saturated teal and olive green scales, bright crimson blood drop, golden brass pommel, rich illustrative tattoo art.'
  }
];
