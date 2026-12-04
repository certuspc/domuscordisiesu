export type Formacion = {
  slug: string;
  titulo: string;
  descripcion: string;
  modalidad: string;
  obraId: string;
};

export const FORMACIONES_INTRO = {
  titulo: "[PENDIENTE: /formaciones · título principal de formaciones]",
  bajada: "[PENDIENTE: /formaciones · bajada de formaciones]",
};

export const FORMACIONES: Formacion[] = [
  {
    slug: "formacion-pendiente",
    titulo: "[PENDIENTE: /formaciones · título de la formación]",
    descripcion: "[PENDIENTE: /formaciones · descripción de la formación]",
    modalidad: "Remota, 1 a 1",
    obraId: "san-jose-carpintero",
  },
];
