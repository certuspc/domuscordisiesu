import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { getProductosPorCategoria, urlProducto } from "@/data/catalogo";
import { getObra } from "@/data/obras";
import { WEBSITE_ID } from "@/data/organizacion";
import { CATEGORIAS, getCategoria, getEtapa } from "@/data/taxonomia";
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
  props: PageProps<"/biblioteca/[categoria]">
): Promise<Metadata> {
  const { categoria: slug } = await props.params;
  const categoria = getCategoria(slug);
  if (!categoria) notFound();

  const obra = getObra(categoria.obraId);
  const path = `/biblioteca/${categoria.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(categoria.bajada);

  return {
    title: `${categoria.nombre} — Biblioteca`,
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

export default async function CategoriaBibliotecaPage(
  props: PageProps<"/biblioteca/[categoria]">
) {
  const { categoria: slug } = await props.params;
  const categoria = getCategoria(slug);
  if (!categoria) notFound();

  const productos = getProductosPorCategoria(categoria.slug);
  const etapa = getEtapa(categoria.etapaHabitual);
  const path = `/biblioteca/${categoria.slug}`;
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
                { name: "Biblioteca", url: absoluteUrl("/biblioteca") },
                { name: categoria.nombre, url },
              ],
              `${url}#breadcrumb`
            ),
            createItemList({
              id: `${url}#itemlist`,
              name: `Materiales de ${categoria.nombre}`,
              url,
              items: productos.map((p) => ({
                name: p.titulo,
                url: absoluteUrl(urlProducto(p)),
              })),
            }),
          ],
        }}
      />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Biblioteca", href: "/biblioteca" },
                { nombre: categoria.nombre, href: path },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">
              Biblioteca · Etapa habitual {etapa.orden}
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {categoria.nombre}
            </h1>
            <p className="mt-6 text-xl italic text-foreground">
              {categoria.bajada}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {categoria.descripcion}
            </p>
            {categoria.notaEnfoque && (
              <p className="mt-6 border-l-2 border-gold pl-4 text-base text-foreground">
                {categoria.notaEnfoque}
              </p>
            )}
          </div>
          <ObraFigura
            id={categoria.obraId}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </div>
      </section>

      {/* Subcategorías */}
      <section className="border-t border-border bg-parchment py-14">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Subcategorías</p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {categoria.subcategorias.map((sub) => (
              <li
                key={sub.slug}
                className="border border-border bg-background px-4 py-2 text-sm text-foreground"
              >
                {sub.nombre}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Productos */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Catálogo de la categoría</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Recursos, kits y colecciones ({productos.length})
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {productos.map((producto, i) => (
              <BlurFade
                key={producto.slug}
                inView
                direction="up"
                offset={12}
                duration={0.6}
                blur="4px"
                delay={0.05 * Math.min(i, 6)}
              >
                <ProductoCard producto={producto} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Conexión acompañamiento */}
      <section className="border-t border-border bg-parchment py-20 md:py-24 text-center">
        <div className="mx-auto max-w-3xl px-6">
          <p className="eyebrow text-gold-text">Orientación personalizada</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl">
            ¿Querés armar un plan a medida para tu familia?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Podemos ayudarte a ordenar prioridades, seleccionar materiales según
            la edad de tus hijos y diseñar un itinerario realista para tu hogar.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
              <Link href="/acompanamiento">Solicitar acompañamiento</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-10 py-5"
            >
              <Link href="/biblioteca">Explorar toda la biblioteca</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
