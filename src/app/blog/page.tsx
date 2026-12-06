import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { ARTICULOS_BLOG } from "@/data/blog";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Blog";
const DESC =
  "Artículos y reflexiones sobre formación familiar católica, educación clásica, infancia sin pantallas y vida cristiana en el hogar.";
const PATH = "/blog";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/benedicite-chardin.jpg"),
  }),
};

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createCollectionPage({
              id: `${URL_PAGINA}#webpage`,
              url: URL_PAGINA,
              name: TITLE,
              description: DESC,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${URL_PAGINA}#breadcrumb`,
              mainEntity: `${URL_PAGINA}#itemlist`,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Blog", url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
            createItemList({
              id: `${URL_PAGINA}#itemlist`,
              name: TITLE,
              url: URL_PAGINA,
              items: ARTICULOS_BLOG.map((a) => ({
                name: a.titulo,
                url: absoluteUrl(`/blog/${a.slug}`),
              })),
            }),
          ],
        }}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { nombre: "Inicio", href: "/" },
              { nombre: "Blog", href: PATH },
            ]}
          />
          <p className="mt-8 eyebrow text-gold-text">Lecturas formativas</p>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
            Blog Domus Cordis Iesu
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Artículos breves y claros para acompañar la vida educativa y
            espiritual de tu familia.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 md:grid-cols-2">
          {ARTICULOS_BLOG.map((articulo) => (
            <Link
              key={articulo.slug}
              href={`/blog/${articulo.slug}`}
              className="group flex flex-col border border-border bg-background p-6 sm:p-8"
            >
              <ObraFigura
                id={articulo.obraId}
                aspecto="4/3"
                mostrarCredito={false}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
              <p className="mt-5 eyebrow text-gold-text">
                {articulo.categoria} · {articulo.lecturaMin} min de lectura
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-primary group-hover:underline underline-offset-4">
                {articulo.titulo}
              </h2>
              <p className="mt-3 text-base text-muted-foreground flex-1">
                {articulo.resumen}
              </p>
              <p className="mt-5 eyebrow text-primary">Leer artículo →</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
