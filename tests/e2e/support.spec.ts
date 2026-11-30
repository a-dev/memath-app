import { expect, type Page, type Request, test } from '@playwright/test';

const ENDPOINT = 'https://api.web3forms.com/submit';
const DRAFT = 'The timer stops when I rotate the phone.';

async function fill(page: Page) {
  await page.getByLabel('Topic').selectOption('Bug');
  await page.getByLabel('Message').fill(DRAFT);
  await page.getByLabel('Platform (optional)').selectOption('iOS');
  await page.getByLabel('App version (optional)').fill('1.0.0');
}

async function readFormData(request: Request): Promise<FormData> {
  const body = request.postDataBuffer();
  if (!body) throw new Error('Expected the intercepted request to have a body');

  const contentType = request.headers()['content-type'];
  if (!contentType) throw new Error('Expected the intercepted request to have a Content-Type');

  return new Response(Uint8Array.from(body), {
    headers: { 'content-type': contentType },
  }).formData();
}

test('a sent message shows the success note and clears the form', async ({ page }) => {
  let fields: FormData | undefined;
  await page.route(ENDPOINT, async (route) => {
    fields = await readFormData(route.request());
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/support');
  await fill(page);
  await page.getByRole('button', { name: 'Send feedback' }).click();

  await expect(page.getByRole('status')).toContainText('your message is on its way');
  await expect(page.getByLabel('Message')).toHaveValue('');
  expect(fields).toBeDefined();
  expect(fields?.get('access_key')).toBe('e2e-test-key');
  expect(fields?.get('subject')).toBe('Memath feedback [en]: Bug');
  expect(fields?.get('topic')).toBe('Bug');
  expect(fields?.get('message')).toBe(DRAFT);
  expect(fields?.get('platform')).toBe('iOS');
  expect(fields?.get('app_version')).toBe('1.0.0');
});

test('a provider rejection keeps the draft and allows a successful retry', async ({ page }) => {
  let attempts = 0;
  let retryMethod: string | undefined;
  let retryFields: FormData | undefined;
  await page.route(ENDPOINT, async (route) => {
    attempts += 1;
    if (attempts === 1) {
      await route.fulfill({ status: 200, json: { success: false } });
      return;
    }

    const request = route.request();
    retryMethod = request.method();
    retryFields = await readFormData(request);
    await route.fulfill({ json: { success: true } });
  });
  await page.goto('/support');
  await fill(page);
  await page.getByRole('button', { name: 'Send feedback' }).click();

  const mail = page.getByRole('link', { name: 'Send it by email instead' });
  await expect(mail).toBeVisible();
  await expect(page.getByLabel('Message')).toHaveValue(DRAFT);
  const href = decodeURIComponent((await mail.getAttribute('href')) ?? '');
  expect(href).toMatch(
    /^mailto:support@memath\.app\?subject=Memath feedback \[en\]: Bug&body=Topic: Bug/,
  );
  expect(href).toContain(DRAFT);

  const submit = page.getByRole('button', { name: 'Send feedback' });
  await expect(submit).toBeEnabled();
  await submit.click();

  await expect(page.getByRole('status')).toContainText('your message is on its way');
  await expect(mail).toBeHidden();
  await expect(page.getByLabel('Message')).toHaveValue('');
  expect(attempts).toBe(2);
  expect(retryMethod).toBe('POST');
  expect(retryFields?.get('message')).toBe(DRAFT);
});

test('an HTTP failure keeps the draft and offers the email fallback', async ({ page }) => {
  await page.route(ENDPOINT, (route) => route.fulfill({ status: 500, json: { success: true } }));
  await page.goto('/support');
  await fill(page);
  await page.getByRole('button', { name: 'Send feedback' }).click();

  await expect(page.getByRole('link', { name: 'Send it by email instead' })).toBeVisible();
  await expect(page.getByLabel('Message')).toHaveValue(DRAFT);
});

for (const [caseName, message] of [
  ['accented characters', 'ü'.repeat(4000)],
  ['an emoji near the cutoff', `${'a'.repeat(1725)}😃${'a'.repeat(10)}`],
] as const) {
  test(`a long message with ${caseName} is cut so the mailto link stays short`, async ({
    page,
  }) => {
    await page.route(ENDPOINT, (route) => route.abort());
    await page.goto('/support');
    await fill(page);
    await page.getByLabel('Message').fill(message);
    await page.getByRole('button', { name: 'Send feedback' }).click();

    const mail = page.getByRole('link', { name: 'Send it by email instead' });
    await expect(mail).toBeVisible();
    const href = (await mail.getAttribute('href')) ?? '';
    expect(href.length).toBeLessThanOrEqual(1800);
    expect(decodeURIComponent(href)).toMatch(/…$/);
  });
}

test('an empty or short message blocks submission with the default topic', async ({ page }) => {
  let called = false;
  await page.route(ENDPOINT, (route) => {
    called = true;
    return route.fulfill({ json: { success: true } });
  });
  await page.goto('/support');
  await page.getByRole('button', { name: 'Send feedback' }).click();

  await expect(page.getByLabel('Topic')).toHaveValue('Question');
  expect(
    await page
      .getByLabel('Message')
      .evaluate((el: HTMLTextAreaElement) => el.validity.valueMissing),
  ).toBe(true);
  expect(called).toBe(false);
  await page.getByLabel('Message').fill('short');
  await page.getByRole('button', { name: 'Send feedback' }).click();
  expect(
    await page.getByLabel('Message').evaluate((el: HTMLTextAreaElement) => el.validity.tooShort),
  ).toBe(true);
  expect(called).toBe(false);
  await expect(page.getByText('your message is on its way')).toBeHidden();

  await page.getByLabel('Message').fill('A question about the timer.');
  await page.getByRole('button', { name: 'Send feedback' }).click();
  await expect(page.getByRole('status')).toContainText('your message is on its way');
  expect(called).toBe(true);
});

test('the honeypot is hidden from people and from screen readers', async ({ page }) => {
  await page.goto('/support');
  const honeypot = page.locator('input[name="botcheck"]');
  await expect(honeypot).toHaveCount(1);
  await expect(honeypot).toBeHidden();
  await expect(page.getByRole('checkbox')).toHaveCount(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the form posts natively to Web3Forms and follows its redirect', async ({ page }) => {
    let submittedMethod: string | undefined;
    let submittedIsNavigation: boolean | undefined;
    let submittedUrl: URL | undefined;
    let submittedContentType: string | undefined;
    let submittedFields: URLSearchParams | undefined;
    await page.route('https://api.web3forms.com/**', async (route) => {
      const request = route.request();
      submittedMethod = request.method();
      submittedIsNavigation = request.isNavigationRequest();
      submittedUrl = new URL(request.url());
      submittedContentType = request.headers()['content-type'];
      submittedFields = new URLSearchParams(request.postData() ?? '');
      const redirect = submittedFields.get('redirect');
      if (!redirect) {
        await route.fulfill({ status: 400 });
        return;
      }

      const previewRedirect = new URL(new URL(redirect).pathname, page.url()).href;
      await route.fulfill({
        status: 303,
        headers: { location: previewRedirect },
      });
    });
    await page.goto('/support');
    const form = page.locator('form[data-feedback-form]');
    await expect(form).toHaveAttribute('action', ENDPOINT);
    await expect(form.locator('input[name="redirect"]')).toHaveValue(/\/support\/thanks$/);
    await fill(page);
    await page.getByRole('button', { name: 'Send feedback' }).click();

    expect(submittedMethod).toBe('POST');
    expect(submittedIsNavigation).toBe(true);
    expect(submittedUrl?.origin).toBe('https://api.web3forms.com');
    expect(submittedUrl?.pathname).toBe('/submit');
    expect(submittedUrl?.search).toBe('');
    expect(submittedContentType).toMatch(/^application\/x-www-form-urlencoded/);
    expect(submittedFields?.get('message')).toBe(DRAFT);
    expect(submittedFields?.get('access_key')).toBe('e2e-test-key');
    const redirect = submittedFields?.get('redirect');
    expect(redirect).toBeDefined();
    const redirectUrl = new URL(redirect ?? '');
    expect(redirectUrl.origin).toBe('https://memath.app');
    expect(redirectUrl.pathname).toBe('/support/thanks');
    await expect(page.locator('h1')).toHaveText('Thanks, your message is on its way.');
  });
});
