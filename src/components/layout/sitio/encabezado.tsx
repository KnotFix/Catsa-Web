"use client";

import { Suspense, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoCatsa } from "@/components/sitio/logo-catsa";
import { esGrupo, navegacionSitio, sitio } from "@/config/sitio";
import { fotos, type Foto } from "@/features/sitio/imagenes";
import { cn } from "@/lib/utils";
import "./encabezado-variantes.css";

/**
 * Barra flotante del boceto. En el inicio va en vidrio oscuro sobre la foto y
 * pasa a vidrio crema al bajar; en el resto de páginas es siempre crema. El
 * desplegable "Nosotros" abre con hover y con foco (CSS), así que funciona
 * con teclado y sin JavaScript. Debajo de 1040 px pasa a hamburguesa.
 *
 * La ruta es dato de la petición en las páginas dinámicas (una noticia, un
 * puesto): ahí la versión estática sale sin enlace activo y se completa al
 * llegar la ruta.
 *
 * Variante elegida: B (píldora), también en producción. Las otras (actual,
 * A y C) se conservan por si se cambia: en desarrollo hay un selector abajo
 * al centro para compararlas.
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

// --- Selector de variante (solo desarrollo) ---
const VARIANTES = ["actual", "a", "b", "c"] as const;
type Variante = (typeof VARIANTES)[number];
const CLAVE = "catsa-nav-variante";
const EVENTO = "catsa-nav-variante";
const esVariante = (v: unknown): v is Variante => VARIANTES.includes(v as Variante);

function suscribirVariante(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENTO, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENTO, cb);
  };
}
function leerVariante(): Variante {
  try {
    const v = localStorage.getItem(CLAVE);
    return esVariante(v) ? v : "b";
  } catch {
    return "b";
  }
}
function elegirVariante(v: Variante) {
  try {
    localStorage.setItem(CLAVE, v);
  } catch {}
  window.dispatchEvent(new Event(EVENTO));
}
const EN_DESARROLLO = process.env.NODE_ENV !== "production";

/** Foto de cada página de "Nosotros" para los menús con imagen (B y C). */
const FOTO_DE: Record<string, Foto> = {
  "/sobre-nosotros": fotos.rotulo,
  "/como-trabajamos": fotos.campo,
};

function Barra({ ruta }: { ruta: string | null }) {
  const esInicio = ruta === "/";
  const guardada = useSyncExternalStore(suscribirVariante, leerVariante, () => "b" as Variante);
  const variante: Variante = EN_DESARROLLO ? guardada : "b";
  const [bajo, setBajo] = useState(false);
  const [oculto, setOculto] = useState(false);
  const [abierto, setAbierto] = useState(false);
  // Desplegables de escritorio: se abren con hover o foco (CSS). Aquí solo se
  // sabe cuál tiene el foco (para aria-expanded) y cuál se plegó con Escape.
  const [grupoEnFoco, setGrupoEnFoco] = useState<string | null>(null);
  const [grupoCerrado, setGrupoCerrado] = useState<string | null>(null);
  const barra = useRef<HTMLElement>(null);
  const boton = useRef<HTMLButtonElement>(null);
  const enlaces = useRef<HTMLElement>(null);

  // Al bajar: la barra cambia de forma (bajo), se esconde si se sigue bajando
  // (oculto, solo B) y la línea de progreso avanza (--progreso, solo C).
  useEffect(() => {
    let ultimo = window.scrollY;
    const alMover = () => {
      const y = window.scrollY;
      setBajo(y > 40);
      if (y <= 240 || y < ultimo - 4) setOculto(false);
      else if (y > ultimo + 4) setOculto(true);
      ultimo = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      barra.current?.style.setProperty("--progreso", String(max > 0 ? Math.min(y / max, 1) : 0));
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
  }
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
    // Con el menú a pantalla completa (A) o el panel lateral (C) la página no se mueve debajo.
    const raiz = document.documentElement;
    if (variante === "a" || variante === "c") raiz.style.overflow = "hidden";
    document.addEventListener("click", fuera);
    document.addEventListener("keydown", tecla);
    return () => {
      raiz.style.overflow = "";
      document.removeEventListener("click", fuera);
      document.removeEventListener("keydown", tecla);
    };
  }, [abierto, variante]);

  // B: un resaltado que se desliza hasta el enlace bajo el puntero o con el foco.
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
    <>
      <header
        ref={barra}
        data-variante={variante}
        className={cn(
          "nav-sitio",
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
                  className={cn("dropdown", grupoCerrado === entrada.titulo && "cerrado")}
                  style={{ "--i": i } as React.CSSProperties}
                  onFocus={() => setGrupoEnFoco(entrada.titulo)}
                  onBlur={(e) => {
                    if (e.currentTarget.contains(e.relatedTarget)) return;
                    setGrupoEnFoco(null);
                    setGrupoCerrado(null);
                  }}
                  onKeyDown={(e) => {
                    // En escritorio Escape pliega el desplegable y deja el foco en
                    // su botón. Con el menú móvil abierto, Escape cierra el menú entero.
                    if (e.key !== "Escape" || abierto) return;
                    setGrupoCerrado(entrada.titulo);
                    e.currentTarget.querySelector("button")?.focus();
                  }}
                >
                  <button
                    type="button"
                    className={cn(entrada.enlaces.some((e) => activo(e.href)) && "active")}
                    aria-expanded={grupoEnFoco === entrada.titulo && grupoCerrado !== entrada.titulo}
                    onClick={(e) => {
                      // Enter o espacio (detail 0) abren y pliegan; con el ratón lo hace el hover.
                      if (e.detail !== 0) return setGrupoCerrado(null);
                      setGrupoCerrado((c) => (c === entrada.titulo ? null : entrada.titulo));
                    }}
                  >
                    {entrada.titulo}
                    <span className="caret" aria-hidden>
                      ▾
                    </span>
                  </button>
                  <div className="dropdown-menu">
                    <div className="inner">
                      <div className="dd-intro" aria-hidden>
                        <span>{entrada.titulo}</span>
                        <p>Quiénes somos, cómo trabajamos y qué respalda cada grano.</p>
                      </div>
                      <div className="dd-lista">
                        {entrada.enlaces.map((e) => {
                          const f = FOTO_DE[e.href];
                          return (
                            <Link
                              key={e.href}
                              href={e.href}
                              aria-current={activo(e.href) ? "page" : undefined}
                            >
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
                      <div className="dd-destacada" aria-hidden>
                        <Image src={fotos.plantaAerea.src} alt="" fill sizes="280px" />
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
                    entrada.nuevo && "nav-new",
                    entrada.href === "/contacto" && "nav-contacto",
                  )}
                >
                  {entrada.titulo}
                </Link>
              ),
            )}
          </nav>
        </div>
        <div className="nav-velo" aria-hidden onClick={() => setAbierto(false)} />
      </header>
      {EN_DESARROLLO && <SelectorVariante actual={variante} />}
    </>
  );
}

function SelectorVariante({ actual }: { actual: Variante }) {
  const nombres: Record<Variante, string> = {
    actual: "Actual",
    a: "A · Expandida",
    b: "B · Píldora",
    c: "C · Institucional",
  };
  return (
    <div className="nav-selector" role="group" aria-label="Variante del navbar (solo desarrollo)">
      <span>Navbar</span>
      {VARIANTES.map((v) => (
        <button key={v} type="button" aria-pressed={v === actual} onClick={() => elegirVariante(v)}>
          {nombres[v]}
        </button>
      ))}
    </div>
  );
}
