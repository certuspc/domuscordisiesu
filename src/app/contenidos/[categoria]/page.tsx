import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { getProductosPorCategoria, urlProducto } from "@/data/catalogo";
import { getObra } from "@/data/obras";
import { WEBSITE_ID } from "@/data/organizacion";
import { CATEGORIAS, getCategoria } from "@/data/taxonomia";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIAS.map((c) => ({ categoria: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/contenidos/[categoria]">
): Promise<Metadata> {
  const { categoria: slug } = await props.params;
  const categoria = getCategoria(slug);
  if (!categoria) notFound();

  const obra = getObra(categoria.obraId);
  const path = `/contenidos/${categoria.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(categoria.bajada);

  return {
    title: `${categoria.nombre} — Contenidos`,
    description,
    alternates: { canonical: path },
    ...openGraphMetadata({
      title: categoria.nombre,
      description,
      url,
      image: absoluteUrl(obra.src),
    }),
  };
}

export default async function CategoriaContenidosPage(
  props: PageProps<"/contenidos/[categoria]">
) {
  const { categoria: slug } = await props.params;
  const categoria = getCategoria(slug);
  if (!categoria) notFound();

  const productos = getProductosPorCategoria(categoria.slug);
  const path = `/contenidos/${categoria.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(categoria.bajada) ?? categoria.nombre;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createCollectionPage({
              id: `${url}#webpage`,
              url,
              name: categoria.nombre,
              description,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${url}#breadcrumb`,
              mainEntity: `${url}#itemlist`,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Contenidos", url: absoluteUrl("/contenidos") },
                { name: categoria.nombre, url },
              ],
              `${url}#breadcrumb`
            ),
            createItemList({
              id: `${url}#itemlist`,
              name: `Contenidos de ${categoria.nombre}`,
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
                { nombre: "Contenidos", href: "/contenidos" },
                { nombre: categoria.nombre, href: path },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Contenidos</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {categoria.nombre}
            </h1>
            <p className="mt-5 text-xl italic text-foreground">
              {categoria.bajada}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {categoria.descripcion}
            </p>
          </div>
          <ObraFigura
            id={categoria.obraId}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </div>
      </section>

      <section className="border-t border-border bg-parchment py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow text-gold-text">Temas incluidos</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {categoria.subcategorias.map((sub) => (
              <li
                key={sub.slug}
                className="border border-border bg-background px-3.5 py-1.5 text-sm text-foreground"
              >
                {sub.nombre}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display font-semibold text-primary text-3xl md:text-4xl">
            Recursos, kits y colecciones ({productos.length})
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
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

      <section className="border-t border-border bg-parchment py-16 text-center">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <h2 className="font-display font-semibold text-primary text-3xl">
            ¿Buscás orientación para tu familia?
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button asChild className="eyebrow h-auto rounded-none px-9 py-4">
              <Link href="/acompanamiento">Acompañamiento remoto a medida</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-9 py-4"
            >
              <Link href="/contenidos">Ver todos los contenidos</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
