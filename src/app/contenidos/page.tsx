import type { Metadata } from "next";
import { ContenidosExplorador } from "@/components/biblioteca-explorador";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import { PRODUCTOS_CATALOGO, urlProducto } from "@/data/catalogo";
import { WEBSITE_ID } from "@/data/organizacion";
import { getCategoria, type CategoriaId } from "@/data/taxonomia";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Contenidos";
const DESC =
  "Explora recursos, kits y colecciones digitales para la formación de la familia, la educación clásica y la vida cristiana.";
const PATH = "/contenidos";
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

export default async function ContenidosPage({
  searchParams,
}: {
  searchParams?: Promise<{ categoria?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const categoriaValida: CategoriaId | "todas" = getCategoria(sp.categoria ?? "")
    ? (sp.categoria as CategoriaId)
    : "todas";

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
                { name: "Contenidos", url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
            createItemList({
              id: `${URL_PAGINA}#itemlist`,
              name: TITLE,
              url: URL_PAGINA,
              items: PRODUCTOS_CATALOGO.map((p) => ({
                name: p.titulo,
                url: absoluteUrl(urlProducto(p)),
              })),
            }),
          ],
        }}
      />

      {/* Hero corto */}
      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <Breadcrumbs
              items={[
                { nombre: "Inicio", href: "/" },
                { nombre: "Contenidos", href: PATH },
              ]}
            />
            <h1 className="mt-6 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              Contenidos
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Materiales descargables, kits y colecciones para acompañar la
              formación de tu familia.
            </p>
          </div>
          <ObraFigura
            id="escuela-de-atenas"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Directo al catálogo completo */}
      <section className="border-t border-border py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 font-display font-semibold text-primary text-3xl md:text-4xl">
            Explorar recursos, kits y colecciones
          </h2>
          <ContenidosExplorador categoriaInicial={categoriaValida} />
        </div>
      </section>
    </>
  );
}
