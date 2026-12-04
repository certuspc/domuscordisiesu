import { SITE_URL } from "@/lib/site";

export const ORGANIZACION = {
  nombre: "Domus Cordis Iesu",
  nombreAlternativo: ["Familia Cordis Iesu"],
  lema: "El Corazón de Jesús, nuestro hogar.",
  descripcion:
    "Un espacio de formación católica para las familias que desean educar en la verdad, cultivar la virtud y transmitir a sus hijos la riqueza de la tradición cristiana.",
  logo: "/marca/sagrado-corazon.jpg",
  sameAs: [] as string[],
} as const;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// [PENDIENTE: global · link de Instagram para sameAs (Facebook no por ahora)]

export const IDENTIDAD = {
  principio: "Lo bueno, lo bello y lo verdadero",
  proposito:
    "Domus Cordis Iesu no es simplemente una tienda de materiales: es un espacio de formación integral para las familias, inspirado en la tradición de la Iglesia y en los principios de la educación clásica.",
  doctrina:
    "Nuestra identidad doctrinal se fundamenta en la Sagrada Escritura, la Tradición y el Magisterio de la Iglesia, con especial atención al Catecismo de San Pío X y a los Padres y Doctores de la Iglesia.",
} as const;
