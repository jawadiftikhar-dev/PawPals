# Design Direction — PawPals Pet Clinic

## Brief

For local pet owners in Islamabad who need trustworthy care and a quick appointment, PawPals is a neighbourhood clinic with a small, considered shelf. The site must drive appointment bookings while making the shop, services, team, hours and contact details easy to find. The register is warm, calm, capable and quietly premium. Proof available: the service catalogue, the team, opening hours, contact details, illustrated passes and the products. Constraints: Vite + vanilla JS PWA, no backend, works offline, no invented metrics or testimonials.

## Chosen direction

Name: **Warm Dispensary**

Concept: A warm, print-led pet clinic and shop. Oat-paper surfaces, clay panels, deep forest ink, terracotta controls and an editorial serif accent. Tickets, passes and shelf tags are the recurring visual grammar — not soft floating cards. The site should feel designed for Islamabad and for this clinic, not like a template lifted from a reference.

Why this direction: the earlier Soft Storefront followed a public Pinterest reference too closely. This direction keeps the useful structure (clinic + shop + booking) but replaces the pale sage / near-black / heavy all-caps system with a distinct warm palette, sentence-case display type, a serif accent, paper-tag product cards, a first-visit itinerary and an eight-pass collection.

## Identity

- Display type: Archivo variable (100–900), sentence-case headings, tight tracking.
- Text type: Instrument Sans variable (400–700).
- Accent type: Instrument Serif (400 normal + italic) for kickers, phases, quotes and the hero emphasis.
- Palette (hex):
  - page `#f6f1e8` · panel `#ead5c1` · panel-deep `#dcc0a5` · panel-soft `#f1e6d7` · surface `#fffdf8` · media `#e9dcc8`
  - ink `#1c2b23` · ink-soft `#44534a` · muted `#5b6860`
  - line `#e2d8c7` · line-strong `#cbbda8`
  - accent `#a94b2e` · accent-strong `#8d3a21` · accent-soft `#f4ddd3`
  - sage `#dbe5d2` · sand `#f1e2c2` · blush `#f0d8cd` · gold `#c98a2e`
- Surfaces: paper-white cards on warm oat, clay full-width panels with a faint dotted grid, 1px warm hairlines, dashed rules for ticket perforations.
- Grid / max width: 1360px container, 8px spacing rhythm, 24px panel radius, 18px card radius, 12px controls.
- Motion: 140–380ms, `cubic-bezier(0.22, 1, 0.36, 1)`; card lift 3–4px; image scale 1.025–1.04; reduced-motion path removes non-essential transitions.
- Dark mode: not offered. `color-scheme: light` is set.

## Navigation

The header is a clay bar with the terracotta stamp mark at the left, seven compact links centred, an icon-only download control, saved items, basket and the mobile toggle at the right. There is no header booking button; booking lives in the hero and in the mobile index. On mobile the links become a full-screen oat index with numbered entries, address, hours, emergency line and a booking button. Escape closes it, focus is managed, and the toggle becomes a close mark.

## Hero

A reversed postcard layout. A thin metadata rail runs across the top (location, hours, team). The image sits on the left in a thick paper mat with an “Est. 2016” postage stamp; a three-item trust strip sits underneath. The copy sits on the right: sentence-case headline with the serif italic “& joy”, lede, booking and services actions, search, and category pills. On mobile the copy comes first, then the postcard, then the trust strip.

## Section order (home)

1. Hero — what PawPals is, trust, search and the booking action.
2. Popular products — paper shelf-tag cards in a scroll-snap carousel.
3. Collections — four documentary photo cards with new editorial imagery.
4. Gifts & good walks — four pass cards (G-01, G-02, G-03, P-04).
5. Clinic edit — a generated consultation photograph and the shelf philosophy.
6. Clinic band — services and a booking CTA.
7. First visit — the itinerary ticket.
8. Care plan — the membership card and benefits.
9. Walk edit — a tall Islamabad walk photograph matched to the copy height.
10. Journal — three articles.
11. Find us — real Google Map and Islamabad contact details.
12. Newsletter.
13. Footer — brand, six shop links, six clinic links, visit details and legal.

## Signature details

- The eight illustrated passes: puppy first visit, dental care, senior wellness, walk & train, annual wellness, and three gift cards. Five care passes share the same paper background but each has its own layout; the gift cards keep their original artwork. They appear on `/passes`, on the home page (four selected), on the care plan page and in the gift-card flow.
- The first-visit itinerary: one paper ticket with a dashed route, numbered circles, serif phase names and a start/end line.
- Product cards as paper shelf tags: image above, white label overlapping the bottom edge, dashed price rule, explicit “+ Add” button.
- Real Google Maps embeds for the Islamabad clinic and the Karachi grooming studio.
- A terracotta scrollbar with a paper track.

## Anti-patterns for this project

- No pale-sage / near-black copy of the earlier reference.
- No dark theme or black-first layout.
- No purple/blue gradients, glassmorphism, blurred blobs or emoji icons.
- No three equal feature cards with Lucide icons in rounded squares.
- No fake ratings, counters, testimonials or discount promises.
- No stock product screenshots or invented product UI.
- No hover-only interactions; every control has a visible focus state and a keyboard path.
- No entrance animation that leaves content invisible if JavaScript fails.

## Open questions

- Replace the fictional address, phone, prices and team with the real clinic's details at launch.
- Replace the demo product photography with real inventory shots when available.
