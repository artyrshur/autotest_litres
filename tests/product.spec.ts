import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { SearchResultsPage } from '../pages/search-results.page';
import { ProductPage } from '../pages/product.page';


  test('open product details @smoke', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto('https://www.litres.ru/');
    
    const results = await home.search('принципы');
   
    const product = await results.openFirstProduct();
    await product.verifyLoaded();
    
  });
    
   