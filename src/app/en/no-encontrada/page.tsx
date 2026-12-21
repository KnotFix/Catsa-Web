import type { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = { title: "Page not found" };

// proxy.ts manda aquí cualquier dirección bajo /en que no existe; si no, saldría
// global-not-found.tsx, que está en español. Al ser estática, la respuesta queda
// guardada con su estado 404, y el navegador pinta en/not-found.tsx. Devolver el
// contenido sin notFound() lo mandaría con estado 200.
export default function NoExisteEnIngles() {
  notFound();
}
