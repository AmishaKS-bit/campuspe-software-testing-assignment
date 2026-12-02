// Central place for every locator used by the tests.
//
// IMPORTANT: these locators are best-effort starter values written WITHOUT
// access to the live CampusPe DOM. Inspect the page (Chrome DevTools, or
// `npx playwright codegen https://preprod-5927.campuspe.com/`) and adjust
// the values below if a test cannot find an element. Nothing else needs to
// change when the UI differs.

const sel = {
  // Entry points that lead to the Login / Sign Up forms.
  loginEntry:  (page) => page.getByRole('link', { name: /log ?in|sign ?in/i }).or(
                         page.getByRole('button', { name: /log ?in|sign ?in/i })).first(),
  signupEntry: (page) => page.getByRole('link', { name: /create account|sign ?up|register|get started/i }).or(
                         page.getByRole('button', { name: /create account|sign ?up|register|get started/i })).first(),

  // Form fields and buttons.
  emailInput:    (page) => page.getByLabel(/email/i).or(page.getByPlaceholder(/email/i)).first(),
  passwordInput: (page) => page.getByLabel(/password/i).or(page.getByPlaceholder(/password/i)).first(),
  loginSubmit:   (page) => page.getByRole('button', { name: /^(log ?in|sign ?in)$/i }).last(),
  signupRoleCandidate: (page) => page.getByRole('button', { name: /^candidate/i }),
  signupSubmit:  (page) => page.getByRole('dialog').getByRole('button', { name: /otp|continue|sign ?up|register|next|send|get/i }).first(),
  // Messages.
  loginError:      (page) => page.getByText(/invalid|incorrect|wrong|failed|unable|not (found|registered)/i).first(),
  validationError: (page) => page.getByText(/required|valid email|invalid email|enter (a )?(valid )?email/i).first(),

  // Something that is only visible when a user is logged in.
   loggedInMarker: (page) => page.getByText(/resume\s*&\s*profile/i).first(),

  // Navigation.
  jobsNav:    (page) => page.getByRole('link', { name: /^jobs$/i }).or(page.getByText(/^jobs$/i)).first(),
  profileNav: (page) => page.getByRole('link', { name: /profile|my career/i }).or(
                        page.getByRole('button', { name: /profile|my career/i })).first(),

  // Jobs filters.
  postedFilter:  (page) => page.getByText(/^posted$/i).first(),
  oneMonth:      (page) => page.getByText(/^1 month$/i).first(),
  jobTypeFilter: (page) => page.getByText(/^job type$/i).first(),
    jobTypeOption: (page, name) => page.getByRole('group', { name: /job type/i }).getByRole('button', { name: new RegExp(`^${name}$`, 'i') }),
  jobCount: (page) => page.getByRole('region', { name: /filters/i }).getByText(/[\d,]+\s+jobs/i).first(),
};

module.exports = { sel };
