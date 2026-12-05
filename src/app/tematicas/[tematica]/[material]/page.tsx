import { notFound, permanentRedirect } from "next/navigation";
import { LEGACY_MATERIAL_A_CATALOGO } from "@/data/catalogo";

export const dynamicParams = false;

const LEGACY_PAIRS: Array<{ tematica: string; material: string }> = [
  {
    tematica: "formacion-de-la-familia",
    material: "el-corazon-de-jesus-nuestro-hogar",
  },
  {
    tematica: "formacion-de-la-familia",
    material: "coleccion-formacion-de-la-familia",
  },
  {
    tematica: "formacion-de-la-familia",
    material: "los-cuatro-temperamentos",
  },
  {
    tematica: "tradicion-y-cultura-catolica",
    material: "navidad-con-jesus",
  },
  {
    tematica: "tradicion-y-cultura-catolica",
    material: "kit-3d-pesebre-familiar",
  },
];

export function generateStaticParams() {
  return LEGACY_PAIRS;
}

export default async function LegacyMaterialRedirectPage(
  props: PageProps<"/tematicas/[tematica]/[material]">
) {
  const { material } = await props.params;
  const destino = LEGACY_MATERIAL_A_CATALOGO[material];
  if (!destino) notFound();
  permanentRedirect(`/catalogo/${destino}`);
}
