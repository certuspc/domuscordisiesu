import { ARTICULOS_BLOG } from "@/data/blog";
import { PRODUCTOS_CATALOGO, urlProducto } from "@/data/catalogo";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { CATEGORIAS } from "@/data/taxonomia";
import { absoluteUrl } from "@/lib/site";

export const SITEMAP_CATEGORIAS = [
  "paginas",
  "categorias",
  "catalogo",
  "colecciones",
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
          url: absoluteUrl("/contenidos"),
          changeFrequency: "weekly",
          priority: 0.9,
        },
        {
          url: absoluteUrl("/tienda"),
          changeFrequency: "weekly",
          priority: 0.9,
        },
        {
          url: absoluteUrl("/colecciones"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/libros"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/academia"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/ordo-die"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/acompanamiento"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        {
          url: absoluteUrl("/blog"),
          changeFrequency: "weekly",
          priority: 0.8,
        },
        ...ARTICULOS_BLOG.map((a) => ({
          url: absoluteUrl(`/blog/${a.slug}`),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        })),
        {
          url: absoluteUrl("/material-gratuito"),
          changeFrequency: "weekly",
          priority: 0.9,
        },
        {
          url: absoluteUrl("/nosotros"),
          changeFrequency: "weekly",
          priority: 0.6,
        },
        {
          url: absoluteUrl("/contacto"),
          changeFrequency: "weekly",
          priority: 0.6,
        },
        {
          url: absoluteUrl("/obras"),
          changeFrequency: "weekly",
          priority: 0.3,
        },
      ];
    case "categorias":
      return CATEGORIAS.map((cat) => ({
        url: absoluteUrl(`/contenidos/${cat.slug}`),
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    case "catalogo":
      return PRODUCTOS_CATALOGO.map((producto) => ({
        url: absoluteUrl(urlProducto(producto)),
        changeFrequency: "weekly",
        priority: 0.7,
      }));
    case "colecciones":
      return COLECCIONES_TEMATICAS.map((col) => ({
        url: absoluteUrl(`/colecciones/${col.slug}`),
        changeFrequency: "weekly",
        priority: 0.8,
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
