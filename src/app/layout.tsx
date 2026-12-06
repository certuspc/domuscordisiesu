import type { Metadata } from "next";
import { Cormorant_Garamond, EB_Garamond } from "next/font/google";
import { MotionProvider } from "@/components/motion-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteGraph } from "@/components/seo/site-graph";
import { WhatsappBoton } from "@/components/whatsapp-boton";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Domus Cordis Iesu — Formación católica para la familia",
    template: "%s — Domus Cordis Iesu",
  },
  description: "Formación católica para la familia.",
  applicationName: "Domus Cordis Iesu",
  authors: [{ name: "Domus Cordis Iesu" }],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${garamond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground overflow-x-clip">
        <SiteGraph />
        <SiteHeader />
        <main className="flex-1 min-w-0 overflow-x-clip">
          <MotionProvider>{children}</MotionProvider>
        </main>
        <SiteFooter />
        <WhatsappBoton />
      </body>
    </html>
  );
}
