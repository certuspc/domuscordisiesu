import { getRecurso, RECURSOS_BASE, type RecursoBase } from "@/data/recursos";
import { getCategoria, type CategoriaId, type EtapaId } from "@/data/taxonomia";

export const PRECIO_RECURSO_USD = 9;

export type TipoProducto = "recurso" | "kit" | "coleccion";

export type Precio = { monto: number; moneda: "USD" | "UYU" };

export type ProductoCatalogo = {
  slug: string;
  tipo: TipoProducto;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  etapa: EtapaId;
  categoria: CategoriaId;
  categoriasSecundarias: CategoriaId[];
  subcategoria?: string;
  gratuito: boolean;
  descuentoPct: 15 | 20 | 10 | null;
  recursoIds: string[];
  incluyeKitSlugs?: string[];
  siguientePasoSlugs: string[];
  linkPago: string | null;
  qrPago?: { src: string; alt: string } | null;
  archivo: string | null;
  portada: { src: string; ancho: number; alto: number; alt: string } | null;
  obraId: string | null;
  paraQuien: string;
  indice: string[];
  destacadoHome?: "recomendado" | "novedad" | "temporada";
  masComprado?: boolean;
  masBuscado?: boolean;
};

function productoDesdeRecurso(
  r: RecursoBase,
  opts?: {
    slug?: string;
    categoriasSecundarias?: CategoriaId[];
    siguientePasoSlugs?: string[];
    destacadoHome?: "recomendado" | "novedad" | "temporada";
    linkPago?: string | null;
  }
): ProductoCatalogo {
  const slug = opts?.slug ?? r.id;
  return {
    slug,
    tipo: "recurso",
    titulo: r.titulo,
    subtitulo: r.subtitulo,
    descripcion: r.descripcion,
    etapa: r.etapa,
    categoria: r.categoria,
    categoriasSecundarias: opts?.categoriasSecundarias ?? [],
    subcategoria: r.subcategoria,
    gratuito: r.gratuito,
    descuentoPct: null,
    recursoIds: [r.id],
    siguientePasoSlugs: opts?.siguientePasoSlugs ?? [],
    linkPago: r.gratuito
      ? null
      : (opts?.linkPago ??
        `[PENDIENTE: /catalogo/${slug} · link y QR de pago de Mercado Pago]`),
    qrPago: null,
    archivo: r.archivo,
    portada: r.portada,
    obraId: r.obraId,
    paraQuien: r.paraQuien,
    indice: r.indice,
    destacadoHome: opts?.destacadoHome,
  };
}

// =========================================================================
// 1. PRODUCTOS GRATUITOS
// =========================================================================
const GRATUITOS: ProductoCatalogo[] = [
  productoDesdeRecurso(getRecurso("el-corazon-de-jesus-nuestro-hogar"), {
    siguientePasoSlugs: [
      "coleccion-formacion-de-la-familia",
      "los-cuatro-temperamentos",
      "kit-cambio-de-mentalidad",
    ],
    destacadoHome: "recomendado",
  }),
  productoDesdeRecurso(getRecurso("despertar-hogar-sin-pantallas"), {
    siguientePasoSlugs: [
      "kit-cambio-de-mentalidad",
      "educar-personas-no-obreros",
      "el-corazon-de-jesus-nuestro-hogar",
    ],
    destacadoHome: "recomendado",
  }),
];

// =========================================================================
// 2. KITS DE ETAPAS FORMATIVAS (15% o 20% dto. sobre US$ 9 por recurso)
// =========================================================================
const KITS_FORMATIVOS: ProductoCatalogo[] = [
  {
    slug: "kit-cambio-de-mentalidad",
    tipo: "kit",
    titulo: "Kit Despertar educativo y hogar sin pantallas",
    subtitulo: "3 guías esenciales para ordenar el hogar y repensar la educación.",
    descripcion:
      "Reúne tres guías clave para dejar atrás las pantallas, ordenar los hábitos diarios del hogar y descubrir un enfoque educativo centrado en la verdad y el bien.",
    etapa: "cambio-mentalidad",
    categoria: "familia-y-crianza",
    categoriasSecundarias: ["educacion-clasica"],
    gratuito: false,
    descuentoPct: 15,
    recursoIds: [
      "educar-personas-no-obreros",
      "introduccion-realismo-tomista-padres",
      "orden-y-habitos-del-hogar",
    ],
    siguientePasoSlugs: [
      "kit-fundamentos-educacion-clasica",
      "coleccion-camino-integral-familia",
    ],
    linkPago:
      "[PENDIENTE: /catalogo/kit-cambio-de-mentalidad · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
    paraQuien:
      "Para padres que buscan bases claras para organizar la casa sin pantallas y cambiar el enfoque educativo.",
    indice: [
      "Educar personas, no obreros",
      "Educar en la verdad y el bien: realismo tomista para padres",
      "El orden del hogar: hábitos, autoridad y vida sin pantallas",
    ],
    destacadoHome: "recomendado",
    masBuscado: true,
  },
  {
    slug: "kit-fundamentos-educacion-clasica",
    tipo: "kit",
    titulo: "Kit Fundamentos de Educación Clásica para Padres",
    subtitulo: "5 guías para comprender el Trivium, Quadrivium, lectura y literatura.",
    descripcion:
      "Formación completa para padres y educadores sobre qué es la educación clásica, cómo funcionan el Trivium y el Quadrivium, las primeras letras y las grandes lecturas.",
    etapa: "educacion-clasica",
    categoria: "educacion-clasica",
    categoriasSecundarias: [],
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "que-es-la-educacion-clasica",
      "trivium-para-padres",
      "quadrivium-y-asombro",
      "alfabetizacion-ordenada-en-casa",
      "literatura-e-historia-clasica",
    ],
    siguientePasoSlugs: [
      "kit-fe-y-vida-espiritual",
      "coleccion-camino-integral-familia",
    ],
    linkPago:
      "[PENDIENTE: /catalogo/kit-fundamentos-educacion-clasica · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "escuela-de-atenas",
    paraQuien:
      "Para padres y educadores que quieren comprender la tradición educativa clásica en profundidad para aplicarla con criterio en casa.",
    indice: [
      "Qué es la educación clásica y cómo formó civilizaciones",
      "El Trivium en el hogar: gramática, lógica y retórica",
      "El Quadrivium y el asombro ante la creación",
      "Alfabetización y primeras letras con orden y claridad",
      "Literatura, historia y geografía en la educación clásica",
    ],
    destacadoHome: "novedad",
    masComprado: true,
    masBuscado: true,
  },
  {
    slug: "coleccion-formacion-de-la-familia",
    tipo: "kit",
    titulo: "Kit Formación de la familia (6 fascículos)",
    subtitulo: "Los 6 fascículos completos sobre familia, infancia y carácter.",
    descripcion:
      "Profundiza los seis grandes ejes introducidos en el cuadernillo gratuito El Corazón de Jesús, nuestro hogar: sentido de la vida, orden de los amores, infancia, carácter y los cuatro temperamentos.",
    etapa: "educacion-clasica",
    categoria: "familia-y-crianza",
    categoriasSecundarias: [],
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "fasciculo-vida-verdadero-sentido",
      "fasciculo-orden-nuestros-amores",
      "fasciculo-infancia-tiempo-no-vuelve",
      "fasciculo-formacion-infancia",
      "los-cuatro-temperamentos",
      "fasciculo-conocer-para-educar",
    ],
    siguientePasoSlugs: [
      "kit-fe-y-vida-espiritual",
      "coleccion-camino-integral-familia",
    ],
    linkPago:
      "[PENDIENTE: /catalogo/coleccion-formacion-de-la-familia · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
    paraQuien:
      "Para matrimonios y padres que leyeron el cuadernillo gratuito y desean trabajar a fondo cada capítulo en el hogar.",
    masComprado: true,
    indice: [
      "La vida y su verdadero sentido",
      "El orden de nuestros amores: el lugar de la familia",
      "La infancia: un tiempo que no vuelve",
      "La formación de la infancia: ¿qué estamos construyendo?",
      "Los cuatro temperamentos: conocer la naturaleza de nuestros hijos",
      "Conocer para educar: formar el alma y el carácter",
    ],
  },
  {
    slug: "kit-fe-y-vida-espiritual",
    tipo: "kit",
    titulo: "Kit Fe Católica y Vida Espiritual en el Hogar",
    subtitulo: "6 guías de catecismo, santos, latín, cantos y oración.",
    descripcion:
      "Reúne las herramientas esenciales para vivir la fe católica como alma de la educación familiar: Catecismo de San Pío X, discernimiento frente a errores modernos, santos, latín eclesiástico, himnos y oratorio doméstico.",
    etapa: "fe-espiritualidad",
    categoria: "educacion-catolica",
    categoriasSecundarias: [
      "santos",
      "lenguas-y-cultura-cristiana",
      "vida-espiritual",
    ],
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "catecismo-san-pio-x-en-familia",
      "errores-modernos-frente-a-la-fe",
      "santos-modelos-de-virtud",
      "latin-y-oraciones-en-familia",
      "himnos-y-cantos-tradicionales",
      "oratorio-y-oracion-familiar",
    ],
    siguientePasoSlugs: [
      "kit-completo-navidad",
      "coleccion-camino-integral-familia",
    ],
    linkPago:
      "[PENDIENTE: /catalogo/kit-fe-y-vida-espiritual · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
    paraQuien:
      "Para familias que quieren integrar doctrina sólida, santos, lengua de la Iglesia y oración diaria como centro de la vida del hogar.",
    indice: [
      "Cómo enseñar el Catecismo de San Pío X en familia",
      "Errores modernos frente a la fe católica: guía para padres",
      "Santos: modelos de virtud para formar el carácter",
      "Latín eclesiástico en el hogar: primeras oraciones",
      "Himnos y cantos tradicionales de la cultura cristiana",
      "El oratorio doméstico y la vida de oración familiar",
    ],
    destacadoHome: "novedad",
    masBuscado: true,
  },
];

// =========================================================================
// 3. LÍNEA KIT DE NAVIDAD (6 SUB-KITS + KIT COMPLETO SIN DUPLICAR)
// =========================================================================
const KITS_NAVIDAD: ProductoCatalogo[] = [
  {
    slug: "adviento-en-familia",
    tipo: "kit",
    titulo: "Adviento en familia",
    subtitulo: "Calendario, Corona de Adviento y actividades diarias en casa.",
    descripcion:
      "Incluye calendario diario de Adviento, guía y oraciones semanales para la Corona de Adviento y actividades familiares sin pantallas.",
    etapa: "cultura-hogar",
    categoria: "liturgia-y-calendario",
    categoriasSecundarias: ["vida-espiritual", "familia-y-crianza"],
    subcategoria: "adviento",
    gratuito: false,
    descuentoPct: 15,
    recursoIds: [
      "navidad-calendario-adviento",
      "navidad-corona-adviento",
      "navidad-actividades-diarias",
    ],
    siguientePasoSlugs: ["pesebres-para-armar", "kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/adviento-en-familia · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
    paraQuien:
      "Para familias que desean preparar el corazón de padres e hijos durante las cuatro semanas de Adviento.",
    masBuscado: true,
    indice: [
      "Calendario y actividades de Adviento",
      "Corona de Adviento: guía y oraciones semanales",
      "Actividades diarias de Adviento y Navidad",
    ],
  },
  {
    slug: "pesebres-para-armar",
    tipo: "kit",
    titulo: "Pesebres para armar",
    subtitulo: "Kit 3D Pesebre Familiar, ángeles recortables y manualidades.",
    descripcion:
      "Paquete centrado en el armado familiar del pesebre: incluye el Kit 3D - Pesebre Familiar, los ángeles para armar y las manualidades navideñas.",
    etapa: "cultura-hogar",
    categoria: "liturgia-y-calendario",
    categoriasSecundarias: ["familia-y-crianza"],
    subcategoria: "navidad",
    gratuito: false,
    descuentoPct: 15,
    recursoIds: [
      "navidad-pesebres-armar",
      "navidad-angeles",
      "navidad-manualidades",
    ],
    siguientePasoSlugs: ["decoracion-navidena-hogar", "kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/pesebres-para-armar · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: {
      src: "/materiales/kit-3d-pesebre-familiar.jpg",
      ancho: 1200,
      alto: 1200,
      alt: "Portada de Pesebres para armar: la Sagrada Familia en el pesebre",
    },
    obraId: "san-jose-carpintero",
    paraQuien:
      "Para familias con niños que quieren poner el pesebre en el centro del hogar armándolo juntos.",
    masComprado: true,
    masBuscado: true,
    indice: [
      "Kit 3D - Pesebre Familiar: modelos para armar",
      "Ángeles navideños para armar y decorar",
      "Manualidades navideñas para hacer en familia",
    ],
  },
  {
    slug: "decoracion-navidena-hogar",
    tipo: "kit",
    titulo: "Decoración navideña para el hogar",
    subtitulo: "Decoraciones, centros de mesa, láminas, colgantes y guirnaldas.",
    descripcion:
      "Viste toda la casa con sentido cristiano: decoraciones para el hogar, centros de mesa, láminas para enmarcar, colgantes para puertas y guirnaldas del pesebre.",
    etapa: "cultura-hogar",
    categoria: "liturgia-y-calendario",
    categoriasSecundarias: ["familia-y-crianza"],
    subcategoria: "navidad",
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "navidad-decoraciones-hogar",
      "navidad-centros-mesa",
      "navidad-laminas-enmarcar",
      "navidad-colgantes-puertas",
      "navidad-guirnaldas",
    ],
    siguientePasoSlugs: ["pesebres-para-armar", "kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/decoracion-navidena-hogar · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
    paraQuien:
      "Para hogares que desean reemplazar la decoración secular por símbolos cristianos sobrios y bellos.",
    indice: [
      "Decoraciones navideñas cristianas para el hogar",
      "Centros de mesa de Adviento y Navidad",
      "Láminas navideñas sacras para enmarcar",
      "Colgantes navideños para puertas",
      "Guirnaldas navideñas del pesebre",
    ],
  },
  {
    slug: "navidad-para-regalar",
    tipo: "kit",
    titulo: "Navidad para regalar",
    subtitulo: "Postales católicas, stickers y láminas listas para obsequiar.",
    descripcion:
      "Materiales cuidados para preparar obsequios y saludos cristianos para familiares, padrinos, abuelos y amigos.",
    etapa: "cultura-hogar",
    categoria: "liturgia-y-calendario",
    categoriasSecundarias: [],
    subcategoria: "navidad",
    gratuito: false,
    descuentoPct: 15,
    recursoIds: [
      "navidad-postales",
      "navidad-stickers",
      "navidad-laminas-enmarcar",
    ],
    siguientePasoSlugs: ["kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/navidad-para-regalar · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
    paraQuien:
      "Para familias que quieren transmitir la fe también en cada tarjeta, detalle y regalo de Navidad.",
    indice: [
      "Postales navideñas católicas para regalar",
      "Stickers y estampas navideñas cristianas",
      "Láminas navideñas sacras para enmarcar",
    ],
  },
  {
    slug: "navidad-para-aprender",
    tipo: "kit",
    titulo: "Navidad para aprender",
    subtitulo: "Dibujos para colorear, villancicos, arte sacro y manualidades.",
    descripcion:
      "Cultivar lo bueno, lo bello y lo verdadero durante diciembre a través de dibujos para colorear, memorización de villancicos, arte sacro y manualidades.",
    etapa: "cultura-hogar",
    categoria: "educacion-clasica",
    categoriasSecundarias: [
      "liturgia-y-calendario",
      "lenguas-y-cultura-cristiana",
    ],
    subcategoria: "inteligencia-y-virtudes",
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "navidad-dibujos-colorear",
      "navidad-villancicos",
      "navidad-actividades-artisticas",
      "navidad-manualidades",
    ],
    siguientePasoSlugs: ["kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/navidad-para-aprender · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "santa-ana-ensenando-virgen",
    paraQuien:
      "Para familias que buscan actividades educativas bellas y formativas en torno al Nacimiento.",
    indice: [
      "Dibujos navideños tradicionales para colorear",
      "Memorización de villancicos tradicionales",
      "Actividades artísticas de Navidad",
      "Manualidades navideñas para hacer en familia",
    ],
  },
  {
    slug: "preparacion-espiritual-navidad",
    tipo: "kit",
    titulo: "Preparación espiritual para Navidad",
    subtitulo: "Oración, Corona de Adviento, calendario diario y villancicos.",
    descripcion:
      "Enfocado en el alma de la espera navideña: calendario de propósitos, rito de la Corona de Adviento, lecturas cotidianas y cantos para rezar en familia.",
    etapa: "cultura-hogar",
    categoria: "vida-espiritual",
    categoriasSecundarias: ["liturgia-y-calendario"],
    subcategoria: "oracion-familiar",
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "navidad-calendario-adviento",
      "navidad-corona-adviento",
      "navidad-actividades-diarias",
      "navidad-villancicos",
    ],
    siguientePasoSlugs: ["kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/preparacion-espiritual-navidad · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "sagrado-corazon-batoni",
    paraQuien:
      "Para familias que quieren custodiar el recogimiento y la piedad frente al ruido comercial de diciembre.",
    indice: [
      "Calendario y actividades de Adviento",
      "Corona de Adviento: guía y oraciones semanales",
      "Actividades diarias de Adviento y Navidad",
      "Memorización de villancicos tradicionales",
    ],
  },
  {
    slug: "kit-completo-navidad",
    tipo: "kit",
    titulo: "Kit completo de Navidad",
    subtitulo:
      "Las 16 piezas navideñas completas: Adviento, pesebres, arte, cantos y decoración.",
    descripcion:
      "Reúne en una sola unidad todos los materiales de Adviento y Navidad de Domus Cordis Iesu: calendario, corona, actividades diarias, dibujos, villancicos, arte, manualidades, pesebres para armar, postales, stickers, decoración, centros de mesa, ángeles, láminas, colgantes y guirnaldas.",
    etapa: "cultura-hogar",
    categoria: "liturgia-y-calendario",
    categoriasSecundarias: [
      "educacion-clasica",
      "familia-y-crianza",
      "vida-espiritual",
      "lenguas-y-cultura-cristiana",
    ],
    subcategoria: "navidad",
    gratuito: false,
    descuentoPct: 20,
    recursoIds: [
      "navidad-calendario-adviento",
      "navidad-corona-adviento",
      "navidad-actividades-diarias",
      "navidad-dibujos-colorear",
      "navidad-villancicos",
      "navidad-actividades-artisticas",
      "navidad-manualidades",
      "navidad-pesebres-armar",
      "navidad-postales",
      "navidad-stickers",
      "navidad-decoraciones-hogar",
      "navidad-centros-mesa",
      "navidad-angeles",
      "navidad-laminas-enmarcar",
      "navidad-colgantes-puertas",
      "navidad-guirnaldas",
    ],
    siguientePasoSlugs: ["coleccion-navidad-con-jesus", "kit-fe-y-vida-espiritual"],
    linkPago:
      "[PENDIENTE: /catalogo/kit-completo-navidad · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: {
      src: "/materiales/kit-3d-pesebre-familiar.jpg",
      ancho: 1200,
      alto: 1200,
      alt: "Portada del Kit completo de Navidad",
    },
    obraId: "anunciacion-fra-angelico",
    paraQuien:
      "Para familias que quieren vivir íntegramente el Adviento y la Navidad católica en casa con todo el material resuelto.",
    indice: [
      "Bloque Adviento: calendario, corona y actividades diarias",
      "Bloque Pesebre y manualidades: Kit 3D Pesebre Familiar, ángeles y manualidades",
      "Bloque Aprender y cantar: dibujos para colorear, villancicos y actividades artísticas",
      "Bloque Hogar y obsequios: decoración, centros de mesa, láminas, colgantes, guirnaldas, postales y stickers",
    ],
    destacadoHome: "temporada",
    masComprado: true,
    masBuscado: true,
  },
];

// =========================================================================
// 4. COLECCIONES DE KITS
// =========================================================================
const COLECCIONES_PRODUCTO: ProductoCatalogo[] = [
  {
    slug: "coleccion-camino-integral-familia",
    tipo: "coleccion",
    titulo: "Colección Camino Integral de la Familia Cristiana",
    subtitulo:
      "4 kits completos (20 materiales) para educar en la verdad, las virtudes y la fe.",
    descripcion:
      "La biblioteca formativa completa para padres: reúne los kits de Cambio de mentalidad, Educación clásica, Formación de la familia y Fe católica y vida espiritual.",
    etapa: "fe-espiritualidad",
    categoria: "familia-y-crianza",
    categoriasSecundarias: [
      "educacion-clasica",
      "educacion-catolica",
      "vida-espiritual",
    ],
    gratuito: false,
    descuentoPct: 10,
    recursoIds: [],
    incluyeKitSlugs: [
      "kit-cambio-de-mentalidad",
      "kit-fundamentos-educacion-clasica",
      "coleccion-formacion-de-la-familia",
      "kit-fe-y-vida-espiritual",
    ],
    siguientePasoSlugs: ["kit-completo-navidad"],
    linkPago:
      "[PENDIENTE: /catalogo/coleccion-camino-integral-familia · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
    paraQuien:
      "Para familias decididas a emprender el recorrido completo desde la salida de la cultura moderna hasta la formación clásica y católica en el hogar.",
    indice: [
      "Kit Despertar educativo y hogar sin pantallas (3 recursos)",
      "Kit Fundamentos de Educación Clásica para Padres (5 recursos)",
      "Kit Formación de la familia (6 fascículos)",
      "Kit Fe Católica y Vida Espiritual en el Hogar (6 recursos)",
    ],
    destacadoHome: "novedad",
    masComprado: true,
  },
  {
    slug: "coleccion-navidad-con-jesus",
    tipo: "coleccion",
    titulo: "Colección Navidad con Jesús y Vida Espiritual",
    subtitulo:
      "Kit completo de Navidad + Kit Fe Católica y Vida Espiritual (22 recursos).",
    descripcion:
      "Une toda la riqueza práctica y familiar del Kit completo de Navidad con las bases de oración, catecismo, santos y latín para vivir el tiempo navideño arraigados en la vida espiritual del hogar.",
    etapa: "cultura-hogar",
    categoria: "liturgia-y-calendario",
    categoriasSecundarias: ["vida-espiritual", "educacion-catolica"],
    subcategoria: "navidad",
    gratuito: false,
    descuentoPct: 10,
    recursoIds: [],
    incluyeKitSlugs: ["kit-completo-navidad", "kit-fe-y-vida-espiritual"],
    siguientePasoSlugs: ["coleccion-camino-integral-familia"],
    linkPago:
      "[PENDIENTE: /catalogo/coleccion-navidad-con-jesus · link y QR de pago de Mercado Pago]",
    qrPago: null,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
    paraQuien:
      "Para familias que quieren aprovechar la Navidad como punto de partida para edificar la vida espiritual y cultural de todo el año.",
    indice: [
      "Kit completo de Navidad (16 recursos)",
      "Kit Fe Católica y Vida Espiritual en el Hogar (6 recursos)",
    ],
    destacadoHome: "temporada",
    masComprado: true,
  },
];

// =========================================================================
// 5. RECURSOS INDIVIDUALES DE PAGO (US$ 9 cada uno, generados desde RECURSOS_BASE)
// =========================================================================
const INDIVIDUALES_PAGOS: ProductoCatalogo[] = RECURSOS_BASE.filter(
  (r) => !r.gratuito
).map((r) =>
  productoDesdeRecurso(r, {
    siguientePasoSlugs:
      r.etapa === "cambio-mentalidad"
        ? ["kit-cambio-de-mentalidad"]
        : r.etapa === "educacion-clasica"
          ? ["kit-fundamentos-educacion-clasica"]
          : r.etapa === "fe-espiritualidad"
            ? ["kit-fe-y-vida-espiritual"]
            : ["kit-completo-navidad"],
  })
);

export const PRODUCTOS_CATALOGO: ProductoCatalogo[] = [
  ...GRATUITOS,
  ...COLECCIONES_PRODUCTO,
  ...KITS_FORMATIVOS,
  ...KITS_NAVIDAD,
  ...INDIVIDUALES_PAGOS,
];

export function getProducto(slug: string): ProductoCatalogo | undefined {
  return PRODUCTOS_CATALOGO.find((p) => p.slug === slug);
}

export function urlProducto(p: Pick<ProductoCatalogo, "slug">): string {
  return `/catalogo/${p.slug}`;
}

export function getProductosPorCategoria(
  categoriaSlug: CategoriaId
): ProductoCatalogo[] {
  return PRODUCTOS_CATALOGO.filter(
    (p) =>
      p.categoria === categoriaSlug ||
      p.categoriasSecundarias.includes(categoriaSlug)
  );
}

export function getProductosPorEtapa(etapa: EtapaId): ProductoCatalogo[] {
  return PRODUCTOS_CATALOGO.filter((p) => p.etapa === etapa);
}

export function getKitsDeColeccion(p: ProductoCatalogo): ProductoCatalogo[] {
  if (!p.incluyeKitSlugs?.length) return [];
  return p.incluyeKitSlugs
    .map((slug) => getProducto(slug))
    .filter((item): item is ProductoCatalogo => item !== undefined);
}

export function getRecursosDeProducto(p: ProductoCatalogo): RecursoBase[] {
  const seen = new Set<string>();
  const result: RecursoBase[] = [];

  for (const id of p.recursoIds) {
    if (!seen.has(id)) {
      seen.add(id);
      result.push(getRecurso(id));
    }
  }

  for (const kit of getKitsDeColeccion(p)) {
    for (const id of kit.recursoIds) {
      if (!seen.has(id)) {
        seen.add(id);
        result.push(getRecurso(id));
      }
    }
  }

  return result;
}

export function getContenedoresDeProducto(slug: string): ProductoCatalogo[] {
  const producto = getProducto(slug);
  if (!producto) return [];

  return PRODUCTOS_CATALOGO.filter((candidato) => {
    if (candidato.slug === slug) return false;
    if (candidato.incluyeKitSlugs?.includes(slug)) return true;
    if (producto.tipo === "recurso" && producto.recursoIds.length === 1) {
      const idBase = producto.recursoIds[0];
      if (candidato.recursoIds.includes(idBase)) return true;
      const kits = getKitsDeColeccion(candidato);
      return kits.some((k) => k.recursoIds.includes(idBase));
    }
    return false;
  });
}

export function getPrecioSinDescuento(p: ProductoCatalogo): Precio | null {
  if (p.gratuito) return null;

  if (p.tipo === "recurso") {
    return { monto: PRECIO_RECURSO_USD, moneda: "USD" };
  }

  if (p.tipo === "kit") {
    return {
      monto: p.recursoIds.length * PRECIO_RECURSO_USD,
      moneda: "USD",
    };
  }

  const kits = getKitsDeColeccion(p);
  const sumaKits = kits.reduce((acc, kit) => {
    const precioKit = getPrecioProducto(kit);
    return acc + (precioKit?.monto ?? 0);
  }, 0);
  return { monto: sumaKits, moneda: "USD" };
}

export function getPrecioProducto(p: ProductoCatalogo): Precio | null {
  if (p.gratuito) return null;

  if (p.tipo === "recurso") {
    return { monto: PRECIO_RECURSO_USD, moneda: "USD" };
  }

  const base = getPrecioSinDescuento(p);
  if (!base) return null;

  const descuento = p.descuentoPct ?? 0;
  return {
    monto: Math.round(base.monto * (1 - descuento / 100)),
    moneda: "USD",
  };
}

export function getObraIdProducto(p: ProductoCatalogo): string {
  if (p.obraId) return p.obraId;
  const cat = getCategoria(p.categoria);
  return cat?.obraId ?? "sagrada-familia-pajarito";
}

export function formatearPrecio(p: Precio): string {
  if (p.moneda === "USD") {
    return `US$ ${p.monto}`;
  }
  return new Intl.NumberFormat("es-UY", {
    style: "currency",
    currency: p.moneda,
    maximumFractionDigits: 0,
  }).format(p.monto);
}

export const ETIQUETA_TIPO_PRODUCTO: Record<TipoProducto, string> = {
  recurso: "Recurso individual",
  kit: "Kit de recursos",
  coleccion: "Colección de kits",
};

export const LEGACY_MATERIAL_A_CATALOGO: Record<string, string> = {
  "el-corazon-de-jesus-nuestro-hogar": "el-corazon-de-jesus-nuestro-hogar",
  "coleccion-formacion-de-la-familia": "coleccion-formacion-de-la-familia",
  "los-cuatro-temperamentos": "los-cuatro-temperamentos",
  "navidad-con-jesus": "kit-completo-navidad",
  "kit-3d-pesebre-familiar": "navidad-pesebres-armar",
};
