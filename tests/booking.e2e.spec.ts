import { expect,Page,test } from "@playwright/test";
import { bookingpage } from "./pages/booking.page";
import { testData } from "./utils/testData";
import { getBookingDates } from "./utils/dateutils";

test('Booking without required fields',async({page})=>{
    const bookingPage = new bookingpage(page);
     await bookingPage.navigate(testData.baseUrl);
     await expect(bookingPage.bookingheading).toBeVisible();
   // await expect(bookingPage.priceText).toBeVisible();
     await bookingPage.clickBooknow();
   //await bookingPage.clickCheckAvailability();
     await bookingPage.clickbooknow();
     
    //await bookingPage.clickCheckAvailability();
    await bookingPage.clickReserveNow();
    await bookingPage.clickNextreservenow();
    await bookingPage.clickNextreservenow();
    await expect(bookingPage.errorAlert).toBeVisible();
    await expect(bookingPage.errorAlert).toContainText('Firstname should not be blank');
    
    });






test('User can complete booking successfully', async ({ page }) => {

  const bookingPage = new bookingpage(page);

  await bookingPage.navigate(testData.baseUrl);

  await expect(bookingPage.bookingheading).toBeVisible();

  await bookingPage.clickBooknow();
  await bookingPage.clickCheckAvailability();
  await bookingPage.clickbooknow();  // open room

  await bookingPage.clickReserveNow();   // 1️⃣ open guest form

  await expect(bookingPage.firstname).toBeVisible();   // wait for form

  const uniqueEmail = `test${Date.now()}@mail.com`;

  await bookingPage.fillGuestDetails(
    testData.firstname,
    testData.lastname,
    uniqueEmail,
    testData.phone
  );

  await bookingPage.clickNextreservenow();   // 2️⃣ final submit


});

