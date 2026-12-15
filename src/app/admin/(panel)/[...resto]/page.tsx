import { notFound } from "next/navigation";

// Cualquier dirección bajo /admin que no es una página del panel. Sin esta ruta
// la atrapa el 404 de la raíz, que es el del sitio público. Las rutas concretas
// ganan siempre sobre esta, así que no tapa ninguna página existente.
export default function RutaInexistentePanel() {
  notFound();
}
