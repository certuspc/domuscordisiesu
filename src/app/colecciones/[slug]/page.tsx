import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { CURSOS_ACADEMIA } from "@/data/academia";
import { PLANES_ACOMPANAMIENTO } from "@/data/acompanamiento";
import { getProducto, urlProducto } from "@/data/catalogo";
import { COLECCIONES_TEMATICAS, getColeccion } from "@/data/colecciones";
import { getObra } from "@/data/obras";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return COLECCIONES_TEMATICAS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/colecciones/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const coleccion = getColeccion(slug);
  if (!coleccion) notFound();

  const obra = getObra(coleccion.obraId);
  const path = `/colecciones/${coleccion.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(coleccion.bajada);

  return {
    title: `${coleccion.titulo} — Colecciones`,
    description,
    alternates: { canonical: path },
    ...openGraphMetadata({
      title: coleccion.titulo,
      description,
      url,
      image: absoluteUrl(obra.src),
    }),
  };
}

export default async function ColeccionDetallePage(
  props: PageProps<"/colecciones/[slug]">
) {
  const { slug } = await props.params;
  const coleccion = getColeccion(slug);
  if (!coleccion) notFound();

  const productos = coleccion.productoSlugs
    .map((s) => getProducto(s))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);
  const cursos = CURSOS_ACADEMIA.filter((c) =>
    coleccion.academiaSlugs.includes(c.slug)
  );
  const planes = PLANES_ACOMPANAMIENTO.filter((p) =>
    coleccion.acompanamientoSlugs.includes(p.slug)
  );

  const path = `/colecciones/${coleccion.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(coleccion.bajada) ?? coleccion.titulo;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createCollectionPage({
              id: `${url}#webpage`,
              url,
              name: coleccion.titulo,
              description,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${url}#breadcrumb`,
              mainEntity: `${url}#itemlist`,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Colecciones", url: absoluteUrl("/colecciones") },
                { name: coleccion.titulo, url },
              ],
              `${url}#breadcrumb`
            ),
            createItemList({
              id: `${url}#itemlist`,
              name: coleccion.titulo,
              url,
              items: productos.map((p) => ({
                name: p.titulo,
                url: absoluteUrl(urlProducto(p)),
              })),
            }),
          ],
        }}
      />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="min-w-0">
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Colecciones", href: "/colecciones" },
                { nombre: coleccion.titulo, href: path },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">{coleccion.temporada}</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {coleccion.titulo}
            </h1>
            <p className="mt-5 text-xl italic text-foreground">
              {coleccion.bajada}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              <PendienteTexto>{coleccion.descripcion}</PendienteTexto>
            </p>
          </div>
          <ObraFigura
            id={coleccion.obraId}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow text-gold-text">Contenidos y Tienda</p>
          <h2 className="mt-3 font-display font-semibold text-primary text-3xl md:text-4xl">
            Materiales y kits incluidos
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productos.map((producto) => (
              <ProductoCard
                key={producto.slug}
                producto={producto}
                mostrarComprar={!producto.gratuito}
              />
            ))}
          </div>
        </div>
      </section>

      {(cursos.length > 0 || planes.length > 0) && (
        <section className="border-t border-border py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 grid gap-10 md:grid-cols-2">
            {cursos.length > 0 && (
              <div>
                <p className="eyebrow text-gold-text">Academia</p>
                <div className="mt-4 space-y-4">
                  {cursos.map((c) => (
                    <div
                      key={c.slug}
                      className="border border-border bg-parchment p-6"
                    >
                      <p className="eyebrow text-gold-text">{c.formato}</p>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                        {c.titulo}
                      </h3>
                      <p className="mt-2 text-base text-muted-foreground">
                        {c.subtitulo}
                      </p>
                      <Link
                        href="/academia"
                        className="mt-4 inline-block eyebrow text-primary hover:underline underline-offset-4"
                      >
                        Ver en Academia →
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="space-y-4">
              {planes.length > 0 && (
                <div>
                  <p className="eyebrow text-gold-text">Acompañamiento</p>
                  <div className="mt-4 space-y-4">
                    {planes.map((pl) => (
                      <div
                        key={pl.slug}
                        className="border border-border bg-parchment p-6"
                      >
                        <h3 className="font-display text-2xl font-semibold text-primary">
                          {pl.titulo}
                        </h3>
                        <p className="mt-2 text-base text-muted-foreground">
                          {pl.descripcion}
                        </p>
                        <Link
                          href="/acompanamiento"
                          className="mt-4 inline-block eyebrow text-primary hover:underline underline-offset-4"
                        >
                          Solicitar acompañamiento →
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="border border-gold/50 bg-parchment p-6">
                <p className="eyebrow text-gold-text">Ordo Die</p>
                <p className="mt-2 text-base text-foreground">
                  {coleccion.conexionOrdoDie}
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="eyebrow mt-4 h-auto rounded-none px-6 py-3"
                >
                  <Link href="/ordo-die">Conocer Ordo Die</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
