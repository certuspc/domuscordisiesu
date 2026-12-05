"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export function MenuMovil({
  items,
}: {
  items: ReadonlyArray<{ href: string; label: string }>;
}) {
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname();
  const [pathAnterior, setPathAnterior] = useState(pathname);
  if (pathname !== pathAnterior) {
    setPathAnterior(pathname);
    setAbierto(false);
  }

  useEffect(() => {
    if (!abierto) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setAbierto(false);
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [abierto]);

  return (
    <>
      <button
        type="button"
        className="lg:hidden inline-flex h-11 w-11 items-center justify-center text-primary"
        aria-expanded={abierto}
        aria-controls="menu-movil"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        onClick={() => setAbierto((v) => !v)}
      >
        {abierto ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
      </button>
      {abierto && (
        <nav
          id="menu-movil"
          aria-label="Principal"
          className="lg:hidden absolute inset-x-0 top-full z-40 border-b border-border bg-background shadow-lg"
        >
          <ul>
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block border-t border-border px-6 py-4 font-display font-bold uppercase tracking-[0.16em] text-base text-foreground hover:text-primary"
                  onClick={() => setAbierto(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
}
