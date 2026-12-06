"use client";

import { useMemo, useState } from "react";
import { ProductoCard } from "@/components/producto-card";
import {
  PRODUCTOS_CATALOGO,
  type ProductoCatalogo,
  type TipoProducto,
} from "@/data/catalogo";
import { CATEGORIAS, type CategoriaId } from "@/data/taxonomia";

type FiltroAcceso = "todos" | "gratuitos" | TipoProducto;

export function ContenidosExplorador({
  categoriaInicial = "todas",
  filtroInicial = "todos",
}: {
  categoriaInicial?: CategoriaId | "todas";
  filtroInicial?: FiltroAcceso;
}) {
  const [categoria, setCategoria] = useState<CategoriaId | "todas">(
    categoriaInicial
  );
  const [acceso, setAcceso] = useState<FiltroAcceso>(filtroInicial);
  const [busqueda, setBusqueda] = useState("");

  const filtrados: ProductoCatalogo[] = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    return PRODUCTOS_CATALOGO.filter((p) => {
      if (
        categoria !== "todas" &&
        p.categoria !== categoria &&
        !p.categoriasSecundarias.includes(categoria)
      ) {
        return false;
      }
      if (acceso === "gratuitos" && !p.gratuito) return false;
      if (
        (acceso === "recurso" || acceso === "kit" || acceso === "coleccion") &&
        p.tipo !== acceso
      ) {
        return false;
      }
      if (q) {
        const texto = `${p.titulo} ${p.subtitulo} ${p.descripcion}`.toLowerCase();
        if (!texto.includes(q)) return false;
      }
      return true;
    });
  }, [categoria, acceso, busqueda]);

  function limpiarFiltros() {
    setCategoria("todas");
    setAcceso("todos");
    setBusqueda("");
  }

  return (
    <div>
      <div className="border border-border bg-parchment p-5 sm:p-6 space-y-5">
        <div className="grid gap-4 md:grid-cols-3">
          <div>
            <label
              htmlFor="filtro-busqueda"
              className="block eyebrow text-gold-text"
            >
              Buscar
            </label>
            <input
              id="filtro-busqueda"
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Ej. Navidad, Trivium, pantallas…"
              className="mt-2 w-full border border-input bg-background px-3 py-2.5 text-base text-foreground focus:border-primary focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="filtro-categoria"
              className="block eyebrow text-gold-text"
            >
              Categoría
            </label>
            <select
              id="filtro-categoria"
              value={categoria}
              onChange={(e) =>
                setCategoria(e.target.value as CategoriaId | "todas")
              }
              className="mt-2 w-full border border-input bg-background px-3 py-2.5 text-base text-foreground focus:border-primary focus:outline-none"
            >
              <option value="todas">Todas las categorías</option>
              {CATEGORIAS.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.nombre}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filtro-tipo"
              className="block eyebrow text-gold-text"
            >
              Tipo
            </label>
            <select
              id="filtro-tipo"
              value={acceso}
              onChange={(e) => setAcceso(e.target.value as FiltroAcceso)}
              className="mt-2 w-full border border-input bg-background px-3 py-2.5 text-base text-foreground focus:border-primary focus:outline-none"
            >
              <option value="todos">Todos los contenidos</option>
              <option value="gratuitos">Gratuitos</option>
              <option value="coleccion">Colecciones</option>
              <option value="kit">Kits</option>
              <option value="recurso">Recursos individuales</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          <p>
            <strong className="text-foreground">{filtrados.length}</strong>{" "}
            {filtrados.length === 1 ? "resultado" : "resultados"}
          </p>
          {(categoria !== "todas" || acceso !== "todos" || busqueda !== "") && (
            <button
              type="button"
              onClick={limpiarFiltros}
              className="eyebrow text-primary hover:underline underline-offset-4"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {filtrados.length === 0 ? (
        <div className="mt-10 border border-border bg-parchment p-8 text-center">
          <p className="font-display text-2xl text-primary">
            No encontramos materiales con esos filtros.
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="mt-4 eyebrow text-foreground underline underline-offset-4 hover:text-primary"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((producto) => (
            <ProductoCard key={producto.slug} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
