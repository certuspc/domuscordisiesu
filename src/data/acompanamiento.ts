import type { CategoriaId, EtapaId } from "@/data/taxonomia";

export type PlanAcompanamiento = {
  slug: string;
  titulo: string;
  descripcion: string;
  modalidad: string;
  categoria: CategoriaId;
  etapa: EtapaId;
  entregable: string;
  obraId: string;
};

export const ACOMPANAMIENTO_INTRO = {
  titulo: "Familia y acompañamiento",
  bajada:
    "Acompañamiento remoto a medida para padres y familias que desean ordenar la educación de sus hijos, la vida de oración y la organización del hogar.",
} as const;

export const PLANES_ACOMPANAMIENTO: PlanAcompanamiento[] = [
  {
    slug: "plan-educacion-clasica-familia",
    titulo: "Plan de educación clásica para una familia",
    descripcion:
      "Diagnóstico familiar y diseño de un plan claro para incorporar la educación clásica en casa, con criterios de lectura, hábitos y etapas.",
    modalidad: "Remoto a medida",
    categoria: "educacion-clasica",
    etapa: "educacion-clasica",
    entregable: "Itinerario personalizado",
    obraId: "escuela-de-atenas",
  },
  {
    slug: "itinerario-formacion-catolica",
    titulo: "Itinerario de formación católica",
    descripcion:
      "Recorrido ordenado para padres y matrimonios que desean profundizar en la doctrina, la Sagrada Escritura y la Tradición de la Iglesia.",
    modalidad: "Remoto a medida",
    categoria: "educacion-catolica",
    etapa: "fe-espiritualidad",
    entregable: "Hoja de ruta doctrinal",
    obraId: "anunciacion-fra-angelico",
  },
  {
    slug: "organizacion-educacion-en-casa",
    titulo: "Organización de un programa en casa",
    descripcion:
      "Acompañamiento para estructurar horarios, espacios, ritmos diarios sin pantallas y responsabilidades compatibles con la vida real del hogar.",
    modalidad: "Remoto a medida",
    categoria: "familia-y-crianza",
    etapa: "cambio-mentalidad",
    entregable: "Estructura semanal del hogar",
    obraId: "sagrada-familia-pajarito",
  },
  {
    slug: "plan-lectoescritura-segun-edad",
    titulo: "Plan de lectoescritura según la edad",
    descripcion:
      "Orientación específica para iniciar o fortalecer el aprendizaje de la lectura y la escritura adaptado al ritmo de cada niño.",
    modalidad: "Remoto a medida",
    categoria: "educacion-clasica",
    etapa: "educacion-clasica",
    entregable: "Plan progresivo de lectura",
    obraId: "santa-ana-ensenando-virgen",
  },
  {
    slug: "plan-formacion-en-virtudes",
    titulo: "Plan de formación en virtudes",
    descripcion:
      "Trabajo personalizado sobre el carácter, los temperamentos y la adquisición de hábitos y virtudes en los hijos.",
    modalidad: "Remoto a medida",
    categoria: "familia-y-crianza",
    etapa: "educacion-clasica",
    entregable: "Guía práctica por temperamento",
    obraId: "san-jose-carpintero",
  },
  {
    slug: "organizacion-vida-oracion-familiar",
    titulo: "Organización de la vida de oración familiar",
    descripcion:
      "Acompañamiento para instaurar en casa el oratorio doméstico, el rezo del Rosario, la bendición de la mesa y la vivencia del año litúrgico.",
    modalidad: "Remoto a medida",
    categoria: "vida-espiritual",
    etapa: "cultura-hogar",
    entregable: "Regla de oración familiar",
    obraId: "angelus-millet",
  },
  {
    slug: "plan-estudio-catecismo",
    titulo: "Plan de estudio de catecismo",
    descripcion:
      "Selección de materiales y secuencia de enseñanza del Catecismo adaptada a las edades de los hijos y a la preparación sacramental.",
    modalidad: "Remoto a medida",
    categoria: "educacion-catolica",
    etapa: "fe-espiritualidad",
    entregable: "Cronograma familiar de catequesis",
    obraId: "anunciacion-fra-angelico",
  },
  {
    slug: "programas-personalizados-padres",
    titulo: "Programas personalizados para padres",
    descripcion:
      "Seguimiento periódico para matrimonios que buscan acompañamiento continuo en la misión educativa y espiritual de su familia.",
    modalidad: "Remoto a medida",
    categoria: "familia-y-crianza",
    etapa: "cambio-mentalidad",
    entregable: "Sesiones de seguimiento",
    obraId: "sagrada-familia-pajarito",
  },
  {
    slug: "orientacion-itinerario-educativo-familiar",
    titulo: "Orientación para organizar el itinerario familiar",
    descripcion:
      "Primera consulta de claridad para familias que no saben por dónde empezar y necesitan ordenar prioridades y recursos.",
    modalidad: "Remoto a medida",
    categoria: "familia-y-crianza",
    etapa: "cambio-mentalidad",
    entregable: "Mapa inicial de prioridades",
    obraId: "san-jose-carpintero",
  },
];

export const LEGACY_FORMACION_A_ACOMPANAMIENTO: Record<string, string> = {
  "formacion-familiar-cristiana": "programas-personalizados-padres",
  "educacion-clasica-en-el-hogar": "plan-educacion-clasica-familia",
  "alfabetizacion-y-lectoescritura": "plan-lectoescritura-segun-edad",
  "formacion-religiosa-y-catequesis-familiar": "plan-estudio-catecismo",
};
