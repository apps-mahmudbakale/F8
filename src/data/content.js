export const brand = {
  name: 'F8 Media & Events',
  short: 'F8',
  contactEmail: 'hello@f8media.events',
};

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'F8 Imagery', href: '/imagery' },
  { label: 'F8 Media Arts', href: '/media-arts' },
  { label: 'Events', href: '/#events' },
  { label: 'Contact', href: '/#contact' },
];

// Hero slideshow — each slide represents a side of F8.
// NOTE: images are generated placeholders; replace `seed` usage with real
// F8 portfolio photography when assets are delivered.
export const heroSlides = [
  { id: 'weddings', category: 'Weddings & Celebrations', seed: 58, caption: 'Vows, caught in available light' },
  { id: 'portraits', category: 'Portraits', seed: 89, caption: 'Faces, unhurried' },
  { id: 'commercial', category: 'Commercial & Product', seed: 27, caption: 'Objects, elevated' },
  { id: 'fine-art', category: 'Fine-Art Photography', seed: 11, caption: 'The frame as gallery' },
  { id: 'events', category: 'Events & Experiences', seed: 43, caption: 'The night, remembered' },
];

export const about = {
  eyebrow: 'Introducing F8',
  heading: 'One creative house.',
  headingEm: 'Two disciplines.',
  body: [
    'F8 Media & Events is a creative studio built on a simple belief: the photograph, the artwork and the lived moment are the same instinct paying attention.',
    'F8 Imagery handles photography and visual storytelling: weddings, portraits, fashion, products and corporate work. F8 Media Arts is the gallery arm of F8 Media & Events, specializing in fine-art photography, original works and framed pieces for collectors and spaces.',
    'We operate as distinct identities under one roof, sharing the same eye for light, composition and restraint.',
  ],
};

export const divisions = [
  {
    id: 'imagery',
    name: 'F8 Imagery',
    href: '/imagery',
    tagline: 'Photography & visual storytelling',
    description:
      'Professional image creation for weddings, portraits, fashion, lifestyle, product, corporate and event photography — storytelling with exceptional imagery.',
    seed: 27,
    services: ['Weddings', 'Portraits', 'Fashion', 'Lifestyle', 'Products', 'Corporate', 'Events'],
  },
  {
    id: 'media-arts',
    name: 'F8 Media Arts',
    href: '/media-arts',
    tagline: 'Fine art & collectible works',
    description:
      'Fine-art photography, original creative works, collectible prints and framed artworks — made for galleries, collectors and the spaces between.',
    seed: 11,
    services: ['Fine-art photography', 'Original works', 'Collectible prints', 'Framed artworks'],
  },
];

export const capabilities = [
  {
    index: '01',
    title: 'Photography',
    description: 'Weddings, portraits, fashion, lifestyle, product and corporate — every frame composed with intent.',
  },
  {
    index: '02',
    title: 'Fine-Art & Prints',
    description: 'Museum-grade printing, editions and framing for collectors, galleries and hospitality spaces.',
  },
  {
    index: '03',
    title: 'Event Coverage',
    description: 'Multi-camera photo and film documentation for celebrations, launches and live experiences.',
  },
  {
    index: '04',
    title: 'Creative Direction',
    description: 'Art direction, visual identity and experience design — from first sketch to final frame.',
  },
  {
    index: '05',
    title: 'Motion & Digital',
    description: 'Teaser films, social content and interactive visuals that extend the still image into time.',
  },
];

export const events = {
  eyebrow: 'Events & Experiences',
  heading: 'The moment,',
  headingEm: 'lit and remembered.',
  body: 'From candlelit weddings to large-scale launches, F8 covers the full arc of your event — photography, film and on-the-night creative direction that keeps the energy honest and the memories exact.',
  cta: 'Explore Event Services',
  href: '/#contact',
};

export const whyF8 = {
  eyebrow: 'Why F8',
  heading: 'Craft over noise.',
  points: [
    {
      title: 'Visual storytelling',
      text: 'Every frame is edited like a sentence — sequenced, paced and deliberate. We shoot for the story, not the feed.',
    },
    {
      title: 'Attention to detail',
      text: 'Light, grade, print stock, frame finish, delivery timeline. The unseen decisions are where quality lives.',
    },
    {
      title: 'Two disciplines, one eye',
      text: 'Imagery and Media Arts share a single aesthetic — so a wedding album and a gallery print feel like the same hand.',
    },
  ],
};

export const processSteps = [
  {
    index: '01',
    name: 'Discover',
    text: 'We start by understanding your vision — the occasion, the audience, the feeling the images should carry.',
  },
  {
    index: '02',
    name: 'Plan',
    text: 'Moodboards, shot lists, timelines and logistics. Every detail agreed before the camera comes out.',
  },
  {
    index: '03',
    name: 'Create',
    text: 'The shoot, the edit, the print. Production handled end-to-end with a consistent creative eye.',
  },
  {
    index: '04',
    name: 'Deliver',
    text: 'Galleries, albums, prints and files — presented beautifully and on schedule.',
  },
];

// Portfolio grid — placeholder entries until real F8 photography is delivered.
export const portfolioItems = [
  { id: 'w1', category: 'Weddings', seed: 58, ratio: 'aspect-[4/5]', span: '' },
  { id: 'p1', category: 'Portraits', seed: 89, ratio: 'aspect-square', span: 'lg:col-span-2' },
  { id: 'f1', category: 'Fashion', seed: 43, ratio: 'aspect-[3/4]', span: '' },
  { id: 'pr1', category: 'Products', seed: 27, ratio: 'aspect-[4/5]', span: '' },
  { id: 'l1', category: 'Lifestyle', seed: 72, ratio: 'aspect-square', span: '' },
  { id: 'c1', category: 'Corporate', seed: 11, ratio: 'aspect-[3/4]', span: 'lg:col-span-2' },
  { id: 'e1', category: 'Events', seed: 31, ratio: 'aspect-[4/5]', span: '' },
  { id: 'fa1', category: 'Fine Art', seed: 64, ratio: 'aspect-square', span: 'lg:col-span-2' },
];

export const socialLinks = [
  { label: 'Instagram', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'Pinterest', href: '#' },
];
