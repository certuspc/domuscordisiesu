export const ORIGENES_LEAD = ["material-gratuito"] as const;
export type OrigenLead = (typeof ORIGENES_LEAD)[number];
export type Lead = { nombre: string; email: string; origen: OrigenLead };
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export type ResultadoValidacion =
  | { ok: true; lead: Lead }
  | { ok: false; error: string };

export function validarLead(input: unknown): ResultadoValidacion {
  if (typeof input !== "object" || input === null) {
    return { ok: false, error: "Solicitud inválida" };
  }
  const datos = input as Record<string, unknown>;

  const nombre = String(datos.nombre ?? "").trim();
  if (!nombre || nombre.length > 100) {
    return { ok: false, error: "Ingresá tu nombre" };
  }

  const email = String(datos.email ?? "").trim().toLowerCase();
  if (email.length > 255 || !EMAIL_RE.test(email)) {
    return { ok: false, error: "Ingresá un correo válido" };
  }

  const origen = datos.origen;
  if (!ORIGENES_LEAD.includes(origen as OrigenLead)) {
    return { ok: false, error: "Solicitud inválida" };
  }

  return { ok: true, lead: { nombre, email, origen: origen as OrigenLead } };
}
