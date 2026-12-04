import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

/**
 * Crawlers de IA a los que se les permite el sitio explícitamente.
 *
 * Sin una regla propia igualmente entrarían por el `User-agent: *`, pero
 * declararlos deja la intención explícita: este contenido está pensado para ser
 * citado por modelos de lenguaje, no sólo indexado por buscadores.
 *
 * - GPTBot / OAI-SearchBot / ChatGPT-User: OpenAI
 * - ClaudeBot / Claude-User / Claude-SearchBot: Anthropic
 * - PerplexityBot / Perplexity-User: Perplexity
 * - Google-Extended: Gemini y AI Overviews (no afecta el ranking de Búsqueda)
 * - Applebot-Extended: Apple Intelligence
 * - CCBot: Common Crawl, del que se nutren varios modelos
 * - Bytespider / Amazonbot / meta-externalagent: TikTok, Amazon, Meta
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
