import { Suspense } from "react";
import { connection } from "next/server";
import { SinContenido } from "@/components/sitio/sin-contenido";
import { Skeleton } from "@/components/ui/skeleton";
import { listarPuestos } from "../api";
import { CORREO_EMPLEO, enlaceCorreoEmpleo } from "../contacto";
import type { FiltrosElegidos } from "../types";
import { DetallePuestoPanel } from "./detalle-puesto-panel";
import { ListaSeleccionable } from "./lista-seleccionable";
import { TarjetaPuestoLista } from "./tarjeta-puesto";

/**
 * Bolsa de puestos, como Indeed: en escritorio, la columna de puestos a la
 * izquierda y el elegido a la derecha (fijo mientras se baja, con su propio
 * scroll). El elegido viene en ?puesto=<slug>; si no hay o ya no está en la
 * lista filtrada, el primero. En el celular, solo la columna.
 */
export async function ListaPuestos({ filtros = {}, puesto }: { filtros?: FiltrosElegidos; puesto?: string }) {
  // Cada tarjeta cuenta los días que faltan para el cierre: desde hoy, no desde el build.
  await connection();
  const { results, fallo } = await listarPuestos(filtros);
  const filtrado = Boolean(filtros.area || filtros.ubicacion);

  if (results.length === 0) return <SinPuestos fallo={fallo} filtrado={filtrado} />;

  const n = results.length;
  const elegido = results.some((p) => p.slug === puesto) ? puesto : results[0]?.slug;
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
      <div className="grid gap-6 tablet:grid-cols-[minmax(0,400px)_minmax(0,1fr)] tablet:items-start">
        <ListaSeleccionable elegido={elegido}>
          <ul className="grid gap-3">
            {results.map((p) => (
              // Llega por streaming: <Movimiento> puede ponerle .on antes de que React hidrate.
              <li key={p.slug} data-reveal suppressHydrationWarning>
                <TarjetaPuestoLista puesto={p} elegida={p.slug === elegido} />
              </li>
            ))}
          </ul>
        </ListaSeleccionable>
        {elegido && (
          <div className="sticky top-28 hidden h-[calc(100dvh-8.5rem)] overflow-hidden rounded-2xl border border-catsa-line bg-catsa-paper shadow-lg shadow-catsa-green/5 tablet:block">
            <Suspense key={elegido} fallback={<CargandoDetalle />}>
              <DetallePuestoPanel slug={elegido} visita={elegido === puesto} />
            </Suspense>
          </div>
        )}
      </div>
    </>
  );
}

function SinPuestos({ fallo, filtrado }: { fallo?: true; filtrado: boolean }) {
  const correo = (
    <a href={enlaceCorreoEmpleo} className="whitespace-nowrap">
      {CORREO_EMPLEO}
    </a>
  );
  if (fallo) {
    // No se sabe si hay puestos: no se le dice al visitante que no los hay.
    return (
      <SinContenido
        titulo="No pudimos cargar los puestos."
        texto={
          <>
            Es un problema pasajero de nuestro lado. Intente de nuevo en unos minutos o envíe su currículum a{" "}
            {correo}.
          </>
        }
      />
    );
  }
  if (filtrado) {
    return (
      <SinContenido
        titulo="No hay puestos con esos filtros."
        texto="Pruebe con otra área o ubicación."
        enlaces={[{ texto: "Ver todos los puestos", href: "/puestos" }]}
      />
    );
  }
  return (
    <SinContenido
      titulo="Por ahora no hay puestos abiertos."
      texto={
        <>
          Envíe su currículum en formato digital a {correo} y lo tendremos en cuenta para las próximas
          vacantes.
        </>
      }
      enlaces={[{ texto: "Enviar currículum", href: enlaceCorreoEmpleo }]}
    />
  );
}

function CargandoDetalle() {
  return (
    <div className="grid gap-4 p-7">
      <Skeleton className="h-6 w-28 rounded-full" />
      <Skeleton className="h-8 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
      <Skeleton className="h-11 w-48" />
      <Skeleton className="mt-6 h-40" />
    </div>
  );
}
