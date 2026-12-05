import type { components } from "@/types/api";

/** Esquemas del OpenAPI de Catsa-Api. Se regeneran con `npm run api:tipos`. */
export type Esquemas = components["schemas"];

/** Respuesta paginada de DRF (PageNumberPagination). */
export type Pagina<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
  /**
   * Solo en el respaldo de Catsa-Web: la API no respondió. Una lista vacía de
   * verdad y una que no se pudo cargar se muestran distinto (no se le dice al
   * visitante que no hay puestos cuando no se sabe).
   */
  fallo?: true;
};

export const paginaVacia = <T>(): Pagina<T> => ({ count: 0, next: null, previous: null, results: [] });

/** Respaldo de las listas públicas cuando la API no responde. */
export const paginaFallida = <T>(): Pagina<T> => ({ ...paginaVacia<T>(), fallo: true });

/** Tamaño de página por defecto de Catsa-Api (apps/core/paginacion.py). */
export const POR_PAGINA = 12;

export type Imagen = Esquemas["Imagen"];
export type Pdf = Esquemas["Pdf"];
/** Paleta fija de etiquetas (categorías, áreas). Ver lib/colores.ts. */
export type Color = Esquemas["ColorEnum"];
