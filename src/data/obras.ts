// Imágenes provisorias: reproducciones de pinturas de dominio público (Wikimedia Commons). Para reemplazar una imagen, cambiá el archivo en public/obras/ o el registro de abajo.

export type Obra = {
  id: string;
  src: string;
  ancho: number;
  alto: number;
  titulo: string;
  autor: string;
  fecha: string;
  museo: string;
  fuente: string;
  licencia: string;
  alt: string;
};

export const OBRAS: Obra[] = [
  {
    id: "sagrada-familia-pajarito",
    src: "/obras/sagrada-familia-pajarito.jpg",
    ancho: 2000,
    alto: 1500,
    titulo: "La Sagrada Familia del pajarito",
    autor: "Bartolomé Esteban Murillo",
    fecha: "c. 1650",
    museo: "Museo Nacional del Prado, Madrid",
    fuente:
      "https://commons.wikimedia.org/wiki/File:Sagrada_Familia_del_pajarito_(Murillo).jpg",
    licencia: "Dominio público",
    alt: "San José sostiene al Niño Jesús, que muestra un pajarito a un perro, mientras la Virgen María hila junto a ellos.",
  },
  {
    id: "santa-ana-ensenando-virgen",
    src: "/obras/santa-ana-ensenando-virgen.jpg",
    ancho: 1614,
    alto: 2000,
    titulo: "Santa Ana enseñando a leer a la Virgen",
    autor: "Bartolomé Esteban Murillo",
    fecha: "c. 1655",
    museo: "Museo Nacional del Prado, Madrid",
    fuente:
      "https://commons.wikimedia.org/wiki/File:Santa_Ana_y_la_Virgen.jpg",
    licencia: "Dominio público",
    alt: "Santa Ana, sentada, enseña a leer a la Virgen niña, que sigue el libro abierto sobre su regazo.",
  },
  {
    id: "escuela-de-atenas",
    src: "/obras/escuela-de-atenas.jpg",
    ancho: 2000,
    alto: 1552,
    titulo: "La escuela de Atenas",
    autor: "Rafael Sanzio",
    fecha: "1509–1511",
    museo: "Stanza della Segnatura, Museos Vaticanos",
    fuente:
      "https://commons.wikimedia.org/wiki/File:%22The_School_of_Athens%22_by_Raffaello_Sanzio_da_Urbino.jpg",
    licencia: "Dominio público",
    alt: "Filósofos de la Antigüedad reunidos bajo grandes arcos, con Platón y Aristóteles en el centro.",
  },
  {
    id: "angelus-millet",
    src: "/obras/angelus-millet.jpg",
    ancho: 2000,
    alto: 1663,
    titulo: "El Ángelus",
    autor: "Jean-François Millet",
    fecha: "1857–1859",
    museo: "Museo de Orsay, París",
    fuente:
      "https://commons.wikimedia.org/wiki/File:Jean-Fran%C3%A7ois_Millet_-_The_Angelus_-_Google_Art_Project.jpg",
    licencia: "Dominio público",
    alt: "Un matrimonio de campesinos interrumpe el trabajo en el campo para rezar el Ángelus al atardecer.",
  },
  {
    id: "benedicite-chardin",
    src: "/obras/benedicite-chardin.jpg",
    ancho: 1537,
    alto: 2000,
    titulo: "El bendícite",
    autor: "Jean-Baptiste-Siméon Chardin",
    fecha: "c. 1740",
    museo: "Museo del Louvre, París",
    fuente:
      "https://commons.wikimedia.org/wiki/File:Jean-Baptiste_Sim%C3%A9on_Chardin_003.jpg",
    licencia: "Dominio público",
    alt: "Una madre sirve la mesa mientras sus dos hijos pequeños rezan antes de comer.",
  },
  {
    id: "sagrado-corazon-batoni",
    src: "/obras/sagrado-corazon-batoni.jpg",
    ancho: 1034,
    alto: 1441,
    titulo: "Sagrado Corazón de Jesús",
    autor: "Pompeo Batoni",
    fecha: "1767",
    museo: "Iglesia del Gesù, Roma",
    fuente: "https://commons.wikimedia.org/wiki/File:SacredHeartBatoni.jpg",
    licencia: "Dominio público (CC0)",
    alt: "Jesucristo sostiene en su mano su Corazón encendido y coronado por una cruz.",
  },
  {
    id: "san-jose-carpintero",
    src: "/obras/san-jose-carpintero.jpg",
    ancho: 1461,
    alto: 2000,
    titulo: "San José carpintero",
    autor: "Georges de La Tour",
    fecha: "c. 1642",
    museo: "Museo del Louvre, París",
    fuente:
      "https://commons.wikimedia.org/wiki/File:Saint_Joseph_charpentier_(La_Tour).jpg",
    licencia: "Dominio público",
    alt: "San José trabaja una viga mientras el Niño Jesús lo alumbra con una vela.",
  },
  {
    id: "anunciacion-fra-angelico",
    src: "/obras/anunciacion-fra-angelico.jpg",
    ancho: 1986,
    alto: 1529,
    titulo: "La Anunciación",
    autor: "Fra Angelico",
    fecha: "1425–1426",
    museo: "Museo Nacional del Prado, Madrid",
    fuente: "https://commons.wikimedia.org/wiki/File:Angelico,_prado.jpg",
    licencia: "Dominio público",
    alt: "El arcángel Gabriel anuncia a la Virgen María que será la Madre de Dios, bajo un pórtico de arcos.",
  },
];

export function getObra(id: string): Obra {
  const obra = OBRAS.find((item) => item.id === id);
  if (!obra) {
    throw new Error(`Obra inexistente: ${id}`);
  }
  return obra;
}
