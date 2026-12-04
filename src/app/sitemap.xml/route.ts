import { absoluteUrl } from "@/lib/site";
import { SITEMAP_CATEGORIAS } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  const sitemaps = SITEMAP_CATEGORIAS.map(
    (cat) => `  <sitemap>
    <loc>${absoluteUrl(`/sitemap/${cat}.xml`)}</loc>
  </sitemap>`
  ).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
