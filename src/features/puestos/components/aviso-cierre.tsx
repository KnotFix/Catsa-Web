import { CalendarClock } from "lucide-react";
import { diasHasta, formatearDiaYMes } from "@/lib/formato";
import { cn } from "@/lib/utils";

/** Una semana o menos: se avisa en ámbar y en días. */
const PRONTO = 7;

/**
 * Cuándo cierra un puesto. Faltando una semana o menos lo dice en días
 * ("Cierra en 3 días") y en ámbar; si no, con el día y el mes (la fecha
 * completa está en la ficha del puesto). Solo en el servidor y
 * dentro de una petición: cuenta desde hoy.
 */
export function AvisoCierre({
  cierraEl,
  sobreOscuro,
  className,
}: {
  cierraEl: string | null;
  sobreOscuro?: boolean;
  className?: string;
}) {
  if (!cierraEl) return null;
  const dias = diasHasta(cierraEl);
  const pronto = dias <= PRONTO;
  const texto =
    dias <= 0
      ? "Cierra hoy"
      : dias === 1
        ? "Cierra mañana"
        : pronto
          ? `Cierra en ${dias} días`
          : `Cierra el ${formatearDiaYMes(cierraEl)}`;

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold whitespace-nowrap",
        pronto
          ? "bg-catsa-amber-bg text-catsa-amber-ink"
          : sobreOscuro
            ? "bg-white/12 text-catsa-cream backdrop-blur"
            : "bg-catsa-cream text-catsa-muted",
        className,
      )}
    >
      <CalendarClock className="size-3.5" aria-hidden />
      {texto}
    </span>
  );
}
