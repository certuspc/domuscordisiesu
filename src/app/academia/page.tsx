import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { ACADEMIA_INFO, CURSOS_ACADEMIA } from "@/data/academia";
import { getProducto, urlProducto } from "@/data/catalogo";
import { WEBSITE_ID } from "@/data/organizacion";
import { getCategoria } from "@/data/taxonomia";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const TITLE = "Academia";
const DESC =
  "Academia de Domus Cordis Iesu: cursos, talleres y programas formativos para padres y educadores.";
const PATH = "/academia";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/escuela-de-atenas.jpg"),
  }),
};

export default function AcademiaPage() {
  const waHref = whatsappHref(
    "Hola, quiero consultar e inscribirme en la Academia Domus Cordis Iesu."
  );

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
              name: "Cursos y programas de la Academia",
              url: URL_PAGINA,
              items: CURSOS_ACADEMIA.map((c) => ({
                name: c.titulo,
                description: c.subtitulo,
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
                { nombre: "Academia", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Cursos y programas</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {ACADEMIA_INFO.titulo}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {ACADEMIA_INFO.subtitulo}
            </p>
            <p className="mt-4 text-base text-foreground">
              {ACADEMIA_INFO.notaPlataforma}
            </p>
          </div>
          <ObraFigura
            id="escuela-de-atenas"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow text-gold-text">Propuesta formativa</p>
          <h2 className="mt-3 font-display font-semibold text-primary text-3xl md:text-4xl">
            Cursos y seminarios
          </h2>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {CURSOS_ACADEMIA.map((curso) => {
              const cat = getCategoria(curso.categoria);
              const recursos = curso.recursosRelacionados
                .map((id) => getProducto(id))
                .filter((p): p is NonNullable<typeof p> => p !== undefined);

              return (
                <article
                  key={curso.slug}
                  className="flex h-full flex-col border border-border bg-background p-6 sm:p-8"
                >
                  <p className="eyebrow text-gold-text">
                    {curso.formato}
                    {cat ? ` · ${cat.nombre}` : ""}
                  </p>
                  <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-primary">
                    {curso.titulo}
                  </h3>
                  <p className="mt-2 text-base italic text-foreground">
                    {curso.subtitulo}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {curso.descripcion}
                  </p>

                  <div className="mt-5 border-t border-border pt-4">
                    <p className="eyebrow text-gold-text">Programa</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-foreground">
                      {curso.modulos.map((mod) => (
                        <li key={mod}>· {mod}</li>
                      ))}
                    </ul>
                  </div>

                  {recursos.length > 0 && (
                    <div className="mt-5 border-t border-border pt-4">
                      <p className="eyebrow text-gold-text">
                        Materiales complementarios
                      </p>
                      <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm">
                        {recursos.map((r) => (
                          <li key={r.slug}>
                            <Link
                              href={urlProducto(r)}
                              className="text-primary underline-offset-4 hover:underline"
                            >
                              {r.titulo}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {cat && (
                    <div className="mt-auto pt-5">
                      <Link
                        href={`/contenidos/${cat.slug}`}
                        className="eyebrow text-foreground hover:text-primary hover:underline underline-offset-4"
                      >
                        Ver {cat.nombre} →
                      </Link>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-20 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-display font-semibold text-primary text-3xl">
            Consultas e inscripciones
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            Escribinos para recibir información sobre los próximos cursos y
            fechas de inicio.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {waHref && (
              <Button asChild className="eyebrow h-auto rounded-none px-9 py-4">
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  Consultar por WhatsApp
                </a>
              </Button>
            )}
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-9 py-4"
            >
              <Link href="/acompanamiento">Acompañamiento remoto a medida</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
