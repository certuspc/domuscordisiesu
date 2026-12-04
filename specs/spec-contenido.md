# Spec — lane `contenido` (Domus Cordis Iesu)

## 1. Objetivo

Volcar al sitio las definiciones de contenido aprobadas por Gabriel el 2026-12-04: textos de inicio, temáticas y formaciones; sección de identidad; página `/biblioteca`; catálogo con precios **de ejemplo** y compra por WhatsApp mientras no haya links de Mercado Pago. Fuente: vault `10 - Domus Cordis Iesu/Contenido del sitio.md` (§3–§8). ! Los colores NO cambian (decisión de Gabriel).

## 2. Stack

Next.js 16.5.0 (App Router; `params` es Promise; tipos globales `PageProps<'/ruta'>`), React 19.2, TypeScript estricto, Tailwind 4 (tokens en `src/app/globals.css`: `text-primary`, `text-gold`, `bg-parchment`, utilidades `eyebrow`, `marco-obra`). Componentes existentes: `BlurFade` (`@/components/ui/blur-fade`), `Ornamento`, `ObraFigura`, `PendienteTexto`, `Button` (shadcn), `JsonLd`, `Breadcrumbs`. Comillas dobles y punto y coma. ! Prohibido agregar dependencias.

Regla de pendientes (ver `spec-base-migracion.md` §5.1): todo dato faltante es el literal `"[PENDIENTE: <ruta> · <qué falta>]"` (en datos o en comentario); `npm run gen:pendientes` arma `PENDIENTES.md`.

## 3. Directorio y rama

- Worktree: `/home/gyb/Dev/domuscordisiesu-worktrees/contenido` · rama `task/contenido` (sale de `task/ui-componentes`). ! No cambiar de rama.
- Ya preparado por X7 (no tocar): `public/descargas/el-corazon-de-jesus-nuestro-hogar.pdf` (nuevo, 26 páginas) y `.env.local` (`NEXT_PUBLIC_WHATSAPP_NUMBER` cargado).

## 4. Archivos en alcance

**A crear:** `src/app/biblioteca/page.tsx`

**A modificar:**
- `src/data/tematicas.ts`, `src/data/materiales.ts`, `src/data/formaciones.ts`, `src/data/organizacion.ts`
- `src/app/page.tsx`, `src/app/formaciones/page.tsx`, `src/app/tematicas/[tematica]/page.tsx`, `src/app/tematicas/[tematica]/[material]/page.tsx`, `src/app/material-gratuito/page.tsx`
- `src/components/material-card.tsx`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`
- `src/lib/sitemap.ts`, `src/lib/llms-txt.ts`, `src/lib/resend.ts`
- `PENDIENTES.md` (sólo regenerado)

**A NO tocar:** todo lo demás, en particular `public/**`, `.env.local`, `.env.example`, `package*.json`, `globals.css`, `src/components/ui/**`, `src/app/api/**`, `src/lib/schema-builder.ts`, `src/components/lead-form.tsx`.

## 5. Implementación

! Todos los textos entre comillas «…» o en bloques de este spec son **literales**: copiarlos exactos (tildes, signos ¿¡, comillas). No inventar ni reescribir textos.

### 5.1 `src/data/organizacion.ts`

- `ORGANIZACION.descripcion` = "Un espacio de formación católica para las familias que desean educar en la verdad, cultivar la virtud y transmitir a sus hijos la riqueza de la tradición cristiana."
- Agregar y exportar:
```ts
export const IDENTIDAD = {
  principio: "Lo bueno, lo bello y lo verdadero",
  proposito:
    "Domus Cordis Iesu no es simplemente una tienda de materiales: es un espacio de formación integral para las familias, inspirado en la tradición de la Iglesia y en los principios de la educación clásica.",
  doctrina:
    "Nuestra identidad doctrinal se fundamenta en la Sagrada Escritura, la Tradición y el Magisterio de la Iglesia, con especial atención al Catecismo de San Pío X y a los Padres y Doctores de la Iglesia.",
} as const;
```
- El comentario `// [PENDIENTE: global · redes sociales para sameAs]` pasa a `// [PENDIENTE: global · link de Instagram para sameAs (Facebook no por ahora)]`.

### 5.2 `src/data/tematicas.ts`

- Borrar el comentario `// [PENDIENTE: /tematicas · confirmar las temáticas definitivas, sus nombres y slugs]`.
- Slugs, orden y `obraId` no cambian. Cargar (`bajada` = frase; `conexionFormaciones` = texto de formación 1 a 1):

**formacion-de-la-familia** — nombre «Formación de la familia»
- bajada: «El hogar es la primera escuela de virtud, amor y santidad.»
- descripcion: «La familia es el fundamento de la sociedad y el primer lugar donde aprendemos a conocer, amar y servir a Dios. Este espacio está dedicado a la formación de los esposos y padres, la educación de los hijos, la vida familiar y la construcción de un hogar verdaderamente cristiano. Abordaremos las virtudes, la autoridad paterna, la infancia, los hábitos, el orden familiar y la vocación de la familia a la santidad, a la luz de la doctrina católica tradicional.»
- conexionFormaciones: «Cada familia tiene una realidad particular. A través de las formaciones individuales podemos profundizar en estos temas y trabajar concretamente en la educación de los hijos, la organización del hogar y la formación de las virtudes familiares.»

**educacion-clasica** — nombre «Educación clásica»
- bajada: «Educar la inteligencia para buscar la verdad y formar el carácter para amar el bien.»
- descripcion: «Una educación que no se limita a transmitir información, sino que busca formar integralmente al hombre. Inspirada en la tradición educativa clásica y cristiana, recupera el valor de las artes liberales, el Trivium (Gramática, Lógica y Retórica), las grandes obras de la literatura, la historia, la filosofía y el pensamiento cristiano. Una propuesta que busca cultivar la inteligencia, enseñar a pensar con claridad y conducir al conocimiento de la verdad.»
- conexionFormaciones: «Acompañamos a las familias en la planificación de una educación clásica en el hogar, la organización de los estudios, la elección de lecturas y la aplicación del Trivium según la edad y el desarrollo de cada hijo.»

**alfabetizacion** — nombre «Alfabetización y primeras letras» (slug sigue `alfabetizacion`)
- bajada: «Enseñar a leer y escribir es abrir las puertas al conocimiento.»
- descripcion: «El aprendizaje de la lectura y la escritura constituye uno de los fundamentos de toda formación intelectual. Este espacio ofrece recursos y propuestas para acompañar a los niños en sus primeros aprendizajes, mediante una enseñanza ordenada, clara y progresiva. Trabajaremos la conciencia fonológica, la relación entre sonidos y letras, la lectura, la escritura, la caligrafía y la comprensión lectora.»
- conexionFormaciones: «Podemos diseñar itinerarios de alfabetización adaptados a las necesidades de cada niño, seleccionar métodos y materiales y organizar un camino de aprendizaje progresivo.»

**tradicion-y-cultura-catolica** — nombre «Tradición y cultura católica»
- bajada: «Conocer nuestra fe, amar nuestra tradición y transmitir la belleza de la Iglesia.»
- descripcion: «Un espacio dedicado a profundizar en la riqueza de la fe católica recibida de nuestros mayores: Sagrada Escritura, Tradición, Magisterio, Catecismo, doctrina, liturgia romana tradicional, historia de la Iglesia, vidas de santos, devociones, arte sacro y cultura cristiana. Buscamos transmitir a las nuevas generaciones el amor por Jesucristo, la Iglesia y la herencia espiritual que hemos recibido.»
- conexionFormaciones: «A través de las formaciones individuales podremos profundizar en la doctrina católica, organizar itinerarios de formación religiosa para la familia y preparar recursos para transmitir la fe a los hijos según su edad.»

### 5.3 `src/data/formaciones.ts`

- `Formacion` suma `tematica: string` (slug de la temática relacionada). `obraId` se mantiene (valor `"san-jose-carpintero"` en todas).
- `FORMACIONES_INTRO = { titulo: "Formación y acompañamiento personal", bajada: "Un camino de formación para quienes desean profundizar, ordenar y llevar a la práctica los principios de la vida cristiana y la educación clásica." }`
- `FORMACIONES` (en este orden, `modalidad: "Remota, 1 a 1"`):
  1. slug `formacion-familiar-cristiana`, tematica `formacion-de-la-familia`, titulo «Formación familiar cristiana», descripcion «Acompañamiento a padres y matrimonios que desean profundizar en su misión, fortalecer la vida familiar y construir un hogar ordenado según los principios de la fe católica.»
  2. slug `educacion-clasica-en-el-hogar`, tematica `educacion-clasica`, titulo «Educación clásica en el hogar», descripcion «Orientación para familias que desean incorporar una educación clásica y cristiana, con planificación de estudios, organización de materias, Trivium, selección de libros y formación intelectual.»
  3. slug `alfabetizacion-y-lectoescritura`, tematica `alfabetizacion`, titulo «Alfabetización y desarrollo de la lectoescritura», descripcion «Acompañamiento en la planificación del aprendizaje de la lectura y escritura, selección de métodos, materiales y propuestas adaptadas a cada niño.»
  4. slug `formacion-religiosa-y-catequesis-familiar`, tematica `tradicion-y-cultura-catolica`, titulo «Formación religiosa y catequesis familiar», descripcion «Orientación para padres que desean asumir activamente la formación religiosa de sus hijos, profundizando en el Catecismo, la Sagrada Escritura, la doctrina católica, las oraciones y las devociones tradicionales.»

### 5.4 `src/data/materiales.ts`

Tipo `Material`: sumar `tematicasSecundarias: string[]` (después de `tematica`; `tematica` sigue siendo la principal y define la URL) y `obraId: string | null` (imagen cuando no hay `portada`; si es null se usa la obra de la temática principal).

- `getMaterial(tematica, slug)`: sin cambios (busca por temática principal).
- `getMaterialesDeTematica(slug)`: devuelve los que tienen `tematica === slug` **o** `tematicasSecundarias.includes(slug)`.
- Nueva `export function urlMaterial(m: Material): string` ⇒ `` `/tematicas/${m.tematica}/${m.slug}` `` (ruta relativa).

`MATERIALES` queda con exactamente estos 4, en este orden (se borran los 4 `material-pendiente`). Todos `formato: "PDF"`.

1. **Gratuito** — slug `el-corazon-de-jesus-nuestro-hogar`, tematica `formacion-de-la-familia`, tematicasSecundarias `[]`, titulo «El Corazón de Jesús, nuestro hogar», subtitulo «Lecturas para la vida familiar.», descripcion = la actual, paginas `26`, indice = el actual (6 ítems, sin cambios), paraQuien = el actual, gratuito `true`, precio `null`, linkPago `null`, archivo = el actual, portada = la actual, obraId `null`.
2. **Colección** — slug `coleccion-formacion-de-la-familia`, tematica `formacion-de-la-familia`, tematicasSecundarias `[]`, titulo «Colección Formación de la familia», subtitulo «Colección de fascículos.», descripcion `"[PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · descripción de la colección]"`, paginas `null`, indice = [«La vida y su verdadero sentido», «El orden de nuestros amores: el lugar de la familia», «La infancia: un tiempo que no vuelve», «La formación de la infancia: ¿qué estamos construyendo?», «Los cuatro temperamentos: conocer la naturaleza de nuestros hijos», «Conocer para educar: formar el alma y el carácter»], paraQuien `"[PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · para quién es]"`, gratuito `false`, precio `{ monto: 8900, moneda: "UYU" }`, linkPago `"[PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · link de pago de Mercado Pago]"`, archivo `null`, portada `null`, obraId `null`.
3. **Temperamentos** — slug `los-cuatro-temperamentos`, tematica `formacion-de-la-familia`, tematicasSecundarias `[]`, titulo «Los cuatro temperamentos», subtitulo «Conocer la naturaleza de nuestros hijos.», descripcion «Estudiaremos sus características, sus disposiciones naturales, sus fortalezas y sus inclinaciones. Aprenderemos a reconocerlas en nuestros hijos y a comprender cómo educar cada temperamento mediante la adquisición de las virtudes, para que sus inclinaciones sean ordenadas y sus buenas disposiciones den fruto.», paginas `null`, indice [`"[PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · índice de contenidos]"`], paraQuien `"[PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · para quién es]"`, gratuito `false`, precio `{ monto: 1590, moneda: "UYU" }`, linkPago `"[PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · link de pago de Mercado Pago]"`, archivo `null`, portada `null`, obraId `"san-jose-carpintero"`.
4. **Navidad** — slug `navidad-con-jesus`, tematica `tradicion-y-cultura-catolica`, tematicasSecundarias `["educacion-clasica"]`, titulo «Navidad con Jesús», subtitulo «Colección de Adviento y Navidad.», descripcion «Colección de Adviento y Navidad para vivir este tiempo litúrgico en familia, con lecturas, oraciones, actividades, cantos tradicionales, historias y materiales para imprimir y decorar el hogar.», paginas `null`, indice [`"[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · índice de contenidos]"`], paraQuien `"[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · para quién es]"`, gratuito `false`, precio `{ monto: 4900, moneda: "UYU" }`, linkPago `"[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · link de pago de Mercado Pago]"`, archivo `null`, portada `null`, obraId `"anunciacion-fra-angelico"`.

Encima de cada `precio` de ejemplo, un comentario de una línea: `// [PENDIENTE: <ruta del material> · precio de ejemplo (UYU <monto con punto de miles>): confirmar]` (ej. `// [PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · precio de ejemplo (UYU 4.900): confirmar]`).

### 5.5 `src/components/material-card.tsx`

- Firma nueva: `export function MaterialCard({ material }: { material: Material })`. Deriva la temática principal con `getTematica(material.tematica)!`.
- `href` = `urlMaterial(material)`.
- Sin portada ⇒ `ObraFigura` con `id={material.obraId ?? tematicaPrincipal.obraId}` (resto de props igual).
- Actualizar todos los llamados (`src/app/tematicas/[tematica]/page.tsx` y la nueva `/biblioteca`).

### 5.6 `src/app/tematicas/[tematica]/[material]/page.tsx`

- La imagen sin portada usa `getObra(material.obraId ?? tematica.obraId)` (metadata, JSON-LD y `ObraFigura`).
- Debajo del eyebrow con `tematica.nombre`, si `material.tematicasSecundarias.length > 0`: `<p className="mt-2 text-sm italic text-muted-foreground">También en: {links}</p>`, un `next/link` por temática secundaria a `/tematicas/<slug>` con su `nombre` (separados por ", "; clase `underline-offset-4 hover:underline`).
- Botón de compra, en este orden:
  1. `gratuito` ⇒ igual que hoy.
  2. `linkPago` real (no null y `!esPendiente`) ⇒ igual que hoy (Mercado Pago).
  3. Si no, y `whatsappHref(\`Hola, quiero comprar «${material.titulo}».\`)` no es null ⇒ `Button asChild` (mismas clases que el de Mercado Pago) con `<a href={wa} target="_blank" rel="noopener noreferrer">Comprar por WhatsApp</a>`. Sin texto de pendiente visible.
  4. Si no hay WhatsApp ⇒ lo de hoy (botón deshabilitado + pendiente visible).
- La nota bajo el botón para materiales pagos pasa a ser el texto literal «Después del pago te enviamos el material por correo electrónico.» (sin `PendienteTexto`).

### 5.7 `src/app/tematicas/[tematica]/page.tsx`

- `MaterialCard` con la firma nueva; `key={urlMaterial(material)}`. Si la página arma un `ItemList`/JSON-LD de materiales, las URLs salen de `urlMaterial` (temática principal).
- Banda "Formaciones": se mantiene el eyebrow «Formaciones 1 a 1». El `h2` pasa a ser el `titulo` de la formación con `tematica === tematica.slug` (si no hay, «Formación y acompañamiento personal»), sin `PendienteTexto`. Debajo: `<p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{tematica.conexionFormaciones}</p>`. Botón «Ver las formaciones» igual.

### 5.8 `src/app/page.tsx` (inicio)

- **Hero** (columna de texto; la obra no cambia):
  - `<p className="eyebrow text-gold">Cor Iesu, domus nostra</p>`
  - `<h1 className="mt-5 font-display text-5xl md:text-6xl font-medium uppercase tracking-[0.08em] leading-[1.1] text-primary">Domus Cordis Iesu</h1>`
  - `<p className="mt-5 font-display text-2xl md:text-[1.7rem] italic leading-snug text-foreground">El hogar bajo el reinado del Sagrado Corazón de Jesús.</p>`
  - `<div className="my-8 h-px w-16 bg-gold" />`
  - `<p className="text-lg leading-relaxed text-muted-foreground">{ORGANIZACION.descripcion}</p>`
  - Botón «Ver las temáticas» igual. Se borran los dos pendientes del hero y el bloque eyebrow + lema anterior.
- **Temáticas:** el `h2` pasa a «Ámbitos de formación» (sin pendiente). Justo debajo del `h2`: `<p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Cuatro caminos de formación para cultivar la inteligencia, fortalecer la vida familiar y crecer en el conocimiento y amor de Dios.</p>`.
- **Banda material gratuito:** el `h2` usa `{materialGratuito.titulo}` en lugar del texto fijo.
- **Identidad (nueva)**, entre la sección de Formaciones y la de Cierre:
```tsx
<section className="border-t border-border py-20 md:py-28">
  <BlurFade inView direction="up" offset={12} duration={0.6} blur="4px">
    <div className="mx-auto max-w-3xl px-6 text-center">
      <p className="eyebrow text-gold">Identidad</p>
      <h2 className="mt-5 font-display font-medium text-primary text-4xl md:text-5xl">«{IDENTIDAD.principio}»</h2>
      <div className="my-10"><Ornamento /></div>
      <p className="text-lg leading-relaxed text-foreground">{IDENTIDAD.proposito}</p>
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{IDENTIDAD.doctrina}</p>
    </div>
  </BlurFade>
</section>
```

### 5.9 `src/app/formaciones/page.tsx`

- Cada tarjeta suma, al final del `article`: `next/link` a `/tematicas/${f.tematica}` con clase `mt-6 inline-block eyebrow text-primary hover:underline underline-offset-4` y texto `Ver la temática: {nombre de la temática}` (de `getTematica`).
- Si la página tiene `PendienteTexto` envolviendo título/bajada/tarjetas, puede quedar (ya no hay pendientes); no hace falta quitarlo.

### 5.10 `src/app/material-gratuito/page.tsx`

- `TITLE` = «El Corazón de Jesús, nuestro hogar». Nada más cambia (los textos del hero son del borrador).

### 5.11 `src/lib/resend.ts`

- `SUBJECT` = «El Corazón de Jesús, nuestro hogar — tu material».
- En `text` y `html`, el nombre del material «La formación de nuestras familias» pasa a «El Corazón de Jesús, nuestro hogar» (mismas comillas que hoy: `"…"` en texto, `&ldquo;…&rdquo;` en HTML). Nada más.

### 5.12 `src/app/biblioteca/page.tsx` (nueva)

Imitar la estructura de `src/app/formaciones/page.tsx` (metadata con `openGraphMetadata`, `alternates.canonical`, JSON-LD con `createWebPage`/`createCollectionPage` + `createBreadcrumb` + `createItemList`, `Breadcrumbs`, hero de 2 columnas con `ObraFigura`). Leé `src/lib/schema-builder.ts` para las firmas.

- Constantes: `TITLE = "Biblioteca"`, `DESC = "Biblioteca de Domus Cordis Iesu: recursos gratuitos y colecciones digitales completas, cuadernos de formación y materiales especializados."`, `PATH = "/biblioteca"`. Imagen OG: `/obras/escuela-de-atenas.jpg`.
- JSON-LD: `CollectionPage` (o `WebPage` si `createCollectionPage` no aplica) con `isPartOf: WEBSITE_ID`, breadcrumb Inicio › Biblioteca, `ItemList` de los 4 materiales (nombre + `absoluteUrl(urlMaterial(m))`).
- Hero: eyebrow «Biblioteca»; `h1` «Biblioteca»; bajada `<PendienteTexto>{"[PENDIENTE: /biblioteca · bajada de la biblioteca]"}</PendienteTexto>`; `ObraFigura id="escuela-de-atenas" priority`.
- Sección gratuita (`py-20 md:py-28`): eyebrow «Gratuito», `h2` «Biblioteca gratuita», p «Recursos seleccionados, fichas de santos, actividades, lecturas, oraciones y materiales descargables.»; grilla `mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3` con `MaterialCard` de los `gratuito` (envueltas en `BlurFade` como en la página de temática); debajo `<p className="mt-10 text-sm"><PendienteTexto>{"[PENDIENTE: /biblioteca · recursos gratuitos: fichas de santos, actividades, lecturas, oraciones]"}</PendienteTexto></p>`.
- Sección de pago (`border-t border-border bg-parchment py-20 md:py-28`): eyebrow «De pago», `h2` «Colecciones digitales», p «Colecciones digitales completas, cuadernos de formación y materiales especializados.»; misma grilla con los no gratuitos.

### 5.13 Navegación, sitemap y llms.txt

- `site-header.tsx`: el link «Material gratuito» → «Biblioteca» a `/biblioteca`.
- `site-footer.tsx`: agregar un link «Biblioteca» a `/biblioteca` inmediatamente antes del de «Material gratuito», con el mismo marcado.
- `src/lib/sitemap.ts`: agregar `/biblioteca` a las páginas, con la misma forma que la entrada de `/formaciones`.
- `src/lib/llms-txt.ts`: agregar `` `- [Biblioteca](${absoluteUrl("/biblioteca")})` `` antes de «Material gratuito».

## 6. Criterios de aceptación

1. Gates verdes (§7). `PENDIENTES.md` ya no tiene: textos de home, temáticas, formaciones, "confirmar las temáticas", `material-pendiente`, "texto de cómo se entrega el material".
2. `/tematicas/educacion-clasica` lista «Navidad con Jesús» y la tarjeta lleva a `/tematicas/tradicion-y-cultura-catolica/navidad-con-jesus`; `/tematicas/alfabetizacion` muestra «Próximamente.»; `/tematicas/formacion-de-la-familia` lista 3 materiales.
3. Las fichas pagas muestran el precio formateado (ej. «$ 1.590») y el botón «Comprar por WhatsApp» con `href` que empieza por `https://wa.me/554884329868?text=`.
4. `/biblioteca` responde 200, con 1 material gratuito y 3 de pago; el menú tiene «Biblioteca».
5. `/tematicas/formacion-de-la-familia/la-formacion-de-nuestras-familias` da 404 y `/tematicas/formacion-de-la-familia/el-corazon-de-jesus-nuestro-hogar` da 200. El sitemap de materiales lista las 4 URLs nuevas.
6. Ningún color, tipografía ni componente visual fuera de lo pedido cambia.

## 7. Gates

```
npm run gen:pendientes
npx tsc --noEmit          # si faltan PageProps/LayoutProps: npx next typegen
npm run lint
npm run check:pendientes
npm run build
```
Smoke: `npm run start` (3101; si está ocupado, `npx next start -p 3102`), guardar el PID con `$!` y al final `kill <pid>` (nunca `pkill -f`). Verificar con `curl` los criterios 2–5 (códigos y presencia de textos/hrefs en el HTML).

## 8. Prohibiciones

- ! No commitear, no `git add`, no cambiar de rama, no stash/reset/clean.
- ! No agregar dependencias. No tocar archivos fuera de §4. No tocar `~/.claude` ni `.claude`.
- ! No inventar textos: los únicos son los de este spec.
- ! No escribir pruebas. No refactorizar lo no nombrado.

## 9. Ambigüedad

Si algo no está en el spec o no se puede cumplir tal como está, PARÁ ese punto y reportalo (resolvé el resto).

## 10. Reporte

Archivos creados/modificados, salida de cada gate, resultado de cada verificación del smoke, y desvíos con su motivo.
