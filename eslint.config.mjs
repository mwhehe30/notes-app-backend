import js from '@eslint/js';
import daStyle from 'eslint-config-dicodingacademy';
import { defineConfig } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
  daStyle,
  {
    files: ['**/*.{js,mjs,cjs}'],
    plugins: { js },
    extends: ['js/recommended'],
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
  },
  { files: ['**/*.js'], languageOptions: { sourceType: 'commonjs' } },
]);
