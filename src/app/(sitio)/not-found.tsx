import type { Metadata } from "next";
import { NoEncontrada } from "@/components/sitio/no-encontrada";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

// notFound() dentro del sitio (una noticia o un puesto que dejó de existir):
// la barra y el pie ya los pone el layout de (sitio).
export default function NoEncontradaSitio() {
  return <NoEncontrada idioma="es" />;
}
