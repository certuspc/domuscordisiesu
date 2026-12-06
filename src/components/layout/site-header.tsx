import Image from "next/image";
import Link from "next/link";
import { MenuMovil } from "@/components/layout/menu-movil";

export const NAV_PRINCIPAL = [
  { href: "/contenidos", label: "Contenidos" },
  { href: "/tienda", label: "Tienda" },
  { href: "/colecciones", label: "Colecciones" },
  { href: "/libros", label: "Libros" },
  { href: "/academia", label: "Academia" },
  { href: "/ordo-die", label: "Ordo Die" },
  { href: "/acompanamiento", label: "Acompañamiento" },
  { href: "/blog", label: "Blog" },
] as const;

const NAV_MOVIL = [
  ...NAV_PRINCIPAL,
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-border bg-background/95">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3">
          <Image
            src="/marca/sagrado-corazon.jpg"
            width={40}
            height={40}
            sizes="40px"
            alt=""
            className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 object-contain mix-blend-multiply"
          />
          <span className="font-display font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-sm sm:text-base text-primary truncate">
            Domus Cordis Iesu
          </span>
        </Link>
        <nav
          aria-label="Principal"
          className="hidden lg:flex items-center gap-4 xl:gap-5"
        >
          {NAV_PRINCIPAL.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display font-bold uppercase tracking-[0.12em] text-xs text-foreground hover:text-primary transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <MenuMovil items={NAV_MOVIL} />
      </div>
    </header>
  );
}
