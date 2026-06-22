import { test, expect } from "@playwright/test";
import ContactPage from "../pages/contact";

test.describe("Contact form CAPTCHA validation", () => {
  test("check if CAPTCHA widget exists", async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.goto();

    await expect(contact.captchaIframe).toBeVisible();
  });

  test("should fail if CAPTCHA not checked", async ({ page }) => {
    const contact = new ContactPage(page);
    await contact.goto();

    // fill form with mock data
    await contact.fillRequiredFields();

    // attempt submission and wait for the server response to render
    await Promise.all([
      page.waitForLoadState("networkidle"),
      contact.submitButton.click(),
    ]);

    // make sure we are still on the contact page
    await page.waitForURL(/\/contact/);

    // should display error message on page
    const errorDrupalMessage = page.locator(
      ":text-matches('The answer you entered for the CAPTCHA was not correct', 'i')",
    );
    await expect(errorDrupalMessage).toBeVisible();

    // check if submit button is still there
    await expect(contact.submitButton).toBeVisible();
  });
});
