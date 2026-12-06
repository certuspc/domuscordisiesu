import Image from "next/image";
import Link from "next/link";
import { PendienteTexto } from "@/components/pendiente-texto";
import { Button } from "@/components/ui/button";
import {
  formatearPrecio,
  getPrecioProducto,
  type ProductoCatalogo,
} from "@/data/catalogo";
import { esPendiente } from "@/lib/pendiente";
import { whatsappHref } from "@/lib/whatsapp";

export function BloquePago({ producto }: { producto: ProductoCatalogo }) {
  const precio = getPrecioProducto(producto);
  const precioTexto = precio ? formatearPrecio(precio) : "";

  if (producto.gratuito) {
    if (producto.slug === "el-corazon-de-jesus-nuestro-hogar") {
      return (
        <div>
          <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
            <Link href="/material-gratuito#recibir">Recibir el material</Link>
          </Button>
        </div>
      );
    }

    const waGratis = whatsappHref(
      `Hola, quiero recibir el recurso gratuito «${producto.titulo}».`
    );

    return (
      <div>
        {producto.archivo ? (
          <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
            <a href={producto.archivo} download>
              Descargar PDF gratuito
            </a>
          </Button>
        ) : waGratis ? (
          <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
            <a href={waGratis} target="_blank" rel="noopener noreferrer">
              Solicitar recurso gratuito por WhatsApp
            </a>
          </Button>
        ) : (
          <Button disabled className="eyebrow h-auto rounded-none px-10 py-5">
            Recurso gratuito próximamente
          </Button>
        )}
        <p className="mt-3 text-sm text-muted-foreground">
          Recurso de acceso gratuito para acompañar los primeros pasos de tu familia.
        </p>
      </div>
    );
  }

  const tieneLinkMp =
    Boolean(producto.linkPago) && !esPendiente(producto.linkPago);
  const waHref = whatsappHref(
    `Hola, quiero adquirir «${producto.titulo}» (${precioTexto}).`
  );

  return (
    <div>
      <div className="flex flex-wrap gap-4">
        {tieneLinkMp ? (
          <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
            <a
              href={producto.linkPago!}
              target="_blank"
              rel="noopener noreferrer"
            >
              Pagar con Mercado Pago
            </a>
          </Button>
        ) : waHref ? (
          <Button asChild className="eyebrow h-auto rounded-none px-10 py-5">
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              Adquirir por WhatsApp
            </a>
          </Button>
        ) : (
          <Button disabled className="eyebrow h-auto rounded-none px-10 py-5">
            Pagar con Mercado Pago
          </Button>
        )}

        {tieneLinkMp && waHref && (
          <Button
            asChild
            variant="outline"
            className="eyebrow h-auto rounded-none px-8 py-5"
          >
            <a href={waHref} target="_blank" rel="noopener noreferrer">
              Consultar por WhatsApp
            </a>
          </Button>
        )}
      </div>

      {producto.qrPago && (
        <div className="mt-6 inline-block border border-border bg-parchment p-5">
          <p className="eyebrow text-gold-text">QR de Mercado Pago</p>
          <Image
            src={producto.qrPago.src}
            alt={producto.qrPago.alt}
            width={220}
            height={220}
            sizes="220px"
            className="mt-3 h-44 w-44 border border-border bg-background object-contain p-2"
          />
          <p className="mt-2 text-xs text-muted-foreground">
            Escaneá con la app de Mercado Pago para abonar {precioTexto}.
          </p>
        </div>
      )}

      {!tieneLinkMp && !waHref && producto.linkPago && (
        <p className="mt-3">
          <PendienteTexto>{producto.linkPago}</PendienteTexto>
        </p>
      )}

      <p className="mt-4 text-sm text-muted-foreground">
        {tieneLinkMp
          ? "Después del pago te enviamos el material por correo electrónico o WhatsApp."
          : "Podés abonar por Link o QR de Mercado Pago coordinándolo directo por WhatsApp. Después del pago te enviamos el material por correo electrónico."}
      </p>
    </div>
  );
}
