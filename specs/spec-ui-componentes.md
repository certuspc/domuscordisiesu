# Spec — lane `ui-componentes` (Domus Cordis Iesu)

## 1. Objetivo

Hacer el sitio más visual y vivo con componentes gratuitos de Magic UI y React Bits, sin cambiar el estilo clásico del borrador: aparición suave de bloques al hacer scroll, una galería de pinturas en movimiento en la home y la frase de cierre animada palabra por palabra. Decisión de Gabriel (2026-12-03): "Vamos a utilizar Next, JS, Tailwind CSS y componentes de estas páginas… reactbits.dev, magicui.design y shadcn.io (siempre los gratuitos)… La web debe ser muy visual".

Decisión de X7 (registrada en el vault): shadcn.io **no** se usa en esta lane: sus componentes gratuitos exigen cuenta y no declaran licencia de código abierto (sólo licencian lo Pro). Se usan Magic UI (MIT) y React Bits (MIT + Commons Clause: uso comercial permitido, prohibido revender los componentes).

## 2. Stack

Next.js 16.5.0, React 19.2, TypeScript estricto, Tailwind 4 (config en `src/app/globals.css`), shadcn CLI ya configurado (`components.json`, estilo `radix-nova`, alias `@/components`, `@/components/ui`, `@/lib/utils` reexporta `cn` del paquete `cn`). Comillas dobles y punto y coma en el código propio (los archivos que instala el CLI se dejan con su formato).

## 3. Directorio y rama

- Worktree: `/home/gyb/Dev/domuscordisiesu-worktrees/ui-componentes`
- Rama: `task/ui-componentes` (sale de `task/leads-resend-sender`; ! no cambiar de rama).
- Contexto: `/tmp/claude-1000/s/935110086197/scratchpad/spec-base-migracion.md` (estructura, estilo, regla de pendientes §5.1).

## 4. Archivos en alcance

**Instalados por el CLI (§6.1):** `src/components/ui/blur-fade.tsx`, `src/components/ui/marquee.tsx`, el archivo de BlurText que cree el CLI (esperado `src/components/BlurText.tsx` o `src/components/BlurText/BlurText.tsx`; reportá la ruta real), y los cambios que el CLI haga en `src/app/globals.css`, `package.json` y `package-lock.json` (! sólo para agregar `motion`).

**A crear:**
- `src/components/motion-provider.tsx`
- `src/components/galeria-obras.tsx`

**A modificar:**
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/tematicas/[tematica]/page.tsx`
- `src/app/formaciones/page.tsx`
- `src/app/obras/page.tsx`
- `src/app/material-gratuito/page.tsx`
- `src/app/globals.css` (además de lo que agregue el CLI, sólo lo de §6.6)
- `PENDIENTES.md` (sólo regenerado)

**A NO tocar:** todo lo demás. En particular `src/components/ui/button.tsx`, `src/lib/utils.ts`, `components.json`, los datos, `src/lib/*`, `src/app/api/*`, `src/components/lead-form.tsx`.

## 5. Dependencias

! La **única** dependencia nueva permitida es `motion` (la piden Blur Fade y Blur Text). Si el CLI intenta instalar cualquier otra cosa, o sobrescribir un archivo existente, PARÁ y reportalo.

## 6. Implementación

### 6.1 Instalación (en este orden, desde el worktree)

```
npx shadcn@latest add https://magicui.design/r/blur-fade.json https://magicui.design/r/marquee.json --yes
npx shadcn@latest add https://reactbits.dev/r/BlurText-TS-TW --yes
```
Sin `--overwrite`. Después, `git status --short` y `git diff package.json` para confirmar que sólo se agregó `motion` y los archivos esperados. Si el CLI no agregó a `globals.css` los keyframes del marquee, agregalos a mano (ver §6.6).

### 6.2 `src/components/motion-provider.tsx`

```tsx
"use client";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```
En `src/app/layout.tsx`: envolver el contenido de `<main className="flex-1">` con `<MotionProvider>` (sólo `{children}` queda adentro; header, footer, SiteGraph y WhatsApp quedan afuera).

### 6.3 Aparición al hacer scroll (Blur Fade)

Usar `BlurFade` con `inView`, `direction="up"`, `offset={12}`, `duration={0.6}`, `blur="4px"`. ! Nunca en el hero ni en el primer bloque visible de ninguna página (no tiene que demorar el LCP).

- `/` (`src/app/page.tsx`): cada `TematicaCard` envuelta en `BlurFade` con `delay={0.08 * índice}`; el contenido de texto de la banda "Material gratuito" (la columna derecha) y el de la sección "Formaciones" (columna de texto) envueltos en un `BlurFade` cada uno.
- `/tematicas/[tematica]`: cada `MaterialCard` envuelta con `delay={0.08 * índice}`.
- `/formaciones`: cada tarjeta de formación con `delay={0.08 * índice}`.
- `/obras`: cada `article` de la grilla con `delay={0.05 * (índice % 3)}`.

### 6.4 Galería de obras en la home (Marquee)

`src/components/galeria-obras.tsx` (Server Component):
```tsx
export function GaleriaObras()
```
- Sección `<section className="border-y border-border bg-parchment py-16 md:py-20" aria-labelledby="galeria-titulo">`.
- Encabezado centrado: `<p className="eyebrow text-gold">Galería</p>` y `<h2 id="galeria-titulo" className="mt-4 font-display font-medium text-primary text-3xl md:text-4xl">Obras de arte</h2>`.
- `Marquee` con `pauseOnHover`, `aria-hidden="true"`, `className="mt-10 [--duration:80s] [--gap:2rem]"`, `repeat={2}`. Adentro, un ítem por cada obra de `OBRAS` (en su orden): `<figure className="marco-obra shrink-0">` con `next/image` `src={obra.src}`, `alt=""`, `height={256}`, `width={Math.round(256 * obra.ancho / obra.alto)}`, `sizes` = el ancho calculado en px (ej. `"341px"`), `className="h-64 w-auto border border-gold/40"`; y `<figcaption className="mt-2 text-center text-xs italic text-muted-foreground">{obra.titulo}, {obra.autor}</figcaption>`.
- Debajo, centrado: link `next/link` a `/obras` con clase `eyebrow text-primary hover:underline underline-offset-4` y texto `Ver todas las obras`.
- En la home, insertar `<GaleriaObras />` entre la sección de temáticas y la banda "Material gratuito". Como la galería ya es banda parchment, la banda "Material gratuito" pasa a fondo `bg-background` (quitar `bg-parchment` y dejar `border-b border-border`) para que no queden dos bandas parchment seguidas.

### 6.5 Frase de cierre animada (Blur Text)

En `src/app/page.tsx` y `src/app/material-gratuito/page.tsx`, el `<p>` de la frase "Que en cada hogar se cultive lo bueno, se contemple lo bello, se busque la verdad y se viva conforme a la voluntad de Dios." se reemplaza por:
```tsx
<BlurText
  text="Que en cada hogar se cultive lo bueno, se contemple lo bello, se busque la verdad y se viva conforme a la voluntad de Dios."
  animateBy="words"
  direction="top"
  delay={60}
  distance={12}
  blur={6}
  className="mx-auto mt-8 max-w-2xl justify-center font-display text-3xl md:text-4xl italic leading-snug text-foreground"
/>
```
(El texto es literal, igual al actual.)

### 6.6 `globals.css`

- Si el CLI no lo hizo: en `@theme inline`, `--animate-marquee: marquee var(--duration) infinite linear;` y `--animate-marquee-vertical: marquee-vertical var(--duration) linear infinite;`, y los `@keyframes marquee` (`from { transform: translateX(0) } to { transform: translateX(calc(-100% - var(--gap))) }`) y `marquee-vertical` (lo mismo con `translateY`).
- Agregar al final:
```css
@media (prefers-reduced-motion: reduce) {
  .animate-marquee,
  .animate-marquee-vertical {
    animation: none;
  }
}
```

## 7. Criterios de aceptación

1. Gates verdes (§8); `package.json` sólo suma `motion` a `dependencies`.
2. Con JavaScript activo, al hacer scroll las tarjetas aparecen con un fundido suave; el hero de cada página se ve de inmediato.
3. La galería de la home se desplaza sola, se pausa al pasar el mouse y muestra las 8 pinturas con su crédito; "Ver todas las obras" lleva a `/obras`.
4. La frase de cierre aparece palabra por palabra al entrar en pantalla y el texto completo está en el HTML (lectores de pantalla y buscadores).
5. Con `prefers-reduced-motion: reduce`, no hay animaciones de movimiento.
6. No cambia ningún texto, dato, color ni tipografía existente.

## 8. Gates

```
npm run gen:pendientes
npx tsc --noEmit        # si faltan PageProps/LayoutProps: npx next typegen
npm run lint
npm run check:pendientes
npm run build
```
Smoke: `npm run start` (3101; si está ocupado, `npx next start -p 3102`), `curl` 200 de `/`, `/tematicas/educacion-clasica`, `/formaciones`, `/obras`, `/material-gratuito`, y que el HTML de `/` contenga el texto completo de la frase de cierre y `Ver todas las obras`. Detener SÓLO ese proceso al final.

## 9. Prohibiciones

- ! No commitear, no `git add`, no cambiar de rama, no stash/reset/clean.
- ! Ninguna dependencia nueva fuera de `motion`. No `--overwrite`.
- ! No tocar archivos fuera de §4. No tocar `~/.claude` ni `.claude`.
- ! No cambiar copy ni inventar textos (los únicos textos nuevos son "Galería", "Obras de arte" y "Ver todas las obras").
- ! No escribir pruebas. No refactorizar lo no nombrado.

## 10. Ambigüedad

Si algo no se puede cumplir tal como está (por ejemplo, el CLI instala en otra ruta o cambia la API de un componente), resolvelo de la forma más fiel al spec y reportalo como desvío. Si el CLI quiere instalar otra dependencia o sobrescribir archivos, PARÁ.

## 11. Reporte

Rutas reales de los archivos instalados, diff de `package.json`, archivos modificados, salida de cada gate, resultado del smoke y desvíos.
