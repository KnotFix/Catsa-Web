import type { Route } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { Etiqueta } from "@/components/shared/etiqueta";
import type { PuestoResumen } from "../types";
import { AvisoCierre } from "./aviso-cierre";

/**
 * Un puesto en "Otros puestos abiertos": solo texto, como una bolsa de empleo.
 * Título, área, dónde, qué contrato y cuándo cierra. Toda la tarjeta es el enlace.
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
        <Datos puesto={puesto} />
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

/**
 * Un puesto en la columna de /puestos. En escritorio abre su detalle en la
 * columna derecha (<ListaSeleccionable>) y la elegida queda marcada con una
 * barra verde a la izquierda; en el celular lleva a la página del puesto.
 */
export function TarjetaPuestoLista({ puesto, elegida }: { puesto: PuestoResumen; elegida: boolean }) {
  return (
    <Link
      href={`/puestos/${puesto.slug}` as Route}
      data-puesto={puesto.slug}
      data-elegido={elegida || undefined}
      scroll={false}
      className="group relative flex flex-col gap-2 overflow-hidden rounded-xl border border-catsa-line bg-catsa-paper p-5 transition-[border-color,box-shadow,background-color] duration-300 ease-catsa before:absolute before:inset-y-0 before:left-0 before:w-1 before:origin-top before:scale-y-0 before:bg-catsa-green before:transition-transform before:duration-300 before:ease-catsa hover:border-catsa-green/40 hover:shadow-md hover:shadow-catsa-green/5 motion-reduce:before:transition-none tablet:data-elegido:border-catsa-green tablet:data-elegido:bg-catsa-sprout-bg/40 tablet:data-elegido:shadow-md tablet:data-elegido:shadow-catsa-green/5 tablet:data-elegido:before:scale-y-100"
    >
      <span className="flex">
        <Etiqueta color={puesto.area.color}>{puesto.area.nombre}</Etiqueta>
      </span>
      <h3 className="text-[1.1562rem] leading-snug font-semibold text-catsa-ink transition-colors group-hover:text-catsa-green">
        {puesto.titulo}
      </h3>
      {puesto.resumen && (
        <p className="line-clamp-2 text-sm leading-relaxed text-catsa-body">{puesto.resumen}</p>
      )}
      <Datos puesto={puesto} />
    </Link>
  );
}

function Datos({ puesto }: { puesto: PuestoResumen }) {
  return (
    <span className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-catsa-muted">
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
  );
}
