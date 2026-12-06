import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlurText from "@/components/BlurText";
import { GaleriaObras } from "@/components/galeria-obras";
import { ObraFigura } from "@/components/obra-figura";
import { Ornamento } from "@/components/ornamento";
import { ProductoCard } from "@/components/producto-card";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { ACADEMIA_INFO } from "@/data/academia";
import { ACOMPANAMIENTO_INTRO } from "@/data/acompanamiento";
import {
  PRODUCTOS_CATALOGO,
  getProducto,
  getProductosPorCategoria,
} from "@/data/catalogo";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { ORDO_DIE } from "@/data/ordo-die";
import {
  IDENTIDAD,
  ORGANIZACION,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/data/organizacion";
import { CATEGORIAS, ETAPAS_VIAJE } from "@/data/taxonomia";
import { createItemList, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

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

export default function HomePage() {
  const materialGratuito = getProducto("el-corazon-de-jesus-nuestro-hogar")!;
  const recomendados = PRODUCTOS_CATALOGO.filter(
    (p) => p.destacadoHome === "recomendado"
  );
  const novedades = PRODUCTOS_CATALOGO.filter(
    (p) => p.destacadoHome === "novedad"
  );
  const temporada = PRODUCTOS_CATALOGO.filter(
    (p) => p.destacadoHome === "temporada"
  );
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
              name: "Categorías de la Biblioteca",
              url: HOME_URL,
              items: CATEGORIAS.map((c) => ({
                name: c.nombre,
                url: absoluteUrl(`/biblioteca/${c.slug}`),
              })),
            }),
          ],
        }}
      />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="eyebrow text-gold-text">Cor Iesu, domus nostra</p>
            <h1 className="mt-5 font-display text-5xl md:text-6xl font-semibold uppercase tracking-[0.08em] leading-[1.1] text-primary">
              Domus Cordis Iesu
            </h1>
            <p className="mt-5 font-display text-2xl md:text-[1.7rem] italic leading-snug text-foreground">
              El hogar bajo el reinado del Sagrado Corazón de Jesús.
            </p>
            <div className="my-8 h-px w-16 bg-gold" />
            <p className="text-lg leading-relaxed text-muted-foreground">
              Plataforma de formación integral para familias: biblioteca,
              academia, herramientas digitales y acompañamiento personalizado para
              educar en la verdad y construir una cultura católica en el hogar.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button asChild className="eyebrow h-auto rounded-none px-9 py-5">
                <Link href="#camino">Por dónde empezar</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="eyebrow h-auto rounded-none px-9 py-5"
              >
                <Link href="/tienda">Ver la Tienda</Link>
              </Button>
            </div>
          </div>
          <ObraFigura
            id="anunciacion-fra-angelico"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* El viaje formativo en 4 etapas */}
      <section
        id="camino"
        className="border-t border-border bg-parchment py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="eyebrow text-gold-text">Recorrido formativo</p>
            <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
              Un camino gradual para tu familia
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Desde un padre que solo busca alejar a sus hijos de las pantallas
              hasta la familia que desea recuperar las tradiciones católicas en
              el hogar.
            </p>
            <div className="my-10">
              <Ornamento />
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ETAPAS_VIAJE.map((et) => (
              <div
                key={et.id}
                className="flex flex-col border border-border bg-background p-6"
              >
                <p className="eyebrow text-gold-text">Etapa 0{et.orden}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-primary">
                  {et.nombre}
                </h3>
                <p className="mt-2 text-sm italic text-foreground">
                  {et.subtitulo}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                  {et.puntoDePartida}
                </p>
                <Link
                  href={`/biblioteca?etapa=${et.id}`}
                  className="mt-5 inline-block eyebrow text-primary hover:underline underline-offset-4"
                >
                  Ver materiales →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recomendados para comenzar (Etapa 1) */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-text">Etapa 1 · Puerta de entrada</p>
              <h2 className="mt-3 font-display font-semibold text-primary text-4xl md:text-5xl">
                Recomendados para comenzar
              </h2>
            </div>
            <Link
              href="/biblioteca"
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Ver toda la Biblioteca →
            </Link>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {recomendados.map((producto, i) => (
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

      {/* Colecciones de temporada */}
      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold-text">Colecciones y temporadas</p>
              <h2 className="mt-3 font-display font-semibold text-primary text-4xl md:text-5xl">
                Especial de temporada y kits
              </h2>
            </div>
            <Link
              href="/colecciones"
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Todas las colecciones →
            </Link>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {coleccionesDestacadas.map((col) => (
              <Link
                key={col.slug}
                href={`/colecciones/${col.slug}`}
                className="group border border-border bg-background p-6"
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

          {temporada.length > 0 && (
            <div className="mt-14 border-t border-border pt-12">
              <p className="eyebrow text-gold-text">Destacados de Navidad</p>
              <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                {temporada.map((p) => (
                  <ProductoCard key={p.slug} producto={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7 Categorías de la Biblioteca */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="eyebrow text-gold-text">Biblioteca</p>
            <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
              Siete áreas de estudio y vida familiar
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
              Cada recurso existe una sola vez y puede adquirirse individualmente
              (US$ 9), en kits (-15% / -20%) o en colecciones (-10% adicional).
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIAS.map((cat) => {
              const count = getProductosPorCategoria(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/biblioteca/${cat.slug}`}
                  className="group border border-border bg-parchment p-7 hover:border-primary transition-colors"
                >
                  <p className="eyebrow text-gold-text">
                    {count} {count === 1 ? "propuesta" : "propuestas"}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-primary group-hover:underline underline-offset-4">
                    {cat.nombre}
                  </h3>
                  <p className="mt-3 text-base text-muted-foreground">
                    {cat.bajada}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Novedades / Kits formativos */}
      {novedades.length > 0 && (
        <section className="border-t border-border bg-parchment py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-gold-text">Tienda · Novedades</p>
                <h2 className="mt-3 font-display font-semibold text-primary text-4xl md:text-5xl">
                  Kits y colecciones destacadas
                </h2>
              </div>
              <Link
                href="/tienda"
                className="eyebrow text-primary hover:underline underline-offset-4"
              >
                Ver toda la Tienda →
              </Link>
            </div>
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {novedades.map((producto) => (
                <ProductoCard key={producto.slug} producto={producto} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Academia y Ordo Die */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid gap-10 md:grid-cols-2">
          <div className="border border-border bg-parchment p-8 md:p-10 flex flex-col">
            <p className="eyebrow text-gold-text">Academia</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary">
              {ACADEMIA_INFO.titulo}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground flex-1">
              {ACADEMIA_INFO.subtitulo}
            </p>
            <div className="mt-8">
              <Button asChild className="eyebrow h-auto rounded-none px-8 py-4">
                <Link href="/academia">Explorar la Academia</Link>
              </Button>
            </div>
          </div>

          <div className="border border-border bg-parchment p-8 md:p-10 flex flex-col">
            <p className="eyebrow text-gold-text">{ORDO_DIE.eyebrow}</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-semibold text-primary">
              {ORDO_DIE.nombre}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground flex-1">
              {ORDO_DIE.bajada}
            </p>
            <div className="mt-8">
              <Button asChild className="eyebrow h-auto rounded-none px-8 py-4">
                <Link href="/ordo-die">Conocer Ordo Die</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <GaleriaObras />

      {/* Material gratuito */}
      <section className="border-b border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-[1fr_1.4fr] gap-12 items-center">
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
          <BlurFade inView direction="up" offset={12} duration={0.6} blur="4px">
            <div>
              <p className="eyebrow text-gold-text">
                Material gratuito · Formato PDF
              </p>
              <h2 className="mt-5 font-display font-semibold text-primary text-4xl md:text-5xl">
                {materialGratuito.titulo}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {materialGratuito.descripcion}
              </p>
              <Button
                asChild
                className="eyebrow mt-8 h-auto rounded-none px-10 py-5"
              >
                <Link href="/material-gratuito#recibir">
                  Recibir el material
                </Link>
              </Button>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Acompañamiento personalizado */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <ObraFigura
            id="san-jose-carpintero"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <BlurFade inView direction="up" offset={12} duration={0.6} blur="4px">
            <div>
              <p className="eyebrow text-gold-text">
                Servicios personalizados · 1 a 1
              </p>
              <h2 className="mt-5 font-display font-semibold text-primary text-4xl md:text-5xl">
                {ACOMPANAMIENTO_INTRO.titulo}
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {ACOMPANAMIENTO_INTRO.bajada}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <Link href="/acompanamiento">Solicitar acompañamiento</Link>
                </Button>
                {waHref && (
                  <Button
                    asChild
                    variant="outline"
                    className="eyebrow h-auto rounded-none px-10 py-5"
                  >
                    <a href={waHref} target="_blank" rel="noopener noreferrer">
                      Consultar por WhatsApp
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Identidad */}
      <section className="border-t border-border py-20 md:py-28">
        <BlurFade inView direction="up" offset={12} duration={0.6} blur="4px">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <p className="eyebrow text-gold-text">Identidad</p>
            <h2 className="mt-5 font-display font-semibold text-primary text-4xl md:text-5xl">
              «{IDENTIDAD.principio}»
            </h2>
            <div className="my-10">
              <Ornamento />
            </div>
            <p className="text-lg leading-relaxed text-foreground">
              {IDENTIDAD.proposito}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {IDENTIDAD.doctrina}
            </p>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {IDENTIDAD.filosofia}
            </p>
          </div>
        </BlurFade>
      </section>

      {/* Cierre */}
      <section className="border-t border-border bg-parchment py-20 md:py-28 text-center">
        <div className="mx-auto max-w-6xl px-6">
          <Image
            src="/marca/sagrado-corazon.jpg"
            width={816}
            height={816}
            sizes="112px"
            alt=""
            aria-hidden="true"
            className="mx-auto w-28 h-auto mix-blend-multiply"
          />
          <BlurText
            text="Que en cada hogar se cultive lo bueno, se contemple lo bello, se busque la verdad y se viva conforme a la voluntad de Dios."
            animateBy="words"
            direction="top"
            delay={60}
            distance={12}
            blur={6}
            className="mx-auto mt-8 max-w-2xl justify-center font-display text-3xl md:text-4xl italic leading-snug text-foreground"
          />
          <div className="my-10">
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
