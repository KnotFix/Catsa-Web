import { hoy } from "@/lib/formato";

type Tipo = "visita" | "postulacion";

const CLAVE = "catsa:puestos-hoy";
// Si el navegador no deja usar localStorage, al menos no se repite sin recargar.
let enMemoria: { dia: string; hechas: string[] } = { dia: "", hechas: [] };

/**
 * Avisa al servidor que se vio un puesto o que se tocó su botón para
 * postularse. Cada navegador cuenta una vez al día por puesto: la lista de lo
 * ya avisado se queda en el navegador y se vacía al día siguiente.
 */
export function avisarActividad(slug: string, tipo: Tipo) {
  // Quien se postula vio el puesto, aunque fuera el que ya venía abierto en la lista.
  if (tipo === "postulacion") avisarActividad(slug, "visita");
  if (!esNueva(`${tipo}:${slug}`)) return;
  // keepalive: el aviso sale aunque el botón abra el correo o se cambie de página.
  fetch("/api/puestos/actividad", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug, tipo }),
    keepalive: true,
  }).catch(() => {});
}

function esNueva(aviso: string) {
  const dia = hoy();
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE) ?? "null");
    if (guardado && Array.isArray(guardado.hechas)) enMemoria = guardado;
  } catch {
    // Bloqueado o dañado: queda lo de memoria.
  }
  if (enMemoria.dia !== dia) enMemoria = { dia, hechas: [] };
  if (enMemoria.hechas.includes(aviso)) return false;
  enMemoria = { dia, hechas: [...enMemoria.hechas, aviso] };
  try {
    localStorage.setItem(CLAVE, JSON.stringify(enMemoria));
  } catch {
    // Igual que arriba.
  }
  return true;
}
