import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { ProductPage } from './product.page';

export class SearchResultsPage extends BasePage {
  // ✅ Локатор как ФУНКЦИЯ — лучший способ!
  readonly artTitle = () => this.page.getByTestId('adaptiveCover__img');
  async checkResultsVisible() {
    await this.visualCheck('search-results-first-item');
  }

  async openFirstProduct(): Promise<ProductPage> {
    await this.artTitle().first().waitFor({ state: 'visible' });
    await this.artTitle().first().click({ force: true });
    return new ProductPage(this.page);
  }
}