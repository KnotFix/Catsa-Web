import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { Etiqueta } from "@/components/shared/etiqueta";
import type { PuestoResumen } from "../types";
import { AvisoCierre } from "./aviso-cierre";

/**
 * Un puesto en el listado y en "Otros puestos abiertos". Solo texto, como una
 * bolsa de empleo: título, área, dónde, qué contrato y cuándo cierra. Toda la
 * tarjeta es el enlace.
 */
export function TarjetaPuesto({ puesto }: { puesto: PuestoResumen }) {
  return (
    <Link
      href={`/puestos/${puesto.slug}` as Route}
      className="group flex h-full flex-col gap-3 rounded-xl border border-catsa-line bg-catsa-paper p-5 transition-[border-color,box-shadow] duration-300 ease-catsa hover:border-catsa-green/40 hover:shadow-md hover:shadow-catsa-green/5 tablet:flex-row tablet:items-center tablet:gap-6 tablet:px-6"
    >
      <span className="flex min-w-0 flex-1 flex-col gap-2">
        <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <h3 className="text-lg font-semibold text-catsa-ink transition-colors group-hover:text-catsa-green">
            {puesto.titulo}
          </h3>
          <Etiqueta color={puesto.area.color}>{puesto.area.nombre}</Etiqueta>
        </span>
        <span className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-catsa-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden />
            {puesto.ubicacion}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="size-4" aria-hidden />
            {puesto.tipo_contrato}
          </span>
          {puesto.cierra_el ? <AvisoCierre cierraEl={puesto.cierra_el} /> : <span>Sin fecha de cierre</span>}
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold whitespace-nowrap text-catsa-green">
        Ver puesto
        <ArrowRight
          className="size-4 transition-transform duration-300 ease-catsa group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  );
}
