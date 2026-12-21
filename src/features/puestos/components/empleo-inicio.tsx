import Link from "next/link";
import { traductor, type Idioma } from "@/config/idioma";
import { beneficios } from "../beneficios";

/**
 * t("Trabaje con nosotros", "Work with us") del inicio: una invitación a formar parte del equipo
 * con los beneficios de trabajar en CATSA. No lista puestos ni consulta la API:
 * los puestos abiertos se ven en /puestos.
 */
export function EmpleoInicio({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="empleo-bloque">
      <div className="empleo-texto" data-reveal>
        <p className="lead-lab">{t("Trabaje con nosotros", "Work with us")}</p>
        <h2 className="empleo-titulo">{t("Forme parte del equipo CATSA.", "Join the CATSA team.")}</h2>
        <p className="empleo-intro">
          {t(
            "Del campo a la fábrica, del taller a las oficinas: cada zafra la hace posible un equipo de guanacastecos. Si quiere crecer con nosotros, conozca los puestos disponibles y lo que ofrecemos a quienes trabajan en CATSA.",
            "From the field to the factory, from the workshop to the offices: a team from Guanacaste makes every harvest possible. If you want to grow with us, take a look at our job openings and what we offer the people who work at CATSA.",
          )}
        </p>
        <Link href="/puestos" className="btn btn-primary">
          {t("Ver puestos disponibles →", "See job openings (in Spanish) →")}
        </Link>
      </div>
      <ul
        className="empleo-beneficios"
        aria-label={t("Beneficios de trabajar en CATSA", "Benefits of working at CATSA")}
      >
        {beneficios(t).map(({ titulo, texto, icono: Icono }) => (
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
