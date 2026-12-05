import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

type Enlace = { texto: string; href: Route | `mailto:${string}` };

/**
 * Lo que se ve en el sitio cuando una lista no tiene nada que mostrar (o no se
 * pudo cargar): título, una línea que dice qué hacer y adónde ir, entre una
 * línea gruesa arriba y una fina abajo, como las filas de "Trabaje con
 * nosotros". Sin recuadro punteado.
 */
export function SinContenido({
  titulo,
  texto,
  enlaces = [],
}: {
  titulo: string;
  texto: ReactNode;
  enlaces?: Enlace[];
}) {
  return (
    <div className="sin-contenido" role="status">
      <p className="sc-titulo">{titulo}</p>
      <div>
        <p className="sc-texto">{texto}</p>
        {enlaces.length > 0 && (
          <ul className="sc-enlaces">
            {enlaces.map((e) => (
              <li key={e.href}>
                {e.href.startsWith("mailto:") ? (
                  <a href={e.href}>
                    {e.texto} <span aria-hidden>→</span>
                  </a>
                ) : (
                  <Link href={e.href as Route}>
                    {e.texto} <span aria-hidden>→</span>
                  </Link>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
