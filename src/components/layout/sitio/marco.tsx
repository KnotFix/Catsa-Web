import { Suspense } from "react";
import { EncabezadoSitio } from "@/components/layout/sitio/encabezado";
import { PieSitio } from "@/components/layout/sitio/pie";
import { SaltarContenido } from "@/components/layout/sitio/saltar-contenido";
import { Movimiento } from "@/components/sitio/movimiento";
import type { Idioma } from "@/config/idioma";
import "@/components/sitio/botones.css";
import "@/app/(sitio)/sitio.css";

/**
 * Barra, contenido y pie del sitio público, en el idioma de la página. La barra
 * es fija y flota sobre el contenido: cada página deja su propio espacio arriba.
 */
export function MarcoSitio({ idioma, children }: { idioma: Idioma; children: React.ReactNode }) {
  return (
    <>
      <SaltarContenido idioma={idioma} />
      <EncabezadoSitio idioma={idioma} />
      <main id="contenido" className="flex-1">
        {children}
      </main>
      <PieSitio idioma={idioma} />
      <Suspense>
        <Movimiento />
      </Suspense>
    </>
  );
}
