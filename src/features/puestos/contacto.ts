/** Correo de Talento Humano para currículos sin un puesto en particular. */
export const CORREO_EMPLEO = "talentohumano@catsa.net";

export const enlaceCorreoEmpleo =
  `mailto:${CORREO_EMPLEO}?subject=${encodeURIComponent("Currículum")}` as const;
