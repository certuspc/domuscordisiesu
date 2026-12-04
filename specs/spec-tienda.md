# Spec — lane `tienda` (Domus Cordis Iesu)

## 1. Objetivo

Crear la página `/tienda`, que muestra todo lo que se puede comprar: los materiales pagos y las formaciones 1 a 1. Además, sumar «Tienda» al menú principal y al footer. Decisión de Gabriel, 2026-12-04: "Hacé la tienda, ponele «Tienda» en el menú."

## 2. Stack y convenciones

- Next.js 16.5.0 (App Router), React 19.2, TypeScript estricto y Tailwind 4. Los tokens están en `src/app/globals.css`: `text-primary`, `text-gold-text`, `bg-parchment` y la utilidad `eyebrow`.
- Comillas dobles y punto y coma.
- La página es un **server component** (no lleva `"use client"`).
- ! Prohibido agregar dependencias.

**Patrón a imitar casi línea por línea:** `src/app/biblioteca/page.tsx`. De ahí se copian metadata, JSON-LD con `createCollectionPage`, `createBreadcrumb` y `createItemList`, la grilla de `MaterialCard` con `BlurFade` y las clases de las secciones.

## 3. Directorio y rama

Worktree `/home/gyb/Dev/domuscordisiesu-worktrees/tienda`, rama `task/tienda`. ! No cambiar de rama.

## 4. Archivos en alcance

**A crear:**
- `src/app/tienda/page.tsx`

**A modificar:**
- `src/components/layout/site-header.tsx`: sólo el array `NAV_PRINCIPAL`.
- `src/components/layout/site-footer.tsx`
- `src/lib/sitemap.ts`
- `src/lib/llms-txt.ts`
- `PENDIENTES.md`: sólo regenerarlo con `npm run gen:pendientes`.

**A NO tocar:** todo lo demás.

## 5. Implementación

! Los textos entre comillas «…» son **literales**.

### 5.1 `src/app/tienda/page.tsx`

**Imports:** los mismos que `biblioteca/page.tsx`, salvo `ObraFigura` y `PendienteTexto`, que no se usan. Agregar:
- `Link` de `next/link`.
- `Button` de `@/components/ui/button`.
- `FORMACIONES` y `FORMACIONES_INTRO` de `@/data/formaciones`.

**Constantes:**
- `TITLE = "Tienda"`
- `DESC = "Tienda de Domus Cordis Iesu: colecciones y materiales digitales para la formación católica de la familia, y formaciones personales 1 a 1."`
- `PATH = "/tienda"`
- `URL_PAGINA = absoluteUrl(PATH)`

**`metadata`:** igual que en biblioteca, pero con `image: absoluteUrl("/obras/sagrada-familia-pajarito.jpg")`.

**Componente:** `export default function TiendaPage()`, con `const dePago = MATERIALES.filter((m) => !m.gratuito);`.

**JSON-LD:** idéntico al de biblioteca, con dos cambios:
- El breadcrumb es Inicio › Tienda.
- `createItemList` recibe `items: dePago.map(...)`, sólo los materiales pagos.

**Bloque 1 — encabezado:** `<section className="py-20 md:py-28">` con `<div className="mx-auto max-w-6xl px-6">` y, en este orden:
1. `<Breadcrumbs items={[{ nombre: "Inicio", href: "/" }, { nombre: "Tienda", href: PATH }]} />`
2. `<p className="mt-8 eyebrow text-gold-text">Tienda</p>`
3. `<h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold leading-[1.15] text-primary">Tienda</h1>`
4. `<p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">` con el texto «Colecciones y materiales digitales para acompañar la formación de la familia, y formaciones personales 1 a 1. Después del pago te enviamos el material por correo electrónico.»

**Bloque 2 — materiales:** `<section className="border-t border-border py-20 md:py-28">` con `<div className="mx-auto max-w-6xl px-6">`:
1. `<p className="eyebrow text-gold-text">Materiales digitales</p>`
2. `<h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">Colecciones y materiales</h2>`
3. La grilla `mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3` con `dePago` y `BlurFade`. Mismas props y mismo `key` que en biblioteca.

**Bloque 3 — formaciones:** `<section className="border-t border-border bg-parchment py-20 md:py-28">` con `<div className="mx-auto max-w-6xl px-6">`:
1. `<p className="eyebrow text-gold-text">Formaciones 1 a 1 · Remotas</p>`
2. `<h2 className="mt-4 font-display font-semibold text-primary text-4xl md:text-5xl">{FORMACIONES_INTRO.titulo}</h2>`
3. `<p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{FORMACIONES_INTRO.bajada}</p>`
4. Grilla `mt-12 grid gap-8 md:grid-cols-2` con un `<article className="h-full border border-border bg-background p-8">` por cada `FORMACIONES`, con `key={f.slug}` y envuelto en `BlurFade`, con las mismas props y delay `0.08 * i`. Cada `article` contiene:
   - `<p className="eyebrow text-gold-text">{f.modalidad}</p>`
   - `<h3 className="mt-3 font-display text-3xl font-semibold text-primary">{f.titulo}</h3>`
   - `<p className="mt-4 text-lg leading-relaxed text-muted-foreground">{f.descripcion}</p>`
5. Después de la grilla, `<div className="mt-12">` con este botón:
   `<Button asChild className="eyebrow h-auto rounded-none px-10 py-5"><Link href="/formaciones">Consultar una formación</Link></Button>`

### 5.2 `src/components/layout/site-header.tsx`

En `NAV_PRINCIPAL`, agregar `{ href: "/tienda", label: "Tienda" }` como **último** ítem. Nada más.

### 5.3 `src/components/layout/site-footer.tsx`

En la lista «El sitio», agregar un `<li>` con un `Link` a `/tienda` y texto «Tienda», **inmediatamente después** del de «Biblioteca». Usar exactamente las mismas clases que el `Link` de «Biblioteca».

### 5.4 `src/lib/sitemap.ts`

En `case "paginas"`, agregar `{ url: absoluteUrl("/tienda"), changeFrequency: "weekly", priority: 0.8 }` inmediatamente después de la entrada de `/biblioteca`.

### 5.5 `src/lib/llms-txt.ts`

En la sección «## Páginas», agregar `` `- [Tienda](${absoluteUrl("/tienda")})`, `` inmediatamente después de la línea de Biblioteca.

### 5.6 Pendientes

Correr `npm run gen:pendientes`.

## 6. Contratos

- `MaterialCard({ material })` (no se modifica).
- `Breadcrumbs({ items })`.
- `BlurFade`: ver su uso en `biblioteca/page.tsx`.
- `Button` de shadcn con `asChild`: ver `formaciones/page.tsx`.
- `FORMACIONES` y `FORMACIONES_INTRO` vienen de `@/data/formaciones` (no se modifican).

## 7. Criterios de aceptación y gates

En el worktree, verdes:
- `npx tsc --noEmit`. Si fallan `LayoutProps` o `PageProps`, primero correr `npx next typegen`: está permitido.
- `npx eslint src`
- `npm run check:pendientes`

`git status` muestra sólo los archivos del §4.

! No correr `npm run build` ni levantar servidores: lo hace X7.

## 8. Prohibiciones

- No commitear, no hacer `git add`, no pushear y no cambiar de rama.
- No tocar `~/.claude`, `.claude` ni `SKILL.md`.
- No agregar dependencias.
- No escribir pruebas.
- No refactorizar nada que no esté nombrado en este spec.

## 9. Ambigüedad

Si algo no está en este spec o no coincide con el código, **PARÁ y reportalo**. No improvises.
