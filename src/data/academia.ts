import type { CategoriaId, EtapaId } from "@/data/taxonomia";

export type FormatoCurso = "Curso grabado" | "Taller / Seminario" | "Programa por etapas";

export type CursoAcademia = {
  slug: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  formato: FormatoCurso;
  categoria: CategoriaId;
  etapa: EtapaId;
  modulos: string[];
  recursosRelacionados: string[];
  obraId: string;
};

export const ACADEMIA_INFO = {
  titulo: "Academia Domus Cordis Iesu",
  subtitulo:
    "Formación profunda y estructurada para padres y educadores: comprender la educación clásica, transformar la mentalidad y edificar una cultura católica en el hogar.",
  notaPlataforma:
    "La Academia funcionará en un subdominio dedicado sobre campus virtual (LMS Roost), con cursos grabados, módulos, materiales complementarios y futuros encuentros en vivo. Ya podés consultar e inscribirte en lista de interés.",
  notaEnfoque:
    "No ofrecemos un currículo escolar para niños, sino formación seria para preparar a padres y docentes en el qué, el porqué y el cómo de la educación clásica y católica.",
} as const;

export const CURSOS_ACADEMIA: CursoAcademia[] = [
  {
    slug: "educacion-clasica-para-padres",
    titulo: "Introducción a la educación clásica",
    subtitulo: "Cambio de mentalidad, realismo tomista y fin último de la educación.",
    descripcion:
      "Recorrido formativo para desmontar los supuestos de la educación contemporánea y descubrir por qué los antiguos formaban personas libres capaces de buscar la verdad y amar el bien.",
    formato: "Curso grabado",
    categoria: "educacion-clasica",
    etapa: "cambio-mentalidad",
    modulos: [
      "La crisis de la educación moderna y sus raíces filosóficas",
      "Educar personas plenas, no piezas productivas",
      "Realismo tomista: inteligencia, voluntad y virtudes",
      "Cómo empezar la transición en el hogar",
    ],
    recursosRelacionados: [
      "educar-personas-no-obreros",
      "introduccion-realismo-tomista-padres",
      "que-es-la-educacion-clasica",
    ],
    obraId: "escuela-de-atenas",
  },
  {
    slug: "formacion-en-el-trivium",
    titulo: "Formación en el Trivium",
    subtitulo: "Gramática, Lógica y Retórica explicadas para padres y educadores.",
    descripcion:
      "Comprender las tres artes liberales del lenguaje y el pensamiento para acompañar el desarrollo intelectual de los hijos en cada etapa sin caer en la enseñanza fragmentada.",
    formato: "Programa por etapas",
    categoria: "educacion-clasica",
    etapa: "educacion-clasica",
    modulos: [
      "El lugar del Trivium y del Quadrivium en la tradición",
      "Etapa de la Gramática: asombro, memoria y orden",
      "Etapa de la Lógica: pensar con rigor y detectar falacias",
      "Etapa de la Retórica: expresar la verdad con belleza",
    ],
    recursosRelacionados: ["trivium-para-padres", "quadrivium-y-asombro"],
    obraId: "escuela-de-atenas",
  },
  {
    slug: "metodologia-lectura-y-escritura",
    titulo: "Metodologías de enseñanza de la lectura y escritura",
    subtitulo: "Alfabetización ordenada, conciencia fonológica y primeras letras.",
    descripcion:
      "Preparación práctica para padres y educadores que desean enseñar a leer y escribir con método clásico, claridad progresiva y gusto por la palabra escrita.",
    formato: "Taller / Seminario",
    categoria: "educacion-clasica",
    etapa: "educacion-clasica",
    modulos: [
      "Preparación previa: atención, escucha y motricidad",
      "Conciencia fonológica y correspondencia letra-sonido",
      "Lectura fluida, caligrafía y comprensión",
    ],
    recursosRelacionados: ["alfabetizacion-ordenada-en-casa"],
    obraId: "santa-ana-ensenando-virgen",
  },
  {
    slug: "formacion-catolica-y-catequesis-padres",
    titulo: "Formación católica y catequesis para padres",
    subtitulo: "Doctrina, Historia de la Iglesia y Catecismo de San Pío X.",
    descripcion:
      "Sólida formación doctrinal para que los padres sean los primeros catequistas de sus hijos, conociendo la Sagrada Escritura, la Tradición y los errores modernos contrarios a la fe.",
    formato: "Programa por etapas",
    categoria: "educacion-catolica",
    etapa: "fe-espiritualidad",
    modulos: [
      "El Catecismo de San Pío X como columna vertebral",
      "Historia de la Iglesia y Padres de la Iglesia",
      "Apologética familiar frente al naturalismo y el relativismo",
    ],
    recursosRelacionados: [
      "catecismo-san-pio-x-en-familia",
      "errores-modernos-frente-a-la-fe",
      "padres-y-doctores-guia-familiar",
    ],
    obraId: "anunciacion-fra-angelico",
  },
  {
    slug: "formacion-en-virtudes-y-temperamentos",
    titulo: "Formación en virtudes y vida familiar",
    subtitulo: "Temperamentos, carácter, hábitos y vida espiritual doméstica.",
    descripcion:
      "Seminario para comprender la psicología tomista de los temperamentos y ordenar las disposiciones naturales de cada hijo mediante las virtudes cardinales y teologales.",
    formato: "Taller / Seminario",
    categoria: "familia-y-crianza",
    etapa: "fe-espiritualidad",
    modulos: [
      "Conocer los cuatro temperamentos en casa",
      "Autoridad paterna, obediencia y libertad interior",
      "Hábitos cotidianos sin pantallas",
    ],
    recursosRelacionados: [
      "los-cuatro-temperamentos",
      "orden-y-habitos-del-hogar",
      "el-corazon-de-jesus-nuestro-hogar",
    ],
    obraId: "sagrada-familia-pajarito",
  },
  {
    slug: "latin-para-familias-y-educadores",
    titulo: "Latín eclesiástico y cultura cristiana",
    subtitulo: "Puerta de entrada a la lengua de la Iglesia y la tradición occidental.",
    descripcion:
      "Curso introductorio pensado para familias sin conocimientos previos que desean incorporar oraciones, himnos y vocabulario latino en la vida cotidiana.",
    formato: "Curso grabado",
    categoria: "lenguas-y-cultura-cristiana",
    etapa: "fe-espiritualidad",
    modulos: [
      "Pronunciación eclesiástica y oraciones fundamentales",
      "Vocabulario cristiano y nociones básicas de gramática",
      "Himnos tradicionales y cantos en el hogar",
    ],
    recursosRelacionados: [
      "latin-y-oraciones-en-familia",
      "himnos-y-cantos-tradicionales",
    ],
    obraId: "angelus-millet",
  },
];
