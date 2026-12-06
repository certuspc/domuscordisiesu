"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { PLANES_ACOMPANAMIENTO } from "@/data/acompanamiento";
import { whatsappHref } from "@/lib/whatsapp";

export function ConsultaAcompanamientoForm({
  origen = "acompanamiento",
}: {
  origen?: string;
}) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState(PLANES_ACOMPANAMIENTO[0].titulo);
  const [familia, setFamilia] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);

  const resumenWhatsApp = [
    `Hola, soy ${nombre.trim() || "una familia interesada"} (${email.trim() || "sin correo"}).`,
    `Servicio de interés: ${plan}.`,
    familia.trim() ? `Edades / realidad familiar: ${familia.trim()}.` : null,
    mensaje.trim() ? `Consulta: ${mensaje.trim()}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  const waUrl = whatsappHref(resumenWhatsApp);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const n = nombre.trim();
    const em = email.trim();

    if (!n || n.length > 100) {
      setError("Ingresá tu nombre.");
      return;
    }
    if (!em || em.length > 255 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
      setError("Ingresá un correo válido.");
      return;
    }

    setError(null);
    setEnviando(true);
    try {
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: n, email: em, origen }),
      });
    } catch {
      // Aunque el envío de correo no esté configurado en local, ofrecemos el enlace directo de WhatsApp.
    } finally {
      setEnviando(false);
      setEnviado(true);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="border border-border bg-parchment p-8 md:p-10 space-y-6"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label htmlFor="acomp-nombre" className="block eyebrow text-gold-text">
            Nombre
          </label>
          <input
            id="acomp-nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            className="mt-2 w-full border border-input bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none"
            placeholder="Tu nombre y apellido"
          />
        </div>
        <div>
          <label htmlFor="acomp-email" className="block eyebrow text-gold-text">
            Correo electrónico
          </label>
          <input
            id="acomp-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-2 w-full border border-input bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none"
            placeholder="nombre@correo.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="acomp-plan" className="block eyebrow text-gold-text">
          ¿Qué tipo de acompañamiento buscás?
        </label>
        <select
          id="acomp-plan"
          value={plan}
          onChange={(e) => setPlan(e.target.value)}
          className="mt-2 w-full border border-input bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none"
        >
          {PLANES_ACOMPANAMIENTO.map((item) => (
            <option key={item.slug} value={item.titulo}>
              {item.titulo}
            </option>
          ))}
          <option value="Orientación general / consulta sobre Academia u Ordo Die">
            Orientación general / consulta sobre Academia u Ordo Die
          </option>
        </select>
      </div>

      <div>
        <label htmlFor="acomp-familia" className="block eyebrow text-gold-text">
          Edades de tus hijos y situación actual
        </label>
        <input
          id="acomp-familia"
          type="text"
          value={familia}
          onChange={(e) => setFamilia(e.target.value)}
          className="mt-2 w-full border border-input bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none"
          placeholder="Ej. 3 hijos (4, 7 y 10 años), queremos ordenar lecturas y vida sin pantallas"
        />
      </div>

      <div>
        <label htmlFor="acomp-mensaje" className="block eyebrow text-gold-text">
          Contanos brevemente tu inquietud
        </label>
        <textarea
          id="acomp-mensaje"
          rows={4}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className="mt-2 w-full border border-input bg-background px-4 py-3 text-base text-foreground focus:border-primary focus:outline-none"
          placeholder="Qué te preocupa hoy en la educación de tu familia o qué te gustaría construir"
        />
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      {enviado ? (
        <div className="border border-gold/50 bg-background p-6 space-y-4">
          <p className="font-display text-2xl font-semibold text-primary">
            ¡Consulta preparada!
          </p>
          <p className="text-base text-muted-foreground">
            Para darte una respuesta rápida y enviarte la propuesta personalizada,
            completá el envío directo por WhatsApp con tu resumen ya cargado:
          </p>
          {waUrl && (
            <Button asChild className="eyebrow h-auto rounded-none px-8 py-4">
              <a href={waUrl} target="_blank" rel="noopener noreferrer">
                Enviar consulta por WhatsApp
              </a>
            </Button>
          )}
        </div>
      ) : (
        <div className="flex flex-wrap items-center gap-4">
          <Button
            type="submit"
            disabled={enviando}
            className="eyebrow h-auto rounded-none px-10 py-5"
          >
            {enviando ? "Preparando consulta…" : "Solicitar propuesta"}
          </Button>
          {waUrl && (
            <Button
              asChild
              variant="outline"
              className="eyebrow h-auto rounded-none px-8 py-5"
            >
              <a href={waUrl} target="_blank" rel="noopener noreferrer">
                Escribir directo por WhatsApp
              </a>
            </Button>
          )}
        </div>
      )}
    </form>
  );
}
