import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BloquePago } from "@/components/bloque-pago";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import {
  ETIQUETA_TIPO_PRODUCTO,
  PRODUCTOS_CATALOGO,
  formatearPrecio,
  getContenedoresDeProducto,
  getKitsDeColeccion,
  getObraIdProducto,
  getPrecioProducto,
  getPrecioSinDescuento,
  getProducto,
  getRecursosDeProducto,
  urlProducto,
} from "@/data/catalogo";
import { getObra } from "@/data/obras";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/data/organizacion";
import { getCategoria, getSubcategoria } from "@/data/taxonomia";
import {
  createBreadcrumb,
  createOffer,
  createProduct,
  createWebPage,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTOS_CATALOGO.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/catalogo/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const producto = getProducto(slug);
  if (!producto) notFound();

  const obra = getObra(getObraIdProducto(producto));
  const path = urlProducto(producto);
  const url = absoluteUrl(path);
  const description = metaDescription(producto.descripcion);
  const imagen = absoluteUrl(
    producto.portada ? producto.portada.src : obra.src
  );

  return {
    title: producto.titulo,
    description,
    alternates: { canonical: path },
    ...openGraphMetadata({
      title: producto.titulo,
      description,
      url,
      image: imagen,
    }),
  };
}

export default async function ProductoCatalogoPage(
  props: PageProps<"/catalogo/[slug]">
) {
  const { slug } = await props.params;
  const producto = getProducto(slug);
  if (!producto) notFound();

  const categoria = getCategoria(producto.categoria)!;
  const subcategoria = producto.subcategoria
    ? getSubcategoria(producto.categoria, producto.subcategoria)
    : undefined;
  const categoriasSecundarias = producto.categoriasSecundarias
    .map((c) => getCategoria(c))
    .filter((c) => c !== undefined);
  const obra = getObra(getObraIdProducto(producto));
  const path = urlProducto(producto);
  const url = absoluteUrl(path);
  const imagenUrl = absoluteUrl(
    producto.portada ? producto.portada.src : obra.src
  );

  const precio = getPrecioProducto(producto);
  const precioSinDto = getPrecioSinDescuento(producto);
  const kitsIncluidos = getKitsDeColeccion(producto);
  const recursosIncluidos = getRecursosDeProducto(producto);
  const contenedores = getContenedoresDeProducto(producto.slug);
  const siguientesPasos = producto.siguientePasoSlugs
    .map((s) => getProducto(s))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);

  const totalPaginas =
    producto.tipo === "recurso" && recursosIncluidos[0]?.paginas
      ? recursosIncluidos[0].paginas
      : null;

  const offers = producto.gratuito
    ? createOffer({
        price: 0,
        priceCurrency: "USD",
        url,
        sellerId: ORGANIZATION_ID,
      })
    : precio
      ? createOffer({
          price: precio.monto,
          priceCurrency: precio.moneda,
          url,
          sellerId: ORGANIZATION_ID,
        })
      : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createProduct({
              id: `${url}#product`,
              name: producto.titulo,
              description: producto.descripcion,
              url,
              image: imagenUrl,
              brandId: ORGANIZATION_ID,
              category: categoria.nombre,
              offers,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Contenidos", url: absoluteUrl("/contenidos") },
                {
                  name: categoria.nombre,
                  url: absoluteUrl(`/contenidos/${categoria.slug}`),
                },
                { name: producto.titulo, url },
              ],
              `${url}#breadcrumb`
            ),
            createWebPage({
              id: `${url}#webpage`,
              url,
              name: producto.titulo,
              description:
                metaDescription(producto.descripcion) ?? producto.titulo,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${url}#breadcrumb`,
              about: `${url}#product`,
            }),
          ],
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 md:py-24">
        <Breadcrumbs
          items={[
            { nombre: "Inicio", href: "/" },
            { nombre: "Contenidos", href: "/contenidos" },
            {
              nombre: categoria.nombre,
              href: `/contenidos/${categoria.slug}`,
            },
            { nombre: producto.titulo, href: path },
          ]}
        />

        <div className="mt-10 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
          <div className="min-w-0">
            {producto.portada ? (
              <figure className="marco-obra">
                <Image
                  src={producto.portada.src}
                  alt={producto.portada.alt}
                  width={producto.portada.ancho}
                  height={producto.portada.alto}
                  priority
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="w-full h-auto border border-gold/40"
                />
              </figure>
            ) : (
              <ObraFigura
                id={obra.id}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            )}
          </div>

          <div className="min-w-0">
            <p className="eyebrow text-gold-text">
              {ETIQUETA_TIPO_PRODUCTO[producto.tipo]} · {categoria.nombre}
            </p>
            {(subcategoria || categoriasSecundarias.length > 0) && (
              <p className="mt-2 text-sm text-muted-foreground">
                {subcategoria ? subcategoria.nombre : ""}
                {subcategoria && categoriasSecundarias.length > 0 ? " · " : ""}
                {categoriasSecundarias.length > 0 && (
                  <>
                    También en{" "}
                    {categoriasSecundarias.map((c, i) => (
                      <span key={c.slug}>
                        {i > 0 && ", "}
                        <Link
                          href={`/contenidos/${c.slug}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {c.nombre}
                        </Link>
                      </span>
                    ))}
                  </>
                )}
              </p>
            )}

            <h1 className="mt-4 font-display text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              <PendienteTexto>{producto.titulo}</PendienteTexto>
            </h1>

            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <p className="font-display text-3xl md:text-4xl font-bold text-foreground">
                {producto.gratuito
                  ? "Gratuito"
                  : precio
                    ? formatearPrecio(precio)
                    : null}
              </p>
              {!producto.gratuito &&
                producto.descuentoPct &&
                precioSinDto &&
                precio &&
                precioSinDto.monto > precio.monto && (
                  <>
                    <span className="font-display text-xl text-muted-foreground line-through">
                      {formatearPrecio(precioSinDto)}
                    </span>
                    <span className="border border-gold/60 bg-parchment px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
                      Ahorrás {producto.descuentoPct}%
                    </span>
                  </>
                )}
            </div>

            <p className="mt-4 text-lg sm:text-xl text-muted-foreground">
              <PendienteTexto>{producto.subtitulo}</PendienteTexto>
            </p>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-foreground">
              <PendienteTexto>{producto.descripcion}</PendienteTexto>
            </p>

            <p className="mt-5 eyebrow text-muted-foreground">
              Formato PDF digital
              {totalPaginas ? ` · ${totalPaginas} páginas` : ""}
              {producto.tipo !== "recurso"
                ? ` · ${recursosIncluidos.length} materiales incluidos`
                : ""}
            </p>

            <div className="mt-8">
              <BloquePago producto={producto} />
            </div>
          </div>
        </div>

        {/* Kits incluidos en una colección */}
        {producto.tipo === "coleccion" && kitsIncluidos.length > 0 && (
          <section className="mt-16 border-t border-border pt-12">
            <h2 className="font-display font-semibold text-primary text-3xl">
              Kits incluidos en esta colección
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {kitsIncluidos.map((kit) => {
                const precioKit = getPrecioProducto(kit);
                return (
                  <Link
                    key={kit.slug}
                    href={urlProducto(kit)}
                    className="border border-border bg-parchment p-6 hover:border-primary transition-colors"
                  >
                    <p className="eyebrow text-gold-text">
                      {kit.recursoIds.length} materiales ·{" "}
                      {precioKit ? formatearPrecio(precioKit) : ""}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                      {kit.titulo}
                    </h3>
                    <p className="mt-2 text-base text-muted-foreground">
                      {kit.subtitulo}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Materiales incluidos en kit/colección */}
        {recursosIncluidos.length > 1 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="font-display font-semibold text-primary text-3xl">
              Materiales incluidos ({recursosIncluidos.length})
            </h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-2">
              {recursosIncluidos.map((rec, i) => (
                <li
                  key={rec.id}
                  className="flex items-baseline gap-4 border border-border bg-parchment/60 p-4"
                >
                  <span className="font-display text-lg text-gold-text">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <Link
                      href={`/catalogo/${rec.id}`}
                      className="font-display text-xl font-semibold text-primary hover:underline underline-offset-4"
                    >
                      {rec.titulo}
                    </Link>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {rec.subtitulo}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Índice */}
        <section className="mt-14 border-t border-border pt-12">
          <h2 className="font-display font-semibold text-primary text-3xl">
            Qué contiene
          </h2>
          <ol className="mt-6 max-w-2xl">
            {producto.indice.map((item, i) => (
              <li
                key={`${i}-${item}`}
                className="flex items-baseline gap-5 border-b border-border py-4 last:border-b-0"
              >
                <span className="font-display text-xl text-gold-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl sm:text-2xl text-foreground">
                  <PendienteTexto>{item}</PendienteTexto>
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* Para quién */}
        <section className="mt-14 border-t border-border pt-12">
          <h2 className="font-display font-semibold text-primary text-3xl">
            Para quién es
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            <PendienteTexto>{producto.paraQuien}</PendienteTexto>
          </p>
        </section>

        {/* También disponible dentro de */}
        {contenedores.length > 0 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="font-display font-semibold text-primary text-3xl">
              También incluido en
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {contenedores.slice(0, 3).map((c) => (
                <ProductoCard key={c.slug} producto={c} mostrarComprar />
              ))}
            </div>
          </section>
        )}

        {/* Te puede interesar */}
        {siguientesPasos.length > 0 && (
          <section className="mt-14 border-t border-border pt-12">
            <h2 className="font-display font-semibold text-primary text-3xl">
              Te puede interesar
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {siguientesPasos.map((sig) => (
                <ProductoCard
                  key={sig.slug}
                  producto={sig}
                  mostrarComprar={!sig.gratuito}
                />
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 flex flex-wrap gap-8">
          <Link
            href={`/contenidos/${categoria.slug}`}
            className="eyebrow text-primary hover:underline underline-offset-4"
          >
            ← Ver {categoria.nombre}
          </Link>
          <Link
            href="/tienda"
            className="eyebrow text-foreground hover:text-primary hover:underline underline-offset-4"
          >
            Ir a la Tienda
          </Link>
        </div>
      </div>
    </>
  );
}
