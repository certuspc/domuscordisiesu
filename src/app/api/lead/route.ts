import { validarLead } from "@/lib/lead";
import { superaLimite } from "@/lib/rate-limit";
import { enviarConfirmacionMaterial } from "@/lib/resend";
import { altaSuscriptor } from "@/lib/sender";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function enmascarar(email: string): string {
  const [local, dominio = ""] = email.split("@");
  return `${local.charAt(0)}***@${dominio}`;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";
  if (superaLimite(ip)) {
    return Response.json(
      {
        ok: false,
        error: "Demasiados intentos. Probá de nuevo en unos minutos.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Solicitud inválida" },
      { status: 400 }
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>).sitio === "string" &&
    ((body as Record<string, unknown>).sitio as string) !== ""
  ) {
    console.warn("[lead] honeypot");
    return Response.json({ ok: true });
  }

  const validacion = validarLead(body);
  if (!validacion.ok) {
    return Response.json(
      { ok: false, error: validacion.error },
      { status: 400 }
    );
  }
  const lead = validacion.lead;

  const resultados = await Promise.all([
    enviarConfirmacionMaterial(lead),
    altaSuscriptor(lead),
  ]);

  const mascara = enmascarar(lead.email);
  const reEmail = new RegExp(
    lead.email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
    "gi"
  );
  for (const r of resultados) {
    const detalle = (r.detalle ?? "").replace(reEmail, mascara);
    const linea = `[lead] ${r.servicio} ${r.estado} ${mascara} ${detalle}`.trimEnd();
    if (r.estado === "error") console.error(linea);
    else console.info(linea);
  }

  const intentados = resultados.filter((r) => r.estado !== "omitido");
  if (intentados.length > 0 && intentados.every((r) => r.estado === "error")) {
    return Response.json(
      {
        ok: false,
        error: "No pudimos registrar tu pedido. Probá de nuevo en unos minutos.",
      },
      { status: 502 }
    );
  }
  return Response.json({ ok: true });
}
