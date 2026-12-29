#!/usr/bin/env node
/**
 * Lead-generation Task 3.2 — Google Search Console readiness check.
 *
 *   npm run verify:search-console          # repository wiring only (no network)
 *   npm run verify:search-console -- --live  # also fetch robots.txt, sitemap.xml
 *                                            # and the verification file
 *
 * Google Search Console cannot be driven from this repository: submitting a
 * sitemap, reading its processing status and seeing coverage/impressions all
 * require the owner's own Google account. What *can* be checked is the half
 * that lives in the code — and this script checks it, then prints the exact
 * owner steps that remain (`SEARCH_CONSOLE_SETUP.md`).
 *
 * Repository checks (always run, no network):
 *   - the HTML-file verification token in `public/` is present and shaped like
 *     the one Search Console issues, and is reported with the URL Google
 *     fetches to read it;
 *   - `app/robots.ts` allows crawling and names exactly one sitemap, derived
 *     from `lib/sitemap.ts` (no hand-written URL that can drift);
 *   - `lib/sitemap.ts` builds that URL from the single business source
 *     (`data/site.ts`), so the submitted URL and the served file agree;
 *   - `app/sitemap.ts` retains the legacy sitemap route, with hreflang
 *     alternates and the build-time coverage/search guards;
 *   - the retired per-language sitemap URLs still redirect (crawlers that
 *     learned them before the consolidation never see a 404);
 *   - the owner runbook exists.
 *
 * `--live` additionally fetches the deployed site (read-only, no credentials)
 * to check `/robots.txt`, the sitemap index, its children and legacy URL set,
 * and the verification file. Google processing and indexing remain unknown.
 *
 * Honesty rules:
 *   - Whether the sitemap is *submitted* and *processed* in Search Console is
 *     **not claimed** here — only the owner's Search Console account can show
 *     that (§3 of the runbook).
 *   - Offline `--live` runs say so and exit 0: "could not check" is never
 *     reported as a pass or a failure.
 *   - Exit 1 is reserved for defects this script actually observed (a missing
 *     token, a sitemap that 404s, robots.txt naming a different sitemap).
 */

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { parseSitemap, compareSitemapEntries } from "../lib/qa/sitemap-parity.mjs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const read = (path) => readFileSync(join(ROOT, path), "utf8");
const readIfExists = (path) => (existsSync(join(ROOT, path)) ? read(path) : null);

const live = process.argv.slice(2).includes("--live");
const lines = [];
const defects = [];

function line(text = "") {
  lines.push(text);
}
function ok(message) {
  line(`  ✓ ${message}`);
}
function bad(message) {
  defects.push(message);
  line(`  ✗ ${message}`);
}
function skip(message) {
  line(`  – ${message}`);
}

line("Renovix Home Services — Google Search Console readiness check");
line(live ? "(repository wiring + live fetch of the deployed site)" : "(repository wiring only; add --live to fetch the deployed site)");
line("");

/* ------------------------------------------------------------------------ */
/* 1. The verification file                                                  */
/* ------------------------------------------------------------------------ */

line("1. Site verification (HTML file method)");

const publicDir = join(ROOT, "public");
const verificationFiles = existsSync(publicDir)
  ? readdirSync(publicDir).filter((name) => /^google.*\.html$/.test(name))
  : [];

const siteSource = read("data/site.ts");
const siteUrl = siteSource.match(/^\s*url:\s*"(https:\/\/[^"]+)",\s*$/m)?.[1] ?? null;

if (siteUrl === null) {
  bad("data/site.ts no longer declares the site URL — the verification URL cannot be built");
} else {
  ok(`site URL: ${siteUrl}`);
}

let verificationToken = null;
let verificationFileName = null;

if (verificationFiles.length === 0) {
  bad("no Google verification HTML file in public/ — Search Console's HTML-file method would fail");
} else {
  for (const name of verificationFiles) {
    const body = readFileSync(join(publicDir, name), "utf8").trim();
    const match = body.match(/^google-site-verification:\s*(\S+)$/);
    if (!match) {
      bad(`public/${name} does not contain a "google-site-verification: <token>" line`);
      continue;
    }
    if (/^(x+|X+|0+)$/.test(match[1])) {
      bad(`public/${name} holds a placeholder token — Search Console will never accept it`);
      continue;
    }
    verificationToken = match[1];
    verificationFileName = name;
    ok(`verification file: public/${name} (token ${match[1].length} chars)`);
    if (siteUrl) ok(`Google fetches: ${siteUrl}/${name}`);
  }
}

/* ------------------------------------------------------------------------ */
/* 2. robots.txt names exactly one sitemap                                   */
/* ------------------------------------------------------------------------ */

line("");
line("2. robots.txt → sitemap reference");

const robots = read("app/robots.ts");
if (!/sitemap:\s*mainSitemapUrl\(\)/.test(robots)) {
  bad("app/robots.ts no longer references mainSitemapUrl() — the sitemap line could drift from the file");
} else {
  ok("app/robots.ts points at mainSitemapUrl() (one sitemap, derived, no hand-written URL)");
}
if (/userAgent:\s*"\*"/.test(robots) && /allow:\s*"\//.test(robots)) {
  ok('robots.txt allows every crawler ("*" → allow "/")');
} else {
  bad("app/robots.ts no longer allows all crawlers — that would un-index the site");
}
/* A real directive line — not the explanatory comment that names the field. */
if (/^\s*host:\s*\S/im.test(robots)) {
  bad("app/robots.ts re-introduced a Host: directive (not part of RFC 9309; Google ignores it)");
} else {
  ok("no Host: directive (canonical-host choice belongs to hosting settings)");
}

/* ------------------------------------------------------------------------ */
/* 3. The sitemap URL and its single generator                               */
/* ------------------------------------------------------------------------ */

line("");
line("3. Sitemap URL and generator");

const sitemapLib = read("lib/sitemap.ts");
if (/return `\$\{siteConfig\.url\}\/sitemap-index\.xml`;/.test(sitemapLib)) {
  ok("lib/sitemap.ts builds the sitemap URL from data/site.ts (the single business source)");
} else {
  bad("lib/sitemap.ts no longer builds mainSitemapUrl() from siteConfig.url");
}
if (siteUrl) {
  ok(`robots sitemap index URL: ${siteUrl}/sitemap-index.xml (Search Console submission unverified)`);
}

const sitemapRoute = readIfExists("app/sitemap.ts");
if (sitemapRoute === null) {
  bad("app/sitemap.ts is missing — /sitemap.xml would 404");
} else {
  ok("app/sitemap.ts serves /sitemap.xml (native metadata route)");
  if (/alternates/.test(sitemapRoute) && /x-default/.test(sitemapRoute)) {
    ok("every entry carries hreflang alternates + x-default");
  } else {
    bad("app/sitemap.ts no longer emits hreflang alternates");
  }
  if (/assertCoverageInSync\(\)/.test(sitemapRoute) && /runSearchAudits/.test(sitemapRoute)) {
    ok("build-time guards throw rather than emit stale URLs (coverage + search audits)");
  } else {
    bad("app/sitemap.ts lost its build-time coverage/search guards");
  }
}

const config = read("next.config.ts");
for (const lang of ["en", "ms", "zh"]) {
  const pattern = new RegExp(`source:\\s*"/sitemap/${lang}\\.xml",\\s*destination:\\s*"/sitemap\\.xml"`);
  if (!pattern.test(config)) {
    bad(`next.config.ts no longer redirects the retired /sitemap/${lang}.xml to /sitemap.xml`);
  }
}
if (["en", "ms", "zh"].every((lang) => new RegExp(`/sitemap/${lang}\\.xml`).test(config))) {
  ok("the three retired per-language sitemap URLs still 308 to /sitemap.xml");
}

/* The Vercel production alias served the whole site with HTTP 200 on
 * 2026-10-14, which made it a full public copy of the canonical apex. It
 * must keep redirecting to the same path on siteConfig.url, and its rules
 * must come first in redirects(). */
const DUPLICATE_HOST = "renovix-home-services.vercel.app";
const hostListMatch = config.match(/NON_CANONICAL_PRODUCTION_HOSTS\s*=\s*\[([^\]]*)\]/);
const redirectsBody = config.slice(Math.max(0, config.indexOf("async redirects()")));
const spreadAt = redirectsBody.indexOf("...nonCanonicalHostRedirects");
const rootRuleAt = redirectsBody.indexOf('destination: "/en/"');
if (!hostListMatch || !hostListMatch[1].includes(`"${DUPLICATE_HOST}"`)) {
  bad(`next.config.ts no longer lists ${DUPLICATE_HOST} as a non-canonical host — the whole site would be served twice`);
} else if (
  !/destination:\s*`\$\{siteConfig\.url\}\/:path\*\/`/.test(config) ||
  !/destination:\s*`\$\{siteConfig\.url\}\/:file`/.test(config) ||
  !/has:\s*\[\{\s*type:\s*"host"/.test(config)
) {
  bad("next.config.ts: the non-canonical host redirect lost its host match or its path-preserving apex destinations (pages /:path*/ and files /:file)");
} else if (spreadAt === -1 || rootRuleAt === -1 || spreadAt > rootRuleAt) {
  bad("next.config.ts: the non-canonical host redirects must be spread first in redirects(), before the root rule");
} else {
  ok(`${DUPLICATE_HOST} (Vercel production alias) 308s to the same path on the apex — no duplicate copy of the site`);
}

/* ------------------------------------------------------------------------ */
/* 4. The owner runbook exists                                               */
/* ------------------------------------------------------------------------ */

line("");
line("4. Owner runbook");

if (readIfExists("SEARCH_CONSOLE_SETUP.md") === null) {
  bad("SEARCH_CONSOLE_SETUP.md is missing — the Search Console steps have nowhere to live");
} else {
  ok("SEARCH_CONSOLE_SETUP.md present (property check → sitemap submission → processing → URL Inspection → GSC↔GA4)");
}

/* ------------------------------------------------------------------------ */
/* 5. Live fetch (optional, read-only)                                       */
/* ------------------------------------------------------------------------ */

async function get(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20_000);
  try {
    const response = await fetch(url, {
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "user-agent":
          "renovix-search-console-check/1.0 (+https://renovixhomeservices.my/; read-only readiness verification)",
      },
    });
    return { status: response.status, ok: response.ok, type: response.headers.get("content-type") ?? "", robots: response.headers.get("x-robots-tag") ?? "", body: await response.text() };
  } finally {
    clearTimeout(timer);
  }
}

if (live) {
  line("");
  line("5. Live fetch of the deployed site");

  if (!siteUrl) {
    bad("site URL unknown — cannot run the live checks");
  } else {
    let reachable = true;

    try {
      const robotsTxt = await get(`${siteUrl}/robots.txt`);
      if (robotsTxt.status !== 200) {
        bad(`/robots.txt returned ${robotsTxt.status}`);
      } else if (!robotsTxt.body.includes(`Sitemap: ${siteUrl}/sitemap-index.xml`)) {
        bad(`/robots.txt does not name ${siteUrl}/sitemap-index.xml`);
      } else {
        ok("/robots.txt returns 200 and names the canonical sitemap");
      }

      const sitemap = await get(`${siteUrl}/sitemap.xml`);
      if (sitemap.status !== 200) {
        bad(`/sitemap.xml returned ${sitemap.status}`);
      } else if (!/xml/i.test(sitemap.type)) {
        bad(`/sitemap.xml served as ${sitemap.type || "an unknown content type"}, not XML`);
      } else {
        const locations = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
        const perLanguage = { en: 0, ms: 0, zh: 0 };
        for (const location of locations) {
          for (const lang of Object.keys(perLanguage)) {
            if (location.startsWith(`${siteUrl}/${lang}/`)) perLanguage[lang] += 1;
          }
        }
        ok(
          `/sitemap.xml returns 200 ${sitemap.type.split(";")[0]} with ${locations.length} URLs` +
            ` (en ${perLanguage.en} / ms ${perLanguage.ms} / zh ${perLanguage.zh})`,
        );
        if (locations.length === 0) bad("/sitemap.xml contains no <loc> entries");
        if (!/<lastmod>/.test(sitemap.body)) bad("/sitemap.xml carries no <lastmod> dates");
      }

      // Verify the index and every child against the still-supported legacy
      // URL set. Fetch only strictly validated paths on the configured origin.
      try {
        const idx = await get(`${siteUrl}/sitemap-index.xml`);
        if (idx.status !== 200 || !/xml/i.test(idx.type) || /\b(?:noindex|none)\b/i.test(idx.robots)) throw new Error("index unavailable, non-XML or noindex");
        const index = parseSitemap(idx.body, "sitemapindex");
        const paths = index.map((item) => {
          const url = new URL(item.loc);
          if (url.origin !== siteUrl || !/^\/sitemaps\/[a-z-]+-[1-9]\d*\.xml$/.test(url.pathname) || url.search || url.hash) throw new Error(`invalid child ${item.loc}`);
          return url.pathname;
        });
        if (new Set(paths).size !== paths.length) throw new Error("duplicate child sitemap");
        const children = await Promise.all(paths.map((path) => get(`${siteUrl}${path}`)));
        if (children.some((child) => child.status !== 200 || !/xml/i.test(child.type) || /\b(?:noindex|none)\b/i.test(child.robots))) throw new Error("child unavailable, non-XML or noindex");
        const errors = compareSitemapEntries(parseSitemap(sitemap.body, "urlset"), children.flatMap((child) => parseSitemap(child.body, "urlset")));
        if (errors.length) throw new Error(`${errors.length} legacy/index parity errors`);
        ok(`sitemap index and ${children.length} children match the legacy sitemap; Google processing remains unverified`);
      } catch (error) { bad(`sitemap index verification: ${error.message}`); }

      // The duplicate-host guard, observed from outside: the production alias
      // must answer with a permanent redirect to the same path on the apex,
      // never with the page itself.
      {
        const probePath = "/en/services/";
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20_000);
        try {
          const response = await fetch(`https://${DUPLICATE_HOST}${probePath}`, {
            redirect: "manual",
            signal: controller.signal,
            headers: { "user-agent": "renovix-search-console-check/1.0 (read-only duplicate-host verification)" },
          });
          const location = response.headers.get("location") ?? "";
          if (response.status === 200) {
            bad(`https://${DUPLICATE_HOST}${probePath} serves the page itself (200) — the whole site is duplicated on the Vercel alias; deploy the next.config.ts host redirect`);
          } else if ([301, 308].includes(response.status) && location === `${siteUrl}${probePath}`) {
            ok(`https://${DUPLICATE_HOST}${probePath} → ${response.status} ${location}`);
          } else if (response.status === 404) {
            ok(`https://${DUPLICATE_HOST}${probePath} no longer resolves (404) — no duplicate copy is served`);
          } else {
            bad(`https://${DUPLICATE_HOST}${probePath} answered ${response.status} ${location || "(no Location)"} — expected a permanent redirect to ${siteUrl}${probePath}`);
          }
        } catch (error) {
          const reason = error?.cause?.code ?? error?.name ?? String(error);
          skip(`could not reach https://${DUPLICATE_HOST} (${reason}) — duplicate-host check skipped, NOT a pass or a failure`);
        } finally {
          clearTimeout(timer);
        }
      }

      if (verificationFileName) {
        const verification = await get(`${siteUrl}/${verificationFileName}`);
        if (verification.status !== 200) {
          bad(`verification file ${siteUrl}/${verificationFileName} returned ${verification.status}`);
        } else if (verificationToken && !verification.body.includes(verificationToken)) {
          bad("the served verification file does not contain the token from the repository copy");
        } else {
          ok("the served verification file still contains its token (Search Console can re-check anytime)");
        }
      }
    } catch (error) {
      reachable = false;
      const reason = error?.cause?.code ?? error?.name ?? String(error);
      skip(`could not reach ${siteUrl} (${reason}) — live checks skipped, NOT a pass or a failure`);
      skip("re-run --live from a machine that can open the site in a browser");
    }

    if (!reachable) {
      line("");
      line("Live verdict: unknown (offline). The repository checks above still apply.");
    }
  }
}

/* ------------------------------------------------------------------------ */
/* 6. What only the owner can do                                             */
/* ------------------------------------------------------------------------ */

line("");
line("Still an owner action (NOT CLAIMED by this script)");
line("  - Search Console → Sitemaps: verify /sitemap-index.xml is submitted and inspect its status");
line("    \"Success\" and a discovered-URL count (SEARCH_CONSOLE_SETUP.md §3).");
line("  - URL Inspection on the money pages (home, /quote/, a service, an area) →");
line("    Request indexing where Google has not crawled them yet.");
line("  - link Search Console to GA4 (Search Console → Settings → Associations) so");
line("    queries and conversions can be read together.");
line("Nothing in this repository can read your Search Console account, and no");
line("script claims the sitemap is submitted or processed.");

line("");
if (defects.length > 0) {
  line(`Result: ${defects.length} defect(s) found — see the ✗ lines above.`);
} else {
  line("Result: repository wiring is ready. Run --live (and read the runbook) before");
  line("treating the sitemap as verifiable end-to-end.");
}

console.log(lines.join("\n"));
process.exit(defects.length > 0 ? 1 : 0);
