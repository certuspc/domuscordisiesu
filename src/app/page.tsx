import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlurText from "@/components/BlurText";
import { GaleriaObras } from "@/components/galeria-obras";
import { ObraFigura } from "@/components/obra-figura";
import { Ornamento } from "@/components/ornamento";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { ACOMPANAMIENTO_INTRO } from "@/data/acompanamiento";
import { PRODUCTOS_CATALOGO, getProducto } from "@/data/catalogo";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import {
  IDENTIDAD,
  ORGANIZACION,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/data/organizacion";
import { CATEGORIAS } from "@/data/taxonomia";
import { createItemList, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { getTemporadaActual } from "@/lib/temporada";
import { whatsappHref } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

const HOME_URL = absoluteUrl("/");
const HOME_TITLE = "Domus Cordis Iesu — Formación católica para la familia";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: ORGANIZACION.descripcion,
  alternates: { canonical: "/" },
  ...openGraphMetadata({
    title: HOME_TITLE,
    description: ORGANIZACION.descripcion,
    url: HOME_URL,
    image: absoluteUrl("/obras/anunciacion-fra-angelico.jpg"),
  }),
};

const AREAS_DESCUBRIMIENTO = [
  {
    titulo: "Contenidos",
    bajada: "Guías, kits y recursos descargables para el hogar.",
    href: "/contenidos",
  },
  {
    titulo: "Tienda",
    bajada: "Todos los productos digitales y packs con descuento.",
    href: "/tienda",
  },
  {
    titulo: "Libros",
    bajada: "Lecturas recomendadas para padres, niños y educadores.",
    href: "/libros",
  },
  {
    titulo: "Academia",
    bajada: "Cursos y talleres sobre educación clásica y fe católica.",
    href: "/academia",
  },
  {
    titulo: "Ordo Die",
    bajada: "Aplicación para ordenar la vida cristiana día a día.",
    href: "/ordo-die",
  },
  {
    titulo: "Blog",
    bajada: "Artículos breves para acompañar la vida familiar.",
    href: "/blog",
  },
] as const;

export default function HomePage() {
  const temporada = getTemporadaActual();
  const productosTemporada = temporada.productoSlugs
    .slice(0, 3)
    .map((s) => getProducto(s))
    .filter((p): p is NonNullable<typeof p> => p !== undefined);
  const materialGratuito = getProducto("el-corazon-de-jesus-nuestro-hogar")!;
  const masBuscados = PRODUCTOS_CATALOGO.filter((p) => p.masBuscado).slice(0, 3);
  const coleccionesDestacadas = COLECCIONES_TEMATICAS.filter((c) => c.destacada);
  const waHref = whatsappHref();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${HOME_URL}#webpage`,
              url: HOME_URL,
              name: HOME_TITLE,
              description: ORGANIZACION.descripcion,
              isPartOf: WEBSITE_ID,
              about: ORGANIZATION_ID,
            }),
            createItemList({
              id: `${HOME_URL}#itemlist`,
              name: "Contenidos de Domus Cordis Iesu",
              url: HOME_URL,
              items: CATEGORIAS.map((c) => ({
                name: c.nombre,
                url: absoluteUrl(`/contenidos/${c.slug}`),
              })),
            }),
          ],
        }}
      />

      {/* Hero limpio */}
      <section className="py-14 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <p className="eyebrow text-gold-text">Cor Iesu, domus nostra</p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl font-semibold uppercase tracking-[0.06em] leading-[1.1] text-primary">
              Domus Cordis Iesu
            </h1>
            <p className="mt-4 font-display text-xl sm:text-2xl italic leading-snug text-foreground">
              El hogar bajo el reinado del Sagrado Corazón de Jesús.
            </p>
            <div className="my-6 h-px w-16 bg-gold" />
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
              Formación católica, educación clásica y recursos para la vida
              familiar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Button asChild className="eyebrow h-auto rounded-none px-8 py-4">
                <Link href="/tienda">Ir a la Tienda</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="eyebrow h-auto rounded-none px-8 py-4"
              >
                <Link href="/contenidos">Ver Contenidos</Link>
              </Button>
            </div>
          </div>
          <div className="min-w-0">
            <ObraFigura
              id="anunciacion-fra-angelico"
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      {/* Temporada dinámica (ej. La Navidad ya llegó) */}
      <section className="border-t border-border bg-parchment py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="eyebrow text-gold-text">{temporada.etiqueta}</p>
              <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
                {temporada.titulo}
              </h2>
              <p className="mt-2 max-w-2xl text-base text-muted-foreground">
                {temporada.bajada}
              </p>
            </div>
            <Link
              href="/tienda"
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Ver todo en Tienda →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {productosTemporada.map((p) => (
              <ProductoCard
                key={p.slug}
                producto={p}
                mostrarComprar={!p.gratuito}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Colecciones destacadas */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-text">Colecciones</p>
              <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
                Colecciones destacadas
              </h2>
            </div>
            <Link
              href="/colecciones"
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Ver todas →
            </Link>
          </div>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {coleccionesDestacadas.map((col) => (
              <Link
                key={col.slug}
                href={`/colecciones/${col.slug}`}
                className="group border border-border bg-parchment p-5 hover:border-primary transition-colors"
              >
                <ObraFigura
                  id={col.obraId}
                  aspecto="4/3"
                  mostrarCredito={false}
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <p className="mt-4 eyebrow text-gold-text">{col.temporada}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-primary group-hover:underline underline-offset-4">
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

      {/* Los más buscados */}
      <section className="border-t border-border bg-parchment py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-text">Descubrimiento</p>
              <h2 className="mt-2 font-display font-semibold text-primary text-3xl md:text-4xl">
                Los más buscados
              </h2>
            </div>
            <Link
              href="/contenidos"
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Explorar contenidos →
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {masBuscados.map((p) => (
              <ProductoCard
                key={p.slug}
                producto={p}
                mostrarComprar={!p.gratuito}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Mapa rápido del sitio */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="font-display font-semibold text-primary text-3xl md:text-4xl text-center">
            Todo lo que encontrás en Domus Cordis Iesu
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AREAS_DESCUBRIMIENTO.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="border border-border bg-parchment p-6 hover:border-primary transition-colors"
              >
                <h3 className="font-display text-2xl font-semibold text-primary">
                  {area.titulo}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-muted-foreground">
                  {area.bajada}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GaleriaObras />

      {/* Material gratuito */}
      <section className="border-b border-border py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-[1fr_1.4fr] gap-10 md:gap-12 items-center">
          {materialGratuito.portada && (
            <figure className="marco-obra">
              <Image
                src={materialGratuito.portada.src}
                alt={materialGratuito.portada.alt}
                width={materialGratuito.portada.ancho}
                height={materialGratuito.portada.alto}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="w-full h-auto border border-gold/40"
              />
            </figure>
          )}
          <div className="min-w-0">
            <p className="eyebrow text-gold-text">
              Material gratuito · Formato PDF
            </p>
            <h2 className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl">
              {materialGratuito.titulo}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              {materialGratuito.descripcion}
            </p>
            <Button asChild className="eyebrow mt-8 h-auto rounded-none px-9 py-4">
              <Link href="/material-gratuito#recibir">Descargar</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Acompañamiento remoto a medida */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <ObraFigura
              id="san-jose-carpintero"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div className="min-w-0">
            <p className="eyebrow text-gold-text">Remoto a medida</p>
            <h2 className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl">
              {ACOMPANAMIENTO_INTRO.titulo}
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground">
              {ACOMPANAMIENTO_INTRO.bajada}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild className="eyebrow h-auto rounded-none px-8 py-4">
                <Link href="/acompanamiento">Solicitar acompañamiento</Link>
              </Button>
              {waHref && (
                <Button
                  asChild
                  variant="outline"
                  className="eyebrow h-auto rounded-none px-8 py-4"
                >
                  <a href={waHref} target="_blank" rel="noopener noreferrer">
                    Consultar por WhatsApp
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Identidad */}
      <section className="border-t border-border py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center">
          <p className="eyebrow text-gold-text">Identidad</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl">
            «{IDENTIDAD.principio}»
          </h2>
          <div className="my-8">
            <Ornamento />
          </div>
          <p className="text-base sm:text-lg leading-relaxed text-foreground">
            {IDENTIDAD.proposito}
          </p>
          <p className="mt-4 text-base text-muted-foreground">
            {IDENTIDAD.doctrina}
          </p>
        </div>
      </section>

      {/* Cierre */}
      <section className="border-t border-border bg-parchment py-16 md:py-24 text-center">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Image
            src="/marca/sagrado-corazon.jpg"
            width={816}
            height={816}
            sizes="112px"
            alt=""
            aria-hidden="true"
            className="mx-auto w-24 sm:w-28 h-auto mix-blend-multiply"
          />
          <BlurText
            text="Que en cada hogar se cultive lo bueno, se contemple lo bello, se busque la verdad y se viva conforme a la voluntad de Dios."
            animateBy="words"
            direction="top"
            delay={60}
            distance={12}
            blur={6}
            className="mx-auto mt-8 max-w-2xl justify-center font-display text-2xl sm:text-3xl md:text-4xl italic leading-snug text-foreground"
          />
          <div className="my-8">
            <Ornamento />
          </div>
          <p className="font-display text-xl text-primary">
            Corazón Sacratísimo de Jesús, reinad en nuestras familias.
          </p>
        </div>
      </section>
    </>
  );
}
