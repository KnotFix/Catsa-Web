/**
 * La gota de la barra. Un solo contorno para todo el recorrido: una lámina
 * asoma por el borde de la pantalla, se junta en el centro, cuelga, se le hace el cuello, se corta y lo que cae se
 * abre en píldora. `trazoGota` da ese contorno para cada momento (0 a 1).
 *
 * Se dibuja por alturas: para cada `y`, qué tan ancho es el líquido a cada lado
 * del centro. Se suman tres formas con un máximo suave, que es lo que las une
 * como agua: el menisco que cuelga del techo, la cola de la gota y su cuerpo.
 */
export type Medidas = {
  /** Ancho de la pantalla. */
  pantalla: number;
  /** Alto de la barra completa: da la escala de la gota. */
  barra: number;
  /** Píldora en reposo. */
  alto: number;
  aire: number;
  ancho: number;
};

/** Las mismas medidas de encabezado.css (--alto-barra, --aire-barra, --ancho-barra). */
export function medidasBarra(pantalla: number, movil: boolean): Medidas {
  return movil
    ? { pantalla, barra: 76, alto: 64, aire: 10, ancho: pantalla - 24 }
    : { pantalla, barra: 88, alto: 70, aire: 14, ancho: Math.min(1160, pantalla - 32) };
}

type Curva = (t: number) => number;
const suave: Curva = (t) => t * t * (3 - 2 * t);
const acelera: Curva = (t) => t * t;
const frena: Curva = (t) => 1 - (1 - t) ** 3;

/** Valor en el momento `t` de una lista de [momento, valor, curva para llegar]. */
function pista(t: number, puntos: [number, number, Curva?][]) {
  let [t0, v0] = puntos[0]!;
  for (const [t1, v1, curva = suave] of puntos) {
    if (t <= t1) return t1 === t0 ? v1 : v0 + (v1 - v0) * curva((t - t0) / (t1 - t0));
    [t0, v0] = [t1, v1];
  }
  return v0;
}

function maximoSuave(a: number, b: number, k: number) {
  if (k <= 0) return Math.max(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.max(a, b) + (h * h * k) / 4;
}

/** Opacidad del menú: se aparta mientras su fondo se vacía y vuelve con la píldora. */
export function opacidadMenu(t: number) {
  return pista(t, [
    [0, 1],
    [0.14, 0],
    [0.8, 0],
    [0.95, 1],
  ]);
}

/** Qué tanto se ve el vidrio: entra despacio para que no aparezca de golpe. */
export const opacidadGota = (t: number) => suave(Math.min(1, t / 0.3));

export function trazoGota(t: number, m: Medidas) {
  const e = m.barra / 88;

  // Borde de abajo de la lámina: asoma, sostiene la gota y se recoge al soltarla.
  const techo = pista(t, [
    [0, -10],
    [0.3, 16 * e],
    [0.54, 12 * e],
    [0.68, -24, acelera],
  ]);
  const menisco = pista(t, [
    [0, 0],
    [0.28, 1100 * e],
    [0.45, 800 * e],
    [0.54, 70 * e, acelera],
    [0.62, 0],
  ]);
  const fondo = pista(t, [
    [0, -6],
    [0.46, 128 * e],
    [0.58, 142 * e, frena],
    [0.84, m.aire + m.alto - 3],
    [1, m.aire + m.alto],
  ]);
  const alto = pista(t, [
    [0, 30 * e],
    [0.46, 66 * e],
    [0.58, 72 * e],
    [0.74, m.alto - 12],
    [1, m.alto],
  ]);
  const ancho = pista(t, [
    [0, alto],
    [0.59, alto],
    [0.9, m.ancho + 10],
    [1, m.ancho],
  ]);
  const cola = pista(t, [
    [0, 1],
    [0.18, 1],
    [0.46, 2.3],
    [0.53, 2.2],
    [0.62, 1],
  ]);

  const r = alto / 2;
  const cy = fondo - r;
  const lados = ancho / 2 - r;
  const punta = cy - r * cola;
  // Dónde la cola toca el cuerpo para seguir su curva sin quiebre (coseno del
  // ángulo): ahí la cola, que crece al cuadrado, tiene la pendiente del círculo.
  const toque = (Math.sqrt(cola * cola + 8) - cola) / 2;
  const yToque = cy - r * toque;

  const medio = (y: number) => {
    const dy = y - cy;
    let gota = 0;
    if (cola > 1.001 && y < yToque) {
      const s = (y - punta) / (yToque - punta);
      if (s > 0) gota = lados + r * Math.sqrt(1 - toque * toque) * s * s;
    } else if (Math.abs(dy) <= r) {
      gota = lados + Math.sqrt(r * r - dy * dy);
    }
    const d = y - techo;
    let cuelga = d > 0 ? Math.max(0, menisco / d - 6) : 0;
    // Hacia abajo se cierra con la misma curva de la gota: el fondo queda redondo.
    if (dy > 0) cuelga *= Math.sqrt(Math.max(0, 1 - (dy / r) ** 2));
    return maximoSuave(cuelga, gota, Math.min(26 * e, 2 * cuelga, 2 * gota));
  };

  const partes: string[] = [];
  const W = m.pantalla;
  const cx = W / 2;

  // Alturas: cada pixel y medio, más las del círculo para que cierre redondo.
  const ys: number[] = [];
  const desde = Math.max(techo, -40);
  for (let y = desde + 0.4; y < fondo; y += 1.5) ys.push(y);
  for (let a = 0; a <= 12; a++) {
    const dy = r * Math.cos((a / 12) * (Math.PI / 2));
    ys.push(cy + dy, cy - dy);
  }
  ys.sort((a, b) => a - b);

  // La lámina va en el mismo trazo que la gota: así no hay unión que se note.
  const borde = cx + 2;
  let tramo: [number, number][] =
    techo > 0
      ? [
          [-80, borde],
          [techo, borde],
        ]
      : [];
  const cerrar = () => {
    if (tramo.length > 1) {
      const der = tramo.map(([y, w]) => `${(cx + w).toFixed(2)} ${y.toFixed(2)}`);
      const izq = tramo.map(([y, w]) => `${(cx - w).toFixed(2)} ${y.toFixed(2)}`).reverse();
      partes.push(`M${der.join("L")}L${izq.join("L")}Z`);
    }
    tramo = [];
  };
  for (const y of ys) {
    if (y < desde) continue;
    const w = Math.min(medio(y), borde);
    if (w > 0.3) tramo.push([y, w]);
    else cerrar();
  }
  cerrar();
  return partes.join("");
}
