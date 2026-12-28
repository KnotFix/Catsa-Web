import { esFalloDeRed, ApiError } from "@/lib/api/errores";
import { formatearDiaYMes, formatearNumero } from "@/lib/formato";
import { actividadPuesto } from "../../server/panel";
import type { ActividadPuesto as Actividad } from "../../types";

/** Cuánta gente vio el puesto en el sitio: totales, gráfica de los últimos 30 días y el detalle por día. */
export async function ActividadPuesto({ id }: { id: number }) {
  const actividad = await actividadPuesto(id).catch((error) => {
    // Sin el conteo, el puesto se puede seguir editando.
    if (error instanceof ApiError || esFalloDeRed(error)) return null;
    throw error;
  });

  return (
    <section aria-labelledby="visitas-puesto" className="rounded-xl border bg-card p-5 movil:p-6">
      <h2 id="visitas-puesto" className="text-lg font-semibold text-catsa-ink">
        Visitas
      </h2>
      {actividad ? (
        <Contenido actividad={actividad} />
      ) : (
        <p className="mt-1 text-sm text-catsa-muted">
          No pudimos cargar las visitas. Recargue la página para intentarlo de nuevo.
        </p>
      )}
    </section>
  );
}

function Contenido({ actividad }: { actividad: Actividad }) {
  return (
    <>
      <p className="mt-1 text-sm text-catsa-muted">
        Son aproximadas: cada navegador cuenta una vez al día. No se guarda quién entra.
      </p>
      <div className="mt-5 grid gap-x-10 gap-y-6 tablet:grid-cols-[auto_minmax(0,1fr)]">
        <dl className="flex flex-wrap gap-x-10 gap-y-5 tablet:flex-col">
          <Dato titulo="Vieron el puesto" total={actividad.visitas} recientes={actividad.visitas_recientes} />
          <Dato
            titulo="Tocaron el botón para postularse"
            total={actividad.postulaciones}
            recientes={actividad.postulaciones_recientes}
          />
        </dl>
        {actividad.visitas_recientes > 0 ? (
          <Grafica dias={actividad.dias} />
        ) : (
          <p className="grid min-h-32 place-items-center rounded-lg border border-dashed px-4 text-center text-sm text-catsa-muted">
            {actividad.visitas > 0
              ? "Sin visitas en los últimos 30 días."
              : "Todavía no hay visitas. Aparecerán aquí cuando alguien abra el puesto en el sitio."}
          </p>
        )}
      </div>
    </>
  );
}

function Dato({ titulo, total, recientes }: { titulo: string; total: number; recientes: number }) {
  return (
    <div>
      <dt className="text-sm text-catsa-muted">{titulo}</dt>
      <dd className="mt-0.5">
        <span className="font-heading text-3xl font-semibold text-catsa-ink">{formatearNumero(total)}</span>
        <span className="mt-0.5 block text-sm text-catsa-muted">
          {formatearNumero(recientes)} en los últimos 30 días
        </span>
      </dd>
    </div>
  );
}

function Grafica({ dias }: { dias: Actividad["dias"] }) {
  const tope = topeRedondo(Math.max(...dias.map((d) => d.visitas)));
  const primero = dias[0];
  const medio = dias[Math.floor(dias.length / 2)];
  return (
    <div className="min-w-0">
      {/* El lector de pantalla lee la tabla de abajo, que tiene los mismos datos. */}
      <figure aria-hidden>
        <figcaption className="text-sm font-semibold text-catsa-ink">Visitas por día</figcaption>
        <div className="mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-2 text-xs text-catsa-muted tabular-nums">
          <div className="flex flex-col justify-between text-right leading-none">
            <span className="-translate-y-1/2">{formatearNumero(tope)}</span>
            <span className="translate-y-1/2">0</span>
          </div>
          <div className="border-b-catsa-line-2 flex h-32 border-y border-t-catsa-line">
            {dias.map((d, i) => (
              <div key={d.dia} className="group relative flex h-full flex-1 items-end justify-center px-px">
                <div
                  className="w-full max-w-6 rounded-t-[4px] bg-chart-1 transition-colors group-hover:bg-catsa-green-d"
                  style={{ height: `${(d.visitas / tope) * 100}%`, minHeight: d.visitas ? 2 : 0 }}
                />
                <div
                  className={`pointer-events-none absolute bottom-full z-10 mb-1 hidden rounded-lg border bg-popover px-3 py-2 whitespace-nowrap shadow-md group-hover:block ${
                    i < dias.length / 2 ? "left-0" : "right-0"
                  }`}
                >
                  <p>{formatearDiaYMes(d.dia)}</p>
                  <p className="mt-0.5">
                    <strong className="text-sm text-catsa-ink">{formatearNumero(d.visitas)}</strong>{" "}
                    {d.visitas === 1 ? "visita" : "visitas"}
                  </p>
                  <p>
                    <strong className="text-sm text-catsa-ink">{formatearNumero(d.postulaciones)}</strong> en
                    el botón
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="col-start-2 mt-2 flex justify-between">
            <span>{primero && formatearDiaYMes(primero.dia)}</span>
            <span className="hidden movil:inline">{medio && formatearDiaYMes(medio.dia)}</span>
            <span>Hoy</span>
          </div>
        </div>
      </figure>
      <Detalle dias={dias} />
    </div>
  );
}

function Detalle({ dias }: { dias: Actividad["dias"] }) {
  const conAlgo = dias.filter((d) => d.visitas > 0 || d.postulaciones > 0).reverse();
  return (
    <details className="mt-4 text-sm">
      <summary className="w-fit cursor-pointer font-semibold text-catsa-green underline-offset-4 hover:underline">
        Ver el detalle por día
      </summary>
      <table className="mt-3 w-full max-w-md tabular-nums">
        <caption className="sr-only">
          Visitas y toques en el botón para postularse, por día. Los días sin visitas no aparecen.
        </caption>
        <thead className="text-left text-catsa-muted">
          <tr className="border-b">
            <th className="py-2 pr-4 font-medium">Día</th>
            <th className="py-2 pr-4 text-right font-medium">Visitas</th>
            <th className="py-2 text-right font-medium">Botón</th>
          </tr>
        </thead>
        <tbody>
          {conAlgo.map((d) => (
            <tr key={d.dia} className="border-b last:border-0">
              <th scope="row" className="py-2 pr-4 text-left font-normal">
                {formatearDiaYMes(d.dia)}
              </th>
              <td className="py-2 pr-4 text-right">{formatearNumero(d.visitas)}</td>
              <td className="py-2 text-right">{formatearNumero(d.postulaciones)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}

/** El número redondo que cierra el eje: 5, 10, 20, 50, 100, 200… */
function topeRedondo(maximo: number) {
  for (let base = 1; ; base *= 10) {
    for (const paso of [5, 10, 20]) if (maximo <= paso * base) return paso * base;
  }
}
