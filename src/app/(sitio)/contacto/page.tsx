import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import { espacioContactoEncabezado, espacioContactoCierre } from "@/features/contenido/espacios";
import { Titular } from "@/components/sitio/titular";
import { correos, sedes, sitio } from "@/config/sitio";
import { metadatosPagina, obtenerAjustes } from "@/features/contenido/ajustes";
import { MapaDiferido } from "@/features/sitio/components/mapa-diferido";
import "./estilos.css";
import { PestanaNueva } from "@/components/shared/pestana-nueva";

export async function generateMetadata(): Promise<Metadata> {
  return metadatosPagina("/contacto", {
    title: "Contáctenos",
    description:
      "Escríbanos para consultas comerciales, de calidad o institucionales. Planta en Guardia de Liberia, Guanacaste, y oficinas en San José.",
  });
}

const telefono = (t: string) => `tel:${t.replace(/[^\d+]/g, "")}`;
const googleMaps = (lugar: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lugar)}`;
const waze = (lugar: string) => `https://waze.com/ul?q=${encodeURIComponent(lugar)}&navigate=yes`;
/** Mapa incrustado de la planta. Sin clave de API: la búsqueda pública de Google Maps. */
const mapaPlanta = `https://www.google.com/maps?q=${encodeURIComponent(sedes[0].mapa)}&output=embed`;

// Correo, WhatsApp y horario salen de Ajustes del sitio, la misma fuente del
// pie; los correos por tema y las dos sedes son fijos. El formulario con envío de correo espera la
// decisión de CATSA (pendiente 3).
export default async function ContactoPage() {
  const ajustes = await obtenerAjustes();
  // El correo de Ajustes se muestra aparte solo si no es uno de los de tema.
  const otroCorreo = correos.some((c) => c.correo === ajustes.correo) ? "" : ajustes.correo;

  return (
    <div className="pg-contacto">
      <ConEspacio espacio={espacioContactoEncabezado}>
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
            <Titular texto="Escríbanos" />
            <p>
              Cuéntenos qué necesita: información de productos, certificados, cotizaciones o cualquier
              consulta institucional. Le respondemos en horario de oficina.
            </p>
            {ajustes.correo || ajustes.whatsapp ? (
              <div className="acciones">
                {ajustes.correo && (
                  <a className="btn btn-primary" href={`mailto:${ajustes.correo}`}>
                    Escribir un correo
                  </a>
                )}
                {ajustes.whatsapp && (
                  <a
                    className="btn btn-line"
                    href={`https://wa.me/${ajustes.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Escribir por WhatsApp
                    <PestanaNueva />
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
                    {i === 0 ? "Llamar a la planta" : "Llamar a las oficinas"} ·{" "}
                    <span className="whitespace-nowrap">{s.telefono}</span>
                  </a>
                ))}
              </div>
            )}
            <a className="mapa mt-7" href={sitio.sugerencias} target="_blank" rel="noopener noreferrer">
              Buzón de sugerencias o quejas <span className="arw">→</span>
              <PestanaNueva />
            </a>
          </div>

          <div className="cx-info" data-reveal>
            <Titular texto="Información de contacto" />
            {ajustes.telefono && (
              <div className="info-item">
                <div className="lbl">Teléfono</div>
                <a className="val" href={telefono(ajustes.telefono)}>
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
                <div className="lbl">Correo</div>
                <a className="val area-toque break-all" href={`mailto:${otroCorreo}`}>
                  {otroCorreo}
                </a>
              </div>
            )}
            {ajustes.horario && (
              <div className="info-item">
                <div className="lbl">Horario</div>
                <div className="val">{ajustes.horario}</div>
              </div>
            )}
            {ajustes.direccion && (
              <div className="info-item">
                <div className="lbl">Dirección</div>
                <div className="val">{ajustes.direccion}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="sedes-sec">
        <div className="wrap">
          <div data-reveal>
            <p className="lead-lab">Dónde estamos</p>
            <Titular texto="Nuestras sedes" />
          </div>
          <div className="sedes">
            {sedes.map((s) => (
              <article key={s.nombre} className="sede" data-reveal>
                <h3>{s.nombre}</h3>
                <p>{s.direccion}</p>
                <p className="apdo">{s.apartado}</p>
                <a className="tel" href={telefono(s.telefono)}>
                  {s.telefono}
                </a>
                <div className="como-llegar">
                  <span>Cómo llegar:</span>
                  <a className="mapa" href={googleMaps(s.mapa)} target="_blank" rel="noopener noreferrer">
                    Google Maps <span className="arw">→</span>
                    <PestanaNueva />
                  </a>
                  <a className="mapa" href={waze(s.mapa)} target="_blank" rel="noopener noreferrer">
                    Waze <span className="arw">→</span>
                    <PestanaNueva />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <MapaDiferido className="mapa-planta" src={mapaPlanta} titulo={`Mapa: ${sedes[0].mapa}`} />
        </div>
      </section>

      <ConEspacio espacio={espacioContactoCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{ titulo: "Ver puestos disponibles", href: "/puestos" }}
            secundario={{ titulo: "Conozca CATSA", href: "/sobre-nosotros" }}
          />
        )}
      </ConEspacio>
    </div>
  );
}
