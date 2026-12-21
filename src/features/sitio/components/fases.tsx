"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { traductor, type Idioma, type Traductor } from "@/config/idioma";
import { altDe, fotos, type Foto } from "../imagenes";

/**
 * Las siete fases de Cómo trabajamos.
 *
 * Escritorio: a la izquierda, fijo, un mapa del proceso. Una ruta en zigzag
 * une las siete estaciones y se va trazando con el scroll; al llegar a cada
 * estación se dibuja su ícono, y en el tramo que sigue se forman los adornos
 * de esa etapa (hojas en la cosecha, gotas de jugo, vapor, cristales,
 * destellos del refinado, burbujas de la destilería). Solo esa mitad cambia
 * de color según la fase; el texto, a la derecha, queda sobre blanco.
 *
 * Móvil: una línea baja por las insignias de cada fase, que se dibujan y
 * toman el color de su fase cuando la línea las alcanza.
 */
export function Fases({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const FASES = fases(t);
  const [hasta, setHasta] = useState(0);
  const [indiceVisible, setIndiceVisible] = useState(false);
  const [trazo, setTrazo] = useState<Trazo | null>(null);
  const seccion = useRef<HTMLElement>(null);
  const pasos = useRef<HTMLDivElement>(null);
  const mapa = useRef<SVGSVGElement>(null);
  const linea = useRef<SVGPathElement>(null);
  const grano = useRef<SVGCircleElement>(null);

  // La fase activa es la última que ya cruzó la línea de lectura.
  const activa = Math.max(0, hasta - 1);

  const avanzar = useCallback(() => {
    const cont = pasos.current;
    if (!cont || !trazo) return;
    const lectura = window.innerHeight * 0.55 - cont.getBoundingClientRect().top;
    const alturas = trazo.nodos.map((n) => n.y);
    setHasta(alturas.filter((y) => y <= lectura).length);

    // Mapa: t va de -1 (antes de la primera fase) a 7 (pasada la última).
    const t = avance(alturas, lectura);
    mapa.current?.querySelectorAll<SVGPathElement>("[data-tramo]").forEach((el) => {
      const k = Number(el.dataset.tramo);
      el.style.strokeDashoffset = String(1 - Math.min(1, Math.max(0, t - k)));
    });
    mapa.current?.querySelectorAll<SVGPathElement>("[data-en]").forEach((el) => {
      el.classList.toggle("on", t >= Number(el.dataset.en));
    });

    // Línea de móvil: se busca el largo de la curva que llega a esa altura
    // (la curva siempre baja).
    const ruta = linea.current;
    if (!ruta) return;
    const total = ruta.getTotalLength();
    let bajo = 0;
    let alto = total;
    for (let k = 0; k < 18; k++) {
      const medio = (bajo + alto) / 2;
      if (ruta.getPointAtLength(medio).y < lectura) bajo = medio;
      else alto = medio;
    }
    ruta.style.strokeDasharray = `${total}`;
    ruta.style.strokeDashoffset = `${total - bajo}`;
    const punta = ruta.getPointAtLength(bajo);
    grano.current?.setAttribute("cx", String(punta.x));
    grano.current?.setAttribute("cy", String(punta.y));
    grano.current?.classList.toggle("on", bajo > 1 && bajo < total - 1);
  }, [trazo]);

  // Medir dónde queda cada fase (y, en móvil, armar la curva).
  useEffect(() => {
    const cont = pasos.current;
    if (!cont) return;
    const medirYa = () => setTrazo(medir(cont));
    medirYa();
    const ro = new ResizeObserver(medirYa);
    ro.observe(cont);
    document.fonts?.ready.then(medirYa);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cuadro = 0;
    const alMover = () => {
      cancelAnimationFrame(cuadro);
      cuadro = requestAnimationFrame(avanzar);
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    window.addEventListener("resize", alMover);
    return () => {
      cancelAnimationFrame(cuadro);
      window.removeEventListener("scroll", alMover);
      window.removeEventListener("resize", alMover);
    };
  }, [avanzar]);

  useEffect(() => {
    const raiz = seccion.current;
    if (!raiz) return;
    const dentro = new IntersectionObserver(
      ([e]) => setIndiceVisible(e.isIntersecting && e.intersectionRatio > 0.1),
      { threshold: [0, 0.1, 0.5] },
    );
    dentro.observe(raiz);
    return () => dentro.disconnect();
  }, []);

  const numero = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <>
      <nav className={cn("fase-idx", indiceVisible && "show")} aria-label={t("Fases", "Phases")}>
        {FASES.map((f, i) => (
          <a
            key={f.titulo}
            href={`#fase-${i + 1}`}
            className={cn(i === activa && "on")}
            aria-label={f.titulo}
          >
            {numero(i)}
            <span className="ln" />
          </a>
        ))}
      </nav>
      <section className="phases" ref={seccion} data-fase={activa + 1}>
        <div className="grid">
          <div>
            <div className="fase-visual" aria-hidden>
              <div className="ghost-num">{numero(activa)}</div>
              <svg
                ref={mapa}
                className="fase-mapa"
                viewBox={`0 0 ${MAPA.ancho} ${MAPA.alto}`}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path className="guia" d={MAPA.completo} />
                {MAPA.tramos.map((tramo) => (
                  <path key={tramo.k} className="tramo" d={tramo.d} pathLength={1} data-tramo={tramo.k} />
                ))}
                {MAPA.adornos.map((a, i) => (
                  <g key={i} transform={`translate(${a.x} ${a.y}) rotate(${a.giro}) scale(1.35)`}>
                    <path className={cn("deco", a.tipo)} d={FORMAS[a.tipo]} pathLength={1} data-en={a.en} />
                  </g>
                ))}
                {FASES.map((f, i) => {
                  const e = MAPA.estaciones[i];
                  return (
                    <g
                      key={f.titulo}
                      className={cn("estacion", i < hasta && "alcanzada", i === activa && "activa")}
                      transform={`translate(${e.x} ${e.y})`}
                    >
                      <g className="est-cuerpo">
                        <circle className="disco" r={38} />
                        <g
                          className="est-icono"
                          transform="translate(-27 -27) scale(0.54)"
                          stroke="currentColor"
                          strokeWidth={5}
                        >
                          {f.ilustracion}
                        </g>
                      </g>
                      <text className="est-nombre" y={66} textAnchor="middle">
                        <tspan className="est-num">{numero(i)}</tspan>
                        <tspan dx={6}>{f.titulo}</tspan>
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
          <div className="fase-steps" ref={pasos}>
            {trazo?.movil && (
              <svg
                className="fase-trazo"
                width={trazo.ancho}
                height={trazo.alto}
                viewBox={`0 0 ${trazo.ancho} ${trazo.alto}`}
                aria-hidden
              >
                <path className="guia" d={trazo.d} />
                <path className="avance" d={trazo.d} ref={linea} />
                <circle className="grano" ref={grano} r={6} />
              </svg>
            )}
            {FASES.map((f, i) => (
              <div key={f.titulo} className={cn("fase-step", i < hasta && "alcanzada")} id={`fase-${i + 1}`}>
                <div className="fase-badge" aria-hidden>
                  <svg
                    viewBox="0 0 100 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {f.insignia}
                  </svg>
                </div>
                <div className="st-num">
                  {t("FASE", "PHASE")} {numero(i)}
                </div>
                <h3>{f.titulo}</h3>
                <p>{f.texto}</p>
                {f.foto && (
                  <div className="fase-foto" data-reveal="foto">
                    <Image
                      src={f.foto.src}
                      alt={altDe(f.foto, idioma)}
                      width={f.foto.ancho}
                      height={f.foto.alto}
                      sizes="(max-width: 900px) 90vw, 440px"
                      style={{ objectPosition: f.encuadre ?? "center" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/** Posición en el recorrido: i + fracción entre la fase i y la siguiente. */
function avance(alturas: number[], y: number): number {
  const n = alturas.length;
  if (!n) return -1;
  if (y < alturas[0]) return Math.max(-1, (y - alturas[0]) / 300);
  for (let i = 0; i < n - 1; i++) {
    if (y < alturas[i + 1]) return i + (y - alturas[i]) / (alturas[i + 1] - alturas[i]);
  }
  return Math.min(n, n - 1 + (y - alturas[n - 1]) / 300);
}

type Trazo = {
  d: string;
  ancho: number;
  alto: number;
  movil: boolean;
  nodos: { x: number; y: number }[];
};

/**
 * Mide la altura de cada fase (el número en escritorio, la insignia en móvil)
 * y arma la curva de móvil: baja por el canal izquierdo, pasa por cada
 * insignia y entre una y otra se abre hacia un lado y luego hacia el otro.
 */
function medir(cont: HTMLElement): Trazo {
  const movil = window.matchMedia("(max-width: 900px)").matches;
  const x = 56;
  const vaiven = 22;
  const ancho = 112;
  const alto = cont.offsetHeight;
  const arriba = cont.getBoundingClientRect().top;
  const nodos = [...cont.querySelectorAll<HTMLElement>(".fase-step")].map((paso) => {
    const ancla = paso.querySelector<HTMLElement>(movil ? ".fase-badge" : ".st-num") ?? paso;
    const r = ancla.getBoundingClientRect();
    return { x, y: Math.round(r.top - arriba + r.height / 2) };
  });
  const puntos = [{ x, y: 0 }, ...nodos, { x, y: alto }];
  let d = `M${x} 0`;
  for (let i = 1; i < puntos.length; i++) {
    const antes = puntos[i - 1];
    const p = puntos[i];
    const tramo = p.y - antes.y;
    const lado = x + (i % 2 ? vaiven : -vaiven);
    d += ` C${lado} ${antes.y + tramo * 0.4} ${lado} ${p.y - tramo * 0.4} ${p.x} ${p.y}`;
  }
  return { d, ancho, alto, movil, nodos };
}

/** Algunas fases llevan una foto de CATSA bajo el texto; encuadre la centra en 4:3. */
const fases = (
  t: Traductor,
): {
  titulo: string;
  texto: string;
  ilustracion: ReactNode;
  insignia: ReactNode;
  foto?: Foto;
  encuadre?: string;
}[] => [
  {
    foto: fotos.carretas,
    titulo: t("Cosecha", "Harvest"),
    texto: t(
      "Todo empieza en el cañal. De diciembre a principios de abril cosechamos la caña, el 95 % con máquinas que la cortan en trozos y la limpian. Al llegar al ingenio se pesa y se muestrea con un Core Sampler para medir su azúcar y sus impurezas.",
      "It all starts in the cane fields. From December to early April we harvest the cane, 95% of it with machines that cut it into pieces and clean it. On arrival at the mill it is weighed and sampled with a core sampler to measure its sugar and impurities.",
    ),
    ilustracion: (
      <>
        <path pathLength={1} d="M50 92V34" />
        <line pathLength={1} x1="42" y1="74" x2="58" y2="74" />
        <line pathLength={1} x1="42" y1="60" x2="58" y2="60" />
        <line pathLength={1} x1="42" y1="46" x2="58" y2="46" />
        <path pathLength={1} className="amber" d="M50 44C40 34 28 38 28 24c14 2 22 6 22 20Z" />
        <path pathLength={1} d="M50 38C60 26 72 30 72 16c-14 2-22 6-22 22Z" />
      </>
    ),
    insignia: (
      <>
        <path pathLength={1} d="M50 92V34" />
        <path pathLength={1} d="M50 38C60 26 72 30 72 16c-14 2-22 6-22 22Z" />
      </>
    ),
  },
  {
    foto: fotos.canas,
    titulo: t("Molienda", "Milling"),
    texto: t(
      "Picadoras y una desfibradora abren la caña y un tándem de seis molinos extrae su jugo: 7.500 toneladas de caña al día. El bagazo que queda alimenta las calderas que dan vapor y energía a toda la planta.",
      "Knives and a shredder open up the cane, and a tandem of six mills extracts its juice: 7,500 metric tons of cane a day. The remaining bagasse fuels the boilers that supply steam and power to the whole plant.",
    ),
    ilustracion: (
      <>
        <circle pathLength={1} cx="50" cy="50" r="17" />
        <circle pathLength={1} cx="50" cy="50" r="6" />
        <line pathLength={1} x1="50" y1="17" x2="50" y2="30" />
        <line pathLength={1} x1="50" y1="70" x2="50" y2="83" />
        <line pathLength={1} x1="17" y1="50" x2="30" y2="50" />
        <line pathLength={1} x1="70" y1="50" x2="83" y2="50" />
        <line pathLength={1} x1="27" y1="27" x2="36" y2="36" />
        <line pathLength={1} x1="64" y1="64" x2="73" y2="73" />
        <line pathLength={1} x1="27" y1="73" x2="36" y2="64" />
        <line pathLength={1} x1="64" y1="36" x2="73" y2="27" />
      </>
    ),
    insignia: (
      <>
        <circle pathLength={1} cx="50" cy="50" r="16" />
        <circle pathLength={1} cx="50" cy="50" r="6" />
      </>
    ),
  },
  {
    titulo: t("Clarificación y evaporación", "Clarification and evaporation"),
    texto: t(
      "El jugo se sulfita, se alcaliza con cal y se calienta para separar las impurezas en los clarificadores. Luego una línea de evaporadores de quíntuple efecto lo concentra de 15 a 60 °Brix: la meladura.",
      "The juice is sulfited, limed and heated so that impurities separate in the clarifiers. A quintuple-effect evaporator line then concentrates it from 15 to 60 °Brix, producing syrup.",
    ),
    ilustracion: (
      <>
        <ellipse pathLength={1} cx="50" cy="26" rx="20" ry="8" />
        <path pathLength={1} d="M30 26v34a20 10 0 0 0 40 0V26" />
        <path pathLength={1} className="amber" d="M40 46h20M40 56h20" />
        <line pathLength={1} x1="40" y1="78" x2="40" y2="86" />
        <line pathLength={1} x1="60" y1="78" x2="60" y2="86" />
      </>
    ),
    insignia: (
      <>
        <ellipse pathLength={1} cx="50" cy="28" rx="18" ry="7" />
        <path pathLength={1} d="M32 28v32a18 9 0 0 0 36 0V28" />
      </>
    ),
  },
  {
    titulo: t("Cristalización", "Crystallization"),
    texto: t(
      "La meladura se cocina en tachos hasta formar los cristales, con un esquema de doble magma y tres masas cocidas. Centrífugas a 1.200 rpm separan el azúcar de la miel, y la última miel agotada es la melaza.",
      "The syrup is boiled in vacuum pans until crystals form, using a double-magma, three-massecuite scheme. Centrifuges at 1,200 rpm separate the sugar from the molasses, and the last exhausted run is final molasses.",
    ),
    ilustracion: (
      <>
        <path pathLength={1} d="M50 18 66 40 50 82 34 40Z" />
        <path pathLength={1} d="M34 40h32" />
        <path pathLength={1} d="M50 18v22" />
        <path pathLength={1} className="amber" d="M24 62l7 9M76 62l-7 9" />
      </>
    ),
    insignia: (
      <>
        <path pathLength={1} d="M50 22 64 42 50 80 36 42Z" />
        <path pathLength={1} d="M36 42h28" />
      </>
    ),
  },
  {
    foto: fotos.azucarCuchara,
    encuadre: "50% 70%",
    titulo: t("Refinación", "Refining"),
    texto: t(
      "En la refinería, el azúcar blanco se disuelve, se decolora con carbón activado y pasa por doble filtración antes de cristalizar de nuevo. Así se obtienen los refinos, hasta el de 35 UI de color.",
      "At the refinery, white sugar is dissolved, decolorized with activated carbon and filtered twice before being crystallized again. This gives us our refined sugars, down to a color of 35 IU.",
    ),
    ilustracion: (
      <>
        <path pathLength={1} d="M26 26h48L55 52v20l-10 6V52Z" />
        <path pathLength={1} className="amber" d="M45 84h10" />
      </>
    ),
    insignia: <path pathLength={1} d="M28 30h44L54 54v18l-8 5V54Z" />,
  },
  {
    titulo: t("Destilería", "Distillery"),
    texto: t(
      "La melaza fermenta con levadura en 20 fermentadores de 250.000 litros y se destila en columnas. Un sistema con etilenglicol deshidrata el alcohol: así producimos alcohol etílico neutro y anhidro.",
      "Molasses is fermented with yeast in 20 fermenters of 250,000 liters each and distilled in columns. An ethylene glycol system dehydrates the alcohol, so we produce both neutral and anhydrous ethyl alcohol.",
    ),
    ilustracion: (
      <>
        <path pathLength={1} d="M42 20h16M45 20v22L29 76a5 5 0 0 0 4 8h34a5 5 0 0 0 4-8L55 42V20" />
        <path pathLength={1} className="amber" d="M37 64h26" />
      </>
    ),
    insignia: <path pathLength={1} d="M43 24h14M46 24v20L32 74a4 4 0 0 0 4 6h28a4 4 0 0 0 4-6L54 44V24" />,
  },
  {
    titulo: t("Envase y despacho", "Packing and dispatch"),
    texto: t(
      "El azúcar seco se empaca en sacos de 50 kg o big bags de 1.000 kg y se despacha a LAICA, que lo comercializa. El crudo sale a granel desde el silo; el alcohol y la miel, en cisternas.",
      "Dried sugar is packed in 50 kg bags or 1,000 kg big bags and dispatched to LAICA, Costa Rica's sugarcane industry association, which markets it. Raw sugar leaves in bulk from the silo; alcohol and molasses leave in tanker trucks.",
    ),
    ilustracion: (
      <>
        <path pathLength={1} d="M34 42c0-6 6-10 16-10s16 4 16 10l4 38a5 5 0 0 1-5 5H35a5 5 0 0 1-5-5Z" />
        <path pathLength={1} d="M42 32c0-7 4-10 8-10s8 3 8 10" />
        <path pathLength={1} className="amber" d="M42 58h16" />
      </>
    ),
    insignia: (
      <>
        <path pathLength={1} d="M35 44c0-6 6-10 15-10s15 4 15 10l4 34a4 4 0 0 1-4 5H35a4 4 0 0 1-4-5Z" />
        <path pathLength={1} d="M43 34c0-6 3-9 7-9s7 3 7 9" />
      </>
    ),
  },
];

/* ---------------------------------------------------------------------------
   Mapa del proceso. Coordenadas en el viewBox (520 de ancho): las estaciones
   van en zigzag, a la izquierda (x=120) y a la derecha (x=400). Los tramos
   salen de cada estación hacia el centro y entran a la siguiente de costado,
   así no pisan el nombre que va debajo de cada círculo.
   --------------------------------------------------------------------------- */

type Adorno = "hoja" | "gota" | "vapor" | "cristal" | "destello" | "burbuja";

/** Lo que se forma en el tramo que sale de cada fase. */
const ADORNOS_POR_TRAMO: Adorno[] = ["hoja", "gota", "vapor", "cristal", "destello", "burbuja"];

/** Formas centradas en (0,0), de unos 16px. */
const FORMAS: Record<Adorno, string> = {
  hoja: "M0 0C3-7 10-12 17-16C15-8 8-3 0 0Z",
  gota: "M0-9C3-4 6-1 6 3A6 6 0 0 1-6 3C-6-1-3-4 0-9Z",
  vapor: "M-5 8C-9 4-1 1-5-3S-1-8-5-12M5 8C1 4 9 1 5-3S9-8 5-12",
  cristal: "M0-10L7 0L0 10L-7 0Z",
  destello: "M0-10C1-2 2-1 10 0C2 1 1 2 0 10C-1 2-2 1-10 0C-2-1-1-2 0-10Z",
  burbuja: "M5 0A5 5 0 1 1-5 0A5 5 0 1 1 5 0Z",
};

type Punto = { x: number; y: number };

const redondo = (n: number) => Math.round(n * 10) / 10;

function bezier(a: Punto, b: Punto, c: Punto, d: Punto, s: number): Punto {
  const u = 1 - s;
  return {
    x: u * u * u * a.x + 3 * u * u * s * b.x + 3 * u * s * s * c.x + s * s * s * d.x,
    y: u * u * u * a.y + 3 * u * u * s * b.y + 3 * u * s * s * c.y + s * s * s * d.y,
  };
}

function tangente(a: Punto, b: Punto, c: Punto, d: Punto, s: number): Punto {
  const u = 1 - s;
  return {
    x: 3 * u * u * (b.x - a.x) + 6 * u * s * (c.x - b.x) + 3 * s * s * (d.x - c.x),
    y: 3 * u * u * (b.y - a.y) + 6 * u * s * (c.y - b.y) + 3 * s * s * (d.y - c.y),
  };
}

const CANTIDAD_FASES = 7;

const MAPA = (() => {
  const ancho = 520;
  const paso = 118;
  const arriba = 50;
  const estaciones = Array.from({ length: CANTIDAD_FASES }, (_, i) => ({
    x: i % 2 ? 400 : 120,
    y: arriba + i * paso,
  }));
  const ultima = estaciones[estaciones.length - 1];
  const alto = ultima.y + 80;

  const tramos = [{ k: -1, d: `M${estaciones[0].x} -40L${estaciones[0].x} ${estaciones[0].y}` }];
  const adornos: { tipo: Adorno; en: number; x: number; y: number; giro: number }[] = [];

  for (let k = 0; k < estaciones.length - 1; k++) {
    const a = estaciones[k];
    const d = estaciones[k + 1];
    const b = { x: a.x + (d.x - a.x) * 0.6, y: a.y };
    const c = { x: d.x - (d.x - a.x) * 0.6, y: d.y };
    tramos.push({ k, d: `M${a.x} ${a.y}C${b.x} ${b.y} ${c.x} ${c.y} ${d.x} ${d.y}` });

    const tipo = ADORNOS_POR_TRAMO[k];
    [0.32, 0.5, 0.68].forEach((s, j) => {
      const p = bezier(a, b, c, d, s);
      const t = tangente(a, b, c, d, s);
      const largo = Math.hypot(t.x, t.y) || 1;
      const lado = j % 2 ? -1 : 1;
      const nx = (-t.y / largo) * lado;
      const ny = (t.x / largo) * lado;
      adornos.push({
        tipo,
        en: k + s,
        x: redondo(p.x + nx * 20),
        y: redondo(p.y + ny * 20),
        // La hoja apunta hacia afuera de la ruta; lo demás va derecho.
        giro: tipo === "hoja" ? redondo((Math.atan2(ny, nx) * 180) / Math.PI + 45) : 0,
      });
    });
  }
  tramos.push({
    k: estaciones.length - 1,
    d: `M${ultima.x} ${ultima.y}L${ultima.x} ${alto + 40}`,
  });

  return {
    ancho,
    alto,
    estaciones,
    tramos,
    adornos,
    completo: tramos.map((t) => t.d).join(" "),
  };
})();
