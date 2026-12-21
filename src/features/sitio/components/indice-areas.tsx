"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Índice de las áreas. En escritorio se queda fijo a la izquierda mientras se leen
 * los capítulos, marca el que está en pantalla y se puede tocar las veces que haga
 * falta, también el mismo. Sin JavaScript son enlaces normales.
 */
export function IndiceAreas({
  etiqueta,
  areas,
}: {
  etiqueta: string;
  areas: { id: string; numero: string; nombre: string }[];
}) {
  const lista = useRef<HTMLElement>(null);
  const [actual, setActual] = useState<string | null>(null);

  // El capítulo actual es el último cuyo inicio ya pasó el tercio de arriba.
  useEffect(() => {
    let cuadro = 0;
    const medir = () => {
      cuadro = 0;
      const linea = window.innerHeight * 0.4;
      let cual: string | null = null;
      for (const a of areas) {
        const el = document.getElementById(a.id);
        if (el && el.getBoundingClientRect().top <= linea) cual = a.id;
      }
      setActual(cual);
    };
    const alMover = () => {
      cuadro ||= requestAnimationFrame(medir);
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
      cancelAnimationFrame(cuadro);
    };
  }, [areas]);

  // En el celular la fila se desliza: la marcada queda siempre a la vista.
  useEffect(() => {
    const nav = lista.current;
    const a = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !a || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollTo({ left: a.offsetLeft - (nav.clientWidth - a.offsetWidth) / 2, behavior: "smooth" });
  }, [actual]);

  return (
    <nav ref={lista} className="ca-indice" aria-label={etiqueta}>
      {areas.map((a) => (
        <a
          key={a.id}
          href={`#${a.id}`}
          aria-current={actual === a.id ? "true" : undefined}
          onClick={(e) => {
            const destino = document.getElementById(a.id);
            if (!destino || e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            destino.scrollIntoView({ behavior: quieto ? "auto" : "smooth", block: "start" });
            window.history.replaceState(null, "", `#${a.id}`);
          }}
        >
          <span className="n">{a.numero}</span>
          {a.nombre}
        </a>
      ))}
    </nav>
  );
}
