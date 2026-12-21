import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { enlace, traductor, type Idioma, type Traductor } from "@/config/idioma";
import { altDe, fotos, type Foto } from "../imagenes";
import { IndiceAreas } from "./indice-areas";

type Area = {
  clave: string;
  nombre: string;
  etiqueta: string;
  texto: string;
  fotos: [Foto, Foto, Foto];
  cifras: { valor: string; detalle: string }[];
  /** Una sección sin `texto` queda solo con su nombre hasta que CATSA lo confirme. */
  secciones: { nombre: string; texto?: string }[];
  enlace: { href: Route; texto: string };
};

// Todo sale de lo publicado en catsa.net y de lo que ya dice el sitio (Cómo
// trabajamos, Productos, CATSA en cifras). Lo que no se sabe no se inventa.
const areas = (t: Traductor): Area[] => [
  {
    clave: "industrial",
    nombre: t("Industrial", "Industrial"),
    etiqueta: t("Producción", "Production"),
    texto: t(
      "Recibe la caña del campo y la convierte en azúcar, refino y alcohol. Un tándem de seis molinos procesa 7.500 toneladas de caña al día, la refinería produce los azúcares de mayor pureza y la destilería aprovecha la melaza.",
      "Takes in the cane from the field and turns it into sugar, refined sugar and alcohol. A tandem of six mills processes 7,500 metric tons of cane a day, the refinery produces our purest sugars and the distillery makes use of the molasses.",
    ),
    fotos: [fotos.industrial, fotos.refineria, fotos.destileria],
    cifras: [
      { valor: "6", detalle: t("molinos en tándem", "mills in tandem") },
      { valor: t("3.600", "3,600"), detalle: t("bultos de refino al día", "bags of refined sugar a day") },
      { valor: "20", detalle: t("fermentadores de 250.000 L", "fermenters of 250,000 L") },
    ],
    secciones: [
      {
        nombre: t("Fabricación de azúcar", "Sugar production"),
        texto: t(
          "Molienda, clarificación, evaporación y cristalización del jugo de la caña.",
          "Milling the cane, then clarifying, evaporating and crystallizing its juice.",
        ),
      },
      {
        nombre: t("Refinería", "Refinery"),
        texto: t(
          "Disuelve el azúcar blanco, lo decolora con carbón activado y lo cristaliza de nuevo.",
          "Dissolves white sugar, decolorizes it with activated carbon and crystallizes it again.",
        ),
      },
      {
        nombre: t("Destilería", "Distillery"),
        texto: t(
          "Fermenta y destila la melaza: alcohol etílico neutro y anhidro.",
          "Ferments and distills molasses into neutral and anhydrous ethyl alcohol.",
        ),
      },
      {
        nombre: t("Vapor y energía", "Steam and power"),
        texto: t(
          "El bagazo alimenta las calderas que dan vapor y energía a toda la planta.",
          "Bagasse fuels the boilers that supply steam and power to the whole plant.",
        ),
      },
    ],
    enlace: { href: "/productos", texto: t("Conozca nuestros productos", "See our products") },
  },
  {
    clave: "agricola",
    nombre: t("Agrícola", "Agriculture"),
    etiqueta: t("Campo", "Field"),
    texto: t(
      "Maneja nuestras plantaciones y coordina la producción de los productores independientes de la zona. La zafra va de diciembre a principios de abril y casi toda la cosecha se hace con máquinas.",
      "Manages our plantations and coordinates with the independent growers in the area. The harvest season runs from December to early April, and almost all of the harvest is done by machine.",
    ),
    fotos: [fotos.agricola, fotos.siembra, fotos.soca],
    cifras: [
      { valor: t("95 %", "95%"), detalle: t("de la cosecha es mecánica", "of the harvest is mechanical") },
      { valor: t("Dic–Abr", "Dec–Apr"), detalle: t("meses de zafra", "harvest season") },
      { valor: "400", detalle: t("productores independientes, aprox.", "independent growers, approx.") },
    ],
    secciones: [
      { nombre: t("Preparación del terreno", "Land preparation") },
      {
        nombre: t("Siembra, planta y soca", "Planting, plant cane and ratoon"),
        texto: t(
          "La semilla se corta a mano; después la caña rebrota cosecha tras cosecha.",
          "Seed cane is cut by hand; after that, the cane regrows harvest after harvest.",
        ),
      },
      {
        nombre: t("Cosecha mecánica", "Mechanical harvesting"),
        texto: t(
          "Máquinas que cortan la caña en trozos y la limpian antes de llevarla al ingenio.",
          "Machines cut the cane into pieces and clean it before it goes to the mill.",
        ),
      },
      { nombre: t("Investigación de variedades", "Variety research") },
    ],
    enlace: {
      href: "/como-trabajamos",
      texto: t("Del campo al ingenio, paso a paso", "From field to mill, step by step"),
    },
  },
  {
    clave: "administracion",
    nombre: t("Administración", "Administration"),
    etiqueta: t("Soporte", "Support"),
    texto: t(
      "La plataforma de soporte de toda la organización. Reclutamos al personal idóneo, administramos los recursos de la empresa y cuidamos la relación con proveedores, organizaciones e instituciones públicas.",
      "The support platform for the whole organization. We recruit the right people, manage the company's resources and look after relationships with suppliers, organizations and public institutions.",
    ),
    fotos: [fotos.administracion, fotos.rotulo, fotos.equipo],
    cifras: [
      { valor: "450+", detalle: t("colaboradores permanentes", "permanent employees") },
      {
        valor: t("1.000+", "1,000+"),
        detalle: t("personas más en cada zafra", "more people every harvest season"),
      },
    ],
    secciones: [
      {
        nombre: t("Reclutamiento y talento", "Recruitment and talent"),
        texto: t(
          "Busca y acompaña a quienes forman el equipo.",
          "Finds and supports the people who make up the team.",
        ),
      },
      { nombre: t("Administración de recursos", "Resource management") },
      {
        nombre: t("Proveedores e instituciones", "Suppliers and institutions"),
        texto: t(
          "La relación con proveedores, organizaciones e instituciones públicas.",
          "Relationships with suppliers, organizations and public institutions.",
        ),
      },
    ],
    enlace: { href: "/puestos", texto: t("Vea los puestos disponibles", "See job openings (in Spanish)") },
  },
  {
    clave: "taller",
    nombre: t("Taller y Mantenimiento", "Workshop and Maintenance"),
    etiqueta: t("Soporte técnico", "Technical support"),
    texto: t(
      "Mantenimiento preventivo y correctivo de la maquinaria agrícola, las cosechadoras, la maquinaria industrial, el equipo de riego y los vehículos. Al terminar la zafra, cada equipo recibe mantenimiento total.",
      "Preventive and corrective maintenance of farm machinery, harvesters, industrial machinery, irrigation equipment and vehicles. When the harvest season ends, every machine gets a full overhaul.",
    ),
    fotos: [fotos.taller, fotos.tallerInstalaciones, fotos.soldadura],
    cifras: [
      { valor: "4", detalle: t("secciones en el taller", "workshop sections") },
      { valor: "5", detalle: t("tipos de equipo a su cargo", "types of equipment in its care") },
    ],
    secciones: [
      { nombre: t("Mecánica", "Mechanics") },
      { nombre: t("Soldadura", "Welding") },
      { nombre: t("Mantenimiento", "Maintenance") },
      { nombre: t("Administrativa", "Administrative") },
    ],
    enlace: { href: "/contacto", texto: t("Contáctenos", "Contact us") },
  },
];

const numero = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Nuestras áreas como cuatro capítulos que se leen al bajar: fotos de cada
 * área y sus secciones, cifras y qué hace cada sección. En escritorio, un índice
 * a la izquierda que salta a cada uno y acompaña la lectura; en pantallas más
 * angostas va arriba y no se queda fijo, para no sumar otra barra bajo la del menú.
 */
export function CapitulosAreas({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const AREAS = areas(t);
  return (
    <div className="ca-cuerpo">
      <IndiceAreas
        etiqueta={t("Áreas de CATSA", "CATSA areas")}
        areas={AREAS.map((a, i) => ({ id: `area-${a.clave}`, numero: numero(i), nombre: a.nombre }))}
      />

      <div className="ca-lista">
        {AREAS.map((a, i) => (
          <article
            key={a.clave}
            id={`area-${a.clave}`}
            className="ca-cap"
            aria-labelledby={`area-${a.clave}-titulo`}
          >
            <div className="ca-fotos" data-reveal="foto">
              {a.fotos.map((f, j) => (
                <figure key={f.src} className={j === 0 ? "ca-foto principal" : "ca-foto"}>
                  <Image
                    src={f.src}
                    alt={altDe(f, idioma)}
                    fill
                    sizes={j === 0 ? "(max-width: 900px) 100vw, 600px" : "(max-width: 900px) 50vw, 300px"}
                  />
                </figure>
              ))}
            </div>

            <div className="ca-texto">
              <p className="ca-etiqueta" data-reveal>
                <span className="n">{numero(i)}</span>
                {a.etiqueta}
              </p>
              <h3 id={`area-${a.clave}-titulo`} data-reveal>
                {a.nombre}
              </h3>
              <p className="ca-desc" data-reveal>
                {a.texto}
              </p>

              <dl className="ca-cifras" data-reveal>
                {a.cifras.map((c) => (
                  <div key={c.detalle}>
                    <dt>{c.detalle}</dt>
                    <dd>{c.valor}</dd>
                  </div>
                ))}
              </dl>

              <ul className="ca-secciones" data-reveal>
                {a.secciones.map((s) => (
                  <li key={s.nombre}>
                    <b>{s.nombre}</b>
                    {s.texto && <span>{s.texto}</span>}
                  </li>
                ))}
              </ul>

              <Link href={enlace(a.enlace.href, idioma)} className="ca-enlace" data-reveal>
                {a.enlace.texto} <span aria-hidden>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
