export type TemporadaActiva = {
  id: string;
  etiqueta: string;
  titulo: string;
  bajada: string;
  coleccionSlug: string;
  productoSlugs: string[];
  ctaTexto: string;
};

/**
 * Calcula la campaña o tiempo litúrgico activo según la fecha actual,
 * para que la Tienda y la Home destaquen dinámicamente la zafra correspondiente.
 */
export function getTemporadaActual(fecha: Date = new Date()): TemporadaActiva {
  const mes = fecha.getMonth() + 1; // 1..12
  const dia = fecha.getDate();

  // Adviento y Navidad (25 nov – 6 ene)
  if ((mes === 11 && dia >= 25) || mes === 12 || (mes === 1 && dia <= 6)) {
    return {
      id: "navidad",
      etiqueta: "Especial de temporada",
      titulo: "La Navidad ya llegó",
      bajada:
        "Materiales digitales para preparar el pesebre, la Corona de Adviento y la decoración cristiana del hogar en familia.",
      coleccionSlug: "navidad-en-familia",
      productoSlugs: [
        "kit-completo-navidad",
        "pesebres-para-armar",
        "adviento-en-familia",
        "decoracion-navidena-hogar",
        "navidad-para-regalar",
        "navidad-para-aprender",
      ],
      ctaTexto: "Ver especial de Navidad",
    };
  }

  // Inicio del año escolar (15 ene – 28 feb)
  if ((mes === 1 && dia >= 15) || mes === 2) {
    return {
      id: "inicio-escolar",
      etiqueta: "Especial de temporada",
      titulo: "Inicio del año en familia",
      bajada:
        "Guías prácticas para ordenar los hábitos del hogar, dejar las pantallas y planificar las primeras letras y lecturas.",
      coleccionSlug: "inicio-del-ano-escolar",
      productoSlugs: [
        "kit-cambio-de-mentalidad",
        "kit-fundamentos-educacion-clasica",
        "coleccion-formacion-de-la-familia",
        "alfabetizacion-ordenada-en-casa",
      ],
      ctaTexto: "Ver materiales de inicio de año",
    };
  }

  // Cuaresma y Semana Santa (marzo – mediados de abril)
  if (mes === 3 || (mes === 4 && dia <= 20)) {
    return {
      id: "cuaresma",
      etiqueta: "Tiempo litúrgico",
      titulo: "Cuaresma y Semana Santa en el hogar",
      bajada:
        "Recursos para acompañar la oración familiar, el Catecismo y la vida espiritual durante la preparación pascual.",
      coleccionSlug: "coleccion-de-cuaresma",
      productoSlugs: [
        "kit-fe-y-vida-espiritual",
        "oratorio-y-oracion-familiar",
        "catecismo-san-pio-x-en-familia",
        "latin-y-oraciones-en-familia",
      ],
      ctaTexto: "Ver materiales espirituales",
    };
  }

  // Mes de María (mayo)
  if (mes === 5) {
    return {
      id: "mes-de-maria",
      etiqueta: "Mes de María",
      titulo: "Mayo con la Santísima Virgen",
      bajada:
        "Guías de Rosario en familia, oraciones tradicionales en latín y cantos marianos para el hogar.",
      coleccionSlug: "mes-de-maria",
      productoSlugs: [
        "oratorio-y-oracion-familiar",
        "latin-y-oraciones-en-familia",
        "himnos-y-cantos-tradicionales",
        "kit-fe-y-vida-espiritual",
      ],
      ctaTexto: "Ver propuestas del Mes de María",
    };
  }

  // Mes del Sagrado Corazón (junio)
  if (mes === 6) {
    return {
      id: "sagrado-corazon",
      etiqueta: "Mes del Sagrado Corazón",
      titulo: "El Corazón de Jesús, rey del hogar",
      bajada:
        "Consagración familiar, oración cotidiana y formación del carácter y las virtudes cristianas en casa.",
      coleccionSlug: "mes-del-sagrado-corazon",
      productoSlugs: [
        "el-corazon-de-jesus-nuestro-hogar",
        "oratorio-y-oracion-familiar",
        "coleccion-formacion-de-la-familia",
        "kit-fe-y-vida-espiritual",
      ],
      ctaTexto: "Ver materiales del Sagrado Corazón",
    };
  }

  // Resto del año: Educación clásica y Santos
  return {
    id: "formacion-permanente",
    etiqueta: "Destacados de temporada",
    titulo: "Formación clásica y vida familiar",
    bajada:
      "Kits y guías prácticas para padres que buscan educar con profundidad, virtudes y raíces cristianas.",
    coleccionSlug: "coleccion-educacion-clasica",
    productoSlugs: [
      "kit-cambio-de-mentalidad",
      "kit-fundamentos-educacion-clasica",
      "coleccion-formacion-de-la-familia",
      "santos-modelos-de-virtud",
    ],
    ctaTexto: "Ver colección destacada",
  };
}
