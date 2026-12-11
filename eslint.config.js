import js from '@eslint/js';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig([
  {
    ignores: ['dist/**', 'dev-dist/**', 'node_modules/**', '.git__nested_bak/**'],
  },
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['public/sw-sync.js'],
    languageOptions: { globals: { ...globals.serviceworker, indexedDB: 'readonly' } },
  },
  {
    files: ['vite.config.js', 'scripts/**/*.mjs', 'tests/**/*.mjs', 'eslint.config.js'],
    languageOptions: { globals: globals.node },
  },
]);
