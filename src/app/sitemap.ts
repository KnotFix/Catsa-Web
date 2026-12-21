import type { MetadataRoute } from "next";
import { listarNoticias } from "@/features/noticias/api";
import { listarPuestos } from "@/features/puestos/api";
import { enlace, PAGINAS_BILINGUES } from "@/config/idioma";
import { versiones } from "@/features/contenido/ajustes";
import { env } from "@/lib/env";

// Páginas de contenido fijo del sitio (las de datos se suman abajo). Las fichas de
// producto no tienen página propia: se abren en un panel dentro de /productos.
const SOLO_ESPANOL = ["/noticias", "/puestos"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [noticias, puestos] = await Promise.all([listarNoticias(), listarPuestos()]);
  const url = (ruta: string) => `${env.SITE_URL}${ruta}`;

  return [
    // Cada página bilingüe sale una vez por idioma, y las dos dicen cuál es su par.
    ...PAGINAS_BILINGUES.flatMap((ruta) => {
      const languages = Object.fromEntries(
        Object.entries(versiones(ruta) ?? {}).map(([idioma, r]) => [idioma, url(r)]),
      );
      return [ruta, enlace(ruta, "en")].map((r) => ({ url: url(r), alternates: { languages } }));
    }),
    ...SOLO_ESPANOL.map((ruta) => ({ url: url(ruta) })),
    ...noticias.results.map((n) => ({ url: url(`/noticias/${n.slug}`), lastModified: n.publicada_en })),
    ...puestos.results.map((p) => ({ url: url(`/puestos/${p.slug}`) })),
  ];
}
