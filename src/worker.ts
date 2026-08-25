/**
 * Canonical host + path enforcement for Search Console.
 *
 * www/http and /index.html must 301 in one hop to https://desigrs.cloud/….
 * Do not redirect /sitemap.xml — serve a real sitemap at that URL so GSC
 * does not classify it as "Page with redirect."
 */
const CANONICAL_HOST = 'desigrs.cloud';

interface Env {
  ASSETS: Fetcher;
}

function canonicalUrl(requestUrl: URL): URL {
  const url = new URL(requestUrl.href);
  url.protocol = 'https:';
  url.hostname = CANONICAL_HOST;
  url.port = '';

  const path = url.pathname;
  if (path === '/index.html' || path === '/index.htm' || path === '/index') {
    url.pathname = '/';
  } else if (path.endsWith('/index.html')) {
    url.pathname = path.slice(0, -'index.html'.length);
  } else if (path.endsWith('/index.htm')) {
    url.pathname = path.slice(0, -'index.htm'.length);
  }

  return url;
}

function mustRedirect(from: URL, to: URL): boolean {
  return (
    from.protocol !== to.protocol ||
    from.hostname.toLowerCase() !== to.hostname ||
    from.pathname !== to.pathname
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const dest = canonicalUrl(url);

    if (mustRedirect(url, dest)) {
      return Response.redirect(dest.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);

    if (response.status === 403 && (request.method === 'GET' || request.method === 'HEAD')) {
      return new Response(response.body, {
        status: 404,
        statusText: 'Not Found',
        headers: response.headers,
      });
    }

    return response;
  },
} satisfies ExportedHandler<Env>;
