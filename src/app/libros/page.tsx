import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { LibrosExplorador } from "@/components/libros-explorador";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { LIBROS_RECOMENDADOS } from "@/data/libros";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Libros recomendados";
const DESC =
  "Biblioteca recomendada por Domus Cordis Iesu: libros fundamentales para padres, educación clásica, virtudes, doctrina católica y lecturas en familia.";
const PATH = "/libros";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/santa-ana-ensenando-virgen.jpg"),
  }),
};

export default function LibrosPage() {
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
                { name: "Libros", url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
            createItemList({
              id: `${URL_PAGINA}#itemlist`,
              name: TITLE,
              url: URL_PAGINA,
              items: LIBROS_RECOMENDADOS.map((l) => ({
                name: `${l.titulo} — ${l.autor}`,
                description: l.paraQue,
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
                { nombre: "Libros", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Lecturas escogidas</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              Libros para cada necesidad del hogar
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              Nuestra selección de obras esenciales para padres, educadores y
              lectura en voz alta con los hijos.
            </p>
          </div>
          <ObraFigura
            id="santa-ana-ensenando-virgen"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <LibrosExplorador />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-16 md:py-20 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-primary">
            ¿Buscás una recomendación según la edad de tus hijos?
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Podemos ayudarte a elegir lecturas y ordenar un plan familiar a
            medida.
          </p>
          <div className="mt-8">
            <Button asChild className="eyebrow h-auto rounded-none px-9 py-4">
              <Link href="/acompanamiento">Consultar acompañamiento</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
