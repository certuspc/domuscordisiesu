import type { Lead } from "@/lib/lead";
import type { ResultadoServicio } from "@/lib/resend";

export async function altaSuscriptor(lead: Lead): Promise<ResultadoServicio> {
  const token = process.env.SENDER_API_TOKEN;
  const grupo = process.env.SENDER_GROUP_ID;
  if (!token || !grupo) {
    return {
      servicio: "sender",
      estado: "omitido",
      detalle: "SENDER_API_TOKEN o SENDER_GROUP_ID sin configurar",
    };
  }

  try {
    const res = await fetch("https://api.sender.net/v2/subscribers", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        email: lead.email,
        firstname: lead.nombre,
        groups: [grupo],
        trigger_automation: true,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return { servicio: "sender", estado: "ok" };
    const cuerpo = (await res.text()).slice(0, 300);
    return {
      servicio: "sender",
      estado: "error",
      detalle: `HTTP ${res.status}: ${cuerpo}`,
    };
  } catch (err) {
    return {
      servicio: "sender",
      estado: "error",
      detalle: err instanceof Error ? err.message : String(err),
    };
  }
}
