import { MATERIALES } from "@/data/materiales";
import { ORGANIZACION } from "@/data/organizacion";
import { TEMATICAS } from "@/data/tematicas";
import { esPendiente } from "@/lib/pendiente";
import { absoluteUrl } from "@/lib/site";

export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${ORGANIZACION.nombre}`,
    "",
    `> ${ORGANIZACION.descripcion}`,
    "",
    "## Temáticas",
    "",
  ];

  for (const tematica of TEMATICAS) {
    const url = absoluteUrl(`/tematicas/${tematica.slug}`);
    if (esPendiente(tematica.bajada)) {
      lines.push(`- [${tematica.nombre}](${url})`);
    } else {
      lines.push(`- [${tematica.nombre}](${url}): ${tematica.bajada}`);
    }
  }

  lines.push("", "## Materiales", "");

  for (const material of MATERIALES) {
    const url = absoluteUrl(`/tematicas/${material.tematica}/${material.slug}`);
    lines.push(
      `- [${material.titulo}](${url})${material.gratuito ? ": Gratuito" : ""}`
    );
  }

  lines.push(
    "",
    "## Páginas",
    "",
    `- [Formaciones](${absoluteUrl("/formaciones")})`,
    `- [Biblioteca](${absoluteUrl("/biblioteca")})`,
    `- [Tienda](${absoluteUrl("/tienda")})`,
    `- [Material gratuito](${absoluteUrl("/material-gratuito")})`,
    `- [Obras de arte](${absoluteUrl("/obras")})`,
    ""
  );

  return lines.join("\n");
}
