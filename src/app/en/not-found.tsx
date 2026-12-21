import type { Metadata } from "next";
import { NoEncontrada } from "@/components/sitio/no-encontrada";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NoEncontradaEnIngles() {
  return <NoEncontrada idioma="en" />;
}
