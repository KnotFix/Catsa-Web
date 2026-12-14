"use client";

import { Suspense, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoCatsa } from "@/components/sitio/logo-catsa";
import { esGrupo, navegacionSitio, sitio } from "@/config/sitio";
import { fotos, type Foto } from "@/features/sitio/imagenes";
import { cn } from "@/lib/utils";
import "./encabezado-pildora.css";

/**
 * Barra flotante del boceto. En el inicio va en vidrio oscuro sobre la foto y
 * pasa a vidrio crema al bajar; en el resto de páginas es siempre crema. El
 * desplegable "Nosotros" abre con el puntero (CSS) o con clic, Enter o
 * espacio sobre su botón, y se pliega al llegar a la página elegida. Debajo de
 * 1040 px pasa a hamburguesa.
 *
 * La ruta es dato de la petición en las páginas dinámicas (una noticia, un
 * puesto): ahí la versión estática sale sin enlace activo y se completa al
 * llegar la ruta.
 *
 * Forma de píldora centrada (encabezado-pildora.css): un resaltado se desliza
 * hasta el enlace señalado, y la barra se esconde al bajar y vuelve al subir.
 */
export function EncabezadoSitio() {
  return (
    <Suspense fallback={<Barra ruta={null} />}>
      <BarraConRuta />
    </Suspense>
  );
}

function BarraConRuta() {
  return <Barra ruta={usePathname()} />;
}

/** Foto de cada página de "Nosotros" en el desplegable. */
const FOTO_DE: Record<string, Foto> = {
  "/sobre-nosotros": fotos.rotulo,
  "/como-trabajamos": fotos.campo,
};

function Barra({ ruta }: { ruta: string | null }) {
  const esInicio = ruta === "/";
  const [bajo, setBajo] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const idMenus = useId();
  // Desplegables de escritorio. El hover los abre por CSS; grupoAbierto es el
  // que se abrió con clic o teclado, y grupoCerrado el que se plegó (Escape,
  // segundo clic o tras navegar) y no debe abrirse con el puntero encima.
  const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);
  const [grupoCerrado, setGrupoCerrado] = useState<string | null>(null);
  const barra = useRef<HTMLElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const enlaces = useRef<HTMLElement>(null);

  // Al bajar: la barra cambia de forma (bajo) y se esconde si se sigue bajando
  // (oculto); al subir vuelve.
  useEffect(() => {
    let ultimo = window.scrollY;
    const alMover = () => {
      const y = window.scrollY;
      setBajo(y > 40);
      if (y <= 240 || y < ultimo - 4) setOculto(false);
      else if (y > ultimo + 4) setOculto(true);
      ultimo = y;
    };
    alMover();
    window.addEventListener("scroll", alMover, { passive: true });
    return () => window.removeEventListener("scroll", alMover);
  }, []);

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
        "nav-sitio pildora",
        esInicio && !bajo ? "nav-hero" : "scrolled",
        !esInicio && "solid",
        !bajo && "arriba",
        oculto && !abierto && "oculto",
        abierto && "open",
      )}
    >
      <div className="navbar">
        {/* Dos versiones del logo: la blanca solo sobre la portada oscura (sitio.css). */}
        <Link href="/" className="brand" aria-label={`${sitio.nombre}, inicio`}>
          <LogoCatsa alto={48} className="logo-color" />
          <LogoCatsa tono="blanco" alto={48} className="logo-blanco" />
        </Link>
        <button
          ref={boton}
          type="button"
          className="nav-toggle"
          aria-label="Menú"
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
          aria-label="Principal"
          onPointerOver={(e) => resaltar(e.target)}
          onPointerLeave={apagarResalte}
          onFocus={(e) => resaltar(e.target)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) apagarResalte();
          }}
        >
          <span className="resalte" aria-hidden />
          {navegacionSitio.map((entrada, i) =>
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
                  entrada.href === "/contacto" && "nav-contacto",
                )}
              >
                {entrada.titulo}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
