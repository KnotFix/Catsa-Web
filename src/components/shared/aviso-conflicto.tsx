"use client";

import { Confirmar } from "@/components/shared/confirmar";
import { Button } from "@/components/ui/button";

/**
 * Otra persona (u otra pestaña) guardó mientras se editaba esta página. No se
 * sobrescribió nada: aquí se elige ver la versión guardada o reemplazarla.
 */
export function AvisoConflicto({
  mensaje,
  ocupado,
  onReemplazar,
}: {
  mensaje: string;
  ocupado: boolean;
  onReemplazar: () => void;
}) {
  return (
    <div
      role="alert"
      className="grid gap-3 rounded-lg border border-catsa-danger/40 bg-catsa-danger-bg px-4 py-3"
    >
      <p className="text-sm text-catsa-ink">{mensaje}</p>
      <div className="flex flex-wrap gap-2">
        <Confirmar
          pregunta="¿Ver la versión guardada?"
          detalle="La página se recarga con lo que guardó la otra persona. Lo que usted escribió aquí y no se guardó se pierde: si lo quiere conservar, cópielo antes."
          confirmar="Recargar"
          peligro
          onConfirmar={() => window.location.reload()}
        >
          <Button type="button" variant="outline" size="sm" disabled={ocupado}>
            Ver la versión guardada
          </Button>
        </Confirmar>
        <Confirmar
          pregunta="¿Reemplazar con lo suyo?"
          detalle="Se guarda lo que usted tiene en pantalla y se pierden los cambios de la otra persona."
          confirmar="Reemplazar"
          peligro
          onConfirmar={onReemplazar}
        >
          <Button type="button" variant="outline" size="sm" disabled={ocupado}>
            Reemplazar con lo mío
          </Button>
        </Confirmar>
      </div>
    </div>
  );
}
