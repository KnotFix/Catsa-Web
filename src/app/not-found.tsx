import type { Metadata } from "next";
import { EncabezadoSitio } from "@/components/layout/sitio/encabezado";
import { PieSitio } from "@/components/layout/sitio/pie";
import { NoEncontrada } from "@/components/sitio/no-encontrada";
import "./(sitio)/sitio.css";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

// Vive en la raíz (atrapa cualquier dirección que no existe), así que no
// hereda el layout del sitio: trae su barra y su pie para que el visitante
// pueda seguir navegando en vez de quedar en una página suelta.
export default function NoEncontradaRaiz() {
  return (
    <>
      <EncabezadoSitio />
      <main id="contenido" className="flex flex-1 flex-col">
        <NoEncontrada />
      </main>
      <PieSitio />
    </>
  );
}
