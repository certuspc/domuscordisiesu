import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { OBRAS } from "@/data/obras";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createItemList,
  createWebPage,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Obras de arte";
const DESC =
  "Las imágenes de este sitio son reproducciones de pinturas de dominio público, tomadas de Wikimedia Commons.";
const URL_PAGINA = absoluteUrl("/obras");

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/obras" },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl(OBRAS[0].src),
  }),
};

export default function ObrasPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${URL_PAGINA}#webpage`,
              url: URL_PAGINA,
              name: TITLE,
              description: DESC,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${URL_PAGINA}#breadcrumb`,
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
              items: OBRAS.map((o) => ({
                name: `${o.titulo}, ${o.autor}`,
                url: o.fuente,
              })),
            }),
          ],
        }}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumbs
            items={[
              { nombre: "Inicio", href: "/" },
              { nombre: TITLE, href: "/obras" },
            ]}
          />
          <h1 className="mt-8 font-display text-4xl md:text-5xl font-medium leading-[1.15] text-primary">
            {TITLE}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {DESC}
          </p>

          <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {OBRAS.map((obra, i) => (
              <article key={obra.id}>
                <ObraFigura
                  id={obra.id}
                  aspecto="4/3"
                  mostrarCredito={false}
                  priority={i === 0}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                />
                <h2 className="mt-5 font-display text-xl text-primary">
                  {obra.titulo}
                </h2>
                <p className="mt-1 text-sm text-foreground">
                  {obra.autor} · {obra.fecha}
                </p>
                <p className="text-sm text-muted-foreground">{obra.museo}</p>
                <p className="text-sm text-muted-foreground">{obra.licencia}</p>
                <a
                  href={obra.fuente}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block eyebrow text-primary hover:underline underline-offset-4"
                >
                  Ver fuente
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
