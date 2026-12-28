const fecha = new Intl.DateTimeFormat("es-CR", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "America/Costa_Rica",
});

/**
 * "2026-11-02" o "2026-11-02T15:30:00Z" → "2 de noviembre de 2026".
 * Una fecha sin hora (cierre de un puesto) se toma a mediodía: si no, JS la lee
 * como medianoche UTC y en Costa Rica saldría el día anterior.
 */
export function formatearFecha(iso: string) {
  return fecha.format(aFecha(iso));
}

const diaYMes = new Intl.DateTimeFormat("es-CR", {
  day: "numeric",
  month: "long",
  timeZone: "America/Costa_Rica",
});

/** "2026-12-23" → "23 de diciembre". Para fechas cercanas, donde el año sobra. */
export function formatearDiaYMes(iso: string) {
  return diaYMes.format(aFecha(iso));
}

function aFecha(iso: string) {
  return new Date(iso.length === 10 ? `${iso}T12:00:00-06:00` : iso);
}

const numero = new Intl.NumberFormat("es-CR");

/** 12345 → "12 345". */
export function formatearNumero(n: number) {
  return numero.format(n);
}

const hoyEnCostaRica = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Costa_Rica" });

/** El día de hoy en Costa Rica: "2026-12-05". */
export function hoy() {
  return hoyEnCostaRica.format(new Date());
}

/**
 * Días que faltan para una fecha sin hora ("2026-12-05"), contados en Costa
 * Rica: 0 es hoy y 1 es mañana. Quien la usa en el servidor debe estar en una
 * petición (connection() o params): con Cache Components, la hora no se fija
 * al construir.
 */
export function diasHasta(iso: string, ahora = new Date()) {
  return Math.round((Date.parse(iso) - Date.parse(hoyEnCostaRica.format(ahora))) / 86_400_000);
}
