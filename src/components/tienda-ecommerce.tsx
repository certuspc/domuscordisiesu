"use client";

import { useMemo, useState } from "react";
import { ProductoCard } from "@/components/producto-card";
import type { ProductoCatalogo, TipoProducto } from "@/data/catalogo";
import { CATEGORIAS, type CategoriaId } from "@/data/taxonomia";

type FiltroTipoTienda = "todos" | TipoProducto;

export function TiendaEcommerce({
  productos,
}: {
  productos: ProductoCatalogo[];
}) {
  const [categoria, setCategoria] = useState<CategoriaId | "todas">("todas");
  const [tipo, setTipo] = useState<FiltroTipoTienda>("todos");
  const [busqueda, setBusqueda] = useState("");

  const filtrados = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return productos.filter((p) => {
      if (
        categoria !== "todas" &&
        p.categoria !== categoria &&
        !p.categoriasSecundarias.includes(categoria)
      ) {
        return false;
      }
      if (tipo !== "todos" && p.tipo !== tipo) return false;
      if (q) {
        const texto = `${p.titulo} ${p.subtitulo}`.toLowerCase();
        if (!texto.includes(q)) return false;
      }
      return true;
    });
  }, [productos, categoria, tipo, busqueda]);

  return (
    <div>
      {/* Barra de búsqueda y tipo */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border border-border bg-parchment p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "todos", label: "Todo" },
              { id: "coleccion", label: "Colecciones" },
              { id: "kit", label: "Kits" },
              { id: "recurso", label: "Individuales" },
            ] as const
          ).map((tab) => {
            const activo = tipo === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTipo(tab.id)}
                className={`border px-3.5 py-2 text-xs font-display font-bold uppercase tracking-[0.12em] transition-colors ${
                  activo
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-primary"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          aria-label="Buscar en la tienda"
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          placeholder="Buscar producto…"
          className="w-full md:w-72 border border-input bg-background px-3.5 py-2 text-base text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {/* Colecciones por categoría */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setCategoria("todas")}
          className={`border px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-[0.12em] transition-colors ${
            categoria === "todas"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-background text-muted-foreground hover:text-primary"
          }`}
        >
          Todas las temáticas
        </button>
        {CATEGORIAS.map((cat) => {
          const activo = categoria === cat.slug;
          return (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setCategoria(cat.slug)}
              className={`border px-3 py-1.5 text-xs font-display font-semibold uppercase tracking-[0.12em] transition-colors ${
                activo
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-primary"
              }`}
            >
              {cat.nombre}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        <strong className="text-foreground">{filtrados.length}</strong>{" "}
        {filtrados.length === 1 ? "producto disponible" : "productos disponibles"}
      </p>

      {/* Grilla de e-commerce */}
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map((producto) => (
          <ProductoCard
            key={producto.slug}
            producto={producto}
            mostrarComprar
          />
        ))}
      </div>
    </div>
  );
}
