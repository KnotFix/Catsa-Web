"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { traductor, type Idioma } from "@/config/idioma";
import { altDe, type Foto } from "../imagenes";

const PAUSA = 6000;

/**
 * Carrusel de fotos a lo ancho: cada una se ve entera, en su proporción, con la
 * siguiente asomando a la derecha. Se pasa con las flechas, los puntos o
 * deslizando (scroll-snap); debajo, el número y qué se ve en la actual. Avanza solo cada
 * seis segundos mientras nadie lo toca; se detiene con el puntero o el foco
 * encima, al usarlo, y nunca avanza solo con movimiento reducido.
 */
export function CarruselFotos({
  fotos: originales,
  etiqueta,
  idioma,
}: {
  fotos: Foto[];
  etiqueta: string;
  idioma: Idioma;
}) {
  const t = traductor(idioma);
  const fotos = originales.map((f) => ({ ...f, alt: altDe(f, idioma) }));
  const pista = useRef<HTMLDivElement>(null);
  const [actual, setActual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [usado, setUsado] = useState(false);
  const n = fotos.length;

  const ir = useCallback(
    (i: number) => {
      const el = pista.current;
      if (!el) return;
      const destino = el.children[(i + n) % n] as HTMLElement | undefined;
      if (!destino) return;
      const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: destino.offsetLeft - el.offsetLeft, behavior: suave ? "smooth" : "auto" });
    },
    [n],
  );

  // La foto actual sale de la posición del scroll, así que también cuenta si
  // se desliza con el dedo o el trackpad.
  useEffect(() => {
    const el = pista.current;
    if (!el) return;
    let pendiente = false;
    const alMover = () => {
      if (pendiente) return;
      pendiente = true;
      requestAnimationFrame(() => {
        // La más cercana al borde izquierdo; al final del recorrido, la última.
        const fotosEl = [...el.children] as HTMLElement[];
        const alFinal = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
        let cerca = 0;
        fotosEl.forEach((f, i) => {
          const d = Math.abs(f.offsetLeft - el.offsetLeft - el.scrollLeft);
          const dc = Math.abs(fotosEl[cerca].offsetLeft - el.offsetLeft - el.scrollLeft);
          if (d < dc) cerca = i;
        });
        setActual(alFinal ? fotosEl.length - 1 : cerca);
        pendiente = false;
      });
    };
    el.addEventListener("scroll", alMover, { passive: true });
    return () => el.removeEventListener("scroll", alMover);
  }, []);

  useEffect(() => {
    if (pausado || usado || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const espera = window.setTimeout(() => ir(actual + 1), PAUSA);
    return () => window.clearTimeout(espera);
  }, [actual, pausado, usado, n, ir]);

  const usar = (i: number) => {
    setUsado(true);
    ir(i);
  };

  return (
    <div
      className="carrusel"
      role="region"
      aria-roledescription={t("carrusel", "carousel")}
      aria-label={etiqueta}
      onPointerEnter={() => setPausado(true)}
      onPointerLeave={() => setPausado(false)}
      onFocus={() => setPausado(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPausado(false);
      }}
    >
      {/* Con tabIndex se puede enfocar y recorrer con las flechas del teclado. */}
      <div
        className="car-pista"
        ref={pista}
        tabIndex={0}
        aria-label={t("Fotos (use las flechas para recorrerlas)", "Photos (use the arrow keys to browse)")}
        onTouchStart={() => setUsado(true)}
      >
        {fotos.map((f, i) => (
          <figure
            key={f.src}
            className="car-foto"
            role="group"
            aria-roledescription={t("foto", "photo")}
            aria-label={`${i + 1} ${t("de", "of")} ${n}`}
            aria-hidden={i !== actual}
          >
            <Image
              src={f.src}
              alt={f.alt}
              width={f.ancho}
              height={f.alto}
              sizes="(max-width: 900px) 90vw, 920px"
            />
          </figure>
        ))}
      </div>
      {n > 1 && (
        <div className="car-controles">
          <p className="car-pie">
            <b>
              {String(actual + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </b>
            {fotos[actual]?.alt}
          </p>
          <div className="car-puntos">
            {fotos.map((f, i) => (
              <button
                key={f.src}
                type="button"
                className="car-punto"
                aria-label={`${t("Ver foto", "See photo")} ${i + 1}: ${f.alt}`}
                aria-current={i === actual || undefined}
                onClick={() => usar(i)}
              />
            ))}
          </div>
          <div className="car-flechas">
            <button
              type="button"
              className="car-flecha"
              aria-label={t("Foto anterior", "Previous photo")}
              onClick={() => usar(actual - 1)}
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              className="car-flecha"
              aria-label={t("Foto siguiente", "Next photo")}
              onClick={() => usar(actual + 1)}
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
