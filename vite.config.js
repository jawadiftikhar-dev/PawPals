import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { pawpalsPrerender } from './scripts/prerender.mjs';

// GitHub Pages project site: https://jawadiftikhar-dev.github.io/PawPals/
const base = '/PawPals/';

export default defineConfig({
  base,
  plugins: [
    // Runs before VitePWA so the prerendered HTML is part of the precache.
    pawpalsPrerender(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['pawpals-logo.svg', 'og-pawpals.png'],
      manifest: {
        id: `${base}`,
        name: 'PawPals Pet Clinic',
        short_name: 'PawPals',
        description:
          'Neighbourhood pet clinic and shop: services, appointments and essentials, even offline.',
        theme_color: '#f6f1e8',
        background_color: '#f6f1e8',
        display: 'standalone',
        start_url: base,
        scope: base,
        icons: [
          { src: `${base}icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${base}icon-512.png`, sizes: '512x512', type: 'image/png' },
          {
            src: `${base}icon-512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{html,js,css,svg,png,jpg,jpeg,avif,webp,ico,woff,woff2}'],
        navigateFallback: `${base}index.html`,
        navigateFallbackDenylist: [/^\/api\//],
        importScripts: [`${base}sw-sync.js`],
        runtimeCaching: [
          {
            urlPattern: ({ request }) => request.mode === 'navigate',
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages',
              networkTimeoutSeconds: 4,
              expiration: { maxEntries: 40, maxAgeSeconds: 7 * 24 * 60 * 60 },
            },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
});
