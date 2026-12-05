import Image from "next/image";
import Link from "next/link";
import { MenuMovil } from "@/components/layout/menu-movil";

export const NAV_PRINCIPAL = [
  { href: "/biblioteca", label: "Biblioteca" },
  { href: "/colecciones", label: "Colecciones" },
  { href: "/academia", label: "Academia" },
  { href: "/ordo-die", label: "Ordo Die" },
  { href: "/acompanamiento", label: "Acompañamiento" },
  { href: "/tienda", label: "Tienda" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-border bg-background/95">
      <div className="mx-auto max-w-6xl px-6 py-4 md:py-5 flex items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <Image
            src="/marca/sagrado-corazon.jpg"
            width={40}
            height={40}
            sizes="40px"
            alt=""
            className="h-10 w-10 object-contain mix-blend-multiply"
          />
          <span className="font-display font-bold uppercase tracking-[0.14em] text-[0.95rem] md:text-base text-primary">
            Domus Cordis Iesu
          </span>
        </Link>
        <nav
          aria-label="Principal"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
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
        <MenuMovil items={NAV_PRINCIPAL} />
      </div>
    </header>
  );
}
