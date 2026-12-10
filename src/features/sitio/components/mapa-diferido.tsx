"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mapa de Google que se carga solo cuando está por entrar en pantalla. El
 * embed trae cerca de 450 KB de JavaScript de Google: con `loading="lazy"`
 * el navegador igual lo pedía al abrir la página en el celular, porque queda
 * cerca del primer pantallazo, y frenaba la carga de lo demás.
 */
export function MapaDiferido({
  src,
  titulo,
  className,
}: {
  src: string;
  titulo: string;
  className?: string;
}) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  return (
    <iframe
      ref={ref}
      className={className}
      src={visible ? src : undefined}
      title={titulo}
      referrerPolicy="no-referrer-when-downgrade"
      data-reveal
    />
  );
}
