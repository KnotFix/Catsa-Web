import { connection } from "next/server";
import { EstadoVacio } from "@/components/shared/estado-vacio";
import { listarPuestos } from "../api";
import type { FiltrosElegidos, FotoDeArea } from "../types";
import { TarjetaPuesto } from "./tarjeta-puesto";

export async function ListaPuestos({
  filtros = {},
  fotoDeArea,
}: {
  filtros?: FiltrosElegidos;
  fotoDeArea: FotoDeArea;
}) {
  // Cada tarjeta cuenta los días que faltan para el cierre: desde hoy, no desde el build.
  await connection();
  const { results } = await listarPuestos(filtros);
  const filtrado = Boolean(filtros.area || filtros.ubicacion);

  if (results.length === 0) {
    return filtrado ? (
      <EstadoVacio titulo="No hay puestos con esos filtros" descripcion="Pruebe con otra área o ubicación." />
    ) : (
      <EstadoVacio
        titulo="No hay puestos abiertos en este momento"
        descripcion="Vuelva pronto: aquí publicamos cada vacante de CATSA."
      />
    );
  }

  const n = results.length;
  return (
    <>
      <p className="mb-6 flex items-center gap-2.5 text-sm font-semibold text-catsa-body" aria-live="polite">
        <span className="relative flex size-2.5" aria-hidden>
          <span className="absolute inline-flex size-full rounded-full bg-catsa-green opacity-60 motion-safe:animate-ping" />
          <span className="relative inline-flex size-2.5 rounded-full bg-catsa-green" />
        </span>
        {n === 1 ? "1 puesto abierto" : `${n} puestos abiertos`}
        {filtrado && " con estos filtros"}
      </p>
      <ul className="grid gap-6 tablet:grid-cols-2">
        {results.map((puesto) => (
          // Llega por streaming: <Movimiento> puede ponerle .on antes de que React hidrate.
          <li key={puesto.slug} data-reveal suppressHydrationWarning>
            <TarjetaPuesto puesto={puesto} foto={fotoDeArea(puesto.area.slug)} />
          </li>
        ))}
      </ul>
    </>
  );
}
