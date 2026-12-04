import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { WEBSITE_ID } from "@/data/organizacion";
import { createBreadcrumb, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "Términos y condiciones";
const TEXTO = "[PENDIENTE: /terminos · texto de términos y condiciones]";
const URL_PAGINA = absoluteUrl("/terminos");

export const metadata: Metadata = {
  title: TITLE,
  description: TEXTO,
  alternates: { canonical: "/terminos" },
  robots: { index: false },
  ...openGraphMetadata({
    title: TITLE,
    description: TEXTO,
    url: URL_PAGINA,
  }),
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            createWebPage({
              id: `${URL_PAGINA}#webpage`,
              url: URL_PAGINA,
              name: TITLE,
              description: TEXTO,
              isPartOf: WEBSITE_ID,
              breadcrumb: `${URL_PAGINA}#breadcrumb`,
            }),
            createBreadcrumb(
              [
                { name: "Inicio", url: absoluteUrl("/") },
                { name: TITLE, url: URL_PAGINA },
              ],
              `${URL_PAGINA}#breadcrumb`
            ),
          ],
        }}
      />

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-6">
          <Breadcrumbs
            items={[
              { nombre: "Inicio", href: "/" },
              { nombre: TITLE, href: "/terminos" },
            ]}
          />
          <h1 className="mt-8 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
            {TITLE}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            <PendienteTexto>{TEXTO}</PendienteTexto>
          </p>
        </div>
      </section>
    </>
  );
}
