/**
 * Fotos del sitio público, servidas desde /public/sitio. Son las del sitio
 * actual de CATSA (catsa.net), copiadas en su mayor resolución disponible y
 * pasadas a WebP; ya no dependen de ese dominio. Se reemplazan cuando CATSA
 * entregue fotografía propia en buena resolución (bitácora, pendiente 8).
 * Cambiarlas aquí las cambia en todas las páginas.
 */
export type Foto = { src: string; alt: string; ancho: number; alto: number };

const foto = (ruta: string, alt: string, ancho: number, alto: number): Foto => ({
  src: `/sitio/${ruta}.webp`,
  alt,
  ancho,
  alto,
});

export const fotos = {
  // Portada y fondos
  campo: foto("portada/campo", "Tractor trabajando entre los surcos de caña", 1280, 720),
  planta: foto("portada/planta", "La planta de CATSA en Guardia de Liberia al atardecer", 1200, 793),
  fiesta: foto("portada/guanacastequidad", "Baile folclórico en la celebración de la Anexión", 1200, 700),
  camposAereo: foto("portada/campos-aereo", "Vista aérea de los cañales y la laguna de CATSA", 1920, 500),
  canalesAereo: foto("portada/canales-aereo", "Vista aérea de las plantaciones de caña", 1200, 477),

  // Empresa
  rotulo: foto("empresa/rotulo", "Colaboradores de CATSA junto al rótulo de la entrada", 1920, 1280),
  equipo: foto("empresa/equipo", "Equipo de colaboradores de CATSA", 556, 460),
  plantaAerea: foto("empresa/planta-aerea", "Vista aérea del ingenio de CATSA", 1200, 600),
  ingenioAereo: foto(
    "empresa/ingenio-aereo",
    "Vista aérea del ingenio de CATSA, con los cañales y la llanura guanacasteca al fondo",
    1920,
    1080,
  ),
  laboratorio: foto("empresa/laboratorio", "Colaboradoras empacando muestras en la planta", 1920, 1080),

  // Áreas
  // Las cuatro primeras son de la entrega de CATSA de diciembre de 2026.
  administracion: foto(
    "areas/administracion-oficinas",
    "Oficinas de CATSA entre árboles, con las montañas de Guanacaste al fondo",
    1920,
    1080,
  ),
  agricola: foto("areas/agricola-riego", "Pivote de riego sobre un lote de caña joven", 1920, 1080),
  industrial: foto("areas/industrial-fabrica", "La fábrica de azúcar de CATSA al atardecer", 1280, 960),
  taller: foto("areas/taller-cosechadoras", "Cosechadoras de caña de CATSA en fila en el taller", 1600, 1200),
  maquinaria: foto("areas/maquinaria-agricola", "Maquinaria agrícola de CATSA en un cañal", 960, 540),
  refineria: foto("areas/refineria", "Edificio de la Refinería de CATSA", 1200, 650),
  destileria: foto("areas/destileria", "Torre de la Destilería de CATSA", 1200, 650),
  camion: foto("areas/taller-camion", "Cabezal del Taller de Maquinaria", 720, 480),
  siembra: foto("areas/siembra", "Corta manual de semilla de caña", 1024, 768),
  cosecha: foto("areas/cosecha", "Cosecha mecánica de caña", 320, 240),
  soca: foto("areas/soca", "Labores de cultivo en el ciclo de soca", 1280, 720),
  tallerInstalaciones: foto(
    "areas/taller-instalaciones",
    "Instalaciones del Taller de Maquinaria",
    1200,
    900,
  ),
  soldadura: foto("areas/soldadura", "Soldador del Taller de Maquinaria", 1920, 2880),

  // Proceso (Cómo trabajamos), de la entrega de CATSA.
  carretas: foto("proceso/carretas-cana", "Carretas cargadas de caña cosechada, en fila", 1920, 1080),
  canas: foto("proceso/canas-cortadas", "Trozos de caña de azúcar recién cortados", 600, 800),
  azucarCuchara: foto("proceso/azucar-cuchara", "Azúcar blanco cayendo de una cuchara de madera", 500, 736),

  // Productos
  azucarCrudo: foto("productos/azucar-crudo", "Azúcar crudo en una pala", 1000, 600),
  azucarBlanco: foto("productos/azucar-blanco", "Azúcar blanco en una cuchara de madera", 1000, 600),
  azucarE150: foto("productos/azucar-blanco-e150", "Azúcar blanco especial con terrones", 1000, 600),
  refinadoNacional: foto("productos/azucar-refinado-nacional", "Azúcar refinado en una cuchara", 1000, 600),
  refinadoExportacion: foto(
    "productos/azucar-refinado-exportacion",
    "Azúcar refinado de exportación",
    1000,
    600,
  ),
  refino35: foto("productos/azucar-refino-35ui", "Azúcar refino de alta pureza", 1000, 600),
  alcoholNeutro: foto("productos/alcohol-etilico-neutro", "Muestra de alcohol etílico neutro", 1000, 600),
  alcoholAnhidro: foto(
    "productos/alcohol-etilico-anhidro",
    "Medición de grado alcohólico del alcohol anhidro",
    1000,
    600,
  ),
  miel: foto("productos/miel", "Miel de caña", 1000, 600),

  // Responsabilidad social: una foto por programa, de la entrega de CATSA.
  salud: foto(
    "rse/salud-consultorio",
    "Odontóloga y colaborador de CATSA en el consultorio dental",
    1920,
    1440,
  ),
  saludAsada: foto("rse/salud-asada", "Placa del terreno de la ASADA financiado por CATSA", 320, 240),
  educacion: foto("rse/educacion-lectura", "Estudiante leyendo su libro de Español", 960, 1280),
  educacionLibros: foto(
    "rse/educacion-libros",
    "Estudiantes con sus libros del programa Libros para Todos",
    550,
    366,
  ),
  desarrolloComunal: foto(
    "rse/comunidad-puente",
    "Vecina cruzando en bicicleta un puente peatonal",
    1920,
    1280,
  ),
  reforestacion: foto(
    "rse/arbol-canal",
    "Árbol frondoso a la orilla de un canal, entre los cañales",
    1920,
    1080,
  ),
  voluntariado: foto("rse/voluntariado", "Grupo de voluntarios de Gente CATSA", 550, 270),

  // Ambiente
  rio: foto("ambiente/rio-tempisque", "El río Tempisque", 1200, 700),
  jabiru: foto(
    "ambiente/jabiru-cana",
    "Galán sin ventura (Jabiru mycteria) en un lote cosechado, con las carretas de caña detrás",
    1200,
    700,
  ),
  ciguena: foto("ambiente/ciguena", "Garzón (Mycteria americana)", 1200, 700),
  cocodrilo: foto("ambiente/cocodrilo", "Cocodrilo (Crocodylus acutus)", 1200, 700),
  pizote: foto("ambiente/pizote", "Pizote (Nasua narica)", 1200, 700),

  // Guanacastequidad
  comida: foto("guanacastequidad/comida", "Colaboradora con comidas típicas guanacastecas", 1200, 700),
  baile: foto("guanacastequidad/baile", "Baile típico en la celebración de la Anexión", 1200, 700),
  rancho: foto("guanacastequidad/rancho", "Rancho con comidas típicas", 1200, 700),
  tope: foto("guanacastequidad/tope", "Colaboradores en la barrera de la monta", 1200, 700),
  tradicion: foto("guanacastequidad/tradicion", "Colaborador rajando leña en la celebración", 1200, 700),
} as const;

/**
 * Foto de cada área de puesto, por su slug. Las áreas se crean en el panel:
 * la que no esté aquí lleva la foto de colaboradores junto al rótulo.
 */
const fotosArea: Record<string, Foto> = {
  agricola: fotos.agricola,
  campo: fotos.agricola,
  cosecha: fotos.agricola,
  industrial: fotos.industrial,
  fabrica: fotos.industrial,
  mantenimiento: fotos.taller,
  taller: fotos.taller,
  "taller-de-maquinaria": fotos.taller,
  maquinaria: fotos.maquinaria,
  administracion: fotos.administracion,
  administrativa: fotos.administracion,
  refineria: fotos.refineria,
  destileria: fotos.destileria,
  laboratorio: fotos.laboratorio,
  calidad: fotos.laboratorio,
};

export function fotoDeArea(slug: string): Foto {
  return fotosArea[slug] ?? fotos.rotulo;
}

/**
 * Video de la portada ("CATSA Atardecer", de CATSA): la laguna con el sol
 * reflejado y el ingenio a contraluz. Del original de 44 s (1920×1080) se
 * tomaron los primeros 34, antes de las aves en el tendido, sin sonido y sin las
 * franjas negras: 1920×912, su resolución real, a los 30 cuadros originales.
 * No bajar de ahí: a 1600 px y con más compresión se veía pixelado.
 *
 * El teléfono y la tableta en vertical llevan su propio recorte (720×912): el
 * centro del cuadro, que es lo que se ve, con toda la altura del original. Cada
 * uno va en AV1 y en H.264 para los navegadores que no lo leen.
 *
 * Los archivos se guardan en caché un año (next.config.ts): si el video cambia,
 * el archivo nuevo lleva otro nombre. El póster es el cuadro del segundo 23 (el
 * sol junto al ingenio): lo que se ve mientras carga y con movimiento reducido.
 */
export const video = {
  av1: "/sitio/video/atardecer-1920.av1.mp4",
  h264: "/sitio/video/atardecer-1920.mp4",
  verticalAv1: "/sitio/video/atardecer-vertical.av1.mp4",
  verticalH264: "/sitio/video/atardecer-vertical.mp4",
  poster: foto("video/atardecer-portada", "", 1920, 912),
} as const;

// ancho y alto: los del archivo. Sin ellos, Next pedía todos a 120 px de ancho y
// los apaisados (FSSC, ISCC) se veían borrosos.
export const sellos = [
  {
    clave: "iso-9001",
    nombre: "ISO 9001",
    tema: "Gestión de la calidad",
    src: "/sitio/sellos/iso-9001.png",
    ancho: 681,
    alto: 1000,
  },
  {
    clave: "fssc-22000",
    nombre: "FSSC 22000",
    tema: "Inocuidad alimentaria",
    src: "/sitio/sellos/fssc-22000.png",
    ancho: 900,
    alto: 175,
  },
  {
    clave: "kosher",
    nombre: "Kosher",
    tema: "Azúcares aptos kosher",
    src: "/sitio/sellos/kosher.png",
    ancho: 250,
    alto: 250,
  },
  {
    clave: "iscc",
    nombre: "ISCC",
    tema: "Sostenibilidad",
    src: "/sitio/sellos/iscc.png",
    ancho: 900,
    alto: 500,
  },
  {
    clave: "esencial",
    nombre: "Esencial Costa Rica",
    tema: "Marca país",
    src: "/sitio/sellos/esencial.png",
    ancho: 255,
    alto: 119,
  },
] as const;
