import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import {
  ACOMPANAMIENTO_INTRO,
  PLANES_ACOMPANAMIENTO,
} from "@/data/acompanamiento";
import {
  PRECIO_RECURSO_USD,
  PRODUCTOS_CATALOGO,
  urlProducto,
} from "@/data/catalogo";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Tienda";
const DESC =
  "Tienda de Domus Cordis Iesu: todos los productos de pago unificados — colecciones de kits, kits temáticos, recursos individuales (US$ 9) y acompañamiento personalizado.";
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
  const dePago = PRODUCTOS_CATALOGO.filter((p) => !p.gratuito);
  const colecciones = dePago.filter((p) => p.tipo === "coleccion");
  const kits = dePago.filter((p) => p.tipo === "kit");
  const individuales = dePago.filter((p) => p.tipo === "recurso");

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
              items: dePago.map((p) => ({
                name: p.titulo,
                url: absoluteUrl(urlProducto(p)),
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
          <p className="mt-8 eyebrow text-gold-text">
            Todos los productos de pago
          </p>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
            Tienda Domus Cordis Iesu
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Adquirí los recursos individuales que necesites (US${" "}
            {PRECIO_RECURSO_USD} cada uno), kits completos con{" "}
            <strong>15% a 20% de descuento</strong> o colecciones de kits con{" "}
            <strong>10% de ahorro adicional</strong>. Podés abonar con Link o QR
            de Mercado Pago y coordinar por WhatsApp.
          </p>
        </div>
      </section>

      {/* Colecciones de kits */}
      <section className="border-t border-border bg-parchment py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">10% adicional sobre kits</p>
          <h2 className="mt-3 font-display font-semibold text-primary text-4xl md:text-5xl">
            Colecciones completas ({colecciones.length})
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {colecciones.map((producto, i) => (
              <BlurFade
                key={producto.slug}
                inView
                direction="up"
                offset={12}
                duration={0.6}
                blur="4px"
                delay={0.08 * i}
              >
                <ProductoCard producto={producto} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* Kits */}
      <section className="border-t border-border py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">
            15% a 20% de descuento sobre recursos sueltos
          </p>
          <h2 className="mt-3 font-display font-semibold text-primary text-4xl md:text-5xl">
            Kits temáticos y de Navidad ({kits.length})
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {kits.map((producto, i) => (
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

      {/* Recursos individuales */}
      <section className="border-t border-border bg-parchment py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">
            US$ {PRECIO_RECURSO_USD} cada pieza
          </p>
          <h2 className="mt-3 font-display font-semibold text-primary text-4xl md:text-5xl">
            Recursos individuales ({individuales.length})
          </h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {individuales.map((producto) => (
              <ProductoCard key={producto.slug} producto={producto} />
            ))}
          </div>
        </div>
      </section>

      {/* Acompañamiento personalizado */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Servicios personalizados 1 a 1</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            {ACOMPANAMIENTO_INTRO.titulo}
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {ACOMPANAMIENTO_INTRO.bajada}
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {PLANES_ACOMPANAMIENTO.slice(0, 6).map((plan) => (
              <article
                key={plan.slug}
                className="border border-border bg-parchment p-6"
              >
                <p className="eyebrow text-gold-text">{plan.modalidad}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                  {plan.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {plan.descripcion}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12">
            <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
              <Link href="/acompanamiento">Solicitar acompañamiento 1 a 1</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
