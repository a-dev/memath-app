const MARKDOWN = 'text/markdown; charset=utf-8';

type Representation = 'html' | 'markdown' | 'unacceptable';

function negotiate(accept: string | null): Representation {
  if (accept === null) return 'html';

  const ranges = new Map<string, number>();
  for (const entry of accept.toLowerCase().split(',')) {
    const [type, ...params] = entry.trim().split(';');
    const weight = params.map((param) => param.trim()).find((param) => param.startsWith('q='));
    const value = weight?.slice(2);
    const quality =
      value === undefined ? 1 : /^([01](?:\.\d{0,3})?|\.\d{1,3})$/.test(value) ? Number(value) : 0;
    ranges.set(type.trim(), quality <= 1 ? quality : 0);
  }

  const wildcard = ranges.get('text/*') ?? ranges.get('*/*') ?? 0;
  const html = ranges.get('text/html') ?? wildcard;
  const explicitMarkdown = ranges.get('text/markdown');
  const markdown = explicitMarkdown ?? wildcard;
  if (markdown > 0 && (markdown > html || (markdown === html && explicitMarkdown !== undefined))) {
    return 'markdown';
  }
  return html > 0 ? 'html' : 'unacceptable';
}

function withAccept(headers: Headers) {
  headers.append('Vary', 'Accept');
  // Shared CDN caches may ignore Vary: Accept. The underlying static assets are cached by path.
  headers.set('Cache-Control', 'private, no-store');
}

function markdownNotFound(request: Request, negotiated: boolean) {
  const headers = new Headers({ 'Content-Type': MARKDOWN });
  if (negotiated) withAccept(headers);
  const body = `# Not found\n\nSee the [site index](${new URL('/llms.txt', request.url)}).\n`;
  return new Response(request.method === 'HEAD' ? null : body, { status: 404, headers });
}

interface Env {
  ASSETS: Pick<typeof globalThis, 'fetch'>;
}

export default {
  async fetch(request: Request, { ASSETS }: Env): Promise<Response> {
    const url = new URL(request.url);
    if (request.method !== 'GET' && request.method !== 'HEAD') return ASSETS.fetch(request);

    const explicit = url.pathname.endsWith('.md');
    if (explicit) {
      const asset = await ASSETS.fetch(request);
      if (asset.status === 404) {
        await asset.body?.cancel();
        return markdownNotFound(request, false);
      }
      if (!asset.ok && asset.status !== 304) return asset;
      const response = new Response(asset.body, asset);
      response.headers.set('Content-Type', MARKDOWN);
      return response;
    }

    const asset = await ASSETS.fetch(request);
    if (url.pathname.endsWith('.txt')) return asset;

    const alternate = asset.headers
      .get('Link')
      ?.match(/^<([^>]+)>; rel="alternate"; type="text\/markdown"$/)?.[1];
    if (!alternate && asset.status !== 404) return asset;

    const representation = negotiate(request.headers.get('Accept'));
    if (asset.status === 404 && representation === 'markdown') {
      await asset.body?.cancel();
      return markdownNotFound(request, true);
    }
    if (!alternate && asset.status === 404) {
      const response = new Response(asset.body, asset);
      withAccept(response.headers);
      return response;
    }

    if (alternate && representation === 'markdown') {
      await asset.body?.cancel();
      const markdown = await ASSETS.fetch(
        new Request(new URL(alternate, url), { method: request.method }),
      );
      if (markdown.status === 404) {
        await markdown.body?.cancel();
        return markdownNotFound(request, true);
      }
      if (!markdown.ok) return markdown;
      const response = new Response(markdown.body, markdown);
      response.headers.set('Content-Type', MARKDOWN);
      withAccept(response.headers);
      return response;
    }
    if (representation === 'unacceptable') {
      await asset.body?.cancel();
      const headers = new Headers();
      withAccept(headers);
      return new Response(null, { status: 406, headers });
    }
    const response = new Response(asset.body, asset);
    withAccept(response.headers);
    return response;
  },
};
