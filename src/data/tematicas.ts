export type Faq = { pregunta: string; respuesta: string };

export type Tematica = {
  slug: string;
  nombre: string;
  bajada: string;
  descripcion: string;
  conexionFormaciones: string;
  obraId: string;
  faq: Faq[];
};

export const TEMATICAS: Tematica[] = [
  {
    slug: "formacion-de-la-familia",
    nombre: "Formación de la familia",
    bajada: "El hogar es la primera escuela de virtud, amor y santidad.",
    descripcion:
      "La familia es el fundamento de la sociedad y el primer lugar donde aprendemos a conocer, amar y servir a Dios. Este espacio está dedicado a la formación de los esposos y padres, la educación de los hijos, la vida familiar y la construcción de un hogar verdaderamente cristiano. Abordaremos las virtudes, la autoridad paterna, la infancia, los hábitos, el orden familiar y la vocación de la familia a la santidad, a la luz de la doctrina católica tradicional.",
    conexionFormaciones:
      "Cada familia tiene una realidad particular. A través de las formaciones individuales podemos profundizar en estos temas y trabajar concretamente en la educación de los hijos, la organización del hogar y la formación de las virtudes familiares.",
    obraId: "sagrada-familia-pajarito",
    faq: [],
  },
  {
    slug: "educacion-clasica",
    nombre: "Educación clásica",
    bajada: "Educar la inteligencia para buscar la verdad y formar el carácter para amar el bien.",
    descripcion:
      "Una educación que no se limita a transmitir información, sino que busca formar integralmente al hombre. Inspirada en la tradición educativa clásica y cristiana, recupera el valor de las artes liberales, el Trivium (Gramática, Lógica y Retórica), las grandes obras de la literatura, la historia, la filosofía y el pensamiento cristiano. Una propuesta que busca cultivar la inteligencia, enseñar a pensar con claridad y conducir al conocimiento de la verdad.",
    conexionFormaciones:
      "Acompañamos a las familias en la planificación de una educación clásica en el hogar, la organización de los estudios, la elección de lecturas y la aplicación del Trivium según la edad y el desarrollo de cada hijo.",
    obraId: "escuela-de-atenas",
    faq: [],
  },
  {
    slug: "alfabetizacion",
    nombre: "Alfabetización y primeras letras",
    bajada: "Enseñar a leer y escribir es abrir las puertas al conocimiento.",
    descripcion:
      "El aprendizaje de la lectura y la escritura constituye uno de los fundamentos de toda formación intelectual. Este espacio ofrece recursos y propuestas para acompañar a los niños en sus primeros aprendizajes, mediante una enseñanza ordenada, clara y progresiva. Trabajaremos la conciencia fonológica, la relación entre sonidos y letras, la lectura, la escritura, la caligrafía y la comprensión lectora.",
    conexionFormaciones:
      "Podemos diseñar itinerarios de alfabetización adaptados a las necesidades de cada niño, seleccionar métodos y materiales y organizar un camino de aprendizaje progresivo.",
    obraId: "santa-ana-ensenando-virgen",
    faq: [],
  },
  {
    slug: "tradicion-y-cultura-catolica",
    nombre: "Tradición y cultura católica",
    bajada: "Conocer nuestra fe, amar nuestra tradición y transmitir la belleza de la Iglesia.",
    descripcion:
      "Un espacio dedicado a profundizar en la riqueza de la fe católica recibida de nuestros mayores: Sagrada Escritura, Tradición, Magisterio, Catecismo, doctrina, liturgia romana tradicional, historia de la Iglesia, vidas de santos, devociones, arte sacro y cultura cristiana. Buscamos transmitir a las nuevas generaciones el amor por Jesucristo, la Iglesia y la herencia espiritual que hemos recibido.",
    conexionFormaciones:
      "A través de las formaciones individuales podremos profundizar en la doctrina católica, organizar itinerarios de formación religiosa para la familia y preparar recursos para transmitir la fe a los hijos según su edad.",
    obraId: "angelus-millet",
    faq: [],
  },
];

export function getTematica(slug: string): Tematica | undefined {
  return TEMATICAS.find((item) => item.slug === slug);
}
