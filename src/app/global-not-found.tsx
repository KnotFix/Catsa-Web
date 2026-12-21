import type { Metadata } from "next";
import { Documento, metadatosRaiz } from "@/components/layout/documento";
import { MarcoSitio } from "@/components/layout/sitio/marco";
import { NoEncontrada } from "@/components/sitio/no-encontrada";

export const metadata: Metadata = {
  ...metadatosRaiz("es"),
  title: "Página no encontrada",
};

// Atrapa cualquier dirección que no existe. Con varios layouts raíz no hereda
// ninguno: trae el documento entero, con la barra y el pie del sitio, para que
// el visitante pueda seguir navegando en vez de quedar en una página suelta.
export default function NoEncontradaRaiz() {
  return (
    <Documento idioma="es">
      <MarcoSitio idioma="es">
        <NoEncontrada idioma="es" />
      </MarcoSitio>
    </Documento>
  );
}
