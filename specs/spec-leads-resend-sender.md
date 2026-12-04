# Spec — lane `leads-resend-sender` (Domus Cordis Iesu)

## 1. Objetivo

Conectar el formulario del material gratuito con Resend (mail de confirmación con el link de descarga) y con Sender (alta del contacto en un grupo para nurturing), mediante una ruta `POST /api/lead`. Decisión de Gabriel (2026-12-03): "Vamos a utilizar Resend para mandar mails de confirmación. Y vamos a usar Sender para lead nurturing."

## 2. Stack

Next.js 16.5.0 (App Router), React 19.2, TypeScript estricto, Tailwind 4. ! Este Next.js no es el que conocés: antes de escribir la ruta leé `node_modules/next/dist/docs/app/getting-started/route-handlers.md` y, en `node_modules/next/dist/docs/app/api-reference/file-conventions/`, el de route segment config. ! Prohibido agregar dependencias (no hay SDK de Resend ni de Sender ni zod: se usa `fetch` nativo y validación a mano). Comillas dobles y punto y coma.

## 3. Directorio y rama

- Worktree: `/home/gyb/Dev/domuscordisiesu-worktrees/leads-resend-sender`
- Rama: `task/leads-resend-sender` (sale de `task/base-migracion`, ya creada; ! no cambiar de rama).
- Spec de la lane anterior (contexto, reglas de pendientes §5.1, estilo): `/tmp/claude-1000/s/935110086197/scratchpad/spec-base-migracion.md`.

## 4. Archivos en alcance

**A crear:**
- `src/lib/lead.ts`
- `src/lib/resend.ts`
- `src/lib/sender.ts`
- `src/lib/rate-limit.ts`
- `src/app/api/lead/route.ts`

**A modificar:**
- `src/components/lead-form.tsx`
- `.env.example`
- `PENDIENTES.md` (sólo regenerado con `npm run gen:pendientes`)

**A NO tocar:** todo lo demás (en particular `package.json`, `package-lock.json`, las páginas, los datos y los componentes no listados).

## 5. Contratos verificados de las APIs (documentación oficial, 2026-12-03)

**Resend** — `POST https://api.resend.com/emails`
- Headers: `Authorization: Bearer <RESEND_API_KEY>`, `Content-Type: application/json`, **`User-Agent` obligatorio** (sin él responde 403), `Idempotency-Key` opcional (≤ 256 caracteres, válida 24 h; misma clave con otro body ⇒ 409).
- Body: `from` (admite `Nombre <mail@dominio>`), `to` (string o array), `subject`, `html`, `text`.
- Éxito: `200` con `{ "id": "…" }`. Errores: 400/401/403/422/429/5xx.
- Sin dominio verificado: `from` sólo puede ser `onboarding@resend.dev` y el destinatario sólo el mail de la cuenta de Resend.

**Sender** — `POST https://api.sender.net/v2/subscribers`
- Headers: `Authorization: Bearer <SENDER_API_TOKEN>`, `Content-Type: application/json`, `Accept: application/json`.
- Body: `email` (obligatorio), `firstname`, `groups` (array de ids de grupo), `trigger_automation` (boolean).
- Éxito: 2xx (`200` o `201`) con `{ "success": true, "data": { … } }`. Errores: 400 `{success:false,message}`, 401, 422 `{message, errors}`, 429.
- ! No está documentado qué pasa si el suscriptor ya existe. Se trata como cualquier respuesta no-2xx: se registra en el log como error y no rompe la respuesta al usuario (ver §6.5).

## 6. Implementación

### 6.1 `src/lib/lead.ts` (sin imports de servidor: lo usan el cliente y la ruta)

```ts
export const ORIGENES_LEAD = ["material-gratuito"] as const;
export type OrigenLead = (typeof ORIGENES_LEAD)[number];
export type Lead = { nombre: string; email: string; origen: OrigenLead };
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export type ResultadoValidacion = { ok: true; lead: Lead } | { ok: false; error: string };
export function validarLead(input: unknown): ResultadoValidacion;
```
Reglas de `validarLead`, en este orden (mismos mensajes que hoy usa el formulario):
1. Si `input` no es un objeto no nulo ⇒ `{ ok: false, error: "Solicitud inválida" }`.
2. `nombre` = `String(input.nombre ?? "").trim()`; vacío o > 100 ⇒ `"Ingresá tu nombre"`.
3. `email` = `String(input.email ?? "").trim().toLowerCase()`; > 255 o no cumple `EMAIL_RE` ⇒ `"Ingresá un correo válido"`.
4. `origen` no está en `ORIGENES_LEAD` ⇒ `"Solicitud inválida"`.

### 6.2 `src/lib/resend.ts` (servidor)

```ts
export type ResultadoServicio = { servicio: "resend" | "sender"; estado: "ok" | "omitido" | "error"; detalle?: string };
export async function enviarConfirmacionMaterial(lead: Lead): Promise<ResultadoServicio>;
```
(`ResultadoServicio` se exporta desde `resend.ts` y `sender.ts` lo importa de ahí.)
- Sin `process.env.RESEND_API_KEY` ⇒ `{ servicio: "resend", estado: "omitido", detalle: "RESEND_API_KEY sin configurar" }` sin llamar a nada.
- `from` = `process.env.RESEND_FROM || "Domus Cordis Iesu <onboarding@resend.dev>"`.
- `Idempotency-Key` = `lead-${lead.origen}-${sha256hex(lead.email).slice(0, 32)}-${YYYY-MM-DD (UTC)}` usando `createHash` de `node:crypto`.
- `User-Agent: domus-cordis-iesu-web/0.1`.
- `subject`: `"La formación de nuestras familias — tu material"`.
- Link de descarga: `absoluteUrl("/descargas/el-corazon-de-jesus-nuestro-hogar.pdf")` (de `@/lib/site`).
- `text` (literal, con saltos de línea):
  ```
  ¡Gracias, {nombre}! Recibimos tu pedido.

  Ya podés descargar el material "La formación de nuestras familias":
  {link}

  Corazón Sacratísimo de Jesús, reinad en nuestras familias.

  Domus Cordis Iesu — El Corazón de Jesús, nuestro hogar.
  ```
- `html`: mismo contenido, tabla de 560 px centrada, estilos inline, fondo `#f8f4ec`, texto `#3d2b24`, títulos en `Georgia, serif` color `#6b1f27`, botón "Descargar el PDF" con fondo `#6b1f27`, texto `#f8f4ec`, sin bordes redondeados, padding `14px 28px`, letras en mayúscula con `letter-spacing: 0.2em`, línea dorada `#b8955a` de 1 px y 64 px de ancho sobre el cierre. ! `nombre` se escapa (`& < > " '`) antes de insertarlo en el HTML. Sin imágenes.
- Respuesta 2xx ⇒ `estado: "ok"`. No-2xx ⇒ `estado: "error"`, `detalle` = `` `HTTP ${status}: ${texto del body, máx. 300 caracteres}` ``. Excepción de red ⇒ `estado: "error"`, `detalle` = mensaje. Timeout de 10 s con `AbortSignal.timeout(10_000)`.

### 6.3 `src/lib/sender.ts` (servidor)

```ts
export async function altaSuscriptor(lead: Lead): Promise<ResultadoServicio>;
```
- Sin `SENDER_API_TOKEN` o sin `SENDER_GROUP_ID` ⇒ `{ servicio: "sender", estado: "omitido", detalle: "SENDER_API_TOKEN o SENDER_GROUP_ID sin configurar" }`.
- Body: `{ email: lead.email, firstname: lead.nombre, groups: [SENDER_GROUP_ID], trigger_automation: true }`.
- Mismo manejo de respuesta, errores y timeout que §6.2.

### 6.4 `src/lib/rate-limit.ts`

```ts
export function superaLimite(clave: string, max = 5, ventanaMs = 10 * 60 * 1000): boolean;
```
Ventana fija en memoria (`Map<string, { inicio: number; cuenta: number }>`): si la ventana venció, reinicia; incrementa; devuelve `true` si `cuenta > max`. Limpieza: si el `Map` supera 5.000 claves, borrar las vencidas. Comentario de una línea: el límite es por instancia (suficiente para un solo servidor en Coolify).

### 6.5 `src/app/api/lead/route.ts`

- `export const runtime = "nodejs"; export const dynamic = "force-dynamic";` (verificá en los docs que sigan vigentes en Next 16.5; si alguno no existe, no lo pongas y reportalo).
- Sólo `POST`. (Un `GET` queda con el 405 por defecto de Next.)
- Flujo:
  1. IP = primer valor de `x-forwarded-for` (recortado) o `x-real-ip` o `"local"`. Si `superaLimite(ip)` ⇒ `429` `{ ok: false, error: "Demasiados intentos. Probá de nuevo en unos minutos." }`.
  2. `await request.json()` en try/catch; si falla ⇒ `400` `{ ok: false, error: "Solicitud inválida" }`.
  3. Honeypot: si el body trae `sitio` como string no vacío ⇒ `200` `{ ok: true }` sin llamar a ningún servicio (y `console.warn("[lead] honeypot")`).
  4. `validarLead(body)`; si falla ⇒ `400` `{ ok: false, error }`.
  5. `const resultados = await Promise.all([enviarConfirmacionMaterial(lead), altaSuscriptor(lead)])`.
  6. Log por resultado: `console.info` para `ok`/`omitido`, `console.error` para `error`, con formato `[lead] <servicio> <estado> <email enmascarado> <detalle>`. Email enmascarado: primera letra + `***@` + dominio. ! Nunca loguear el email completo ni el nombre.
  7. Respuesta: si todos los resultados con estado distinto de `omitido` son `error` y hay al menos uno ⇒ `502` `{ ok: false, error: "No pudimos registrar tu pedido. Probá de nuevo en unos minutos." }`. En cualquier otro caso ⇒ `200` `{ ok: true }`.

### 6.6 `src/components/lead-form.tsx`

- Usar `validarLead` de `@/lib/lead` en lugar de la validación propia (mismos mensajes; borrar `EMAIL_RE` local).
- Agregar honeypot: `<div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden"><label>Sitio web<input name="sitio" type="text" tabIndex={-1} autoComplete="off" /></label></div>` dentro del `<form>` (el form pasa a tener `className="relative …"` además de sus clases actuales).
- El body enviado pasa a ser `{ nombre, email, origen, sitio }` (`sitio` = valor del campo, normalmente vacío).
- Si la respuesta no es `ok`, intentar leer `{ error }` del JSON y mostrarlo si es string; si no, el mensaje genérico actual.
- La nota inferior queda igual y se le agrega encima, como comentario JSX, el pendiente literal: `{/* [PENDIENTE: /material-gratuito · cambiar la nota del formulario cuando el envío por correo esté activo (dominio verificado en Resend)] */}`.
- `origen` sigue llegando por prop; tipar la prop como `OrigenLead`.

### 6.7 `.env.example`

Agregar al final:
```

# Resend (mail de confirmación). Sin dominio verificado sólo envía desde onboarding@resend.dev al mail de la cuenta.
# [PENDIENTE: .env · RESEND_API_KEY de la cuenta de Resend]
RESEND_API_KEY=
# [PENDIENTE: .env · remitente con dominio propio verificado, ej. Domus Cordis Iesu <hola@dominio>]
RESEND_FROM=

# Sender (lead nurturing). El id del grupo sale de GET https://api.sender.net/v2/groups
# [PENDIENTE: .env · SENDER_API_TOKEN de la cuenta de Sender]
SENDER_API_TOKEN=
# [PENDIENTE: .env · SENDER_GROUP_ID del grupo de nurturing]
SENDER_GROUP_ID=
```

## 7. Criterios de aceptación

1. `npm run build` sin errores; `/api/lead` aparece como ruta dinámica (`ƒ`).
2. Con las 4 variables de §6.7 vacías, el formulario completo termina en el estado "¡Gracias! Recibimos tu pedido." (los dos servicios quedan `omitido` ⇒ 200).
3. Smoke con `npm run start` (puerto 3101), en este orden:
   - `POST /api/lead` válido ⇒ 200 `{"ok":true}`
   - email inválido ⇒ 400 con `"Ingresá un correo válido"`
   - nombre vacío ⇒ 400 con `"Ingresá tu nombre"`
   - `origen` desconocido ⇒ 400
   - body no JSON ⇒ 400
   - honeypot `sitio:"x"` ⇒ 200
   - `GET /api/lead` ⇒ 405
   - repetir POST válidos desde la misma IP hasta superar 5 en la ventana ⇒ el siguiente da 429
   - En el log del servidor no aparece ningún email completo.
4. Ningún secreto en el código ni en `.env.example`.
5. `PENDIENTES.md` al día.

## 8. Gates

```
npm run gen:pendientes
npx tsc --noEmit        # si faltan los tipos globales PageProps/LayoutProps, correr antes `npx next typegen`
npm run lint
npm run check:pendientes
npm run build
```
+ smoke del criterio 3 (levantar `npm run start` en background y detener SÓLO ese proceso al final).

## 9. Prohibiciones

- ! No commitear, no `git add`, no cambiar de rama, no stash/reset/clean.
- ! No agregar dependencias. No tocar archivos fuera de §4. No tocar `~/.claude` ni `.claude`.
- ! No escribir pruebas automáticas. No refactorizar lo no nombrado.
- ! No poner valores reales en variables de entorno ni crear `.env.local`.

## 10. Ambigüedad

Si algo no está en el spec o no se puede cumplir tal como está, resolvelo de la forma más fiel al spec y reportalo explícitamente como desvío.

## 11. Reporte

Archivos creados/modificados, salida de cada gate, resultado de cada paso del smoke (código + body) y desvíos.
