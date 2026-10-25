export interface FlashDrop {
  id: string;
  title: string;
  artist: string;
  artistId: string;
  style: string;
  recommendedPlacement: string;
  recommendedSize: string;
  colorType: 'Black & Grey' | 'Full Color' | 'Both Available';
  status: 'Available' | 'Reserved' | 'Claimed';
  imageUrl: string;
  description: string;
}

export const FLASH_DROPS_DATA: FlashDrop[] = [
  {
    id: 'flash-1',
    title: 'The Stygian Ritual Dagger',
    artist: 'Dre / Andre',
    artistId: 'dre',
    style: 'Dark Blackwork & Stipple',
    recommendedPlacement: 'Outer Forearm, Shin, or Tricep',
    recommendedSize: '6 to 8 inches',
    colorType: 'Black & Grey',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=600&q=80',
    description: 'Intricate filigree hilt with crescent moon pommel and stippled shadow blade.'
  },
  {
    id: 'flash-2',
    title: 'Midnight Luna Moth & Thistle',
    artist: 'Haley',
    artistId: 'haley',
    style: 'Fine Line & Dotwork',
    recommendedPlacement: 'Sternum, Ribs, or Upper Spine',
    recommendedSize: '4 to 6 inches',
    colorType: 'Black & Grey',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=600&q=80',
    description: 'Single-needle botanical flora framing delicate translucent moth wings.'
  },
  {
    id: 'flash-3',
    title: 'Indy Crimson Panther Head',
    artist: 'Cheeto / Cheetoh',
    artistId: 'cheeto',
    style: 'American Traditional',
    recommendedPlacement: 'Bicep, Calf, or Shoulder Cap',
    recommendedSize: '5 to 7 inches',
    colorType: 'Full Color',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=600&q=80',
    description: 'Bold iconic silhouette with heavy black saturation and blood red eye highlights.'
  },
  {
    id: 'flash-4',
    title: 'Sacred Serpent & Chrysanthemum',
    artist: 'Carlos',
    artistId: 'carlos',
    style: 'Neo-Traditional Illustrative',
    recommendedPlacement: 'Forearm, Thigh, or Back of Arm',
    recommendedSize: '7 to 9 inches',
    colorType: 'Both Available',
    status: 'Available',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80',
    description: 'Dynamic coiling anatomy balanced with lush multi-petaled Japanese botanical florals.'
  }
];
