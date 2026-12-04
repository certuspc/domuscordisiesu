export type Precio = { monto: number; moneda: "UYU" | "USD" };

export type Material = {
  slug: string;
  tematica: string;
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
};

export const MATERIALES: Material[] = [
  {
    slug: "la-formacion-de-nuestras-familias",
    tematica: "formacion-de-la-familia",
    titulo: "La formación de nuestras familias",
    subtitulo: "Cuadernillo en formato PDF.",
    descripcion:
      "Una invitación a profundizar en la misión de los padres, la educación cristiana y la formación de las almas.",
    formato: "PDF",
    paginas: 11,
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
  },
  {
    slug: "material-pendiente",
    tematica: "formacion-de-la-familia",
    titulo:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · título del material]",
    subtitulo:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · subtítulo del material]",
    descripcion:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · descripción del material]",
    formato: "PDF",
    paginas: null,
    indice: [
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · índice de contenidos]",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · para quién es el material]",
    gratuito: false,
    precio:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · precio y moneda]",
    linkPago:
      "[PENDIENTE: /tematicas/formacion-de-la-familia/material-pendiente · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
  },
  {
    slug: "material-pendiente",
    tematica: "educacion-clasica",
    titulo:
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · título del material]",
    subtitulo:
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · subtítulo del material]",
    descripcion:
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · descripción del material]",
    formato: "PDF",
    paginas: null,
    indice: [
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · índice de contenidos]",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · para quién es el material]",
    gratuito: false,
    precio:
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · precio y moneda]",
    linkPago:
      "[PENDIENTE: /tematicas/educacion-clasica/material-pendiente · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
  },
  {
    slug: "material-pendiente",
    tematica: "alfabetizacion",
    titulo:
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · título del material]",
    subtitulo:
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · subtítulo del material]",
    descripcion:
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · descripción del material]",
    formato: "PDF",
    paginas: null,
    indice: [
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · índice de contenidos]",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · para quién es el material]",
    gratuito: false,
    precio:
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · precio y moneda]",
    linkPago:
      "[PENDIENTE: /tematicas/alfabetizacion/material-pendiente · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
  },
  {
    slug: "material-pendiente",
    tematica: "tradicion-y-cultura-catolica",
    titulo:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · título del material]",
    subtitulo:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · subtítulo del material]",
    descripcion:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · descripción del material]",
    formato: "PDF",
    paginas: null,
    indice: [
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · índice de contenidos]",
    ],
    paraQuien:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · para quién es el material]",
    gratuito: false,
    precio:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · precio y moneda]",
    linkPago:
      "[PENDIENTE: /tematicas/tradicion-y-cultura-catolica/material-pendiente · link de pago de Mercado Pago]",
    archivo: null,
    portada: null,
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
  return MATERIALES.filter((item) => item.tematica === tematica);
}

export function formatearPrecio(p: Precio): string {
  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency: p.moneda,
    maximumFractionDigits: 0,
  }).format(p.monto);
}
