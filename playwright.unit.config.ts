import { defineConfig } from '@playwright/test';

// The unit tests: rule code only, no browser and no Amazon. Run them with `npm run test:unit`.
// Playwright Test is only the runner here: there is no project, no browser and no web server, so nothing is launched.
export default defineConfig({
  testDir: './tests-unit',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  reporter: [['list']],
  // Its own folder, so a unit run never clears the output of a browser run.
  outputDir: 'test-results-unit',
  timeout: 10_000,
});
