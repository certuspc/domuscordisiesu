import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MaterialCard } from "@/components/material-card";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { Button } from "@/components/ui/button";
import { FORMACIONES } from "@/data/formaciones";
import { getMaterialesDeTematica, urlMaterial } from "@/data/materiales";
import { getObra } from "@/data/obras";
import { WEBSITE_ID } from "@/data/organizacion";
import { TEMATICAS, getTematica } from "@/data/tematicas";
import {
  createBreadcrumb,
  createCollectionPage,
  createFaqPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, metaDescription, openGraphMetadata } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return TEMATICAS.map((t) => ({ tematica: t.slug }));
}

export async function generateMetadata(
  props: PageProps<"/tematicas/[tematica]">
): Promise<Metadata> {
  const { tematica: slug } = await props.params;
  const tematica = getTematica(slug);
  if (!tematica) notFound();

  const obra = getObra(tematica.obraId);
  const path = `/tematicas/${tematica.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(tematica.bajada);

  return {
    title: tematica.nombre,
    description,
    alternates: { canonical: path },
    ...openGraphMetadata({
      title: tematica.nombre,
      description,
      url,
      image: absoluteUrl(obra.src),
    }),
  };
}

export default async function TematicaPage(
  props: PageProps<"/tematicas/[tematica]">
) {
  const { tematica: slug } = await props.params;
  const tematica = getTematica(slug);
  if (!tematica) notFound();

  const materiales = getMaterialesDeTematica(tematica.slug);
  const path = `/tematicas/${tematica.slug}`;
  const url = absoluteUrl(path);
  const description = metaDescription(tematica.bajada) ?? tematica.nombre;

  const graph: Record<string, unknown>[] = [
    createCollectionPage({
      id: `${url}#webpage`,
      url,
      name: tematica.nombre,
      description,
      isPartOf: WEBSITE_ID,
      breadcrumb: `${url}#breadcrumb`,
      mainEntity: `${url}#itemlist`,
    }),
    createBreadcrumb(
      [
        { name: "Inicio", url: absoluteUrl("/") },
        { name: "Temáticas", url: absoluteUrl("/#tematicas") },
        { name: tematica.nombre, url },
      ],
      `${url}#breadcrumb`
    ),
    createItemList({
      id: `${url}#itemlist`,
      name: `Materiales de ${tematica.nombre}`,
      url,
      items: materiales.map((m) => ({
        name: m.titulo,
        url: absoluteUrl(urlMaterial(m)),
      })),
    }),
  ];

  if (tematica.faq.length > 0) {
    graph.push(
      createFaqPage({
        id: `${url}#faq`,
        url,
        items: tematica.faq.map((item) => ({
          question: item.pregunta,
          answer: item.respuesta,
        })),
        isPartOf: `${url}#webpage`,
      })
    );
  }

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": graph,
        }}
      />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div>
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Temáticas", href: "/#tematicas" },
                { nombre: tematica.nombre, href: path },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Temática</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              {tematica.nombre}
            </h1>
            <p className="mt-6 text-xl italic text-foreground">
              <PendienteTexto>{tematica.bajada}</PendienteTexto>
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              <PendienteTexto>{tematica.descripcion}</PendienteTexto>
            </p>
          </div>
          <ObraFigura
            id={tematica.obraId}
            priority
            sizes="(min-width: 768px) 45vw, 100vw"
          />
        </div>
      </section>

      {/* Materiales */}
      <section className="border-y border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Materiales descargables</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Materiales de {tematica.nombre}
          </h2>
          {materiales.length === 0 ? (
            <p className="mt-8 text-muted-foreground">Próximamente.</p>
          ) : (
            <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {materiales.map((material, i) => (
                <BlurFade
                  key={urlMaterial(material)}
                  inView
                  direction="up"
                  offset={12}
                  duration={0.6}
                  blur="4px"
                  delay={0.08 * i}
                >
                  <MaterialCard material={material} />
                </BlurFade>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Formaciones */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <p className="eyebrow text-gold-text">Formaciones 1 a 1</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display font-semibold text-primary text-4xl md:text-5xl">
            {FORMACIONES.find((f) => f.tematica === tematica.slug)?.titulo ??
              "Formación y acompañamiento personal"}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            {tematica.conexionFormaciones}
          </p>
          <Button
            asChild
            className="eyebrow mt-8 h-auto rounded-none px-10 py-5"
          >
            <Link href="/formaciones">Ver las formaciones</Link>
          </Button>
        </div>
      </section>

      {/* FAQ */}
      {tematica.faq.length > 0 && (
        <section className="border-t border-border bg-parchment py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-6">
            <p className="eyebrow text-gold-text">Preguntas frecuentes</p>
            <div className="mt-8 space-y-8">
              {tematica.faq.map((item) => (
                <div key={item.pregunta}>
                  <h3 className="font-display text-2xl font-semibold text-primary">
                    {item.pregunta}
                  </h3>
                  <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
                    {item.respuesta}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
