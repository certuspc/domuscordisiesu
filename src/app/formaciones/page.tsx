import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FORMACIONES, FORMACIONES_INTRO } from "@/data/formaciones";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/data/organizacion";
import { getTematica } from "@/data/tematicas";
import {
  createBreadcrumb,
  createService,
  createWebPage,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const URL_FORMACIONES = absoluteUrl("/formaciones");
const DESC_FORMACIONES = metaDescription(FORMACIONES_INTRO.bajada);

export const metadata: Metadata = {
  title: "Formaciones",
  description: DESC_FORMACIONES,
  alternates: { canonical: "/formaciones" },
  ...openGraphMetadata({
    title: "Formaciones",
    description: DESC_FORMACIONES,
    url: URL_FORMACIONES,
    image: absoluteUrl("/obras/san-jose-carpintero.jpg"),
  }),
};

export default function FormacionesPage() {
  const waHref = whatsappHref(
    "Hola, quiero consultar por las formaciones de Domus Cordis Iesu."
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${URL_FORMACIONES}#webpage`,
              url: URL_FORMACIONES,
              name: "Formaciones",
              description: DESC_FORMACIONES ?? "Formaciones",
              isPartOf: WEBSITE_ID,
              breadcrumb: `${URL_FORMACIONES}#breadcrumb`,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Formaciones", url: URL_FORMACIONES },
              ],
              `${URL_FORMACIONES}#breadcrumb`
            ),
            ...FORMACIONES.map((f) =>
              createService({
                id: `${URL_FORMACIONES}#service-${f.slug}`,
                name: f.titulo,
                description: f.descripcion,
                url: URL_FORMACIONES,
                brandId: ORGANIZATION_ID,
                providerId: ORGANIZATION_ID,
                serviceType: "Formación personalizada",
              })
            ),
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
                { nombre: "Formaciones", href: "/formaciones" },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">
              Formaciones 1 a 1 · Remotas
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              <PendienteTexto>{FORMACIONES_INTRO.titulo}</PendienteTexto>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              <PendienteTexto>{FORMACIONES_INTRO.bajada}</PendienteTexto>
            </p>
          </div>
          <ObraFigura
            id="san-jose-carpintero"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Lista de formaciones */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid gap-8 md:grid-cols-2">
          {FORMACIONES.map((f, i) => (
            <BlurFade
              key={f.slug}
              inView
              direction="up"
              offset={12}
              duration={0.6}
              blur="4px"
              delay={0.08 * i}
            >
            <article className="h-full border border-border bg-parchment p-8">
              <p className="eyebrow text-gold-text">{f.modalidad}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-primary">
                <PendienteTexto>{f.titulo}</PendienteTexto>
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                <PendienteTexto>{f.descripcion}</PendienteTexto>
              </p>
              <Link
                href={`/tematicas/${f.tematica}`}
                className="mt-6 inline-block eyebrow text-primary hover:underline underline-offset-4"
              >
                Ver la temática: {getTematica(f.tematica)?.nombre}
              </Link>
            </article>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 text-center">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Consultas</p>
          {waHref ? (
            <Button
              asChild
              className="eyebrow mt-6 h-auto rounded-none px-10 py-5"
            >
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                Consultar por WhatsApp
              </a>
            </Button>
          ) : (
            <p className="mt-6">
              <PendienteTexto>
                {
                  "[PENDIENTE: /formaciones · número de WhatsApp para el botón de consulta]"
                }
              </PendienteTexto>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
