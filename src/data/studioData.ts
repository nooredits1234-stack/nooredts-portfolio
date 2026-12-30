/**
 * =====================================================================
 * NOOR EDITS — Easy-to-Update Studio Configuration
 * =====================================================================
 * Edit your contact details, Instagram link, form endpoint, or swap
 * any project video path right here without modifying UI components.
 */

export const STUDIO_CONFIG = {
  brandName: 'NOOR EDITS',
  categoryLabel: 'CREATIVE AD STUDIO',
  tagline: 'Turning Ideas Into Visual Stories.',
  location: 'Pakistan',
  logoPath: '/assets/aistudio/Noor_Edits_Creative_Studio_15891b54.png',

  // Replace with your real professional email address (leave empty string "" until ready)
  email: 'nooredits.1234@gmail.com',
  emailPlaceholderText: '[INSERT YOUR PROFESSIONAL EMAIL]',

  // Replace with your real Instagram profile URL (e.g., "https://instagram.com/nooredits")
  instagramUrl: 'https://www.instagram.com/nooredits1234/',
  instagramPlaceholderText: '[INSERT YOUR INSTAGRAM PROFILE LINK]',

  // Formspree endpoint for direct inquiry form submissions (public form endpoint, no secret keys).
  formEndpoint: 'https://formspree.io/f/xzegoayz',
};

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export interface BrandValue {
  index: string;
  title: string;
  description: string;
}

export const BRAND_VALUES: BrandValue[] = [
  {
    index: '01',
    title: 'Creative Vision',
    description:
      'Every product holds a distinct character. We shape original visual ideas designed to make brands stand out with quiet confidence.',
  },
  {
    index: '02',
    title: 'Visual Excellence',
    description:
      'From lighting direction to pacing and typography, every frame is art-directed to feel intentional, refined, and commercial-ready.',
  },
  {
    index: '03',
    title: 'Story-Driven Advertising',
    description:
      'Rather than listing features, we craft short visual narratives that turn everyday product moments into memorable impressions.',
  },
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  isInsetMedia?: boolean;
  note?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-ugc',
    index: '01',
    title: 'AI UGC-Style Advertisements',
    description:
      'Engaging, natural-looking product advertising concepts built for modern social feeds and authentic viewer connection.',
    image: '/assets/aistudio/Man_applying_skincare_product_eb2f94a5_537f341a.gif',
    imageAlt: 'AI UGC-style skincare product presentation sample',
    isInsetMedia: true,
    note: 'Sample motion preview',
  },
  {
    id: 'cinematic-product',
    index: '02',
    title: 'Cinematic Product Commercials',
    description:
      'Premium product-focused advertisements with cinematic lighting, tactile macro detail, and polished editorial pacing.',
    image: '/assets/posters/aurelle-dropper.jpg',
    imageAlt: 'Close-up glass dropper serum shot representing cinematic product commercials',
  },
  {
    id: 'food-beverage',
    index: '03',
    title: 'Food & Beverage Advertising',
    description:
      'Rich, appetizing commercial concepts crafted to highlight texture, freshness, and sensory warmth for food and drink brands.',
    image: '/assets/posters/crumbs-slice.jpg',
    imageAlt: 'Steaming artisan sourdough loaf being sliced for food advertising',
  },
  {
    id: 'beauty-skincare',
    index: '04',
    title: 'Beauty & Skincare Advertising',
    description:
      'Refined product visuals with soft illumination, water textures, and graceful compositions tailored for beauty labels.',
    image: '/assets/posters/aurelle-poster.jpg',
    imageAlt: 'Frosted ivory face serum bottle with champagne gold dropper',
  },
  {
    id: 'fashion-lifestyle',
    index: '05',
    title: 'Fashion & Lifestyle Advertising',
    description:
      'Stylish visual storytelling that brings garments and everyday objects to life through architecture, light, and movement.',
    image: '/assets/posters/dayform-lifestyle.jpg',
    imageAlt: 'Tailored lifestyle walk carrying an everyday tumbler',
  },
  {
    id: 'creative-concepts',
    index: '06',
    title: 'Creative Ad Concepts',
    description:
      'Original concepts, scripts, storyboards, and cohesive visual direction that give your brand campaign a clear identity.',
    image: '/assets/posters/forma-detail.jpg',
    imageAlt: 'Tailored ivory coat sleeve detail representing creative direction',
  },
];

export type ProjectCategory =
  | 'All'
  | 'Food & Beverage'
  | 'Beauty & Skincare'
  | 'Fragrance'
  | 'Fashion'
  | 'Lifestyle';

export interface PaletteSwatch {
  name: string;
  hex: string;
}

export interface PortfolioProject {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  product?: string;
  visualIdentity?: string;
  tagline?: string;
  style: string;
  format: string;
  duration: string;
  projectType: string;
  shortDescription: string;
  videoSrc?: string; // Set to your uploaded MP4 path when ready
  posterSrc?: string; // Thumbnail extracted from the actual commercial
  palette: PaletteSwatch[];
  accentTheme: string; // Used strictly for the project detail swatch atmosphere
  isPlaceholder?: boolean;
}

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All',
  'Food & Beverage',
  'Beauty & Skincare',
  'Fragrance',
  'Fashion',
  'Lifestyle',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'crumbs-the-bakers',
    number: '01',
    title: 'CRUMBS THE BAKERS',
    category: 'Food & Beverage',
    style: 'Premium Cinematic Bakery Commercial',
    format: 'Vertical 9:16',
    duration: '10 seconds',
    projectType: 'Independent Spec Advertisement',
    tagline: 'The Art of Real Sourdough.',
    visualIdentity:
      'Golden-crusted artisan sourdough rising with warm steam, rustic timber boards, buttered slices, and an inviting bakery table spread.',
    shortDescription:
      'A tactile, golden-hour bakery commercial celebrating slow-baked artisan sourdough crust, steam, and morning warmth.',
    videoSrc: '/assets/aistudio/Baker_slicing_artisan_sourdough___c0d856a2_e9069f99.mp4',
    posterSrc: '/assets/posters/crumbs-poster.jpg',
    palette: [
      { name: 'Crust Gold', hex: '#C89246' },
      { name: 'Timber Brown', hex: '#4A3121' },
      { name: 'Flour Cream', hex: '#EFE3CE' },
    ],
    accentTheme: 'from-[#2A1D12] via-[#17120E] to-[#0B0B0B]',
  },
  {
    id: 'aurelle',
    number: '02',
    title: 'AURELLE',
    category: 'Beauty & Skincare',
    product: 'Hydrating Face Serum',
    visualIdentity: 'Frosted ivory glass bottle with champagne-gold dropper.',
    tagline: 'A Softer Kind of Glow.',
    style: 'Luxury Skincare Commercial',
    format: 'Vertical 9:16',
    duration: '8 seconds',
    projectType: 'Independent Concept Campaign',
    shortDescription:
      'Luminous macro serum drops flowing onto frosted glass, draped champagne silk, and soft ivory lighting.',
    videoSrc: '/assets/aistudio/AURELLE_serum_commercial_production_a0c5c26b_a3432f19.mp4',
    posterSrc: '/assets/posters/aurelle-poster.jpg',
    palette: [
      { name: 'Ivory', hex: '#F3EDE1' },
      { name: 'Champagne', hex: '#D6B46A' },
      { name: 'Beige', hex: '#CBB89D' },
    ],
    accentTheme: 'from-[#2B2418] via-[#171410] to-[#0B0B0B]',
  },
  {
    id: 'noire',
    number: '03',
    title: 'NOIRÉ',
    category: 'Fragrance',
    product: 'Signature Eau de Parfum',
    visualIdentity: 'Matte-black rectangular perfume bottle with silver cap.',
    tagline: 'Leave a Lasting Impression.',
    style: 'Luxury Perfume Commercial',
    format: 'Vertical 9:16',
    duration: '8 seconds',
    projectType: 'Independent Concept Campaign',
    shortDescription:
      'A nocturnal fragrance concept pairing obsidian matte glass, brushed silver, swirling smoke, and deep midnight-blue atmosphere.',
    videoSrc: '/assets/aistudio/Perfume_commercial_storyboard_4349fe96_411e6b22.mp4',
    posterSrc: '/assets/posters/noire-smoke.jpg',
    palette: [
      { name: 'Black', hex: '#0F1012' },
      { name: 'Silver', hex: '#C5CAD2' },
      { name: 'Midnight Blue', hex: '#142038' },
    ],
    accentTheme: 'from-[#0F1A2E] via-[#10131A] to-[#0B0B0B]',
  },
  {
    id: 'forma-atelier',
    number: '04',
    title: 'FORMA ATELIER',
    category: 'Fashion',
    product: 'Contemporary Modest Fashion Collection',
    visualIdentity:
      'Cream tailored outfit, taupe inner styling and sophisticated editorial presentation.',
    tagline: 'Everyday, Elevated.',
    style: 'Premium Fashion Commercial',
    format: 'Vertical 9:16',
    duration: '8 seconds',
    projectType: 'Independent Concept Campaign',
    shortDescription:
      'Sunlit stone colonnades and architectural glass frame sculpted cream tailoring and refined modest silhouettes.',
    videoSrc: '/assets/aistudio/Model_wearing_fashion_outfit_d3f667f5_57c4ce14.mp4',
    posterSrc: '/assets/posters/forma-walk.jpg',
    palette: [
      { name: 'Cream', hex: '#EFE6D5' },
      { name: 'Taupe', hex: '#A89480' },
      { name: 'Dark Brown', hex: '#3D2E25' },
    ],
    accentTheme: 'from-[#261E19] via-[#171412] to-[#0B0B0B]',
  },
  {
    id: 'fresca-fields',
    number: '05',
    title: 'FRESCA FIELDS',
    category: 'Food & Beverage',
    product: 'Sparkling Citrus Drink',
    visualIdentity: 'Transparent glass bottle with citrus-yellow and green label.',
    tagline: 'A Brighter Sip.',
    style: 'Fresh Cinematic Beverage Commercial',
    format: 'Vertical 9:16',
    duration: '8 seconds',
    projectType: 'Independent Concept Campaign',
    shortDescription:
      'Sun-drenched citrus slices, dynamic splash choreography, and effervescent golden pour with condensation detail.',
    videoSrc: '/assets/aistudio/Beverage_commercial_for_FRESCA_F__2aace24d_e35d9efe.mp4',
    posterSrc: '/assets/posters/fresca-poster.jpg',
    palette: [
      { name: 'Citrus Yellow', hex: '#E8C52E' },
      { name: 'Orchard Green', hex: '#2F6F3E' },
      { name: 'Crisp White', hex: '#F6F6F0' },
    ],
    accentTheme: 'from-[#18261B] via-[#131712] to-[#0B0B0B]',
  },
  {
    id: 'dayform',
    number: '06',
    title: 'DAYFORM',
    category: 'Lifestyle',
    product: 'Insulated Travel Tumbler',
    visualIdentity: 'Matte sage-green tumbler with charcoal lid.',
    tagline: 'Carry Your Everyday.',
    style: 'Premium Lifestyle Commercial',
    format: 'Vertical 9:16',
    duration: '8 seconds',
    projectType: 'Independent Concept Campaign',
    shortDescription:
      'A calm everyday carry commercial transitioning from morning desk light to city movement in muted sage and timber tones.',
    videoSrc: '/assets/aistudio/Dayform_travel_tumbler_commercial_37969025_542670da.mp4',
    posterSrc: '/assets/posters/dayform-poster.jpg',
    palette: [
      { name: 'Sage Green', hex: '#556556' },
      { name: 'Cream', hex: '#EAE3D6' },
      { name: 'Charcoal', hex: '#27292A' },
    ],
    accentTheme: 'from-[#1C231D] via-[#141614] to-[#0B0B0B]',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Brand Understanding',
    description:
      'Understanding the product, target audience and advertising objective.',
  },
  {
    number: '02',
    title: 'Creative Direction',
    description:
      'Developing an original visual concept and campaign direction.',
  },
  {
    number: '03',
    title: 'Script & Storyboard',
    description:
      'Planning scenes, storytelling, visual flow and messaging.',
  },
  {
    number: '04',
    title: 'AI-Powered Production',
    description:
      'Creating cinematic visual content using AI-assisted production tools.',
  },
  {
    number: '05',
    title: 'Final Editing & Delivery',
    description:
      'Refining the advertisement and preparing the final video.',
  },
];

export interface WhyChooseItem {
  index: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    index: '01',
    title: 'Creative Concepts Tailored to Products',
    description:
      'Each commercial starts from your product’s own material, mood, and audience rather than repeating generic formulas.',
  },
  {
    index: '02',
    title: 'Cinematic Visual Presentation',
    description:
      'Thoughtful lighting, composition, and pacing that elevate products to look composed and memorable on every screen.',
  },
  {
    index: '03',
    title: 'Attention to Product Consistency',
    description:
      'Careful preservation of packaging shapes, labels, colors, and proportions across every scene of the advertisement.',
  },
  {
    index: '04',
    title: 'Modern AI-Assisted Workflow',
    description:
      'Combining creative direction with modern production tools to visualize ambitious scenes with speed and flexibility.',
  },
  {
    index: '05',
    title: 'Professional Communication',
    description:
      'Clear collaboration, structured milestones, and transparent creative feedback from initial brief through final cut.',
  },
  {
    index: '06',
    title: 'Focus on Memorable Storytelling',
    description:
      'Short-form commercials built to earn attention and leave viewers with a clear emotional impression of your brand.',
  },
];
