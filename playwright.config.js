import { defineConfig, devices } from '@playwright/test';

// Visual and behaviour checks, adopted from the owner's My_Portfolio. Run: npm run test:visual
export default defineConfig({
  testDir: 'tests',
  outputDir: 'test-results',
  use: { baseURL: 'http://localhost:4175' },
  webServer: { command: 'npm run build && npx vite preview --port 4175 --strictPort', port: 4175, reuseExistingServer: true, timeout: 120_000 },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
