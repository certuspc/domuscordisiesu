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
  titulo: "Familia y acompañamiento personalizado",
  bajada:
    "No todo se resuelve con un descargable. Acompañamos a cada familia de forma personal para diseñar un itinerario realista según sus hijos, su momento espiritual y la organización de su hogar.",
} as const;

export const PLANES_ACOMPANAMIENTO: PlanAcompanamiento[] = [
  {
    slug: "plan-educacion-clasica-familia",
    titulo: "Plan de educación clásica para una familia",
    descripcion:
      "Diagnóstico familiar y diseño de un plan comprensible para incorporar los principios de la educación clásica en casa, con criterios de lectura, hábitos y etapas.",
    modalidad: "A medida · Remota 1 a 1",
    categoria: "educacion-clasica",
    etapa: "educacion-clasica",
    entregable: "Propuesta e itinerario personalizado",
    obraId: "escuela-de-atenas",
  },
  {
    slug: "itinerario-formacion-catolica",
    titulo: "Itinerario de formación católica",
    descripcion:
      "Recorrido ordenado para padres y matrimonios que desean profundizar en la doctrina, la Sagrada Escritura y la Tradición de la Iglesia.",
    modalidad: "A medida · Remota 1 a 1",
    categoria: "educacion-catolica",
    etapa: "fe-espiritualidad",
    entregable: "Hoja de ruta doctrinal y lecturas",
    obraId: "anunciacion-fra-angelico",
  },
  {
    slug: "organizacion-educacion-en-casa",
    titulo: "Organización de un programa de educación en casa",
    descripcion:
      "Acompañamiento para estructurar horarios, espacios, ritmos diarios sin pantallas y responsabilidades familiares compatibles con la vida real del hogar.",
    modalidad: "A medida · Remota 1 a 1",
    categoria: "familia-y-crianza",
    etapa: "cambio-mentalidad",
    entregable: "Estructura semanal del hogar",
    obraId: "sagrada-familia-pajarito",
  },
  {
    slug: "plan-lectoescritura-segun-edad",
    titulo: "Plan de lectoescritura según la edad",
    descripcion:
      "Orientación específica para iniciar o fortalecer el aprendizaje de la lectura y la escritura con método clásico adaptado al ritmo de cada niño.",
    modalidad: "A medida · Remota 1 a 1",
    categoria: "educacion-clasica",
    etapa: "educacion-clasica",
    entregable: "Plan progresivo de alfabetización",
    obraId: "santa-ana-ensenando-virgen",
  },
  {
    slug: "plan-formacion-en-virtudes",
    titulo: "Plan de formación en virtudes",
    descripcion:
      "Trabajo personalizado sobre el carácter, los temperamentos y la adquisición de hábitos y virtudes en los hijos a la luz de la psicología tomista.",
    modalidad: "A medida · Remota 1 a 1",
    categoria: "familia-y-crianza",
    etapa: "educacion-clasica",
    entregable: "Guía práctica por temperamento y edad",
    obraId: "san-jose-carpintero",
  },
  {
    slug: "organizacion-vida-oracion-familiar",
    titulo: "Organización de la vida de oración familiar",
    descripcion:
      "Acompañamiento para instaurar en casa el oratorio doméstico, el rezo del Rosario, la bendición de la mesa y la vivencia del año litúrgico.",
    modalidad: "A medida · Remota 1 a 1",
    categoria: "vida-espiritual",
    etapa: "cultura-hogar",
    entregable: "Regla de oración familiar",
    obraId: "angelus-millet",
  },
  {
    slug: "plan-estudio-catecismo",
    titulo: "Plan de estudio de catecismo",
    descripcion:
      "Selección de materiales y secuencia de enseñanza del Catecismo de San Pío X adaptada a las edades de los hijos y a la preparación sacramental.",
    modalidad: "A medida · Remota 1 a 1",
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
    modalidad: "Acompañamiento periódico · 1 a 1",
    categoria: "familia-y-crianza",
    etapa: "cambio-mentalidad",
    entregable: "Sesiones de seguimiento y revisión",
    obraId: "sagrada-familia-pajarito",
  },
  {
    slug: "orientacion-itinerario-educativo-familiar",
    titulo: "Orientación para organizar un itinerario educativo familiar",
    descripcion:
      "Primera consulta de claridad para familias que no saben por dónde empezar (pantallas, cambio de mentalidad, recursos o cursos) y necesitan un mapa concreto.",
    modalidad: "Sesión diagnóstica · 1 a 1",
    categoria: "familia-y-crianza",
    etapa: "cambio-mentalidad",
    entregable: "Mapa inicial de prioridades y recursos",
    obraId: "san-jose-carpintero",
  },
];

export const LEGACY_FORMACION_A_ACOMPANAMIENTO: Record<string, string> = {
  "formacion-familiar-cristiana": "programas-personalizados-padres",
  "educacion-clasica-en-el-hogar": "plan-educacion-clasica-familia",
  "alfabetizacion-y-lectoescritura": "plan-lectoescritura-segun-edad",
  "formacion-religiosa-y-catequesis-familiar": "plan-estudio-catecismo",
};
