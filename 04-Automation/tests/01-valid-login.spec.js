const { test, expect } = require('@playwright/test');
const { sel } = require('../utils/selectors');
const { getCredentials, hasCredentials, openLoginForm, submitLogin } = require('../utils/helpers');

// Scenario 1 - Verify login with valid credentials (authorised test account only).
test('TC_AUTO_001 - Login with valid credentials', async ({ page }) => {
  test.skip(!hasCredentials(), 'Set TEST_EMAIL and TEST_PASSWORD (authorised test account) to run this test');

  const { email, password } = getCredentials();

  await openLoginForm(page);
  await submitLogin(page, email, password);

  // The user should now be logged in: a logged-in-only element is visible
  // and the password field is gone.
  await expect(sel.loggedInMarker(page)).toBeVisible({ timeout: 20_000 });
  await expect(sel.passwordInput(page)).toBeHidden();
});
