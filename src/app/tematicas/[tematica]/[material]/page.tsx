import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import {
  MATERIALES,
  formatearPrecio,
  getMaterial,
} from "@/data/materiales";
import { getObra } from "@/data/obras";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/data/organizacion";
import { getTematica } from "@/data/tematicas";
import { esPendiente } from "@/lib/pendiente";
import {
  createBreadcrumb,
  createOffer,
  createProduct,
  createWebPage,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return MATERIALES.map((m) => ({
    tematica: m.tematica,
    material: m.slug,
  }));
}

export async function generateMetadata(
  props: PageProps<"/tematicas/[tematica]/[material]">
): Promise<Metadata> {
  const { tematica: tematicaSlug, material: materialSlug } =
    await props.params;
  const tematica = getTematica(tematicaSlug);
  const material = getMaterial(tematicaSlug, materialSlug);
  if (!tematica || !material || material.tematica !== tematicaSlug) {
    notFound();
  }

  const obra = getObra(material.obraId ?? tematica.obraId);
  const path = `/tematicas/${tematica.slug}/${material.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(material.descripcion);
  const imagen = absoluteUrl(material.portada ? material.portada.src : obra.src);

  return {
    title: material.titulo,
    description,
    alternates: { canonical: path },
    ...openGraphMetadata({
      title: material.titulo,
      description,
      url,
      image: imagen,
    }),
  };
}

export default async function MaterialPage(
  props: PageProps<"/tematicas/[tematica]/[material]">
) {
  const { tematica: tematicaSlug, material: materialSlug } =
    await props.params;
  const tematica = getTematica(tematicaSlug);
  const material = getMaterial(tematicaSlug, materialSlug);
  if (!tematica || !material || material.tematica !== tematicaSlug) {
    notFound();
  }

  const obra = getObra(material.obraId ?? tematica.obraId);
  const path = `/tematicas/${tematica.slug}/${material.slug}`;
  const url = absoluteUrl(path);
  const waHref = whatsappHref(`Hola, quiero comprar «${material.titulo}».`);
  const tematicasSecundarias = material.tematicasSecundarias
    .map((slug) => getTematica(slug))
    .filter((t) => t !== undefined);
  const imagenUrl = absoluteUrl(
    material.portada ? material.portada.src : obra.src
  );

  const offers = material.gratuito
    ? createOffer({
        price: 0,
        priceCurrency: "UYU",
        url,
        sellerId: ORGANIZATION_ID,
      })
    : typeof material.precio === "object" && material.precio !== null
      ? createOffer({
          price: material.precio.monto,
          priceCurrency: material.precio.moneda,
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
              name: material.titulo,
              description: material.descripcion,
              url,
              image: imagenUrl,
              brandId: ORGANIZATION_ID,
              category: tematica.nombre,
              offers,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: "Temáticas", url: absoluteUrl("/#tematicas") },
                {
                  name: tematica.nombre,
                  url: absoluteUrl(`/tematicas/${tematica.slug}`),
                },
                { name: material.titulo, url },
              ],
              `${url}#breadcrumb`
            ),
            createWebPage({
              id: `${url}#webpage`,
              url,
              name: material.titulo,
              description:
                metaDescription(material.descripcion) ?? material.titulo,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${url}#breadcrumb`,
              about: `${url}#product`,
            }),
          ],
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <Breadcrumbs
          items={[
            { nombre: "Inicio", href: "/" },
            { nombre: "Temáticas", href: "/#tematicas" },
            {
              nombre: tematica.nombre,
              href: `/tematicas/${tematica.slug}`,
            },
            { nombre: material.titulo, href: path },
          ]}
        />

        <div className="mt-12 grid md:grid-cols-2 gap-16 items-start">
          {material.portada ? (
            <figure className="marco-obra">
              <Image
                src={material.portada.src}
                alt={material.portada.alt}
                width={material.portada.ancho}
                height={material.portada.alto}
                preload
                sizes="(min-width: 768px) 50vw, 100vw"
                className="w-full h-auto border border-gold/40"
              />
            </figure>
          ) : (
            <ObraFigura
              id={material.obraId ?? tematica.obraId}
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          )}

          <div>
            <p className="eyebrow text-gold-text">{tematica.nombre}</p>
            {tematicasSecundarias.length > 0 && (
              <p className="mt-2 text-sm text-muted-foreground">
                También en:{" "}
                {tematicasSecundarias.map((t, i) => (
                  <span key={t.slug}>
                    {i > 0 && ", "}
                    <Link
                      href={`/tematicas/${t.slug}`}
                      className="underline-offset-4 hover:underline"
                    >
                      {t.nombre}
                    </Link>
                  </span>
                ))}
              </p>
            )}
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              <PendienteTexto>{material.titulo}</PendienteTexto>
            </h1>
            <p className="mt-4 font-display text-3xl md:text-4xl font-bold text-foreground">
              {material.gratuito ? (
                "Gratuito"
              ) : typeof material.precio === "string" ? (
                <PendienteTexto>{material.precio}</PendienteTexto>
              ) : material.precio ? (
                formatearPrecio(material.precio)
              ) : null}
            </p>
            <p className="mt-4 text-xl text-muted-foreground">
              <PendienteTexto>{material.subtitulo}</PendienteTexto>
            </p>
            <p className="mt-6 text-lg leading-relaxed text-foreground">
              <PendienteTexto>{material.descripcion}</PendienteTexto>
            </p>
            <p className="mt-6 eyebrow text-muted-foreground">
              Formato {material.formato}
              {material.paginas ? ` · ${material.paginas} páginas` : ""}
            </p>

            <div className="mt-8">
              {material.gratuito ? (
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <Link href="/material-gratuito#recibir">
                    Recibir el material
                  </Link>
                </Button>
              ) : material.linkPago && !esPendiente(material.linkPago) ? (
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <a
                    href={material.linkPago}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Comprar con Mercado Pago
                  </a>
                </Button>
              ) : waHref ? (
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    Comprar por WhatsApp
                  </a>
                </Button>
              ) : (
                <div>
                  <Button
                    disabled
                    className="eyebrow h-auto rounded-none px-10 py-5"
                  >
                    Comprar con Mercado Pago
                  </Button>
                  {material.linkPago && (
                    <p className="mt-3">
                      <PendienteTexto>{material.linkPago}</PendienteTexto>
                    </p>
                  )}
                </div>
              )}

              {!material.gratuito && (
                <p className="mt-3 text-sm text-muted-foreground">
                  Después del pago te enviamos el material por correo
                  electrónico.
                </p>
              )}
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-border pt-16">
          <h2 className="font-display font-semibold text-primary text-3xl md:text-4xl">
            Qué contiene
          </h2>
          <ol className="mt-8 max-w-2xl">
            {material.indice.map((item, i) => (
              <li
                key={`${i}-${item}`}
                className="flex items-baseline gap-6 border-b border-border py-5 last:border-b-0"
              >
                <span className="font-display text-xl text-gold-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl text-foreground">
                  <PendienteTexto>{item}</PendienteTexto>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 border-t border-border pt-12">
          <h2 className="font-display font-semibold text-primary text-3xl md:text-4xl">
            Para quién es
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            <PendienteTexto>{material.paraQuien}</PendienteTexto>
          </p>
        </section>

        <div className="mt-16">
          <Link
            href={`/tematicas/${tematica.slug}`}
            className="eyebrow text-primary hover:underline underline-offset-4"
          >
            ← Volver a {tematica.nombre}
          </Link>
        </div>
      </div>
    </>
  );
}
