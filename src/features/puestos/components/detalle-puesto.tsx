import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  CalendarClock,
  CalendarDays,
  ChevronRight,
  ClipboardCheck,
  Download,
  Gift,
  Layers,
  Mail,
  MapPin,
} from "lucide-react";
import { Etiqueta } from "@/components/shared/etiqueta";
import { Button } from "@/components/ui/button";
import { formatearFecha } from "@/lib/formato";
import { cn } from "@/lib/utils";
import { enlacePostulacion } from "../postular";
import type { FotoPuesto, Puesto } from "../types";
import { AvisoCierre } from "./aviso-cierre";
import { CompartirPuesto } from "./compartir-puesto";

/**
 * El puesto tal como se ve en el sitio. La usa también la vista previa del
 * panel (`enPanel`): ahí no hay barra de navegación encima, ni miga, ni
 * compartir (la dirección sería la del panel). Todo en Tailwind para que se
 * vea igual en los dos lados, sin depender de sitio.css.
 *
 * Cuenta los días para el cierre: quien la usa debe estar en una petición.
 */
export function DetallePuesto({
  puesto,
  foto,
  enPanel = false,
}: {
  puesto: Puesto;
  foto: FotoPuesto;
  enPanel?: boolean;
}) {
  const conRequisitos = Boolean(puesto.requisitos);
  const conOfrecemos = Boolean(puesto.ofrecemos);

  return (
    <article>
      <Portada puesto={puesto} foto={foto} enPanel={enPanel} />

      <div className="mx-auto grid max-w-[1160px] gap-12 px-7 py-14 tablet:grid-cols-[minmax(0,1fr)_340px] tablet:gap-14 tablet:py-20">
        <div className="min-w-0">
          {!puesto.recibe_postulaciones && (
            <p role="status" className="mb-10 rounded-xl bg-catsa-amber-bg p-4 text-catsa-amber-ink">
              Este puesto ya no recibe postulaciones.
            </p>
          )}

          {puesto.descripcion && (
            <section>
              <h2 className="text-2xl font-semibold text-catsa-ink">Descripción del puesto</h2>
              {/* HTML limpio en Django (nh3) antes de guardarse. */}
              <div className="prosa mt-4" dangerouslySetInnerHTML={{ __html: puesto.descripcion }} />
            </section>
          )}

          {(conRequisitos || conOfrecemos) && (
            <div
              className={cn(
                "grid gap-5",
                puesto.descripcion && "mt-12",
                conRequisitos && conOfrecemos && "nav:grid-cols-2",
              )}
            >
              {conRequisitos && (
                <Bloque titulo="Requisitos" icono={<ClipboardCheck className="size-5" strokeWidth={1.7} />}>
                  {puesto.requisitos}
                </Bloque>
              )}
              {conOfrecemos && (
                <Bloque titulo="Qué ofrecemos" icono={<Gift className="size-5" strokeWidth={1.7} />}>
                  {puesto.ofrecemos}
                </Bloque>
              )}
            </div>
          )}
        </div>

        <Ficha puesto={puesto} enPanel={enPanel} />
      </div>
    </article>
  );
}

/** Foto del área a todo el ancho, oscurecida abajo para que el título se lea. */
function Portada({ puesto, foto, enPanel }: { puesto: Puesto; foto: FotoPuesto; enPanel: boolean }) {
  const entra = (segundos: number) => ({ animationDelay: `${segundos}s` });

  return (
    <header className={cn("relative isolate overflow-hidden bg-catsa-foot", enPanel && "rounded-2xl")}>
      <Image
        src={foto.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover opacity-60 motion-safe:animate-acercar"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-t from-catsa-foot via-catsa-foot/75 to-catsa-foot/25"
        aria-hidden
      />
      <div
        className={cn(
          "mx-auto max-w-[1160px] px-7 pb-14 tablet:pb-20",
          enPanel ? "pt-16" : "pt-36 tablet:pt-44",
        )}
      >
        {!enPanel && (
          <nav
            aria-label="Miga de pan"
            className="mb-5 flex items-center gap-1.5 text-sm text-catsa-cream/75 motion-safe:animate-subir"
          >
            <Link href="/puestos" className="font-semibold hover:text-catsa-cream">
              Puestos
            </Link>
            <ChevronRight className="size-3.5" aria-hidden />
            <span aria-current="page">{puesto.area.nombre}</span>
          </nav>
        )}
        <div className="motion-safe:animate-subir" style={entra(0.05)}>
          <Etiqueta color={puesto.area.color}>{puesto.area.nombre}</Etiqueta>
        </div>
        <h1
          className="mt-4 max-w-[22ch] text-[clamp(34px,5.4vw,60px)] font-bold text-white motion-safe:animate-subir"
          style={entra(0.12)}
        >
          {puesto.titulo}
        </h1>
        {puesto.resumen && (
          <p
            className="mt-4 max-w-[60ch] text-lg leading-relaxed text-catsa-cream/85 motion-safe:animate-subir"
            style={entra(0.22)}
          >
            {puesto.resumen}
          </p>
        )}
        <ul className="mt-7 flex flex-wrap gap-2.5 motion-safe:animate-subir" style={entra(0.3)}>
          <Dato icono={<MapPin className="size-3.5" />}>{puesto.ubicacion}</Dato>
          <Dato icono={<Briefcase className="size-3.5" />}>{puesto.tipo_contrato}</Dato>
          {puesto.recibe_postulaciones && puesto.cierra_el && (
            <li>
              <AvisoCierre cierraEl={puesto.cierra_el} sobreOscuro />
            </li>
          )}
        </ul>
      </div>
    </header>
  );
}

function Dato({ icono, children }: { icono: ReactNode; children: ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-catsa-cream backdrop-blur">
      <span aria-hidden>{icono}</span>
      {children}
    </li>
  );
}

/** Requisitos o "Qué ofrecemos": tarjeta con icono y la lista con checks. */
function Bloque({ titulo, icono, children }: { titulo: string; icono: ReactNode; children: string }) {
  return (
    <section className="rounded-2xl border border-catsa-line bg-catsa-paper p-7">
      <div className="flex items-center gap-3">
        <span
          className="flex size-10 items-center justify-center rounded-xl bg-catsa-sprout-bg text-catsa-green"
          aria-hidden
        >
          {icono}
        </span>
        <h2 className="text-xl font-semibold text-catsa-ink">{titulo}</h2>
      </div>
      <div className="prosa prosa-check mt-5 text-base" dangerouslySetInnerHTML={{ __html: children }} />
    </section>
  );
}

/**
 * Lo esencial del puesto y cómo postularse. En escritorio acompaña el scroll;
 * en el celular va después del texto (y la barra inferior lleva al botón).
 */
function Ficha({ puesto, enPanel }: { puesto: Puesto; enPanel: boolean }) {
  return (
    <aside
      id="postular"
      aria-label="Resumen del puesto"
      className="self-start rounded-2xl border border-catsa-line bg-catsa-paper p-6 shadow-lg shadow-catsa-green/5 tablet:sticky tablet:top-28"
    >
      <dl className="grid gap-4">
        <Fila icono={<Layers className="size-4" />} titulo="Área">
          {puesto.area.nombre}
        </Fila>
        <Fila icono={<MapPin className="size-4" />} titulo="Ubicación">
          {puesto.ubicacion}
        </Fila>
        <Fila icono={<Briefcase className="size-4" />} titulo="Tipo de contrato">
          {puesto.tipo_contrato}
        </Fila>
        {puesto.cierra_el && (
          <Fila icono={<CalendarClock className="size-4" />} titulo="Fecha de cierre">
            {formatearFecha(puesto.cierra_el)}
          </Fila>
        )}
        <Fila icono={<CalendarDays className="size-4" />} titulo="Publicado">
          {formatearFecha(puesto.publicado_en)}
        </Fila>
      </dl>

      <div className="mt-6 border-t border-catsa-line pt-6">
        {puesto.recibe_postulaciones ? (
          <>
            <h2 className="text-lg font-semibold text-catsa-green-d">Cómo aplicar</h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-catsa-body">
              Envíe su currículum a <strong className="break-all">{puesto.correo_contacto}</strong> indicando
              el nombre del puesto.
            </p>
            <div className="mt-5 grid gap-2.5">
              <Button asChild size="lg" className="w-full">
                <a href={enlacePostulacion(puesto)}>
                  <Mail aria-hidden />
                  Enviar currículum
                </a>
              </Button>
              {puesto.ficha && (
                <Button asChild size="lg" variant="outline" className="w-full">
                  <a href={puesto.ficha.url} target="_blank" rel="noopener noreferrer">
                    <Download aria-hidden />
                    Descargar ficha (PDF)
                  </a>
                </Button>
              )}
            </div>
          </>
        ) : (
          <>
            <p className="text-[15px] leading-relaxed text-catsa-body">
              Este puesto ya cerró. Revise las vacantes que siguen abiertas.
            </p>
            <Button asChild size="lg" className="mt-4 w-full">
              <Link href="/puestos">Ver puestos abiertos</Link>
            </Button>
          </>
        )}
      </div>

      {!enPanel && (
        <div className="mt-6 border-t border-catsa-line pt-6">
          <CompartirPuesto titulo={puesto.titulo} />
        </div>
      )}
    </aside>
  );
}

function Fila({ icono, titulo, children }: { icono: ReactNode; titulo: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <span
        className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-catsa-cream text-catsa-green"
        aria-hidden
      >
        {icono}
      </span>
      <div>
        <dt className="text-xs font-semibold text-catsa-muted">{titulo}</dt>
        <dd className="font-heading text-[15px] font-semibold text-catsa-ink">{children}</dd>
      </div>
    </div>
  );
}
