"use client";

import { useEffect, useRef, useState } from "react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

/**
 * Mientras haya cambios sin guardar, pide confirmar antes de perderlos:
 * - al cerrar o recargar la pestaña, con el aviso del navegador;
 * - al seguir un enlace del panel o cerrar sesión, con una ventana propia. Next
 *   cambia de página sin recargar y ahí el navegador no avisa.
 *
 * Escucha los clics en window porque los enlaces están repartidos entre el menú
 * y la página, algunos en componentes de servidor. El botón Atrás no se puede
 * detener y queda sin aviso.
 */
export function AvisoAlSalir({ activo }: { activo: boolean }) {
  const router = useRouter();
  const [abierto, setAbierto] = useState(false);
  const continuar = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!activo) return;

    const alDescargar = (e: BeforeUnloadEvent) => e.preventDefault();

    const alHacerClic = (e: MouseEvent) => {
      if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element)) return;

      const formulario = e.target.closest<HTMLFormElement>("form[data-sale-del-panel]");
      const enlace = e.target.closest<HTMLAnchorElement>("a[href]");
      if (formulario && e.target.closest("button")) {
        continuar.current = () => formulario.requestSubmit();
      } else if (enlace && saleDeLaPagina(enlace)) {
        const { pathname, search, hash } = enlace;
        continuar.current = () => router.push(`${pathname}${search}${hash}` as Route);
      } else {
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      setAbierto(true);
    };

    window.addEventListener("beforeunload", alDescargar);
    window.addEventListener("click", alHacerClic, true);
    return () => {
      window.removeEventListener("beforeunload", alDescargar);
      window.removeEventListener("click", alHacerClic, true);
    };
  }, [activo, router]);

  return (
    <AlertDialog open={abierto} onOpenChange={setAbierto}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Salir sin guardar?</AlertDialogTitle>
          <AlertDialogDescription>
            Tiene cambios sin guardar en esta página. Si sale ahora, se pierden.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Seguir editando</AlertDialogCancel>
          <AlertDialogAction onClick={() => continuar.current?.()}>Salir sin guardar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

/** Los que abren otra pestaña, los de otro sitio y los del texto que se edita no pierden nada. */
function saleDeLaPagina(enlace: HTMLAnchorElement): boolean {
  if ((enlace.target && enlace.target !== "_self") || enlace.hasAttribute("download")) return false;
  if (enlace.isContentEditable || enlace.origin !== location.origin) return false;
  return enlace.pathname !== location.pathname || enlace.search !== location.search;
}
