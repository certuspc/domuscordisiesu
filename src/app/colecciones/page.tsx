import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Colecciones y temporadas";
const DESC =
  "Colecciones temáticas y de tiempo litúrgico que reúnen recursos descargables, kits, formación y guías sin duplicar materiales.";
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
                { name: TITLE, url: URL_PAGINA },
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

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Colecciones", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">
              Ecosistema temático y litúrgico
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              Colecciones y temporadas
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Agrupamos materiales descargables, kits, formación y propuestas de
              vida familiar alrededor de los tiempos litúrgicos y momentos
              clave del año del hogar.
            </p>
          </div>
          <ObraFigura
            id="anunciacion-fra-angelico"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {COLECCIONES_TEMATICAS.map((coleccion, i) => (
            <BlurFade
              key={coleccion.slug}
              inView
              direction="up"
              offset={12}
              duration={0.6}
              blur="4px"
              delay={0.05 * Math.min(i, 6)}
            >
              <Link
                href={`/colecciones/${coleccion.slug}`}
                className="group flex h-full flex-col border border-border bg-background p-6"
              >
                <ObraFigura
                  id={coleccion.obraId}
                  aspecto="4/3"
                  mostrarCredito={false}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <p className="mt-5 eyebrow text-gold-text">
                  {coleccion.temporada}
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-primary group-hover:underline underline-offset-4">
                  {coleccion.titulo}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground flex-1">
                  {coleccion.bajada}
                </p>
                <p className="mt-5 eyebrow text-primary">
                  {coleccion.disponible
                    ? `Ver colección (${coleccion.productoSlugs.length} propuestas)`
                    : "Ver adelanto · Próximamente"}
                </p>
              </Link>
            </BlurFade>
          ))}
        </div>
      </section>
    </>
  );
}
