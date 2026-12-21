import type { Idioma } from "@/config/idioma";

/** Para los enlaces con target="_blank": el lector de pantalla avisa que se abre otra pestaña. */
export function PestanaNueva({ idioma = "es" }: { idioma?: Idioma }) {
  return (
    <span className="sr-only">
      {idioma === "en" ? " (opens in a new tab)" : " (abre en una pestaña nueva)"}
    </span>
  );
}
