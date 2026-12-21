"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { traductor, type Idioma } from "@/config/idioma";

export type FichaPanel = {
  slug: string;
  nombre: string;
  categoria: string;
  codigo?: string;
  otrosNombres?: string;
  descripcion: string;
  certificaciones: string[];
  /** Cuerpo de la ficha, armado en el servidor (<FichaProducto>). */
  contenido: React.ReactNode;
};

const PARAMETRO = "ficha";

function fichaEnLaDireccion() {
  return new URLSearchParams(window.location.search).get(PARAMETRO);
}

/**
 * Abre la ficha técnica de un producto en un panel lateral, sin salir del
 * catálogo. Cualquier enlace con `data-ficha="<slug>"` dentro de `children` la
 * abre; sin JavaScript, ese mismo enlace lleva a /productos?ficha=<slug>.
 *
 * La ficha abierta queda en la dirección (?ficha=<slug>): se puede compartir,
 * y el botón Atrás del navegador la cierra. /productos/<slug> redirige aquí.
 */
export function PanelFichas({
  fichas,
  idioma,
  children,
}: {
  fichas: FichaPanel[];
  idioma: Idioma;
  children: React.ReactNode;
}) {
  const t = traductor(idioma);
  const [abierta, setAbierta] = useState<string | null>(null);
  // La última ficha abierta sigue en pantalla mientras el panel se va cerrando.
  const [mostrada, setMostrada] = useState<string | null>(null);
  // Si la abrimos nosotros, cerrar es volver atrás en el historial; si se llegó
  // con la dirección ya puesta, se limpia la dirección sin salir de la página.
  const empujada = useRef(false);
  // Enlace que abrió la ficha: al cerrarla, el foco vuelve ahí y no al inicio.
  const origen = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sincronizar = () => {
      const slug = fichaEnLaDireccion();
      setAbierta(slug);
      if (slug) setMostrada(slug);
    };
    sincronizar();
    window.addEventListener("popstate", sincronizar);
    return () => window.removeEventListener("popstate", sincronizar);
  }, []);

  const abrir = useCallback((slug: string) => {
    window.history.pushState(null, "", `?${PARAMETRO}=${encodeURIComponent(slug)}`);
    empujada.current = true;
    setAbierta(slug);
    setMostrada(slug);
  }, []);

  const cerrar = useCallback(() => {
    setAbierta(null);
    if (empujada.current) {
      empujada.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  function alHacerClic(e: React.MouseEvent) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const enlace = (e.target as HTMLElement).closest<HTMLElement>("[data-ficha]");
    const slug = enlace?.dataset.ficha;
    if (!slug || !fichas.some((f) => f.slug === slug)) return;
    e.preventDefault();
    origen.current = enlace;
    abrir(slug);
  }

  const ficha = fichas.find((f) => f.slug === mostrada);
  const abierto = Boolean(abierta && fichas.some((f) => f.slug === abierta));

  return (
    <div onClickCapture={alHacerClic}>
      {children}
      <Sheet open={abierto} onOpenChange={(sigue) => !sigue && cerrar()}>
        {ficha && (
          <SheetContent
            side="right"
            showCloseButton={false}
            onCloseAutoFocus={(e) => {
              if (!origen.current?.isConnected) return;
              e.preventDefault();
              origen.current.focus({ preventScroll: true });
            }}
            // Sobre la barra del sitio (z-index 200 en sitio.css).
            overlayClassName="z-[210] bg-catsa-ink/40"
            className="pg-productos ficha-panel z-[210] gap-0 bg-catsa-paper p-0 text-base text-catsa-ink duration-500 ease-catsa data-[side=right]:w-full motion-reduce:animate-none data-[side=right]:sm:max-w-[680px]"
          >
            <header className="fp-cabeza">
              <div className="fp-barra">
                <p className="fp-categoria">
                  {ficha.categoria} · {t("Ficha técnica", "Technical data sheet")}
                </p>
                <SheetClose
                  className="fp-cerrar"
                  aria-label={t("Cerrar la ficha técnica", "Close the data sheet")}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </SheetClose>
              </div>
              <SheetTitle className="fp-titulo">{ficha.nombre}</SheetTitle>
              <SheetDescription className="fp-desc">{ficha.descripcion}</SheetDescription>
              <div className="fp-meta">
                {ficha.codigo && (
                  <span className="fp-codigo">
                    <span>{t("Código", "Code")}</span> {ficha.codigo}
                  </span>
                )}
                {ficha.certificaciones.length > 0 && (
                  <ul className="fp-sellos" aria-label={t("Certificaciones", "Certifications")}>
                    {ficha.certificaciones.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                )}
                {ficha.otrosNombres && (
                  <span className="fp-aka">
                    <b>{t("Otros nombres:", "Also known as:")}</b> {ficha.otrosNombres}
                  </span>
                )}
              </div>
            </header>
            <div className="fp-cuerpo">{ficha.contenido}</div>
          </SheetContent>
        )}
      </Sheet>
    </div>
  );
}
