// [PENDIENTE: /tematicas · confirmar las temáticas definitivas, sus nombres y slugs]

export type Faq = { pregunta: string; respuesta: string };

export type Tematica = {
  slug: string;
  nombre: string;
  bajada: string;
  descripcion: string;
  conexionFormaciones: string;
  obraId: string;
  faq: Faq[];
};

export const TEMATICAS: Tematica[] = [
  {
    slug: "formacion-de-la-familia",
    nombre: "Formación de la familia",
    bajada: "[PENDIENTE: /tematicas/formacion-de-la-familia · bajada de una línea]",
    descripcion:
      "[PENDIENTE: /tematicas/formacion-de-la-familia · descripción de la temática]",
    conexionFormaciones:
      "[PENDIENTE: /tematicas/formacion-de-la-familia · texto que conecta la temática con las formaciones]",
    obraId: "sagrada-familia-pajarito",
    faq: [],
  },
  {
    slug: "educacion-clasica",
    nombre: "Educación clásica",
    bajada: "[PENDIENTE: /tematicas/educacion-clasica · bajada de una línea]",
    descripcion:
      "[PENDIENTE: /tematicas/educacion-clasica · descripción de la temática]",
    conexionFormaciones:
      "[PENDIENTE: /tematicas/educacion-clasica · texto que conecta la temática con las formaciones]",
    obraId: "escuela-de-atenas",
    faq: [],
  },
  {
    slug: "alfabetizacion",
    nombre: "Alfabetización",
    bajada: "[PENDIENTE: /tematicas/alfabetizacion · bajada de una línea]",
    descripcion:
      "[PENDIENTE: /tematicas/alfabetizacion · descripción de la temática]",
    conexionFormaciones:
      "[PENDIENTE: /tematicas/alfabetizacion · texto que conecta la temática con las formaciones]",
    obraId: "santa-ana-ensenando-virgen",
    faq: [],
  },
  {
    slug: "tradicion-y-cultura-catolica",
    nombre: "Tradición y cultura católica",
    bajada:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica · bajada de una línea]",
    descripcion:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica · descripción de la temática]",
    conexionFormaciones:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica · texto que conecta la temática con las formaciones]",
    obraId: "angelus-millet",
    faq: [],
  },
];

export function getTematica(slug: string): Tematica | undefined {
  return TEMATICAS.find((item) => item.slug === slug);
}
