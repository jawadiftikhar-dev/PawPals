/**
 * Clinic-wide facts and copy shared by every page.
 * Demo content: replace with the real clinic's details at launch.
 */
export const site = {
  name: 'PawPals',
  legalName: 'PawPals Pet Clinic',
  tagline: 'Pet clinic & shop',
  description:
    'A free, open-source multipage pet clinic and shop website template built with Vite, vanilla JavaScript and PWA. Live demo, source download and custom development.',
  url: 'https://jawadiftikhar-dev.github.io/PawPals',
  repo: 'https://github.com/jawadiftikhar-dev/PawPals',
  repoZip: 'https://github.com/jawadiftikhar-dev/PawPals/archive/refs/heads/main.zip',
  license: 'MIT',
  author: {
    name: 'Jawad Iftikhar',
    url: 'https://www.jawadiftikhar.com',
    contact: 'https://www.jawadiftikhar.com#contact',
    email: 'hello@jawadiftikhar.com',
    emailHref: 'mailto:hello@jawadiftikhar.com',
    whatsapp: 'https://wa.me/923076987496',
    projects: 'https://www.jawadiftikhar.com/projects',
  },
  phone: '+92 51 844 2200',
  phoneHref: 'tel:+92518442200',
  emergency: '+92 300 844 9111',
  emergencyHref: 'tel:+923008449111',
  email: 'hello@pawpals.pk',
  emailHref: 'mailto:hello@pawpals.pk',
  address: {
    line1: 'House 14, Street 32, F-7/1',
    line2: 'Islamabad 44000, Pakistan',
  },
  locations: [
    {
      id: 'islamabad',
      name: 'PawPals Islamabad',
      label: 'Clinic & shop',
      line1: 'House 14, Street 32, F-7/1',
      line2: 'Islamabad 44000, Pakistan',
      phone: '+92 51 844 2200',
      phoneHref: 'tel:+92518442200',
      note: 'Step-free entrance · Two parking spaces · Space for large dogs',
      mapQuery: 'F-7/1, Islamabad, Pakistan',
      mapHref: 'https://www.google.com/maps/search/?api=1&query=F-7%2F1%2C+Islamabad%2C+Pakistan',
      mapEmbed:
        'https://www.google.com/maps?q=F-7%2F1%2C%20Islamabad%2C%20Pakistan&z=15&output=embed',
    },
    {
      id: 'karachi',
      name: 'PawPals Karachi',
      label: 'Grooming studio',
      line1: '24-C, Lane 5, Bukhari Commercial',
      line2: 'DHA Phase VI, Karachi, Pakistan',
      phone: '+92 21 3584 6600',
      phoneHref: 'tel:+922135846600',
      note: 'Grooming by appointment · Evening slots available',
      mapQuery: 'Bukhari Commercial Area, DHA Phase 6, Karachi, Pakistan',
      mapHref:
        'https://www.google.com/maps/search/?api=1&query=Bukhari+Commercial+Area%2C+DHA+Phase+6%2C+Karachi%2C+Pakistan',
      mapEmbed:
        'https://www.google.com/maps?q=Bukhari%20Commercial%20Area%2C%20DHA%20Phase%206%2C%20Karachi%2C%20Pakistan&z=15&output=embed',
    },
  ],
  hours: [
    { days: 'Monday – Saturday', time: '9:00 – 20:00' },
    { days: 'Sunday', time: 'Closed' },
  ],
  hoursSummary: 'Mon–Sat 9:00–20:00 · Sun closed',
  emergencyNote: 'Emergency line answered 24/7',
  walkIns: 'Walk-ins welcome before noon',
  currency: 'PKR',
  deliveryFee: 250,
};
