import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { enlace, traductor, type Idioma, type Traductor } from "@/config/idioma";
import { altDe } from "../imagenes";
import { anclaDe, type Categoria } from "../productos";
import { CATEGORIAS, productosEn } from "../productos-en";
import { FichaProducto } from "./ficha-producto";
import { PanelFichas } from "./panel-fichas";

const secciones = (t: Traductor): { nombre: Categoria; texto: string }[] => [
  {
    nombre: "Azúcares",
    texto: t(
      "Crudo, blanco, especial y refino, para el mercado nacional y de exportación.",
      "Raw, white, special and refined, for the domestic and export markets.",
    ),
  },
  {
    nombre: "Alcoholes",
    texto: t(
      "Alcohol etílico neutro y anhidro, de nuestra propia destilería.",
      "Neutral and anhydrous ethyl alcohol, from our own distillery.",
    ),
  },
  {
    nombre: "Miel",
    texto: t(
      "La miel final del proceso, para la alimentación de ganado y la producción de alcohol.",
      "The final molasses of the process, for cattle feed and alcohol production.",
    ),
  },
];

/**
 * Catálogo completo de un vistazo: una sección por categoría con sus productos en tarjetas. La tarjeta es solo
 * la foto y el nombre; código, descripción y certificaciones están en la ficha. Cada tarjeta abre
 * su ficha técnica en un panel lateral (<PanelFichas>), sin salir del catálogo.
 * Las secciones tienen el ancla de su categoría (/productos#azucares), a donde
 * apuntan los enlaces del pie, y cada tarjeta la de su producto
 * (/productos#producto-miel), a donde lleva el inicio. Llevan prefijo porque la
 * categoría Miel y su producto se llaman igual.
 */
export function CatalogoProductos({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const productos = productosEn(idioma);
  const grupos = secciones(t)
    .map((c) => ({
      ...c,
      titulo: CATEGORIAS[c.nombre][idioma],
      ancla: anclaDe(c.nombre),
      productos: productos.filter((p) => p.categoria === c.nombre),
    }))
    .filter((g) => g.productos.length > 0);

  const fichas = productos
    .filter((p) => p.ficha)
    .map((p) => ({
      slug: p.slug,
      nombre: p.nombre,
      categoria: CATEGORIAS[p.categoria][idioma],
      codigo: p.codigo,
      otrosNombres: p.otrosNombres,
      descripcion: p.descripcion,
      certificaciones: p.certificaciones,
      contenido: <FichaProducto producto={p} idioma={idioma} />,
    }));

  return (
    <PanelFichas fichas={fichas} idioma={idioma}>
      <div className="catalogo">
        {grupos.map((g) => (
          <section key={g.ancla} id={g.ancla} className="cat-sec" aria-labelledby={`cat-${g.ancla}`}>
            <header className="cat-cabeza" data-reveal>
              <h2 id={`cat-${g.ancla}`}>{g.titulo}</h2>
              <p>{g.texto}</p>
            </header>
            <ul className="cat-grid">
              {g.productos.map((p) => {
                const destino = enlace(
                  (p.ficha ? `/productos?ficha=${p.slug}` : "/contacto") as Route,
                  idioma,
                );
                return (
                  <li key={p.slug} id={`producto-${p.slug}`} data-reveal>
                    <Link
                      href={destino}
                      className="pcard"
                      data-ficha={p.ficha ? p.slug : undefined}
                      scroll={false}
                    >
                      <span className="pcard-foto">
                        <Image
                          src={p.foto.src}
                          alt={altDe(p.foto, idioma)}
                          fill
                          sizes="(max-width: 600px) 100vw, (max-width: 1040px) 50vw, 380px"
                        />
                      </span>
                      <span className="pcard-cuerpo">
                        <h3>{p.nombre}</h3>
                        <span className="sr-only">
                          {p.ficha
                            ? t("Ver ficha técnica", "See data sheet")
                            : t("Solicitar información", "Request information")}
                        </span>
                        <span className="pcard-ir" aria-hidden>
                          →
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
    </PanelFichas>
  );
}
