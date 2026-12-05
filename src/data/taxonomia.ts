export type EtapaId =
  | "cambio-mentalidad"
  | "educacion-clasica"
  | "fe-espiritualidad"
  | "cultura-hogar";

export type EtapaViaje = {
  id: EtapaId;
  orden: number;
  nombre: string;
  subtitulo: string;
  descripcion: string;
  puntoDePartida: string;
};

export const ETAPAS_VIAJE: EtapaViaje[] = [
  {
    id: "cambio-mentalidad",
    orden: 1,
    nombre: "Despertar y cambio de mentalidad",
    subtitulo: "Salir de la inercia moderna y recuperar el sentido de educar.",
    descripcion:
      "Recursos pensados para padres que advierten el daño de las pantallas y el agotamiento de la educación contemporánea, y necesitan desmontar creencias limitantes antes de elegir un nuevo camino.",
    puntoDePartida:
      "Para quien busca quitar las pantallas o cuestiona el modelo escolar actual, incluso antes de conocer la educación clásica o la fe católica.",
  },
  {
    id: "educacion-clasica",
    orden: 2,
    nombre: "Educación clásica y realismo",
    subtitulo: "Formar a los padres y educadores en el qué, el porqué y el cómo.",
    descripcion:
      "No se trata de impartir un currículo escolar a los niños, sino de preparar a padres y maestros para comprender la educación clásica, el Trivium, el Quadrivium y la formación integral de la inteligencia y las virtudes.",
    puntoDePartida:
      "Para quien ya decidió cambiar de enfoque y quiere comprender la tradición clásica y el realismo tomista para aplicarlo en casa.",
  },
  {
    id: "fe-espiritualidad",
    orden: 3,
    nombre: "Fe católica y vida espiritual",
    subtitulo: "La vida sobrenatural como fundamento y fin de toda formación.",
    descripcion:
      "El ser humano pleno no ignora su dimensión espiritual. Aquí reunimos catecismo, doctrina, latín, santos, oraciones y cantos para que la fe católica ilumine toda la educación familiar.",
    puntoDePartida:
      "Para familias que desean integrar de manera viva el Catecismo, los santos, las lenguas cristianas y la oración cotidiana.",
  },
  {
    id: "cultura-hogar",
    orden: 4,
    nombre: "Cultura católica del hogar",
    subtitulo: "Vivir para Dios y no para el mundo en lo cotidiano del hogar.",
    descripcion:
      "Materiales, kits, celebraciones y guías para salir de la cultura secular moderna y construir una auténtica cultura católica doméstica al ritmo del año litúrgico.",
    puntoDePartida:
      "Para familias que quieren encarnar las tradiciones católicas en el hogar: Adviento, Navidad, Cuaresma, fiestas y orden familiar.",
  },
];

export function getEtapa(id: EtapaId): EtapaViaje {
  return ETAPAS_VIAJE.find((e) => e.id === id) ?? ETAPAS_VIAJE[0];
}

export type CategoriaId =
  | "educacion-clasica"
  | "educacion-catolica"
  | "santos"
  | "lenguas-y-cultura-cristiana"
  | "familia-y-crianza"
  | "vida-espiritual"
  | "liturgia-y-calendario";

export type Subcategoria = {
  slug: string;
  nombre: string;
};

export type Categoria = {
  slug: CategoriaId;
  nombre: string;
  bajada: string;
  descripcion: string;
  notaEnfoque?: string;
  obraId: string;
  etapaHabitual: EtapaId;
  subcategorias: Subcategoria[];
};

export const CATEGORIAS: Categoria[] = [
  {
    slug: "educacion-clasica",
    nombre: "Educación clásica",
    bajada:
      "Educar la inteligencia para buscar la verdad y formar el carácter para amar el bien.",
    descripcion:
      "Formación para padres y educadores sobre qué es la educación clásica, su fundamento filosófico realista y cómo recuperar los métodos de la tradición frente a la pedagogía moderna.",
    notaEnfoque:
      "Enfoque formativo y no-curricular: explicamos el Trivium, el Quadrivium y las disciplinas clásicas para despertar mentalidad y preparar a padres y docentes, no como programa escolar para alumnos.",
    obraId: "escuela-de-atenas",
    etapaHabitual: "educacion-clasica",
    subcategorias: [
      { slug: "trivium", nombre: "Trivium: gramática, lógica y retórica" },
      { slug: "quadrivium", nombre: "Quadrivium" },
      { slug: "filosofia", nombre: "Filosofía" },
      { slug: "historia-y-geografia", nombre: "Historia y geografía" },
      { slug: "literatura", nombre: "Literatura" },
      { slug: "matematicas", nombre: "Matemáticas" },
      {
        slug: "ciencias-y-naturaleza",
        nombre: "Ciencias y conocimiento de la naturaleza",
      },
      {
        slug: "inteligencia-y-virtudes",
        nombre: "Educación de la inteligencia y formación de virtudes",
      },
    ],
  },
  {
    slug: "educacion-catolica",
    nombre: "Educación católica",
    bajada:
      "Conocer la fe en su integridad para transmitirla con fidelidad y claridad.",
    descripcion:
      "Recursos doctrinales y formativos basados en la Sagrada Escritura, la Tradición y el Magisterio, con especial atención al Catecismo de San Pío X y a los Padres y Doctores de la Iglesia.",
    obraId: "anunciacion-fra-angelico",
    etapaHabitual: "fe-espiritualidad",
    subcategorias: [
      { slug: "catecismo", nombre: "Catecismo" },
      { slug: "doctrina-catolica", nombre: "Doctrina católica" },
      { slug: "sagrada-escritura", nombre: "Sagrada Escritura" },
      { slug: "historia-de-la-iglesia", nombre: "Historia de la Iglesia" },
      { slug: "apologetica", nombre: "Apologética" },
      { slug: "tradicion-catolica", nombre: "Tradición católica" },
      { slug: "padres-y-doctores", nombre: "Padres y Doctores de la Iglesia" },
      {
        slug: "errores-doctrinales",
        nombre: "Errores doctrinales y corrientes contrarias a la fe",
      },
    ],
  },
  {
    slug: "santos",
    nombre: "Santos",
    bajada:
      "Modelos vivos de virtud, entrega y amor a Dios para toda la familia.",
    descripcion:
      "Biografías, fichas de estudio, actividades por edades y calendarios para acercar a padres e hijos la vida heroica de los santos de la Iglesia.",
    obraId: "san-jose-carpintero",
    etapaHabitual: "fe-espiritualidad",
    subcategorias: [
      { slug: "vidas-de-santos", nombre: "Vidas de santos" },
      { slug: "biografias-ilustradas", nombre: "Biografías ilustradas" },
      { slug: "fichas-de-estudio", nombre: "Fichas de estudio" },
      { slug: "actividades-por-edades", nombre: "Actividades por edades" },
      { slug: "calendario-de-santos", nombre: "Calendario de santos" },
      { slug: "colecciones-de-santos", nombre: "Colecciones de santos" },
    ],
  },
  {
    slug: "lenguas-y-cultura-cristiana",
    nombre: "Lenguas y cultura cristiana",
    bajada:
      "Recuperar la lengua, la música y el patrimonio cultural de la cristiandad.",
    descripcion:
      "Materiales para introducir en el hogar el latín eclesiástico, las oraciones tradicionales, los himnos y cantos, y las raíces de la cultura clásica y cristiana.",
    obraId: "santa-ana-ensenando-virgen",
    etapaHabitual: "fe-espiritualidad",
    subcategorias: [
      { slug: "latin-eclesiastico", nombre: "Latín eclesiástico" },
      { slug: "oraciones-en-latin", nombre: "Oraciones en latín" },
      { slug: "vocabulario", nombre: "Vocabulario" },
      { slug: "himnos-y-cantos", nombre: "Himnos y cantos" },
      {
        slug: "cultura-clasica-y-cristiana",
        nombre: "Cultura clásica y cristiana",
      },
    ],
  },
  {
    slug: "familia-y-crianza",
    nombre: "Familia y crianza",
    bajada:
      "El hogar es la primera escuela de virtud, carácter, orden y santidad.",
    descripcion:
      "Guías y lecturas para matrimonios y padres sobre educación de los hijos, temperamentos, hábitos, buenos modales, organización doméstica y crianza libre de pantallas.",
    obraId: "sagrada-familia-pajarito",
    etapaHabitual: "cambio-mentalidad",
    subcategorias: [
      { slug: "educacion-de-los-hijos", nombre: "Educación de los hijos" },
      { slug: "formacion-del-caracter", nombre: "Formación del carácter" },
      { slug: "virtudes-y-buenos-modales", nombre: "Virtudes y buenos modales" },
      { slug: "matrimonio", nombre: "Matrimonio" },
      { slug: "vida-familiar", nombre: "Vida familiar" },
      { slug: "organizacion-del-hogar", nombre: "Organización del hogar" },
      { slug: "educacion-sin-pantallas", nombre: "Educación sin pantallas" },
    ],
  },
  {
    slug: "vida-espiritual",
    nombre: "Vida espiritual",
    bajada:
      "Poner a Dios en el centro de la vida diaria del matrimonio y los hijos.",
    descripcion:
      "Oraciones, devociones tradicionales, consagraciones, el Santo Rosario y propuestas concretas para edificar una vida de oración familiar constante.",
    obraId: "sagrado-corazon-batoni",
    etapaHabitual: "fe-espiritualidad",
    subcategorias: [
      { slug: "oraciones", nombre: "Oraciones" },
      { slug: "devociones", nombre: "Devociones" },
      { slug: "consagraciones", nombre: "Consagraciones" },
      { slug: "rosario", nombre: "Rosario" },
      { slug: "sacramentos", nombre: "Preparación para los sacramentos" },
      { slug: "oracion-familiar", nombre: "Vida de oración familiar" },
    ],
  },
  {
    slug: "liturgia-y-calendario",
    nombre: "Liturgia y calendario",
    bajada:
      "Ordenar el tiempo del hogar al ritmo sagrado del año litúrgico.",
    descripcion:
      "Recursos, manualidades, lecturas y celebraciones domésticas para vivir en familia el Adviento, la Navidad, la Cuaresma, la Pascua, Pentecostés y las devociones de cada mes.",
    obraId: "angelus-millet",
    etapaHabitual: "cultura-hogar",
    subcategorias: [
      { slug: "adviento", nombre: "Adviento" },
      { slug: "navidad", nombre: "Navidad" },
      { slug: "cuaresma", nombre: "Cuaresma" },
      { slug: "semana-santa", nombre: "Semana Santa" },
      { slug: "pascua", nombre: "Pascua" },
      { slug: "pentecostes", nombre: "Pentecostés" },
      { slug: "fiestas-liturgicas", nombre: "Fiestas litúrgicas" },
      {
        slug: "meses-y-devociones",
        nombre: "Meses y devociones tradicionales",
      },
    ],
  },
];

export function getCategoria(slug: string): Categoria | undefined {
  return CATEGORIAS.find((c) => c.slug === slug);
}

export function getSubcategoria(
  categoriaSlug: string,
  subcategoriaSlug: string
): Subcategoria | undefined {
  return getCategoria(categoriaSlug)?.subcategorias.find(
    (s) => s.slug === subcategoriaSlug
  );
}

export const LEGACY_TEMATICA_A_CATEGORIA: Record<string, CategoriaId> = {
  "formacion-de-la-familia": "familia-y-crianza",
  "educacion-clasica": "educacion-clasica",
  alfabetizacion: "educacion-clasica",
  "tradicion-y-cultura-catolica": "liturgia-y-calendario",
};
