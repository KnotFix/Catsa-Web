"use client";

import { useEffect } from "react";
import { avisarActividad } from "../actividad";

/** Desde aquí /puestos muestra el detalle al lado de la lista (punto de corte `tablet:`). */
const DOS_COLUMNAS = "(min-width: 900px)";

/**
 * Cuenta la visita al puesto y los toques en sus botones para postularse
 * (los enlaces con `data-postular`). No dibuja nada. Va solo en el sitio: la
 * vista previa del panel usa el mismo detalle y no debe contar.
 *
 * `visita` es falso para el puesto que /puestos muestra de entrada: nadie lo
 * eligió. Si la persona lo toca en la lista, ahí sí cuenta.
 * `soloDosColumnas`: en el celular la columna derecha existe pero no se ve.
 */
export function ContarActividad({
  slug,
  visita = true,
  soloDosColumnas = false,
}: {
  slug: string;
  visita?: boolean;
  soloDosColumnas?: boolean;
}) {
  useEffect(() => {
    if (visita && (!soloDosColumnas || window.matchMedia(DOS_COLUMNAS).matches))
      avisarActividad(slug, "visita");
    const alTocar = (e: MouseEvent) => {
      const enlace = e.target instanceof Element && e.target.closest("[data-postular]");
      if (enlace) avisarActividad(slug, "postulacion");
    };
    document.addEventListener("click", alTocar);
    return () => document.removeEventListener("click", alTocar);
  }, [slug, visita, soloDosColumnas]);
  return null;
}
