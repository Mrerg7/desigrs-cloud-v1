const CANONICAL_HOST = 'desigrs.cloud';

function canonicalUrl(requestUrl: string): URL {
  const url = new URL(requestUrl);
  url.protocol = 'https:';
  url.hostname = CANONICAL_HOST;
  url.port = '';

  if (url.pathname === '/index.html' || url.pathname === '/index.htm') {
    url.pathname = '/';
  } else if (url.pathname.endsWith('/index.html')) {
    url.pathname = url.pathname.slice(0, -'index.html'.length);
  } else if (url.pathname.endsWith('/index.htm')) {
    url.pathname = url.pathname.slice(0, -'index.htm'.length);
  }

  if (url.pathname === '/sitemap.xml') {
    url.pathname = '/sitemap-index.xml';
  }

  return url;
}

type AssetsEnv = {
  ASSETS: {
    fetch(input: Request): Promise<Response>;
  };
};

export default {
  async fetch(request: Request, env: AssetsEnv): Promise<Response> {
    const incoming = new URL(request.url);
    const canonical = canonicalUrl(request.url);

    if (incoming.href !== canonical.href) {
      return Response.redirect(canonical.href, 301);
    }

    const response = await env.ASSETS.fetch(request);

    // Public pages should never 403 crawlers; treat forbidden static misses as not found.
    if (response.status === 403 && (request.method === 'GET' || request.method === 'HEAD')) {
      return new Response(response.body, {
        status: 404,
        statusText: 'Not Found',
        headers: response.headers,
      });
    }

    return response;
  },
};
