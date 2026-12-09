import Link from "next/link";
import { BENEFICIOS } from "../beneficios";

/**
 * "Trabaje con nosotros" del inicio: una invitación a formar parte del equipo
 * con los beneficios de trabajar en CATSA. No lista puestos ni consulta la API:
 * los puestos abiertos se ven en /puestos.
 */
export function EmpleoInicio() {
  return (
    <div className="empleo-bloque">
      <div className="empleo-texto" data-reveal>
        <p className="lead-lab">Trabaje con nosotros</p>
        <h2 className="empleo-titulo">Forme parte del equipo CATSA.</h2>
        <p className="empleo-intro">
          Del campo a la fábrica, del taller a las oficinas: cada zafra la hace posible un equipo de
          guanacastecos. Si quiere crecer con nosotros, conozca los puestos disponibles y lo que ofrecemos a
          quienes trabajan en CATSA.
        </p>
        <Link href="/puestos" className="btn btn-primary">
          Ver puestos disponibles →
        </Link>
      </div>
      <ul className="empleo-beneficios" aria-label="Beneficios de trabajar en CATSA">
        {BENEFICIOS.map(({ titulo, texto, icono: Icono }) => (
          <li key={titulo} data-reveal>
            <span className="eb-icono" aria-hidden>
              <Icono className="size-5" strokeWidth={1.7} />
            </span>
            <span className="eb-titulo">{titulo}</span>
            <span className="eb-texto">{texto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
