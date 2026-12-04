# Spec — lane `contenido-kit-pesebre` (Domus Cordis Iesu)

## 1. Objetivo

Agregar al catálogo el material pago «Kit 3D - Pesebre Familiar: Para armar en familia», de la línea «Navidad con Jesús» (decisión de Gabriel, 2026-12-04).

## 2. Stack

Next.js 16.5.0 (App Router), React 19.2, TypeScript estricto, Tailwind 4. Datos tipados en `src/data/*.ts`: las páginas, el sitemap, el JSON-LD y `llms.txt` se generan de `MATERIALES`, así que **no hay que tocar ninguna página**. Comillas dobles y punto y coma. ! Prohibido agregar dependencias.

Regla de pendientes: todo dato faltante es el literal `"[PENDIENTE: <ruta> · <qué falta>]"` (en un dato o en un comentario); `npm run gen:pendientes` regenera `PENDIENTES.md`.

## 3. Directorio y rama

- Worktree: `/home/gyb/Dev/domuscordisiesu-worktrees/contenido-kit-pesebre` · rama `task/contenido-kit-pesebre`. ! No cambiar de rama.
- Ya preparado por X7 (no tocar): `public/materiales/kit-3d-pesebre-familiar.jpg` (1200×1200 px).

## 4. Archivos en alcance

- **A modificar:** `src/data/materiales.ts` · `PENDIENTES.md` (sólo regenerado con `npm run gen:pendientes`).
- **A NO tocar:** todo lo demás.

## 5. Implementación

! Los textos de este spec son **literales**: copiarlos exactos (tildes, comillas «», guiones). No reescribir.

En `src/data/materiales.ts`, dentro del array `MATERIALES`, agregar este objeto **inmediatamente después** del objeto con `slug: "navidad-con-jesus"` (último elemento actual), sin modificar ningún otro objeto ni función:

```ts
  {
    slug: "kit-3d-pesebre-familiar",
    tematica: "tradicion-y-cultura-catolica",
    tematicasSecundarias: [],
    titulo: "Kit 3D - Pesebre Familiar: Para armar en familia",
    subtitulo:
      "Navidad con Jesús · Kit tradicional de Navidad para recortar, armar y decorar el hogar.",
    descripcion:
      "Un material para vivir juntos la espera del Nacimiento de Jesús: papá, mamá y hermanos recortan, arman y decoran el hogar mientras acompañan a la Virgen María en los últimos días de su dulce espera. Que cada figura y cada adorno sea una oración de bienvenida para el Niño Dios.",
    formato: "PDF",
    paginas: 21,
    indice: [
      "Carta a la familia y materiales necesarios",
      "Nuestro pesebre: figuras para recortar y armar",
      "Guirnalda navideña del pesebre",
      "Letras «Feliz Navidad» para colgar",
      "Pesebre de mesa plegable",
      "Ángeles para armar",
      "Estampas y lemas: IHS, Christus natus est, Pax huic domui",
      "Adornos navideños para el árbol",
      "Pesebre tridimensional pop-up",
    ],
    paraQuien:
      "Para familias con niños que quieren preparar juntos la casa y el corazón para recibir al Niño Jesús. Se imprime en casa en hojas A4 y se arma con tijeras, pegamento, cinta adhesiva, cartulina e hilo.",
    gratuito: false,
    // [PENDIENTE: /tematicas/tradicion-y-cultura-catolica/kit-3d-pesebre-familiar · precio de ejemplo (UYU 1.590): confirmar]
    precio: { monto: 1590, moneda: "UYU" },
    linkPago:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/kit-3d-pesebre-familiar · link de pago de Mercado Pago]",
    archivo: null,
    portada: {
      src: "/materiales/kit-3d-pesebre-familiar.jpg",
      ancho: 1200,
      alto: 1200,
      alt: "Portada del Kit 3D - Pesebre Familiar: la Sagrada Familia en el pesebre, con el buey, el burro y un cordero",
    },
    obraId: null,
  },
```

Después correr `npm run gen:pendientes` para regenerar `PENDIENTES.md`.

## 6. Contratos

- Tipo `Material` del mismo archivo (no cambiarlo). Patrón a imitar: los objetos existentes de `MATERIALES` (por ejemplo `los-cuatro-temperamentos` para el comentario `[PENDIENTE]` del precio y `el-corazon-de-jesus-nuestro-hogar` para `portada`).

## 7. Criterios de aceptación y gates

- `git diff --stat` muestra sólo `src/data/materiales.ts` y `PENDIENTES.md`.
- Gates verdes (en el worktree): `npx tsc --noEmit` · `npx eslint src/data/materiales.ts` · `npm run check:pendientes`.
- ! No correr `npm run build` ni levantar servidores: lo hace X7.

## 8. Prohibiciones

No commitear, no pushear, no cambiar de rama, no `git add`, no levantar servidores, no tocar `~/.claude`, `.claude`, `SKILL.md`, `.env*`, `package*.json`, `public/**`. No escribir pruebas. No refactorizar nada fuera de lo nombrado.

## 9. Ambigüedad

Si algo no está en este spec o no coincide con el código, **PARÁ y reportalo**; no improvises.
