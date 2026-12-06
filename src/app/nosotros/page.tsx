import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { Ornamento } from "@/components/ornamento";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { IDENTIDAD, ORGANIZACION, WEBSITE_ID } from "@/data/organizacion";
import { ETAPAS_VIAJE } from "@/data/taxonomia";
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

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Nosotros", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Identidad y propósito</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {IDENTIDAD.principio}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-foreground">
              {IDENTIDAD.proposito}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {IDENTIDAD.doctrina}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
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

      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center max-w-3xl mx-auto">
            <p className="eyebrow text-gold-text">Nuestro enfoque</p>
            <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
              Formar a los padres, recuperar la vida familiar
            </h2>
            <div className="my-8">
              <Ornamento />
            </div>
            <p className="text-lg leading-relaxed text-muted-foreground">
              {ORGANIZACION.lema} Creemos que la educación clásica no consiste en
              replicar un programa escolar moderno, sino en cambiar la
              mentalidad, formar al ser humano en su dimensión material y
              sobrenatural, y construir una cultura católica viva dentro del
              hogar.
            </p>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {ETAPAS_VIAJE.map((et) => (
              <div
                key={et.id}
                className="border border-border bg-background p-8"
              >
                <p className="eyebrow text-gold-text">Etapa {et.orden}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                  {et.nombre}
                </h3>
                <p className="mt-2 text-base italic text-foreground">
                  {et.subtitulo}
                </p>
                <p className="mt-3 text-base text-muted-foreground">
                  {et.descripcion}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
              <Link href="/biblioteca">Explorar la Biblioteca</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
