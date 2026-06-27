// Catalog of paper airplane designs.
// To add a design: drop a photo in /public/photos and add an entry here.
// When Amazon listings go live, replace `amazonUrl` with the real product link.

export type PriceTier = {
  label: string // e.g. "Single", "10-pack", "Case of 50"
  qty: number
  price: number // USD
}

export type Design = {
  slug: string
  name: string
  theme: string // short tagline e.g. "Brazil Flag", "Pig"
  blurb: string
  description: string
  photos: string[] // paths under /public
  featured?: boolean
  badge?: string // e.g. "New", "Best seller"
  amazonUrl?: string // leave undefined to show "Coming soon"
  priceTiers: PriceTier[]
}

const STANDARD_TIERS: PriceTier[] = [
  { label: 'Single plane', qty: 1, price: 6 },
  { label: '10-pack', qty: 10, price: 45 },
  { label: 'Case of 50', qty: 50, price: 180 },
]

export const designs: Design[] = [
  {
    slug: 'sky-glider',
    name: 'Sky Glider',
    theme: 'Classic teal',
    blurb: 'Our signature long-distance flyer with the teal racing stripes.',
    description:
      'The one that started it all. Clean teal lines wrap across every fold so the pattern stays unbroken from nose to tail. Balanced for slow, floaty glides across the room.',
    photos: ['/photos/plane-grid.png', '/photos/plane-synthwave.png', '/photos/plane-lasers.png'],
    featured: true,
    badge: 'Best seller',
    priceTiers: STANDARD_TIERS,
  },
  {
    slug: 'blueprint',
    name: 'Blueprint',
    theme: 'Engineered look',
    blurb: 'A drafting-table aesthetic — every panel mapped and labeled.',
    description:
      'Inspired by the fold map itself. Blue outlines trace each lettered panel, giving it that "straight off the engineering desk" feel. A favorite for makers and classrooms.',
    photos: ['/photos/plane-synthwave.png', '/photos/plane-grid.png', '/photos/plane-clouds.png'],
    featured: true,
    badge: 'New',
    priceTiers: STANDARD_TIERS,
  },
  {
    slug: 'mint-dart',
    name: 'Mint Dart',
    theme: 'Speed build',
    blurb: 'A tighter nose for fast, straight-line throws.',
    description:
      'Folded a touch sharper at the nose for speed and distance. Same skin system, tuned for kids who want to throw it hard and watch it zip.',
    photos: ['/photos/plane-lasers.png', '/photos/plane-sky.png', '/photos/plane-grid.png'],
    featured: true,
    priceTiers: STANDARD_TIERS,
  },
  {
    slug: 'custom-theme',
    name: 'Your Theme, Your Plane',
    theme: 'Fully custom',
    blurb: 'Tell us a theme — a pet, a flag, a team — we skin a plane around it.',
    description:
      'This is the heart of Kevin’s Paper Airplanes. Pick any theme and we design a custom skin that paints that picture across the whole folded plane. Great for parties, gifts, and team events. Order in bulk by the case.',
    photos: ['/photos/plane-clouds.png', '/photos/plane-sky.png', '/photos/plane-synthwave.png'],
    featured: true,
    badge: 'Made to order',
    priceTiers: [
      { label: 'Custom single', qty: 1, price: 12 },
      { label: 'Custom 10-pack', qty: 10, price: 90 },
      { label: 'Custom case of 50', qty: 50, price: 350 },
    ],
  },
]

export const getDesign = (slug: string) => designs.find((d) => d.slug === slug)
export const featuredDesigns = designs.filter((d) => d.featured)
