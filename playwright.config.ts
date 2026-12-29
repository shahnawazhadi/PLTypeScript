// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 40000,

  expect: {
    timeout: 40000,
  },
 reporter: [
    ['html'],
   
    
  ],
  use: {
    headless: false,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    ignoreHTTPSErrors: true,
  },

  projects: [

    // 1. Google Chrome (Chromium)
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    /* // 2. Mozilla Firefox
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'Microsoft-Edge',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'msedge',
      },
    },
    // 3. Safari (WebKit)
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // 4. iPad Tablet
    {
      name: 'iPad',
      use: {
        ...devices['iPad Pro 11'],
        browserName: 'webkit',
      },
    },

    // 5. Android Tablet
    {
      name: 'Android-Tablet',
      use: {
        browserName: 'chromium',
        viewport: {
          width: 800,
          height: 1280,
        },
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
      },
    } */

  ],

  preserveOutput: 'always',

});