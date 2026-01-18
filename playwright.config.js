import { devices } from '@playwright/test';

export default {
  projects: [
    {
      name: 'chromium-headless',
      use: { ...devices['Desktop Chrome'], headless: true },
    },
    {
      name: 'chromium-non-headless',
      use: { ...devices['Desktop Chrome'], headless: false },
    },
    {
      name: 'firefox-headless',
      use: { ...devices['Desktop Firefox'], headless: true },
    },
    {
      name: 'firefox-non-headless',
      use: { ...devices['Desktop Firefox'], headless: false },
    },
    {
      name: 'webkit-headless',
      use: { ...devices['Desktop Safari'], headless: true },
    },
    {
      name: 'webkit-non-headless',
      use: { ...devices['Desktop Safari'], headless: false },
    },
  ],
}