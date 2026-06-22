import { Page } from "@playwright/test";

export default class BasePageObject {
  constructor(page: Page) {
    this.page = page;
  }

  readonly page: Page;
}
