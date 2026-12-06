import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getProducto } from "@/data/catalogo";
import { ORDO_DIE } from "@/data/ordo-die";
import { WEBSITE_ID } from "@/data/organizacion";
import { getCategoria } from "@/data/taxonomia";
import { esPendiente } from "@/lib/pendiente";
import { createBreadcrumb, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const TITLE = "Ordo Die";
const DESC = ORDO_DIE.bajada;
const PATH = "/ordo-die";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/angelus-millet.jpg"),
  }),
};

export default function OrdoDiePage() {
  const categorias = ORDO_DIE.categoriasRelacionadas
    .map((slug) => getCategoria(slug))
    .filter((c): c is NonNullable<typeof c> => c !== undefined);
  const productos = ORDO_DIE.productosRelacionados
    .map((slug) => getProducto(slug))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);
  const tieneLink = !esPendiente(ORDO_DIE.linkAcceso);
  const waHref = whatsappHref(
    "Hola, quiero consultar sobre Ordo Die (acceso, guías y novedades)."
  );

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${URL_PAGINA}#webpage`,
              url: URL_PAGINA,
              name: ORDO_DIE.titulo,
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

      {/* Hero */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Ordo Die", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">{ORDO_DIE.eyebrow}</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {ORDO_DIE.titulo}
            </h1>
            <p className="mt-6 text-xl italic text-foreground">
              {ORDO_DIE.bajada}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {ORDO_DIE.proposito}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              {tieneLink ? (
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <a
                    href={ORDO_DIE.linkAcceso}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acceder a Ordo Die
                  </a>
                </Button>
              ) : waHref ? (
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    Consultar acceso por WhatsApp
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
          <ObraFigura
            id={ORDO_DIE.obraId}
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Bloques por documentar */}
      <section className="border-t border-border bg-parchment py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6 grid gap-8 md:grid-cols-2">
          <div className="border border-border bg-background p-8">
            <p className="eyebrow text-gold-text">Funcionalidades reales</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary">
              Qué hace la aplicación
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              <PendienteTexto>{ORDO_DIE.funcionalidadesPendiente}</PendienteTexto>
            </p>
          </div>
          <div className="border border-border bg-background p-8">
            <p className="eyebrow text-gold-text">Uso y acceso</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary">
              Cómo utilizar Ordo Die
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              <PendienteTexto>{ORDO_DIE.comoUsarlaPendiente}</PendienteTexto>
            </p>
            <p className="mt-3 text-sm">
              <PendienteTexto>{ORDO_DIE.linkAcceso}</PendienteTexto>
            </p>
          </div>
          <div className="border border-border bg-background p-8 md:col-span-2">
            <p className="eyebrow text-gold-text">
              Tutoriales, novedades y soporte
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary">
              Guías, actualizaciones y ayuda
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              <PendienteTexto>{ORDO_DIE.novedadesPendiente}</PendienteTexto>
            </p>
          </div>
        </div>
      </section>

      {/* Conexión con Biblioteca */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Ecosistema integrado</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Contenidos relacionados en Domus Cordis Iesu
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            {categorias.map((c) => (
              <Link
                key={c.slug}
                href={`/contenidos/${c.slug}`}
                className="border border-border bg-parchment px-5 py-3 eyebrow text-primary hover:border-primary transition-colors"
              >
                {c.nombre}
              </Link>
            ))}
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productos.map((p) => (
              <ProductoCard key={p.slug} producto={p} mostrarComprar />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
