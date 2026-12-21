import type { Route } from "next";
import { enlace, traductor, type Idioma, type Traductor } from "./idioma";

export const sitio = {
  nombre: "CATSA",
  nombreLegal: "Central Azucarera Tempisque S.A.",
  ubicacion: "Guardia de Liberia, Guanacaste, Costa Rica",
  /** Formulario de sugerencias o quejas que CATSA ya publica en catsa.net. */
  sugerencias:
    "https://docs.google.com/forms/d/e/1FAIpQLSczcOhSYTT9ZRketIhdPWG9WmeeF4_nn0O1XqOG5M9Y0vdMwg/viewform",
} as const;

export const descripcionSitio = (t: Traductor) =>
  t(
    "Empresa agroindustrial guanacasteca dedicada al cultivo y procesamiento de caña de azúcar y a la producción de azúcares y alcoholes desde 1975.",
    "Agribusiness company from Guanacaste, Costa Rica, growing and processing sugarcane and producing sugars and alcohols since 1975.",
  );

export const certificacionesSitio = (t: Traductor) =>
  `ISO 9001 · FSSC 22000 · Kosher · ISCC · ${t("Esencial Costa Rica", "Essential Costa Rica")}`;

/**
 * Correos por tema que pidió Comunicación. Son fijos, como las sedes: el
 * correo de Ajustes sigue siendo el del pie y el del botón principal.
 */
export const correos = (t: Traductor) => [
  { tema: t("Información general y comercial", "General and sales inquiries"), correo: "info@catsa.net" },
  { tema: t("Comunicación y prensa", "Communications and press"), correo: "comunicacion@catsa.net" },
  { tema: t("Empleo", "Careers"), correo: "talentohumano@catsa.net" },
];

/** Las dos sedes que publica catsa.net. */
export const sedes = (t: Traductor) => [
  {
    nombre: t("Planta", "Plant"),
    direccion: t(
      "6,5 km al sureste de la Escuela de Guardia, Liberia, Guanacaste.",
      "6.5 km southeast of Guardia School, Liberia, Guanacaste.",
    ),
    apartado: t("Apartado 56-5000, Liberia", "P.O. Box 56-5000, Liberia"),
    telefono: "+506 2690-2500",
    mapa: "Central Azucarera Tempisque, Guardia, Liberia, Guanacaste",
  },
  {
    nombre: t("Oficinas en San José", "San José offices"),
    direccion: t(
      "125 m al sur de Teletica, Edificio Vista del Parque, 2.º piso.",
      "125 m south of Teletica, Vista del Parque Building, 2nd floor.",
    ),
    apartado: t("Apartado 10315-1000, San José", "P.O. Box 10315-1000, San José"),
    telefono: "+506 2291-2676",
    mapa: "Edificio Vista del Parque, San José, Costa Rica",
  },
];

type Enlace = { titulo: string; href: Route; descripcion?: string };
type Grupo = { titulo: string; enlaces: Enlace[] };

/**
 * Menú principal. "Nosotros" se despliega con las dos páginas institucionales
 * (Nuestras áreas y Certificaciones son ahora secciones de ellas); el resto va
 * directo. En inglés no salen Noticias ni Trabaje con nosotros, que existen solo
 * en español: se llega a ellas desde el pie.
 */
export function navegacionSitio(idioma: Idioma): (Enlace | Grupo)[] {
  const t = traductor(idioma);
  const soloEspanol: Enlace[] =
    idioma === "es"
      ? [
          { titulo: "Noticias", href: "/noticias" },
          { titulo: "Trabaje con nosotros", href: "/puestos" },
        ]
      : [];
  return [
    {
      titulo: t("Nosotros", "Company"),
      enlaces: [
        {
          titulo: t("Sobre nosotros", "About us"),
          href: enlace("/sobre-nosotros", idioma),
          descripcion: t(
            "Quiénes somos, nuestras áreas y nuestra historia",
            "Who we are, our areas and our history",
          ),
        },
        {
          titulo: t("Cómo trabajamos", "How we work"),
          href: enlace("/como-trabajamos", idioma),
          descripcion: t(
            "Del campo al despacho, con calidad certificada",
            "From field to dispatch, with certified quality",
          ),
        },
      ],
    },
    { titulo: t("Productos", "Products"), href: enlace("/productos", idioma) },
    { titulo: t("Comunidad", "Community"), href: enlace("/rse", idioma) },
    ...soloEspanol,
    { titulo: t("Contáctenos", "Contact us"), href: enlace("/contacto", idioma) },
  ];
}

export const esGrupo = (e: Enlace | Grupo): e is Grupo => "enlaces" in e;

/** Columnas del pie. */
export function pieSitio(idioma: Idioma): Grupo[] {
  const t = traductor(idioma);
  const a = (href: string) => enlace(href, idioma);
  return [
    {
      titulo: t("Empresa", "Company"),
      enlaces: [
        { titulo: t("Sobre nosotros", "About us"), href: a("/sobre-nosotros") },
        { titulo: t("Nuestras áreas", "Our areas"), href: a("/sobre-nosotros#areas") },
        { titulo: t("Cómo trabajamos", "How we work"), href: a("/como-trabajamos") },
        { titulo: t("Certificaciones", "Certifications"), href: a("/como-trabajamos#certificaciones") },
        { titulo: t("Comunidad", "Community"), href: a("/rse") },
      ],
    },
    {
      titulo: t("Productos", "Products"),
      enlaces: [
        { titulo: t("Azúcares", "Sugars"), href: a("/productos#azucares") },
        { titulo: t("Alcoholes", "Alcohols"), href: a("/productos#alcoholes") },
        { titulo: t("Miel", "Molasses"), href: a("/productos#miel") },
      ],
    },
    {
      titulo: t("Más", "More"),
      enlaces: [
        { titulo: t("Noticias", "News (in Spanish)"), href: "/noticias" },
        { titulo: t("Trabaje con nosotros", "Careers (in Spanish)"), href: "/puestos" },
        { titulo: t("Contáctenos", "Contact us"), href: a("/contacto") },
      ],
    },
  ];
}
