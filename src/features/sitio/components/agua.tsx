"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { Titular } from "@/components/sitio/titular";
import { traductor, type Idioma, type Traductor } from "@/config/idioma";
import { altDe, fotos, type Foto } from "../imagenes";

/**
 * El camino del agua, antes de las siete fases de Cómo trabajamos.
 *
 * La pantalla queda fija y cada escena entra como si subiera el agua: el borde
 * es una ola que se mueve con el scroll. Dentro de cada una, la foto, las gotas
 * y el texto van a distinta velocidad. Aquí solo se calcula cuánto ha avanzado
 * cada escena (--p, de 0 a 1) y la forma de la ola; lo demás lo hace agua.css.
 *
 * Con movimiento reducido o sin JavaScript, las escenas van una debajo de otra.
 *
 * Textos provisionales (16/12/2026): CATSA tiene que confirmarlos y dar las
 * cifras de riego. Mientras tanto no se afirma cuánta agua se ahorra.
 */
export function Agua({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const ESCENAS = escenas(t);
  const pista = useRef<HTMLDivElement>(null);
  const ola = useRef<SVGPathElement>(null);
  const nivel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cont = pista.current;
    if (!cont) return;
    const reducido = window.matchMedia("(prefers-reduced-motion: reduce)");
    const laminas = [...cont.querySelectorAll<HTMLElement>(".ag-escena")];
    const final = laminas.length - 1 + PAUSA;
    let cuadro = 0;

    const pintar = () => {
      if (reducido.matches) {
        laminas.forEach((el) => el.removeAttribute("style"));
        return;
      }
      const r = cont.getBoundingClientRect();
      const recorrido = Math.max(1, r.height - window.innerHeight);
      const avance = limitar(-r.top / recorrido) * final;

      let borde = "";
      laminas.forEach((el, i) => {
        // La escena empieza a verse cuando sube su agua y termina cuando la tapa la siguiente.
        const entra = i === 0 ? 0 : i - 1 + PAUSA;
        el.style.setProperty("--p", limitar((avance - entra) / (i + 1 - entra)).toFixed(4));
        if (i === 0) return;
        const subida = limitar((avance - entra) / (1 - PAUSA));
        if (subida <= 0) el.style.clipPath = "inset(100% 0 0 0)";
        else if (subida >= 1) el.style.clipPath = "none";
        else {
          const puntos = cresta(subida, avance);
          el.style.clipPath = `polygon(${puntos.map(([x, y]) => `${x}% ${y}%`).join(",")},100% 100%,0% 100%)`;
          borde = `M${puntos.map(([x, y]) => `${x} ${y}`).join("L")}`;
        }
      });
      ola.current?.setAttribute("d", borde);
      nivel.current?.style.setProperty("--lleno", (avance / final).toFixed(4));
    };

    const alMover = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(pintar);
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    reducido.addEventListener("change", alMover);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
      reducido.removeEventListener("change", alMover);
    };
  }, []);

  return (
    <section className="agua" id="agua">
      <div className="wrap ag-intro" data-reveal>
        <p className="lead-lab">{t("Antes de la cosecha", "Before the harvest")}</p>
        <Titular texto={t("El camino del agua hasta la caña.", "How water reaches the cane.")} />
      </div>
      <div className="ag-pista" ref={pista}>
        <div className="ag-fija">
          {ESCENAS.map((e, i) => (
            <article key={e.titulo} className="ag-escena">
              <div className="ag-fondo">
                {e.foto ? (
                  <Image
                    src={e.foto.src}
                    alt={altDe(e.foto, idioma)}
                    fill
                    // En el celular la foto cubre una pantalla alta y solo se ve una franja: con 80vh basta
                    // y no baja la versión de 3840 px. En pantallas anchas y bajas cubre por la altura.
                    sizes="(max-width: 900px) 80vh, (max-aspect-ratio: 16/9) 180vh, 100vw"
                    style={{ objectPosition: e.encuadre }}
                  />
                ) : (
                  <Suelo />
                )}
              </div>
              {e.capa}
              <div className="ag-texto">
                <div className="wrap">
                  <span className="ag-num" aria-hidden>
                    <span>{i + 1}</span>
                  </span>
                  <h3>{e.titulo}</h3>
                  <p>{e.texto}</p>
                </div>
              </div>
            </article>
          ))}
          <svg className="ag-ola" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path ref={ola} vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="ag-nivel" ref={nivel} aria-hidden />
        </div>
      </div>
    </section>
  );
}

/** Parte de cada escena en que la imagen está completa, antes de que suba la siguiente. */
const PAUSA = 0.42;

const limitar = (n: number) => Math.min(1, Math.max(0, n));
const redondo = (n: number) => Math.round(n * 100) / 100;

/** La superficie del agua, de izquierda a derecha, en % de la pantalla. */
function cresta(subida: number, avance: number): [number, number][] {
  // La ola es más alta a media subida y se aplana al llegar arriba y abajo.
  const alto = 4.5 * Math.sin(Math.PI * subida);
  const nivel = 100 - subida * 100;
  return Array.from({ length: 41 }, (_, i) => {
    const x = i * 2.5;
    const onda = Math.sin(x * 0.075 + avance * 9) * 0.65 + Math.sin(x * 0.16 - avance * 14) * 0.35;
    return [x, redondo(nivel + onda * alto)];
  });
}

const escenas = (
  t: Traductor,
): { titulo: string; texto: string; foto?: Foto; encuadre?: string; capa?: ReactNode }[] => [
  {
    titulo: t("El agua corre entre los cañales", "Water runs between the fields"),
    texto: t(
      "Los canales la llevan por la finca hasta los lotes de caña.",
      "Canals carry it across the farm to the cane fields.",
    ),
    foto: fotos.reforestacion,
    encuadre: "76% 50%",
  },
  {
    titulo: t("Riego presurizado", "Pressurized irrigation"),
    texto: t(
      "El pivote recorre el lote y riega la caña como una lluvia fina.",
      "The pivot moves across the field and waters the cane like fine rain.",
    ),
    foto: fotos.agricola,
    encuadre: "30% 50%",
    capa: (
      <div className="ag-lluvia" aria-hidden>
        <i />
        <i />
      </div>
    ),
  },
  {
    titulo: t("Siembra y labores", "Planting and field work"),
    texto: t(
      "Preparamos el terreno y cuidamos cada lote para que el agua llegue a la raíz.",
      "We prepare the land and tend each field so that water reaches the roots.",
    ),
  },
  {
    titulo: t("Lista para la cosecha", "Ready for harvest"),
    texto: t(
      "La caña madura sale del campo y empieza su recorrido por el ingenio.",
      "The mature cane leaves the field and starts its journey through the mill.",
    ),
    foto: fotos.trenCarretas,
    encuadre: "66% 50%",
  },
];

/* ---------------------------------------------------------------------------
   Corte del suelo: la caña arriba, las raíces que crecen con el scroll y las
   gotas que bajan hasta ellas. Viewbox de 1600 x 900, recortado a la pantalla.
   --------------------------------------------------------------------------- */

const SUPERFICIE = 350;
const MATAS = Array.from({ length: 9 }, (_, i) => ({ x: i * 200, alto: 205 + ((i * 47) % 60) }));

/** Hojas de una mata: cuánto se abre la punta y qué parte de la altura alcanza. */
const HOJAS = [
  [-95, 0.62],
  [-62, 0.88],
  [-22, 1],
  [26, 0.96],
  [66, 0.84],
  [98, 0.58],
];
/** Raíces: hacia dónde va la punta y qué tan hondo llega. */
const RAICES = [
  [-88, 105],
  [-55, 170],
  [-18, 225],
  [22, 205],
  [58, 160],
  [86, 95],
];

function Suelo() {
  return (
    <svg className="ag-suelo" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect className="cielo" width="1600" height={SUPERFICIE + 20} />
      <path className="lejos" d="M0 270Q220 215 430 250T860 235T1260 250T1600 225V380H0Z" />
      {MATAS.map(({ x, alto }) => (
        <g key={x} transform={`translate(${x} ${SUPERFICIE + 6})`}>
          {HOJAS.map(([dx, parte], k) => {
            const y = -alto * parte;
            return (
              <path
                key={dx}
                className={k % 2 ? "hoja clara" : "hoja"}
                d={`M-5 0Q${dx * 0.15 - 6} ${y * 0.75} ${dx} ${y}Q${dx * 0.15 + 9} ${y * 0.68} 5 0Z`}
              />
            );
          })}
        </g>
      ))}
      <path
        className="tierra-1"
        d={`M0 ${SUPERFICIE}Q100 ${SUPERFICIE - 12} 200 ${SUPERFICIE}${[400, 600, 800, 1000, 1200, 1400, 1600].map((x) => `T${x} ${SUPERFICIE}`).join("")}V900H0Z`}
      />
      <path className="tierra-2" d="M0 500Q260 465 540 498T1080 490T1600 505V900H0Z" />
      <path className="tierra-3" d="M0 655Q300 625 640 660T1240 645T1600 665V900H0Z" />
      {MATAS.map(({ x }, i) => (
        <g key={x} transform={`translate(${x} ${SUPERFICIE + 4})`}>
          {RAICES.map(([dx, dy]) => (
            <path
              key={dx}
              className="raiz"
              pathLength={1}
              d={`M0 0C${dx * 0.2} ${dy * 0.35} ${dx * 0.9} ${dy * 0.45} ${dx} ${dy}`}
            />
          ))}
          {[-70, -30, 12, 50, 84].map((gx, k) => (
            <path
              key={gx}
              className="gota"
              style={{ "--baja": `${110 + ((i * 31 + k * 43) % 110)}px` } as React.CSSProperties}
              d={`M${gx} ${6 + ((k * 17) % 30)}c5 8 9 12 9 18a9 9 0 0 1-18 0c0-6 4-10 9-18Z`}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
