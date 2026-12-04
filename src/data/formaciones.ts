export type Formacion = {
  slug: string;
  tematica: string;
  titulo: string;
  descripcion: string;
  modalidad: string;
  obraId: string;
};

export const FORMACIONES_INTRO = {
  titulo: "Formación y acompañamiento personal",
  bajada:
    "Un camino de formación para quienes desean profundizar, ordenar y llevar a la práctica los principios de la vida cristiana y la educación clásica.",
};

export const FORMACIONES: Formacion[] = [
  {
    slug: "formacion-familiar-cristiana",
    tematica: "formacion-de-la-familia",
    titulo: "Formación familiar cristiana",
    descripcion:
      "Acompañamiento a padres y matrimonios que desean profundizar en su misión, fortalecer la vida familiar y construir un hogar ordenado según los principios de la fe católica.",
    modalidad: "Remota, 1 a 1",
    obraId: "san-jose-carpintero",
  },
  {
    slug: "educacion-clasica-en-el-hogar",
    tematica: "educacion-clasica",
    titulo: "Educación clásica en el hogar",
    descripcion:
      "Orientación para familias que desean incorporar una educación clásica y cristiana, con planificación de estudios, organización de materias, Trivium, selección de libros y formación intelectual.",
    modalidad: "Remota, 1 a 1",
    obraId: "san-jose-carpintero",
  },
  {
    slug: "alfabetizacion-y-lectoescritura",
    tematica: "alfabetizacion",
    titulo: "Alfabetización y desarrollo de la lectoescritura",
    descripcion:
      "Acompañamiento en la planificación del aprendizaje de la lectura y escritura, selección de métodos, materiales y propuestas adaptadas a cada niño.",
    modalidad: "Remota, 1 a 1",
    obraId: "san-jose-carpintero",
  },
  {
    slug: "formacion-religiosa-y-catequesis-familiar",
    tematica: "tradicion-y-cultura-catolica",
    titulo: "Formación religiosa y catequesis familiar",
    descripcion:
      "Orientación para padres que desean asumir activamente la formación religiosa de sus hijos, profundizando en el Catecismo, la Sagrada Escritura, la doctrina católica, las oraciones y las devociones tradicionales.",
    modalidad: "Remota, 1 a 1",
    obraId: "san-jose-carpintero",
  },
];
