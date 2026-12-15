"use client";

import { useLinkStatus } from "next/link";
import { cn } from "@/lib/utils";

/**
 * Señal dentro de un <Link> mientras la página siguiente viene en camino: el
 * clic se nota en el acto, antes de que salga el esqueleto. Aparece a los
 * 100 ms para no parpadear cuando la respuesta es inmediata. El <Link> que la
 * contiene necesita `relative`.
 */
export function EnlaceCargando({ className }: { className?: string }) {
  const { pending } = useLinkStatus();
  return (
    <span
      aria-hidden
      data-cargando={pending || undefined}
      className={cn(
        "pointer-events-none absolute inset-x-3 bottom-0.5 h-0.5 rounded-full bg-catsa-sprout opacity-0 transition-opacity ease-catsa",
        pending && "opacity-100 delay-100 motion-safe:animate-pulse",
        className,
      )}
    />
  );
}
