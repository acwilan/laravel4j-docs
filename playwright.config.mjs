import {defineConfig, devices} from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173/laravel4j-docs/';

export default defineConfig({
  testDir: './tests',
  use: {baseURL},
  projects: [
    {name: 'desktop', use: {...devices['Desktop Chrome']}},
    {name: 'mobile', use: {...devices['Pixel 7']}},
  ],
  webServer: {
    command: 'npm run serve -- --host 127.0.0.1 --port 4173 --no-open',
    url: baseURL,
  },
});
