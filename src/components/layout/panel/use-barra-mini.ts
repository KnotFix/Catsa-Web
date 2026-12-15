"use client";

import { useSyncExternalStore } from "react";
import { CLAVE_BARRA } from "./barra-mini";

const EVENTO = "catsa:barra";

function suscribir(avisar: () => void) {
  window.addEventListener(EVENTO, avisar);
  return () => window.removeEventListener(EVENTO, avisar);
}

/**
 * Si la barra lateral está minimizada. El estado vive en <html data-barra>, que
 * es lo que leen los estilos (variante `barra-mini:`).
 */
export function useBarraMini() {
  return useSyncExternalStore(
    suscribir,
    () => document.documentElement.dataset.barra === "mini",
    () => false,
  );
}

export function cambiarBarraMini(mini: boolean) {
  if (mini) document.documentElement.dataset.barra = "mini";
  else delete document.documentElement.dataset.barra;
  try {
    localStorage.setItem(CLAVE_BARRA, mini ? "mini" : "completa");
  } catch {
    // Sin almacenamiento (modo privado) funciona igual, solo que no se recuerda.
  }
  window.dispatchEvent(new Event(EVENTO));
}
