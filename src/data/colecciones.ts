import type { EtapaId } from "@/data/taxonomia";

export type ColeccionTematica = {
  slug: string;
  titulo: string;
  temporada: string;
  bajada: string;
  descripcion: string;
  etapa: EtapaId;
  obraId: string;
  productoSlugs: string[];
  academiaSlugs: string[];
  acompanamientoSlugs: string[];
  conexionOrdoDie: string;
  disponible: boolean;
  destacada?: boolean;
};

export const COLECCIONES_TEMATICAS: ColeccionTematica[] = [
  {
    slug: "navidad-en-familia",
    titulo: "Navidad en familia",
    temporada: "Temporada destacada · Adviento y Navidad",
    bajada:
      "Kit completo, sub-kits temáticos y piezas sueltas para vivir el Nacimiento de Cristo sin duplicar materiales.",
    descripcion:
      "Agrupa el Kit completo de Navidad, sus seis líneas temáticas (Adviento en familia, Pesebres para armar, Decoración navideña, Navidad para regalar, Navidad para aprender y Preparación espiritual) y todas las piezas individuales.",
    etapa: "cultura-hogar",
    obraId: "anunciacion-fra-angelico",
    productoSlugs: [
      "kit-completo-navidad",
      "coleccion-navidad-con-jesus",
      "adviento-en-familia",
      "pesebres-para-armar",
      "decoracion-navidena-hogar",
      "navidad-para-regalar",
      "navidad-para-aprender",
      "preparacion-espiritual-navidad",
    ],
    academiaSlugs: ["formacion-en-virtudes-y-temperamentos"],
    acompanamientoSlugs: ["organizacion-vida-oracion-familiar"],
    conexionOrdoDie:
      "Acompañá las ferias de Adviento, las antífonas y la Octava de Navidad desde Ordo Die.",
    disponible: true,
    destacada: true,
  },
  {
    slug: "coleccion-de-adviento",
    titulo: "Colección de Adviento",
    temporada: "Tiempo litúrgico · Adviento",
    bajada: "Preparar el alma, la corona y los hábitos del hogar antes de Nochebuena.",
    descripcion:
      "Propuesta centrada en la espera cristiana: calendario de propósitos diarios, liturgia doméstica de la Corona de Adviento, himnos y preparación espiritual.",
    etapa: "cultura-hogar",
    obraId: "anunciacion-fra-angelico",
    productoSlugs: [
      "adviento-en-familia",
      "preparacion-espiritual-navidad",
      "navidad-calendario-adviento",
      "navidad-corona-adviento",
    ],
    academiaSlugs: [],
    acompanamientoSlugs: ["organizacion-vida-oracion-familiar"],
    conexionOrdoDie:
      "Seguimiento diario de las semanas de Adviento y oraciones propias en Ordo Die.",
    disponible: true,
    destacada: true,
  },
  {
    slug: "coleccion-educacion-clasica",
    titulo: "Colección de Educación Clásica",
    temporada: "Colección permanente · Padres y educadores",
    bajada:
      "Del cambio de mentalidad frente a la educación moderna al Trivium, el Quadrivium y las primeras letras.",
    descripcion:
      "Reúne las guías de mentalidad, filosofía tomista, Trivium, Quadrivium, alfabetización y literatura junto con los cursos introductorios de la Academia y el plan familiar 1 a 1.",
    etapa: "educacion-clasica",
    obraId: "escuela-de-atenas",
    productoSlugs: [
      "kit-cambio-de-mentalidad",
      "kit-fundamentos-educacion-clasica",
      "coleccion-camino-integral-familia",
    ],
    academiaSlugs: [
      "educacion-clasica-para-padres",
      "formacion-en-el-trivium",
      "metodologia-lectura-y-escritura",
    ],
    acompanamientoSlugs: [
      "plan-educacion-clasica-familia",
      "plan-lectoescritura-segun-edad",
    ],
    conexionOrdoDie:
      "Ordena tus tiempos diarios de estudio y lectura familiar con la disciplina de Ordo Die.",
    disponible: true,
    destacada: true,
  },
  {
    slug: "inicio-del-ano-escolar",
    titulo: "Formación para el inicio del año escolar",
    temporada: "Temporada · Comienzo de ciclo",
    bajada:
      "Ordenar la casa, quitar las pantallas y planificar un año con propósito real.",
    descripcion:
      "Pensada para familias que antes de empezar un nuevo año quieren revisar hábitos, reducir pantallas, elegir lecturas y definir un plan familiar claro.",
    etapa: "cambio-mentalidad",
    obraId: "santa-ana-ensenando-virgen",
    productoSlugs: [
      "despertar-hogar-sin-pantallas",
      "kit-cambio-de-mentalidad",
      "coleccion-formacion-de-la-familia",
    ],
    academiaSlugs: [
      "educacion-clasica-para-padres",
      "metodologia-lectura-y-escritura",
    ],
    acompanamientoSlugs: [
      "organizacion-educacion-en-casa",
      "orientacion-itinerario-educativo-familiar",
    ],
    conexionOrdoDie:
      "Integra el ritmo del calendario cristiano en la agenda escolar del hogar.",
    disponible: true,
  },
  {
    slug: "coleccion-de-santos",
    titulo: "Colección de Santos",
    temporada: "Colección permanente · Hagiografía familiar",
    bajada: "Biografías, fichas de estudio, actividades por edades y calendario.",
    descripcion:
      "Reúne las vidas de santos y el calendario familiar para nutrir el carácter y la piedad de hijos y padres a lo largo de todo el año.",
    etapa: "fe-espiritualidad",
    obraId: "san-jose-carpintero",
    productoSlugs: [
      "santos-modelos-de-virtud",
      "calendario-y-actividades-de-santos",
      "kit-fe-y-vida-espiritual",
    ],
    academiaSlugs: ["formacion-catolica-y-catequesis-padres"],
    acompanamientoSlugs: ["plan-estudio-catecismo"],
    conexionOrdoDie:
      "Conectada directamente con el santoral diario dentro de Ordo Die.",
    disponible: true,
  },
  {
    slug: "coleccion-de-cuaresma",
    titulo: "Colección de Cuaresma",
    temporada: "Próxima temporada · Cuaresma",
    bajada: "Oración, penitencia doméstica, Via Crucis y preparación bautismal.",
    descripcion:
      "[PENDIENTE: /colecciones/coleccion-de-cuaresma · descripción y materiales de Cuaresma]",
    etapa: "cultura-hogar",
    obraId: "angelus-millet",
    productoSlugs: ["oratorio-y-oracion-familiar", "kit-fe-y-vida-espiritual"],
    academiaSlugs: [],
    acompanamientoSlugs: ["organizacion-vida-oracion-familiar"],
    conexionOrdoDie:
      "Calendario penitencial y devociones cuaresmales en Ordo Die.",
    disponible: false,
  },
  {
    slug: "semana-santa",
    titulo: "Semana Santa en familia",
    temporada: "Próxima temporada · Triduo Pascual",
    bajada: "Acompañar la Pasión, Muerte y Resurrección del Señor desde el hogar.",
    descripcion:
      "[PENDIENTE: /colecciones/semana-santa · descripción y materiales de Semana Santa]",
    etapa: "cultura-hogar",
    obraId: "sagrado-corazon-batoni",
    productoSlugs: ["oratorio-y-oracion-familiar"],
    academiaSlugs: [],
    acompanamientoSlugs: ["organizacion-vida-oracion-familiar"],
    conexionOrdoDie: "Seguimiento del Triduo Sacro desde Ordo Die.",
    disponible: false,
  },
  {
    slug: "mes-de-maria",
    titulo: "Mes de María",
    temporada: "Próxima temporada · Mayo",
    bajada: "Rosario en familia, flores de mayo y devoción mariana tradicional.",
    descripcion:
      "[PENDIENTE: /colecciones/mes-de-maria · descripción y materiales del Mes de María]",
    etapa: "cultura-hogar",
    obraId: "anunciacion-fra-angelico",
    productoSlugs: ["oratorio-y-oracion-familiar", "latin-y-oraciones-en-familia"],
    academiaSlugs: [],
    acompanamientoSlugs: ["organizacion-vida-oracion-familiar"],
    conexionOrdoDie: "Devociones y oraciones marianas del mes en Ordo Die.",
    disponible: false,
  },
  {
    slug: "mes-del-sagrado-corazon",
    titulo: "Mes del Sagrado Corazón",
    temporada: "Próxima temporada · Junio",
    bajada: "Entronización en el hogar, consagración familiar y lecturas espirituales.",
    descripcion:
      "[PENDIENTE: /colecciones/mes-del-sagrado-corazon · descripción y materiales del Mes del Sagrado Corazón]",
    etapa: "cultura-hogar",
    obraId: "sagrado-corazon-batoni",
    productoSlugs: [
      "el-corazon-de-jesus-nuestro-hogar",
      "oratorio-y-oracion-familiar",
    ],
    academiaSlugs: [],
    acompanamientoSlugs: ["organizacion-vida-oracion-familiar"],
    conexionOrdoDie:
      "Consagración y letanías del Sagrado Corazón acompañadas en Ordo Die.",
    disponible: false,
  },
];

export function getColeccion(slug: string): ColeccionTematica | undefined {
  return COLECCIONES_TEMATICAS.find((c) => c.slug === slug);
}
