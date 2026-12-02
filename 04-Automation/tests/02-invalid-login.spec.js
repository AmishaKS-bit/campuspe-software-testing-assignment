const { test, expect } = require('@playwright/test');
const { sel } = require('../utils/selectors');
const { openLoginForm, submitLogin } = require('../utils/helpers');

// Scenario 2 - Verify login with invalid credentials. Uses synthetic data only.
test('TC_AUTO_002 - Login with invalid credentials is rejected', async ({ page }) => {
  await openLoginForm(page);
  await submitLogin(page, 'invalid.user@example.com', 'WrongPassword@123');

  // Login must be rejected with an error ...
  await expect(sel.loginError(page)).toBeVisible();

  // ... and the user must NOT be logged in.
  await expect(sel.passwordInput(page)).toBeVisible();
  await expect(sel.loggedInMarker(page)).toBeHidden();
});
