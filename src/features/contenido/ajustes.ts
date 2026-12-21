import "server-only";
import type { Metadata } from "next";
import { cacheLife, cacheTag } from "next/cache";
import { enOtroIdioma, enlace, LANG, type Idioma } from "@/config/idioma";
import { sitio } from "@/config/sitio";
import { etiquetas } from "@/lib/api/etiquetas";
import { apiFetch } from "@/lib/api/http";
import { conRespaldo } from "@/lib/api/respaldo";
import type { Ajustes } from "./types";

const vacios: Ajustes = {
  telefono: "",
  whatsapp: "",
  correo: "",
  direccion: "",
  horario: "",
  horario_en: "",
  facebook: "",
  linkedin: "",
  instagram: "",
  youtube: "",
  imagen_compartir: null,
};

/**
 * Ajustes del sitio (contacto, horario, redes, imagen para compartir). Se
 * editan en Administración y cambian en todo el sitio a la vez. Lo vacío no
 * se muestra; si la API no responde, el sitio sale sin esos datos.
 */
export async function obtenerAjustes(): Promise<Ajustes> {
  "use cache";
  cacheTag(etiquetas.ajustes);
  cacheLife("days");
  // Se lee en el layout (pie y metadatos), fuera de Suspense.
  return conRespaldo(() => apiFetch<Ajustes>("/api/contenido/ajustes/"), vacios, { vida: "minutes" });
}

/** El horario en el idioma de la página. Si falta en inglés, sale el de español: es mejor que ninguno. */
export const horarioEn = ({ horario, horario_en }: Ajustes, idioma: Idioma) =>
  (idioma === "en" && horario_en) || horario;

type OpenGraph = NonNullable<Metadata["openGraph"]>;

/**
 * Si nadie eligió una imagen en Ajustes, el enlace igual sale con foto en
 * Facebook, LinkedIn y WhatsApp. JPG de 1200 × 630, la medida que piden.
 */
const imagenRespaldo = (idioma: Idioma) => ({
  url: "/sitio/compartir.jpg",
  alt:
    idioma === "en"
      ? "The CATSA plant in Guardia, Liberia, at sunset"
      : "La planta de CATSA en Guardia de Liberia al atardecer",
  width: 1200,
  height: 630,
});

/**
 * Next reemplaza `openGraph` entero cuando una página define el suyo, así que
 * cada página parte de aquí: nombre del sitio, idioma y la imagen por defecto
 * si la página no trae una propia.
 */
export async function openGraphSitio(propio: OpenGraph = {}, idioma: Idioma = "es"): Promise<OpenGraph> {
  const { imagen_compartir: imagen } = await obtenerAjustes();
  const porDefecto = [
    imagen
      ? {
          url: imagen.url,
          alt: imagen.alt,
          width: imagen.ancho ?? undefined,
          height: imagen.alto ?? undefined,
        }
      : imagenRespaldo(idioma),
  ];
  return {
    siteName: sitio.nombre,
    locale: idioma === "en" ? "en_US" : "es_CR",
    type: "website",
    ...propio,
    images: propio.images ?? porDefecto,
  } as OpenGraph;
}

/**
 * Metadatos de una página del sitio: su dirección canónica y la misma en
 * `og:url`, más la imagen por defecto al compartir si la página no trae la suya.
 * `ruta` es siempre la dirección en español. Si la página también existe en
 * inglés, cada versión le dice al buscador cuál es la otra (hreflang).
 */
export async function metadatosPagina(
  ruta: string,
  { openGraph, ...resto }: Metadata = {},
  idioma: Idioma = "es",
): Promise<Metadata> {
  const propia = enlace(ruta, idioma);
  return {
    ...resto,
    alternates: { canonical: propia, languages: versiones(ruta) },
    openGraph: await openGraphSitio({ ...openGraph, url: propia }, idioma),
  };
}

/** La página en cada idioma. `x-default` es para quien busca en otro idioma: el español. */
export function versiones(ruta: string): Record<string, string> | undefined {
  const ingles = enOtroIdioma(ruta, "es");
  return ingles.misma ? { [LANG.es]: ruta, [LANG.en]: ingles.href, "x-default": ruta } : undefined;
}
