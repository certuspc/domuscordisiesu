import Link from "next/link";
import { CATEGORIAS } from "@/data/taxonomia";

const ENLACES_ECOSISTEMA = [
  { href: "/biblioteca", label: "Biblioteca" },
  { href: "/colecciones", label: "Colecciones y temporadas" },
  { href: "/academia", label: "Academia" },
  { href: "/ordo-die", label: "Ordo Die" },
  { href: "/acompanamiento", label: "Familia y acompañamiento" },
  { href: "/tienda", label: "Tienda" },
  { href: "/material-gratuito", label: "Material gratuito" },
] as const;

const ENLACES_INSTITUCIONAL = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
  { href: "/obras", label: "Obras de arte" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/terminos", label: "Términos" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-parchment px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display font-bold uppercase tracking-[0.16em] text-base text-primary">
              Domus Cordis Iesu
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Familia Cordis Iesu — El Corazón de Jesús, nuestro hogar.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Plataforma integral de formación católica y educación clásica para
              la familia.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Biblioteca</p>
            <ul className="mt-4 space-y-2 text-sm">
              {CATEGORIAS.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/biblioteca/${cat.slug}`}
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    {cat.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Áreas</p>
            <ul className="mt-4 space-y-2 text-sm">
              {ENLACES_ECOSISTEMA.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Proyecto</p>
            <ul className="mt-4 space-y-2 text-sm">
              {ENLACES_INSTITUCIONAL.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Domus Cordis Iesu
        </div>
      </div>
    </footer>
  );
}
