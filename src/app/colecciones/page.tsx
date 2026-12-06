import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Colecciones";
const DESC =
  "Colecciones temáticas y de tiempo litúrgico para vivir la fe y la educación en familia durante todo el año.";
const PATH = "/colecciones";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/anunciacion-fra-angelico.jpg"),
  }),
};

export default function ColeccionesPage() {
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
                { name: "Colecciones", url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
            createItemList({
              id: `${URL_PAGINA}#itemlist`,
              name: TITLE,
              url: URL_PAGINA,
              items: COLECCIONES_TEMATICAS.map((c) => ({
                name: c.titulo,
                url: absoluteUrl(`/colecciones/${c.slug}`),
              })),
            }),
          ],
        }}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Colecciones", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Temporadas y temáticas</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              Colecciones y temporadas
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Propuestas agrupadas para acompañar las fiestas litúrgicas y las
              etapas de la vida familiar.
            </p>
          </div>
          <ObraFigura
            id="anunciacion-fra-angelico"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {COLECCIONES_TEMATICAS.map((coleccion) => (
            <Link
              key={coleccion.slug}
              href={`/colecciones/${coleccion.slug}`}
              className="group flex h-full flex-col border border-border bg-background p-5 sm:p-6 hover:border-primary transition-colors"
            >
              <ObraFigura
                id={coleccion.obraId}
                aspecto="4/3"
                mostrarCredito={false}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
              <p className="mt-4 eyebrow text-gold-text">
                {coleccion.temporada}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-primary group-hover:underline underline-offset-4">
                {coleccion.titulo}
              </h2>
              <p className="mt-2 text-base leading-relaxed text-muted-foreground flex-1">
                {coleccion.bajada}
              </p>
              <p className="mt-4 eyebrow text-primary">
                {coleccion.disponible ? "Ver colección →" : "Próximamente →"}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
