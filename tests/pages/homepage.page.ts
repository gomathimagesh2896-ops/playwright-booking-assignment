import { Page, Locator } from "@playwright/test";
import { BasePage } from "./basepage";

export class HomePage extends BasePage {

  navbar: Locator;

  roomsButton: Locator;
  bookingButton: Locator;
  amenitiesButton: Locator;
  locationButton: Locator;
  contactButton: Locator;
  adminButton: Locator;
  appTitle: Locator;

  constructor(page: Page) {
    super(page);

    this.navbar = page.locator('#navbarNav');

    this.roomsButton = this.navbar.getByRole('link', { name: 'Rooms' });
    this.bookingButton = this.navbar.getByRole('link', { name: 'Booking' });
    this.amenitiesButton = this.navbar.getByRole('link', { name: 'Amenities' });
    this.locationButton = this.navbar.getByRole('link', { name: 'Location' });
    this.contactButton = this.navbar.getByRole('link', { name: 'Contact' });
    this.adminButton = this.navbar.getByRole('link', { name: 'Admin' });
    this.appTitle = page.getByRole('link', { name: 'Shady Meadows B&B' });
  }
}


