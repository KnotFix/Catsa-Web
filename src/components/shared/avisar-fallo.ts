"use client";

import { toast } from "sonner";
import type { Resultado } from "@/lib/api/resultado";

/**
 * El aviso de una escritura del panel que no se guardó. Si la sesión venció,
 * ofrece entrar en otra pestaña: esta conserva lo escrito y se vuelve a guardar
 * aquí. El aviso se queda hasta que se cierre, para que no se pierda de vista.
 */
/** Tras un guardado que sí pasó: el aviso de sesión vencida ya no aplica. */
export function cerrarAvisoDeSesion() {
  toast.dismiss("sesion-vencida");
}

export function avisarFallo(resultado: Extract<Resultado<unknown>, { ok: false }>) {
  if (resultado.motivo === "sesion") {
    toast.error(resultado.error, {
      id: "sesion-vencida",
      duration: Infinity,
      closeButton: true,
      action: {
        label: "Entrar en otra pestaña",
        onClick: () => window.open("/admin/login?motivo=otra-pestana", "_blank"),
      },
    });
    return;
  }
  if (resultado.motivo === "conflicto") {
    toast.error(resultado.error, { duration: Infinity, closeButton: true });
    return;
  }
  toast.error(resultado.error);
}
