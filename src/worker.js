// TinyBot demo — Cloudflare Workers entry.
// Rewrites clean paths to their .html files; everything else is served by the
// static Assets binding (./public). For the opendot variant only /mobile is
// mapped (no /about page).
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    if (path === '/mobile') {
      const rewritten = new Request(new URL('/mobile.html', url), request);
      return env.ASSETS.fetch(rewritten);
    }

    return env.ASSETS.fetch(request);
  },
};
