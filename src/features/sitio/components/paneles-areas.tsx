"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { enlace, traductor, type Idioma, type Traductor } from "@/config/idioma";
import { fotos, type Foto } from "../imagenes";

type Area = {
  /** La misma de su capítulo en Sobre nosotros (#area-<clave>). */
  clave: "industrial" | "agricola" | "administracion" | "taller";
  nombre: string;
  foto: Foto;
};

// Decorativas: el panel ya dice de qué área es.
const foto = (ruta: string, ancho: number, alto: number): Foto => ({
  src: `/sitio/areas-inicio/${ruta}.webp`,
  alt: "",
  ancho,
  alto,
});

const areas = (t: Traductor): Area[] => [
  {
    clave: "industrial",
    nombre: t("Industrial", "Industrial"),
    foto: foto("planta-equipo", 1800, 1013),
  },
  {
    clave: "agricola",
    nombre: t("Agrícola", "Agriculture"),
    foto: foto("cosechadora-atardecer", 1350, 1800),
  },
  {
    clave: "administracion",
    nombre: t("Administración", "Administration"),
    foto: fotos.administracion,
  },
  {
    clave: "taller",
    nombre: t("Taller y Mantenimiento", "Workshop and Maintenance"),
    foto: foto("tractor-polvo", 1800, 1200),
  },
];

/**
 * Nuestras áreas en la portada: cuatro paneles en fila. El que está bajo el
 * puntero (o tiene el foco) se abre y muestra su botón; los demás se angostan
 * y dejan ver solo el nombre. El detalle de cada área está en Sobre nosotros. En
 * táctil, el primer toque abre el panel y el segundo lleva a su capítulo. En
 * móvil van uno debajo del otro.
 */
export function PanelesAreas({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const AREAS = areas(t);
  const [abierto, setAbierto] = useState(0);

  return (
    <div className="paneles">
      {AREAS.map((a, i) => {
        const activo = i === abierto;
        return (
          <Link
            key={a.clave}
            href={enlace(`/sobre-nosotros#area-${a.clave}`, idioma)}
            className={cn("panel", activo && "abierto")}
            onPointerEnter={(e) => e.pointerType === "mouse" && setAbierto(i)}
            // Solo con teclado: al tocar, el foco llega justo antes del clic y el
            // primer toque pasaría por segundo (salía de la página sin abrir).
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && setAbierto(i)}
            // Con mouse siempre lleva al área. Con el dedo, el primer toque abre.
            // Se mira con qué se tocó y no el equipo: hay portátiles con las dos cosas.
            onClick={(e) => {
              if (activo || (e.nativeEvent as PointerEvent).pointerType === "mouse") return;
              e.preventDefault();
              setAbierto(i);
            }}
          >
            <Image
              src={a.foto.src}
              alt=""
              fill
              sizes="(max-width: 900px) 100vw, 60vw"
              className="panel-foto"
            />
            <span className="panel-velo" aria-hidden />
            {/* Cerrado, el nombre vertical es lo que se ve y lo que se lee; abierto, se lee el cuerpo. */}
            <span className="panel-nombre-vertical" aria-hidden={activo}>
              {a.nombre}
            </span>
            <span className="panel-cuerpo" aria-hidden={!activo}>
              <span className="panel-nombre">{a.nombre}</span>
              <span className="panel-ir">
                {t("Ver área", "See area")} <span aria-hidden>→</span>
              </span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
