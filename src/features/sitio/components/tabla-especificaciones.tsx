import type { Fila } from "../productos";

/**
 * Tabla de especificaciones de una ficha. Solo muestra las columnas que la
 * tabla usa: las microbiológicas no tienen mínimo ni método, por ejemplo.
 * Lo que no es un número (Negativo, Estándar…) ocupa mínimo y máximo.
 * En móvil cada fila se vuelve una tarjeta y `data-etiqueta` nombra cada dato.
 */
export function TablaEspecificaciones({ filas }: { filas: Fila[] }) {
  const conMinimo = filas.some((f) => f.minimo);
  const conMaximo = filas.some((f) => f.maximo);
  const conMetodo = filas.some((f) => f.metodo);
  const rango = Number(conMinimo) + Number(conMaximo) || 1;

  return (
    <div className="spec-wrap">
      <table className="spec">
        <thead>
          <tr>
            <th>Descripción</th>
            <th>Unidad</th>
            {conMinimo && <th className="num">Mínimo</th>}
            {conMaximo && <th className="num">Máximo</th>}
            {!conMinimo && !conMaximo && <th className="num">Especificación</th>}
            {conMetodo && <th>Método</th>}
          </tr>
        </thead>
        <tbody>
          {filas.map((f) => (
            <tr key={f.descripcion}>
              <td className="desc">{f.descripcion}</td>
              <td className="unit" data-etiqueta="Unidad">
                {f.unidad}
              </td>
              {f.texto ? (
                <td className="val neg" colSpan={rango} data-etiqueta="Especificación">
                  {f.texto}
                </td>
              ) : (
                <>
                  {conMinimo && (
                    <td className="val" data-etiqueta="Mínimo">
                      {f.minimo ?? "—"}
                    </td>
                  )}
                  {conMaximo && (
                    <td className="val" data-etiqueta="Máximo">
                      {f.maximo ?? "—"}
                    </td>
                  )}
                </>
              )}
              {conMetodo && (
                <td className="met" data-etiqueta="Método">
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
