import { listarPuestos } from "../api";
import type { FotoDeArea } from "../types";
import { TarjetaPuesto } from "./tarjeta-puesto";

const MAXIMO = 3;

/**
 * Al pie del detalle: hasta tres puestos abiertos más, primero los de la misma
 * área. Si no hay otros, no aparece.
 */
export async function OtrosPuestos({
  actual,
  area,
  fotoDeArea,
}: {
  actual: string;
  area: string;
  fotoDeArea: FotoDeArea;
}) {
  const { results } = await listarPuestos();
  const otros = results
    .filter((p) => p.slug !== actual)
    .sort((a, b) => Number(b.area.slug === area) - Number(a.area.slug === area))
    .slice(0, MAXIMO);
  if (otros.length === 0) return null;

  return (
    <section aria-labelledby="otros-puestos" className="py-20">
      <div className="wrap">
        <p className="lead-lab">Trabaje con nosotros</p>
        <h2 id="otros-puestos" className="text-[clamp(26px,3.2vw,36px)] font-semibold text-catsa-green">
          Otros puestos abiertos
        </h2>
        <ul className="mt-9 grid gap-6 tablet:grid-cols-2 nav:grid-cols-3">
          {otros.map((puesto) => (
            // Llega por streaming: <Movimiento> puede ponerle .on antes de que React hidrate.
            <li key={puesto.slug} data-reveal suppressHydrationWarning>
              <TarjetaPuesto puesto={puesto} foto={fotoDeArea(puesto.area.slug)} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
