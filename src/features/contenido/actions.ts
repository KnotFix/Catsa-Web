"use server";

import { refresh } from "next/cache";
import { apiPanel, intentar } from "@/features/auth/server/panel";
import type { AjustesPanel, EspacioPanel, GuardarAjustes } from "./types";

/** Sin `datosEn`, lo guardado en inglés no cambia. Django valida contra la definición del espacio y avisa al sitio para que lo muestre. */
export async function guardarEspacio(
  clave: string,
  datos: Record<string, unknown>,
  datosEn?: Record<string, string>,
  /** `actualizado_en` de la versión editada (null si nunca se había editado). Sin él, reemplaza. */
  editadoDesde?: string | null,
) {
  const resultado = await intentar(() =>
    apiPanel<EspacioPanel>(`/api/panel/contenido/espacios/${encodeURIComponent(clave)}/`, {
      method: "PUT",
      body: { datos, datos_en: datosEn, ...(editadoDesde !== undefined && { editado_desde: editadoDesde }) },
    }),
  );
  if (resultado.ok) refresh();
  return resultado;
}

/** Contacto, horario, redes e imagen para compartir. Cambian en todo el sitio a la vez. */
export async function guardarAjustes(datos: GuardarAjustes) {
  const resultado = await intentar(() =>
    apiPanel<AjustesPanel>("/api/panel/contenido/ajustes/", { method: "PUT", body: datos }),
  );
  if (resultado.ok) refresh();
  return resultado;
}
