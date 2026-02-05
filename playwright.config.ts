import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',  // ✅ ИСПРАВЬ: tests вместо e2e
  
  // Остальное оставь как есть
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'https://www.litres.ru/',  // ✅ Бонус: добавь!
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
