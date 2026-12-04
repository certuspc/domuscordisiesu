export const PENDIENTE_PREFIJO = "[PENDIENTE:";

export function esPendiente(valor: unknown): valor is string {
  return typeof valor === "string" && valor.startsWith(PENDIENTE_PREFIJO);
}
