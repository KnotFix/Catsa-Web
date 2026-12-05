import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTOS } from "../productos";

/** Uno por línea principal: azúcar, alcohol y miel. */
const PRINCIPALES = ["azucar-refinado-nacional", "alcohol-etilico-neutro", "miel"].map((slug) => {
  const p = PRODUCTOS.find((x) => x.slug === slug)!;
  // El dato con que se reconoce el producto en su ficha técnica.
  return { ...p, dato: p.ficha?.destacados[0] };
});

/**
 * Los tres productos principales del inicio, en una fila que se curva como un
 * panorama: en escritorio llegan doblados hacia adentro y se enderezan al bajar;
 * la foto que se señala se ensancha. En el celular se deslizan de lado y se
 * doblan al acercarse a los bordes. Todo el movimiento es CSS ligado al scroll
 * (inicio.css): sin soporte o con movimiento reducido, quedan planas.
 */
export function ProductosInicio() {
  return (
    <ul className="pflex" aria-label="Productos principales">
      {PRINCIPALES.map((p, i) => (
        <li key={p.slug} className="pflex-item" data-lado={["izq", "centro", "der"][i]}>
          <Link className="pflex-card" href={`/productos#${p.slug}` as Route}>
            <span className="pflex-foto">
              <Image src={p.foto.src} alt={p.foto.alt} fill sizes="(max-width: 900px) 78vw, 520px" />
            </span>
            <span className="pflex-texto">
              <span className="pflex-meta">
                {p.categoria}
                {p.codigo && <span> · {p.codigo}</span>}
              </span>
              <span className="pflex-nombre">{p.nombre}</span>
              {p.dato && (
                <span className="pflex-dato">
                  <b>
                    {p.dato.valor}
                    {p.dato.unidad && ` ${p.dato.unidad}`}
                  </b>{" "}
                  {p.dato.texto.toLowerCase()}
                </span>
              )}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
