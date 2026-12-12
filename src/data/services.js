/** The eight core services, grouped the way the clinic's day is organised. */
export const serviceGroups = [
  {
    id: 'wellness',
    title: 'Wellness & prevention',
    summary: 'The routine visits that keep small problems small.',
    services: [
      {
        name: 'Puppy first visit',
        desc: 'A gentle first exam, the vaccine and worming plan, and a room full of treats for the newest member of the family.',
        note: '45 min',
        price: 5000,
        passSlug: 'puppy-first-visit',
      },
      {
        name: 'Annual wellness',
        desc: 'The yearly nose-to-tail check, vaccine review, weight check and a written plan for the year ahead.',
        note: '30 min',
        price: 6500,
        passSlug: 'annual-wellness',
      },
    ],
  },
  {
    id: 'dental-senior',
    title: 'Dental & senior care',
    summary: 'The checks that matter more as the years go on.',
    services: [
      {
        name: 'Dental care plan',
        desc: 'A dental chart, gum assessment, scale and polish plan, plus the two-minute home routine that actually works.',
        note: '45 min',
        price: 8000,
        passSlug: 'dental-care-plan',
      },
      {
        name: 'Senior wellness',
        desc: 'More time for the older companion: mobility, bloodwork, comfort and the small changes worth noticing.',
        note: '45 min',
        price: 7500,
        passSlug: 'senior-wellness',
      },
    ],
  },
  {
    id: 'outdoors',
    title: 'Outdoors & training',
    summary: 'Lead skills for the everyday walk.',
    services: [
      {
        name: 'Walk & train',
        desc: 'Loose-lead basics, recall games and confidence around the ordinary distractions of an Islamabad street.',
        note: '45 min',
        price: 5500,
        passSlug: 'walk-and-train',
      },
    ],
  },
  {
    id: 'gifting',
    title: 'Gifting',
    summary: 'For the pet person who already has everything.',
    services: [
      {
        name: 'Gift a visit',
        desc: 'A flexible gift card from Rs 5,000, ready to use on a visit, a groom or the shelf.',
        note: '12 months',
        price: 'Rs 5,000+',
        passSlug: 'gift-card',
      },
      {
        name: 'Gift a year',
        desc: 'A Rs 10,000 gift card for a proper dental clean, a groom and a small shelf haul.',
        note: '12 months',
        price: 'Rs 10,000',
        passSlug: 'gift-card-10000',
      },
      {
        name: 'Gift the big stuff',
        desc: 'A Rs 20,000 gift card for the big year: dental, senior care, grooming and the everyday shelf.',
        note: '12 months',
        price: 'Rs 20,000',
        passSlug: 'gift-card-20000',
      },
    ],
  },
];
