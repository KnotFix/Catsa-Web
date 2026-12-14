import type { Metadata, Route } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { CanaLateral } from "@/components/sitio/cana-lateral";
import { Cierre } from "@/components/sitio/cierre";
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
import "./inicio.css";

export async function generateMetadata(): Promise<Metadata> {
  return metadatosPagina("/");
}

const PUENTES = [
  {
    titulo: "Puente al bienestar",
    programa: "Programa de Salud",
    texto: "Apoyamos iniciativas comunitarias de bienestar y salud de la población.",
    icono: (
      <path
        pathLength={1}
        d="M19.3 5.7a5 5 0 0 0-7.1 0l-.2.2-.2-.2a5 5 0 0 0-7.1 7.1L12 20l7.3-7.2a5 5 0 0 0 0-7.1z"
      />
    ),
  },
  {
    titulo: "Puente al futuro",
    programa: "Programa de Educación",
    texto: "Contribuimos a la formación de las nuevas generaciones guanacastecas.",
    icono: (
      <>
        <path pathLength={1} d="M3 9l9-4 9 4-9 4-9-4z" />
        <path pathLength={1} d="M7 11.5V16c0 1.1 2.2 2 5 2s5-.9 5-2v-4.5" />
      </>
    ),
  },
  {
    titulo: "Puente de apoyo",
    programa: "Programa de Desarrollo Comunal",
    texto: "Facilitamos proyectos de infraestructura, cultura y valores guanacastecos.",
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
    titulo: "Puentes de unión",
    programa: "Reforestación y Voluntariado",
    texto: "Perpetuamos los árboles en los linderos del río y comunidades cercanas.",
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
export default function InicioPage() {
  return (
    <div className="pg-inicio">
      <section className="hero">
        <ConEspacio espacio={espacioInicioHero}>{(datos) => <Portada {...datos} />}</ConEspacio>
      </section>

      <section className="certsec">
        <div className="head" data-reveal>
          <p className="lab">Nuestras certificaciones</p>
          <Link href="/como-trabajamos#certificaciones" className="area-toque">
            Ver todas las certificaciones →
          </Link>
        </div>
        {/* Cinta a todo lo ancho. Cuatro vueltas para que no tenga corte ni en pantallas
            muy anchas; solo la primera se anuncia. */}
        <div className="marquee">
          <div className="track">
            {[0, 1, 2, 3].flatMap((vuelta) =>
              sellos.map((s) => (
                <Link
                  key={`${s.clave}-${vuelta}`}
                  href={`/como-trabajamos#${s.clave}` as Route}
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
          <p className="lead-lab">Nuestras áreas</p>
          <h2 className="h2 max-w-[24ch]">Cuatro áreas, un mismo compromiso con la caña.</h2>
        </div>
        <div data-reveal>
          <PanelesAreas />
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
            <p className="lead-lab">Lo que cultivamos en Guanacaste</p>
            <Titular className="h2" texto="Azúcar, alcohol y miel de caña." />
          </div>
          <Link href="/productos" className="area-toque text-[15px] font-bold text-catsa-green">
            Ver todo el catálogo →
          </Link>
        </div>
        <ProductosInicio />
      </section>

      <ConEspacio espacio={espacioInicioGuanacastequidad}>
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
            ? [{ src: foto.url, alt: foto.alt, ancho: foto.ancho, alto: foto.alto }, ...escenas]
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
                  <Link href="/sobre-nosotros" className="area-toque text-[15px] font-bold text-catsa-green">
                    Conozca nuestra historia →
                  </Link>
                </div>
              </div>
              <div data-reveal="foto">
                <CarruselFotos fotos={lista} etiqueta="Fotos de la celebración de la Anexión en CATSA" />
              </div>
            </section>
          );
        }}
      </ConEspacio>

      {/* Empleo aparte de la historia: cada bloque dice una sola cosa. */}
      <section className="empleo">
        <EmpleoInicio />
      </section>

      <section className="rse-inicio">
        <div className="wrap">
          <div data-reveal>
            <p className="lead-lab">Responsabilidad social empresarial</p>
            <Titular className="h2" texto="Cuatro puentes hacia las comunidades de Guanacaste." />
          </div>
          <div className="rgrid" data-reveal>
            {PUENTES.map((p, i) => (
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
            <Link className="btn btn-sprout mt-9" href="/rse">
              Ver programas completos →
            </Link>
          </div>
        </div>
      </section>

      {/* Sin noticias publicadas, la sección no aparece. */}
      <Suspense fallback={<CargandoNoticiasInicio />}>
        <NoticiasInicio />
      </Suspense>

      <ConEspacio espacio={espacioInicioCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{ titulo: "Solicitar información", href: "/contacto" }}
            secundario={{ titulo: "Ver catálogo", href: "/productos" }}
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
