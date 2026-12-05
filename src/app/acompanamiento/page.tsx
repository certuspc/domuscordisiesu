import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ConsultaAcompanamientoForm } from "@/components/consulta-acompanamiento-form";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import {
  ACOMPANAMIENTO_INTRO,
  PLANES_ACOMPANAMIENTO,
} from "@/data/acompanamiento";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/data/organizacion";
import { getCategoria } from "@/data/taxonomia";
import {
  createBreadcrumb,
  createService,
  createWebPage,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";

const PATH = "/acompanamiento";
const URL_PAGINA = absoluteUrl(PATH);
const DESC = metaDescription(ACOMPANAMIENTO_INTRO.bajada);

export const metadata: Metadata = {
  title: "Familia y acompañamiento",
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: "Familia y acompañamiento",
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/san-jose-carpintero.jpg"),
  }),
};

export default function AcompanamientoPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${URL_PAGINA}#webpage`,
              url: URL_PAGINA,
              name: ACOMPANAMIENTO_INTRO.titulo,
              description: DESC ?? ACOMPANAMIENTO_INTRO.titulo,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${URL_PAGINA}#breadcrumb`,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Familia y acompañamiento", url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
            ...PLANES_ACOMPANAMIENTO.map((plan) =>
              createService({
                id: `${URL_PAGINA}#service-${plan.slug}`,
                name: plan.titulo,
                description: plan.descripcion,
                url: URL_PAGINA,
                brandId: ORGANIZATION_ID,
                providerId: ORGANIZATION_ID,
                serviceType: "Formación personalizada para familias",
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
                { nombre: "Familia y acompañamiento", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">
              Servicios personalizados · 1 a 1
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {ACOMPANAMIENTO_INTRO.titulo}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {ACOMPANAMIENTO_INTRO.bajada}
            </p>
          </div>
          <ObraFigura
            id="san-jose-carpintero"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Líneas de acompañamiento */}
      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Propuestas a medida</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Cómo podemos acompañar a tu familia
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PLANES_ACOMPANAMIENTO.map((plan, i) => {
              const cat = getCategoria(plan.categoria);
              return (
                <BlurFade
                  key={plan.slug}
                  inView
                  direction="up"
                  offset={12}
                  duration={0.6}
                  blur="4px"
                  delay={0.05 * Math.min(i, 6)}
                >
                  <article className="flex h-full flex-col border border-border bg-background p-7">
                    <p className="eyebrow text-gold-text">{plan.modalidad}</p>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-primary">
                      {plan.titulo}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground flex-1">
                      {plan.descripcion}
                    </p>
                    <p className="mt-4 text-sm text-foreground">
                      <strong>Entregable:</strong> {plan.entregable}
                    </p>
                    {cat && (
                      <Link
                        href={`/biblioteca/${cat.slug}`}
                        className="mt-5 inline-block eyebrow text-primary hover:underline underline-offset-4"
                      >
                        Ver {cat.nombre} →
                      </Link>
                    )}
                  </article>
                </BlurFade>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formulario de solicitud */}
      <section id="solicitar" className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-4xl px-6">
          <div className="text-center mb-12">
            <p className="eyebrow text-gold-text">Solicitud de propuesta</p>
            <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
              Contanos la realidad de tu hogar
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Completá el formulario para recibir una propuesta personalizada
              según tus hijos y prioridades.
            </p>
          </div>
          <ConsultaAcompanamientoForm origen="acompanamiento" />
        </div>
      </section>
    </>
  );
}
