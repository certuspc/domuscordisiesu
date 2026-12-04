import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GaleriaObras } from "@/components/galeria-obras";
import BlurText from "@/components/BlurText";
import { ObraFigura } from "@/components/obra-figura";
import { Ornamento } from "@/components/ornamento";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { TematicaCard } from "@/components/tematica-card";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { FORMACIONES_INTRO } from "@/data/formaciones";
import { MATERIALES, getMaterialesDeTematica } from "@/data/materiales";
import {
  IDENTIDAD,
  ORGANIZACION,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/data/organizacion";
import { TEMATICAS } from "@/data/tematicas";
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
  const materialGratuito = MATERIALES.find((m) => m.gratuito)!;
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
              name: "Temáticas",
              url: HOME_URL,
              items: TEMATICAS.map((t) => ({
                name: t.nombre,
                url: absoluteUrl(`/tematicas/${t.slug}`),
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
              {ORGANIZACION.descripcion}
            </p>
            <Button
              asChild
              className="eyebrow mt-10 h-auto rounded-none px-10 py-5"
            >
              <Link href="#tematicas">Ver las temáticas</Link>
            </Button>
          </div>
          <ObraFigura
            id="anunciacion-fra-angelico"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Temáticas */}
      <section id="tematicas" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="eyebrow text-gold-text">Temáticas</p>
            <h2 className="mt-5 font-display font-semibold text-primary text-4xl md:text-5xl">
              Ámbitos de formación
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Cuatro caminos de formación para cultivar la inteligencia,
              fortalecer la vida familiar y crecer en el conocimiento y amor de
              Dios.
            </p>
            <div className="my-10">
              <Ornamento />
            </div>
          </div>
          <div className="grid gap-12 md:grid-cols-2">
            {TEMATICAS.map((tematica, i) => (
              <BlurFade
                key={tematica.slug}
                inView
                direction="up"
                offset={12}
                duration={0.6}
                blur="4px"
                delay={0.08 * i}
              >
                <TematicaCard
                  tematica={tematica}
                  cantidad={getMaterialesDeTematica(tematica.slug).length}
                />
              </BlurFade>
            ))}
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
              <p className="eyebrow text-gold-text">Material gratuito · Formato PDF</p>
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

      {/* Formaciones */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <ObraFigura
            id="san-jose-carpintero"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <BlurFade inView direction="up" offset={12} duration={0.6} blur="4px">
            <div>
              <p className="eyebrow text-gold-text">Formaciones 1 a 1 · Remotas</p>
              <h2 className="mt-5 font-display font-semibold text-primary text-4xl md:text-5xl">
                <PendienteTexto>{FORMACIONES_INTRO.titulo}</PendienteTexto>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                <PendienteTexto>{FORMACIONES_INTRO.bajada}</PendienteTexto>
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="eyebrow h-auto rounded-none px-10 py-5"
                >
                  <Link href="/formaciones">Ver las formaciones</Link>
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
