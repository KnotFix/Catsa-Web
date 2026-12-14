import { useEffect } from "react";

/** Mientras haya cambios sin guardar, el navegador pide confirmar antes de cerrar o recargar la pestaña. */
export function useAvisoAlSalir(sucio: boolean) {
  useEffect(() => {
    if (!sucio) return;
    const avisar = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", avisar);
    return () => window.removeEventListener("beforeunload", avisar);
  }, [sucio]);
}
