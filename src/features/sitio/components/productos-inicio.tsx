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
 * "Productos seleccionados" del inicio: los tres principales.
 *
 * Entran una sola vez, en cascada, cuando la lista llega a la pantalla: la foto
 * se destapa de abajo hacia arriba y el texto sube renglón por renglón. Después
 * se quedan quietas; nada se vuelve a tapar al seguir bajando. En escritorio van
 * en fila; por debajo de 900 px, en una fila que se desliza con el dedo (snap),
 * asomando la siguiente. Sin JavaScript o con movimiento reducido no se esconde
 * nada (inicio.css).
 */
export function ProductosInicio() {
  const lista = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = lista.current;
    if (!ul) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        ul.dataset.estado = "visto";
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(ul);
    return () => io.disconnect();
  }, []);

  return (
    <ul className="pi3" ref={lista} data-estado="espera" aria-label="Productos principales">
      {PRINCIPALES.map((p, i) => (
        <li key={p.slug} className="pi3-item" style={{ "--i": i } as React.CSSProperties}>
          <Link className="pi3-card" href={`/productos#${p.slug}` as Route}>
            <span className="pi3-foto">
              <Image src={p.foto.src} alt={p.foto.alt} fill sizes="(max-width: 900px) 80vw, 370px" />
              <span className="pi3-cat">{p.categoria}</span>
            </span>
            <span className="pi3-texto">
              <span className="pi3-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{p.nombre}</h3>
              <span className="pi3-desc">{p.descripcion}</span>
              <span className="pi3-ir">
                Ver producto <span aria-hidden>→</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
