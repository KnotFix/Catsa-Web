import type { Esquemas } from "@/lib/api/tipos";

export type PuestoResumen = Esquemas["PuestoResumen"];
/**
 * `descripcion`, `requisitos` y `ofrecemos` son HTML ya limpio en Django (nh3).
 * `recibe_postulaciones` es falso si se cerró o pasó la fecha de cierre: la
 * página sigue respondiendo para no romper enlaces compartidos.
 */
export type Puesto = Esquemas["PuestoPublico"];
export type FiltrosPuestos = Esquemas["FiltrosDisponibles"];
export type FiltrosElegidos = { area?: string; ubicacion?: string };

// --- Panel ------------------------------------------------------------------

export type EstadoPuesto = Esquemas["EstadoPuesto"];
export type TipoContrato = Esquemas["TipoContratoEnum"];
/** En el listado, cada puesto trae además su total de visitas. */
export type PuestoPanel = Esquemas["PuestoListadoPanel"];
export type ActividadPuesto = Esquemas["ActividadPuesto"];
export type PuestoDetallePanel = Esquemas["PuestoDetallePanel"];
export type AreaPanel = Esquemas["Area"];
export type PuestoEntrada = {
  titulo: string;
  area: number;
  ubicacion: string;
  tipo_contrato: TipoContrato;
  resumen: string;
  descripcion: string;
  requisitos: string;
  ofrecemos: string;
  ficha: number | null;
  correo_contacto: string;
  cierra_el: string | null;
  /** El `actualizado_en` de la versión que se editó: si otra persona guardó después, Django responde 409. */
  editado_desde?: string | null;
};

export const estadosPuesto: Record<EstadoPuesto, string> = {
  borrador: "Borrador",
  abierto: "Abierto",
  cerrado: "Cerrado",
};

/** Pestañas del panel: los estados más "vencido" (abierto con la fecha de cierre pasada). */
export type FiltroPuesto = EstadoPuesto | "vencido";

/** Títulos de las pestañas del panel. Escritos tal cual: "Borrador" + "s" no da el plural. */
export const filtrosPuesto: Record<FiltroPuesto, string> = {
  borrador: "Borradores",
  abierto: "Abiertos",
  vencido: "Vencidos",
  cerrado: "Cerrados",
};

/** Mismas etiquetas que Puesto.Contrato en Catsa-Api. */
export const tiposContrato: Record<TipoContrato, string> = {
  indefinido: "Tiempo indefinido",
  plazo_fijo: "Plazo fijo",
  zafra: "Temporada de zafra",
  medio_tiempo: "Medio tiempo",
};
