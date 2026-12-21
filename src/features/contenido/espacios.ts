import { z } from "zod";
import type { Idioma } from "@/config/idioma";

/**
 * `ingles` es la traducción de los textos del diseño; las imágenes son las mismas
 * en los dos idiomas. Sin `ingles`, el espacio es de una página que solo existe
 * en español.
 */
export type Espacio<T> = { clave: string; esquema: z.ZodType<T>; porDefecto: T; ingles?: Partial<T> };

/** Los textos del diseño en el idioma de la página. */
export const textosDelDiseno = <T>({ porDefecto, ingles }: Espacio<T>, idioma: Idioma): T =>
  idioma === "en" ? { ...porDefecto, ...ingles } : porDefecto;

// Un esquema por espacio editable. Django declara los mismos campos, con sus
// límites, en apps/contenido/espacios.py; de ahí sale el formulario del panel.
// Los valores por defecto son el texto del diseño aprobado: el sitio los usa
// mientras nadie edite el espacio y el panel los ofrece como punto de partida.

export const espacioInicioHero = {
  clave: "inicio.hero",
  esquema: z.object({
    antetitulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
  }),
  porDefecto: {
    antetitulo: "Central Azucarera Tempisque",
    titulo: "Cultivamos Guanacaste desde 1975.",
    texto: "Azúcares y alcoholes de caña guanacasteca, desde Guardia de Liberia.",
  },
  ingles: {
    antetitulo: "Central Azucarera Tempisque",
    titulo: "Growing Guanacaste since 1975.",
    texto: "Sugars and alcohols from Guanacaste cane, made in Guardia, Liberia, Costa Rica.",
  },
};

const esquemaEncabezado = z.object({ antetitulo: z.string(), titulo: z.string(), bajada: z.string() });
const esquemaCierre = z.object({ antetitulo: z.string(), titulo: z.string(), texto: z.string() });

export type DatosEncabezado = z.infer<typeof esquemaEncabezado>;
export type DatosCierre = z.infer<typeof esquemaCierre>;

/** Encabezado de una página interior. Django lo declara con encabezado() en espacios.py. */
function encabezado(
  pagina: string,
  porDefecto: DatosEncabezado,
  ingles?: DatosEncabezado,
): Espacio<DatosEncabezado> {
  return { clave: `${pagina}.encabezado`, esquema: esquemaEncabezado, porDefecto, ingles };
}

/** Franja de cierre de una página. Los botones y sus enlaces quedan en el código. */
function cierre(pagina: string, porDefecto: DatosCierre, ingles?: DatosCierre): Espacio<DatosCierre> {
  return { clave: `${pagina}.cierre`, esquema: esquemaCierre, porDefecto, ingles };
}

const imagen = z.object({ url: z.string(), alt: z.string(), ancho: z.number(), alto: z.number() });

export const espacioInicioGuanacastequidad = {
  clave: "inicio.guanacastequidad",
  esquema: z.object({
    antetitulo: z.string(),
    titulo: z.string(),
    texto: z.string(),
    // Sin foto (o si se borró de la biblioteca), la página usa la del diseño.
    foto: imagen.nullable().default(null),
  }),
  porDefecto: {
    antetitulo: "Nuestra guanacastequidad",
    titulo: "Lo mejor de Guanacaste es su gente y su cultura.",
    texto:
      "Guanacaste nos vio nacer como empresa en 1975 y vio nacer a gran parte de quienes trabajan con nosotros. Celebramos el Día de la Anexión con sus comidas, bailes y tradiciones, y damos trabajo a más de 450 colaboradores permanentes y a más de 1.000 personas en zafra.",
    foto: null,
  },
  ingles: {
    antetitulo: "Our Guanacaste roots",
    titulo: "The best of Guanacaste is its people and its culture.",
    texto:
      "Guanacaste is where we were founded in 1975 and where many of the people who work with us were born. We celebrate Annexation Day with its food, dances and traditions, and we employ more than 450 permanent staff and over 1,000 people during the harvest season.",
  },
};

export const espacioInicioCierre = cierre(
  "inicio",
  {
    antetitulo: "Hablemos",
    titulo: "Hablemos de lo que produce Guanacaste.",
    texto:
      "Solicite información sobre nuestros productos, certificaciones u oportunidades comerciales. Le respondemos con gusto.",
  },
  {
    antetitulo: "Let's talk",
    titulo: "Let's talk about what Guanacaste produces.",
    texto: "Ask us about our products, certifications or business opportunities. We'll be glad to help.",
  },
);

export const espacioSobreEncabezado = encabezado(
  "sobre-nosotros",
  {
    antetitulo: "Quiénes somos",
    titulo: "Una empresa con raíces en Guanacaste desde 1975.",
    bajada:
      "Somos una empresa agroindustrial dedicada al cultivo y procesamiento de la caña de azúcar y a la producción de azúcares y alcoholes.",
  },
  {
    antetitulo: "Who we are",
    titulo: "A company rooted in Guanacaste since 1975.",
    bajada:
      "We are an agribusiness company that grows and processes sugarcane and produces sugars and alcohols.",
  },
);

export const espacioSobreMisionVision = {
  clave: "sobre-nosotros.mision-vision",
  esquema: z.object({ mision: z.string(), vision: z.string() }),
  porDefecto: {
    mision:
      "Somos una empresa agroindustrial que transforma la caña de azúcar de manera sostenible, en productos que generan bienestar a las partes interesadas.",
    vision:
      "Seremos la empresa líder en productividad y rentabilidad de la agroindustria azucarera nacional.",
  },
  ingles: {
    mision:
      "We are an agribusiness company that sustainably transforms sugarcane into products that bring well-being to our stakeholders.",
    vision:
      "We will be the leading company in productivity and profitability in the national sugar industry.",
  },
};

export const espacioSobreCierre = cierre(
  "sobre-nosotros",
  {
    antetitulo: "Trabaje con nosotros",
    titulo: "Sea parte de la historia de CATSA.",
    texto:
      "Somos una de las principales fuentes de empleo de Guanacaste. Conozca nuestras oportunidades laborales.",
  },
  {
    antetitulo: "Work with us",
    titulo: "Be part of CATSA's story.",
    texto: "We are one of the main employers in Guanacaste. See our job openings (in Spanish).",
  },
);

export const espacioComoEncabezado = encabezado(
  "como-trabajamos",
  {
    antetitulo: "Nuestro proceso",
    titulo: "De la caña al azúcar",
    bajada:
      "Siga el recorrido de la caña guanacasteca por cada fase de producción, hasta convertirse en azúcar y alcohol de clase mundial.",
  },
  {
    antetitulo: "Our process",
    titulo: "From cane to sugar",
    bajada:
      "Follow Guanacaste sugarcane through each phase of production until it becomes world-class sugar and alcohol.",
  },
);

export const espacioComoCierre = cierre(
  "como-trabajamos",
  {
    antetitulo: "Calidad garantizada",
    titulo: "Siete fases, un mismo estándar de calidad.",
    texto:
      "Todo el recorrido opera bajo certificaciones internacionales que respaldan cada grano que producimos.",
  },
  {
    antetitulo: "Guaranteed quality",
    titulo: "Seven phases, one standard of quality.",
    texto:
      "The whole process runs under international certifications that stand behind every grain we produce.",
  },
);

export const espacioProductosEncabezado = encabezado(
  "productos",
  {
    antetitulo: "Productos",
    titulo: "Azúcar, alcohol y miel para el mercado nacional e internacional.",
    bajada:
      "El azúcar se comercializa por medio de LAICA. Explore cada producto con su código y su ficha técnica.",
  },
  {
    antetitulo: "Products",
    titulo: "Sugar, alcohol and molasses for domestic and international markets.",
    bajada:
      "Our sugar is marketed through LAICA, Costa Rica's sugarcane industry association. Explore each product with its code and technical data sheet.",
  },
);

export const espacioProductosCierre = cierre(
  "productos",
  {
    antetitulo: "Cotizaciones",
    titulo: "¿Necesita alcohol, miel o información de nuestros azúcares?",
    texto: "Solicite la ficha técnica de cualquier producto o una cotización a la medida de su industria.",
  },
  {
    antetitulo: "Quotes",
    titulo: "Need alcohol, molasses or information about our sugars?",
    texto: "Request the technical data sheet for any product or a quote tailored to your industry.",
  },
);

export const espacioRseEncabezado = encabezado(
  "rse",
  {
    antetitulo: "Responsabilidad social empresarial",
    titulo: "Sembramos comunidad.",
    bajada:
      "Somos un «puente de unión» con las comunidades vecinas, donde también viven nuestros colaboradores: Guardia, Palmira, El Paso Tempisque e Irigaray.",
  },
  {
    antetitulo: "Corporate social responsibility",
    titulo: "We grow community.",
    bajada:
      "We are a “bridge of unity” with our neighboring communities, where our employees also live: Guardia, Palmira, El Paso Tempisque and Irigaray.",
  },
);

export const espacioRseCierre = cierre(
  "rse",
  {
    antetitulo: "Nuestro compromiso",
    titulo: "Cada grano de azúcar deja algo en Guanacaste.",
    texto:
      "Así retribuimos a la tierra y a la gente que hacen posible a CATSA. ¿Tiene una iniciativa para la comunidad?",
  },
  {
    antetitulo: "Our commitment",
    titulo: "Every grain of sugar leaves something in Guanacaste.",
    texto:
      "This is how we give back to the land and the people who make CATSA possible. Do you have an initiative for the community?",
  },
);

export const espacioNoticiasEncabezado = encabezado("noticias", {
  antetitulo: "Noticias",
  titulo: "Lo último de CATSA",
  bajada: "",
});

export const espacioPuestosEncabezado = encabezado("puestos", {
  antetitulo: "Trabaje con nosotros",
  titulo: "Puestos disponibles",
  bajada:
    "En esta página encontrará las vacantes que ofrece CATSA. Si desea formar parte del equipo, envíenos su currículum en formato digital.",
});

export const espacioContactoEncabezado = encabezado(
  "contacto",
  {
    antetitulo: "Hablemos",
    titulo: "Contáctenos",
    bajada: "Estamos a la orden para atender sus consultas comerciales, de calidad o institucionales.",
  },
  {
    antetitulo: "Let's talk",
    titulo: "Contact us",
    bajada: "We are here to answer your sales, quality or corporate inquiries.",
  },
);

export const espacioContactoCierre = cierre(
  "contacto",
  {
    antetitulo: "Trabaje con nosotros",
    titulo: "¿Busca sumarse al equipo?",
    texto: "Somos una de las principales fuentes de empleo de Guanacaste. Conozca las vacantes abiertas.",
  },
  {
    antetitulo: "Work with us",
    titulo: "Looking to join the team?",
    texto: "We are one of the main employers in Guanacaste. See our current openings (in Spanish).",
  },
);

const ESPACIOS: { clave: string; porDefecto: object; ingles?: object }[] = [
  espacioInicioHero,
  espacioInicioGuanacastequidad,
  espacioInicioCierre,
  espacioSobreEncabezado,
  espacioSobreMisionVision,
  espacioSobreCierre,
  espacioComoEncabezado,
  espacioComoCierre,
  espacioProductosEncabezado,
  espacioProductosCierre,
  espacioRseEncabezado,
  espacioRseCierre,
  espacioNoticiasEncabezado,
  espacioPuestosEncabezado,
  espacioContactoEncabezado,
  espacioContactoCierre,
];

/** Texto del diseño de cada espacio, por clave. El panel lo ofrece como punto de partida. */
export const porDefectoDeEspacios: Record<string, Record<string, unknown>> = Object.fromEntries(
  ESPACIOS.map((e) => [e.clave, e.porDefecto as Record<string, unknown>]),
);

/** Los mismos textos en inglés. Un espacio que no está aquí se edita solo en español. */
export const inglesDeEspacios: Record<string, Record<string, unknown>> = Object.fromEntries(
  ESPACIOS.filter((e) => e.ingles).map((e) => [e.clave, e.ingles as Record<string, unknown>]),
);
