// pages/search-results.page.ts
import { Page, Locator, expect } from '@playwright/test';

export class SearchResultsPage {
  readonly page: Page;  // 1. Объявляем СНАЧАЛА
  
  // 2. НЕ используем this.page в локаторах!
  readonly artTitle: Locator;
  
  constructor(page: Page) {
    this.page = page;  // 3. ПРИСВАИВАЕМ в конструкторе
    
    // 4. ТЕПЕРЬ используем this.page
    this.artTitle = this.page.getByRole('link', { name: /Принципы изменения/ });
  }
  
  async checkResultsVisible() {
    await expect(this.artTitle).toBeVisible();
  }
}
