import { notFound, permanentRedirect } from "next/navigation";
import { LEGACY_TEMATICA_A_CATEGORIA } from "@/data/taxonomia";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(LEGACY_TEMATICA_A_CATEGORIA).map((tematica) => ({
    tematica,
  }));
}

export default async function LegacyTematicaRedirectPage(
  props: PageProps<"/tematicas/[tematica]">
) {
  const { tematica } = await props.params;
  const destino = LEGACY_TEMATICA_A_CATEGORIA[tematica];
  if (!destino) notFound();
  permanentRedirect(`/contenidos/${destino}`);
}
