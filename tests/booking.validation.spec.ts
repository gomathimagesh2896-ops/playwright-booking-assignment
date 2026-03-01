import { test, expect } from '@playwright/test';
import { HomePage } from './pages/homepage.page';
import { testData } from './utils/testData';
test('verifypageoverloaded', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate(testData.baseUrl);
    await expect(homePage.appTitle).toBeVisible();
    await expect(homePage.roomsButton).toBeVisible();
    await expect(homePage.bookingButton).toBeVisible();
    await expect(homePage.amenitiesButton).toBeVisible();
    await expect(homePage.adminButton).toBeVisible();
    await expect(homePage.contactButton).toBeVisible();
    await expect(homePage.locationButton).toBeVisible();
    
 
})