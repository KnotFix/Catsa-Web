import type { Route } from "next";
import Link from "next/link";
import { EnlaceCargando } from "@/components/shared/enlace-cargando";
import { cn } from "@/lib/utils";

export type OpcionFiltro = { titulo: string; href: Route; activa: boolean };

/**
 * Barra de filtros de los listados del panel (estado, tipo, módulo…). Cada opción es
 * un enlace, así el filtro queda en la dirección y se puede compartir o volver atrás.
 */
export function FiltroEnlaces({ etiqueta, opciones }: { etiqueta: string; opciones: OpcionFiltro[] }) {
  return (
    <nav aria-label={etiqueta} className="flex max-w-full flex-wrap gap-1 rounded-lg bg-card p-1">
      {opciones.map((o) => (
        <Link
          key={o.titulo}
          href={o.href}
          aria-current={o.activa ? "page" : undefined}
          className={cn(
            "relative rounded-md px-3 py-3 text-sm font-semibold whitespace-nowrap movil:py-1.5",
            o.activa ? "bg-catsa-ink text-white" : "text-catsa-body hover:bg-catsa-cream",
          )}
        >
          {o.titulo}
          <EnlaceCargando />
        </Link>
      ))}
    </nav>
  );
}
