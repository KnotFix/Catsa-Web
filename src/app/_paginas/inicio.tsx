import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { CanaLateral } from "@/components/sitio/cana-lateral";
import { Cierre } from "@/components/sitio/cierre";
import { enlace, traductor, type Idioma, type Traductor } from "@/config/idioma";
import { Titular } from "@/components/sitio/titular";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import {
  espacioInicioCierre,
  espacioInicioGuanacastequidad,
  espacioInicioHero,
} from "@/features/contenido/espacios";
import { CargandoNoticias } from "@/features/noticias/components/lista-noticias";
import { NoticiasInicio } from "@/features/noticias/components/noticias-inicio";
import { EmpleoInicio } from "@/features/puestos/components/empleo-inicio";
import { CarruselFotos } from "@/features/sitio/components/carrusel-fotos";
import { PanelesAreas } from "@/features/sitio/components/paneles-areas";
import { Portada } from "@/features/sitio/components/portada";
import { ProductosInicio } from "@/features/sitio/components/productos-inicio";
import { fotos, sellos } from "@/features/sitio/imagenes";
import { metadatosPagina } from "@/features/contenido/ajustes";
import "@/app/(sitio)/inicio.css";

export async function metadatos(idioma: Idioma): Promise<Metadata> {
  return metadatosPagina("/", {}, idioma);
}

const puentes = (t: Traductor) => [
  {
    titulo: t("Puente al bienestar", "Bridge to well-being"),
    programa: t("Programa de Salud", "Health program"),
    texto: t(
      "Apoyamos iniciativas comunitarias de bienestar y salud de la población.",
      "We support community initiatives for people's health and well-being.",
    ),
    icono: (
      <path
        pathLength={1}
        d="M19.3 5.7a5 5 0 0 0-7.1 0l-.2.2-.2-.2a5 5 0 0 0-7.1 7.1L12 20l7.3-7.2a5 5 0 0 0 0-7.1z"
      />
    ),
  },
  {
    titulo: t("Puente al futuro", "Bridge to the future"),
    programa: t("Programa de Educación", "Education program"),
    texto: t(
      "Contribuimos a la formación de las nuevas generaciones guanacastecas.",
      "We help educate the new generations of Guanacaste.",
    ),
    icono: (
      <>
        <path pathLength={1} d="M3 9l9-4 9 4-9 4-9-4z" />
        <path pathLength={1} d="M7 11.5V16c0 1.1 2.2 2 5 2s5-.9 5-2v-4.5" />
      </>
    ),
  },
  {
    titulo: t("Puente de apoyo", "Bridge of support"),
    programa: t("Programa de Desarrollo Comunal", "Community development program"),
    texto: t(
      "Facilitamos proyectos de infraestructura, cultura y valores guanacastecos.",
      "We support infrastructure projects and Guanacaste's culture and values.",
    ),
    icono: (
      <>
        <circle pathLength={1} cx="9" cy="9" r="2.6" />
        <path pathLength={1} d="M3 19c0-2.8 2.7-5 6-5s6 2.2 6 5" />
        <path pathLength={1} d="M16 11a2.4 2.4 0 1 0 0-4.8" />
        <path pathLength={1} d="M17.5 19c0-1.9-.7-3.2-1.8-4.1 2.6.2 4.3 1.9 4.3 4.1" />
      </>
    ),
  },
  {
    titulo: t("Puentes de unión", "Bridges of unity"),
    programa: t("Reforestación y Voluntariado", "Reforestation and volunteering"),
    texto: t(
      "Perpetuamos los árboles en los linderos del río y comunidades cercanas.",
      "We keep trees growing along the river and in nearby communities.",
    ),
    icono: (
      <>
        <path pathLength={1} d="M12 21V9" />
        <path pathLength={1} d="M12 9C12 6 9.8 4 7 4c0 3 2.2 5 5 5z" />
        <path pathLength={1} d="M12 9c0-3 2.2-5 5-5 0 3-2.2 5-5 5z" />
      </>
    ),
  },
];

/**
 * Inicio, según el boceto aprobado. La portada, la guanacastequidad y el cierre
 * son espacios editables del panel. El boceto traía un testimonio de colaborador con
 * nombre inventado: en su lugar van las últimas noticias, hasta que CATSA
 * entregue un testimonio real.
 */
export function PaginaInicio({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="pg-inicio">
      <section className="hero">
        <ConEspacio idioma={idioma} espacio={espacioInicioHero}>
          {(datos) => <Portada {...datos} idioma={idioma} />}
        </ConEspacio>
      </section>

      <section className="certsec">
        <div className="head" data-reveal>
          <p className="lab">{t("Nuestras certificaciones", "Our certifications")}</p>
          <Link href={enlace("/como-trabajamos#certificaciones", idioma)} className="area-toque">
            {t("Ver todas las certificaciones →", "See all certifications →")}
          </Link>
        </div>
        {/* Cinta a todo lo ancho. Cuatro vueltas para que no tenga corte ni en pantallas
            muy anchas; solo la primera se anuncia. */}
        <div className="marquee">
          <div className="track">
            {[0, 1, 2, 3].flatMap((vuelta) =>
              sellos(t).map((s) => (
                <Link
                  key={`${s.clave}-${vuelta}`}
                  href={enlace(`/como-trabajamos#${s.clave}`, idioma)}
                  className="sello"
                  aria-hidden={vuelta > 0 || undefined}
                  tabIndex={vuelta > 0 ? -1 : undefined}
                >
                  <span className="sello-logo">
                    <Image
                      src={s.src}
                      alt=""
                      width={s.ancho}
                      height={s.alto}
                      sizes={`${Math.ceil((56 * s.ancho) / s.alto)}px`}
                    />
                  </span>
                  <span className="sello-txt">
                    <span className="sello-nombre">{s.nombre}</span>
                    <span className="sello-tema">{s.tema}</span>
                  </span>
                </Link>
              )),
            )}
          </div>
        </div>
      </section>

      <section className="areas-inicio">
        <div data-reveal className="mb-8">
          <p className="lead-lab">{t("Nuestras áreas", "Our areas")}</p>
          <h2 className="h2 max-w-[24ch]">
            {t("Cuatro áreas, un mismo compromiso con la caña.", "Four areas, one commitment to sugarcane.")}
          </h2>
        </div>
        <div data-reveal>
          <PanelesAreas idioma={idioma} />
        </div>
      </section>

      <section className="showcase">
        <CanaLateral lado="izq" />
        <CanaLateral lado="der" />
        {/* Las mismas matas, tenues, detrás de la fila de productos. */}
        <CanaLateral lado="der" className="cana-fondo cana-fondo-1" />
        <CanaLateral lado="izq" className="cana-fondo cana-fondo-2" />
        <div className="wrap sc-head" data-reveal>
          <div>
            <p className="lead-lab">{t("Lo que cultivamos en Guanacaste", "What we grow in Guanacaste")}</p>
            <Titular
              className="h2"
              texto={t("Azúcar, alcohol y miel de caña.", "Sugar, alcohol and cane molasses.")}
            />
          </div>
          <Link
            href={enlace("/productos", idioma)}
            className="area-toque text-[1.0625rem] font-bold text-catsa-green"
          >
            {t("Ver todo el catálogo →", "See the full catalog →")}
          </Link>
        </div>
        <ProductosInicio idioma={idioma} />
      </section>

      <ConEspacio idioma={idioma} espacio={espacioInicioGuanacastequidad}>
        {({ antetitulo, titulo, texto, foto }) => {
          // Carrusel con escenas de la celebración de la Anexión; si el panel
          // tiene foto, va primero.
          const escenas = [
            fotos.baile,
            fotos.comida,
            fotos.fiesta,
            fotos.tope,
            fotos.tradicion,
            fotos.rancho,
          ];
          const lista = foto
            ? [
                {
                  src: foto.url,
                  alt: foto.alt,
                  altEn: "Life at CATSA, in Guanacaste",
                  ancho: foto.ancho,
                  alto: foto.alto,
                },
                ...escenas,
              ]
            : escenas;
          return (
            // El texto arriba, en dos columnas, y el carrusel a todo el ancho debajo.
            <section className="gq-sec">
              <div className="gq-cabeza" data-reveal>
                <div>
                  <p className="lead-lab">{antetitulo}</p>
                  <Titular className="h2" texto={titulo} />
                </div>
                <div>
                  <p className="gq-texto">{texto}</p>
                  <Link
                    href={enlace("/sobre-nosotros", idioma)}
                    className="area-toque text-[1.0625rem] font-bold text-catsa-green"
                  >
                    {t("Conozca nuestra historia →", "Discover our history →")}
                  </Link>
                </div>
              </div>
              <div data-reveal="foto">
                <CarruselFotos
                  fotos={lista}
                  etiqueta={t(
                    "Fotos de la celebración de la Anexión en CATSA",
                    "Photos of the Annexation Day celebration at CATSA",
                  )}
                  idioma={idioma}
                />
              </div>
            </section>
          );
        }}
      </ConEspacio>

      {/* Empleo aparte de la historia: cada bloque dice una sola cosa. */}
      <section className="empleo">
        <EmpleoInicio idioma={idioma} />
      </section>

      <section className="rse-inicio">
        <div className="wrap">
          <div data-reveal>
            <p className="lead-lab">
              {t("Responsabilidad social empresarial", "Corporate social responsibility")}
            </p>
            <Titular
              className="h2"
              texto={t(
                "Cuatro puentes hacia las comunidades de Guanacaste.",
                "Four bridges to the communities of Guanacaste.",
              )}
            />
          </div>
          <div className="rgrid" data-reveal>
            {puentes(t).map((p, i) => (
              <div key={p.titulo} className="rcol" style={{ "--i": i } as React.CSSProperties}>
                <svg
                  className="rcol-fondo"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={0.9}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  {p.icono}
                </svg>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.titulo}</h3>
                <p className="tag">{p.programa}</p>
                <p>{p.texto}</p>
              </div>
            ))}
          </div>
          <div data-reveal>
            <Link className="btn btn-claro mt-9" href={enlace("/rse", idioma)}>
              {t("Ver programas completos →", "See our programs →")}
            </Link>
          </div>
        </div>
      </section>

      {/* Las noticias se publican solo en español. Sin noticias publicadas, la sección no aparece. */}
      {idioma === "es" && (
        <Suspense fallback={<CargandoNoticiasInicio />}>
          <NoticiasInicio />
        </Suspense>
      )}

      <ConEspacio idioma={idioma} espacio={espacioInicioCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{
              titulo: t("Solicitar información", "Request information"),
              href: enlace("/contacto", idioma),
            }}
            secundario={{ titulo: t("Ver catálogo", "See the catalog"), href: enlace("/productos", idioma) }}
          />
        )}
      </ConEspacio>
    </div>
  );
}

function CargandoNoticiasInicio() {
  return (
    <section className="noticias-inicio">
      <div className="wrap">
        <CargandoNoticias />
      </div>
    </section>
  );
}
