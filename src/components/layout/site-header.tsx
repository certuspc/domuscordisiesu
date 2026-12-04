import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background/95">
      <div className="mx-auto max-w-6xl px-6 py-5 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/marca/sagrado-corazon.jpg"
            width={40}
            height={40}
            sizes="40px"
            alt=""
            className="h-10 w-10 object-contain mix-blend-multiply"
          />
          <span className="eyebrow text-primary">Domus Cordis Iesu</span>
        </Link>
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-6">
          <Link
            href="/#tematicas"
            className="eyebrow text-foreground hover:text-primary transition-colors"
          >
            Temáticas
          </Link>
          <Link
            href="/formaciones"
            className="eyebrow text-foreground hover:text-primary transition-colors"
          >
            Formaciones
          </Link>
          <Link
            href="/material-gratuito"
            className="eyebrow text-foreground hover:text-primary transition-colors"
          >
            Material gratuito
          </Link>
        </nav>
      </div>
    </header>
  );
}
