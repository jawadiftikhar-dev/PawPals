/** Shared collection definitions used on the home page, index and detail pages. */
export const collections = [
  {
    slug: 'dogs-cats',
    title: 'Dogs & cats',
    desc: 'Everyday essentials for every companion.',
    href: '/collections/dogs-cats',
    image: '/collections/dogs-cats.webp',
    alt: 'A golden retriever and a tabby cat resting together on a cream rug in warm afternoon light',
    icon: 'paw',
    intro:
      'The everyday shelf: beds, bowls, walk gear and the small things that make a day easier for a dog or a cat.',
    story:
      'This is the collection we reach for most. Nothing here is a novelty; every piece has a job and has survived a real pet in a real home. Start with the bed, the bowl and the lead, then add the rest slowly.',
    note: '6 essentials · Dogs and cats · Chosen by the clinic team',
    productSlugs: ['fleece-bed', 'ceramic-bowl', 'rope-tug', 'woven-collar', 'meadow-kibble', 'canvas-carrier'],
  },
  {
    slug: 'toys-play',
    title: 'Toys & play',
    desc: 'Tug, chase and a little gentle chaos.',
    href: '/collections/toys-play',
    image: '/collections/toys-play.webp',
    alt: 'A beagle pouncing on a braided rope toy with feathers in the air',
    icon: 'sparkle',
    intro:
      'Play is not a luxury. It is how a pet settles, learns and burns off the energy that otherwise lands on your sofa.',
    story:
      'A small rotation beats a basket of forgotten toys. We keep four things on the shelf: something to tug, something to chase, something to chew and something to solve. Put one away for a week and it feels new again.',
    note: '4 toys · Dogs and cats · Rotate, do not hoard',
    productSlugs: ['rope-tug', 'feather-wand', 'rubber-chew', 'jute-ball'],
  },
  {
    slug: 'home-comfort',
    title: 'Home & comfort',
    desc: 'Soft places to land at the end of the day.',
    href: '/collections/home-comfort',
    image: '/collections/home-comfort.webp',
    alt: 'A grey tabby curled in a fleece cave on a cream sofa',
    icon: 'bed',
    intro:
      'Beds, bowls and quiet corners. The unglamorous things that decide whether a pet settles or paces.',
    story:
      'A nervous pet needs somewhere to hide; a heavy sleeper needs somewhere to sprawl. We look for washable covers, non-slip bases and materials that do not hold a smell. Comfort is practical.',
    note: '4 home pieces · Washable where it matters',
    productSlugs: ['fleece-bed', 'ceramic-bowl', 'slow-feeder', 'felt-cat-cave'],
  },
  {
    slug: 'grooming-care',
    title: 'Grooming & care',
    desc: 'Gentle washes, brushes and daily care.',
    href: '/collections/grooming-care',
    image: '/collections/grooming-care.webp',
    alt: 'A cream terrier being brushed on a wooden grooming table',
    icon: 'scissors',
    intro:
      'The products we use on the grooming table, plus the small routines that keep a coat and a mouth healthier between visits.',
    story:
      'A proper groom is a health check in disguise. These are the soaps, brushes and dental pieces the team reaches for, chosen for sensitive skin and pets who do not enjoy being handled. The grooming studio in Karachi uses the same shelf.',
    note: '3 care pieces · Grooming studio in Karachi',
    productSlugs: ['oatmeal-shampoo', 'bristle-brush', 'dental-kit'],
    serviceHref: '/grooming',
    serviceLabel: 'Grooming & care services',
  },
];

export function findCollection(slug) {
  return collections.find((collection) => collection.slug === slug);
}
