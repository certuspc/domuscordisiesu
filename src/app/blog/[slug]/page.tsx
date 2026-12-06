import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { ARTICULOS_BLOG, getArticuloBlog } from "@/data/blog";
import { getProducto } from "@/data/catalogo";
import { getObra } from "@/data/obras";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/data/organizacion";
import { createBreadcrumb, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICULOS_BLOG.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  props: PageProps<"/blog/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const articulo = getArticuloBlog(slug);
  if (!articulo) notFound();

  const obra = getObra(articulo.obraId);
  const path = `/blog/${articulo.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(articulo.resumen);

  return {
    title: articulo.titulo,
    description,
    alternates: { canonical: path },
    ...openGraphMetadata({
      title: articulo.titulo,
      description,
      url,
      type: "article",
      image: absoluteUrl(obra.src),
      publishedTime: articulo.fecha,
    }),
  };
}

export default async function ArticuloBlogPage(
  props: PageProps<"/blog/[slug]">
) {
  const { slug } = await props.params;
  const articulo = getArticuloBlog(slug);
  if (!articulo) notFound();

  const path = `/blog/${articulo.slug}`;
  const url = absoluteUrl(path);
  const relacionados = articulo.productosRelacionados
    .map((s) => getProducto(s))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${url}#webpage`,
              url,
              name: articulo.titulo,
              description: articulo.resumen,
              isPartOf: WEBSITE_ID,
              about: ORGANIZATION_ID,
              breadcrumb: `${url}#breadcrumb`,
              datePublished: articulo.fecha,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Blog", url: absoluteUrl("/blog") },
                { name: articulo.titulo, url },
              ],
              `${url}#breadcrumb`
            ),
          ],
        }}
      />

      <article className="mx-auto max-w-4xl px-4 sm:px-6 py-16 md:py-24">
        <Breadcrumbs
          items={[
            { nombre: "Inicio", href: "/" },
            { nombre: "Blog", href: "/blog" },
            { nombre: articulo.titulo, href: path },
          ]}
        />

        <p className="mt-8 eyebrow text-gold-text">
          {articulo.categoria} · {articulo.lecturaMin} min de lectura
        </p>
        <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
          {articulo.titulo}
        </h1>
        <p className="mt-4 text-xl italic text-muted-foreground">
          {articulo.resumen}
        </p>

        <div className="mt-10">
          <ObraFigura
            id={articulo.obraId}
            priority
            sizes="(min-width: 768px) 768px, 100vw"
          />
        </div>

        <div className="mt-12 space-y-10">
          {articulo.secciones.map((sec) => (
            <section key={sec.subtitulo}>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-primary">
                {sec.subtitulo}
              </h2>
              <div className="mt-4 space-y-4 text-lg leading-relaxed text-foreground">
                {sec.parrafos.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {relacionados.length > 0 && (
          <section className="mt-16 border-t border-border pt-12">
            <p className="eyebrow text-gold-text">Para profundizar</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-primary">
              Materiales relacionados
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((p) => (
                <ProductoCard key={p.slug} producto={p} />
              ))}
            </div>
          </section>
        )}

        <div className="mt-14">
          <Link
            href="/blog"
            className="eyebrow text-primary hover:underline underline-offset-4"
          >
            ← Volver al Blog
          </Link>
        </div>
      </article>
    </>
  );
}
