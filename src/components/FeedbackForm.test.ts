import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, test } from 'vitest';

import { WEB3FORMS_PLACEHOLDER } from '../config/site';
import FeedbackForm from './FeedbackForm.astro';

async function render(accessKey: string) {
  const container = await AstroContainer.create();
  return container.renderToString(FeedbackForm, { props: { lang: 'en', accessKey } });
}

test('with the placeholder key the form goes to mailto and carries no Web3Forms fields', async () => {
  const html = await render(WEB3FORMS_PLACEHOLDER);
  expect(html).toMatch(/<form [^>]*action="mailto:support@memath\.app"/);
  expect(html).not.toContain('access_key');
  expect(html).not.toContain('botcheck');
});

test('with a real key the form posts to Web3Forms', async () => {
  const html = await render('abc');
  expect(html).toMatch(/<form [^>]*action="https:\/\/api\.web3forms\.com\/submit"/);
  expect(html).toContain('value="abc"');
  expect(html).not.toMatch(/name="(name|age)"/);
});
