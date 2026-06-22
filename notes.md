# Exercise 1

Goal: If CAPTCHA isn't solved, it should show an error message on the page

I want to mock the form fields then hit submit to make sure it fails.

ids:

```
firstNameField = edit-field-first-name-0-value
lastNameField = edit-field-last-name-0-value
emailField = edit-mail
organizationField = edit-field-organization-0-value
messageField = edit-message-0-value
submitButton = edit-submit
captchaIframe = iframe[title="reCAPTCHA"]
captchaResponseField = g-recaptcha-response
```

- need to fill out the form before clicking "Send"
- CAPTCHA is rendered in an iframe.
- submitting form with the captcha not solved returns drupal error message

Steps:

1. Find the `ids` for each input field from the form (https://lastcallmedia.com/contact)
2. Mock the contact page using the `ids` in `playwright/pages/contact.ts`
3. Create tests
   1. Check if the CAPTCHA exists
   2. Submit form without CAPTCHA should fail

# Exercise 2

Goal: fix activeAccounts test

bugs:

1. the file is not being read correctly. should be read from `src/data/accounts.json`
2. missing underscore between `name` and `id`
3. missing `await` in activeAccounts tests. `getActiveAccounts` is an async function and returns a promise
4. missing `async` in activeAccounts test. we use `await` to get accounts, so we need to make the test promise based
5. ts error, not seeing `describe` in `activeAcounts.spec.ts`. added `types : ["node", "jest"]` to `compilerOptions` in `tsconfig.json`

# Exercise 3

Goal: write function that changes test results into grouped format

function:

1. loops through test results array
2. groups by runId
3. groups by severity
4. returns with single object with grouped runIds and grouped severity with testName and message

```typescript
{
  [runId: string]: {
    low?: {
      testName: string;
      message: string;
    }[];
    medium?: {
      testName: string;
      message: string;
    }[];
    high?: {
      testName: string;
      message: string;
    }[];
  };
}
```

tests:

1. returns an empty object if given an empty array
2. doesnt include passing tests
3. group results by runId
4. groups results by runId and severity
5. should only return failed tests with runId
6. groups severity with correct key
7. groups multiple failures with the same severity
8. should only show testName and message in output
9. does not mutate the original input array

TODO:

1. larger test with more complicated cases
2. generalize severity with constant variable (so i don't need to keep manually typing it)
3. maybe a test to check if a failure has a message?

# General

Started: 3:23pm 6/21
Ended: 5:30pm 6/21
