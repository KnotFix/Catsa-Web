import { useId } from "react";
/**
 * Matas de caña dibujadas, para los costados de una sección. Cada tallo es un
 * canuto grueso con sus nudos y, arriba, la corona de hojas largas y angostas que
 * se arquean y caen. Al entrar en pantalla ([data-reveal].on) los tallos crecen
 * de abajo arriba, después se abren las hojas, y luego la mata se mece despacio
 * (`.cana` en inicio.css). Es decorativa: se esconde a los lectores de pantalla.
 */

type Punto = { x: number; y: number };

type Hoja = { t: number; lado: 1 | -1; largo: number };

type Tallo = {
  /** Base (abajo) y punta (arriba) del tallo; `curva` lo dobla hacia un lado. */
  base: number;
  punta: number;
  alto: number;
  curva: number;
  grosor: number;
  hojas: Hoja[];
};

const ALTO = 900;

/** Corona de hojas en la punta, alternando lados y cada vez más cortas. */
function corona(largos: number[], desde: number): Hoja[] {
  return largos.map((largo, i) => ({
    t: desde + ((1 - desde) * i) / Math.max(largos.length - 1, 1),
    lado: i % 2 === 0 ? 1 : -1,
    largo,
  }));
}

const TALLOS: Tallo[] = [
  {
    base: 70,
    punta: 96,
    alto: 150,
    curva: 26,
    grosor: 12,
    hojas: corona([270, 240, 220, 190, 160, 120], 0.8),
  },
  {
    base: 112,
    punta: 138,
    alto: 330,
    curva: -14,
    grosor: 10,
    hojas: corona([240, 210, 180, 150, 110], 0.78),
  },
  { base: 32, punta: 34, alto: 470, curva: 14, grosor: 8, hojas: corona([190, 160, 130, 100], 0.76) },
];

/**
 * Las hojas que miran hacia afuera (al borde de la pantalla) son más cortas, para
 * que la mata se vea entera; las de adentro se alargan y pasan detrás de los
 * productos.
 */
const AFUERA = 0.42;

/** Caja que ocupa la mata completa, hojas incluidas (unidades del dibujo). */
const CAJA = { x: -40, y: 110, ancho: 420, alto: ALTO - 110 };

/** Punto de la curva cuadrática del tallo en `t` (0 = base). */
function enTallo(s: Tallo, t: number): Punto {
  const c = { x: (s.base + s.punta) / 2 + s.curva, y: (ALTO + s.alto) / 2 };
  const u = 1 - t;
  return {
    x: u * u * s.base + 2 * u * t * c.x + t * t * s.punta,
    y: u * u * ALTO + 2 * u * t * c.y + t * t * s.alto,
  };
}

const r = (n: number) => Math.round(n * 10) / 10;

function trazoTallo(s: Tallo) {
  const c = { x: (s.base + s.punta) / 2 + s.curva, y: (ALTO + s.alto) / 2 };
  return `M${s.base} ${ALTO} Q${c.x} ${c.y} ${s.punta} ${s.alto}`;
}

/**
 * Hoja de caña: sube, se arquea y cae hacia afuera. Devuelve el contorno (una
 * cinta angosta) y la vena central.
 */
function hoja(p: Punto, d: 1 | -1, largo: number) {
  const c1 = { x: p.x + d * largo * 0.35, y: p.y - largo * 0.5 };
  const c2 = { x: p.x + d * largo * 0.8, y: p.y - largo * 0.32 };
  const punta = { x: p.x + d * largo, y: p.y + largo * 0.42 };
  const w = Math.max(largo * 0.055, 5);
  const contorno = [
    `M${r(p.x)} ${r(p.y)}`,
    `C${r(c1.x)} ${r(c1.y - w)} ${r(c2.x)} ${r(c2.y - w)} ${r(punta.x)} ${r(punta.y)}`,
    `C${r(c2.x)} ${r(c2.y + w)} ${r(c1.x)} ${r(c1.y + w)} ${r(p.x)} ${r(p.y + w)}`,
    "Z",
  ].join(" ");
  const vena = `M${r(p.x)} ${r(p.y)} C${r(c1.x)} ${r(c1.y)} ${r(c2.x)} ${r(c2.y)} ${r(punta.x)} ${r(punta.y)}`;
  return { contorno, vena };
}

export function CanaLateral({ lado, className = "" }: { lado: "izq" | "der"; className?: string }) {
  // La portada pone dos cañas de cada lado: el id del degradado tiene que ser único.
  const degradado = `cana-canuto-${lado}${useId().replace(/[^\w-]/g, "")}`;
  return (
    <div className={`cana cana-${lado} ${className}`} data-reveal aria-hidden>
      <svg viewBox={`${CAJA.x} ${CAJA.y} ${CAJA.ancho} ${CAJA.alto}`} preserveAspectRatio="xMinYMax meet">
        <defs>
          {/* Luz de un lado y sombra del otro: el canuto se lee redondo. */}
          <linearGradient id={degradado} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="var(--catsa-sprout)" />
            <stop offset="0.45" stopColor="var(--catsa-marca)" />
            <stop offset="1" stopColor="var(--catsa-green-d)" />
          </linearGradient>
        </defs>
        {TALLOS.map((s, i) => (
          <g key={i} className="cana-mata" style={{ "--n": i } as React.CSSProperties}>
            <path
              className="cana-tallo"
              d={trazoTallo(s)}
              pathLength={1}
              stroke={`url(#${degradado})`}
              strokeWidth={s.grosor}
            />
            {/* Nudos: el anillo oscuro de cada canuto y su brillo justo arriba. */}
            {Array.from({ length: 8 }, (_, k) => {
              const p = enTallo(s, (k + 1) / 10);
              const a = s.grosor * 0.62;
              return (
                <g key={k} className="cana-nudo" style={{ "--k": k } as React.CSSProperties}>
                  <line x1={r(p.x - a)} x2={r(p.x + a)} y1={r(p.y)} y2={r(p.y)} />
                  <line
                    className="cana-brillo"
                    x1={r(p.x - a * 0.7)}
                    x2={r(p.x + a * 0.7)}
                    y1={r(p.y - 3)}
                    y2={r(p.y - 3)}
                  />
                </g>
              );
            })}
            {s.hojas.map((h, j) => {
              const { contorno, vena } = hoja(
                enTallo(s, h.t),
                h.lado,
                h.lado === 1 ? h.largo : h.largo * AFUERA,
              );
              return (
                <g
                  key={j}
                  className="cana-hoja"
                  data-tono={(i + j) % 3}
                  data-dir={h.lado === 1 ? "der" : "izq"}
                  style={{ "--h": j } as React.CSSProperties}
                >
                  <path d={contorno} />
                  <path className="cana-vena" d={vena} />
                </g>
              );
            })}
          </g>
        ))}
      </svg>
    </div>
  );
}
