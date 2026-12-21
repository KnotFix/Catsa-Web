import type { Route } from "next";

/**
 * Idiomas del sitio público. El español vive en las direcciones de siempre y el
 * inglés bajo /en, con sus propias direcciones. Noticias y puestos existen solo
 * en español: en inglés se enlazan avisándolo.
 *
 * Cada texto lleva sus dos idiomas juntos, donde se usa:
 *
 *   const t = traductor(idioma);
 *   t("Nuestras áreas", "Our areas")
 */
export type Idioma = "es" | "en";

export type Traductor = (es: string, en: string) => string;

export const traductor =
  (idioma: Idioma): Traductor =>
  (es, en) =>
    idioma === "en" ? en : es;

/** Lo que va en <html lang>. */
export const LANG: Record<Idioma, string> = { es: "es-CR", en: "en" };

/** Páginas que existen en los dos idiomas: la dirección en español y la suya en inglés. */
const EN_INGLES = {
  "/": "/en",
  "/sobre-nosotros": "/en/about",
  "/como-trabajamos": "/en/how-we-work",
  "/productos": "/en/products",
  "/rse": "/en/community",
  "/contacto": "/en/contact",
} as const satisfies Record<string, Route>;

export type PaginaBilingue = keyof typeof EN_INGLES;

export const PAGINAS_BILINGUES = Object.keys(EN_INGLES) as PaginaBilingue[];

const esBilingue = (ruta: string): ruta is PaginaBilingue => ruta in EN_INGLES;

/**
 * Un enlace interno, escrito siempre con la dirección en español, en el idioma
 * de la página donde sale. Conserva el ancla y la consulta. Lo que no tiene
 * versión en inglés (noticias, puestos) queda como está.
 */
export function enlace(href: Route | (string & {}), idioma: Idioma): Route {
  if (idioma === "es") return href as Route;
  const [, ruta, resto] = /^([^?#]*)(.*)$/.exec(href)!;
  return (esBilingue(ruta) ? `${EN_INGLES[ruta]}${resto}` : href) as Route;
}

/**
 * La misma página en el otro idioma, para el botón ES / EN. Desde una noticia o
 * un puesto, que no están en inglés, lleva al inicio (`misma: false`).
 */
export function enOtroIdioma(ruta: string, idioma: Idioma): { href: Route; misma: boolean } {
  if (idioma === "en") {
    const par = PAGINAS_BILINGUES.find((es) => EN_INGLES[es] === ruta);
    return { href: par ?? "/", misma: Boolean(par) };
  }
  return esBilingue(ruta) ? { href: EN_INGLES[ruta], misma: true } : { href: "/en", misma: false };
}

const MILLARES = /\B(?=(\d{3})+(?!\d))/g;

/** Millares como se escriben en cada idioma: 10.551 en español y 10,551 en inglés. */
export const miles = (n: number, idioma: Idioma) => String(n).replace(MILLARES, idioma === "en" ? "," : ".");
