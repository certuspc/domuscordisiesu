import { createHash } from "node:crypto";
import type { Lead } from "@/lib/lead";
import { absoluteUrl } from "@/lib/site";

export type ResultadoServicio = {
  servicio: "resend" | "sender";
  estado: "ok" | "omitido" | "error";
  detalle?: string;
};

const PDF_PATH = "/descargas/el-corazon-de-jesus-nuestro-hogar.pdf";
const SUBJECT = "El Corazón de Jesús, nuestro hogar — tu material";

function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function armarTexto(nombre: string, link: string): string {
  return [
    `¡Gracias, ${nombre}! Recibimos tu pedido.`,
    "",
    'Ya podés descargar el material "El Corazón de Jesús, nuestro hogar":',
    link,
    "",
    "Corazón Sacratísimo de Jesús, reinad en nuestras familias.",
    "",
    "Domus Cordis Iesu — El Corazón de Jesús, nuestro hogar.",
  ].join("\n");
}

function armarHtml(nombre: string, link: string): string {
  const n = escaparHtml(nombre);
  const l = escaparHtml(link);
  return `<!DOCTYPE html>
<html lang="es">
<body style="margin:0;padding:0;background:#f8f4ec;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f8f4ec;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="560" cellpadding="0" cellspacing="0" style="width:560px;max-width:100%;background:#f8f4ec;color:#3d2b24;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;">
<tr><td style="padding:0 0 16px 0;font-family:Georgia,serif;font-size:26px;color:#6b1f27;">¡Gracias, ${n}! Recibimos tu pedido.</td></tr>
<tr><td style="padding:0 0 24px 0;color:#3d2b24;">Ya podés descargar el material &ldquo;El Corazón de Jesús, nuestro hogar&rdquo;.</td></tr>
<tr><td style="padding:0 0 32px 0;"><a href="${l}" style="display:inline-block;background:#6b1f27;color:#f8f4ec;text-decoration:none;padding:14px 28px;font-size:13px;text-transform:uppercase;letter-spacing:0.2em;">Descargar el PDF</a></td></tr>
<tr><td style="padding:0 0 16px 0;"><div style="width:64px;height:1px;line-height:1px;font-size:1px;background:#b8955a;">&nbsp;</div></td></tr>
<tr><td style="padding:0 0 8px 0;font-family:Georgia,serif;font-style:italic;color:#6b1f27;">Corazón Sacratísimo de Jesús, reinad en nuestras familias.</td></tr>
<tr><td style="color:#3d2b24;font-size:14px;">Domus Cordis Iesu — El Corazón de Jesús, nuestro hogar.</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export async function enviarConfirmacionMaterial(
  lead: Lead
): Promise<ResultadoServicio> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return {
      servicio: "resend",
      estado: "omitido",
      detalle: "RESEND_API_KEY sin configurar",
    };
  }

  const from =
    process.env.RESEND_FROM || "Domus Cordis Iesu <onboarding@resend.dev>";
  const hash = createHash("sha256").update(lead.email).digest("hex").slice(0, 32);
  const dia = new Date().toISOString().slice(0, 10);
  const link = absoluteUrl(PDF_PATH);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "domus-cordis-iesu-web/0.1",
        "Idempotency-Key": `lead-${lead.origen}-${hash}-${dia}`,
      },
      body: JSON.stringify({
        from,
        to: lead.email,
        subject: SUBJECT,
        html: armarHtml(lead.nombre, link),
        text: armarTexto(lead.nombre, link),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return { servicio: "resend", estado: "ok" };
    const cuerpo = (await res.text()).slice(0, 300);
    return {
      servicio: "resend",
      estado: "error",
      detalle: `HTTP ${res.status}: ${cuerpo}`,
    };
  } catch (err) {
    return {
      servicio: "resend",
      estado: "error",
      detalle: err instanceof Error ? err.message : String(err),
    };
  }
}
