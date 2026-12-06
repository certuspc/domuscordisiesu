import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h1 className="font-display text-6xl font-semibold text-primary">404</h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Esta página no existe o cambió de lugar.
        </p>
        <Button
          asChild
          className="eyebrow mt-10 h-auto rounded-none px-10 py-5"
        >
          <Link href="/">Volver al inicio</Link>
        </Button>
      </div>
    </section>
  );
}
