import Image from "next/image";
import { getObra } from "@/data/obras";
import { cn } from "@/lib/utils";

const ASPECTO_CLASE = {
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-[1/1]",
} as const;

export function ObraFigura({
  id,
  className,
  sizes,
  priority = false,
  aspecto,
  mostrarCredito = true,
}: {
  id: string;
  className?: string;
  sizes: string;
  priority?: boolean;
  aspecto?: "4/3" | "3/4" | "1/1";
  mostrarCredito?: boolean;
}) {
  const obra = getObra(id);

  return (
    <figure className={cn("marco-obra", className)}>
      {aspecto ? (
        <div className={cn("relative overflow-hidden", ASPECTO_CLASE[aspecto])}>
          <Image
            src={obra.src}
            alt={obra.alt}
            fill
            sizes={sizes}
            preload={priority}
            className="object-cover border border-gold/40 transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <Image
          src={obra.src}
          alt={obra.alt}
          width={obra.ancho}
          height={obra.alto}
          sizes={sizes}
          preload={priority}
          className="w-full h-auto border border-gold/40"
        />
      )}
      {mostrarCredito && (
        <figcaption className="mt-2 text-center text-xs italic text-muted-foreground">
          {obra.titulo}, {obra.autor} ({obra.fecha})
        </figcaption>
      )}
    </figure>
  );
}
