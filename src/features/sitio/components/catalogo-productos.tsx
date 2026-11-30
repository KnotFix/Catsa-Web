import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { anclaDe, PRODUCTOS, type Categoria } from "../productos";

const CATEGORIAS: { nombre: Categoria; texto: string }[] = [
  {
    nombre: "Azúcares",
    texto: "Crudo, blanco, especial y refino, para el mercado nacional y de exportación.",
  },
  { nombre: "Alcoholes", texto: "Alcohol etílico neutro y anhidro, de nuestra propia destilería." },
  {
    nombre: "Miel",
    texto: "La miel final del proceso, para la alimentación de ganado y la producción de alcohol.",
  },
  { nombre: "Arroz", texto: "El cultivo que rotamos con la caña en nuestras fincas." },
];

/**
 * Catálogo completo de un vistazo: un índice de categorías arriba y, debajo,
 * una sección por categoría con sus productos en tarjetas. Cada tarjeta lleva
 * a la ficha técnica. Las secciones tienen el ancla de su categoría
 * (/productos#azucares), que es a donde apuntan los enlaces del pie.
 */
export function CatalogoProductos() {
  const grupos = CATEGORIAS.map((c) => ({
    ...c,
    ancla: anclaDe(c.nombre),
    productos: PRODUCTOS.filter((p) => p.categoria === c.nombre),
  })).filter((g) => g.productos.length > 0);

  return (
    <div className="catalogo">
      <nav className="cat-indice" aria-label="Categorías del catálogo">
        {grupos.map((g) => (
          <a key={g.ancla} href={`#${g.ancla}`}>
            {g.nombre} <span>{g.productos.length}</span>
          </a>
        ))}
      </nav>

      {grupos.map((g) => (
        <section key={g.ancla} id={g.ancla} className="cat-sec" aria-labelledby={`cat-${g.ancla}`}>
          <header className="cat-cabeza" data-reveal>
            <h2 id={`cat-${g.ancla}`}>{g.nombre}</h2>
            <p>{g.texto}</p>
          </header>
          <ul className="cat-grid">
            {g.productos.map((p) => {
              const destino = (p.ficha ? `/productos/${p.slug}` : "/contacto") as Route;
              return (
                <li key={p.slug} data-reveal>
                  <Link href={destino} className="pcard">
                    <span className="pcard-foto">
                      <Image
                        src={p.foto.src}
                        alt={p.foto.alt}
                        fill
                        sizes="(max-width: 600px) 100vw, (max-width: 1040px) 50vw, 380px"
                      />
                      {p.codigo && <span className="pcard-codigo">{p.codigo}</span>}
                    </span>
                    <span className="pcard-cuerpo">
                      <h3>{p.nombre}</h3>
                      <span className="pcard-texto">{p.descripcion}</span>
                      {p.certificaciones.length > 0 && (
                        <span className="pcard-sellos" aria-label="Certificaciones">
                          {p.certificaciones.map((c) => (
                            <span key={c}>{c}</span>
                          ))}
                        </span>
                      )}
                      <span className="pcard-ir">
                        {p.ficha ? "Ver ficha técnica" : "Solicitar información"} <span aria-hidden>→</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
