import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

export function WhatsappBoton() {
  const href = whatsappHref();
  const baseClass =
    "fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 md:px-5 md:py-3 text-white shadow-lg";

  if (!href) {
    return (
      <span
        role="img"
        aria-label="WhatsApp (número pendiente)"
        title="[PENDIENTE: global · número de WhatsApp en NEXT_PUBLIC_WHATSAPP_NUMBER]"
        className={`${baseClass} opacity-60 cursor-not-allowed`}
      >
        <MessageCircle size={26} aria-hidden="true" />
        <span className="hidden md:inline font-sans text-sm font-medium">
          WhatsApp
        </span>
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className={`${baseClass} transition-transform hover:scale-105`}
    >
      <MessageCircle size={26} aria-hidden="true" />
      <span className="hidden md:inline font-sans text-sm font-medium">
        WhatsApp
      </span>
    </a>
  );
}
