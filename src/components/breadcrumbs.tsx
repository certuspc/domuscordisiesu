import Link from "next/link";
import { PendienteTexto } from "@/components/pendiente-texto";

export function Breadcrumbs({
  items,
}: {
  items: { nombre: string; href: string }[];
}) {
  return (
    <nav aria-label="Ruta de navegación">
      <ol className="flex flex-wrap items-center gap-2 eyebrow text-muted-foreground">
        {items.map((item, i) => {
          const esUltimo = i === items.length - 1;
          return (
            <li key={`${item.href}-${i}`} className="flex items-center gap-2">
              {i > 0 && (
                <span className="text-gold" aria-hidden="true">
                  ·
                </span>
              )}
              {esUltimo ? (
                <span aria-current="page">
                  <PendienteTexto>{item.nombre}</PendienteTexto>
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-primary transition-colors"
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
