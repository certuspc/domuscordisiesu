import { MATERIALES } from "@/data/materiales";
import { TEMATICAS } from "@/data/tematicas";
import { absoluteUrl } from "@/lib/site";

export const SITEMAP_CATEGORIAS = [
  "paginas",
  "tematicas",
  "materiales",
] as const;

export type SitemapCategoria = (typeof SITEMAP_CATEGORIAS)[number];

type SitemapEntrada = {
  url: string;
  changeFrequency: "weekly";
  priority: number;
};

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function getEntradas(categoria: SitemapCategoria): SitemapEntrada[] {
  switch (categoria) {
    case "paginas":
      return [
        { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1.0 },
        {
          url: absoluteUrl("/formaciones"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/biblioteca"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/tienda"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/material-gratuito"),
          changeFrequency: "weekly",
          priority: 0.9,
        },
        {
          url: absoluteUrl("/obras"),
          changeFrequency: "weekly",
          priority: 0.3,
        },
      ];
    case "tematicas":
      return TEMATICAS.map((tematica) => ({
        url: absoluteUrl(`/tematicas/${tematica.slug}`),
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    case "materiales":
      return MATERIALES.map((material) => ({
        url: absoluteUrl(`/tematicas/${material.tematica}/${material.slug}`),
        changeFrequency: "weekly",
        priority: 0.7,
      }));
  }
}

export function renderSitemap(categoria: SitemapCategoria): Response {
  const entradas = getEntradas(categoria);
  const urlElements = entradas
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>
    <changefreq>${entry.changeFrequency}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlElements}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control":
        "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
