import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

/** Shared category/language split for production and noindex preview sitemaps. */
const CHUNK_SIZE = 5000;
const MAX_XML_BYTES = 50 * 1024 * 1024;
type Entry = MetadataRoute.Sitemap[number];

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" })[character]!);
}

function bucketFor(entry: Entry): string {
  const url = new URL(entry.url);
  if (url.origin !== siteConfig.url || url.search || url.hash || !url.pathname.endsWith("/")) throw new Error(`Invalid sitemap URL: ${entry.url}`);
  const parts = url.pathname.split("/").filter(Boolean);
  const [lang, family] = parts;
  if (!["en", "ms", "zh"].includes(lang)) throw new Error(`Unknown locale: ${entry.url}`);
  let category = "site";
  if (family === "services" && parts.length > 2) category = parts.length > 3 ? "sub-service" : "service";
  else if (family === "areas" && parts.length > 2) category = parts.length > 3 ? "location" : "region";
  else if (family === "problems" && parts.length > 2) category = "problem";
  else if (family === "blog" && parts.length > 2) category = "article";
  else if (family === "projects" && parts.length > 2) category = "project";
  return `${category}-${lang}`;
}

export function buildSitemapBuckets(entries: MetadataRoute.Sitemap): Map<string, Entry[]> {
  const groups = new Map<string, Entry[]>();
  const seen = new Set<string>();
  for (const entry of entries) {
    if (seen.has(entry.url)) throw new Error(`Duplicate sitemap URL: ${entry.url}`);
    seen.add(entry.url);
    const bucket = bucketFor(entry);
    const group = groups.get(bucket) ?? [];
    group.push(entry);
    groups.set(bucket, group);
  }
  const buckets = new Map<string, Entry[]>();
  for (const [bucket, rows] of [...groups].sort(([a], [b]) => a.localeCompare(b, "en"))) {
    rows.sort((a, b) => a.url.localeCompare(b.url, "en"));
    for (let i = 0; i < rows.length; i += CHUNK_SIZE) buckets.set(`${bucket}-${Math.floor(i / CHUNK_SIZE) + 1}.xml`, rows.slice(i, i + CHUNK_SIZE));
  }
  if (buckets.size > 50000) throw new Error("Sitemap index limit exceeded");
  return buckets;
}

function boundedXml(xml: string): string {
  if (new TextEncoder().encode(xml).length > MAX_XML_BYTES) throw new Error("Sitemap XML exceeds protocol limit");
  return xml;
}

export function renderSitemapIndex(buckets: Map<string, Entry[]>, prefix: "sitemaps" | "sitemap-preview"): string {
  const lines = [...buckets.keys()].map((file) => `<sitemap><loc>${escapeXml(`${siteConfig.url}/${prefix}/${file}`)}</loc></sitemap>`);
  return boundedXml(`<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${lines.join("")}</sitemapindex>`);
}

export function renderPreviewIndex(buckets: Map<string, Entry[]>): string {
  return renderSitemapIndex(buckets, "sitemap-preview");
}

export function renderSitemapChild(entries: Entry[]): string {
  if (!entries.length || entries.length > CHUNK_SIZE) throw new Error("Invalid child sitemap size");
  const rows = entries.map((entry) => {
    const alternate = Object.entries(entry.alternates?.languages ?? {}).map(([lang, url]) => `<xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(String(url))}"/>`).join("");
    const date = entry.lastModified instanceof Date ? entry.lastModified.toISOString() : entry.lastModified;
    return `<url><loc>${escapeXml(entry.url)}</loc>${date ? `<lastmod>${escapeXml(date)}</lastmod>` : ""}${entry.changeFrequency ? `<changefreq>${escapeXml(entry.changeFrequency)}</changefreq>` : ""}${entry.priority !== undefined ? `<priority>${entry.priority}</priority>` : ""}${alternate}</url>`;
  });
  return boundedXml(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${rows.join("")}</urlset>`);
}
