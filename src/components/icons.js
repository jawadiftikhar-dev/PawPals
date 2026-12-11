/**
 * Inline SVG icon set. Stroke icons share a 24×24 grid and currentColor;
 * the paw mark is filled.
 */
const stroke =
  'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';

export const icons = {
  paw: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <ellipse cx="6.7" cy="10.3" rx="2" ry="2.6" transform="rotate(-20 6.7 10.3)"/>
    <ellipse cx="10.2" cy="6.3" rx="2" ry="2.8"/>
    <ellipse cx="13.8" cy="6.3" rx="2" ry="2.8"/>
    <ellipse cx="17.3" cy="10.3" rx="2" ry="2.6" transform="rotate(20 17.3 10.3)"/>
    <path d="M12 13.2c-2.9 0-5.3 2.1-5.3 4.5 0 2 1.6 3.3 3.5 3.3 1 0 1.4-.5 1.8-.5s.8.5 1.8.5c1.9 0 3.5-1.3 3.5-3.3 0-2.4-2.4-4.5-5.3-4.5Z"/>
  </svg>`,
  clock: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M6.6 3.8 9 3.2l1.6 4.1-1.9 1.5a12.5 12.5 0 0 0 6.5 6.5l1.5-1.9 4.1 1.6-.6 2.4a2.4 2.4 0 0 1-2.6 1.8C10.4 18.2 5.8 13.6 4.8 6.4a2.4 2.4 0 0 1 1.8-2.6Z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M12 21s-6.5-5.4-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.6 12 21 12 21Z"/><circle cx="12" cy="10.3" r="2.4"/></svg>`,
  basket: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M4 9h16l-1.4 9.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 9Z"/><path d="M8.5 9 12 3.5 15.5 9"/></svg>`,
  search: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.8-3.8"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M5 12h14"/></svg>`,
  check: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="m4.5 12.5 5 5 10-11"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M12 3 5 6v5.5c0 4.4 3 8 7 9.5 4-1.5 7-5.1 7-9.5V6l-7-3Z"/><path d="m9 12 2 2 4-4.5"/></svg>`,
  heart: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 6.6 4.5 4.5 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M18.7 5.3l-1.4 1.4M6.7 17.3l-1.4 1.4"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z"/></svg>`,
  close: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M4 12h16M14 6l6 6-6 6"/></svg>`,
  arrowUpRight: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  chevronDown: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>`,
  returns: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M4 4v6h6"/><path d="M4.5 10a8 8 0 1 1 .8 7"/></svg>`,
  envelope: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M8 3.5V7M16 3.5V7M3.5 10h17"/></svg>`,
  bed: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M3 18v-7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M3 18h18M3 18v2M21 18v2M6 9V6.5A1.5 1.5 0 0 1 7.5 5h9A1.5 1.5 0 0 1 18 6.5V9"/></svg>`,
  sparkle: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M12 3c.7 4.6 2.4 6.3 7 7-4.6.7-6.3 2.4-7 7-.7-4.6-2.4-6.3-7-7 4.6-.7 6.3-2.4 7-7Z"/></svg>`,
  scissors: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><circle cx="6.5" cy="7" r="2.6"/><circle cx="6.5" cy="17" r="2.6"/><path d="M8.7 8.6 20 19M8.7 15.4 20 5"/></svg>`,
  gift: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M3.5 9.5h17V13h-17zM5 13h14v7.5H5zM12 9.5V21M12 9.5S9.8 3 7.2 4.2 8.6 9.5 12 9.5ZM12 9.5s2.2-6.5 4.8-5.3S15.4 9.5 12 9.5Z"/></svg>`,
  bowl: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M3.5 10h17c0 5-3.8 8-8.5 8s-8.5-3-8.5-8ZM8 6.5c0-1 1-1.5 1.5-2.5M12 6c0-1 1-1.5 1.5-2.5M16 6.5c0-1 1-1.5 1.5-2.5"/></svg>`,
  bone: `<svg viewBox="0 0 24 24" ${stroke} aria-hidden="true" focusable="false"><path d="M7 8.5a2.4 2.4 0 1 1 2-3.6 2.4 2.4 0 1 1-1.4 4.2L15.4 17a2.4 2.4 0 1 1 1.4 4.2 2.4 2.4 0 1 1-2-3.6L7 8.5Z"/><path d="M7.6 9.1 15 16.4"/></svg>`,
};
