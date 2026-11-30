import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import { Etiqueta } from "@/components/shared/etiqueta";
import type { FotoPuesto, PuestoResumen } from "../types";
import { AvisoCierre } from "./aviso-cierre";

/**
 * Un puesto en el listado y en "Otros puestos abiertos": foto de su área,
 * título, resumen, dónde y qué contrato, y cuándo cierra. Toda la tarjeta es
 * el enlace. La foto es decorativa (la del área, no la del puesto): alt vacío.
 */
export function TarjetaPuesto({ puesto, foto }: { puesto: PuestoResumen; foto: FotoPuesto }) {
  return (
    <Link
      href={`/puestos/${puesto.slug}` as Route}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-catsa-line bg-catsa-paper transition-[translate,box-shadow,border-color] duration-300 ease-catsa hover:-translate-y-1 hover:border-catsa-sprout hover:shadow-xl hover:shadow-catsa-green/10 motion-reduce:hover:translate-y-0"
    >
      <span className="relative block aspect-[16/9] overflow-hidden bg-catsa-cream-2">
        <Image
          src={foto.src}
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 560px"
          className="object-cover transition-transform duration-700 ease-catsa group-hover:scale-105 motion-reduce:group-hover:scale-100"
        />
        <span
          className="absolute inset-0 bg-gradient-to-t from-catsa-foot/45 to-transparent to-60%"
          aria-hidden
        />
        <span className="absolute top-4 left-4">
          <Etiqueta color={puesto.area.color}>{puesto.area.nombre}</Etiqueta>
        </span>
      </span>
      <span className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-semibold text-catsa-ink transition-colors group-hover:text-catsa-green">
          {puesto.titulo}
        </h3>
        {puesto.resumen && (
          <span className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-catsa-muted">
            {puesto.resumen}
          </span>
        )}
        <span className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-catsa-body">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="size-4 text-catsa-green" aria-hidden />
            {puesto.ubicacion}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Briefcase className="size-4 text-catsa-green" aria-hidden />
            {puesto.tipo_contrato}
          </span>
        </span>
        {/* mt-auto la baja al pie de la tarjeta; pt-6 es el aire mínimo cuando no sobra alto. */}
        <span className="mt-auto pt-6" aria-hidden />
        <span className="flex items-center justify-between gap-3 border-t border-catsa-line pt-4">
          {puesto.cierra_el ? (
            <AvisoCierre cierraEl={puesto.cierra_el} />
          ) : (
            <span className="text-xs font-semibold text-catsa-muted">Sin fecha de cierre</span>
          )}
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold whitespace-nowrap text-catsa-green">
            Ver puesto
            <ArrowRight
              className="size-4 transition-transform duration-300 ease-catsa group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </span>
      </span>
    </Link>
  );
}
