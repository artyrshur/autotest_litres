import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ProductPage extends BasePage {
    readonly productTitle = () => this.page.locator('h1[itemprop="name"]');
  readonly price = () => this.page.getByTestId('price'); // пример

  async verifyLoaded() {
    await expect(this.productTitle()).toBeVisible();
    await expect(this.productTitle()).toContainText(/Принципы изменения/);
  }
   
   
      }
    