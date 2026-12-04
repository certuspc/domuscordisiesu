import type { Metadata } from "next";
import Image from "next/image";
import BlurText from "@/components/BlurText";
import { ObraFigura } from "@/components/obra-figura";
import { LeadForm } from "@/components/lead-form";
import { Ornamento } from "@/components/ornamento";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { MATERIALES } from "@/data/materiales";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/data/organizacion";
import { getTematica } from "@/data/tematicas";
import {
  createOffer,
  createProduct,
  createWebPage,
} from "@/lib/schema-builder";
import { absoluteUrl, openGraphMetadata } from "@/lib/site";

const TITLE = "El Corazón de Jesús, nuestro hogar";
const DESC =
  "Material gratuito en PDF sobre la vida familiar, la infancia y la educación de los hijos, a la luz de la tradición católica.";
const PATH = "/material-gratuito";
const URL_PAGINA = absoluteUrl(PATH);

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: PATH },
  ...openGraphMetadata({
    title: TITLE,
    description: DESC,
    url: URL_PAGINA,
    image: absoluteUrl("/obras/benedicite-chardin.jpg"),
  }),
};

const SOMBRA_FIGURA = "w-full max-w-lg";

export default function MaterialGratuitoPage() {
  const material = MATERIALES.find((m) => m.gratuito)!;
  const portada = material.portada!;
  const tematica = getTematica(material.tematica)!;
  const urlMaterial = absoluteUrl(
    `/tematicas/${material.tematica}/${material.slug}`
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
              about: `${urlMaterial}#product`,
            }),
            createProduct({
              id: `${urlMaterial}#product`,
              name: material.titulo,
              description: material.descripcion,
              url: urlMaterial,
              image: absoluteUrl(portada.src),
              brandId: ORGANIZATION_ID,
              category: tematica.nombre,
              offers: createOffer({
                price: 0,
                priceCurrency: "UYU",
                url: urlMaterial,
                sellerId: ORGANIZATION_ID,
              }),
            }),
          ],
        }}
      />

      {/* HERO */}
      <section className="mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:grid-cols-2 md:gap-20 md:py-28 lg:py-32">
        <div className="text-center md:text-left">
          <p className="eyebrow text-primary">Domus Cordis Iesu</p>
          <p className="mt-2 font-display text-lg text-muted-foreground">
            El Corazón de Jesús, nuestro hogar.
          </p>
          <div className="my-8 h-px w-16 bg-gold mx-auto md:mx-0" />
          <p className="eyebrow text-gold-text">MATERIAL · PDF</p>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-[1.15] text-primary md:text-5xl lg:text-[3.4rem]">
            Un día van a crecer. Todo lo que hoy sembramos en sus almas
            permanecerá.
          </h1>
          <ObraFigura
            id="benedicite-chardin"
            priority
            sizes="(min-width: 768px) 0px, 90vw"
            className="mx-auto mt-8 w-full max-w-md md:hidden"
          />
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-muted-foreground md:mx-0">
            La educación de nuestros hijos comienza mucho antes de lo que
            imaginamos. En cada palabra, cada ejemplo, cada hábito y cada
            momento compartido estamos formando algo que va mucho más allá de
            la infancia.
          </p>
          <p className="mx-auto mt-5 max-w-md font-display text-xl italic leading-relaxed text-foreground md:mx-0">
            {material.paraQuien}
          </p>

          <div className="mx-auto mt-10 flex max-w-md items-center gap-5 border border-border bg-parchment p-4 text-left sm:gap-6 sm:p-5 md:mx-0">
            <Image
              src={portada.src}
              alt={portada.alt}
              width={portada.ancho}
              height={portada.alto}
              sizes="128px"
              className="h-28 w-auto shrink-0 border border-border sm:h-32"
            />
            <div>
              <p className="eyebrow text-gold-text">El material</p>
              <p className="mt-2 font-display text-2xl leading-tight text-primary md:text-[1.75rem]">
                {material.titulo}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {material.subtitulo}
              </p>
            </div>
          </div>

          <Button
            asChild
            className="eyebrow mt-10 h-auto gap-4 rounded-none px-10 py-5"
          >
            <a href="#recibir">
              Descargar el material
              <span
                aria-hidden="true"
                className="font-display text-base leading-none"
              >
                ↓
              </span>
            </a>
          </Button>
        </div>

        <ObraFigura
          id="benedicite-chardin"
          priority
          sizes="(min-width: 768px) 512px, 0px"
          className={`mx-auto hidden md:block ${SOMBRA_FIGURA}`}
        />
      </section>

      {/* PDF */}
      <section className="border-y border-border bg-parchment px-6 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow text-gold-text">Material gratuito · Formato PDF</p>
          <h2 className="mt-5 font-display text-4xl font-semibold text-primary md:text-5xl">
            {material.titulo}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {material.descripcion}
          </p>
          <div className="my-12">
            <Ornamento />
          </div>
          <ol className="mx-auto max-w-lg text-left">
            {material.indice.map((t, i) => (
              <li
                key={t}
                className="flex items-baseline gap-6 border-b border-border py-5 last:border-b-0"
              >
                <span className="font-display text-xl text-gold-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-2xl text-foreground">
                  {t}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FORM */}
      <section id="recibir" className="px-6 py-24">
        <div className="mx-auto max-w-lg text-center">
          <h2 className="font-display text-4xl font-semibold text-primary md:text-5xl">
            Un regalo para tu familia.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Completá tus datos y descargá el material en formato PDF para que
            puedas leerlo y conservarlo.
          </p>
          <LeadForm origen="material-gratuito" />
        </div>
      </section>

      {/* CLOSING */}
      <section className="border-t border-border bg-parchment px-6 py-24 text-center">
        <Image
          src="/marca/sagrado-corazon.jpg"
          alt=""
          aria-hidden="true"
          width={816}
          height={816}
          sizes="112px"
          className="mx-auto h-auto w-28 mix-blend-multiply"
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
      </section>
    </>
  );
}
