# Spec — lane `ui-menu-miga-tipografia` (Domus Cordis Iesu)

## 1. Objetivo

Corregir cinco problemas de la interfaz que Gabriel vio en producción el 2026-12-04, todos con OK de Gabriel:
1. En celular no hay menú de hamburguesa.
2. La miga de pan (breadcrumb) parece un segundo menú.
3. El logotipo, el menú y los rótulos se leen finos y chicos: necesitan más peso.
4. Hay itálicas y letras muy chicas donde no corresponde.
5. Los precios se ven chicos y con poco contraste. Tienen que ir en segundo nivel, **justo después del título**.

## 2. Stack y convenciones

- Next.js 16.5.0 (App Router; `params` es Promise), React 19.2, TypeScript estricto, Tailwind CSS 4: la configuración está en `src/app/globals.css` (bloque `@theme inline` y `@utility`) y **no hay `tailwind.config`**.
- Fuentes con `next/font/google` en `src/app/layout.tsx`: `--font-cormorant` es la display (`font-display`) y `--font-garamond` la de texto (`font-serif`/`font-sans`).
- Iconos: `lucide-react` ya está instalado. Usar `Menu`, `X` y `ChevronRight` (los tres existen).
- Comillas dobles y punto y coma. Componentes con `export function`.
- ! **Prohibido agregar dependencias.**

## 3. Directorio y rama

Worktree `/home/gyb/Dev/domuscordisiesu-worktrees/ui-menu-miga-tipografia`, rama `task/ui-menu-miga-tipografia`. ! No cambiar de rama.

## 4. Archivos en alcance

**A crear:** `src/components/layout/menu-movil.tsx`

**A modificar:**
- `src/app/globals.css`, `src/app/layout.tsx`
- `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`
- `src/components/breadcrumbs.tsx`, `src/components/material-card.tsx`, `src/components/tematica-card.tsx`, `src/components/obra-figura.tsx`, `src/components/galeria-obras.tsx`, `src/components/lead-form.tsx`
- `src/app/page.tsx`, `src/app/biblioteca/page.tsx`, `src/app/formaciones/page.tsx`, `src/app/material-gratuito/page.tsx`, `src/app/obras/page.tsx`, `src/app/not-found.tsx`, `src/app/privacidad/page.tsx`, `src/app/terminos/page.tsx`, `src/app/tematicas/[tematica]/page.tsx`, `src/app/tematicas/[tematica]/[material]/page.tsx`
- `PENDIENTES.md`: sólo regenerarlo con `npm run gen:pendientes`.

**A NO tocar:** todo lo demás. En particular `src/data/**`, `src/lib/**`, `src/app/api/**`, `src/components/ui/**`, `src/components/ornamento.tsx`, `public/**`, `.env*` y `package*.json`.

## 5. Implementación

! Los textos de interfaz entre comillas son literales. Fuera de lo que se pide acá, **no cambiar ningún otro texto, clase ni estructura**.

### 5.1 `src/app/layout.tsx`: pesos de fuente

- En `Cormorant_Garamond`: `weight: ["400", "500", "600", "700"]`.
- En `EB_Garamond`: `weight: ["400", "500", "600", "700"]`.
- No cambiar nada más.

### 5.2 `src/app/globals.css`

1. En `:root`, después de `--gold: …;`, agregar:
   `--gold-text: oklch(0.52 0.09 72);`
   Es el dorado para **texto**: contraste 5,2:1 sobre el fondo y 4,8:1 sobre el pergamino. El `--gold` actual da 2,9:1 y queda sólo para filetes, bordes y ornamentos.
2. En `@theme inline`, después de `--color-gold: var(--gold);`, agregar:
   `--color-gold-text: var(--gold-text);`
3. Reemplazar la utilidad `eyebrow` por:
   ```css
   @utility eyebrow {
     font-family: var(--font-display);
     font-weight: 600;
     letter-spacing: 0.2em;
     text-transform: uppercase;
     font-size: 0.8125rem;
   }
   ```
4. No cambiar nada más del archivo.

### 5.3 `src/components/layout/site-header.tsx` (server component, sin `"use client"`)

- Exportar desde este archivo:
  ```ts
  export const NAV_PRINCIPAL = [
    { href: "/#tematicas", label: "Temáticas" },
    { href: "/formaciones", label: "Formaciones" },
    { href: "/biblioteca", label: "Biblioteca" },
  ] as const;
  ```
- `<header className="relative z-40 border-b border-border bg-background/95">`.
- Contenedor interno: `mx-auto max-w-6xl px-6 py-4 md:py-5 flex items-center justify-between gap-4`. Ya no lleva `flex-wrap`.
- Logo: el mismo `Link` a `/` con la misma `Image`. El `span` del nombre pasa a `font-display font-bold uppercase tracking-[0.16em] text-[0.95rem] md:text-base text-primary` y deja de usar `eyebrow`.
- Menú de escritorio: `<nav aria-label="Principal" className="hidden md:flex items-center gap-8">`, con un `Link` por cada ítem de `NAV_PRINCIPAL` y clases `font-display font-bold uppercase tracking-[0.16em] text-sm text-foreground hover:text-primary transition-colors`.
- Después del `nav`, renderizar `<MenuMovil items={NAV_PRINCIPAL} />`.

### 5.4 `src/components/layout/menu-movil.tsx` (nuevo, `"use client"`)

```ts
export function MenuMovil({
  items,
}: {
  items: ReadonlyArray<{ href: string; label: string }>;
})
```

- Estado `abierto` con `useState(false)`.
- **Botón:**
  - `type="button"`.
  - Clases: `md:hidden inline-flex h-11 w-11 items-center justify-center text-primary`.
  - Atributos: `aria-expanded={abierto}`, `aria-controls="menu-movil"`, `aria-label={abierto ? "Cerrar menú" : "Abrir menú"}`.
  - Icono: `<X className="size-6" aria-hidden="true" />` si está abierto y `<Menu className="size-6" aria-hidden="true" />` si está cerrado.
  - Al hacer clic alterna `abierto`.
- **Panel** (sólo si `abierto`):
  - `<nav id="menu-movil" aria-label="Principal" className="md:hidden absolute inset-x-0 top-full z-40 border-b border-border bg-background shadow-lg">`.
  - Adentro va una `<ul>`. Cada ítem es un `<li>` con un `Link` de clases `block border-t border-border px-6 py-4 font-display font-bold uppercase tracking-[0.16em] text-base text-foreground hover:text-primary`.
  - Al hacer clic en el `Link`, el panel se cierra (`setAbierto(false)`).
- **Cierre con Escape:** un `useEffect` que, mientras `abierto` sea `true`, escucha `keydown` en `document` y con la tecla `"Escape"` cierra el panel. Limpia el listener al desmontar o al cerrar.
- **Cierre al navegar:** cerrar cuando cambie `usePathname()` (de `next/navigation`), con un `useEffect` que dependa del pathname.
- No bloquear el scroll del body. Sin animaciones.

### 5.5 `src/components/breadcrumbs.tsx`

Tiene que dejar de parecer un menú. Misma firma y misma lógica (último ítem sin link y con `aria-current="page"`; `PendienteTexto` igual que hoy). Cambia sólo la presentación:

- `<ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.9375rem] leading-snug text-muted-foreground">`. Ya no lleva `eyebrow`: queda en minúscula normal, con la fuente de texto.
- Separador (desde el segundo ítem): `<ChevronRight className="size-4 shrink-0 text-gold-text" aria-hidden="true" />` en lugar del `·`.
- Links intermedios: `underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary transition-colors`.
- Último ítem: `font-semibold text-foreground`.

### 5.6 Dorado para texto y pesos de los títulos (todos los archivos en alcance)

1. Donde un elemento de texto tenga la clase `text-gold`, cambiarla por `text-gold-text`. Esto incluye todos los `eyebrow text-gold` y los números del índice (`font-display text-xl text-gold`) en `material-gratuito/page.tsx` y `[material]/page.tsx`. ! No tocar `bg-gold`, `border-gold`, `border-gold/40` ni `ornament-rule`.
2. Todo `h1`, `h2` y `h3` con `font-display`:
   - Si tiene `font-medium`, se cambia por `font-semibold`.
   - Si no tiene clase de peso, se le agrega `font-semibold`. Pasa en `not-found.tsx` h1, `tematica-card.tsx` h3, `material-card.tsx` h3, `tematicas/[tematica]/page.tsx` h3 (FAQ), `obras/page.tsx` h2 y `formaciones/page.tsx` h2.
   - ! El `h1` del inicio (`page.tsx`, con `uppercase tracking-[0.08em]`) también pasa a `font-semibold`.
3. Footer (`site-footer.tsx`): el `p` «Domus Cordis Iesu» cambia `eyebrow text-primary` por `font-display font-bold uppercase tracking-[0.16em] text-base text-primary`.

### 5.7 Itálicas y tamaños mínimos

Regla: la itálica queda **sólo** en frases y citas. El tamaño mínimo de texto visible es `text-sm`.

**Se quita `italic`** (sin agregar otra cosa salvo lo indicado):
- `site-footer.tsx` línea 11, el `p` de «Familia Cordis Iesu — …».
- `obra-figura.tsx` línea 53, `figcaption`: además `text-xs` pasa a `text-sm`.
- `galeria-obras.tsx` línea 39, `figcaption`: además `text-xs` pasa a `text-sm`.
- `lead-form.tsx` línea 143: además `text-xs` pasa a `text-sm`.
- `material-card.tsx`: el subtítulo (ver 5.8).
- `tematicas/[tematica]/page.tsx` línea 157 («Próximamente.»).
- `tematicas/[tematica]/[material]/page.tsx`: línea 184 («También en:»), línea 202 (subtítulo, ver 5.9) y línea 271 («Después del pago…»).
- `material-gratuito/page.tsx`: líneas 84, 123 y 160.

**Se deja `italic`** (son frases): `page.tsx` 80 y 259 · `tematicas/[tematica]/page.tsx` 134 · `material-gratuito/page.tsx` 105 y 216.

**Además:** `site-footer.tsx` línea 84, `text-xs` pasa a `text-sm`.

### 5.8 `src/components/material-card.tsx`: jerarquía del precio

Orden nuevo dentro del `Link`: imagen (sin cambios) → título → precio → subtítulo.

- `h3`: `mt-4 font-display text-2xl font-semibold leading-snug text-primary group-hover:underline underline-offset-4`.
- Precio: `p` con `mt-2 font-display text-xl font-bold text-foreground`. Muestra la misma lógica de contenido que hoy («Gratuito» / `PendienteTexto` / `formatearPrecio`).
- Subtítulo: `p` con `mt-2 text-base text-muted-foreground`, sin itálica.
- Se elimina el `p` del precio que hoy va antes del título.

### 5.9 `src/app/tematicas/[tematica]/[material]/page.tsx`: jerarquía del precio en la ficha

- El bloque `<p className="mt-6 font-display text-3xl text-primary">…precio…</p>` se **mueve** justo después del `h1` y pasa a `mt-4 font-display text-3xl md:text-4xl font-bold text-foreground`. El contenido es el mismo.
- El subtítulo, que queda después del precio, pasa a `mt-4 text-xl text-muted-foreground`: sin `font-display` y sin itálica.
- El resto del orden no cambia: descripción, formato, botones.

### 5.10 `src/components/tematica-card.tsx`

El `p` de la cantidad de materiales queda `mt-5 eyebrow text-gold-text`, por la regla 5.6.1. Nada más.

## 6. Contratos con el código existente

- `Breadcrumbs({ items })` mantiene la firma: lo usan todas las páginas, que no se tocan por esto.
- `SiteHeader` sigue siendo server component y se usa en `layout.tsx` sin cambios de uso.
- `formatearPrecio` y `Material` vienen de `@/data/materiales` (no se modifican).
- Patrón de client component: ver `src/components/lead-form.tsx`.

## 7. Criterios de aceptación y gates

- En el worktree tienen que quedar verdes:
  - `npx tsc --noEmit`
  - `npx eslint src`
  - `npm run gen:pendientes && npm run check:pendientes`
- `grep -rn "text-gold\b" src --include=*.tsx` sólo devuelve usos que no son de texto. Si queda alguno de texto, el gate falla.
- `grep -rn "text-xs" src --include=*.tsx` sólo devuelve `src/components/ui/button.tsx`, que no se toca.
- `git status` muestra sólo archivos de la lista del §4.
- ! No correr `npm run build` ni levantar servidores: el build y las capturas los hace X7.

## 8. Prohibiciones

- No commitear, no pushear, no cambiar de rama, no hacer `git add`.
- No levantar servidores.
- No tocar `~/.claude`, `.claude` ni `SKILL.md`.
- No agregar dependencias. No escribir pruebas.
- No refactorizar nada que no esté nombrado en este spec.

## 9. Ambigüedad

Si algo no está en este spec, o una línea citada no coincide con el código, **PARÁ y reportalo**. No improvises.


---

## Anexo — corrección aplicada

**Objetivo:** que pase `react-hooks/set-state-in-effect` en `src/components/layout/menu-movil.tsx`. X7 elige la opción (b) del reporte.

**Worktree:** `/home/gyb/Dev/domuscordisiesu-worktrees/ui-menu-miga-tipografia`, rama `task/ui-menu-miga-tipografia`. ! No cambiar de rama.

**Alcance:** sólo `src/components/layout/menu-movil.tsx`. ! Ningún otro archivo.

## Pasos

1. Eliminar el `useEffect` que llama a `setAbierto(false)` con dependencia `[pathname]`. El `useEffect` de la tecla Escape queda igual.
2. Debajo de `const pathname = usePathname();` agregar exactamente este código, que es el patrón de React "ajustar estado cuando cambia un valor":
   ```ts
   const [pathAnterior, setPathAnterior] = useState(pathname);
   if (pathname !== pathAnterior) {
     setPathAnterior(pathname);
     setAbierto(false);
   }
   ```
3. No cambiar nada más.

## Gates

- `npx eslint src`: verde.
- `npm run check:pendientes`: verde.
- ! No correr `tsc` (lo hace X7), ni el build, ni servidores.

## Prohibiciones

- No commit ni `git add`.
- No tocar otros archivos.

## Ambigüedad

Si algo no coincide con el código, PARÁ y reportalo.
