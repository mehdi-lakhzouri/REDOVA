import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('.', import.meta.url)) } },
  test: {
    environment: 'jsdom',
    include: [
      'hooks/**/*.test.ts',
      'lib/**/*.test.ts',
      'config/**/*.test.ts',
      'components/**/*.test.tsx',
    ],
  },
});
