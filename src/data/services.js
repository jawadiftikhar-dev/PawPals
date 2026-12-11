/** Service catalogue, grouped the way the clinic's day is organised. */
export const serviceGroups = [
  {
    id: 'wellness',
    title: 'Wellness & prevention',
    summary: 'The routine visits that keep small problems small.',
    services: [
      {
        name: 'Wellness exams',
        desc: 'A full nose-to-tail check, weight and dental screening, and a plan for the year ahead.',
        note: '30 min',
      },
      {
        name: 'Vaccinations',
        desc: 'Core and lifestyle vaccines for dogs, cats and rabbits, with a reminder when the next one is due.',
        note: '15 min',
      },
      {
        name: 'Parasite prevention',
        desc: 'Flea, tick, worm and heartworm planning tailored to your pet and your neighbourhood.',
        note: '15 min',
      },
      {
        name: 'Microchipping',
        desc: 'A quick chip and registry update so a lost pet finds its way home.',
        note: '10 min',
      },
      {
        name: 'Nutrition plans',
        desc: 'Practical feeding and weight guidance for puppies, seniors and everyone in between.',
        note: '30 min',
      },
    ],
  },
  {
    id: 'dental',
    title: 'Dental care',
    summary: 'Most pets show dental pain late. We look early.',
    services: [
      {
        name: 'Dental check',
        desc: 'Charting, gum assessment and an honest conversation about what can wait.',
        note: '20 min',
      },
      {
        name: 'Cleaning & polishing',
        desc: 'Ultrasonic cleaning under sedation with monitoring throughout.',
        note: 'Half day',
      },
      {
        name: 'Extractions',
        desc: 'Gentle removal of damaged teeth with pain relief and a soft-diet plan.',
        note: 'Half day',
      },
    ],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    summary: 'Answers from our own lab, usually the same day.',
    services: [
      {
        name: 'In-house lab',
        desc: 'Bloodwork, urine and cytology processed in the clinic while you wait.',
        note: 'Same day',
      },
      {
        name: 'Digital X-ray',
        desc: 'Low-dose imaging for bones, chest and abdomen, reviewed on the spot.',
        note: '20 min',
      },
      {
        name: 'Ultrasound',
        desc: 'Soft-tissue imaging for hearts, pregnancies and mysterious tummy aches.',
        note: '30 min',
      },
    ],
  },
  {
    id: 'surgery',
    title: 'Surgery',
    summary: 'Careful, monitored procedures with a clear recovery plan.',
    services: [
      {
        name: 'Spay & neuter',
        desc: 'Routine sterilisation with pain management and a same-week check-in.',
        note: 'Half day',
      },
      {
        name: 'Soft-tissue surgery',
        desc: 'Lumps, hernias and abdominal procedures with dedicated anaesthetic monitoring.',
        note: 'Half day',
      },
      {
        name: 'Orthopaedic consults',
        desc: 'Limp, joint and injury assessment, with surgical referral when it is the right call.',
        note: '30 min',
      },
    ],
  },
  {
    id: 'grooming',
    title: 'Grooming & extras',
    summary: 'The part your pet secretly enjoys.',
    services: [
      {
        name: 'Bath & brush',
        desc: 'Warm bath, coat-appropriate shampoo and a proper dry.',
        note: '45 min',
      },
      {
        name: 'Nail trims',
        desc: 'Quick, calm trims with treats and no wrestling.',
        note: '15 min',
      },
      {
        name: 'Ear cleaning',
        desc: 'Gentle cleaning and a check for irritation or infection.',
        note: '15 min',
      },
    ],
  },
  {
    id: 'urgent',
    title: 'Urgent care',
    summary: 'When it cannot wait until Monday.',
    services: [
      {
        name: 'Same-day urgent visits',
        desc: 'Vomiting, limping, wounds, not-eating and every worried in-between. Call first so we can prepare.',
        note: 'Same day',
      },
      {
        name: 'After-hours line',
        desc: 'A vet answers our emergency line around the clock and will tell you what to do next.',
        note: '24/7',
      },
    ],
  },
];
