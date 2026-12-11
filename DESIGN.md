# Design Direction — PawPals Pet Clinic

## Brief

For local pet owners who need trustworthy care and a quick appointment, PawPals is a neighbourhood clinic with a small, considered shelf. The site must drive appointment bookings while making the shop, services, team, hours and contact details easy to find. The register is light, calm, capable and quietly premium. Proof available: the service catalogue, the team, opening hours, contact details and the products. Constraints: Vite + vanilla JS PWA, no backend, works offline, no invented metrics or testimonials.

## Chosen direction

Name: **Soft Storefront**

Concept: A contemporary pet storefront with a pale sage hero panel, heavy uppercase grotesk, white rounded cards, warm studio photography and soft pill controls. The page should feel closer to a well-designed DTC shop than a traditional clinic website, while the clinic content keeps its own voice.

Why this one: it follows the supplied reference's composition and mood — a big rounded hero, a photo-led product area, floating trust cards, four collections and a quiet newsletter band — without copying its Russian copy, product range or brand. It also reads as light and approachable, which is what the user asked for after two darker editorial directions.

## Three directions considered

### 1. Soft Storefront (chosen)

- Lineage: modern pet DTC, Scandinavian e-commerce, soft product photography.
- Type: Archivo (display, 800–900) + Instrument Sans (body, 400–700).
- Palette: warm page white, pale sage panel, near-black ink, muted sage/blush/sand badges, white cards.
- Grid: 1360px canvas, rounded full-width hero panel, 4-up product carousel, 4-up collections, two-column clinic band.
- Navigation: integrated into the sage header band; compact uppercase links; white outline "Book a visit" and black basket pill.
- Hero: oversized 3-line headline, lede, white search pill, category pills, clinic team card, tall pet photo with floating trust cards and an open-days badge.
- Motion: 140–380ms ease-out; card lift and image scale; no entrance animation that can hide content.
- Risk: without photography and spacing discipline it can drift into a generic shop template. Mitigated with original studio product images, a custom type pairing and a specific clinic/shop balance.

### 2. Monochrome Atelier (rejected)

- Lineage: Swiss design studios, gallery catalogues.
- Type: one grotesk at many sizes.
- Palette: paper and near-black only, one signal red.
- Grid: strict 12 columns, hairline rules.
- Navigation: persistent left index.
- Hero: typographic manifesto.
- Risk: cold and impersonal for pet owners; no warmth for a clinic.

### 3. Evergreen Field Guide (rejected by the user)

- Lineage: natural-history plates, botanical journals.
- Type: Gloock + Instrument Sans.
- Palette: bone paper, evergreen, honey.
- Hero: arched photo with a rotating honey seal.
- Risk: the user read it as dark, old-fashioned and "third class". It was replaced completely rather than layered over.

## Identity

- Display type: Archivo variable (100–900), uppercase, tight tracking.
- Text type: Instrument Sans variable (400–700).
- Palette (hex):
  - page `#f7f8f7` · panel `#c8cfcd` · panel-soft `#e9eeec` · surface `#ffffff` · media `#efeae0`
  - ink `#111413` · ink-soft `#4c5451` · muted `#68716d`
  - line `#e2e6e4` · line-strong `#c8cecb`
  - blush `#ecddd5` · sand `#ece3d4` · sage `#dfe8e4`
  - success `#2f6b4f` · danger `#a53420`
- Surfaces: flat white cards with 1px hairlines and one soft shadow on hover; the hero and page intros share the pale sage panel.
- Grid / max width: 1360px container, 8px spacing rhythm, 28px panel radius, 18–22px card radius, pills for controls.
- Motion: 140–380ms, `cubic-bezier(0.22, 1, 0.36, 1)`; card lift 4px; image scale 1.035; no scroll-jacking; reduced-motion path removes non-essential transitions.
- Dark mode: intentionally not offered. The brief's "premium" is light and airy, and a dark theme was explicitly rejected. `color-scheme: light` is set.

## Navigation

The header sits inside the sage band at the top of every page, with the brand at the left, five uppercase links centred, and a white "Book a visit" pill plus a black basket pill at the right. On mobile the links become a full-screen white index with numbered entries, an emergency line and a "Book a visit" button. The toggle animates to a close mark, Escape closes it, and focus is managed.

## Hero

390: headline, lede, search, two primary actions, a horizontally scrolling category row, the team card, then the photo with its badge and stacked trust cards.
1440: two columns — headline, lede, search, categories and team card on the left; a 600px photo with floating trust cards and a circular open-days badge on the right. The hero fits within the first viewport at 1440×900. The headline is near-black on the pale panel rather than the reference's white-on-grey because white would not meet WCAG AA; this is the one deliberate contrast adaptation.

## Section order and job of each section (home)

1. Hero — what PawPals is, the shop search and the booking action.
2. Popular products — four product cards in a scroll-snap carousel with arrows.
3. Collections — four photo cards for dogs & cats, toys, home and health.
4. Clinic band — a pale sage editorial panel with four services and a booking CTA.
5. Newsletter — one honest monthly email, stored locally in the demo.
6. Footer — brand, shop, clinic and visit columns, hours and legal links.

## Signature detail

The pale sage hero panel continuing directly out of the header, with a circular "Open 6 days · Walk-ins before noon" badge and three white trust cards floating over the pet photograph. The same panel language returns on inner-page intros and the clinic band.

## Anti-patterns for this project

- No dark theme or black-first layout.
- No purple/blue gradients, glassmorphism, blurred blobs or emoji icons.
- No three equal feature cards with Lucide icons in rounded squares.
- No fake ratings, counters, testimonials or discount promises.
- No stock product screenshots or invented product UI.
- No hover-only interactions; every control has a visible focus state and a keyboard path.
- No entrance animation that leaves content invisible if JavaScript fails.

## Open questions

- Replace the fictional address, phone, prices and team with the real clinic's details.
- Replace the demo product photography with real inventory shots when available.
