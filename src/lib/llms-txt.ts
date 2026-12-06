import { ARTICULOS_BLOG } from "@/data/blog";
import {
  ETIQUETA_TIPO_PRODUCTO,
  PRODUCTOS_CATALOGO,
  formatearPrecio,
  getPrecioProducto,
  urlProducto,
} from "@/data/catalogo";
import { COLECCIONES_TEMATICAS } from "@/data/colecciones";
import { LIBROS_RECOMENDADOS } from "@/data/libros";
import { ORGANIZACION } from "@/data/organizacion";
import { CATEGORIAS } from "@/data/taxonomia";
import { absoluteUrl } from "@/lib/site";

export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${ORGANIZACION.nombre}`,
    "",
    `> ${ORGANIZACION.descripcion}`,
    "",
    "## Contenidos por Categoría",
    "",
  ];

  for (const cat of CATEGORIAS) {
    const url = absoluteUrl(`/contenidos/${cat.slug}`);
    lines.push(`- [${cat.nombre}](${url}): ${cat.bajada}`);
  }

  lines.push("", "## Colecciones y Temporadas", "");

  for (const col of COLECCIONES_TEMATICAS) {
    lines.push(
      `- [${col.titulo}](${absoluteUrl(`/colecciones/${col.slug}`)}): ${col.bajada}`
    );
  }

  lines.push("", "## Tienda y Catálogo", "");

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

  lines.push("", "## Libros recomendados", "");

  for (const libro of LIBROS_RECOMENDADOS) {
    lines.push(`- ${libro.titulo} (${libro.autor}) — ${libro.paraQue}`);
  }

  lines.push("", "## Blog", "");

  for (const art of ARTICULOS_BLOG) {
    lines.push(
      `- [${art.titulo}](${absoluteUrl(`/blog/${art.slug}`)}): ${art.resumen}`
    );
  }

  lines.push(
    "",
    "## Páginas",
    "",
    `- [Contenidos](${absoluteUrl("/contenidos")})`,
    `- [Tienda](${absoluteUrl("/tienda")})`,
    `- [Colecciones](${absoluteUrl("/colecciones")})`,
    `- [Libros](${absoluteUrl("/libros")})`,
    `- [Academia](${absoluteUrl("/academia")})`,
    `- [Ordo Die](${absoluteUrl("/ordo-die")})`,
    `- [Acompañamiento](${absoluteUrl("/acompanamiento")})`,
    `- [Blog](${absoluteUrl("/blog")})`,
    `- [Material gratuito](${absoluteUrl("/material-gratuito")})`,
    `- [Nosotros](${absoluteUrl("/nosotros")})`,
    `- [Contacto](${absoluteUrl("/contacto")})`,
    `- [Obras de arte](${absoluteUrl("/obras")})`,
    ""
  );

  return lines.join("\n");
}
