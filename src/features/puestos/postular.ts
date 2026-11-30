import type { Puesto } from "./types";

/** El correo de postulación, con el nombre del puesto ya en el asunto. */
export function enlacePostulacion(puesto: Pick<Puesto, "titulo" | "correo_contacto">) {
  return `mailto:${puesto.correo_contacto}?subject=${encodeURIComponent(`Postulación: ${puesto.titulo}`)}`;
}
