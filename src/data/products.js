/** Shop catalogue. Demo stock: replace with real inventory and photos. */
export const categories = [
  { id: 'all', label: 'Everything' },
  { id: 'toys', label: 'Toys' },
  { id: 'home', label: 'Home & comfort' },
  { id: 'care', label: 'Health & care' },
  { id: 'gifts', label: 'Gift cards' },
];

export const products = [
  {
    slug: 'fleece-bed',
    name: 'Cozy Fleece Bed',
    category: 'home',
    categoryLabel: 'Home & comfort',
    price: 42,
    image: '/products/bed.webp',
    imageAlt: 'Grey bouclé donut pet bed with a plush cream cushion',
    badge: 'New',
    badgeTone: 'sage',
    blurb: 'A washable nest for the serious sleeper.',
    description:
      'A deep, washable fleece nest with a non-slip base. The kind of bed a pet chooses once and then refuses to share with anyone. The bouclé rim gives nervous sleepers something to lean against.',
    details: ['60 × 50 cm', 'Washable cover', 'Non-slip base'],
  },
  {
    slug: 'rope-tug',
    name: 'Rope Tug Toy',
    category: 'toys',
    categoryLabel: 'Toys',
    price: 12,
    image: '/products/rope.webp',
    imageAlt: 'Cream and sage braided cotton rope dog toy',
    badge: 'Best seller',
    badgeTone: 'blush',
    blurb: 'Braided cotton rope for the serious tugger.',
    description:
      'Braided cotton rope with a double knot at each end. Good for tug, better for tossing, and honest about the fact that it will not survive a determined chewer forever. Machine washable.',
    details: ['32 cm', 'Cotton', 'Machine washable'],
  },
  {
    slug: 'woven-collar',
    name: 'Woven Collar',
    category: 'home',
    categoryLabel: 'Home & comfort',
    price: 18,
    image: '/products/collar.webp',
    imageAlt: 'Sage-green woven cotton dog collar with a brass buckle',
    blurb: 'Soft cotton weave with a brass buckle.',
    description:
      'A soft cotton-weave collar with a brass buckle and a small paw rivet. Sized S to L, and yes, matching leads live at the front desk. The weave softens with wear.',
    details: ['S, M, L', 'Cotton & brass', 'Machine washable'],
  },
  {
    slug: 'calming-chews',
    name: 'Calming Chew Set',
    category: 'care',
    categoryLabel: 'Health & care',
    price: 15,
    image: '/products/chews.webp',
    imageAlt: 'Glass jar of amber calming chews with a cream lid',
    badge: 'Vet approved',
    badgeTone: 'sand',
    blurb: 'Chamomile and L-theanine soft chews.',
    description:
      'Soft chews with chamomile and L-theanine for stormy evenings, car rides and the vet visit itself. Ask us during your appointment if you are unsure about dosing.',
    details: ['30 chews', 'Chamomile & L-theanine', 'Dogs over 12 weeks'],
  },
  {
    slug: 'feather-wand',
    name: 'Feather Wand',
    category: 'toys',
    categoryLabel: 'Toys',
    price: 7,
    image: '/products/wand.webp',
    imageAlt: 'Wooden cat wand with soft cream and sage feathers',
    blurb: 'Natural feathers on a flexible wand.',
    description:
      'A flexible wand with natural feathers and a little brass bell. The clinic cat Miso reviews it five stars, twice a day. Put it away between sessions so the magic lasts.',
    details: ['50 cm wand', 'Natural feathers', 'Cats'],
  },
  {
    slug: 'gift-card',
    name: 'PawPals Gift Card',
    category: 'gifts',
    categoryLabel: 'Gift cards',
    price: 25,
    image: '/products/gift-card.svg',
    imageAlt: 'PawPals cream and black gift card',
    blurb: 'A little care, wrapped up.',
    description:
      'For the neighbour with a new puppy, the cat sitter who went above and beyond, or anyone whose pet deserves a small upgrade. Valid for clinic visits and everything on the shelf.',
    details: ['Digital or printed', 'Valid for 12 months', 'Clinic & shop'],
  },
];

export function formatPrice(value) {
  return `$${value.toFixed(0)}`;
}

export function findProduct(slug) {
  return products.find((product) => product.slug === slug);
}
