import { notFound, permanentRedirect } from "next/navigation";
import { CATEGORIAS, getCategoria } from "@/data/taxonomia";

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIAS.map((c) => ({ categoria: c.slug }));
}

export default async function BibliotecaCategoriaRedirectPage(
  props: PageProps<"/biblioteca/[categoria]">
) {
  const { categoria } = await props.params;
  if (!getCategoria(categoria)) notFound();
  permanentRedirect(`/contenidos/${categoria}`);
}
