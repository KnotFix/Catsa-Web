"use client";

import { useEffect } from "react";

type Campo = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

/** El aviso en español para lo que el navegador marcó como inválido. */
function mensaje(campo: Campo): string {
  const v = campo.validity;
  if (v.valueMissing) {
    if (campo instanceof HTMLInputElement && campo.type === "checkbox")
      return "Marque esta casilla para seguir.";
    if (campo instanceof HTMLSelectElement) return "Elija una opción de la lista.";
    return "Complete este campo.";
  }
  if (v.typeMismatch) {
    if (campo.type === "email") return "Escriba un correo válido, por ejemplo nombre@catsa.net.";
    if (campo.type === "url") return "Escriba una dirección completa, que empiece con https://.";
    return "Revise el formato de este campo.";
  }
  if (v.tooShort && "minLength" in campo) return `Use al menos ${campo.minLength} caracteres.`;
  if (v.tooLong && "maxLength" in campo) return `Use como máximo ${campo.maxLength} caracteres.`;
  if (v.rangeUnderflow && "min" in campo) return `El valor mínimo es ${campo.min}.`;
  if (v.rangeOverflow && "max" in campo) return `El valor máximo es ${campo.max}.`;
  if (v.stepMismatch || v.badInput) return "Escriba un número válido.";
  if (v.patternMismatch) return campo.title || "Revise el formato de este campo.";
  return "";
}

/**
 * Los avisos nativos de los formularios ("Complete este campo") salen en el
 * idioma del navegador; con uno en inglés el panel quedaba a medias. Este
 * componente los pone en español para todo /admin sin tocar cada formulario.
 * Django y zod siguen siendo quienes validan de verdad.
 */
export function ValidacionEnEspanol() {
  useEffect(() => {
    function alInvalido(e: Event) {
      const campo = e.target as Campo;
      if (!("setCustomValidity" in campo)) return;
      campo.setCustomValidity("");
      if (!campo.validity.valid) campo.setCustomValidity(mensaje(campo));
    }
    // Al corregir, se limpia el aviso propio; si no, el campo seguiría inválido.
    function alCambiar(e: Event) {
      const campo = e.target as Campo;
      if ("setCustomValidity" in campo) campo.setCustomValidity("");
    }
    document.addEventListener("invalid", alInvalido, true);
    document.addEventListener("input", alCambiar, true);
    document.addEventListener("change", alCambiar, true);
    return () => {
      document.removeEventListener("invalid", alInvalido, true);
      document.removeEventListener("input", alCambiar, true);
      document.removeEventListener("change", alCambiar, true);
    };
  }, []);
  return null;
}
