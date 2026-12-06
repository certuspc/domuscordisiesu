"use client";

import { useMemo, useState } from "react";
import {
  CATEGORIAS_LIBROS,
  LIBROS_RECOMENDADOS,
  type CategoriaLibro,
} from "@/data/libros";

export function LibrosExplorador() {
  const [categoria, setCategoria] = useState<CategoriaLibro | "Todas">("Todas");

  const filtrados = useMemo(() => {
    if (categoria === "Todas") return LIBROS_RECOMENDADOS;
    return LIBROS_RECOMENDADOS.filter((l) => l.categoria === categoria);
  }, [categoria]);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {(["Todas", ...CATEGORIAS_LIBROS] as const).map((cat) => {
          const activo = categoria === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoria(cat)}
              className={`border px-4 py-2 text-xs font-display font-bold uppercase tracking-[0.14em] transition-colors ${
                activo
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-parchment text-foreground hover:border-primary"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtrados.map((libro) => (
          <article
            key={libro.slug}
            className="flex flex-col border border-border bg-parchment p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow text-gold-text">{libro.categoria}</p>
              <span className="text-xs text-muted-foreground">
                {libro.edadOPublico}
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-primary">
              {libro.titulo}
            </h2>
            <p className="mt-1 text-base italic text-foreground">
              {libro.autor}
            </p>
            <p className="mt-4 text-sm font-semibold text-primary">
              {libro.paraQue}
            </p>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">
              {libro.resena}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
