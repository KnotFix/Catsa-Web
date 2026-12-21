"use client";

import { Suspense, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoCatsa } from "@/components/sitio/logo-catsa";
import { enlace, enOtroIdioma, LANG, traductor, type Idioma } from "@/config/idioma";
import { esGrupo, navegacionSitio, sitio } from "@/config/sitio";
import { fotos, type Foto } from "@/features/sitio/imagenes";
import { cn } from "@/lib/utils";
import { medidasBarra, opacidadGota, opacidadMenu, trazoGota } from "./gota";
import "./encabezado.css";

/**
 * Arriba no tiene fondo: letra clara sobre el video del inicio y verde en el
 * resto de páginas. Al bajar se desprende una gota (gota.ts) que se abre en una
 * píldora de vidrio casi transparente, y esa no se esconde. El desplegable "Nosotros" abre con
 * el puntero (CSS) o con clic, Enter o espacio sobre su botón, y se pliega al
 * llegar a la página elegida. Debajo de 1040 px pasa a hamburguesa.
 *
 * La ruta es dato de la petición en las páginas dinámicas (una noticia, un
 * puesto): ahí la versión estática sale sin enlace activo y se completa al
 * llegar la ruta.
 *
 * Un resaltado se desliza hasta el enlace señalado.
 */
export function EncabezadoSitio({ idioma }: { idioma: Idioma }) {
  return (
    <Suspense fallback={<Barra ruta={null} idioma={idioma} />}>
      <BarraConRuta idioma={idioma} />
    </Suspense>
  );
}

function BarraConRuta({ idioma }: { idioma: Idioma }) {
  return <Barra ruta={usePathname()} idioma={idioma} />;
}

/** Duración de la caída y del regreso, en milisegundos. */
const CAIDA = 1350;
const SUBIDA = 800;

/** Foto de cada página de "Nosotros" en el desplegable. */
const FOTO_DE: Record<string, Foto> = {
  "/sobre-nosotros": fotos.rotulo,
  "/en/about": fotos.rotulo,
  "/como-trabajamos": fotos.campo,
  "/en/how-we-work": fotos.campo,
};

function Barra({ ruta, idioma }: { ruta: string | null; idioma: Idioma }) {
  const t = traductor(idioma);
  const inicio = enlace("/", idioma);
  const contacto = enlace("/contacto", idioma);
  const esInicio = ruta === inicio;
  const [compacta, setCompacta] = useState(false);
  const [enVideo, setEnVideo] = useState(true);
  const [abierto, setAbierto] = useState(false);
  const idMenus = useId();
  // Desplegables de escritorio. El hover los abre por CSS; grupoAbierto es el
  // que se abrió con clic o teclado, y grupoCerrado el que se plegó (Escape,
  // segundo clic o tras navegar) y no debe abrirse con el puntero encima.
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);
  const [grupoCerrado, setGrupoCerrado] = useState<string | null>(null);
  const barra = useRef<HTMLElement>(null);
  const liquido = useRef<HTMLElement>(null);
  const contorno = useRef<SVGPathElement>(null);
  const avance = useRef<number | null>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const enlaces = useRef<HTMLElement>(null);

  // Al bajar, la barra suelta la gota; al volver arriba, la recoge. `avance` va
  // de 0 (barra) a 1 (píldora) y puede devolverse a medio camino. El contenido
  // cambia de medida a la mitad, cuando no se ve.
  useEffect(() => {
    const nav = barra.current;
    const menu = nav?.querySelector<HTMLElement>(".navbar");
    if (!nav || !menu) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)");
    const movil = window.matchMedia("(max-width: 1040px)");
    let cuadro = 0;
    let antes = 0;

    const reposo = (p: number) => {
      avance.current = p;
      delete nav.dataset.cayendo;
      menu.style.opacity = "";
      setCompacta(p === 1);
    };
    const dibujar = (ahora: number) => {
      const meta = window.scrollY > 40 ? 1 : 0;
      const paso = Math.min(ahora - antes, 34) / (meta ? CAIDA : SUBIDA);
      antes = ahora;
      const p = Math.min(1, Math.max(0, (avance.current ?? meta) + (meta ? paso : -paso)));
      if (p === meta) {
        cuadro = 0;
        return reposo(p);
      }
      avance.current = p;
      const trazo = trazoGota(p, medidasBarra(nav.clientWidth, movil.matches));
      if (liquido.current) {
        liquido.current.style.clipPath = `path("${trazo}")`;
        liquido.current.style.opacity = String(opacidadGota(p));
      }
      contorno.current?.setAttribute("d", trazo);
      contorno.current?.setAttribute("opacity", String(opacidadGota(p)));
      nav.dataset.cayendo = "";
      menu.style.opacity = String(opacidadMenu(p));
      setCompacta(p > 0.5);
      cuadro = requestAnimationFrame(dibujar);
    };
    const alMover = () => {
      const meta = window.scrollY > 40 ? 1 : 0;
      if (cuadro || avance.current === meta) return;
      // Al cargar la página ya desplazada no hay nada que animar.
      if (avance.current === null || quieto.matches) return reposo(meta);
      antes = performance.now();
      cuadro = requestAnimationFrame(dibujar);
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    return () => {
      window.removeEventListener("scroll", alMover);
      cancelAnimationFrame(cuadro);
    };
  }, []);

  // Mientras la barra va sobre el video del inicio, la letra es clara.
  useEffect(() => {
    if (!esInicio) return;
    const medir = () => {
      const video = document.querySelector(".hero");
      setEnVideo(!!video && video.getBoundingClientRect().bottom > 50);
    };
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, [esInicio]);

  // El menú móvil se cierra al navegar, al tocar fuera y con Escape (devolviendo
  // el foco al botón, que si no queda perdido en una lista que ya no se ve).
  const [rutaAnterior, setRutaAnterior] = useState(ruta);
  if (ruta !== rutaAnterior) {
    setRutaAnterior(ruta);
    setAbierto(false);
    setGrupoAbierto(null);
  }

  // Al llegar a la página elegida en el desplegable, el puntero sigue encima y
  // el hover lo dejaría abierto: se pliega hasta que el puntero salga. Si el
  // foco quedó en el enlace (ya escondido), pasa al botón del grupo.
  useEffect(() => {
    const grupo = barra.current?.querySelector<HTMLElement>(".dropdown:hover, .dropdown:focus-within");
    if (!grupo) return;
    if (grupo.matches(":hover")) setGrupoCerrado(grupo.dataset.grupo ?? null);
    if (grupo.contains(document.activeElement) && document.activeElement !== grupo.querySelector("button")) {
      grupo.querySelector("button")?.focus();
    }
  }, [ruta]);

  // Con el menú móvil abierto, la página de fondo no se desplaza.
  useEffect(() => {
    if (!abierto) return;
    const antes = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = antes;
    };
  }, [abierto]);
  useEffect(() => {
    if (!abierto) return;
    const fuera = (e: MouseEvent) => {
      if (!barra.current?.contains(e.target as Node)) setAbierto(false);
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setAbierto(false);
      boton.current?.focus();
    };
    document.addEventListener("click", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      document.removeEventListener("click", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto]);

  // Un resaltado que se desliza hasta el enlace bajo el puntero o con el foco.
  const resaltar = (el: EventTarget | null) => {
    const nav = enlaces.current;
    const destino = el instanceof Element ? el.closest(".navlink, .dropdown > button") : null;
    if (!nav || !destino || !nav.contains(destino)) return;
    const a = nav.getBoundingClientRect();
    const b = destino.getBoundingClientRect();
    nav.style.setProperty("--rx", `${b.left - a.left}px`);
    nav.style.setProperty("--rw", `${b.width}px`);
    nav.classList.add("con-resalte");
  };
  const apagarResalte = () => enlaces.current?.classList.remove("con-resalte");

  const activo = (href: string) => ruta !== null && (ruta === href || ruta.startsWith(`${href}/`));

  return (
    <header
      ref={barra}
      className={cn(
        "nav-sitio",
        !compacta && !abierto && "arriba",
        esInicio && enVideo && !abierto && "sobre-video",
        compacta && "compacta",
        abierto && "open",
      )}
    >
      <div className="nav-gota" aria-hidden>
        <i className="techo" />
        <i className="pastilla" />
        <i ref={liquido} className="liquido" />
        <svg className="contorno">
          <path ref={contorno} />
        </svg>
      </div>
      <div className="navbar">
        <Link href={inicio} className="brand" aria-label={`${sitio.nombre}, ${t("inicio", "home")}`}>
          <LogoCatsa tono="color" alto={62} className="logo-color" />
          <LogoCatsa tono="blanco" alto={62} className="logo-blanco" />
        </Link>
        <button
          ref={boton}
          type="button"
          className="nav-toggle"
          aria-label={t("Menú", "Menu")}
          aria-expanded={abierto}
          aria-controls="navegacion-principal"
          onClick={() => setAbierto((a) => !a)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          ref={enlaces}
          id="navegacion-principal"
          className="navlinks"
          aria-label={t("Principal", "Main")}
          onPointerOver={(e) => resaltar(e.target)}
          onPointerLeave={apagarResalte}
          onFocus={(e) => resaltar(e.target)}
          onBlur={(e) => {
            const destino = e.relatedTarget;
            if (e.currentTarget.contains(destino)) return;
            apagarResalte();
            // Con el teclado, al pasar del último enlace el menú del celular se cierra
            // para no tapar lo que recibe el foco. Volver al botón del menú no lo cierra.
            if (abierto && destino instanceof Node && !boton.current?.contains(destino)) setAbierto(false);
          }}
        >
          <span className="resalte" aria-hidden />
          {navegacionSitio(idioma).map((entrada, i) =>
            esGrupo(entrada) ? (
              <div
                key={entrada.titulo}
                data-grupo={entrada.titulo}
                className={cn(
                  "dropdown",
                  grupoAbierto === entrada.titulo && "abierto",
                  grupoCerrado === entrada.titulo && "cerrado",
                )}
                style={{ "--i": i } as React.CSSProperties}
                onPointerLeave={() => setGrupoCerrado(null)}
                onBlur={(e) => {
                  // El foco salió del grupo (Tab hacia otro enlace): se pliega.
                  if (e.currentTarget.contains(e.relatedTarget)) return;
                  setGrupoAbierto(null);
                }}
                onKeyDown={(e) => {
                  // En escritorio Escape pliega el desplegable y deja el foco en
                  // su botón. Con el menú móvil abierto, Escape cierra el menú entero.
                  if (e.key !== "Escape" || abierto) return;
                  setGrupoAbierto(null);
                  setGrupoCerrado(entrada.titulo);
                  e.currentTarget.querySelector("button")?.focus();
                }}
              >
                <button
                  type="button"
                  className={cn(entrada.enlaces.some((e) => activo(e.href)) && "active")}
                  aria-expanded={grupoAbierto === entrada.titulo}
                  aria-controls={`${idMenus}-${i}`}
                  onClick={() => {
                    // Clic, Enter o espacio abren y pliegan. Al plegar, gana al hover.
                    const abrir = grupoAbierto !== entrada.titulo;
                    setGrupoAbierto(abrir ? entrada.titulo : null);
                    setGrupoCerrado(abrir ? null : entrada.titulo);
                  }}
                >
                  {entrada.titulo}
                  <span className="caret" aria-hidden>
                    ▾
                  </span>
                </button>
                <div id={`${idMenus}-${i}`} className="dropdown-menu">
                  <div className="inner">
                    <div className="dd-lista">
                      {entrada.enlaces.map((e) => {
                        const f = FOTO_DE[e.href];
                        return (
                          <Link key={e.href} href={e.href} aria-current={activo(e.href) ? "page" : undefined}>
                            {f && (
                              <span className="dd-foto" aria-hidden>
                                <Image src={f.src} alt="" fill sizes="72px" />
                              </span>
                            )}
                            <span className="dd-texto">
                              {e.titulo}
                              <small>{e.descripcion}</small>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={entrada.href}
                href={entrada.href}
                style={{ "--i": i } as React.CSSProperties}
                aria-current={activo(entrada.href) ? "page" : undefined}
                className={cn(
                  "navlink",
                  activo(entrada.href) && "active",
                  entrada.href === contacto && "nav-contacto",
                )}
              >
                {entrada.titulo}
              </Link>
            ),
          )}
        </nav>
        <BotonIdioma ruta={ruta} idioma={idioma} />
      </div>
    </header>
  );
}

/**
 * ES / EN: lleva a la misma página en el otro idioma, sin perder el ancla ni la
 * ficha de producto abierta. Es un <a> y no <Link> porque cada idioma tiene su
 * propio documento (<html lang>) y la página se carga completa de todas formas.
 */
function BotonIdioma({ ruta, idioma }: { ruta: string | null; idioma: Idioma }) {
  const otro: Idioma = idioma === "es" ? "en" : "es";
  const { href, misma } = enOtroIdioma(ruta ?? "", idioma);
  return (
    <a
      href={href}
      hrefLang={LANG[otro]}
      lang={LANG[otro]}
      className="nav-idioma"
      aria-label={otro === "en" ? "EN: view this site in English" : "ES: ver el sitio en español"}
      onClick={(e) => {
        if (misma) e.currentTarget.href = href + window.location.search + window.location.hash;
      }}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.5-3.9 9c-2.6-2.5-3.9-5.5-3.9-9S9.4 5.5 12 3z" />
      </svg>
      {otro.toUpperCase()}
    </a>
  );
}
