import type { Metadata } from "next";
import Link from "next/link";
import { BibliotecaExplorador } from "@/components/biblioteca-explorador";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ObraFigura } from "@/components/obra-figura";
import { JsonLd } from "@/components/seo/json-ld";
import {
  PRODUCTOS_CATALOGO,
  getProductosPorCategoria,
  urlProducto,
} from "@/data/catalogo";
import { WEBSITE_ID } from "@/data/organizacion";
import {
  CATEGORIAS,
  ETAPAS_VIAJE,
  getCategoria,
  type CategoriaId,
  type EtapaId,
} from "@/data/taxonomia";
import {
  createBreadcrumb,
  createCollectionPage,
  createItemList,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Biblioteca";
const DESC =
  "Biblioteca de Domus Cordis Iesu: recursos gratuitos, guías individuales, kits y colecciones organizados por categoría y etapa del camino familiar.";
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

export default async function BibliotecaPage({
  searchParams,
}: {
  searchParams?: Promise<{ etapa?: string; categoria?: string }>;
}) {
  const sp = (await searchParams) ?? {};
  const etapaValida: EtapaId | "todas" = ETAPAS_VIAJE.some(
    (e) => e.id === sp.etapa
  )
    ? (sp.etapa as EtapaId)
    : "todas";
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
                { name: TITLE, url: URL_PAGINA },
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
            <p className="mt-8 eyebrow text-gold-text">
              7 categorías · 4 etapas del camino
            </p>
            <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
              Biblioteca
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Materiales descargables, recursos educativos y colecciones para
              acompañar a los padres desde el cambio de mentalidad hasta la vida
              católica cotidiana en el hogar.
            </p>
          </div>
          <ObraFigura
            id="escuela-de-atenas"
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
      </section>

      {/* Accesos por categoría */}
      <section className="border-t border-border bg-parchment py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Explorar por categoría</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIAS.map((cat) => {
              const count = getProductosPorCategoria(cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/biblioteca/${cat.slug}`}
                  className="border border-border bg-background p-5 hover:border-primary transition-colors"
                >
                  <p className="eyebrow text-gold-text">
                    {count} {count === 1 ? "propuesta" : "propuestas"}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-primary">
                    {cat.nombre}
                  </h2>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {cat.subcategorias.length} subcategorías
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Explorador completo con filtros */}
      <section className="border-t border-border py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow text-gold-text">Catálogo completo</p>
          <h2 className="mt-3 mb-8 font-display font-semibold text-primary text-4xl md:text-5xl">
            Explorá recursos, kits y colecciones
          </h2>
          <BibliotecaExplorador
            categoriaInicial={categoriaValida}
            etapaInicial={etapaValida}
          />
        </div>
      </section>
    </>
  );
}
