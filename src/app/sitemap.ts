import type { MetadataRoute } from "next";
import { listarNoticias } from "@/features/noticias/api";
import { listarPuestos } from "@/features/puestos/api";
import { env } from "@/lib/env";

// Páginas de contenido fijo del sitio (las de datos se suman abajo). Las fichas de
// producto no tienen página propia: se abren en un panel dentro de /productos.
const FIJAS = [
  "/",
  "/sobre-nosotros",
  "/como-trabajamos",
  "/productos",
  "/rse",
  "/contacto",
  "/noticias",
  "/puestos",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [noticias, puestos] = await Promise.all([listarNoticias(), listarPuestos()]);
  const url = (ruta: string) => `${env.SITE_URL}${ruta}`;

  return [
    ...FIJAS.map((ruta) => ({ url: url(ruta) })),
    ...noticias.results.map((n) => ({ url: url(`/noticias/${n.slug}`), lastModified: n.publicada_en })),
    ...puestos.results.map((p) => ({ url: url(`/puestos/${p.slug}`) })),
  ];
}
