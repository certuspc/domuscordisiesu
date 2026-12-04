import Link from "next/link";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import type { Tematica } from "@/data/tematicas";

export function TematicaCard({
  tematica,
  cantidad,
}: {
  tematica: Tematica;
  cantidad: number;
}) {
  return (
    <Link href={`/tematicas/${tematica.slug}`} className="group block">
      <ObraFigura
        id={tematica.obraId}
        aspecto="4/3"
        mostrarCredito={false}
        sizes="(min-width: 768px) 50vw, 100vw"
      />
      <p className="mt-5 eyebrow text-gold-text">
        {cantidad} {cantidad === 1 ? "material" : "materiales"}
      </p>
      <h3 className="mt-2 font-display text-3xl font-semibold text-primary group-hover:underline underline-offset-4">
        {tematica.nombre}
      </h3>
      <p className="mt-2 text-muted-foreground">
        <PendienteTexto>{tematica.bajada}</PendienteTexto>
      </p>
    </Link>
  );
}
