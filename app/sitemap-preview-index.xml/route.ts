import sitemap from "@/app/sitemap";
import { buildSitemapBuckets, renderPreviewIndex } from "@/lib/sitemap-buckets";

export const dynamic = "force-static";
export function GET() {
  return new Response(renderPreviewIndex(buildSitemapBuckets(sitemap())), {
    headers: { "Content-Type": "application/xml; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
