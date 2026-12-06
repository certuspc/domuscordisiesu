import type { CategoriaId, EtapaId } from "@/data/taxonomia";

export type RecursoBase = {
  id: string;
  titulo: string;
  subtitulo: string;
  descripcion: string;
  categoria: CategoriaId;
  subcategoria: string;
  etapa: EtapaId;
  formato: "PDF";
  paginas: number | null;
  indice: string[];
  paraQuien: string;
  gratuito: boolean;
  archivo: string | null;
  portada: { src: string; ancho: number; alto: number; alt: string } | null;
  obraId: string | null;
};

export const RECURSOS_BASE: RecursoBase[] = [
  // =========================================================================
  // ETAPA 1 — DESPERTAR Y CAMBIO DE MENTALIDAD
  // =========================================================================
  {
    id: "el-corazon-de-jesus-nuestro-hogar",
    titulo: "El Corazón de Jesús, nuestro hogar",
    subtitulo: "Lecturas para la vida familiar.",
    descripcion:
      "Una invitación a profundizar en la misión de los padres, la educación cristiana y la formación de las almas.",
    categoria: "familia-y-crianza",
    subcategoria: "vida-familiar",
    etapa: "cambio-mentalidad",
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
    archivo: "/descargas/el-corazon-de-jesus-nuestro-hogar.pdf",
    portada: {
      src: "/materiales/portada-cuadernillo.jpg",
      ancho: 1317,
      alto: 1317,
      alt: "Portada del cuadernillo, con el Sagrado Corazón de Jesús",
    },
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "despertar-hogar-sin-pantallas",
    titulo: "Despertar del mundo digital: hogar sin pantallas",
    subtitulo: "Guía de cambio de mentalidad para recuperar la infancia y la atención.",
    descripcion:
      "Primer paso para padres que advierten cómo las pantallas dañan la imaginación, la voluntad y la vida familiar, y buscan alternativas reales y ordenadas para la casa.",
    categoria: "familia-y-crianza",
    subcategoria: "educacion-sin-pantallas",
    etapa: "cambio-mentalidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Por qué las pantallas no son neutras en la infancia",
      "Atención, asombro y vida interior: lo que está en juego",
      "Cómo hacer la transición en casa sin guerras diarias",
      "Alternativas concretas de juego, lectura y vida familiar",
    ],
    paraQuien:
      "Para cualquier padre o madre —creyente o en búsqueda— que quiere retirar las pantallas del centro de la vida infantil y recuperar un hogar humano.",
    gratuito: true,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "educar-personas-no-obreros",
    titulo: "Educar personas, no obreros",
    subtitulo: "Creencias limitantes y falencias de la educación contemporánea.",
    descripcion:
      "Análisis claro y directo de por qué el sistema educativo moderno reduce a la persona a pieza productiva y por qué recuperar el verdadero fin de la educación exige un cambio profundo de mentalidad.",
    categoria: "educacion-clasica",
    subcategoria: "filosofia",
    etapa: "cambio-mentalidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Instruir mano de obra vs. formar un ser humano pleno",
      "Las falsas promesas de la pedagogía moderna",
      "Naturalismo, progresismo y utilitarismo en la escuela actual",
      "Verdad, bien y felicidad: el verdadero propósito de educar",
    ],
    paraQuien:
      "Para padres y docentes que perciben que la educación actual está agotada y necesitan fundamentos claros para animarse a pensar distinto.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "escuela-de-atenas",
  },
  {
    id: "introduccion-realismo-tomista-padres",
    titulo: "Educar en la verdad y el bien: realismo tomista para padres",
    subtitulo: "Fundamentos filosóficos y psicológicos frente al relativismo moderno.",
    descripcion:
      "Introducción accesible para familias al realismo filosófico y la psicología tomista: conocer la realidad tal como es, ordenar la inteligencia y educar la voluntad.",
    categoria: "educacion-clasica",
    subcategoria: "filosofia",
    etapa: "cambio-mentalidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Qué es el realismo y por qué importa al educar",
      "Realismo tomista frente al existencialismo y el racionalismo",
      "Inteligencia, voluntad y pasiones en el niño",
      "La dimensión espiritual como parte inseparable de la realidad",
    ],
    paraQuien:
      "Para padres y educadores que desean comprender la base filosófica sólida detrás de la educación clásica y cristiana.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "escuela-de-atenas",
  },
  {
    id: "orden-y-habitos-del-hogar",
    titulo: "El orden del hogar: hábitos, autoridad y vida sin pantallas",
    subtitulo: "Criterios prácticos para construir un ambiente propicio para la virtud.",
    descripcion:
      "Propuesta ordenada para reorganizar ritmos diarios, autoridad paterna, buenos modales y responsabilidades domésticas como primer soporte de toda formación.",
    categoria: "familia-y-crianza",
    subcategoria: "organizacion-del-hogar",
    etapa: "cambio-mentalidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "El orden exterior como espejo del orden interior",
      "Autoridad paterna firme y serena",
      "Rutinas del día, descanso, mesa compartida y lectura",
      "Cómo sostener un hogar libre de pantallas",
    ],
    paraQuien:
      "Para matrimonios con hijos pequeños o en edad escolar que buscan orden práctico y serenidad en la vida doméstica.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "san-jose-carpintero",
  },

  // =========================================================================
  // ETAPA 2 — DESCUBRIMIENTO DE LA EDUCACIÓN CLÁSICA (FORMAR A LOS PADRES)
  // =========================================================================
  {
    id: "que-es-la-educacion-clasica",
    titulo: "Qué es la educación clásica y cómo formó civilizaciones",
    subtitulo: "Introducción integral para padres y educadores (enfoque no-curricular).",
    descripcion:
      "Una guía para descubrir qué entendían los antiguos y la tradición cristiana por educación: no un listado de materias modernas, sino la formación de las potencias del alma en lo bueno, lo bello y lo verdadero.",
    categoria: "educacion-clasica",
    subcategoria: "inteligencia-y-virtudes",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Qué es —y qué no es— la educación clásica",
      "Artes liberales vs. enseñanza utilitaria",
      "El papel insustituible de los padres como primeros educadores",
      "Cómo empezar a vivir este enfoque en casa sin abrumarse",
    ],
    paraQuien:
      "Para padres y profesores que quieren entender el enfoque clásico antes de elegir libros, métodos o itinerarios.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "escuela-de-atenas",
  },
  {
    id: "trivium-para-padres",
    titulo: "El Trivium en el hogar: gramática, lógica y retórica",
    subtitulo: "Comprender las tres artes del pensamiento y el lenguaje.",
    descripcion:
      "Explicación clara para adultos sobre el sentido clásico del Trivium y cómo acompaña la maduración natural de la memoria, el juicio crítico y la expresión en los hijos.",
    categoria: "educacion-clasica",
    subcategoria: "trivium",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Las tres artes liberales del lenguaje",
      "Gramática: asombro, palabras y fundamentos reales",
      "Lógica: aprender a razonar con rigor y descubrir la verdad",
      "Retórica: comunicar lo verdadero con belleza y persuasión",
    ],
    paraQuien:
      "Para padres y educadores que desean entender el Trivium en profundidad para orientar mejor la formación de sus hijos.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "escuela-de-atenas",
  },
  {
    id: "quadrivium-y-asombro",
    titulo: "El Quadrivium y el asombro ante la creación",
    subtitulo: "Sentido clásico de las matemáticas, las ciencias y la naturaleza.",
    descripcion:
      "Cómo la tradición clásica entendía el número, la geometría, la música y el cosmos: no como cálculo mecánico sin sentido, sino como contemplación del orden creado.",
    categoria: "educacion-clasica",
    subcategoria: "quadrivium",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Por qué la antigüedad unía número, belleza y contemplación",
      "Aritmética, geometría, música y astronomía explicadas",
      "El conocimiento de la naturaleza desde el asombro infantil",
      "Diferencia entre ciencia realista y cientificismo moderno",
    ],
    paraQuien:
      "Para padres y educadores interesados en comprender el lugar de las artes cuantitativas y la naturaleza dentro de la educación clásica.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "escuela-de-atenas",
  },
  {
    id: "alfabetizacion-ordenada-en-casa",
    titulo: "Alfabetización y primeras letras con orden y claridad",
    subtitulo: "Orientación metodológica para enseñar a leer y escribir.",
    descripcion:
      "Criterios prácticos para acompañar los primeros aprendizajes de lectura y escritura: conciencia fonológica, relación sonido-letra, caligrafía y comprensión lectora sin improvisación.",
    categoria: "educacion-clasica",
    subcategoria: "trivium",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Madurez previa y preparación del oído y la mano",
      "Conciencia fonológica paso a paso",
      "Lectura ordenada, copia y caligrafía",
      "Errores frecuentes que dificultan la comprensión lectora",
    ],
    paraQuien:
      "Para padres con niños de 4 a 8 años que desean acompañar o enseñar las primeras letras en casa con método claro.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "santa-ana-ensenando-virgen",
  },
  {
    id: "literatura-e-historia-clasica",
    titulo: "Literatura, historia y geografía en la educación clásica",
    subtitulo: "Cómo despertar la imaginación moral y el sentido histórico.",
    descripcion:
      "Guía para padres sobre el valor formativo de los grandes relatos, la historia vista a la luz de la Providencia y la lectura en voz alta en familia.",
    categoria: "educacion-clasica",
    subcategoria: "literatura",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "La imaginación moral: por qué importan las buenas historias",
      "Cómo elegir libros frente a la literatura infantil banal",
      "Historia y geografía como memoria viva de la humanidad",
      "La lectura compartida en voz alta en el hogar",
    ],
    paraQuien:
      "Para familias que quieren construir una biblioteca doméstica sólida y formar el criterio literario e histórico desde la infancia.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "santa-ana-ensenando-virgen",
  },
  {
    id: "los-cuatro-temperamentos",
    titulo: "Los cuatro temperamentos",
    subtitulo: "Conocer la naturaleza de nuestros hijos.",
    descripcion:
      "Estudiaremos sus características, sus disposiciones naturales, sus fortalezas y sus inclinaciones. Aprenderemos a reconocerlas en nuestros hijos y a comprender cómo educar cada temperamento mediante la adquisición de las virtudes.",
    categoria: "familia-y-crianza",
    subcategoria: "formacion-del-caracter",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Qué es el temperamento y en qué se distingue del carácter",
      "Colérico, sanguíneo, melancólico y flemático en la infancia",
      "Fortalezas y puntos débiles de cada disposición natural",
      "Cómo educar cada temperamento mediante las virtudes",
    ],
    paraQuien:
      "Para padres y educadores que desean comprender la psicología clásica de sus hijos para corregir y orientar con justicia y caridad.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "san-jose-carpintero",
  },
  {
    id: "fasciculo-vida-verdadero-sentido",
    titulo: "Fascículo I · La vida y su verdadero sentido",
    subtitulo: "Serie Formación de la familia.",
    descripcion:
      "Desarrollo profundo sobre el fin último de la existencia humana y cómo esa verdad transforma cada decisión educativa de los padres.",
    categoria: "familia-y-crianza",
    subcategoria: "matrimonio",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "El fin del hombre y la vocación eterna",
      "Educar con la mirada puesta en la eternidad",
      "Preguntas de examen para el matrimonio",
    ],
    paraQuien:
      "Para padres que quieren dar fundamento doctrinal y espiritual a su proyecto familiar.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "fasciculo-orden-nuestros-amores",
    titulo: "Fascículo II · El orden de nuestros amores",
    subtitulo: "Serie Formación de la familia · El lugar de la familia.",
    descripcion:
      "Reflexión sobre el ordo amoris cristiano: Dios, el matrimonio, los hijos, el trabajo y las relaciones ordenadas dentro del hogar.",
    categoria: "familia-y-crianza",
    subcategoria: "vida-familiar",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Amar con orden según San Agustín y Santo Tomás",
      "Prioridad del vínculo matrimonial sobre el activismo",
      "El lugar propio de la familia frente al mundo",
    ],
    paraQuien:
      "Para matrimonios que buscan armonizar prioridades y proteger el núcleo familiar.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "fasciculo-infancia-tiempo-no-vuelve",
    titulo: "Fascículo III · La infancia: un tiempo que no vuelve",
    subtitulo: "Serie Formación de la familia.",
    descripcion:
      "Sobre la irrepetibilidad de los primeros años, la presencia real de los padres y la siembra silenciosa de los primeros hábitos.",
    categoria: "familia-y-crianza",
    subcategoria: "educacion-de-los-hijos",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "La dignidad y brevedad de la infancia",
      "Presencia paterna y materna en los años decisivos",
      "Cuidar la inocencia y el tiempo de juego",
    ],
    paraQuien:
      "Para padres de niños pequeños que desean aprovechar conscientemente esta etapa irrepetible.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "fasciculo-formacion-infancia",
    titulo: "Fascículo IV · La formación de la infancia",
    subtitulo: "Serie Formación de la familia · ¿Qué estamos construyendo?",
    descripcion:
      "Criterios prácticos para evaluar qué ambiente, ejemplos y referencias están moldeando el alma y la inteligencia de los hijos.",
    categoria: "familia-y-crianza",
    subcategoria: "virtudes-y-buenos-modales",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "¿Qué estamos construyendo en el alma de nuestros hijos?",
      "Buenos modales, respeto y dominio de sí",
      "Coherencia entre lo que decimos y lo que vivimos",
    ],
    paraQuien:
      "Para padres que buscan coherencia cotidiana en la formación de hábitos y modales.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "fasciculo-conocer-para-educar",
    titulo: "Fascículo VI · Conocer para educar",
    subtitulo: "Serie Formación de la familia · Formar el alma y el carácter.",
    descripcion:
      "Síntesis operativa para integrar el conocimiento de cada hijo con un plan realista de virtudes y vida cristiana.",
    categoria: "familia-y-crianza",
    subcategoria: "formacion-del-caracter",
    etapa: "educacion-clasica",
    formato: "PDF",
    paginas: null,
    indice: [
      "Virtudes cardinales en la vida infantil",
      "Corrección fraterna y corrección paterna",
      "Perseverancia de los padres en la formación diaria",
    ],
    paraQuien:
      "Para padres que desean unir conocimiento psicológico y dirección espiritual práctica en el hogar.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },

  // =========================================================================
  // ETAPA 3 — FE CATÓLICA Y VIDA ESPIRITUAL
  // =========================================================================
  {
    id: "catecismo-san-pio-x-en-familia",
    titulo: "Cómo enseñar el Catecismo de San Pío X en familia",
    subtitulo: "Guía práctica de catequesis doméstica para padres.",
    descripcion:
      "Orientación para padres que quieren asumir la formación doctrinal de sus hijos con claridad, memorización viva y fidelidad al Catecismo Mayor.",
    categoria: "educacion-catolica",
    subcategoria: "catecismo",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Por qué el Catecismo de San Pío X es un tesoro pedagógico",
      "Cómo organizar sesiones breves en familia según la edad",
      "Credo, Mandamientos y Sacramentos en la vida diaria",
      "Preparación próxima para Primera Comunión y Confirmación",
    ],
    paraQuien:
      "Para padres católicos que quieren transmitir la doctrina íntegra en casa con orden y sencillez.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "errores-modernos-frente-a-la-fe",
    titulo: "Errores modernos frente a la fe católica: guía para padres",
    subtitulo: "Naturalismo, racionalismo, progresismo y liberalismo explicados.",
    descripcion:
      "Herramienta de discernimiento y apologética familiar para reconocer las corrientes de pensamiento contrarias a la fe presentes en la cultura y la educación actual.",
    categoria: "educacion-catolica",
    subcategoria: "errores-doctrinales",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Por qué las ideas erróneas penetran el hogar sin que lo notemos",
      "Naturalismo, racionalismo y relativismo moral",
      "Progresismo y secularización de la infancia",
      "Respuestas claras desde el Magisterio y la Tradición",
    ],
    paraQuien:
      "Para padres y educadores que desean proteger el criterio de sus hijos y responder con firmeza y caridad.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "padres-y-doctores-guia-familiar",
    titulo: "Padres y Doctores de la Iglesia: maestros para el hogar",
    subtitulo: "Lecturas escogidas y guía introductoria de la Tradición.",
    descripcion:
      "Selección guiada de enseñanzas de los Padres y Doctores de la Iglesia sobre la familia, la educación de los hijos y el amor a la sabiduría.",
    categoria: "educacion-catolica",
    subcategoria: "padres-y-doctores",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "San Juan Crisóstomo sobre la pequeña Iglesia doméstica",
      "San Agustín y la educación de la voluntad",
      "Santo Tomás de Aquino y la virtud de la estudiosidad",
    ],
    paraQuien:
      "Para padres que buscan beber directamente de las fuentes seguras de la Tradición católica.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "santos-modelos-de-virtud",
    titulo: "Santos: modelos de virtud para formar el carácter",
    subtitulo: "Vidas de santos y fichas de estudio para leer en familia.",
    descripcion:
      "Recopilación de biografías breves, preguntas de diálogo y fichas imprimibles para que los hijos descubran modelos reales de fortaleza, pureza y caridad.",
    categoria: "santos",
    subcategoria: "vidas-de-santos",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Por qué los niños necesitan héroes verdaderos",
      "Vidas y fichas de santos patronos de la familia y el estudio",
      "Actividades de conversación y memoria por edades",
    ],
    paraQuien:
      "Para familias que quieren poblar la imaginación de sus hijos con ejemplos luminosos de santidad.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "san-jose-carpintero",
  },
  {
    id: "calendario-y-actividades-de-santos",
    titulo: "Calendario familiar de santos y actividades por edades",
    subtitulo: "Acompañar las fiestas de los santos durante todo el año.",
    descripcion:
      "Guía mensual con celebraciones de santos destacados y propuestas sencillas por edades para vincular la vida cotidiana con la Iglesia triunfante.",
    categoria: "santos",
    subcategoria: "calendario-de-santos",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Cómo integrar el santoral en la semana familiar",
      "Selección de santos del año con fichas rápidas",
      "Actividades según etapa (primera infancia y escolares)",
    ],
    paraQuien:
      "Para familias que buscan celebrar los días de santos de forma práctica y sin complicaciones.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "san-jose-carpintero",
  },
  {
    id: "latin-y-oraciones-en-familia",
    titulo: "Latín eclesiástico en el hogar: primeras oraciones",
    subtitulo: "Padrenuestro, Avemaría, Gloria y vocabulario cristiano bilingüe.",
    descripcion:
      "Material introductorio con pronunciación eclesiástica, texto latín-español y láminas para comenzar a rezar en la lengua sagrada de la Iglesia.",
    categoria: "lenguas-y-cultura-cristiana",
    subcategoria: "oraciones-en-latin",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Guía breve de pronunciación romana",
      "Oraciones cotidianas en latín y español",
      "Tarjetas y láminas imprimibles para el oratorio",
    ],
    paraQuien:
      "Para familias sin conocimiento previo de latín que desean incorporarlo con naturalidad en la oración diaria.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "santa-ana-ensenando-virgen",
  },
  {
    id: "himnos-y-cantos-tradicionales",
    titulo: "Himnos y cantos tradicionales de la cultura cristiana",
    subtitulo: "Repertorio familiar para rezar cantando y memorizar en casa.",
    descripcion:
      "Antología de himnos clásicos de la Iglesia y cantos cristianos para acompañar las mañanas, la mesa y los tiempos litúrgicos.",
    categoria: "lenguas-y-cultura-cristiana",
    subcategoria: "himnos-y-cantos",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "El valor formativo de la música sacra en la infancia",
      "Himnos fundamentales en latín y español",
      "Consejos para memorizar en familia sin pantallas",
    ],
    paraQuien:
      "Para familias que quieren recuperar el canto cotidiano en casa como escuela de belleza y piedad.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "angelus-millet",
  },
  {
    id: "oratorio-y-oracion-familiar",
    titulo: "El oratorio doméstico y la vida de oración familiar",
    subtitulo: "Rosario, consagración al Sagrado Corazón y devociones cotidianas.",
    descripcion:
      "Guía práctica para armar un rincón de oración en casa, sostener el Santo Rosario con niños y consagrar el hogar al Sagrado Corazón de Jesús.",
    categoria: "vida-espiritual",
    subcategoria: "oracion-familiar",
    etapa: "fe-espiritualidad",
    formato: "PDF",
    paginas: null,
    indice: [
      "Cómo disponer el oratorio familiar con sencillez y decoro",
      "Oraciones de la mañana, bendición de la mesa y examen nocturno",
      "Cómo rezar el Rosario en familia con hijos pequeños",
      "Consagración del hogar al Sagrado Corazón de Jesús",
    ],
    paraQuien:
      "Para familias que desean que la oración deje de ser esporádica y se vuelva el corazón del día.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrado-corazon-batoni",
  },

  // =========================================================================
  // ETAPA 4 — CULTURA CATÓLICA DEL HOGAR (16 PIEZAS BASE DEL KIT DE NAVIDAD)
  // =========================================================================
  {
    id: "navidad-calendario-adviento",
    titulo: "Calendario y actividades de Adviento",
    subtitulo: "Pieza del Kit de Navidad · Preparar el corazón día a día.",
    descripcion:
      "Calendario imprimible con propósitos diarios, pequeñas renuncias, oraciones y gestos de caridad para vivir las cuatro semanas de Adviento con sentido sobrenatural.",
    categoria: "liturgia-y-calendario",
    subcategoria: "adviento",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Calendario ilustrado día por día",
      "Propósitos de virtud y pequeñas mortificaciones",
      "Guía breve para padres sobre el espíritu del Adviento",
    ],
    paraQuien:
      "Para familias que buscan sustituir el calendario comercial por una verdadera espera cristiana de la Navidad.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "navidad-corona-adviento",
    titulo: "Corona de Adviento: guía y oraciones semanales",
    subtitulo: "Pieza del Kit de Navidad · Liturgia doméstica de cada domingo.",
    descripcion:
      "Manual práctico para armar la Corona de Adviento en familia y guía de lecturas, bendición y oraciones al encender cada vela.",
    categoria: "liturgia-y-calendario",
    subcategoria: "adviento",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Simbolismo cristiano de la Corona de Adviento",
      "Rito familiar para los cuatro domingos",
      "Oraciones breves para rezar con niños",
    ],
    paraQuien:
      "Para familias que quieren instaurar el rezo semanal junto a la Corona de Adviento.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "navidad-actividades-diarias",
    titulo: "Actividades diarias de Adviento y Navidad",
    subtitulo: "Pieza del Kit de Navidad · Dinámicas breves sin pantallas.",
    descripcion:
      "Propuestas cotidianas para compartir en familia durante diciembre: lecturas breves, gestos de servicio, preparación del pesebre y memoria de la historia sagrada.",
    categoria: "liturgia-y-calendario",
    subcategoria: "adviento",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Lecturas diarias breves de la espera del Mesías",
      "Buenas obras en casa para preparar el pesebre del corazón",
      "Actividades de sobremesa y tarde en familia",
    ],
    paraQuien:
      "Para familias con niños que quieren llenar diciembre de gestos cristianos concretos.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "navidad-dibujos-colorear",
    titulo: "Dibujos navideños tradicionales para colorear",
    subtitulo: "Pieza del Kit de Navidad · Escenas sagradas y tradición.",
    descripcion:
      "Láminas para colorear centradas en la Anunciación, el Nacimiento, los pastores, los Reyes Magos y los ángeles.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Escenas de la infancia de Jesús para colorear",
      "Breve explicación de cada escena para comentar en familia",
    ],
    paraQuien:
      "Para niños pequeños y en edad escolar que disfrutan pintar mientras escuchan relatos navideños.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "navidad-villancicos",
    titulo: "Memorización de villancicos tradicionales",
    subtitulo: "Pieza del Kit de Navidad · Cantos cristianos del Nacimiento.",
    descripcion:
      "Cancionero familiar de villancicos católicos tradicionales con letras completas, notas de origen y propuesta para memorizarlos juntos junto al pesebre.",
    categoria: "lenguas-y-cultura-cristiana",
    subcategoria: "himnos-y-cantos",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Selección de villancicos tradicionales en español y latín",
      "Guía para memorizar en familia durante Adviento y Navidad",
    ],
    paraQuien:
      "Para familias que quieren cantar alrededor del pesebre y transmitir la música navideña verdadera.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "angelus-millet",
  },
  {
    id: "navidad-actividades-artisticas",
    titulo: "Actividades artísticas de Navidad",
    subtitulo: "Pieza del Kit de Navidad · Contemplar y crear lo bello.",
    descripcion:
      "Propuestas de apreciación de arte sacro navideño y creación artística infantil inspirada en grandes maestros cristianos.",
    categoria: "educacion-clasica",
    subcategoria: "inteligencia-y-virtudes",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Observación guiada de pinturas clásicas de la Natividad",
      "Ejercicios artísticos por edades para expresar lo contemplado",
    ],
    paraQuien:
      "Para padres que buscan cultivar el sentido de la belleza en sus hijos durante el tiempo de Navidad.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "navidad-manualidades",
    titulo: "Manualidades navideñas para hacer en familia",
    subtitulo: "Pieza del Kit de Navidad · Trabajo manual y creatividad sin pantallas.",
    descripcion:
      "Proyectos recortables y manuales pensados para hacer entre padres e hijos con materiales simples del hogar.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Proyectos manuales paso a paso",
      "Plantillas listas para imprimir en hoja A4",
    ],
    paraQuien:
      "Para tardes en familia de Adviento y Navidad trabajando juntos con las manos.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "san-jose-carpintero",
  },
  {
    id: "navidad-pesebres-armar",
    titulo: "Kit 3D - Pesebre Familiar: modelos para armar",
    subtitulo:
      "Pieza del Kit de Navidad · Figuras recortables, pesebre de mesa y pop-up 3D.",
    descripcion:
      "Un material para vivir juntos la espera del Nacimiento de Jesús: papá, mamá y hermanos recortan, arman y decoran el hogar mientras acompañan a la Virgen María. Incluye figuras del pesebre, pesebre plegable y pesebre tridimensional pop-up.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: 21,
    indice: [
      "Carta a la familia y materiales necesarios",
      "Nuestro pesebre: figuras para recortar y armar",
      "Guirnalda navideña del pesebre",
      "Letras «Feliz Navidad» para colgar",
      "Pesebre de mesa plegable",
      "Ángeles para armar",
      "Estampas y lemas: IHS, Christus natus est, Pax huic domui",
      "Adornos navideños para el árbol",
      "Pesebre tridimensional pop-up",
    ],
    paraQuien:
      "Para familias con niños que quieren preparar juntos la casa y el corazón para recibir al Niño Jesús. Se imprime en hojas A4.",
    gratuito: false,
    archivo: null,
    portada: {
      src: "/materiales/kit-3d-pesebre-familiar.jpg",
      ancho: 1200,
      alto: 1200,
      alt: "Portada del Kit 3D - Pesebre Familiar: la Sagrada Familia en el pesebre, con el buey, el burro y un cordero",
    },
    obraId: null,
  },
  {
    id: "navidad-postales",
    titulo: "Postales navideñas católicas para regalar",
    subtitulo: "Pieza del Kit de Navidad · Recuperar el saludo cristiano escrito.",
    descripcion:
      "Colección de postales imprimibles con motivos cristianos tradicionales para felicitar la Navidad a familiares, padrinos y amigos.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Postales ilustradas listas para imprimir y doblar",
      "Fórmulas y deseos navideños cristianos para escribir en familia",
    ],
    paraQuien:
      "Para familias que desean enseñar a sus hijos la gratitud y la alegría de regalar mensajes escritos con sentido cristiano.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "navidad-stickers",
    titulo: "Stickers y estampas navideñas cristianas",
    subtitulo: "Pieza del Kit de Navidad · Lemas IHS, Christus natus est y Pax huic domui.",
    descripcion:
      "Planillas imprimibles para papel autoadhesivo o cartulina con sellos cristianos tradicionales para regalos, cuadernos y decoraciones.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Sellos circulares y etiquetas de regalo",
      "Estampas con lemas cristianos en latín",
    ],
    paraQuien:
      "Para envolver obsequios, acompañar cartas y ambientar el material escolar o familiar en diciembre.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrado-corazon-batoni",
  },
  {
    id: "navidad-decoraciones-hogar",
    titulo: "Decoraciones navideñas cristianas para el hogar",
    subtitulo: "Pieza del Kit de Navidad · Ambientación sobria y tradicional.",
    descripcion:
      "Conjunto de piezas decorativas imprimibles para vestir la casa con símbolos verdaderamente navideños, lejos de la estética comercial.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Banderines y adornos con simbología cristiana",
      "Indicaciones de impresión en cartulina y armado sencillo",
    ],
    paraQuien:
      "Para familias que buscan una decoración navideña clásica, elegante y centrada en el Nacimiento de Cristo.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "navidad-centros-mesa",
    titulo: "Centros de mesa de Adviento y Navidad",
    subtitulo: "Pieza del Kit de Navidad · La mesa familiar como altar cotidiano.",
    descripcion:
      "Elementos imprimibles y sugerencias naturales para armar centros de mesa significativos durante Adviento, Nochebuena y la Octava de Navidad.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Piezas centrales y tarjetones con citas de Escritura",
      "Guía visual para combinar con velas y ramas naturales",
    ],
    paraQuien:
      "Para familias que cuidan el sentido sagrado y festivo de la mesa compartida.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "benedicite-chardin",
  },
  {
    id: "navidad-angeles",
    titulo: "Ángeles navideños para armar y decorar",
    subtitulo: "Pieza del Kit de Navidad · Gloria in excelsis Deo.",
    descripcion:
      "Modelos de ángeles tridimensionales y colgantes para armar con niños, ideales para acompañar el pesebre, el árbol o el oratorio.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Ángeles de pie y colgantes para recortar",
      "Citas de alabanza angelical para recordar en familia",
    ],
    paraQuien:
      "Para familias con niños que disfrutan armar figuras para el pesebre y el hogar.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "anunciacion-fra-angelico",
  },
  {
    id: "navidad-laminas-enmarcar",
    titulo: "Láminas navideñas sacras para enmarcar",
    subtitulo: "Pieza del Kit de Navidad · Belleza clásica para las paredes del hogar.",
    descripcion:
      "Láminas de alta resolución con estética clásica y tipografía tradicional listas para imprimir y enmarcar en el living, el comedor o el oratorio.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Láminas con lemas latinos e hispanos de Navidad",
      "Recomendaciones de papel y enmarcado clásico",
    ],
    paraQuien:
      "Para familias y para regalar belleza cristiana duradera a otros hogares.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
  {
    id: "navidad-colgantes-puertas",
    titulo: "Colgantes navideños para puertas",
    subtitulo: "Pieza del Kit de Navidad · Pax huic domui al entrar en casa.",
    descripcion:
      "Colgantes y señales de bienvenida cristianas para las puertas de la casa y de las habitaciones durante el tiempo navideño.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Modelos de bienvenida con bendiciones del hogar",
      "Versiones para la puerta principal y dormitorios",
    ],
    paraQuien:
      "Para anunciar desde la entrada del hogar la alegría del Nacimiento del Señor.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "angelus-millet",
  },
  {
    id: "navidad-guirnaldas",
    titulo: "Guirnaldas navideñas del pesebre",
    subtitulo: "Pieza del Kit de Navidad · Figuras y letras para colgar.",
    descripcion:
      "Guirnaldas temáticas con escenas del pesebre y letras «Feliz Navidad» para confeccionar en familia con hilo y cartulina.",
    categoria: "liturgia-y-calendario",
    subcategoria: "navidad",
    etapa: "cultura-hogar",
    formato: "PDF",
    paginas: null,
    indice: [
      "Guirnalda ilustrada de la Natividad",
      "Letras tradicionales «Feliz Navidad» para colgar",
    ],
    paraQuien:
      "Para ambientar la casa en familia preparando la llegada del Niño Jesús.",
    gratuito: false,
    archivo: null,
    portada: null,
    obraId: "sagrada-familia-pajarito",
  },
];

export function getRecurso(id: string): RecursoBase {
  const recurso = RECURSOS_BASE.find((r) => r.id === id);
  if (!recurso) {
    throw new Error(`Recurso inexistente: ${id}`);
  }
  return recurso;
}
