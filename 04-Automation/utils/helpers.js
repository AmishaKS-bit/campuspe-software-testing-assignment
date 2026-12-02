const { expect } = require('@playwright/test');
const { sel } = require('./selectors');

/** Credentials come from environment variables - never hard-code them. */
function getCredentials() {
  return { email: process.env.TEST_EMAIL, password: process.env.TEST_PASSWORD };
}

/** True when both TEST_EMAIL and TEST_PASSWORD are set. */
function hasCredentials() {
  const { email, password } = getCredentials();
  return Boolean(email && password);
}

/** Opens the app and makes sure the login form is on screen. */
async function openLoginForm(page) {
  await page.goto('/');
  if (!(await sel.passwordInput(page).isVisible().catch(() => false))) {
    await sel.loginEntry(page).click();
  }
  await expect(sel.emailInput(page)).toBeVisible();
  await expect(sel.passwordInput(page)).toBeVisible();
}

/** Submits the login form with the given credentials. */
async function submitLogin(page, email, password) {
  await sel.emailInput(page).fill(email);
  await sel.passwordInput(page).fill(password);
  await sel.loginSubmit(page).click();
}

/** Logs in with the authorised test account from the environment. */
async function login(page) {
  const { email, password } = getCredentials();
  await openLoginForm(page);
  await submitLogin(page, email, password);
  await expect(sel.loggedInMarker(page)).toBeVisible({ timeout: 20_000 });
}

/**
 * Checks that an option now looks selected. It accepts any of the common
 * signals: ARIA state, a checked input, an active/selected CSS class, or the
 * trigger text showing the chosen label.
 */
async function expectOptionSelected(option, trigger, label) {
  await expect
    .poll(
      async () => {
        const selected = await option
          .evaluate((el) => {
            const node = el.closest('[role],button,label,li,div') || el;
            const cls = (node.className || '').toString().toLowerCase();
            const ariaOn = ['aria-selected', 'aria-checked', 'aria-pressed', 'data-state'].some((a) =>
              ['true', 'checked', 'active', 'on'].includes((node.getAttribute(a) || '').toLowerCase())
            );
            return ariaOn || /\b(active|selected|checked)\b/.test(cls) || Boolean(node.querySelector('input:checked'));
          })
          .catch(() => false);
        if (selected) return true;
        const text = (await trigger.innerText().catch(() => '')) || '';
        return text.toLowerCase().includes(label.toLowerCase());
      },
      { message: `Expected "${label}" to appear selected`, timeout: 8_000 }
    )
    .toBe(true);
}

module.exports = { getCredentials, hasCredentials, openLoginForm, submitLogin, login, expectOptionSelected };
