import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { enlace, traductor, type Idioma } from "@/config/idioma";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import { espacioContactoEncabezado, espacioContactoCierre } from "@/features/contenido/espacios";
import { Titular } from "@/components/sitio/titular";
import { correos as correosPorTema, sedes as sedesDe, sitio } from "@/config/sitio";
import { horarioEn, metadatosPagina, obtenerAjustes } from "@/features/contenido/ajustes";
import { MapaDiferido } from "@/features/sitio/components/mapa-diferido";
import "@/app/(sitio)/contacto/estilos.css";
import { PestanaNueva } from "@/components/shared/pestana-nueva";

export async function metadatos(idioma: Idioma): Promise<Metadata> {
  const t = traductor(idioma);
  return metadatosPagina(
    "/contacto",
    {
      title: t("Contáctenos", "Contact us"),
      description: t(
        "Escríbanos para consultas comerciales, de calidad o institucionales. Planta en Guardia de Liberia, Guanacaste, y oficinas en San José.",
        "Write to us with sales, quality or corporate inquiries. Plant in Guardia, Liberia, Guanacaste, and offices in San José, Costa Rica.",
      ),
    },
    idioma,
  );
}

const telefono = (t: string) => `tel:${t.replace(/[^\d+]/g, "")}`;
const googleMaps = (lugar: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`;
const waze = (lugar: string) => `https://waze.com/ul?q=${encodeURIComponent(lugar)}&navigate=yes`;
/** Mapa incrustado de la planta. Sin clave de API: la búsqueda pública de Google Maps. */
const mapaPlanta = (lugar: string, idioma: Idioma) =>
  `https://www.google.com/maps?q=${encodeURIComponent(lugar)}&hl=${idioma}&output=embed`;

// Correo, WhatsApp y horario salen de Ajustes del sitio, la misma fuente del
// pie; los correos por tema y las dos sedes son fijos. El formulario con envío de correo espera la
// decisión de CATSA (pendiente 3).
export async function PaginaContacto({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const correos = correosPorTema(t);
  const sedes = sedesDe(t);
  const ajustes = await obtenerAjustes();
  const horario = horarioEn(ajustes, idioma);
  // El correo de Ajustes se muestra aparte solo si no es uno de los de tema.
  const otroCorreo = correos.some((c) => c.correo === ajustes.correo) ? "" : ajustes.correo;

  return (
    <div className="pg-contacto">
      <ConEspacio idioma={idioma} espacio={espacioContactoEncabezado}>
        {(datos) => (
          <CabeceraPagina
            {...datos}
            icono={
              <>
                <path pathLength={1} d="M3 6h18v12H3z" />
                <path pathLength={1} d="M3 7l9 6 9-6" />
              </>
            }
          />
        )}
      </ConEspacio>

      <section className="band">
        <div className="wrap cx-grid">
          <div className="cx-card" data-reveal>
            <Titular texto={t("Escríbanos", "Write to us")} />
            <p>
              {t(
                "Cuéntenos qué necesita: información de productos, certificados, cotizaciones o cualquier consulta institucional. Le respondemos en horario de oficina.",
                "Tell us what you need: product information, certificates, quotes or any corporate inquiry. We reply during office hours.",
              )}
            </p>
            {ajustes.correo || ajustes.whatsapp ? (
              <div className="acciones">
                {ajustes.correo && (
                  <a className="btn btn-primary" href={`mailto:${ajustes.correo}`}>
                    {t("Escribir un correo", "Send an email")}
                  </a>
                )}
                {ajustes.whatsapp && (
                  <a
                    className="btn btn-line"
                    href={`https://wa.me/${ajustes.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("Escribir por WhatsApp", "Message us on WhatsApp")}
                    <PestanaNueva idioma={idioma} />
                  </a>
                )}
              </div>
            ) : (
              // Sin correo ni WhatsApp en Ajustes, los teléfonos de las sedes que
              // publica catsa.net: la página nunca queda sin una forma de contacto.
              <div className="acciones">
                {sedes.map((s, i) => (
                  <a
                    key={s.nombre}
                    className={i === 0 ? "btn btn-primary" : "btn btn-line"}
                    href={telefono(s.telefono)}
                  >
                    {i === 0
                      ? t("Llamar a la planta", "Call the plant")
                      : t("Llamar a las oficinas", "Call the offices")}{" "}
                    <span className="punto">·</span> <span className="whitespace-nowrap">{s.telefono}</span>
                  </a>
                ))}
              </div>
            )}
            <a className="mapa area-toque" href={sitio.sugerencias} target="_blank" rel="noopener noreferrer">
              {t("Buzón de sugerencias o quejas", "Suggestions and complaints (in Spanish)")}{" "}
              <span className="arw">→</span>
              <PestanaNueva idioma={idioma} />
            </a>
          </div>

          <div className="cx-info" data-reveal>
            <Titular texto={t("Información de contacto", "Contact information")} />
            {ajustes.telefono && (
              <div className="info-item">
                <div className="lbl">{t("Teléfono", "Phone")}</div>
                <a className="val area-toque" href={telefono(ajustes.telefono)}>
                  {ajustes.telefono}
                </a>
              </div>
            )}
            {correos.map((c) => (
              <div key={c.correo} className="info-item">
                <div className="lbl">{c.tema}</div>
                <a className="val area-toque break-all" href={`mailto:${c.correo}`}>
                  {c.correo}
                </a>
              </div>
            ))}
            {otroCorreo && (
              <div className="info-item">
                <div className="lbl">{t("Correo", "Email")}</div>
                <a className="val area-toque break-all" href={`mailto:${otroCorreo}`}>
                  {otroCorreo}
                </a>
              </div>
            )}
            {horario && (
              <div className="info-item">
                <div className="lbl">{t("Horario", "Hours")}</div>
                <div className="val">{horario}</div>
              </div>
            )}
            {ajustes.direccion && (
              <div className="info-item">
                <div className="lbl">{t("Dirección", "Address")}</div>
                <div className="val">{ajustes.direccion}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sedes-sec">
        <div className="wrap">
          <div data-reveal>
            <p className="lead-lab">{t("Dónde estamos", "Where we are")}</p>
            <Titular texto={t("Nuestras sedes", "Our locations")} />
          </div>
          <div className="sedes">
            {sedes.map((s) => (
              <article key={s.nombre} className="sede" data-reveal>
                <h3>{s.nombre}</h3>
                <p>{s.direccion}</p>
                <p className="apdo">{s.apartado}</p>
                <a className="tel area-toque" href={telefono(s.telefono)}>
                  {s.telefono}
                </a>
                <div className="como-llegar">
                  <span>{t("Cómo llegar:", "Directions:")}</span>
                  <a
                    className="mapa area-toque"
                    href={googleMaps(s.mapa)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Maps <span className="arw">→</span>
                    <PestanaNueva idioma={idioma} />
                  </a>
                  <a
                    className="mapa area-toque"
                    href={waze(s.mapa)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Waze <span className="arw">→</span>
                    <PestanaNueva idioma={idioma} />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <MapaDiferido
            className="mapa-planta"
            src={mapaPlanta(sedes[0].mapa, idioma)}
            titulo={`${t("Mapa", "Map")}: ${sedes[0].mapa}`}
          />
        </div>
      </section>

      <ConEspacio idioma={idioma} espacio={espacioContactoCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{
              titulo: t("Ver puestos disponibles", "See job openings (in Spanish)"),
              href: enlace("/puestos", idioma),
            }}
            secundario={{
              titulo: t("Conozca CATSA", "Discover CATSA"),
              href: enlace("/sobre-nosotros", idioma),
            }}
          />
        )}
      </ConEspacio>
    </div>
  );
}
