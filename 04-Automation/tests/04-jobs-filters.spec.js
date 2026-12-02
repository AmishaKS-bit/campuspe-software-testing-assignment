const { test, expect } = require('@playwright/test');
const { sel } = require('../utils/selectors');
const { hasCredentials, login } = require('../utils/helpers');

// Scenario 4 - Jobs page filters respond when selected.
// Related manual bugs: JOB_BUG_004 (1 month), JOB_BUG_006 (Job Type).
// A failure here means "no visible effect": confirm manually before reporting a defect.

async function jobCount(page) {
  return ((await sel.jobCount(page).innerText().catch(() => '')) || '').trim();
}

async function countChanged(page, before) {
  try {
    await expect.poll(() => jobCount(page), { timeout: 6000 }).not.toBe(before);
    return true;
  } catch {
    return false;
  }
}

test('TC_AUTO_004 - Jobs page filters respond when selected', async ({ page }, testInfo) => {
  test.skip(!hasCredentials(), 'Set TEST_EMAIL and TEST_PASSWORD (authorised test account) to run this test');

  await login(page);
  await sel.jobsNav(page).click();
  await expect(sel.postedFilter(page)).toBeVisible();

  await test.step('Posted filter - select "1 month"', async () => {
    const before = await jobCount(page);
    await sel.postedFilter(page).click();
    const oneMonth = sel.oneMonth(page);
    await expect(oneMonth).toBeVisible();
    await oneMonth.click();
    const changed = await countChanged(page, before);
    const triggerText = ((await sel.postedFilter(page).innerText().catch(() => '')) || '').toLowerCase();
    console.log(`Posted 1 month: count before="${before}" after="${await jobCount(page)}"`);
    await testInfo.attach('after-1-month', { body: await page.screenshot(), contentType: 'image/png' });
    expect.soft(changed || triggerText.includes('1 month'),
      'No visible effect after selecting "1 month" (job count and filter label unchanged)').toBe(true);
  });

  await test.step('Job Type filter - select "Part-Time"', async () => {
    const before = await jobCount(page);
    await sel.jobTypeOption(page, 'Part-Time').click();
    const changed = await countChanged(page, before);
    console.log(`Part-Time: count before="${before}" after="${await jobCount(page)}"`);
    await testInfo.attach('after-part-time', { body: await page.screenshot(), contentType: 'image/png' });
    expect.soft(changed, 'Job count did not change after selecting "Part-Time"').toBe(true);
  });
});