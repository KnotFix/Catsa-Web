"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { enlace, traductor, type Idioma } from "@/config/idioma";
import { video } from "../imagenes";

/**
 * Portada del inicio: el video de CATSA de fondo y, en grande, el nombre de la
 * empresa con su frase debajo. Los textos vienen del espacio editable
 * "inicio.hero" del panel: el nombre es su campo `antetitulo` y la frase, `titulo`.
 *
 * Lo primero que se ve es el póster (una imagen optimizada por Next, el LCP).
 * El video se pide después de montar y aparece encima cuando ya corre. No se
 * reproduce con movimiento reducido ni con ahorro de datos: queda el póster.
 * Va en AV1 (o H.264 si el navegador no lo lee), y con la pantalla en vertical,
 * en un recorte propio. El botón lo pausa (WCAG 2.2.2: lo que se mueve más de
 * 5 s se tiene que poder detener).
 */
const VERTICAL = "(max-width: 899px) and (orientation: portrait)";
const MENOS_MOVIMIENTO = "(prefers-reduced-motion: reduce)";

function suscribirPreferencias(avisar: () => void) {
  const consulta = window.matchMedia(MENOS_MOVIMIENTO);
  consulta.addEventListener("change", avisar);
  return () => consulta.removeEventListener("change", avisar);
}

function puedeReproducir() {
  const ahorro = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  return !window.matchMedia(MENOS_MOVIMIENTO).matches && !ahorro;
}

export function Portada({
  antetitulo,
  titulo,
  texto,
  idioma,
}: {
  antetitulo: string;
  titulo: string;
  texto: string;
  idioma: Idioma;
}) {
  const t = traductor(idioma);
  const ref = useRef<HTMLVideoElement>(null);
  const usarVideo = useSyncExternalStore(suscribirPreferencias, puedeReproducir, () => false);
  const [corriendo, setCorriendo] = useState(false);
  const [pausado, setPausado] = useState(false);

  // El video arranca cuando la página terminó de cargar: antes competía con la
  // foto de portada (el LCP) por la conexión, sobre todo en el celular.
  useEffect(() => {
    if (!usarVideo) return;
    const arrancar = () => void ref.current?.play().catch(() => setPausado(true));
    if (document.readyState === "complete") {
      arrancar();
      return;
    }
    window.addEventListener("load", arrancar, { once: true });
    return () => window.removeEventListener("load", arrancar);
  }, [usarVideo]);

  function alternar() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => undefined);
      setPausado(false);
    } else {
      v.pause();
      setPausado(true);
    }
  }

  return (
    <>
      <div className="bg">
        <Image
          src={video.poster.src}
          alt=""
          fill
          sizes={`${VERTICAL} 211vh, 100vw`}
          loading="eager"
          fetchPriority="high"
          className="poster"
        />
        {usarVideo && (
          // Decorativo y sin sonido: no lleva subtítulos.
          <video
            ref={ref}
            className={cn(corriendo && "on")}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            onPlaying={() => setCorriendo(true)}
          >
            <source src={video.verticalAv1} type='video/mp4; codecs="av01.0.04M.10"' media={VERTICAL} />
            <source src={video.verticalH264} type="video/mp4" media={VERTICAL} />
            <source src={video.av1} type='video/mp4; codecs="av01.0.08M.10"' />
            <source src={video.h264} type="video/mp4" />
          </video>
        )}
        <div className="veil" />
      </div>
      {/* Abajo, en dos lados: el nombre a la izquierda; la frase y los
          enlaces a la derecha, sobre una línea fina. Arriba queda el video. */}
      <div className="inner">
        <div className="titular">
          <h1>{antetitulo}</h1>
          <p className="lema">{titulo}</p>
        </div>
        <div className="lado">
          <p className="sub">{texto}</p>
          <div className="btns">
            <Link className="btn btn-claro" href={enlace("/productos", idioma)}>
              {t("Conozca nuestros productos", "See our products")}
            </Link>
            <Link className="enlace" href={enlace("/sobre-nosotros", idioma)}>
              {t("Quiénes somos", "Who we are")} <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>
      {usarVideo && (
        <button
          type="button"
          className="pausa"
          onClick={alternar}
          aria-label={
            pausado
              ? t("Reproducir el video de fondo", "Play the background video")
              : t("Pausar el video de fondo", "Pause the background video")
          }
        >
          <svg viewBox="0 0 24 24" aria-hidden fill="currentColor">
            {pausado ? <path d="M8 5.5v13l10.5-6.5z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}
          </svg>
        </button>
      )}
    </>
  );
}
