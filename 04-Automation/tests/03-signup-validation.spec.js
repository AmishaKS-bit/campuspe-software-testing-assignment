const { test, expect } = require('@playwright/test');
const { sel } = require('../utils/selectors');

// Scenario 3 - Verify Sign Up form validation.
// Only EMPTY and INVALID emails are submitted, so no OTP is ever requested
// and no real account or mailbox is involved.
async function openSignup(page) {
  await page.goto('/');
  await sel.signupEntry(page).click();
  await expect(page.getByRole('dialog', { name: /welcome to campuspe/i })).toBeVisible();
  await sel.signupRoleCandidate(page).click();
  await expect(sel.emailInput(page)).toBeVisible();
}

/** Validation can be a custom message OR native browser validation. */
async function expectRejected(page) {
  await expect
    .poll(
      async () => {
        const nativeInvalid = await sel.emailInput(page).evaluate((el) => !el.checkValidity()).catch(() => false);
        const messageShown = await sel.validationError(page).isVisible().catch(() => false);
        return nativeInvalid || messageShown;
      },
      { message: 'Expected the form to reject the email with a validation error', timeout: 8_000 }
    )
    .toBe(true);
}

test.describe('TC_AUTO_003 - Sign Up form validation', () => {
  test('empty email is rejected', async ({ page }) => {
    await openSignup(page);
    await sel.emailInput(page).fill('');
    await sel.signupSubmit(page).click();
    await expectRejected(page);
  });

  test('malformed email is rejected', async ({ page }) => {
    await openSignup(page);
    await sel.emailInput(page).fill('not-an-email');
    await sel.signupSubmit(page).click();
    await expectRejected(page);
  });
});
