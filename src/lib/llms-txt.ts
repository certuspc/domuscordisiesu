import {
  ETIQUETA_TIPO_PRODUCTO,
  PRODUCTOS_CATALOGO,
  formatearPrecio,
  getPrecioProducto,
  urlProducto,
} from "@/data/catalogo";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { ORGANIZACION } from "@/data/organizacion";
import { CATEGORIAS } from "@/data/taxonomia";
import { absoluteUrl } from "@/lib/site";

export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${ORGANIZACION.nombre}`,
    "",
    `> ${ORGANIZACION.descripcion}`,
    "",
    "## Categorías de Biblioteca",
    "",
  ];

  for (const cat of CATEGORIAS) {
    const url = absoluteUrl(`/biblioteca/${cat.slug}`);
    lines.push(`- [${cat.nombre}](${url}): ${cat.bajada}`);
  }

  lines.push("", "## Colecciones y Temporadas", "");

  for (const col of COLECCIONES_TEMATICAS) {
    lines.push(
      `- [${col.titulo}](${absoluteUrl(`/colecciones/${col.slug}`)}): ${col.bajada}`
    );
  }

  lines.push("", "## Catálogo de Productos", "");

  for (const producto of PRODUCTOS_CATALOGO) {
    const url = absoluteUrl(urlProducto(producto));
    const precio = getPrecioProducto(producto);
    const etiquetaPrecio = producto.gratuito
      ? "Gratuito"
      : precio
        ? formatearPrecio(precio)
        : "";
    lines.push(
      `- [${producto.titulo}](${url}) (${ETIQUETA_TIPO_PRODUCTO[producto.tipo]} · ${etiquetaPrecio})`
    );
  }

  lines.push(
    "",
    "## Páginas",
    "",
    `- [Biblioteca](${absoluteUrl("/biblioteca")})`,
    `- [Colecciones](${absoluteUrl("/colecciones")})`,
    `- [Academia](${absoluteUrl("/academia")})`,
    `- [Ordo Die](${absoluteUrl("/ordo-die")})`,
    `- [Familia y acompañamiento](${absoluteUrl("/acompanamiento")})`,
    `- [Tienda](${absoluteUrl("/tienda")})`,
    `- [Material gratuito](${absoluteUrl("/material-gratuito")})`,
    `- [Nosotros](${absoluteUrl("/nosotros")})`,
    `- [Contacto](${absoluteUrl("/contacto")})`,
    `- [Obras de arte](${absoluteUrl("/obras")})`,
    ""
  );

  return lines.join("\n");
}
