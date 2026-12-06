export type ArticuloBlog = {
  slug: string;
  titulo: string;
  resumen: string;
  categoria: string;
  fecha: string;
  lecturaMin: number;
  obraId: string;
  secciones: { subtitulo: string; parrafos: string[] }[];
  productosRelacionados: string[];
};

export const ARTICULOS_BLOG: ArticuloBlog[] = [
  {
    slug: "infancia-sin-pantallas-por-donde-empezar",
    titulo: "Infancia sin pantallas: por dónde empezar sin guerras en casa",
    resumen:
      "Por qué retirar las pantallas no consiste solo en prohibir, sino en devolverle al hogar juego real, lectura y presencia.",
    categoria: "Familia y crianza",
    fecha: "2026-12-01",
    lecturaMin: 4,
    obraId: "sagrada-familia-pajarito",
    secciones: [
      {
        subtitulo: "El problema no es solo el tiempo frente a la pantalla",
        parrafos: [
          "Cuando un niño se acostumbra al estímulo rápido y pasivo de una pantalla, el mundo real comienza a parecerle lento y aburrido. Se resiente la capacidad de asombro, la paciencia para escuchar un cuento y el gusto por el juego manual.",
          "Por eso, quitar pantallas sin ofrecer un ambiente humano rico suele generar resistencia. El hogar necesita recuperar ritmo, conversación y actividades concretas.",
        ],
      },
      {
        subtitulo: "Tres pasos simples para empezar esta semana",
        parrafos: [
          "Primero, establecer horarios y espacios sin dispositivos (la mesa compartida, los dormitorios y las mañanas). Segundo, tener a mano materiales simples: libros ilustrados, lápices, tijeras, cartulina y juegos de mesa.",
          "Tercero, acompañar con presencia: diez minutos de lectura en voz alta o de trabajo manual compartido valen más que horas de entretenimiento digital.",
        ],
      },
    ],
    productosRelacionados: [
      "despertar-hogar-sin-pantallas",
      "kit-cambio-de-mentalidad",
      "el-corazon-de-jesus-nuestro-hogar",
    ],
  },
  {
    slug: "que-es-realmente-la-educacion-clasica",
    titulo: "Qué es realmente la educación clásica (y qué no es)",
    resumen:
      "Educar no es fabricar piezas productivas, sino formar la inteligencia en la verdad y el corazón en el bien.",
    categoria: "Educación clásica",
    fecha: "2026-11-28",
    lecturaMin: 5,
    obraId: "escuela-de-atenas",
    secciones: [
      {
        subtitulo: "Más allá de las materias y los exámenes",
        parrafos: [
          "Muchas veces se confunde la educación clásica con añadir latín o libros antiguos a un esquema escolar moderno. Sin embargo, su diferencia es más profunda: responde a una pregunta distinta sobre qué es el hombre y para qué vive.",
          "Mientras la pedagogía contemporánea suele enfocarse en competencias utilitarias, la tradición clásica busca perfeccionar las potencias propias de la persona: la inteligencia que busca lo verdadero y la voluntad que ama lo bueno.",
        ],
      },
      {
        subtitulo: "Cómo la viven los padres en el hogar",
        parrafos: [
          "Todo padre puede empezar hoy mismo cuidando el lenguaje en casa, leyendo grandes historias en voz alta, enseñando a observar la naturaleza y vinculando cada aprendizaje con el orden de la creación.",
        ],
      },
    ],
    productosRelacionados: [
      "educar-personas-no-obreros",
      "que-es-la-educacion-clasica",
      "kit-fundamentos-educacion-clasica",
    ],
  },
  {
    slug: "vivir-adviento-y-navidad-en-familia",
    titulo: "Cómo vivir el Adviento y la Navidad en el centro del hogar",
    resumen:
      "Pequeños ritos domésticos —Corona, pesebre, cantos y obras concretas— para custodiar el sentido cristiano de diciembre.",
    categoria: "Liturgia y calendario",
    fecha: "2026-12-03",
    lecturaMin: 4,
    obraId: "anunciacion-fra-angelico",
    secciones: [
      {
        subtitulo: "Recuperar la espera antes de la fiesta",
        parrafos: [
          "El mundo adelanta la Navidad comercial en noviembre y la olvida el 26 de diciembre. La Iglesia, en cambio, nos propone cuatro semanas de espera vigilante: el Adviento.",
          "Encender cada domingo la vela de la Corona de Adviento, rezar una oración breve y ofrecer un pequeño propósito diario cambia por completo el clima espiritual de la casa.",
        ],
      },
      {
        subtitulo: "El pesebre como escuela para los hijos",
        parrafos: [
          "Recortar y armar juntos el pesebre, memorizar un villancico tradicional y preparar postales cristianas para abuelos y padrinos convierte el trabajo manual en catequesis viva.",
        ],
      },
    ],
    productosRelacionados: [
      "kit-completo-navidad",
      "adviento-en-familia",
      "pesebres-para-armar",
    ],
  },
  {
    slug: "conocer-el-temperamento-de-cada-hijo",
    titulo: "Conocer el temperamento de cada hijo para educar en las virtudes",
    resumen:
      "No todos los hijos responden igual ante la misma corrección: comprender su naturaleza ayuda a guiarlos con justicia y caridad.",
    categoria: "Familia y crianza",
    fecha: "2026-11-20",
    lecturaMin: 5,
    obraId: "san-jose-carpintero",
    secciones: [
      {
        subtitulo: "Temperamento no es destino, es punto de partida",
        parrafos: [
          "La psicología clásica distingue entre el temperamento —las disposiciones naturales con las que nacemos— y el carácter, que se forja mediante hábitos y virtudes.",
          "Un niño colérico necesita aprender mansedumbre y paciencia; uno melancólico, confianza y alegría; uno sanguíneo, constancia; uno flemático, diligencia.",
        ],
      },
    ],
    productosRelacionados: [
      "los-cuatro-temperamentos",
      "coleccion-formacion-de-la-familia",
    ],
  },
];

export function getArticuloBlog(slug: string): ArticuloBlog | undefined {
  return ARTICULOS_BLOG.find((a) => a.slug === slug);
}
