"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { validarLead, type OrigenLead } from "@/lib/lead";

const PDF_URL = "/descargas/el-corazon-de-jesus-nuestro-hogar.pdf";
const PDF_NAME = "El_corazon_de_Jesus_nuestro_hogar.pdf";

export function LeadForm({ origen }: { origen: OrigenLead }) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const fd = new FormData(e.currentTarget);
    const nombre = String(fd.get("nombre") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const sitio = String(fd.get("sitio") ?? "");

    const validacion = validarLead({ nombre, email, origen });
    if (!validacion.ok) {
      setError(validacion.error);
      return;
    }

    setError(null);
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, origen, sitio }),
      });
      if (!res.ok) {
        let mensaje = "";
        try {
          const data: unknown = await res.json();
          const e = (data as { error?: unknown } | null)?.error;
          if (typeof e === "string") mensaje = e;
        } catch {}
        throw new Error(mensaje);
      }
      setStatus("done");
    } catch (err) {
      setStatus("error");
      const mensaje = err instanceof Error ? err.message : "";
      setError(
        mensaje ||
          "No pudimos registrar tu pedido. Probá de nuevo en unos minutos."
      );
    }
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className="mt-12 border border-gold bg-parchment px-8 py-10"
      >
        <p className="font-display text-2xl text-primary">
          ¡Gracias! Recibimos tu pedido.
        </p>
        <p className="mt-3 text-muted-foreground">
          Ya podés descargar el material.
        </p>
        <Button
          asChild
          className="eyebrow mt-6 h-auto gap-3 rounded-none px-8 py-4"
        >
          <a href={PDF_URL} download={PDF_NAME}>
            Descargar el PDF
            <span
              aria-hidden="true"
              className="font-display text-base leading-none"
            >
              ↓
            </span>
          </a>
        </Button>
      </div>
    );
  }

  const field =
    "mt-2 w-full border-0 border-b border-input bg-transparent px-1 py-3 text-lg text-foreground outline-none transition-colors focus:border-primary";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative mt-12 space-y-8 text-left"
    >
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
      >
        <label>
          Sitio web
          <input name="sitio" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow text-muted-foreground">Nombre</span>
        <input
          name="nombre"
          type="text"
          autoComplete="given-name"
          required
          maxLength={100}
          className={field}
        />
      </label>
      <label className="block">
        <span className="eyebrow text-muted-foreground">
          Correo electrónico
        </span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={255}
          className={field}
        />
      </label>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "sending"}
        className="eyebrow h-auto w-full rounded-none py-5"
      >
        {status === "sending" ? "Registrando…" : "Recibir el material"}
      </Button>
      {/* [PENDIENTE: /material-gratuito · cambiar la nota del formulario cuando el envío por correo esté activo (dominio verificado en Resend)] */}
      <p className="text-center text-xs italic text-muted-foreground">
        El envío por correo todavía no está habilitado. Al completar tus datos,
        podrás descargar el PDF aquí.
      </p>
    </form>
  );
}
