import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/ui/marquee";
import { OBRAS } from "@/data/obras";

export function GaleriaObras() {
  return (
    <section
      className="overflow-hidden border-y border-border bg-parchment py-16 md:py-20"
      aria-labelledby="galeria-titulo"
    >
      <div className="text-center">
        <p className="eyebrow text-gold-text">Galería</p>
        <h2
          id="galeria-titulo"
          className="mt-4 font-display font-semibold text-primary text-3xl md:text-4xl"
        >
          Obras de arte
        </h2>
      </div>
      <Marquee
        pauseOnHover
        aria-hidden="true"
        className="mt-10 [--duration:80s] [--gap:2rem]"
        repeat={2}
      >
        {OBRAS.map((obra) => {
          const ancho = Math.round((256 * obra.ancho) / obra.alto);
          return (
            <figure key={obra.id} className="marco-obra shrink-0">
              <Image
                src={obra.src}
                alt=""
                height={256}
                width={ancho}
                sizes={`${ancho}px`}
                className="h-64 w-auto border border-gold/40"
              />
              <figcaption className="mt-2 text-center text-sm text-muted-foreground">
                {obra.titulo}, {obra.autor}
              </figcaption>
            </figure>
          );
        })}
      </Marquee>
      <div className="mt-8 text-center">
        <Link
          href="/obras"
          className="eyebrow text-primary hover:underline underline-offset-4"
        >
          Ver todas las obras
        </Link>
      </div>
    </section>
  );
}
