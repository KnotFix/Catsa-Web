import type { Metadata } from "next";
import { Poppins, Source_Sans_3 } from "next/font/google";
import { LANG, traductor, type Idioma } from "@/config/idioma";
import { descripcionSitio, sitio } from "@/config/sitio";
import { env } from "@/lib/env";
import "@/app/globals.css";

// Tipografía de la bitácora: Poppins para títulos, Source Sans 3 para texto.
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

/** Metadatos de base de cada layout raíz. */
export function metadatosRaiz(idioma: Idioma = "es"): Metadata {
  return {
    metadataBase: new URL(env.SITE_URL),
    title: {
      default: `${sitio.nombre} · ${sitio.nombreLegal}`,
      template: `%s · ${sitio.nombre}`,
    },
    description: descripcionSitio(traductor(idioma)),
    openGraph: { siteName: sitio.nombre, locale: idioma === "en" ? "en_US" : "es_CR", type: "website" },
    // Fuera de producción, además de robots.txt, cada página pide no ser indexada.
    robots: env.INDEXAR ? undefined : { index: false, follow: false },
  };
}

/**
 * <html> y <body> de toda la aplicación. No hay un layout raíz único porque el
 * idioma de la página va en <html lang>: lo usan los layouts de (sitio), en y
 * admin, y global-not-found. Pasar de uno a otro recarga la página completa.
 */
export function Documento({ idioma = "es", children }: { idioma?: Idioma; children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: admin/layout.tsx le pone data-barra antes de que React hidrate.
    <html
      lang={LANG[idioma]}
      className={`${poppins.variable} ${sourceSans.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
