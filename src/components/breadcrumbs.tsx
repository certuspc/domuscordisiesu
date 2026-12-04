import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PendienteTexto } from "@/components/pendiente-texto";

export function Breadcrumbs({
  items,
}: {
  items: { nombre: string; href: string }[];
}) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.9375rem] leading-snug text-muted-foreground">
        {items.map((item, i) => {
          const esUltimo = i === items.length - 1;
          return (
            <li key={`${item.href}-${i}`} className="flex items-center gap-2">
              {i > 0 && (
                <ChevronRight
                  className="size-4 shrink-0 text-gold-text"
                  aria-hidden="true"
                />
              )}
              {esUltimo ? (
                <span aria-current="page" className="font-semibold text-foreground">
                  <PendienteTexto>{item.nombre}</PendienteTexto>
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary transition-colors"
                >
                  <PendienteTexto>{item.nombre}</PendienteTexto>
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
