import { describe, expect, it } from 'vitest';

import worker from './index';

const htmlBody = '<main>Help page HTML</main>';
const markdownBody = '# Help page Markdown';
const htmlContentType = 'text/html; charset=utf-8';
const markdownContentType = 'text/markdown; charset=utf-8';

interface AssetRequest {
  path: string;
  method: string;
}

function makeAssets(requests: AssetRequest[]) {
  const assets = {
    async fetch(this: void, input: RequestInfo | URL): Promise<Response> {
      const fetchRequest = input instanceof Request ? input : new Request(input);
      const url = new URL(fetchRequest.url);
      requests.push({ path: url.pathname, method: fetchRequest.method });

      const isMarkdown = url.pathname === '/help.md';
      const isHelpPage = url.pathname === '/help';
      const headers = new Headers({
        'Content-Type': isMarkdown ? markdownContentType : htmlContentType,
      });
      if (isMarkdown) headers.set('Cache-Control', 'public, max-age=3600');
      if (isHelpPage) {
        headers.set('Link', '</help.md>; rel="alternate"; type="text/markdown"');
      }

      return new Response(
        fetchRequest.method === 'HEAD'
          ? null
          : isMarkdown
            ? markdownBody
            : isHelpPage
              ? htmlBody
              : '<main>Asset not found</main>',
        { status: isHelpPage || isMarkdown ? 200 : 404, headers },
      );
    },
  };
  return {
    fetch: Object.assign(assets.fetch, {
      preconnect: (_url: string | URL, _options?: Parameters<typeof fetch.preconnect>[1]) => {
        throw new Error('Unexpected asset preconnect');
      },
    }),
  };
}

async function workerRequest(
  path: string,
  requests: AssetRequest[],
  options: { accept?: string; method?: string } = {},
) {
  const headers = new Headers();
  if (options.accept !== undefined) headers.set('Accept', options.accept);
  return worker.fetch(
    new Request(`https://example.test${path}`, {
      method: options.method ?? 'GET',
      headers,
    }),
    { ASSETS: makeAssets(requests) },
  );
}

function expectNegotiatedHeaders(response: Response) {
  expect(
    response.headers
      .get('Vary')
      ?.split(',')
      .map((value) => value.trim()),
  ).toContain('Accept');
  expect(response.headers.get('Cache-Control')).toBe('private, no-store');
}

describe('Cloudflare Worker fetch handler', () => {
  it('serves HTML by default and negotiates the Markdown alternate', async () => {
    const assetRequests: AssetRequest[] = [];

    const html = await workerRequest('/help', assetRequests);
    expect(html.status).toBe(200);
    expect(html.headers.get('Content-Type')).toBe(htmlContentType);
    expect(await html.text()).toBe(htmlBody);
    expectNegotiatedHeaders(html);

    const markdown = await workerRequest('/help', assetRequests, { accept: 'text/markdown' });
    expect(markdown.status).toBe(200);
    expect(markdown.headers.get('Content-Type')).toBe(markdownContentType);
    expect(await markdown.text()).toBe(markdownBody);
    expectNegotiatedHeaders(markdown);
    expect(assetRequests).toEqual([
      { path: '/help', method: 'GET' },
      { path: '/help', method: 'GET' },
      { path: '/help.md', method: 'GET' },
    ]);
  });

  it('serves an explicit Markdown URL with its asset caching behavior', async () => {
    const assetRequests: AssetRequest[] = [];

    const response = await workerRequest('/help.md', assetRequests);
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe(markdownContentType);
    expect(await response.text()).toBe(markdownBody);
    expect(response.headers.get('Vary')).toBeNull();
    expect(response.headers.get('Cache-Control')).toBe('public, max-age=3600');
    expect(assetRequests).toEqual([{ path: '/help.md', method: 'GET' }]);
  });

  it('returns an empty 406 for an unsupported representation', async () => {
    const assetRequests: AssetRequest[] = [];

    const response = await workerRequest('/help', assetRequests, { accept: 'application/json' });
    expect(response.status).toBe(406);
    expect(await response.text()).toBe('');
    expectNegotiatedHeaders(response);
    expect(assetRequests).toEqual([{ path: '/help', method: 'GET' }]);
  });

  it('returns distinguishable HTML and Markdown 404 responses', async () => {
    const assetRequests: AssetRequest[] = [];

    const html = await workerRequest('/missing', assetRequests, { accept: 'text/html' });
    expect(html.status).toBe(404);
    expect(html.headers.get('Content-Type')).toBe(htmlContentType);
    expect(await html.text()).toBe('<main>Asset not found</main>');
    expectNegotiatedHeaders(html);

    const markdown = await workerRequest('/missing', assetRequests, { accept: 'text/markdown' });
    expect(markdown.status).toBe(404);
    expect(markdown.headers.get('Content-Type')).toBe(markdownContentType);
    const markdownBodyText = await markdown.text();
    expect(markdownBodyText).toContain('# Not found');
    expect(markdownBodyText).not.toBe('<main>Asset not found</main>');
    expectNegotiatedHeaders(markdown);
    expect(assetRequests).toEqual([
      { path: '/missing', method: 'GET' },
      { path: '/missing', method: 'GET' },
    ]);
  });

  it('forwards HEAD to the Markdown alternate and omits the body', async () => {
    const assetRequests: AssetRequest[] = [];

    const response = await workerRequest('/help', assetRequests, {
      accept: 'text/markdown',
      method: 'HEAD',
    });
    expect(response.status).toBe(200);
    expect(response.headers.get('Content-Type')).toBe(markdownContentType);
    expect(await response.text()).toBe('');
    expectNegotiatedHeaders(response);
    expect(assetRequests).toEqual([
      { path: '/help', method: 'HEAD' },
      { path: '/help.md', method: 'HEAD' },
    ]);
  });
});
