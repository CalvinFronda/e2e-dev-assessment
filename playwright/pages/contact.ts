import { Page, Locator } from "@playwright/test";
import BasePageObject from "./base";

export default class ContactPage extends BasePageObject {
  readonly url = "https://lastcallmedia.com/contact";
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly emailField: Locator;
  readonly organizationField: Locator;
  readonly messageField: Locator;
  readonly submitButton: Locator;
  readonly captchaIframe: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameField = page.locator("#edit-field-first-name-0-value");
    this.lastNameField = page.locator("#edit-field-last-name-0-value");
    this.emailField = page.locator("#edit-mail");
    this.organizationField = page.locator("#edit-field-organization-0-value");
    this.messageField = page.locator("#edit-message-0-value");
    this.submitButton = page.locator("#edit-submit");
    this.captchaIframe = page.locator('iframe[title="reCAPTCHA"]').first();
  }

  async goto() {
    await this.page.goto(this.url, { waitUntil: "networkidle" });
  }

  async fillRequiredFields() {
    await this.firstNameField.fill("Test");
    await this.lastNameField.fill("User");
    await this.emailField.fill("test@test.com");
    await this.organizationField.fill("Test");
    await this.page
      .locator("#edit-field-how-did-you-hear-about-us")
      .selectOption("google");
    await this.messageField.fill("random text for CAPTCHA test");
  }
}
