const { test, expect } = require('@playwright/test');
const { sel } = require('../utils/selectors');
const { hasCredentials, login } = require('../utils/helpers');

// Scenario 5 - Verify profile page navigation and fields.
// Read-only: opens "Resume & Profile" and checks that the page and its key
// fields exist. It does not type into or save any profile data.
test('TC_AUTO_005 - Profile page opens and shows key sections and fields', async ({ page }) => {
  test.skip(!hasCredentials(), 'Set TEST_EMAIL and TEST_PASSWORD (authorised test account) to run this test');

  await login(page);
  await sel.profileNav(page).click();

  // The profile page itself opened.
  await expect(
    page.getByRole('heading', { name: /account\s*&\s*profile settings/i })
  ).toBeVisible();

  // Key sections (soft assertions: every missing item is reported).
  const sections = [/upload your resume/i, /personal information/i, /portfolio\s*&\s*professional links/i];
  for (const name of sections) {
    await expect.soft(page.getByRole('heading', { name }), `Section ${name} should be visible`).toBeVisible();
  }

  // Key fields.
  const fields = ['First Name', 'Last Name', 'Email Address', 'City', 'LinkedIn', 'GitHub'];
  for (const f of fields) {
    await expect.soft(
      page.getByRole('textbox', { name: new RegExp(f, 'i') }).first(),
      `Field "${f}" should be visible`
    ).toBeVisible();
  }
});