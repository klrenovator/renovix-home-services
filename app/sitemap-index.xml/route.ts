import sitemap from "@/app/sitemap";
import { buildSitemapBuckets, renderSitemapIndex } from "@/lib/sitemap-buckets";

export const dynamic = "force-static";
export function GET() {
  return new Response(renderSitemapIndex(buildSitemapBuckets(sitemap()), "sitemaps"), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
