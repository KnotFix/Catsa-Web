/**
 * Lo que devuelve una Server Action del panel. `campos` trae el error de cada
 * campo con el nombre que usa Django (`titulo`, `resumen`, `alt`…).
 */
export type Resultado<T = void> =
  | { ok: true; datos: T }
  | { ok: false; error: string; campos?: Record<string, string>; motivo?: MotivoFallo };

/**
 * Fallos que el formulario trata aparte, sin perder lo escrito:
 * - `sesion`: venció mientras se editaba. Se entra de nuevo en otra pestaña y se reintenta.
 * - `conflicto`: otra persona guardó después de que se abrió la página (Django responde 409).
 */
export type MotivoFallo = "sesion" | "conflicto";
