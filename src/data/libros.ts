export type CategoriaLibro =
  | "Educación clásica"
  | "Familia y virtudes"
  | "Fe y doctrina"
  | "Vida espiritual"
  | "Lecturas para niños y familia";

export type LibroRecomendado = {
  slug: string;
  titulo: string;
  autor: string;
  categoria: CategoriaLibro;
  paraQue: string;
  resena: string;
  edadOPublico: string;
};

export const CATEGORIAS_LIBROS: CategoriaLibro[] = [
  "Educación clásica",
  "Familia y virtudes",
  "Fe y doctrina",
  "Vida espiritual",
  "Lecturas para niños y familia",
];

export const LIBROS_RECOMENDADOS: LibroRecomendado[] = [
  {
    slug: "de-magistro-santo-tomas",
    titulo: "Cuestiones disputadas sobre el maestro (De Magistro)",
    autor: "Santo Tomás de Aquino",
    categoria: "Educación clásica",
    paraQue: "Para comprender qué significa enseñar desde el realismo tomista.",
    resena:
      "Texto breve y fundamental donde Santo Tomás explica que el maestro no sustituye la inteligencia del discípulo, sino que la despierta y la guía hacia la verdad.",
    edadOPublico: "Padres y educadores",
  },
  {
    slug: "las-siete-leyes-de-la-ensenanza",
    titulo: "Las siete leyes de la enseñanza",
    autor: "John Milton Gregory",
    categoria: "Educación clásica",
    paraQue: "Para aprender a enseñar con orden, claridad y atención real.",
    resena:
      "Un clásico breve y práctico sobre los principios permanentes del acto de enseñar: dominio de la materia, lenguaje claro, repaso y despertar del interés.",
    edadOPublico: "Padres y educadores",
  },
  {
    slug: "los-cuatro-temperamentos-hock",
    titulo: "Los cuatro temperamentos",
    autor: "P. Conrad Hock",
    categoria: "Familia y virtudes",
    paraQue: "Para conocer las inclinaciones naturales de cada hijo y de los esposos.",
    resena:
      "Obra clásica de orientación espiritual y caracterológica que ayuda a identificar fortalezas, debilidades y modos concretos de educar cada temperamento.",
    edadOPublico: "Matrimonios y padres",
  },
  {
    slug: "educacion-caracter-hogar",
    titulo: "Sobre la vanagloria y la educación de los hijos",
    autor: "San Juan Crisóstomo",
    categoria: "Familia y virtudes",
    paraQue: "Para descubrir la visión patrística del hogar como Iglesia doméstica.",
    resena:
      "Consejos directos y sorprendentemente actuales de un Padre de la Iglesia sobre la custodia de los sentidos, la templanza y la formación del alma infantil.",
    edadOPublico: "Padres y matrimonios",
  },
  {
    slug: "catecismo-mayor-san-pio-x",
    titulo: "Catecismo Mayor",
    autor: "San Pío X",
    categoria: "Fe y doctrina",
    paraQue: "Para enseñar la doctrina católica con preguntas y respuestas claras.",
    resena:
      "Referencia segura, precisa y ordenada para estudiar y memorizar las verdades de la fe en el seno de la familia.",
    edadOPublico: "Toda la familia",
  },
  {
    slug: "historia-sagrada-daniel-rops",
    titulo: "Historia Sagrada contada a los niños",
    autor: "Henri Daniel-Rops",
    categoria: "Fe y doctrina",
    paraQue: "Para introducir a los hijos en el Antiguo y Nuevo Testamento.",
    resena:
      "Relato fiel y ameno de la historia de la salvación que despierta en los niños el amor por las Escrituras.",
    edadOPublico: "Niños y lectura compartida",
  },
  {
    slug: "introduccion-vida-devota",
    titulo: "Introducción a la vida devota (Filotea)",
    autor: "San Francisco de Sales",
    categoria: "Vida espiritual",
    paraQue: "Para vivir la santidad en medio de las obligaciones del matrimonio y el trabajo.",
    resena:
      "Guía luminosa y serena sobre la oración, la paciencia, los deberes de estado y el orden interior en la vida ordinaria.",
    edadOPublico: "Padres y jóvenes",
  },
  {
    slug: "imitacion-de-cristo",
    titulo: "Imitación de Cristo",
    autor: "Tomás de Kempis",
    categoria: "Vida espiritual",
    paraQue: "Para cultivar el recogimiento diario y el amor a la voluntad de Dios.",
    resena:
      "Compañero breve de meditación cotidiana que enseña humildad, desprendimiento del mundo y unión con Cristo.",
    edadOPublico: "Adultos y jóvenes",
  },
  {
    slug: "fabulas-de-esopo",
    titulo: "Fábulas",
    autor: "Esopo",
    categoria: "Lecturas para niños y familia",
    paraQue: "Para formar el juicio moral y la prudencia desde la infancia.",
    resena:
      "Relatos breves y memorables que permiten conversar con los niños sobre la verdad, la astucia, la gratitud y las consecuencias de los actos.",
    edadOPublico: "Desde los 5 años (en voz alta)",
  },
  {
    slug: "leyenda-de-oro-santos",
    titulo: "Vidas de santos para leer en familia",
    autor: "Tradición hagiográfica católica",
    categoria: "Lecturas para niños y familia",
    paraQue: "Para poblar la imaginación infantil con ejemplos reales de heroísmo cristiano.",
    resena:
      "Leer historias breves de santos antes de dormir o en la sobremesa fortalece el deseo de lo noble y lo verdadero.",
    edadOPublico: "Toda la familia",
  },
];
