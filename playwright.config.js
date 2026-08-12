// @ts-check
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(__dirname, '.env')
});

export default defineConfig({
  testDir: './tests',

  // Run tests sequentially
  fullyParallel: false,
  workers: 1,

  // CI settings
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  // Reporter
  reporter: 'html',

  use: {
    trace: 'on-first-retry',
    navigationTimeout: 120000,
    actionTimeout: 30000,
    viewport: {
        width: 1440,
        height: 900
    }
},

timeout: 120000,
expect: {
    timeout: 30000
},

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome']
      }
    }

    // Uncomment only if Automation Anywhere is confirmed
    // to work reliably in Firefox/WebKit.
    /*
    ,
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox']
      }
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari']
      }
    }
    */
  ]
});