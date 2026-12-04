import Image from "next/image";
import Link from "next/link";
import { MenuMovil } from "@/components/layout/menu-movil";

export const NAV_PRINCIPAL = [
  { href: "/#tematicas", label: "Temáticas" },
  { href: "/formaciones", label: "Formaciones" },
  { href: "/biblioteca", label: "Biblioteca" },
  { href: "/tienda", label: "Tienda" },
] as const;

export function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-border bg-background/95">
      <div className="mx-auto max-w-6xl px-6 py-4 md:py-5 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/marca/sagrado-corazon.jpg"
            width={40}
            height={40}
            sizes="40px"
            alt=""
            className="h-10 w-10 object-contain mix-blend-multiply"
          />
          <span className="font-display font-bold uppercase tracking-[0.16em] text-[0.95rem] md:text-base text-primary">
            Domus Cordis Iesu
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden md:flex items-center gap-8">
          {NAV_PRINCIPAL.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-display font-bold uppercase tracking-[0.16em] text-sm text-foreground hover:text-primary transition-colors"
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
