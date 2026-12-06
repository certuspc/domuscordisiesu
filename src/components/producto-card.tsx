import Image from "next/image";
import Link from "next/link";
import { ObraFigura } from "@/components/obra-figura";
import { PendienteTexto } from "@/components/pendiente-texto";
import {
  ETIQUETA_TIPO_PRODUCTO,
  formatearPrecio,
  getObraIdProducto,
  getPrecioProducto,
  getPrecioSinDescuento,
  urlProducto,
  type ProductoCatalogo,
} from "@/data/catalogo";
import { getEtapa } from "@/data/taxonomia";

export function ProductoCard({ producto }: { producto: ProductoCatalogo }) {
  const obraId = getObraIdProducto(producto);
  const precio = getPrecioProducto(producto);
  const precioSinDto = getPrecioSinDescuento(producto);
  const etapa = getEtapa(producto.etapa);

  return (
    <Link href={urlProducto(producto)} className="group block">
      {producto.portada ? (
        <figure className="marco-obra">
          <div className="overflow-hidden">
            <Image
              src={producto.portada.src}
              alt={producto.portada.alt}
              width={producto.portada.ancho}
              height={producto.portada.alto}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="w-full h-auto aspect-square object-cover border border-gold/40 transition-transform duration-700 group-hover:scale-[1.03]"
            />
          </div>
        </figure>
      ) : (
        <ObraFigura
          id={obraId}
          aspecto="1/1"
          mostrarCredito={false}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      )}

      <p className="mt-4 eyebrow text-gold-text">
        {ETIQUETA_TIPO_PRODUCTO[producto.tipo]} · Etapa {etapa.orden}
      </p>
      <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-primary group-hover:underline underline-offset-4">
        <PendienteTexto>{producto.titulo}</PendienteTexto>
      </h3>

      <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
        <p className="font-display text-xl font-bold text-foreground">
          {producto.gratuito ? "Gratuito" : precio ? formatearPrecio(precio) : null}
        </p>
        {!producto.gratuito &&
          producto.descuentoPct &&
          precioSinDto &&
          precio &&
          precioSinDto.monto > precio.monto && (
            <>
              <span className="text-sm text-muted-foreground line-through">
                {formatearPrecio(precioSinDto)}
              </span>
              <span className="border border-gold/50 bg-parchment px-2 py-0.5 text-xs font-semibold uppercase tracking-wider text-primary">
                -{producto.descuentoPct}%
              </span>
            </>
          )}
      </div>

      <p className="mt-2 text-base text-muted-foreground">
        <PendienteTexto>{producto.subtitulo}</PendienteTexto>
      </p>
    </Link>
  );
}
