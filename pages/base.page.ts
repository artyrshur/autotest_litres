// pages/base.page.ts — OFFICIAL Playwright POM Template
import { Page, Locator, expect } from '@playwright/test';

export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async visualCheck(name: string, options = {}) {
    await this.page.setViewportSize({ width: 1280, height: 720 });
    
    await expect(this.page).toHaveScreenshot(`${name}.png`, {
      fullPage: false,
      // Mask dynamic content
      mask: [
        this.page.locator('[class*="time"]'),
        this.page.locator('[class*="date"]'), 
        this.page.locator('svg path'), // Icons
      ],
      clip: { x: 0, y: 0, width: 1280, height: 700 }, // ✅ ТОЛЬКО верх 700px
      maxDiffPixels: 5000,
      threshold: 0.1,
      maxDiffPixelRatio: 0.15

    });
  }

  // Utility methods
  async isVisible(locator: Locator) {
    await expect(locator).toBeVisible();
  }
}
