import type { Route } from "next";
import Link from "next/link";
import { ArrowUpRight, Briefcase, CalendarDays, Download, Mail, MapPin } from "lucide-react";
import { Etiqueta } from "@/components/shared/etiqueta";
import { formatearFecha } from "@/lib/formato";
import { obtenerPuesto } from "../api";
import { enlacePostulacion } from "../postular";
import { AvisoCierre } from "./aviso-cierre";
import { ContarActividad } from "./contar-actividad";

/**
 * El puesto elegido en la columna derecha de /puestos, como en una bolsa de
 * empleo: arriba lo esencial y el botón para postularse (queda fijo mientras
 * se lee), abajo la descripción, los requisitos y lo que se ofrece.
 *
 * Solo en escritorio; en el celular cada tarjeta lleva a /puestos/<slug>.
 * `visita`: si la persona lo eligió, y no es solo el primero de la lista.
 * Cuenta los días para el cierre: quien la usa debe estar en una petición.
 */
export async function DetallePuestoPanel({ slug, visita }: { slug: string; visita: boolean }) {
  const puesto = await obtenerPuesto(slug);
  if (!puesto) return null;
  const pagina = `/puestos/${puesto.slug}` as Route;

  return (
    <article aria-labelledby="puesto-elegido" className="flex max-h-full flex-col">
      <ContarActividad slug={puesto.slug} visita={visita} soloDosColumnas />
      <header className="border-b border-catsa-line px-7 pt-7 pb-6">
        <Etiqueta color={puesto.area.color}>{puesto.area.nombre}</Etiqueta>
        <h2
          id="puesto-elegido"
          className="mt-3 text-[1.75rem] leading-tight font-semibold text-balance text-catsa-ink"
        >
          <Link href={pagina} className="hover:text-catsa-green hover:underline hover:underline-offset-4">
            {puesto.titulo}
          </Link>
        </h2>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-catsa-muted">
          <li className="inline-flex items-center gap-1.5">
            <MapPin className="size-4" aria-hidden />
            {puesto.ubicacion}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Briefcase className="size-4" aria-hidden />
            {puesto.tipo_contrato}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4" aria-hidden />
            Publicado el {formatearFecha(puesto.publicado_en)}
          </li>
        </ul>
        {puesto.recibe_postulaciones && puesto.cierra_el && (
          <AvisoCierre cierraEl={puesto.cierra_el} className="mt-3" />
        )}

        <div className="mt-5 flex flex-wrap items-center gap-3">
          {puesto.recibe_postulaciones ? (
            <a className="btn btn-primary" data-postular href={enlacePostulacion(puesto)}>
              <Mail aria-hidden />
              Enviar currículum
            </a>
          ) : (
            <p
              role="status"
              className="rounded-lg bg-catsa-amber-bg px-4 py-2.5 text-sm text-catsa-amber-ink"
            >
              Este puesto ya no recibe postulaciones.
            </p>
          )}
          {puesto.ficha && (
            <a className="btn btn-line" href={puesto.ficha.url} target="_blank" rel="noopener noreferrer">
              <Download aria-hidden />
              Ficha (PDF)
            </a>
          )}
          <Link
            href={pagina}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-[1.0625rem] font-semibold text-catsa-green underline-offset-4 hover:underline"
          >
            Ver página del puesto
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
        {puesto.recibe_postulaciones && (
          <p className="mt-3 text-[0.9688rem] text-catsa-muted">
            O escriba a <span className="font-semibold text-catsa-ink">{puesto.correo_contacto}</span> con el
            nombre del puesto en el asunto.
          </p>
        )}
      </header>

      {/* Con foco para poder desplazarlo con las flechas del teclado. */}
      <div
        tabIndex={0}
        role="region"
        aria-label={`Detalle de ${puesto.titulo}`}
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-7 py-7 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
      >
        {puesto.resumen && (
          <p className="text-[1.1562rem] leading-relaxed text-catsa-ink">{puesto.resumen}</p>
        )}
        {/* HTML limpio en Django (nh3) antes de guardarse. */}
        {puesto.descripcion && (
          <section className="mt-7 first:mt-0">
            <h3 className="text-lg font-semibold text-catsa-ink">Descripción del puesto</h3>
            <div className="prosa mt-3" dangerouslySetInnerHTML={{ __html: puesto.descripcion }} />
          </section>
        )}
        {puesto.requisitos && (
          <section className="mt-7 border-t border-catsa-line pt-7">
            <h3 className="text-lg font-semibold text-catsa-ink">Requisitos</h3>
            <div className="prosa prosa-check mt-3" dangerouslySetInnerHTML={{ __html: puesto.requisitos }} />
          </section>
        )}
        {puesto.ofrecemos && (
          <section className="mt-7 border-t border-catsa-line pt-7">
            <h3 className="text-lg font-semibold text-catsa-ink">Qué ofrecemos</h3>
            <div className="prosa prosa-check mt-3" dangerouslySetInnerHTML={{ __html: puesto.ofrecemos }} />
          </section>
        )}
      </div>
    </article>
  );
}
