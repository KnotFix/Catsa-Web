"use client";

import { useEffect, useMemo, useRef } from "react";
import { mrfCana } from "./escena";

/**
 * Caña de azúcar de línea, muy tenue, en el fondo del pie. Se dibuja sola
 * cuando el pie llega a la pantalla y después se mece. Con movimiento reducido
 * queda quieta y dibujada (sitio.css).
 */
export function Canas({ semilla = 3 }: { semilla?: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const canas = useMemo(() => mrfCana(semilla, 6), [semilla]);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        svg.classList.add("on");
        io.disconnect();
      },
      { threshold: 0.2 },
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  return (
    <svg ref={ref} className="canas" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax meet" aria-hidden>
      {canas.map((f, i) => (
        <g
          key={i}
          className="cana"
          style={{ transformOrigin: `${f.x}px 420px`, "--sd": i * 1.7 } as React.CSSProperties}
        >
          <path
            d={f.stem}
            pathLength={1}
            style={{ "--d": `${200 + f.order * 900}ms` } as React.CSSProperties}
          />
          {f.parts.map((d, j) => (
            <path
              key={j}
              d={d}
              pathLength={1}
              style={{ "--d": `${900 + f.order * 900 + j * 90}ms` } as React.CSSProperties}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
