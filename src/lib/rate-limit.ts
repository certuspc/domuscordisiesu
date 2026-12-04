// El límite es por instancia (suficiente para un solo servidor en Coolify).
const ventanas = new Map<string, { inicio: number; cuenta: number }>();

export function superaLimite(
  clave: string,
  max = 5,
  ventanaMs = 10 * 60 * 1000
): boolean {
  const ahora = Date.now();

  if (ventanas.size > 5000) {
    for (const [k, v] of ventanas) {
      if (ahora - v.inicio >= ventanaMs) ventanas.delete(k);
    }
  }

  let entrada = ventanas.get(clave);
  if (!entrada || ahora - entrada.inicio >= ventanaMs) {
    entrada = { inicio: ahora, cuenta: 0 };
    ventanas.set(clave, entrada);
  }
  entrada.cuenta += 1;
  return entrada.cuenta > max;
}
