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

/** Baja a tocar el centro de cada tarjeta: 158, 500 y 842 de 1000 (1/6, 1/2 y 5/6). */
const TALLO =
  "M0 10 C70 10 118 58 158 58 C205 58 250 16 330 16 C410 16 462 58 500 58 C538 58 590 16 670 16 C750 16 795 58 842 58 C882 58 930 10 1000 10";

/**
 * "Productos seleccionados" del inicio: los tres principales.
 *
 * Entran una sola vez, en cascada, cuando la lista llega a la pantalla: la foto
 * se destapa de abajo hacia arriba y el texto sube renglón por renglón. Después
 * se quedan quietas; nada se vuelve a tapar al seguir bajando. En escritorio van
 * en fila; por debajo de 900 px, en una fila que se desliza con el dedo (snap),
 * asomando la siguiente. Sin JavaScript o con movimiento reducido no se esconde
 * nada (inicio.css).
 *
 * Arriba, en escritorio, una línea como un tallo de caña se dibuja de izquierda a
 * derecha y baja a tocar cada tarjeta; después un brillo la recorre despacio.
 */
export function ProductosInicio() {
  const marco = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const caja = marco.current;
    if (!caja) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        caja.dataset.estado = "visto";
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(caja);
    return () => io.disconnect();
  }, []);

  return (
    <div className="pi3-marco" ref={marco} data-estado="espera">
      <svg className="pi3-linea" viewBox="0 0 1000 64" preserveAspectRatio="none" aria-hidden>
        <path className="pi3-trazo" pathLength={1} d={TALLO} />
        <path className="pi3-brillo" pathLength={1} d={TALLO} />
      </svg>
      <ul className="pi3" aria-label="Productos principales">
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
    </div>
  );
}
