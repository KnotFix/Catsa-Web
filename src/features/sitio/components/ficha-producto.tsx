import Link from "next/link";
import type { Organoleptica, Producto } from "../productos";
import { TablaEspecificaciones } from "./tabla-especificaciones";

const ICONOS: Record<Organoleptica["nombre"], React.ReactNode> = {
  Color: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  Olor: <path d="M12 3c2 4 5 5 5 9a5 5 0 0 1-10 0c0-4 3-5 5-9z" />,
  Sabor: <path d="M4 4h16M9 4v9a3 3 0 0 0 6 0V4M12 16v4" />,
  Textura: (
    <>
      <circle cx="7" cy="8" r="1.6" />
      <circle cx="13" cy="6" r="1.6" />
      <circle cx="17" cy="11" r="1.6" />
      <circle cx="9" cy="14" r="1.6" />
      <circle cx="15" cy="17" r="1.6" />
    </>
  ),
  Apariencia: (
    <>
      <path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.6" />
    </>
  ),
};

/**
 * Cuerpo de la ficha técnica de un producto, tal como se ve en el panel lateral
 * de /productos (<PanelFichas>). El encabezado (nombre, categoría, código) lo
 * pone el panel, porque es el título del diálogo.
 */
export function FichaProducto({ producto }: { producto: Producto }) {
  const { ficha } = producto;
  if (!ficha) return null;

  return (
    <>
      <div className="fp-destacados">
        {ficha.destacados.map((d) => (
          <div key={d.texto} className="fp-dato">
            <div className="fp-valor">
              {d.valor}
              {d.unidad && <small>{d.unidad}</small>}
            </div>
            <div className="fp-pie">{d.texto}</div>
          </div>
        ))}
      </div>

      <section className="fp-sec" aria-labelledby={`${producto.slug}-org`}>
        <h3 id={`${producto.slug}-org`}>Propiedades organolépticas</h3>
        <dl className="fp-org">
          {ficha.organolepticas.map((o) => (
            <div key={o.nombre}>
              <dt>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {ICONOS[o.nombre]}
                </svg>
                {o.nombre}
              </dt>
              <dd>{o.valor}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="fp-sec" aria-labelledby={`${producto.slug}-esp`}>
        <h3 id={`${producto.slug}-esp`}>Parámetros de calidad</h3>
        {ficha.tablas.map((t) => (
          <div key={t.titulo} className="fp-tabla">
            {ficha.tablas.length > 1 && <h4>{t.titulo}</h4>}
            {t.frecuencia && <p className="fp-frec">Frecuencia de análisis: {t.frecuencia.toLowerCase()}.</p>}
            <TablaEspecificaciones filas={t.filas} />
          </div>
        ))}
        {ficha.notas && (
          <dl className="fp-notas">
            {ficha.notas.map((n) => (
              <div key={n.titulo}>
                <dt>{n.titulo}</dt>
                <dd>{n.texto}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section className="fp-sec" aria-labelledby={`${producto.slug}-pres`}>
        <h3 id={`${producto.slug}-pres`}>{ficha.granel ? "Despacho a granel" : "Presentación"}</h3>
        <ul className="fp-lista">
          {ficha.presentacion.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
        {ficha.granel && (
          <div className="fp-tanques">
            <div className="fp-tanque total">
              <div className="fp-valor">
                {ficha.granel.almacenamientoTotal}
                <small>M L</small>
              </div>
              <div className="fp-pie">Capacidad total de almacenamiento de alcohol</div>
            </div>
            {ficha.granel.tanques.map((t) => (
              <div key={t.nombre} className="fp-tanque">
                <div className="fp-valor">
                  {t.millones}
                  <small>M L</small>
                </div>
                <div className="fp-pie">{t.nombre}</div>
              </div>
            ))}
            <div className="fp-tanque">
              <div className="fp-valor">{ficha.granel.cisterna}</div>
              <div className="fp-pie">Capacidad por cisterna</div>
            </div>
          </div>
        )}
      </section>

      <div className="fp-cierre">
        <p>¿Necesita {producto.nombre} para su industria? Solicite una cotización o la ficha en PDF.</p>
        <div className="fp-btns">
          <Link className="btn btn-primary" href="/contacto">
            Solicitar cotización
          </Link>
          <Link className="btn btn-line" href="/contacto">
            Solicitar la ficha en PDF
          </Link>
        </div>
      </div>
    </>
  );
}
