import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ConsultaAcompanamientoForm } from "@/components/consulta-acompanamiento-form";
import { PendienteTexto } from "@/components/pendiente-texto";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { WEBSITE_ID } from "@/data/organizacion";
import { createBreadcrumb, createWebPage } from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";
import { whatsappHref } from "@/lib/whatsapp";

const TITLE = "Contacto";
const DESC =
  "Comunicate con Domus Cordis Iesu por WhatsApp o mediante el formulario de consulta para recursos, pedidos, Academia, Ordo Die o acompañamiento familiar.";
const PATH = "/contacto";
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

export default function ContactoPage() {
  const waHref = whatsappHref(
    "Hola, quiero hacer una consulta sobre Domus Cordis Iesu."
  );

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
              description: DESC,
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

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Breadcrumbs
            items={[
              { nombre: "Inicio", href: "/" },
              { nombre: "Contacto", href: PATH },
            ]}
          />
          <p className="mt-8 eyebrow text-gold-text">Atención directa</p>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">
            Contacto
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Podés escribirnos directamente por WhatsApp para compras, links o QR
            de Mercado Pago, dudas sobre materiales o coordinación de
            acompañamiento personalizado.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            {waHref ? (
              <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  Escribir por WhatsApp
                </a>
              </Button>
            ) : (
              <PendienteTexto>
                {
                  "[PENDIENTE: /contacto · número de WhatsApp en NEXT_PUBLIC_WHATSAPP_NUMBER]"
                }
              </PendienteTexto>
            )}
          </div>

          <div className="mt-14">
            <ConsultaAcompanamientoForm origen="contacto" />
          </div>
        </div>
      </section>
    </>
  );
}
