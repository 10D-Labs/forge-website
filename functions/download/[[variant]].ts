// /download and /download/<variant>: send phones to their store, desktops to the store badges.
// Replaces the Next.js middleware, which a static export can't run.
import { variants, defaultUrls } from "../../src/config/download-variants";

export const onRequest = ({ request, params }: { request: Request; params: { variant?: string[] } }) => {
  const code = params.variant?.[0];
  const urls = code && variants[code] ? variants[code] : null;
  const ua = request.headers.get("user-agent") || "";

  let destination: string;
  if (/android/i.test(ua)) destination = urls?.android ?? defaultUrls.android;
  else if (/iphone|ipad|ipod/i.test(ua)) destination = urls?.ios ?? defaultUrls.ios;
  else destination = defaultUrls.desktop;

  return Response.redirect(new URL(destination, request.url).toString(), 302);
};
