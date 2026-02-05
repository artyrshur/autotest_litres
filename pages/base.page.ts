// pages/base.page.ts
import { Page } from '@playwright/test';  // ✅ Добавь импорт!

export class BasePage {
  constructor(protected page: Page) {}  // ✅ Типизация!

  async goto(url: string) {
    await this.page.goto(url);
  }
}
