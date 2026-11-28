import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      include: ['src/**/*.{mjs,mjsx,js,jsx,ts,tsx}'],
      exclude: [
        'src/stories/**',
        'src/examples/**',
        'src/**/*.stories.{js,jsx,ts,tsx}',
        'src/**/*.test.{js,jsx,ts,tsx}',
        'src/__tests__/**',
      ],
      provider: 'istanbul',
    },
    projects: [
      {
        extends: true,
        test: {
          name: 'unit',
          include: ['src/**/*.test.{js,jsx,ts,tsx}'],
          globals: true,
          environment: 'jsdom',
          setupFiles: ['./src/__tests__/setup.ts'],
        },
      },
      {
        extends: true,
        plugins: [storybookTest({ storybookScript: 'pnpm storybook --ci' })],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
