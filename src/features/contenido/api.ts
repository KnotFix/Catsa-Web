import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Idioma } from "@/config/idioma";
import { ApiError } from "@/lib/api/errores";
import { etiquetas } from "@/lib/api/etiquetas";
import { apiFetch } from "@/lib/api/http";
import { conRespaldo } from "@/lib/api/respaldo";
import { textosDelDiseno, type Espacio } from "./espacios";

/**
 * Espacios editables (bitácora D-007): textos e imágenes en lugares fijos del
 * diseño. Django guarda cada espacio validado contra su esquema; aquí se vuelve
 * a validar con zod y, si algo no calza o la API no responde, se usa el texto
 * por defecto del diseño. Así un espacio nunca rompe la página.
 */
export async function obtenerEspacio<T>(espacio: Espacio<T>, idioma: Idioma): Promise<T> {
  const { datos, datos_en } = await leerEspacio(espacio.clave);
  const porDefecto = textosDelDiseno(espacio, idioma);
  // En inglés: la traducción del diseño, las imágenes elegidas en español y lo que
  // se haya editado en inglés. Un texto solo en español nunca llega a esta página.
  const crudo = idioma === "en" ? { ...porDefecto, ...soloImagenes(datos), ...datos_en } : datos;
  const validado = espacio.esquema.safeParse(crudo);
  return validado.success ? validado.data : porDefecto;
}

type Guardado = { datos: Record<string, unknown> | null; datos_en?: Record<string, unknown> | null };

const soloImagenes = (datos: Guardado["datos"]) =>
  Object.fromEntries(Object.entries(datos ?? {}).filter(([, v]) => typeof v !== "string"));

const SIN_EDITAR: Guardado = { datos: null };

// Solo la lectura cruda va en caché: la clave de caché tiene que ser serializable.
async function leerEspacio(clave: string): Promise<Guardado> {
  "use cache";
  cacheTag(etiquetas.espacio(clave));
  cacheLife("days");
  return conRespaldo(async () => {
    try {
      return await apiFetch<Guardado>(`/api/contenido/espacios/${clave}/`);
    } catch (error) {
      // 404: nunca se editó desde el panel. Es lo normal al inicio, no un fallo.
      if (error instanceof ApiError && error.noEncontrado) return SIN_EDITAR;
      throw error;
    }
  }, SIN_EDITAR);
}
