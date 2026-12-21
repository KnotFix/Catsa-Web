import Link from "next/link";
import { traductor, type Idioma } from "@/config/idioma";
import { certificacionesSitio, pieSitio, sitio } from "@/config/sitio";
import { Canas } from "@/components/sitio/pradera/canas";
import { LogoCatsa } from "@/components/sitio/logo-catsa";
import { horarioEn, obtenerAjustes } from "@/features/contenido/ajustes";
import { PestanaNueva } from "@/components/shared/pestana-nueva";

// Íconos de línea al estilo de lucide, que ya no trae marcas.
const REDES = [
  {
    clave: "facebook",
    nombre: "Facebook",
    icono: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
  {
    clave: "linkedin",
    nombre: "LinkedIn",
    icono: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    clave: "instagram",
    nombre: "Instagram",
    icono: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </>
    ),
  },
  {
    clave: "youtube",
    nombre: "YouTube",
    icono: (
      <>
        <path d="M2.5 17a24 24 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24 24 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <path d="m10 15 5-3-5-3z" />
      </>
    ),
  },
] as const;

// Estructura del boceto. Contacto y redes salen de Ajustes del sitio
// (Administración); lo vacío no se muestra.
export async function PieSitio({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const ajustes = await obtenerAjustes();
  const horario = horarioEn(ajustes, idioma);
  const redes = REDES.filter((r) => ajustes[r.clave]);

  return (
    <footer className="pie-sitio">
      <Canas />
      <div className="wrap">
        <div className="fgrid">
          <div>
            <LogoCatsa tono="blanco" alto={72} className="flogo" />
            <p>
              {sitio.nombreLegal}
              <br />
              {ajustes.direccion || sitio.ubicacion}
            </p>
            {(ajustes.telefono || ajustes.whatsapp || ajustes.correo || horario) && (
              <ul className="mt-3">
                {ajustes.telefono && (
                  <li>
                    <a href={`tel:${ajustes.telefono.replace(/[^\d+]/g, "")}`}>Tel. {ajustes.telefono}</a>
                  </li>
                )}
                {ajustes.whatsapp && (
                  <li>
                    <a href={`https://wa.me/${ajustes.whatsapp}`} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                      <PestanaNueva idioma={idioma} />
                    </a>
                  </li>
                )}
                {ajustes.correo && (
                  <li>
                    <a href={`mailto:${ajustes.correo}`} className="break-all">
                      {ajustes.correo}
                    </a>
                  </li>
                )}
                {horario && <li className="leading-snug opacity-80">{horario}</li>}
              </ul>
            )}
          </div>
          {pieSitio(idioma).map((columna) => (
            <div key={columna.titulo}>
              <h2>{columna.titulo}</h2>
              <ul>
                {columna.enlaces.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href}>{e.titulo}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="fbottom">
          <span>
            © {sitio.nombreLegal} {t("Todos los derechos reservados.", "All rights reserved.")}
          </span>
          {redes.length > 0 ? (
            <span className="fredes">
              {redes.map((r) => (
                <a
                  key={r.clave}
                  href={ajustes[r.clave]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(
                    `${r.nombre} de CATSA (abre en una pestaña nueva)`,
                    `CATSA on ${r.nombre} (opens in a new tab)`,
                  )}
                  title={r.nombre}
                >
                  <svg viewBox="0 0 24 24" aria-hidden>
                    {r.icono}
                  </svg>
                </a>
              ))}
            </span>
          ) : (
            <span>{certificacionesSitio(t)}</span>
          )}
        </div>
      </div>
    </footer>
  );
}
