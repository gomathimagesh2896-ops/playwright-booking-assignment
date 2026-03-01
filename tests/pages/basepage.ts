import { Page,expect,Locator, } from '@playwright/test';

export class BasePage {

  constructor(protected page: Page) {}

  async navigate(url: string) {
    await this.page.goto(url);
  }
  async verifyURL(expectedURL: string) {
    await expect(this.page).toHaveURL(expectedURL);
  }
  async verifyTitle(expectedTitle: string | RegExp) {
  await expect(this.page).toHaveTitle(expectedTitle);
}
  async verifyText(locator: Locator, expectedText: string) {
    await expect(locator).toContainText(expectedText);
  }
  async verifyEnabled(locator:Locator){
    await expect(locator).toBeEnabled();

  }
  async fillvalue(locator :Locator ,text :string){
   await locator.fill(text);
  }
  async click(locator:Locator){
    await locator.click();
  }


async selectAllOptionsFromDropdown(dropdown: Locator) {

  const defaultValue = await dropdown.inputValue();

  const options = dropdown.locator('option');
  const count = await options.count();

  for (let i = 0; i < count; i++) {

    const value = await options.nth(i).getAttribute('value');

    if (value && value !== defaultValue) {
      await dropdown.selectOption(value);
    }
  }

  await dropdown.selectOption(defaultValue);
}


}
