"use client";

import { useState } from "react";
import { Check, Link2, MessageCircle } from "lucide-react";

/**
 * Compartir un puesto: estas vacantes se pasan de mano en mano por WhatsApp.
 * La dirección se toma de la página en el momento del clic, sin filtros ni anclas.
 */
export function CompartirPuesto({ titulo }: { titulo: string }) {
  const [copiado, setCopiado] = useState(false);
  const direccion = () => window.location.href.split(/[?#]/)[0];

  async function copiar() {
    try {
      await navigator.clipboard.writeText(direccion());
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      // Sin permiso para el portapapeles: el enlace sigue en la barra del navegador.
    }
  }

  const boton =
    "inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-catsa-line bg-catsa-paper px-2 py-2.5 text-[0.9375rem] font-semibold whitespace-nowrap text-catsa-body transition-colors hover:border-catsa-green hover:text-catsa-green";

  return (
    <div>
      <p className="text-xs font-bold tracking-[0.08em] text-catsa-muted uppercase">Compartir este puesto</p>
      <div className="mt-2.5 flex gap-2">
        <button
          type="button"
          className={boton}
          onClick={() =>
            window.open(
              `https://wa.me/?text=${encodeURIComponent(`${titulo} · CATSA ${direccion()}`)}`,
              "_blank",
              "noopener,noreferrer",
            )
          }
        >
          <MessageCircle className="size-4" aria-hidden />
          WhatsApp
        </button>
        <button type="button" className={boton} onClick={copiar}>
          {copiado ? <Check className="size-4" aria-hidden /> : <Link2 className="size-4" aria-hidden />}
          {copiado ? "Copiado" : "Copiar enlace"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copiado ? "Enlace copiado" : ""}
      </p>
    </div>
  );
}
