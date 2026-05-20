const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests', // Tells Playwright to look inside the /tests folder
  use: {
    headless: true,   // Runs tests in the background. Change to false if you want to see the browser open!
    screenshot: 'only-on-failure',
  },
});