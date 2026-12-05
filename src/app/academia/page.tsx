import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { ACADEMIA_INFO, CURSOS_ACADEMIA } from "@/data/academia";
import { getProducto, urlProducto } from "@/data/catalogo";
import { WEBSITE_ID } from "@/data/organizacion";
import { getCategoria, getEtapa } from "@/data/taxonomia";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const TITLE = "Academia";
const DESC =
  "Academia de Domus Cordis Iesu: cursos, talleres y programas por etapas para formar a padres y educadores en educación clásica y tradición católica.";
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
    "Hola, quiero consultar e inscribirme en la lista de interés de la Academia Domus Cordis Iesu."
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

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Academia", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">
              Formación estructurada · Próximo campus virtual (Roost LMS)
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {ACADEMIA_INFO.titulo}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {ACADEMIA_INFO.subtitulo}
            </p>
            <p className="mt-4 border-l-2 border-gold pl-4 text-base text-foreground">
              {ACADEMIA_INFO.notaEnfoque}
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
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

      {/* Cursos y programas */}
      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">
            Cursos, talleres y programas por etapas
          </p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Propuesta formativa
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {CURSOS_ACADEMIA.map((curso, i) => {
              const cat = getCategoria(curso.categoria);
              const etapa = getEtapa(curso.etapa);
              const recursos = curso.recursosRelacionados
                .map((id) => getProducto(id))
                .filter((p): p is NonNullable<typeof p> => p !== undefined);

              return (
                <BlurFade
                  key={curso.slug}
                  inView
                  direction="up"
                  offset={12}
                  duration={0.6}
                  blur="4px"
                  delay={0.06 * i}
                >
                  <article className="flex h-full flex-col border border-border bg-background p-8">
                    <p className="eyebrow text-gold-text">
                      {curso.formato} · Etapa {etapa.orden}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-semibold text-primary">
                      {curso.titulo}
                    </h3>
                    <p className="mt-2 text-base italic text-foreground">
                      {curso.subtitulo}
                    </p>
                    <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                      {curso.descripcion}
                    </p>

                    <div className="mt-6 border-t border-border pt-4">
                      <p className="eyebrow text-gold-text">Módulos previstos</p>
                      <ul className="mt-3 space-y-1.5 text-sm text-foreground">
                        {curso.modulos.map((mod) => (
                          <li key={mod}>· {mod}</li>
                        ))}
                      </ul>
                    </div>

                    {recursos.length > 0 && (
                      <div className="mt-6 border-t border-border pt-4">
                        <p className="eyebrow text-gold-text">
                          Materiales complementarios en Biblioteca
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
                      <div className="mt-auto pt-6">
                        <Link
                          href={`/biblioteca/${cat.slug}`}
                          className="eyebrow text-foreground hover:text-primary hover:underline underline-offset-4"
                        >
                          Explorar {cat.nombre} →
                        </Link>
                      </div>
                    )}
                  </article>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border py-20 md:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <p className="eyebrow text-gold-text">Inscripción y avisos</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl">
            ¿Querés enterarte del lanzamiento de cada curso?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Mientras preparamos el campus virtual en nuestro subdominio de
            Academia, ya podés comenzar con los kits de la Biblioteca o
            solicitar orientación personalizada 1 a 1.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {waHref && (
              <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  Anotarme por WhatsApp
                </a>
              </Button>
            )}
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-10 py-5"
            >
              <Link href="/acompanamiento">Ver acompañamiento 1 a 1</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
