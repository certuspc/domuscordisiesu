import { SITE_URL } from "@/lib/site";

export const ORGANIZACION = {
  nombre: "Domus Cordis Iesu",
  nombreAlternativo: ["Familia Cordis Iesu"],
  lema: "El Corazón de Jesús, nuestro hogar.",
  descripcion: "Formación católica para la familia.",
  logo: "/marca/sagrado-corazon.jpg",
  sameAs: [] as string[],
} as const;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// [PENDIENTE: global · redes sociales para sameAs]
