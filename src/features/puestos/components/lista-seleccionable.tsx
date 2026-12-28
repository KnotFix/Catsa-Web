"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { avisarActividad } from "../actividad";

/** Desde aquí hay dos columnas (punto de corte `tablet:`). */
const DOS_COLUMNAS = "(min-width: 900px)";

/**
 * La columna de puestos de /puestos. Cada tarjeta es un enlace a
 * /puestos/<slug>: así funciona en el celular y sin JavaScript. En escritorio,
 * el clic se queda en la página y cambia el puesto de la columna derecha
 * (?puesto=<slug>), sin perder los filtros ni el lugar del scroll.
 *
 * La tarjeta marcada cambia al instante; el detalle llega del servidor.
 */
export function ListaSeleccionable({
  elegido,
  children,
}: {
  elegido: string | undefined;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const caja = useRef<HTMLDivElement>(null);
  const [marcado, setMarcado] = useState(elegido);
  const [cargando, iniciar] = useTransition();
  // Si el servidor ya trajo otro elegido (filtros, Atrás), manda el suyo.
  const [previo, setPrevio] = useState(elegido);
  if (previo !== elegido) {
    setPrevio(elegido);
    setMarcado(elegido);
  }

  // La marca vive en la tarjeta (data-elegido), que es del servidor: se mueve aquí
  // para que el cambio se vea antes de que llegue el detalle.
  useEffect(() => {
    caja.current?.querySelectorAll<HTMLElement>("[data-puesto]").forEach((tarjeta) => {
      const es = tarjeta.dataset.puesto === marcado;
      tarjeta.toggleAttribute("data-elegido", es);
      if (es && window.matchMedia(DOS_COLUMNAS).matches) tarjeta.setAttribute("aria-current", "true");
      else tarjeta.removeAttribute("aria-current");
    });
  }, [marcado]);

  function alHacerClic(e: React.MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!window.matchMedia(DOS_COLUMNAS).matches) return;
    const slug = (e.target as HTMLElement).closest<HTMLElement>("[data-puesto]")?.dataset.puesto;
    if (!slug) return;
    e.preventDefault();
    // También el que ya venía abierto: tocarlo es elegirlo.
    avisarActividad(slug, "visita");
    if (slug === marcado) return;
    setMarcado(slug);
    const consulta = new URLSearchParams(window.location.search);
    consulta.set("puesto", slug);
    iniciar(() => router.push(`/puestos?${consulta}` as Route, { scroll: false }));
  }

  return (
    <div ref={caja} onClickCapture={alHacerClic} aria-busy={cargando || undefined}>
      {children}
    </div>
  );
}
