export interface ImagePromptReference {
  id: string;
  category: string;
  purpose: string;
  gpt25Prompt: string;
  midjourneyV6Prompt: string;
  cameraSettings: string;
  lightingSetup: string;
  colorGrading: string;
}

export const IMAGE_GENERATION_PROMPTS: ImagePromptReference[] = [
  {
    id: 'hero-cinematic',
    category: 'Hero Background / Atmosphere',
    purpose: 'Atmospheric hero background banner showing real craft in motion',
    gpt25Prompt: 'Cinematic ultra-detailed photograph of a custom tattoo artist hand wearing black nitrile gloves, delicately holding a brass rotary tattoo machine over human skin during a session. Single needle tip with glistening carbon black ink droplet. Deep charcoal studio background with subtle warm tungsten filament lamp glow in the distance. Shot on 35mm analog film, Kodak Tri-X 400 aesthetic, shallow depth of field, authentic smoke wisp, fine film grain, art gallery mood.',
    midjourneyV6Prompt: 'cinematic still of tattoo artist working with rotary machine, dark moody tattoo studio, warm amber light and deep shadows, black gloves, micro details on skin and ink, 35mm film photography, Leica M11 --ar 16:9 --style raw --v 6.0',
    cameraSettings: 'Leica M11, Summilux-M 50mm f/1.4, 1/125s, ISO 400',
    lightingSetup: 'Single overhead focused softbox key light + warm 2700K tungsten practical rim light',
    colorGrading: 'Crushed blacks, warm off-white highlights, deep oxblood shadow undertones'
  },
  {
    id: 'studio-interior',
    category: 'Studio Atmosphere',
    purpose: 'Studio experience section showing pristine, welcoming space',
    gpt25Prompt: 'Interior architectural photograph of an upscale modern underground tattoo studio and art gallery in Indianapolis. Polished charcoal concrete floors, matte black acoustic slat wood walls, heavy black leather hydraulic tattoo chairs, stainless steel autoclave and surgical utility carts, framed museum-quality flash art with spotlights. Welcoming, relaxed, spotless medical-grade cleanliness, no clutter. Architectural digest style photography.',
    midjourneyV6Prompt: 'luxury modern tattoo shop interior, dark editorial aesthetic, polished concrete, stainless equipment, warm minimalist lighting, art gallery vibes, immaculate cleanliness --ar 16:9 --v 6.0',
    cameraSettings: 'Sony A7R V, 24-70mm f/2.8 GM II at 28mm, f/8, ISO 100 on tripod',
    lightingSetup: 'Ambient natural window light mixed with ceiling directional 3000K track lighting',
    colorGrading: 'Neutral graphite grays, warm wood accents, pristine chrome reflection highlights'
  },
  {
    id: 'black-grey-realism',
    category: 'Portfolio / Black & Grey',
    purpose: 'Showcasing master-level realism for portfolio and lightbox',
    gpt25Prompt: 'Macro photograph of a fully healed black and grey realism tattoo on a muscular forearm. Portrait of a classical Roman marble sculpture with intricate weathered stone texture and soft liquid smoke weaving through the background. Rich carbon blacks, buttery smooth grey wash transitions, crisp highlights, natural skin texture with subtle pores visible. High-end tattoo editorial publication cover.',
    midjourneyV6Prompt: 'healed black and grey realism tattoo on forearm, Roman sculpture and marble texture, soft whip shading, chiaroscuro lighting, editorial tattoo photography --ar 4:5 --v 6.0',
    cameraSettings: 'Canon EOS R5, RF 100mm f/2.8L Macro IS USM, f/4, 1/160s, ISO 200',
    lightingSetup: 'Diffused 45-degree strip softbox with polarising filter to eliminate skin glare',
    colorGrading: 'True neutral black wash scale, zero color tinting, velvety tonal falloff'
  },
  {
    id: 'piercing-sterile',
    category: 'Piercing Studio',
    purpose: 'Showcasing precision sanitary piercing and luxury jewelry',
    gpt25Prompt: 'High-fashion editorial macro photograph of a perfectly healed curated ear piercing project. Three graduated mirror-polished ASTM F-136 titanium clicker hoops along the outer helix, and a central conch stud set with genuine natural white opal gemstone. Pristine skin, glowing soft illumination, clinical sterile luxury presentation.',
    midjourneyV6Prompt: 'high fashion macro shot of ear piercing, titanium and white opal jewelry, luxury jewelry editorial, soft flattering lighting, clean skin --ar 4:5 --v 6.0',
    cameraSettings: 'Hasselblad X2D 100C, XCD 120mm Macro, f/5.6, ISO 64',
    lightingSetup: 'Twin diffusion panels with soft catchlight reflector',
    colorGrading: 'Crisp cool metallic highlights with warm natural skin tones'
  }
];
