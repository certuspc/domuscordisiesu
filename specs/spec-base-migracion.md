# Spec — lane `base-migracion` (Domus Cordis Iesu)

## 1. Objetivo

Migrar el borrador de Lovable de Domus Cordis Iesu a Next.js con toda la estructura del sitio: home con clústers de temáticas, página por temática con sus descargables, ficha por material con Link de pago, formaciones, material gratuito, créditos de obras, legales, SEO técnico portado de Evox, botón de WhatsApp y registro único de pendientes.

Decisiones de Gabriel (2026-12-03): Next.js + Tailwind; mismo estilo que el borrador; home con clústers de temáticas y dentro de cada una sus descargables; cobro con Link de pago de Mercado Pago; botón de WhatsApp; SEO técnico copiado de Evox; web muy visual con pinturas católicas reales (reemplazables); todo lo pendiente listado en un único `.md`.

## 2. Stack y reglas del repo

- Next.js **16.5.0** (App Router, Turbopack), React 19.2.8, TypeScript estricto, Tailwind CSS 4 (configuración en CSS, sin `tailwind.config`), shadcn/ui estilo `radix-nova` (ya inicializado: `components.json`, `src/components/ui/button.tsx`, `src/lib/utils.ts` que reexporta `cn` del paquete `cn`).
- ! **Este Next.js no es el que conocés.** Antes de escribir código leé en `node_modules/next/dist/docs/app/`: `getting-started/layouts-and-pages.md`, `getting-started/metadata-and-og-images.md`, `getting-started/route-handlers.md`, `getting-started/fonts.md`, `getting-started/images.md`, y en `api-reference/file-conventions/` los de `robots`, `not-found` y `generateStaticParams` / `dynamic-routes`. En Next 16 `params` de páginas y `generateMetadata` es una `Promise` (`const { tematica } = await params`). Usá los tipos globales `PageProps<'/ruta/[x]'>` y `LayoutProps<'/'>` como ya hace `src/app/layout.tsx`.
- Sólo español. Sin next-intl. `<html lang="es">`.
- npm. ! **Prohibido agregar o quitar dependencias** (`package.json` y `package-lock.json` no se tocan). No hay zod: validá a mano.
- Comillas dobles y punto y coma (estilo de los archivos generados).
- Server Components por defecto; `"use client"` sólo en el formulario.

## 3. Directorio y rama

- Worktree: `/home/gyb/Dev/domuscordisiesu-worktrees/base-migracion`
- Rama: `task/base-migracion` (ya creada; ! no cambiar de rama).
- Referencia de sólo lectura (no se modifica nada ahí):
  - Borrador: `/home/gyb/Dev/domuscordisiesu/j/src/routes/index.tsx`, `/home/gyb/Dev/domuscordisiesu/j/src/styles.css`, `/home/gyb/Dev/domuscordisiesu/j/src/routes/__root.tsx`.
  - Evox (patrones SEO): `/home/gyb/Dev/evox/src/lib/site.ts`, `/home/gyb/Dev/evox/src/lib/schema-builder.ts`, `/home/gyb/Dev/evox/src/components/seo/json-ld.tsx`, `/home/gyb/Dev/evox/src/components/seo/site-graph.tsx`, `/home/gyb/Dev/evox/src/app/robots.ts`, `/home/gyb/Dev/evox/src/app/sitemap.xml/route.ts`, `/home/gyb/Dev/evox/src/lib/sitemap-helper.ts` (función `renderSitemapResponse`), `/home/gyb/Dev/evox/src/lib/llms-txt.ts`.

Assets ya puestos por X7 en el worktree (no los generes ni los muevas):
- `public/obras/*.jpg` (8 pinturas, ver §5.3)
- `public/descargas/el-corazon-de-jesus-nuestro-hogar.pdf` (11 páginas)
- `public/materiales/portada-cuadernillo.jpg` (1317×1317)
- `public/marca/sagrado-corazon.jpg` (816×816, grabado del Sagrado Corazón del borrador)
- `src/app/icon.png` (64×64, favicon del borrador)

## 4. Archivos en alcance

**A crear:**
- `.env.example`
- `scripts/gen-pendientes.mjs`
- `PENDIENTES.md` (generado por el script, se commitea)
- `src/lib/site.ts`
- `src/lib/schema-builder.ts`
- `src/lib/pendiente.ts`
- `src/lib/whatsapp.ts`
- `src/data/organizacion.ts`
- `src/data/obras.ts`
- `src/data/tematicas.ts`
- `src/data/materiales.ts`
- `src/data/formaciones.ts`
- `src/components/seo/json-ld.tsx`
- `src/components/seo/site-graph.tsx`
- `src/components/layout/site-header.tsx`
- `src/components/layout/site-footer.tsx`
- `src/components/whatsapp-boton.tsx`
- `src/components/ornamento.tsx`
- `src/components/obra-figura.tsx`
- `src/components/breadcrumbs.tsx`
- `src/components/tematica-card.tsx`
- `src/components/material-card.tsx`
- `src/components/pendiente-texto.tsx`
- `src/components/lead-form.tsx`
- `src/app/not-found.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.xml/route.ts`
- `src/app/sitemap/paginas.xml/route.ts`
- `src/app/sitemap/tematicas.xml/route.ts`
- `src/app/sitemap/materiales.xml/route.ts`
- `src/lib/sitemap.ts`
- `src/lib/llms-txt.ts`
- `src/app/llms.txt/route.ts`
- `src/app/tematicas/[tematica]/page.tsx`
- `src/app/tematicas/[tematica]/[material]/page.tsx`
- `src/app/formaciones/page.tsx`
- `src/app/material-gratuito/page.tsx`
- `src/app/obras/page.tsx`
- `src/app/privacidad/page.tsx`
- `src/app/terminos/page.tsx`

**A modificar:**
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/globals.css`
- `package.json` — ! sólo la sección `scripts` (ver §6.1). Nada más.
- `.gitignore` — agregar una línea `!.env.example` debajo de `.env*`.
- `next.config.ts` — sólo si hace falta para §6.10; si no, no tocar.

**A borrar:** `src/app/favicon.ico` · `public/file.svg` · `public/globe.svg` · `public/next.svg` · `public/vercel.svg` · `public/window.svg`.

**A NO tocar:** `package-lock.json` · `components.json` · `src/components/ui/button.tsx` · `src/lib/utils.ts` · `AGENTS.md` · `CLAUDE.md` · `README.md` · `eslint.config.mjs` · `tsconfig.json` · `postcss.config.mjs` · todo `public/obras|descargas|materiales|marca` · cualquier archivo fuera del worktree. Todo lo no listado arriba está prohibido.

## 5. Datos (fuente única)

Todo el contenido vive en `src/data/*.ts`. Páginas, sitemap, JSON-LD y `llms.txt` leen de ahí; ! ningún texto de contenido se escribe directo en una página salvo los textos de interfaz que este spec da literalmente.

### 5.1 Regla de pendientes (obligatoria)

- Todo texto o dato que falta se escribe **sólo** como string literal con este formato exacto: `"[PENDIENTE: <ruta> · <qué falta>]"`. `<ruta>` es la URL donde se ve (ej. `/tematicas/educacion-clasica`) o `global` / `.env`. Ejemplo: `"[PENDIENTE: /tematicas/educacion-clasica · bajada de la temática]"`.
- ! Nunca inventar copy, precios, fechas ni números. Si este spec no da un texto, va un `[PENDIENTE: …]`.
- `src/lib/pendiente.ts`:
  ```ts
  export const PENDIENTE_PREFIJO = "[PENDIENTE:";
  export function esPendiente(valor: unknown): valor is string {
    return typeof valor === "string" && valor.startsWith(PENDIENTE_PREFIJO);
  }
  ```
- `src/components/pendiente-texto.tsx`: `export function PendienteTexto({ children }: { children: string })` → si `esPendiente(children)` renderiza `<span className="pendiente">{children}</span>`; si no, `<>{children}</>`. Usarlo en todo lugar donde un string de datos puede ser pendiente.
- En `globals.css`, utilidad `pendiente`: `font-family: var(--font-sans-ui, ui-monospace, monospace); font-size: 0.8em; background: oklch(0.95 0.08 95); color: oklch(0.35 0.08 60); padding: 0.1em 0.35em; border: 1px dashed oklch(0.7 0.12 80);` (se ve claramente que falta algo).
- Para SEO: si `title` o `description` es pendiente, igual se emite (es local); si `precio` es pendiente, NO se emite `offers` (§6.7).

### 5.2 `src/data/organizacion.ts`

```ts
import { SITE_URL } from "@/lib/site";
export const ORGANIZACION = {
  nombre: "Domus Cordis Iesu",
  nombreAlternativo: ["Familia Cordis Iesu"],
  lema: "El Corazón de Jesús, nuestro hogar.",
  descripcion: "Formación católica para la familia.",
  logo: "/marca/sagrado-corazon.jpg",
  sameAs: [] as string[],
} as const;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
```
Agregar debajo, como comentario de una línea: `// [PENDIENTE: global · redes sociales para sameAs]`.

### 5.3 `src/data/obras.ts`

```ts
export type Obra = {
  id: string; src: string; ancho: number; alto: number;
  titulo: string; autor: string; fecha: string; museo: string;
  fuente: string; licencia: string; alt: string;
};
export const OBRAS: Obra[] = [ ... ];
export function getObra(id: string): Obra  // lanza Error(`Obra inexistente: ${id}`) si no existe
```
Valores exactos (en este orden):

| id | src | ancho×alto | titulo | autor | fecha | museo | fuente | licencia | alt |
|---|---|---|---|---|---|---|---|---|---|
| `sagrada-familia-pajarito` | `/obras/sagrada-familia-pajarito.jpg` | 2000×1500 | La Sagrada Familia del pajarito | Bartolomé Esteban Murillo | c. 1650 | Museo Nacional del Prado, Madrid | https://commons.wikimedia.org/wiki/File:Sagrada_Familia_del_pajarito_(Murillo).jpg | Dominio público | San José sostiene al Niño Jesús, que muestra un pajarito a un perro, mientras la Virgen María hila junto a ellos. |
| `santa-ana-ensenando-virgen` | `/obras/santa-ana-ensenando-virgen.jpg` | 1614×2000 | Santa Ana enseñando a leer a la Virgen | Bartolomé Esteban Murillo | c. 1655 | Museo Nacional del Prado, Madrid | https://commons.wikimedia.org/wiki/File:Santa_Ana_y_la_Virgen.jpg | Dominio público | Santa Ana, sentada, enseña a leer a la Virgen niña, que sigue el libro abierto sobre su regazo. |
| `escuela-de-atenas` | `/obras/escuela-de-atenas.jpg` | 2000×1552 | La escuela de Atenas | Rafael Sanzio | 1509–1511 | Stanza della Segnatura, Museos Vaticanos | https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg | Dominio público | Filósofos de la Antigüedad reunidos bajo grandes arcos, con Platón y Aristóteles en el centro. |
| `angelus-millet` | `/obras/angelus-millet.jpg` | 2000×1663 | El Ángelus | Jean-François Millet | 1857–1859 | Museo de Orsay, París | https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_The_Angelus_-_Google_Art_Project.jpg | Dominio público | Un matrimonio de campesinos interrumpe el trabajo en el campo para rezar el Ángelus al atardecer. |
| `benedicite-chardin` | `/obras/benedicite-chardin.jpg` | 1537×2000 | El bendícite | Jean-Baptiste-Siméon Chardin | c. 1740 | Museo del Louvre, París | https://commons.wikimedia.org/wiki/File:Jean-Baptiste_Sim%C3%A9on_Chardin_003.jpg | Dominio público | Una madre sirve la mesa mientras sus dos hijos pequeños rezan antes de comer. |
| `sagrado-corazon-batoni` | `/obras/sagrado-corazon-batoni.jpg` | 1034×1441 | Sagrado Corazón de Jesús | Pompeo Batoni | 1767 | Iglesia del Gesù, Roma | https://commons.wikimedia.org/wiki/File:SacredHeartBatoni.jpg | Dominio público (CC0) | Jesucristo sostiene en su mano su Corazón encendido y coronado por una cruz. |
| `san-jose-carpintero` | `/obras/san-jose-carpintero.jpg` | 1461×2000 | San José carpintero | Georges de La Tour | c. 1642 | Museo del Louvre, París | https://commons.wikimedia.org/wiki/File:Saint_Joseph_charpentier_(La_Tour).jpg | Dominio público | San José trabaja una viga mientras el Niño Jesús lo alumbra con una vela. |
| `anunciacion-fra-angelico` | `/obras/anunciacion-fra-angelico.jpg` | 1986×1529 | La Anunciación | Fra Angelico | 1425–1426 | Museo Nacional del Prado, Madrid | https://commons.wikimedia.org/wiki/File:Angelico,_prado.jpg | Dominio público | El arcángel Gabriel anuncia a la Virgen María que será la Madre de Dios, bajo un pórtico de arcos. |

Comentario de cabecera del archivo (literal): `// Imágenes provisorias: reproducciones de pinturas de dominio público (Wikimedia Commons). Para reemplazar una imagen, cambiá el archivo en public/obras/ o el registro de abajo.`

### 5.4 `src/data/tematicas.ts`

```ts
export type Faq = { pregunta: string; respuesta: string };
export type Tematica = { slug: string; nombre: string; bajada: string; descripcion: string; obraId: string; faq: Faq[] };
export const TEMATICAS: Tematica[] = [ ... ];
export function getTematica(slug: string): Tematica | undefined;
```
Comentario de cabecera (literal): `// [PENDIENTE: /tematicas · confirmar las temáticas definitivas, sus nombres y slugs]`

Cuatro entradas, en este orden. `bajada` y `descripcion` = pendientes con la ruta de cada una; `faq: []` en todas.

| slug | nombre | obraId |
|---|---|---|
| `formacion-de-la-familia` | Formación de la familia | `sagrada-familia-pajarito` |
| `educacion-clasica` | Educación clásica | `escuela-de-atenas` |
| `alfabetizacion` | Alfabetización | `santa-ana-ensenando-virgen` |
| `tradicion-y-cultura-catolica` | Tradición y cultura católica | `angelus-millet` |

Ejemplo de pendiente: `bajada: "[PENDIENTE: /tematicas/alfabetizacion · bajada de una línea]"`, `descripcion: "[PENDIENTE: /tematicas/alfabetizacion · descripción de la temática]"`.

### 5.5 `src/data/materiales.ts`

```ts
export type Precio = { monto: number; moneda: "UYU" | "USD" };
export type Material = {
  slug: string; tematica: string; titulo: string; subtitulo: string; descripcion: string;
  formato: "PDF"; paginas: number | null; indice: string[]; paraQuien: string;
  gratuito: boolean;
  precio: Precio | string | null;   // string = pendiente; null = gratuito
  linkPago: string | null;          // URL de Mercado Pago, string pendiente, o null si es gratuito
  archivo: string | null;           // sólo materiales gratuitos: ruta pública del PDF
  portada: { src: string; ancho: number; alto: number; alt: string } | null; // null ⇒ se usa la obra de la temática
};
export const MATERIALES: Material[] = [ ... ];
export function getMaterial(tematica: string, slug: string): Material | undefined;
export function getMaterialesDeTematica(tematica: string): Material[];
export function formatearPrecio(p: Precio): string; // Intl.NumberFormat("es-UY", { style: "currency", currency: p.moneda, maximumFractionDigits: 0 })
```

Entradas:

1. Material gratuito real (textos literales del borrador):
   - `slug: "la-formacion-de-nuestras-familias"`, `tematica: "formacion-de-la-familia"`
   - `titulo: "La formación de nuestras familias"`, `subtitulo: "Cuadernillo en formato PDF."`
   - `descripcion: "Una invitación a profundizar en la misión de los padres, la educación cristiana y la formación de las almas."`
   - `formato: "PDF"`, `paginas: 11`
   - `indice`: `["La vida y su verdadero sentido", "El orden de nuestros amores: el lugar de la familia", "La infancia: un tiempo que no vuelve", "La formación de la infancia: ¿qué estamos construyendo?", "Conocer la naturaleza de nuestros hijos", "Educar: formar el alma y el carácter"]`
   - `paraQuien: "Un material para padres que desean profundizar en su misión de educar a sus hijos en la fe y en las virtudes."`
   - `gratuito: true`, `precio: null`, `linkPago: null`, `archivo: "/descargas/el-corazon-de-jesus-nuestro-hogar.pdf"`
   - `portada: { src: "/materiales/portada-cuadernillo.jpg", ancho: 1317, alto: 1317, alt: "Portada del cuadernillo, con el Sagrado Corazón de Jesús" }`
2. Un material pendiente por cada una de las 4 temáticas: `slug: "material-pendiente"`; `titulo`, `subtitulo`, `descripcion`, `paraQuien`, `precio`, `linkPago` = pendientes con la ruta `/tematicas/<tematica>/material-pendiente`; `indice: ["[PENDIENTE: /tematicas/<tematica>/material-pendiente · índice de contenidos]"]`; `paginas: null`; `gratuito: false`; `archivo: null`; `portada: null`.

### 5.6 `src/data/formaciones.ts`

```ts
export type Formacion = { slug: string; titulo: string; descripcion: string; modalidad: string; obraId: string };
export const FORMACIONES_INTRO = { titulo: string, bajada: string };  // ambos pendientes de ruta /formaciones
export const FORMACIONES: Formacion[];
```
Una entrada: `slug: "formacion-pendiente"`, `titulo` y `descripcion` pendientes (`/formaciones`), `modalidad: "Remota, 1 a 1"`, `obraId: "san-jose-carpintero"`.

## 6. Implementación

### 6.1 `scripts/gen-pendientes.mjs` + scripts de npm

- Node ESM sin dependencias (`node:fs`, `node:path`).
- Recorre recursivamente `src/` (extensiones `.ts`, `.tsx`, `.css`) y el archivo `.env.example`. Ignora `node_modules`, `.next`.
- Busca todas las ocurrencias de la regex `/\[PENDIENTE:\s*([^\]]+)\]/g` (no excluye comentarios).
- Por ocurrencia: archivo relativo a la raíz, número de línea, y el texto capturado partido en `ruta` y `qué falta` por el primer ` · ` (si no hay ` · `, ruta = `global`).
- Genera `PENDIENTES.md` con:
  ```
  # Pendientes del sitio

  > Generado por `npm run gen:pendientes` (scripts/gen-pendientes.mjs). No editar a mano.
  > Para resolver un pendiente, reemplazá el texto `[PENDIENTE: …]` en el archivo indicado.

  Total: N

  ## <ruta>

  - [ ] <qué falta> — `<archivo>:<línea>`
  ```
  Agrupado por `ruta`, rutas ordenadas alfabéticamente (`global` y `.env` primero), ítems ordenados por archivo y línea. Sin fecha ni hora (la salida tiene que ser determinista).
- Con el flag `--check`: no escribe; compara con el `PENDIENTES.md` existente y sale con código 1 y el mensaje `PENDIENTES.md desactualizado: corré npm run gen:pendientes` si difiere; 0 si coincide.
- `package.json` → `scripts` queda exactamente:
  ```json
  "dev": "npm run gen:pendientes && next dev -p 3101",
  "prebuild": "npm run gen:pendientes",
  "build": "next build",
  "start": "next start -p 3101",
  "lint": "eslint",
  "gen:pendientes": "node scripts/gen-pendientes.mjs",
  "check:pendientes": "node scripts/gen-pendientes.mjs --check"
  ```

### 6.2 `.env.example`

```
# URL pública del sitio (sin barra final). En local: http://localhost:3101
# [PENDIENTE: .env · dominio definitivo para NEXT_PUBLIC_SITE_URL]
NEXT_PUBLIC_SITE_URL=http://localhost:3101

# Número de WhatsApp en formato internacional, sólo dígitos (ej. 598XXXXXXXX)
# [PENDIENTE: .env · número de WhatsApp para NEXT_PUBLIC_WHATSAPP_NUMBER]
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

### 6.3 `src/app/globals.css`

Mantener los 3 `@import` y `@custom-variant dark` del archivo actual. Reemplazar los valores de `:root` por la paleta del borrador (`j/src/styles.css`, en oklch, valores literales):
`--radius: 0.125rem; --background: oklch(0.975 0.014 85); --foreground: oklch(0.25 0.03 30); --card: oklch(0.955 0.022 82); --card-foreground: oklch(0.25 0.03 30); --popover: oklch(0.975 0.014 85); --popover-foreground: oklch(0.25 0.03 30); --primary: oklch(0.36 0.11 20); --primary-foreground: oklch(0.97 0.015 85); --secondary: oklch(0.94 0.025 80); --secondary-foreground: oklch(0.3 0.06 25); --muted: oklch(0.94 0.02 82); --muted-foreground: oklch(0.45 0.03 40); --accent: oklch(0.68 0.09 80); --accent-foreground: oklch(0.25 0.03 30); --destructive: oklch(0.5 0.18 27); --border: oklch(0.82 0.04 78); --input: oklch(0.78 0.04 75); --ring: oklch(0.68 0.09 80); --gold: oklch(0.66 0.09 78); --parchment: oklch(0.945 0.028 82);`
Dejar las variables `--chart-*` y `--sidebar-*` existentes de `:root` tal cual. Borrar el bloque `.dark` entero (el sitio no tiene modo oscuro).
En `@theme inline`: agregar `--color-gold: var(--gold); --color-parchment: var(--parchment); --font-display: var(--font-cormorant), Georgia, serif; --font-serif: var(--font-garamond), Georgia, serif;` y cambiar `--font-sans: var(--font-garamond), Georgia, serif;` y `--font-heading: var(--font-cormorant), Georgia, serif;`; borrar `--font-mono`.
En `@layer base` `body`: además del `@apply` existente, `font-family: var(--font-serif); -webkit-font-smoothing: antialiased;`.
Copiar literalmente del borrador las utilidades `@utility eyebrow` y `@utility ornament-rule`. Agregar `@utility pendiente` (§5.1) y:
```css
@utility marco-obra {
  border: 1px solid var(--color-border);
  background: var(--color-parchment);
  padding: 0.625rem;
  box-shadow: 0 36px 70px -40px color-mix(in oklab, var(--primary) 55%, transparent);
}
```

### 6.4 `src/app/layout.tsx`

- Fuentes con `next/font/google`: `Cormorant_Garamond({ subsets: ["latin"], weight: ["400","500","600"], style: ["normal","italic"], variable: "--font-cormorant", display: "swap" })` y `EB_Garamond({ subsets: ["latin"], weight: ["400","500"], style: ["normal","italic"], variable: "--font-garamond", display: "swap" })`. Quitar Geist.
- `export const metadata: Metadata = { metadataBase: new URL(SITE_URL), title: { default: "Domus Cordis Iesu — Formación católica para la familia", template: "%s — Domus Cordis Iesu" }, description: "Formación católica para la familia.", applicationName: "Domus Cordis Iesu", authors: [{ name: "Domus Cordis Iesu" }] }`. ! Sin `openGraph.images` global (regla de Evox: cada página con imagen propia la declara).
- `<html lang="es" className={`${cormorant.variable} ${garamond.variable} h-full antialiased`}>`; `<body className="min-h-full flex flex-col bg-background text-foreground">` con: `<SiteGraph />`, `<SiteHeader />`, `<main className="flex-1">{children}</main>`, `<SiteFooter />`, `<WhatsappBoton />`.

### 6.5 Componentes

- `ornamento.tsx`: `export function Ornamento()` → `<div className="ornament-rule justify-center" aria-hidden="true">✠</div>` (igual al borrador).
- `obra-figura.tsx`: `export function ObraFigura({ id, className, sizes, priority = false, aspecto, mostrarCredito = true }: { id: string; className?: string; sizes: string; priority?: boolean; aspecto?: "4/3" | "3/4" | "1/1"; mostrarCredito?: boolean })`. Usa `getObra(id)` y `next/image`. Estructura: `<figure className={cn("marco-obra", className)}>`; si `aspecto` existe, contenedor `relative` con `aspect-[4/3]` (o el que corresponda) e `<Image fill className="object-cover border border-gold/40" …/>`; si no, `<Image width={obra.ancho} height={obra.alto} className="w-full h-auto border border-gold/40" …/>`. Si `mostrarCredito`: `<figcaption className="mt-2 text-center text-xs italic text-muted-foreground">{obra.titulo}, {obra.autor} ({obra.fecha})</figcaption>`.
- `breadcrumbs.tsx`: `export function Breadcrumbs({ items }: { items: { nombre: string; href: string }[] })` → `<nav aria-label="Ruta de navegación">` con `<ol>` en línea, separador `·` en `text-gold`, último ítem sin link y con `aria-current="page"`. Clase de texto: `eyebrow text-muted-foreground`.
- `tematica-card.tsx`: `export function TematicaCard({ tematica, cantidad }: { tematica: Tematica; cantidad: number })`. Link entero a `/tematicas/${slug}` (`next/link`), `group` con: `ObraFigura` `aspecto="4/3"` `mostrarCredito={false}` `sizes="(min-width: 768px) 50vw, 100vw"`; debajo `eyebrow text-gold` con `{cantidad} {cantidad === 1 ? "material" : "materiales"}`; `h3` `font-display text-3xl text-primary` con el nombre; `<p className="mt-2 text-muted-foreground"><PendienteTexto>{bajada}</PendienteTexto></p>`. Hover: imagen `transition-transform duration-700 group-hover:scale-[1.03]` dentro de `overflow-hidden`.
- `material-card.tsx`: `export function MaterialCard({ material, tematica }: { material: Material; tematica: Tematica })`. Link a `/tematicas/${tematica.slug}/${material.slug}`. Imagen: si `portada`, `next/image` con la portada en `aspect-square object-cover` dentro de `marco-obra`; si no, `ObraFigura id={tematica.obraId} aspecto="1/1" mostrarCredito={false}`. Debajo: `eyebrow text-gold` = `Gratuito` si `gratuito`, si no `formatearPrecio(precio)` cuando `precio` es objeto, o `<PendienteTexto>` si es string; título `font-display text-2xl text-primary`; subtítulo `text-sm italic text-muted-foreground`.
- `site-header.tsx`: `<header className="border-b border-border bg-background/95">`, contenedor `mx-auto max-w-6xl px-6 py-5 flex flex-wrap items-center justify-between gap-4`. Izquierda: link a `/` con `next/image` de `/marca/sagrado-corazon.jpg` (40×40, `mix-blend-multiply`, `alt=""`) + `<span className="eyebrow text-primary">Domus Cordis Iesu</span>`. Derecha: `<nav aria-label="Principal">` con links `eyebrow text-foreground hover:text-primary`: `Temáticas` → `/#tematicas`, `Formaciones` → `/formaciones`, `Material gratuito` → `/material-gratuito`.
- `site-footer.tsx`: `<footer className="border-t border-border bg-parchment px-6 py-16">`, `max-w-6xl` en 3 columnas (`md:grid-cols-3`): (1) `eyebrow text-primary` "Domus Cordis Iesu" + `text-sm italic text-muted-foreground` "Familia Cordis Iesu — El Corazón de Jesús, nuestro hogar."; (2) título `eyebrow text-gold` "Temáticas" + lista de links a cada temática (de `TEMATICAS`); (3) título `eyebrow text-gold` "El sitio" + links `Formaciones`, `Material gratuito`, `Obras de arte` (`/obras`), `Privacidad`, `Términos`. Fila final centrada `text-xs text-muted-foreground`: `© {new Date().getFullYear()} Domus Cordis Iesu`.
- `src/lib/whatsapp.ts`:
  ```ts
  export const WHATSAPP_MENSAJE_DEFECTO = "Hola, quiero hacer una consulta sobre Domus Cordis Iesu.";
  export function whatsappHref(mensaje: string = WHATSAPP_MENSAJE_DEFECTO): string | null
  ```
  Lee `process.env.NEXT_PUBLIC_WHATSAPP_NUMBER`, deja sólo dígitos; si queda vacío devuelve `null`; si no, `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`.
- `whatsapp-boton.tsx`: botón flotante fijo `fixed bottom-5 right-5 z-50`, redondo en móvil y con texto en `md:`: fondo `#25D366`, texto blanco, `shadow-lg`, ícono `MessageCircle` de `lucide-react` (`size={26}`, `aria-hidden`), texto `<span className="hidden md:inline font-sans text-sm font-medium">WhatsApp</span>`. Con `href` → `<a href={href} target="_blank" rel="noopener noreferrer" aria-label="Escribinos por WhatsApp">`. Sin número (`null`) → `<span role="img" aria-label="WhatsApp (número pendiente)" title="[PENDIENTE: global · número de WhatsApp en NEXT_PUBLIC_WHATSAPP_NUMBER]" className="… opacity-60 cursor-not-allowed">`.
- `lead-form.tsx` (`"use client"`): `export function LeadForm({ origen }: { origen: string })`. Migra `RequestForm` del borrador con estos cambios:
  - Campos `name="nombre"` y `name="email"`, mismos estilos (`field` del borrador), mismas etiquetas `Nombre` y `Correo electrónico`.
  - Validación manual: nombre recortado no vacío y ≤ 100, si no `"Ingresá tu nombre"`; email recortado ≤ 255 que cumpla `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`, si no `"Ingresá un correo válido"`.
  - Envío: `fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ nombre, email, origen }) })`. `res.ok` ⇒ estado `done`; si no o si lanza ⇒ estado `error` con el mensaje literal del borrador `"No pudimos registrar tu pedido. Probá de nuevo en unos minutos."`. (! `/api/lead` NO se crea en esta lane; lo hace la lane siguiente. En esta lane el envío termina en error y está bien.)
  - Estado `done`: mismo bloque del borrador ("¡Gracias! Recibimos tu pedido.", "Ya podés descargar el material.", botón "Descargar el PDF" con `href="/descargas/el-corazon-de-jesus-nuestro-hogar.pdf"` y `download="El_corazon_de_Jesus_nuestro_hogar.pdf"`).
  - Textos de botón: `"Registrando…"` / `"Recibir el material"`; nota inferior literal del borrador (`El envío por correo todavía no está habilitado. Al completar tus datos, podrás descargar el PDF aquí.`).
  - Usar `Button` de `@/components/ui/button` con `asChild` donde el borrador lo usa y `className` del borrador (`eyebrow h-auto … rounded-none …`).

### 6.6 Páginas

Contenedores: `mx-auto max-w-6xl px-6`. Secciones con `py-20 md:py-28`. Bandas alternadas con `border-y border-border bg-parchment`. Títulos de sección `font-display font-medium text-primary text-4xl md:text-5xl`. Todo `next/image` con `sizes` correcto; la primera imagen de cada página `priority`.

**`/` (`src/app/page.tsx`)** — reemplaza el contenido generado:
1. Hero (`grid md:grid-cols-2 gap-16 items-center`): izquierda: `eyebrow text-primary` "Domus Cordis Iesu"; `font-display text-lg italic text-muted-foreground` "El Corazón de Jesús, nuestro hogar."; regla `my-8 h-px w-16 bg-gold`; `h1` `font-display text-4xl md:text-5xl lg:text-[3.4rem] font-medium leading-[1.15] text-primary` = `"[PENDIENTE: / · título principal de la home]"` vía `PendienteTexto`; párrafo `mt-6 text-lg text-muted-foreground` = `"[PENDIENTE: / · bajada del hero]"`; botón `Button asChild` `eyebrow h-auto rounded-none px-10 py-5` "Ver las temáticas" → `#tematicas`. Derecha: `ObraFigura id="sagrada-familia-pajarito" priority sizes="(min-width: 768px) 50vw, 100vw"`.
2. `<section id="tematicas">`: `eyebrow text-gold` "Temáticas"; `h2` = `"[PENDIENTE: / · título de la sección de temáticas]"`; `Ornamento`; grilla `grid gap-12 md:grid-cols-2` con un `TematicaCard` por temática (`cantidad = getMaterialesDeTematica(slug).length`).
3. Banda parchment "Material gratuito": `grid md:grid-cols-[1fr_1.4fr] gap-12 items-center`; izquierda portada del cuadernillo en `marco-obra` (`next/image` 1317×1317); derecha `eyebrow text-gold` "Material gratuito · Formato PDF", `h2` "La formación de nuestras familias", la `descripcion` del material, botón "Recibir el material" → `/material-gratuito#recibir`.
4. Formaciones: `grid md:grid-cols-2 gap-16 items-center`; izquierda `ObraFigura id="san-jose-carpintero"`; derecha `eyebrow text-gold` "Formaciones 1 a 1 · Remotas", `h2` con `FORMACIONES_INTRO.titulo`, párrafo con `FORMACIONES_INTRO.bajada`, dos botones: "Ver las formaciones" → `/formaciones` y, si `whatsappHref()` no es null, "Consultar por WhatsApp" (variante `outline`, `target="_blank"`).
5. Cierre (banda parchment, centrado): `next/image` `/marca/sagrado-corazon.jpg` `w-28 mix-blend-multiply` `alt=""`; frase literal del borrador "Que en cada hogar se cultive lo bueno, se contemple lo bello, se busque la verdad y se viva conforme a la voluntad de Dios." (`font-display text-3xl md:text-4xl italic`); `Ornamento`; "Corazón Sacratísimo de Jesús, reinad en nuestras familias." (`font-display text-xl text-primary`).
- `metadata`: `alternates.canonical: "/"` + `openGraphMetadata({ title: "Domus Cordis Iesu — Formación católica para la familia", description: ORGANIZACION.descripcion, url: absoluteUrl("/"), image: absoluteUrl("/obras/sagrada-familia-pajarito.jpg") })`.
- JSON-LD: `WebPage` (`id: ${url}#webpage`, `isPartOf: WEBSITE_ID`, `about: ORGANIZATION_ID`) + `ItemList` de temáticas (`name: "Temáticas"`, items = nombre + URL absoluta de cada temática).

**`/tematicas/[tematica]`**:
- `generateStaticParams` desde `TEMATICAS`; `export const dynamicParams = false`; `notFound()` si no existe.
- Hero: banda con `grid md:grid-cols-[1.2fr_1fr] gap-12 items-center`; izquierda `Breadcrumbs` (Inicio `/` · Temáticas `/#tematicas` · nombre), `eyebrow text-gold` "Temática", `h1` nombre, `bajada` y `descripcion` con `PendienteTexto`; derecha `ObraFigura id={obraId} priority`.
- Sección "Materiales" (`eyebrow text-gold` "Materiales descargables", `h2` "Materiales de {nombre}"): grilla `grid gap-10 sm:grid-cols-2 lg:grid-cols-3` de `MaterialCard`. Si no hay materiales: `<p className="italic text-muted-foreground">Próximamente.</p>`.
- Banda formaciones: texto `eyebrow text-gold` "Formaciones 1 a 1", `h2` = `"[PENDIENTE: /tematicas/<slug> · texto que conecta la temática con las formaciones]"` (armado con el slug real), botón "Ver las formaciones" → `/formaciones`.
- FAQ sólo si `faq.length > 0`: lista en texto plano (pregunta en `h3`, respuesta en `p`), sin acordeones.
- `generateMetadata`: `title: nombre`, `description: metaDescription(bajada)`, `alternates.canonical: /tematicas/${slug}`, `openGraphMetadata` con la obra como imagen.
- JSON-LD: `CollectionPage` (`createCollectionPage`), `BreadcrumbList`, `ItemList` de sus materiales, y `FAQPage` sólo si hay FAQ.

**`/tematicas/[tematica]/[material]`**:
- `generateStaticParams` = todos los pares (tematica, material) de `MATERIALES`; `dynamicParams = false`; `notFound()` si no existe o si `material.tematica !== tematica`.
- `Breadcrumbs`: Inicio · Temáticas · {tematica.nombre} (`/tematicas/x`) · {titulo}.
- `grid md:grid-cols-2 gap-16`: izquierda portada (o obra de la temática) en `marco-obra`, `priority`. Derecha: `eyebrow text-gold` con el nombre de la temática; `h1` título; subtítulo italic; descripción; línea `eyebrow` con `Formato {formato}` y, si `paginas`, ` · {paginas} páginas`; precio grande `font-display text-3xl text-primary` (`Gratuito` / `formatearPrecio` / `PendienteTexto`).
- CTA:
  - `gratuito` ⇒ `Button asChild` "Recibir el material" → `/material-gratuito#recibir`.
  - `linkPago` URL real (no pendiente, no null) ⇒ `<a href={linkPago} target="_blank" rel="noopener noreferrer">` dentro de `Button asChild` con texto "Comprar con Mercado Pago".
  - `linkPago` pendiente ⇒ `Button disabled` "Comprar con Mercado Pago" y debajo `<PendienteTexto>{linkPago}</PendienteTexto>`.
  - Si no es gratuito, debajo del CTA: `<p className="mt-3 text-sm italic text-muted-foreground"><PendienteTexto>{"[PENDIENTE: global · texto de cómo se entrega el material después del pago]"}</PendienteTexto></p>`.
- Sección "Qué contiene": lista ordenada con el estilo del borrador (número `font-display text-xl text-gold` con `padStart(2, "0")`, ítem `font-display text-2xl`, `border-b` entre ítems).
- Sección "Para quién es": `paraQuien`.
- Link "← Volver a {tematica.nombre}".
- `generateMetadata`: `title: titulo`, `description: metaDescription(descripcion)`, canonical, `openGraphMetadata` con la portada o la obra.
- JSON-LD: `Product` (§6.7) + `BreadcrumbList` + `WebPage` con `about` = id del producto.

**`/formaciones`**:
- Hero `grid md:grid-cols-2`: `Breadcrumbs` (Inicio · Formaciones), `eyebrow text-gold` "Formaciones 1 a 1 · Remotas", `h1` `FORMACIONES_INTRO.titulo`, `bajada`; derecha `ObraFigura id="san-jose-carpintero" priority`.
- Lista de `FORMACIONES`: cada una en tarjeta `border border-border bg-parchment p-8` con `eyebrow text-gold` = `modalidad`, `h2` título, descripción.
- CTA centrado: `eyebrow` "Consultas", botón "Consultar por WhatsApp" con `whatsappHref("Hola, quiero consultar por las formaciones de Domus Cordis Iesu.")`; si es null, `PendienteTexto` con `"[PENDIENTE: /formaciones · número de WhatsApp para el botón de consulta]"`.
- Metadata + JSON-LD: `WebPage` + un `Service` por formación (`createService`, `provider: ORGANIZATION_ID`, `serviceType: "Formación personalizada"`, `areaServed` omitido).

**`/material-gratuito`**: migración fiel de `j/src/routes/index.tsx` (todas las secciones y todos los textos literales: HERO, PDF, FORM, CLOSING), con estos cambios:
- La imagen `oratorio` se reemplaza por `ObraFigura id="benedicite-chardin"` (desktop y móvil, como en el borrador; `priority`).
- `portada` = `/materiales/portada-cuadernillo.jpg` con `next/image`.
- Los 6 temas salen de `material.indice` del material gratuito (no duplicar la lista).
- El formulario es `<LeadForm origen="material-gratuito" />` dentro de `<section id="recibir">`.
- La sección CLOSING del borrador NO lleva su `<footer>` propio (ya está el `SiteFooter`); el resto igual. El `heart` del borrador = `/marca/sagrado-corazon.jpg`.
- `metadata`: `title` = `"La formación de nuestras familias"` (el template agrega la marca), `description` = el `DESC` literal del borrador, canonical, `openGraphMetadata` con `image: absoluteUrl("/obras/benedicite-chardin.jpg")`.
- JSON-LD: `WebPage` + `Product` del material gratuito (con `Offer` de precio `0` en `UYU`, ver §6.7).

**`/obras`**: `Breadcrumbs` (Inicio · Obras de arte); `h1` "Obras de arte"; párrafo literal: "Las imágenes de este sitio son reproducciones de pinturas de dominio público, tomadas de Wikimedia Commons."; grilla `sm:grid-cols-2 lg:grid-cols-3` con cada obra: `ObraFigura` `aspecto="4/3"` `mostrarCredito={false}`, título `font-display text-xl text-primary`, `autor · fecha`, `museo`, `licencia`, link "Ver fuente" (`fuente`, `target="_blank" rel="noopener noreferrer"`). Metadata (`title: "Obras de arte"`) + JSON-LD `ItemList` de obras.

**`/privacidad`** y **`/terminos`**: `Breadcrumbs`, `h1` "Política de privacidad" / "Términos y condiciones", y un párrafo con `"[PENDIENTE: /privacidad · texto de la política de privacidad]"` / `"[PENDIENTE: /terminos · texto de términos y condiciones]"`. `robots: { index: false }` hasta que tengan texto (metadata).

**`not-found.tsx`**: centrado, `h1` `font-display text-6xl text-primary` "404", `p` "Esta página no existe o cambió de lugar.", `Button asChild` "Volver al inicio" → `/`.

### 6.7 `src/lib/site.ts` y `src/lib/schema-builder.ts`

- `site.ts`: portar de Evox `SITE_URL` (`process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3101"`, sin barra final), `SITE_NAME = "Domus Cordis Iesu"`, `absoluteUrl`, `metaDescription` (idéntica, 158 caracteres) y `openGraphMetadata` (sin `locale` en los parámetros: `locale: "es_UY"` fijo; misma lógica de `images` y `twitter.card`). Sin `LOCALES` ni hreflang.
- `schema-builder.ts`: portar de Evox, con la misma firma y lógica, `Relationship`, `ref`, `refs`, `createOrganization`, `createWebSite`, `createWebPage`, `createBreadcrumb`, `createFaqPage`, `createItemList`, `createService` (sin `identifier`). `schemaLanguage` se reemplaza por la constante `const IN_LANGUAGE = "es"` y todo `inLanguage` usa esa constante. Agregar:
  ```ts
  export function createCollectionPage(opts: { id: string; url: string; name: string; description: string; isPartOf: string; breadcrumb?: string; mainEntity?: string })
  // igual a createWebPage pero '@type': 'CollectionPage' y mainEntity: ref(opts.mainEntity) si viene
  export function createOffer(opts: { price: number; priceCurrency: "UYU" | "USD"; url: string; sellerId: string })
  // { '@type': 'Offer', price: String(price), priceCurrency, url, availability: 'https://schema.org/InStock', seller: ref(sellerId) }
  export function createProduct(opts: { id: string; name: string; description: string; url: string; image?: string; brandId: string; category: string; offers?: Record<string, unknown> })
  // { '@type': 'Product', '@id', name, description, url, brand: ref(brandId), category, image?, offers? }
  ```
  En la ficha de material: `createProduct` con `category` = nombre de la temática, `image` = URL absoluta de la portada u obra; `offers` sólo si `gratuito` (`createOffer({ price: 0, priceCurrency: "UYU", … })`) o si `precio` es objeto (`createOffer` con monto y moneda). Si `precio` es pendiente ⇒ sin `offers`.
- `json-ld.tsx`: copia literal del de Evox.
- `site-graph.tsx`: `export function SiteGraph()` emite `{"@context":"https://schema.org","@graph":[createOrganization(...), createWebSite(...)]}` con los datos de `ORGANIZACION` (`url: ${SITE_URL}/`, `logo: absoluteUrl(ORGANIZACION.logo)`, `alternateName`, `sameAs` sólo si no está vacío). Sin `Person`, sin `knowsAbout`, sin `address`.
- Cada página emite su propio `<JsonLd data={{ "@context": "https://schema.org", "@graph": [...] }} />` referenciando `ORGANIZATION_ID` / `WEBSITE_ID` con `ref`. Ids: `${url}#webpage`, `${url}#breadcrumb`, `${url}#product`, `${url}#itemlist`, `${url}#faq`.

### 6.8 `src/app/robots.ts`

Copia del de Evox (misma lista `AI_CRAWLERS`, mismo comentario), con `sitemap: absoluteUrl("/sitemap.xml")`.

### 6.9 Sitemaps

- `src/lib/sitemap.ts`:
  ```ts
  export const SITEMAP_CATEGORIAS = ["paginas", "tematicas", "materiales"] as const;
  export type SitemapCategoria = (typeof SITEMAP_CATEGORIAS)[number];
  export function getEntradas(categoria: SitemapCategoria): { url: string; changeFrequency: "weekly"; priority: number }[];
  export function renderSitemap(categoria: SitemapCategoria): Response;
  ```
  - `paginas`: `/` (1.0), `/formaciones` (0.8), `/material-gratuito` (0.9), `/obras` (0.3). ! Sin `/privacidad` ni `/terminos` (están en noindex).
  - `tematicas`: cada `/tematicas/<slug>` (0.8).
  - `materiales`: cada `/tematicas/<t>/<m>` (0.7).
  - `renderSitemap`: XML `urlset` como `renderSitemapResponse` de Evox (sin `xhtml:link`, sin `<lastmod>`, sin `xml-stylesheet`), headers `Content-Type: application/xml; charset=utf-8` y el mismo `Cache-Control`.
- `src/app/sitemap.xml/route.ts`: `sitemapindex` con un `<sitemap><loc>` por categoría (`/sitemap/<cat>.xml`), sin `<lastmod>` ni `xml-stylesheet`. `export const dynamic = "force-static"`.
- `src/app/sitemap/paginas.xml/route.ts`, `…/tematicas.xml/route.ts`, `…/materiales.xml/route.ts`: `export const dynamic = "force-static"; export function GET() { return renderSitemap("<cat>"); }`.

### 6.10 `llms.txt`

- `src/lib/llms-txt.ts`: `export function buildLlmsTxt(): string` (convención llmstxt.org, patrón de Evox): `# Domus Cordis Iesu`, línea `> Formación católica para la familia.`, y secciones `## Temáticas` (una línea `- [nombre](url): bajada` por temática; si la bajada es pendiente, sin `: bajada`), `## Materiales` (`- [titulo](url)` + `: Gratuito` si corresponde), `## Páginas` (Formaciones, Material gratuito, Obras de arte). URLs absolutas con `absoluteUrl`.
- `src/app/llms.txt/route.ts`: `export const dynamic = "force-static"`; `GET` devuelve `buildLlmsTxt()` con `Content-Type: text/plain; charset=utf-8`.

## 7. Criterios de aceptación

1. `npm run build` termina sin errores ni warnings de TypeScript; todas las rutas de §6.6 se generan estáticas (`○`/`●` en la salida del build), incluidas 4 temáticas y 8 fichas de material.
2. `PENDIENTES.md` existe, está al día (`npm run check:pendientes` sale 0) y lista todos los `[PENDIENTE: …]` del código y de `.env.example`, agrupados por ruta.
3. Ningún texto de contenido inventado: todo texto que no está literal en este spec o en el borrador es un `[PENDIENTE: …]`.
4. Con `npm run start` (puerto 3101): `/`, las 4 `/tematicas/<slug>`, las 8 fichas, `/formaciones`, `/material-gratuito`, `/obras`, `/privacidad`, `/terminos` responden 200; `/tematicas/no-existe` responde 404; `/sitemap.xml`, `/sitemap/paginas.xml`, `/sitemap/tematicas.xml`, `/sitemap/materiales.xml`, `/robots.txt`, `/llms.txt` responden 200 con el content-type correcto.
5. Cada página tiene exactamente un `h1`, `title` y `description` propios, canonical, y sus bloques JSON-LD son JSON válido; el layout emite una sola `Organization` y un solo `WebSite`.
6. Todas las imágenes usan `next/image` con `alt` (o `alt=""` si son decorativas) y `sizes`.
7. El botón de WhatsApp aparece en todas las páginas; sin `NEXT_PUBLIC_WHATSAPP_NUMBER` queda deshabilitado con su `title` de pendiente.
8. El formulario valida en el cliente con los mensajes del borrador y, al enviar, muestra el mensaje de error (no existe `/api/lead` todavía).
9. Paleta, tipografías, `eyebrow`, `ornament-rule` y marcos de imagen iguales al borrador.

## 8. Gates (correr en el worktree, en este orden, y pegar la salida resumida en tu reporte)

```
npm run gen:pendientes
npx tsc --noEmit
npm run lint
npm run check:pendientes
npm run build
```
Después del build, smoke: `npm run start` en background, `curl -s -o /dev/null -w "%{http_code} %{content_type} %{url_effective}\n"` contra cada URL del criterio 4, y luego detener ese proceso `next start` que lanzaste vos (sólo ese).

## 9. Prohibiciones

- ! No commitear, no pushear, no cambiar de rama, no `git add`, no `git stash`, no `git reset`, no `git clean`.
- ! No agregar, quitar ni actualizar dependencias; no correr `npm install <paquete>` ni `npx shadcn add`.
- ! No tocar archivos fuera de las listas de §4. No tocar `~/.claude`, `.claude`, ningún `SKILL.md`, ni nada de `/home/gyb/Dev/evox` ni `/home/gyb/Dev/domuscordisiesu/j`.
- ! No escribir pruebas. No refactorizar nada que el spec no nombre.
- ! No dejar `next dev` corriendo. Sólo el `next start` del smoke, y detenerlo al final.
- ! No inventar copy, precios, fechas, testimonios ni FAQ.

## 10. Ambigüedad

Si algo no está en este spec o no se puede cumplir tal como está (por ejemplo, una API de Next 16 que cambió), **PARÁ** y reportalo con el detalle exacto; no improvises una alternativa.

## 11. Reporte final

Lista de archivos creados / modificados / borrados, salida resumida de cada gate, resultado del smoke (código por URL), y cualquier desvío del spec con su motivo.
