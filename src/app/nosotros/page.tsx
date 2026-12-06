import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { Ornamento } from "@/components/ornamento";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { IDENTIDAD, ORGANIZACION, WEBSITE_ID } from "@/data/organizacion";
import { createBreadcrumb, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Nosotros";
const DESC = IDENTIDAD.proposito;
const PATH = "/nosotros";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/sagrado-corazon-batoni.jpg"),
  }),
};

export default function NosotrosPage() {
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
          ],
        }}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Nosotros", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Identidad</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {IDENTIDAD.principio}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-foreground">
              {IDENTIDAD.proposito}
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              {IDENTIDAD.doctrina}
            </p>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              {IDENTIDAD.filosofia}
            </p>
          </div>
          <ObraFigura
            id="sagrado-corazon-batoni"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-16 md:py-24 text-center">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <p className="eyebrow text-gold-text">Propósito</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl">
            {ORGANIZACION.lema}
          </h2>
          <div className="my-8">
            <Ornamento />
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Acompañamos a las familias a cultivar la fe católica, las virtudes,
            las buenas lecturas y una vida doméstica ordenada en torno a Cristo.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild className="eyebrow h-auto rounded-none px-9 py-4">
              <Link href="/tienda">Explorar la Tienda</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-9 py-4"
            >
              <Link href="/contenidos">Ver Contenidos</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
