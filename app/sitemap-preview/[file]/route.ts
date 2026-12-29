import sitemap from "@/app/sitemap";
import { buildSitemapBuckets, renderSitemapChild } from "@/lib/sitemap-buckets";

export const dynamicParams = false;
export function generateStaticParams() {
  return [...buildSitemapBuckets(sitemap()).keys()].map((file) => ({ file }));
}
export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entries = buildSitemapBuckets(sitemap()).get(file);
  if (!entries) return new Response("Not Found", { status: 404 });
  return new Response(renderSitemapChild(entries), {
    headers: { "Content-Type": "application/xml; charset=utf-8", "X-Robots-Tag": "noindex" },
  });
}
