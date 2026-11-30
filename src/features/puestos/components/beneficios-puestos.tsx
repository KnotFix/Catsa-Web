import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Titular } from "@/components/sitio/titular";
import { BENEFICIOS } from "../beneficios";
import type { FotoPuesto } from "../types";

/**
 * Beneficios en /puestos: franja verde claro con una foto de colaboradores a
 * un lado y los cuatro beneficios con su icono al otro.
 */
export function BeneficiosPuestos({ foto }: { foto: FotoPuesto }) {
  return (
    <section
      id="beneficios"
      aria-label="Beneficios de trabajar en CATSA"
      className="bg-catsa-sprout-bg py-20 tablet:py-24"
    >
      <div className="wrap grid items-center gap-10 tablet:grid-cols-[5fr_7fr] tablet:gap-14">
        <div
          data-reveal="foto"
          className="relative aspect-[3/2] overflow-hidden rounded-2xl tablet:aspect-[4/5]"
        >
          <Image
            src={foto.src}
            alt={foto.alt}
            fill
            sizes="(max-width: 900px) 100vw, 460px"
            className="object-cover"
          />
        </div>
        <div>
          <div data-reveal>
            <p className="lead-lab">Beneficios</p>
            <Titular
              texto="Beneficios de trabajar en CATSA"
              className="text-[clamp(26px,3.2vw,36px)] font-semibold text-catsa-green"
            />
            <p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-catsa-body">
              Somos una empresa comprometida con el bienestar de quienes trabajan con nosotros. Estos
              beneficios son parte de lo que ofrecemos.
            </p>
          </div>
          <ul className="mt-8 grid gap-4 movil:grid-cols-2">
            {BENEFICIOS.map(({ titulo, texto, icono: Icono }) => (
              <li
                key={titulo}
                className="rounded-2xl border border-catsa-green/10 bg-catsa-paper p-6"
                data-reveal
              >
                <span className="flex size-11 items-center justify-center rounded-xl bg-catsa-sprout-bg text-catsa-green">
                  <Icono className="size-5" strokeWidth={1.7} aria-hidden />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-catsa-ink">{titulo}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-catsa-muted">{texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Los mismos beneficios en una franja, al pie del detalle de un puesto. */
export function BeneficiosResumen() {
  return (
    <section aria-labelledby="beneficios-resumen" className="border-y border-catsa-line bg-catsa-cream py-12">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="beneficios-resumen" className="text-2xl font-semibold text-catsa-green">
            Trabajar en CATSA incluye
          </h2>
          <Link
            href="/puestos#beneficios"
            className="group inline-flex items-center gap-1.5 text-sm font-bold text-catsa-green"
          >
            Conozca los beneficios
            <ArrowRight
              className="size-4 transition-transform duration-300 ease-catsa group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
        <ul className="mt-7 grid gap-3 movil:grid-cols-2 nav:grid-cols-4">
          {BENEFICIOS.map(({ titulo, icono: Icono }) => (
            <li
              key={titulo}
              className="flex items-center gap-3.5 rounded-xl bg-catsa-paper px-4 py-3.5"
              data-reveal
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-catsa-sprout-bg text-catsa-green">
                <Icono className="size-5" strokeWidth={1.7} aria-hidden />
              </span>
              <span className="font-heading text-[15px] font-semibold text-catsa-ink">{titulo}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
