import Image from "next/image";
import Link from "next/link";
import { enlace, traductor, type Idioma } from "@/config/idioma";
import { altDe } from "../imagenes";
import { CATEGORIAS, productosEn } from "../productos-en";

/** Uno por línea principal: azúcar, alcohol y miel. */
const PRINCIPALES = ["azucar-refinado-nacional", "alcohol-etilico-neutro", "miel"];

/**
 * Los tres productos principales del inicio, en una fila que se curva como un
 * panorama: en escritorio llegan doblados hacia adentro y se enderezan al bajar;
 * la foto que se señala se ensancha. En el celular se deslizan de lado y se
 * doblan al acercarse a los bordes. Todo el movimiento es CSS ligado al scroll
 * (inicio.css): sin soporte o con movimiento reducido, quedan planas.
 */
export function ProductosInicio({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const todos = productosEn(idioma);
  const principales = PRINCIPALES.map((slug) => {
    const p = todos.find((x) => x.slug === slug)!;
    // El dato con que se reconoce el producto en su ficha técnica.
    return { ...p, dato: p.ficha?.destacados[0] };
  });
  return (
    <ul className="pflex" aria-label={t("Productos principales", "Main products")}>
      {principales.map((p, i) => (
        <li key={p.slug} className="pflex-item" data-lado={["izq", "centro", "der"][i]}>
          <Link className="pflex-card" href={enlace(`/productos#producto-${p.slug}`, idioma)}>
            <span className="pflex-foto">
              <Image
                src={p.foto.src}
                alt={altDe(p.foto, idioma)}
                fill
                sizes="(max-width: 900px) 78vw, 520px"
              />
            </span>
            <span className="pflex-texto">
              <span className="pflex-meta">
                {CATEGORIAS[p.categoria][idioma]}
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
