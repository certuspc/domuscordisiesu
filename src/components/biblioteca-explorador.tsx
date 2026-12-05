"use client";

import { useMemo, useState } from "react";
import { ProductoCard } from "@/components/producto-card";
import {
  PRODUCTOS_CATALOGO,
  type ProductoCatalogo,
  type TipoProducto,
} from "@/data/catalogo";
import {
  CATEGORIAS,
  ETAPAS_VIAJE,
  type CategoriaId,
  type EtapaId,
} from "@/data/taxonomia";

type FiltroAcceso = "todos" | "gratuitos" | TipoProducto;

export function BibliotecaExplorador({
  categoriaInicial = "todas",
  etapaInicial = "todas",
  filtroInicial = "todos",
}: {
  categoriaInicial?: CategoriaId | "todas";
  etapaInicial?: EtapaId | "todas";
  filtroInicial?: FiltroAcceso;
}) {
  const [categoria, setCategoria] = useState<CategoriaId | "todas">(
    categoriaInicial
  );
  const [etapa, setEtapa] = useState<EtapaId | "todas">(etapaInicial);
  const [acceso, setAcceso] = useState<FiltroAcceso>(filtroInicial);

  const filtrados: ProductoCatalogo[] = useMemo(() => {
    return PRODUCTOS_CATALOGO.filter((p) => {
      if (
        categoria !== "todas" &&
        p.categoria !== categoria &&
        !p.categoriasSecundarias.includes(categoria)
      ) {
        return false;
      }
      if (etapa !== "todas" && p.etapa !== etapa) {
        return false;
      }
      if (acceso === "gratuitos" && !p.gratuito) return false;
      if (
        (acceso === "recurso" || acceso === "kit" || acceso === "coleccion") &&
        p.tipo !== acceso
      ) {
        return false;
      }
      return true;
    });
  }, [categoria, etapa, acceso]);

  function limpiarFiltros() {
    setCategoria("todas");
    setEtapa("todas");
    setAcceso("todos");
  }

  return (
    <div>
      {/* Controles de filtrado */}
      <div className="border border-border bg-parchment p-6 md:p-8 space-y-6">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <label
              htmlFor="filtro-etapa"
              className="block eyebrow text-gold-text"
            >
              Etapa del camino
            </label>
            <select
              id="filtro-etapa"
              value={etapa}
              onChange={(e) => setEtapa(e.target.value as EtapaId | "todas")}
              className="mt-2 w-full border border-input bg-background px-3 py-2.5 text-base text-foreground focus:border-primary focus:outline-none"
            >
              <option value="todas">Todas las etapas</option>
              {ETAPAS_VIAJE.map((et) => (
                <option key={et.id} value={et.id}>
                  {et.orden}. {et.nombre}
                </option>
              ))}
            </select>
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
              <option value="todas">Todas las categorías (7)</option>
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
              Formato / Acceso
            </label>
            <select
              id="filtro-tipo"
              value={acceso}
              onChange={(e) => setAcceso(e.target.value as FiltroAcceso)}
              className="mt-2 w-full border border-input bg-background px-3 py-2.5 text-base text-foreground focus:border-primary focus:outline-none"
            >
              <option value="todos">Todo el catálogo</option>
              <option value="gratuitos">Solo gratuitos</option>
              <option value="coleccion">Colecciones de kits (-10%)</option>
              <option value="kit">Kits de recursos (-15% / -20%)</option>
              <option value="recurso">Recursos individuales (US$ 9)</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4 text-sm text-muted-foreground">
          <p>
            Mostrando <strong className="text-foreground">{filtrados.length}</strong>{" "}
            {filtrados.length === 1 ? "material" : "materiales"}
          </p>
          {(categoria !== "todas" || etapa !== "todas" || acceso !== "todos") && (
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

      {/* Grilla */}
      {filtrados.length === 0 ? (
        <div className="mt-12 border border-border bg-parchment p-10 text-center">
          <p className="font-display text-2xl text-primary">
            No encontramos materiales con esa combinación de filtros.
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="mt-4 eyebrow text-foreground underline underline-offset-4 hover:text-primary"
          >
            Ver toda la biblioteca
          </button>
        </div>
      ) : (
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {filtrados.map((producto) => (
            <ProductoCard key={producto.slug} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
