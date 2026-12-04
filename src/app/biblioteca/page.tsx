import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { MaterialCard } from "@/components/material-card";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { BlurFade } from "@/components/ui/blur-fade";
import { MATERIALES, urlMaterial } from "@/data/materiales";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Biblioteca";
const DESC =
  "Biblioteca de Domus Cordis Iesu: recursos gratuitos y colecciones digitales completas, cuadernos de formación y materiales especializados.";
const PATH = "/biblioteca";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/escuela-de-atenas.jpg"),
  }),
};

export default function BibliotecaPage() {
  const gratuitos = MATERIALES.filter((m) => m.gratuito);
  const dePago = MATERIALES.filter((m) => !m.gratuito);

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
              items: MATERIALES.map((m) => ({
                name: m.titulo,
                url: absoluteUrl(urlMaterial(m)),
              })),
            }),
          ],
        }}
      />

      {/* Hero */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Biblioteca", href: PATH },
              ]}
            />
            <p className="mt-8 eyebrow text-gold-text">Biblioteca</p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              Biblioteca
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              <PendienteTexto>
                {"[PENDIENTE: /biblioteca · bajada de la biblioteca]"}
              </PendienteTexto>
            </p>
          </div>
          <ObraFigura
            id="escuela-de-atenas"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Gratuito */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Gratuito</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Biblioteca gratuita
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Recursos seleccionados, fichas de santos, actividades, lecturas,
            oraciones y materiales descargables.
          </p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {gratuitos.map((material, i) => (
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
          <p className="mt-10 text-sm">
            <PendienteTexto>
              {
                "[PENDIENTE: /biblioteca · recursos gratuitos: fichas de santos, actividades, lecturas, oraciones]"
              }
            </PendienteTexto>
          </p>
        </div>
      </section>

      {/* De pago */}
      <section className="border-t border-border bg-parchment py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">De pago</p>
          <h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">
            Colecciones digitales
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Colecciones digitales completas, cuadernos de formación y materiales
            especializados.
          </p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {dePago.map((material, i) => (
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
        </div>
      </section>
    </>
  );
}
