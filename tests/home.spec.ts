import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { SearchResultsPage } from '../pages/search-results.page';

test.describe('Litres Search', () => {
  test('search works @smoke', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto('https://www.litres.ru/');
    
    const results = await home.search('принципы');
   
    await expect(results.artTitle.first()).toBeVisible(); // ✅ Берёт первый элемент
    
   
  });
});
