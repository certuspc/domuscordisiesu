import Image from "next/image";
import Link from "next/link";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import { formatearPrecio, urlMaterial, type Material } from "@/data/materiales";
import { getTematica } from "@/data/tematicas";

export function MaterialCard({ material }: { material: Material }) {
  const tematicaPrincipal = getTematica(material.tematica)!;

  return (
    <Link href={urlMaterial(material)} className="group block">
      {material.portada ? (
        <figure className="marco-obra">
          <div className="overflow-hidden">
            <Image
              src={material.portada.src}
              alt={material.portada.alt}
              width={material.portada.ancho}
              height={material.portada.alto}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="w-full h-auto aspect-square object-cover border border-gold/40 transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </figure>
      ) : (
        <ObraFigura
          id={material.obraId ?? tematicaPrincipal.obraId}
          aspecto="1/1"
          mostrarCredito={false}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      )}
      <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-primary group-hover:underline underline-offset-4">
        <PendienteTexto>{material.titulo}</PendienteTexto>
      </h3>
      <p className="mt-2 font-display text-xl font-bold text-foreground">
        {material.gratuito ? (
          "Gratuito"
        ) : typeof material.precio === "string" ? (
          <PendienteTexto>{material.precio}</PendienteTexto>
        ) : material.precio ? (
          formatearPrecio(material.precio)
        ) : null}
      </p>
      <p className="mt-2 text-base text-muted-foreground">
        <PendienteTexto>{material.subtitulo}</PendienteTexto>
      </p>
    </Link>
  );
}
