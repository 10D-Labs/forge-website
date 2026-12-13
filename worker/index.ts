// Cloudflare Worker for forgetrainer.ai. Static pages come straight from ./out (see wrangler.jsonc);
// this script only runs for /download and /download/<variant>, which send phones to their store.
import { variants, defaultUrls } from "../src/config/download-variants";

interface Env {
  ASSETS: { fetch: (request: Request) => Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/download(?:\/([^/]+))?\/?$/);
    if (!match) return env.ASSETS.fetch(request);

    const code = match[1];
    const urls = code && variants[code] ? variants[code] : null;
    const ua = request.headers.get("user-agent") || "";

    let destination: string;
    if (/android/i.test(ua)) destination = urls?.android ?? defaultUrls.android;
    else if (/iphone|ipad|ipod/i.test(ua)) destination = urls?.ios ?? defaultUrls.ios;
    else destination = defaultUrls.desktop;

    return Response.redirect(new URL(destination, request.url).toString(), 302);
  },
};
