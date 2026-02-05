// pages/home.page.ts
import { Locator } from '@playwright/test';
import { BasePage } from './base.page';
import { SearchResultsPage } from './search-results.page';

export class HomePage extends BasePage {
  // ✅ Вариант 1: Локатор через функцию (Pro)
  searchInput = () => this.page.getByTestId('search__input');
  
  
  
  constructor(page) {
    super(page);
   
  }
  
 
  async search(query: string) {
    await this.searchInput().fill(query);  
    await this.searchInput().press('Enter');
    return new SearchResultsPage(this.page);
  }
}
