export type Precio = { monto: number; moneda: "UYU" | "USD" };

export type Material = {
  slug: string;
  tematica: string;
  tematicasSecundarias: string[];
  titulo: string;
  subtitulo: string;
  descripcion: string;
  formato: "PDF";
  paginas: number | null;
  indice: string[];
  paraQuien: string;
  gratuito: boolean;
  precio: Precio | string | null;
  linkPago: string | null;
  archivo: string | null;
  portada: { src: string; ancho: number; alto: number; alt: string } | null;
  obraId: string | null;
};

export const MATERIALES: Material[] = [
  {
    slug: "el-corazon-de-jesus-nuestro-hogar",
    tematica: "formacion-de-la-familia",
    tematicasSecundarias: [],
    titulo: "El Corazón de Jesús, nuestro hogar",
    subtitulo: "Lecturas para la vida familiar.",
    descripcion:
      "Una invitación a profundizar en la misión de los padres, la educación cristiana y la formación de las almas.",
    formato: "PDF",
    paginas: 26,
    indice: [
      "La vida y su verdadero sentido",
      "El orden de nuestros amores: el lugar de la familia",
      "La infancia: un tiempo que no vuelve",
      "La formación de la infancia: ¿qué estamos construyendo?",
      "Conocer la naturaleza de nuestros hijos",
      "Educar: formar el alma y el carácter",
    ],
    paraQuien:
      "Un material para padres que desean profundizar en su misión de educar a sus hijos en la fe y en las virtudes.",
    gratuito: true,
    precio: null,
    linkPago: null,
    archivo: "/descargas/el-corazon-de-jesus-nuestro-hogar.pdf",
    portada: {
      src: "/materiales/portada-cuadernillo.jpg",
      ancho: 1317,
      alto: 1317,
      alt: "Portada del cuadernillo, con el Sagrado Corazón de Jesús",
    },
    obraId: null,
  },
  {
    slug: "coleccion-formacion-de-la-familia",
    tematica: "formacion-de-la-familia",
    tematicasSecundarias: [],
    titulo: "Colección Formación de la familia",
    subtitulo: "Colección de fascículos.",
    descripcion:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · descripción de la colección]",
    formato: "PDF",
    paginas: null,
    indice: [
      "La vida y su verdadero sentido",
      "El orden de nuestros amores: el lugar de la familia",
      "La infancia: un tiempo que no vuelve",
      "La formación de la infancia: ¿qué estamos construyendo?",
      "Los cuatro temperamentos: conocer la naturaleza de nuestros hijos",
      "Conocer para educar: formar el alma y el carácter",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · para quién es]",
    gratuito: false,
    // [PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · precio de ejemplo (UYU 8.900): confirmar]
    precio: { monto: 8900, moneda: "UYU" },
    linkPago:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/coleccion-formacion-de-la-familia · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
    obraId: null,
  },
  {
    slug: "los-cuatro-temperamentos",
    tematica: "formacion-de-la-familia",
    tematicasSecundarias: [],
    titulo: "Los cuatro temperamentos",
    subtitulo: "Conocer la naturaleza de nuestros hijos.",
    descripcion:
      "Estudiaremos sus características, sus disposiciones naturales, sus fortalezas y sus inclinaciones. Aprenderemos a reconocerlas en nuestros hijos y a comprender cómo educar cada temperamento mediante la adquisición de las virtudes, para que sus inclinaciones sean ordenadas y sus buenas disposiciones den fruto.",
    formato: "PDF",
    paginas: null,
    indice: [
      "[PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · índice de contenidos]",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · para quién es]",
    gratuito: false,
    // [PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · precio de ejemplo (UYU 1.590): confirmar]
    precio: { monto: 1590, moneda: "UYU" },
    linkPago:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/los-cuatro-temperamentos · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
    obraId: "san-jose-carpintero",
  },
  {
    slug: "navidad-con-jesus",
    tematica: "tradicion-y-cultura-catolica",
    tematicasSecundarias: ["educacion-clasica"],
    titulo: "Navidad con Jesús",
    subtitulo: "Colección de Adviento y Navidad.",
    descripcion:
      "Colección de Adviento y Navidad para vivir este tiempo litúrgico en familia, con lecturas, oraciones, actividades, cantos tradicionales, historias y materiales para imprimir y decorar el hogar.",
    formato: "PDF",
    paginas: null,
    indice: [
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · índice de contenidos]",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · para quién es]",
    gratuito: false,
    // [PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · precio de ejemplo (UYU 4.900): confirmar]
    precio: { monto: 4900, moneda: "UYU" },
    linkPago:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/navidad-con-jesus · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
];

export function getMaterial(
  tematica: string,
  slug: string
): Material | undefined {
  return MATERIALES.find(
    (item) => item.tematica === tematica && item.slug === slug
  );
}

export function getMaterialesDeTematica(tematica: string): Material[] {
  return MATERIALES.filter(
    (item) =>
      item.tematica === tematica || item.tematicasSecundarias.includes(tematica)
  );
}

export function urlMaterial(m: Material): string {
  return `/tematicas/${m.tematica}/${m.slug}`;
}

export function formatearPrecio(p: Precio): string {
  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency: p.moneda,
    maximumFractionDigits: 0,
  }).format(p.monto);
}
