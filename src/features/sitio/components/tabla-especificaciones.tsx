import { traductor, type Idioma } from "@/config/idioma";
import type { Fila } from "../productos";

/**
 * Tabla de especificaciones de una ficha. Solo muestra las columnas que la
 * tabla usa: las microbiológicas no tienen mínimo ni método, por ejemplo.
 * Lo que no es un número (Negativo, Estándar…) ocupa mínimo y máximo.
 * En móvil cada fila se vuelve una tarjeta y `data-etiqueta` nombra cada dato.
 */
export function TablaEspecificaciones({ filas, idioma }: { filas: Fila[]; idioma: Idioma }) {
  const t = traductor(idioma);
  const conMinimo = filas.some((f) => f.minimo);
  const conMaximo = filas.some((f) => f.maximo);
  const conMetodo = filas.some((f) => f.metodo);
  const rango = Number(conMinimo) + Number(conMaximo) || 1;

  return (
    <div className="spec-wrap">
      <table className="spec">
        <thead>
          <tr>
            <th>{t("Descripción", "Description")}</th>
            <th>{t("Unidad", "Unit")}</th>
            {conMinimo && <th className="num">{t("Mínimo", "Minimum")}</th>}
            {conMaximo && <th className="num">{t("Máximo", "Maximum")}</th>}
            {!conMinimo && !conMaximo && <th className="num">{t("Especificación", "Specification")}</th>}
            {conMetodo && <th>{t("Método", "Method")}</th>}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.descripcion}>
              <td className="desc">{f.descripcion}</td>
              <td className="unit" data-etiqueta={t("Unidad", "Unit")}>
                {f.unidad}
              </td>
              {f.texto ? (
                <td className="val neg" colSpan={rango} data-etiqueta={t("Especificación", "Specification")}>
                  {f.texto}
                </td>
              ) : (
                <>
                  {conMinimo && (
                    <td className="val" data-etiqueta={t("Mínimo", "Minimum")}>
                      {f.minimo ?? "—"}
                    </td>
                  )}
                  {conMaximo && (
                    <td className="val" data-etiqueta={t("Máximo", "Maximum")}>
                      {f.maximo ?? "—"}
                    </td>
                  )}
                </>
              )}
              {conMetodo && (
                <td className="met" data-etiqueta={t("Método", "Method")}>
                  {f.metodo ?? "—"}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
