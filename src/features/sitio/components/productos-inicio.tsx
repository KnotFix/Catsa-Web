"use client";

import { useEffect, useRef } from "react";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTOS } from "../productos";

/** Uno por línea principal: azúcar, alcohol y miel. */
const PRINCIPALES = ["azucar-refinado-nacional", "alcohol-etilico-neutro", "miel"].map((slug) =>
  PRODUCTOS.find((p) => p.slug === slug)!,
);

/**
 * "Productos seleccionados" del inicio: los tres principales a la vista, sin
 * escenario fijo ni parallax. Cada tarjeta entra y sale con el scroll:
 *
 *   abajo   todavía no llega: la foto está tapada y el texto un poco más abajo
 *   dentro  a la vista: la foto se destapa de abajo hacia arriba y se asienta
 *   arriba  ya pasó: la foto se tapa hacia arriba y se oscurece
 *
 * Al subir pasa lo mismo al revés, así que la tarjeta siempre entra y sale por
 * el borde por donde aparece. Entra con un 40 % visible y sale con menos de
 * un 20 %: se alcanza a ver salir y no parpadea en el límite. Sin JavaScript o con
 * movimiento reducido no se esconde nada (inicio.css).
 */
export function ProductosInicio() {
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const items = lista.current?.querySelectorAll<HTMLElement>(".pi3-item");
    if (!items) return;
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          const el = e.target as HTMLElement;
          if (e.intersectionRatio >= 0.4) el.dataset.estado = "dentro";
          else if (e.intersectionRatio <= 0.2) {
            const centro = e.boundingClientRect.top + e.boundingClientRect.height / 2;
            el.dataset.estado = centro < window.innerHeight / 2 ? "arriba" : "abajo";
          }
        }),
      { threshold: [0, 0.2, 0.4, 0.7] },
    );
    items.forEach((it) => io.observe(it));
    return () => io.disconnect();
  }, []);

  return (
    <ul className="pi3" ref={lista}>
      {PRINCIPALES.map((p, i) => (
        <li key={p.slug} className="pi3-item" data-estado="abajo" style={{ "--i": i } as React.CSSProperties}>
          <Link className="pi3-card" href={`/productos/${p.slug}` as Route}>
            <span className="pi3-foto">
              <Image
                src={p.foto.src}
                alt={p.foto.alt}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 900px) 80vw, 370px"
              />
              <span className="pi3-cat">{p.categoria}</span>
            </span>
            <span className="pi3-texto">
              <span className="pi3-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.nombre}</h3>
              <span className="pi3-desc">{p.descripcion}</span>
              <span className="pi3-ir">
                Ver ficha técnica <span aria-hidden>→</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
