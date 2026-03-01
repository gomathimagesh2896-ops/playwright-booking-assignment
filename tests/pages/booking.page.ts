import { Locator, Page,expect } from "@playwright/test";
import { BasePage } from "./basepage";

export class bookingpage extends BasePage{
      booknow :Locator;
      bookingheading :Locator;
      checkinbutton :Locator;
      checkoutbutton :Locator;
      checkavailability :Locator;
      bookNowButton :Locator;
      priceText :Locator;
      reservenowbutton :Locator;
      nextreservenowbutton: Locator;
      errorAlert: Locator;
      firstname :Locator;
      lastname :Locator;
      email :Locator;
      phone :Locator;
      bookingNavLink :Locator;

    constructor(page: Page) {
    super(page);
    this.booknow = page.getByRole('link',{name:'Book Now'}).first();
    this.bookingheading =page.getByRole('heading',{name:'Check Availability & Book Your Stay'});
    this.checkinbutton = page.getByPlaceholder('Check in');
    this.checkoutbutton = page.getByPlaceholder('Check out');
    this.checkavailability = page.getByRole('button',{name:'Check Availability'});
    this.bookNowButton = this.page.locator('a[href*="/reservation/2"]').first();
    this.priceText = page.locator('span:has-text("£")').first();
    this.reservenowbutton = page.getByRole('button',{name:'Reserve Now'}).first();
    this.nextreservenowbutton = page.getByRole('button',{name:'Reserve Now'}).first();
   this.errorAlert = page.locator('.alert.alert-danger').first();
    this.firstname = page.getByRole('textbox', { name: 'Firstname' });
this.lastname = page.getByRole('textbox', { name: 'Lastname' });
  this.email = page.getByRole('textbox', { name: 'Email' });
this.phone= page.getByRole('textbox', { name: 'Phone' });
    this.bookingNavLink = page.getByRole('link', { name: 'Booking' }).first();

    }
    async openBookingSection() {
  await this.bookingNavLink.click();
}

    async clickCheckAvailability() {
    await this.checkavailability.click();
  }
   async clickBooknow(){
    await this.booknow.click();
    }
   async clickbooknow(){
    await this.bookNowButton.click();
   }
  async clickReserveNow() {
    await this.reservenowbutton.click();
  } 

  async clickNextreservenow(){
    await this.nextreservenowbutton.click();
  }
 async selectCheckInDate(date: string) {
  await this.checkinbutton.waitFor({ state: 'visible' });
  await this.checkinbutton.fill('');
  await this.checkinbutton.fill(date);
}
async selectCheckOutDate(date: string) {
  await this.checkoutbutton.waitFor({ state: 'visible' });
  await this.checkoutbutton.fill('');
  await this.checkoutbutton.fill(date);
}
async fillGuestDetails(first: string, last: string, mail: string, mobile: string) {
  await this.firstname.fill(first);
  await this.lastname.fill(last);
  await this.email.fill(mail);
  await this.phone.fill(mobile);
}
  

  

}