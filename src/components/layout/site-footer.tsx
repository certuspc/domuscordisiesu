import Link from "next/link";
import { TEMATICAS } from "@/data/tematicas";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-parchment px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-display font-bold uppercase tracking-[0.16em] text-base text-primary">Domus Cordis Iesu</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Familia Cordis Iesu — El Corazón de Jesús, nuestro hogar.
            </p>
          </div>
          <div>
            <p className="eyebrow text-gold-text">Temáticas</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {TEMATICAS.map((tematica) => (
                <li key={tematica.slug}>
                  <Link
                    href={`/tematicas/${tematica.slug}`}
                    className="text-foreground hover:text-primary transition-colors"
                  >
                    {tematica.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold-text">El sitio</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/formaciones"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Formaciones
                </Link>
              </li>
              <li>
                <Link
                  href="/biblioteca"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Biblioteca
                </Link>
              </li>
              <li>
                <Link
                  href="/tienda"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Tienda
                </Link>
              </li>
              <li>
                <Link
                  href="/material-gratuito"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Material gratuito
                </Link>
              </li>
              <li>
                <Link
                  href="/obras"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Obras de arte
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos"
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Términos
                </Link>
              </li>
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
