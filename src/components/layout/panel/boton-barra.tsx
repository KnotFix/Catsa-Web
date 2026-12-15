"use client";

import { ChevronLeft } from "lucide-react";
import { Ayuda } from "./ayuda-barra";
import { cambiarBarraMini, useBarraMini } from "./use-barra-mini";

/** Flecha en el borde de la barra lateral: la deja solo con los iconos o la vuelve a abrir. */
export function BotonBarra() {
  const mini = useBarraMini();
  return (
    <Ayuda texto="Expandir el menú">
      <button
        type="button"
        aria-label={mini ? "Expandir el menú" : "Minimizar el menú"}
        aria-expanded={!mini}
        aria-controls="barra-lateral"
        onClick={() => cambiarBarraMini(!mini)}
        className="absolute top-9 -right-3.5 grid size-7 place-items-center rounded-full border bg-card text-catsa-ink shadow-sm transition-colors ease-catsa outline-none hover:bg-catsa-cream focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ChevronLeft
          className="size-4 transition-transform ease-catsa motion-reduce:transition-none barra-mini:rotate-180"
          aria-hidden
        />
      </button>
    </Ayuda>
  );
}
