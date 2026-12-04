import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MaterialCard } from "@/components/material-card";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { FORMACIONES, FORMACIONES_INTRO } from "@/data/formaciones";
import { MATERIALES, urlMaterial } from "@/data/materiales";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Tienda";
const DESC =
  "Tienda de Domus Cordis Iesu: colecciones y materiales digitales para la formación católica de la familia, y formaciones personales 1 a 1.";
const PATH = "/tienda";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/sagrada-familia-pajarito.jpg"),
  }),
};

export default function TiendaPage() {
  const dePago = MATERIALES.filter((m) => !m.gratuito);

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
              items: dePago.map((m) => ({
                name: m.titulo,
                url: absoluteUrl(urlMaterial(m)),
              })),
            }),
          ],
        }}
      />

      {/* Encabezado */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <Breadcrumbs
            items={[
              { nombre: "Inicio", href: "/" },
              { nombre: "Tienda", href: PATH },
            ]}
          />
          <p className="mt-8 eyebrow text-gold-text">Tienda</p>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
            Tienda
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Colecciones y materiales digitales para acompañar la formación de
            la familia, y formaciones personales 1 a 1. Después del pago te
            enviamos el material por correo electrónico.
          </p>
        </div>
      </section>

      {/* Materiales */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Materiales digitales</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Colecciones y materiales
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {dePago.map((material, i) => (
              <BlurFade
                key={urlMaterial(material)}
                inView
                direction="up"
                offset={12}
                duration={0.6}
                blur="4px"
                delay={0.08 * i}
              >
                <MaterialCard material={material} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Formaciones */}
      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Formaciones 1 a 1 · Remotas</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            {FORMACIONES_INTRO.titulo}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {FORMACIONES_INTRO.bajada}
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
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
                <article className="h-full border border-border bg-background p-8">
                  <p className="eyebrow text-gold-text">{f.modalidad}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold text-primary">
                    {f.titulo}
                  </h3>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {f.descripcion}
                  </p>
                </article>
              </BlurFade>
            ))}
          </div>
          <div className="mt-12">
            <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
              <Link href="/formaciones">Consultar una formación</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
