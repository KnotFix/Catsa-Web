"use client";

import type { ReactNode } from "react";
import { Tooltip } from "radix-ui";
import { useBarraMini } from "./use-barra-mini";

/** Con la barra minimizada, el nombre de cada icono al pasar el mouse o llegar con el teclado. */
export function Ayuda({ texto, children }: { texto: string; children: ReactNode }) {
  const mini = useBarraMini();
  return (
    <Tooltip.Provider delayDuration={100}>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
        {mini && (
          <Tooltip.Portal>
            <Tooltip.Content
              side="right"
              sideOffset={10}
              className="z-50 hidden rounded-md bg-catsa-ink px-2.5 py-1.5 text-xs font-semibold text-white shadow-md tablet:block"
            >
              {texto}
            </Tooltip.Content>
          </Tooltip.Portal>
        )}
      </Tooltip.Root>
    </Tooltip.Provider>
  );
}
