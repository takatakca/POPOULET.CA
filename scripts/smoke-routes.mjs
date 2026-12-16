#!/usr/bin/env node
/**
 * Route crawl for the COMPILED server (used by .github/workflows/verify-branch.yml, also runnable locally).
 *
 *   node scripts/smoke-routes.mjs <origin> [server-log-file]
 *
 * Fails when
 *   - a route advertised in /sitemap.xml (or one of the customer routes the sitemap omits) does not answer 200 with
 *     server-rendered HTML that contains an <h1>, or shows the router's "page didn't load" fallback; or
 *   - the server log contains a render or runtime error after the crawl.
 *
 * Why: in the 2026-12-16 recette /track answered 200 with an empty 5.8 KB shell while the server log said
 * "Error in renderToReadableStream: TypeError: Cannot read properties of undefined (reading 'trackingUrl')". The sitemap was
 * advertising that page and no check looked at status plus content plus log together.
 */
import { readFileSync } from "node:fs";

const [origin, logPath] = process.argv.slice(2);
if (!origin) {
  console.error("usage: node scripts/smoke-routes.mjs <origin> [server-log-file]");
  process.exit(2);
}

// Customer-facing routes that the sitemap does not list but that must render.
const EXTRA_ROUTES = [
  "/checkout",
  "/help",
  "/rewards",
  "/account/sign-in",
  "/account/sign-up",
  "/account/forgot-password",
  "/support/order",
];
const LOG_ERRORS =
  /Error in renderToReadableStream|TypeError|ReferenceError|RangeError|SyntaxError|Unhandled/;
const MIN_SITEMAP_ROUTES = 10;

const failures = [];
const fail = (message) => failures.push(message);

async function fetchText(path) {
  const res = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(20000) });
  return { res, text: await res.text() };
}

const sitemap = await fetchText("/sitemap.xml");
if (sitemap.res.status !== 200) {
  console.error(`/sitemap.xml answered ${sitemap.res.status}`);
  process.exit(1);
}
const sitemapPaths = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => {
  const url = new URL(m[1].trim());
  return url.pathname + url.search;
});
if (sitemapPaths.length < MIN_SITEMAP_ROUTES) {
  fail(
    `sitemap lists only ${sitemapPaths.length} routes (expected at least ${MIN_SITEMAP_ROUTES})`,
  );
}

const paths = [...new Set([...sitemapPaths, ...EXTRA_ROUTES])];
console.log(
  `Crawling ${paths.length} routes (${sitemapPaths.length} from the sitemap) on ${origin}`,
);

for (const path of paths) {
  let status = "ERR";
  let h1 = 0;
  let bytes = 0;
  try {
    const { res, text } = await fetchText(path);
    status = res.status;
    bytes = text.length;
    h1 = (text.match(/<h1[\s>]/g) ?? []).length;
    if (res.status !== 200) fail(`${path}: HTTP ${res.status}`);
    else if (!/^text\/html\b/i.test(res.headers.get("content-type") ?? ""))
      fail(`${path}: not HTML`);
    else if (h1 === 0)
      fail(`${path}: server-rendered HTML has no <h1> (${bytes} bytes), the page did not render`);
    else if (/This page didn.t load/i.test(text)) fail(`${path}: router error fallback is showing`);
  } catch (error) {
    fail(`${path}: request failed (${error?.message ?? error})`);
  }
  console.log(`${String(status).padEnd(4)} h1=${h1} ${String(bytes).padStart(7)} B  ${path}`);
}

if (logPath) {
  // Give the stream a moment to flush render errors that surface after the response was sent.
  await new Promise((resolve) => setTimeout(resolve, 500));
  const lines = readFileSync(logPath, "utf8")
    .split("\n")
    .filter((line) => LOG_ERRORS.test(line));
  for (const line of lines.slice(0, 5)) fail(`server log: ${line.trim().slice(0, 200)}`);
  if (lines.length > 5) fail(`server log: ${lines.length - 5} more error line(s)`);
}

if (failures.length > 0) {
  console.error(`\n${failures.length} problem(s):`);
  for (const message of failures) console.error(` - ${message}`);
  process.exit(1);
}
console.log(
  `\nAll ${paths.length} routes rendered (200, <h1>) and the server log has no render errors.`,
);
