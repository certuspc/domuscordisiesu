export const WHATSAPP_MENSAJE_DEFECTO =
  "Hola, quiero hacer una consulta sobre Domus Cordis Iesu.";

export function whatsappHref(
  mensaje: string = WHATSAPP_MENSAJE_DEFECTO
): string | null {
  const numero = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    ""
  );
  if (!numero) return null;
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
