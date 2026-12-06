import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { TiendaEcommerce } from "@/components/tienda-ecommerce";
import { Button } from "@/components/ui/button";
import {
  ACOMPANAMIENTO_INTRO,
  PLANES_ACOMPANAMIENTO,
} from "@/data/acompanamiento";
import {
  PRODUCTOS_CATALOGO,
  getProducto,
  urlProducto,
} from "@/data/catalogo";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { getTemporadaActual } from "@/lib/temporada";

export const dynamic = "force-dynamic";

const TITLE = "Tienda";
const DESC =
  "Tienda digital de Domus Cordis Iesu: materiales descargables, kits con descuento, colecciones de temporada y acompañamiento remoto a medida.";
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
  const temporada = getTemporadaActual();
  const dePago = PRODUCTOS_CATALOGO.filter((p) => !p.gratuito);
  const productosTemporada = temporada.productoSlugs
    .map((s) => getProducto(s))
    .filter((p): p is NonNullable<typeof p> => p !== undefined && !p.gratuito);
  const masComprados = dePago.filter((p) => p.masComprado);
  const masBuscados = dePago.filter((p) => p.masBuscado);
  const coleccionesActivas = COLECCIONES_TEMATICAS.filter((c) => c.disponible);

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
                { name: "Tienda", url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
            createItemList({
              id: `${URL_PAGINA}#itemlist`,
              name: TITLE,
              url: URL_PAGINA,
              items: dePago.map((p) => ({
                name: p.titulo,
                url: absoluteUrl(urlProducto(p)),
              })),
            }),
          ],
        }}
      />

      {/* Encabezado e-commerce */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { nombre: "Inicio", href: "/" },
              { nombre: "Tienda", href: PATH },
            ]}
          />
          <h1 className="mt-6 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
            Tienda digital
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Recursos descargables, kits con descuento y colecciones para vivir
            en familia.
          </p>
        </div>
      </section>

      {/* Bloque dinámico de temporada (ej. La Navidad ya llegó) */}
      <section className="border-t border-border bg-parchment py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-text">{temporada.etiqueta}</p>
              <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
                {temporada.titulo}
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                {temporada.bajada}
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-6 py-3"
            >
              <Link href={`/colecciones/${temporada.coleccionSlug}`}>
                {temporada.ctaTexto}
              </Link>
            </Button>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productosTemporada.map((producto) => (
              <ProductoCard
                key={producto.slug}
                producto={producto}
                mostrarComprar
              />
            ))}
          </div>
        </div>
      </section>

      {/* Los más comprados */}
      {masComprados.length > 0 && (
        <section className="border-t border-border py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="eyebrow text-gold-text">Elegidos por las familias</p>
            <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
              Los más comprados
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {masComprados.map((producto) => (
                <ProductoCard
                  key={producto.slug}
                  producto={producto}
                  mostrarComprar
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Los más buscados */}
      {masBuscados.length > 0 && (
        <section className="border-t border-border bg-parchment py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="eyebrow text-gold-text">Tendencias del mes</p>
            <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
              Los más buscados
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {masBuscados.map((producto) => (
                <ProductoCard
                  key={producto.slug}
                  producto={producto}
                  mostrarComprar
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Colecciones por temática */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-text">Colecciones por temática</p>
              <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
                Explorá por colección
              </h2>
            </div>
            <Link
              href="/colecciones"
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Ver todas →
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {coleccionesActivas.map((col) => (
              <Link
                key={col.slug}
                href={`/colecciones/${col.slug}`}
                className="border border-border bg-parchment p-5 hover:border-primary transition-colors"
              >
                <p className="eyebrow text-gold-text">{col.temporada}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                  {col.titulo}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {col.bajada}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo interactivo completo */}
      <section className="border-t border-border bg-parchment py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow text-gold-text">Catálogo digital</p>
          <h2 className="mt-2 mb-8 font-display font-semibold text-primary text-3xl md:text-4xl">
            Todos los productos
          </h2>
          <TiendaEcommerce productos={dePago} />
        </div>
      </section>

      {/* Acompañamiento remoto a medida */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="eyebrow text-gold-text">Remoto a medida</p>
          <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
            {ACOMPANAMIENTO_INTRO.titulo}
          </h2>
          <p className="mt-4 max-w-2xl text-base text-muted-foreground">
            {ACOMPANAMIENTO_INTRO.bajada}
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {PLANES_ACOMPANAMIENTO.slice(0, 3).map((plan) => (
              <article
                key={plan.slug}
                className="border border-border bg-parchment p-6"
              >
                <p className="eyebrow text-gold-text">{plan.modalidad}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                  {plan.titulo}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {plan.descripcion}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild className="eyebrow h-auto rounded-none px-9 py-4">
              <Link href="/acompanamiento">Solicitar acompañamiento</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
