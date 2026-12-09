import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { fotos, type Foto } from "../imagenes";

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
const AREAS: Area[] = [
  {
    clave: "industrial",
    nombre: "Industrial",
    etiqueta: "Producción",
    texto:
      "Recibe la caña del campo y la convierte en azúcar, refino y alcohol. Un tándem de seis molinos procesa 7.500 toneladas de caña al día, la refinería produce los azúcares de mayor pureza y la destilería aprovecha la melaza.",
    fotos: [fotos.industrial, fotos.refineria, fotos.destileria],
    cifras: [
      { valor: "6", detalle: "molinos en tándem" },
      { valor: "3.600", detalle: "bultos de refino al día" },
      { valor: "20", detalle: "fermentadores de 250.000 L" },
    ],
    secciones: [
      {
        nombre: "Fabricación de azúcar",
        texto: "Molienda, clarificación, evaporación y cristalización del jugo de la caña.",
      },
      {
        nombre: "Refinería",
        texto: "Disuelve el azúcar blanco, lo decolora con carbón activado y lo cristaliza de nuevo.",
      },
      {
        nombre: "Destilería",
        texto: "Fermenta y destila la melaza: alcohol etílico neutro y anhidro.",
      },
      {
        nombre: "Vapor y energía",
        texto: "El bagazo alimenta las calderas que dan vapor y energía a toda la planta.",
      },
    ],
    enlace: { href: "/productos", texto: "Conozca nuestros productos" },
  },
  {
    clave: "agricola",
    nombre: "Agrícola",
    etiqueta: "Campo",
    texto:
      "Maneja nuestras plantaciones y coordina la producción de los productores independientes de la zona. La zafra va de diciembre a principios de abril y casi toda la cosecha se hace con máquinas.",
    fotos: [fotos.agricola, fotos.siembra, fotos.soca],
    cifras: [
      { valor: "95 %", detalle: "de la cosecha es mecánica" },
      { valor: "Dic–Abr", detalle: "meses de zafra" },
      { valor: "400", detalle: "productores independientes, aprox." },
    ],
    secciones: [
      { nombre: "Preparación del terreno" },
      {
        nombre: "Siembra, planta y soca",
        texto: "La semilla se corta a mano; después la caña rebrota cosecha tras cosecha.",
      },
      {
        nombre: "Cosecha mecánica",
        texto: "Máquinas que cortan la caña en trozos y la limpian antes de llevarla al ingenio.",
      },
      { nombre: "Investigación de variedades" },
    ],
    enlace: { href: "/como-trabajamos", texto: "Del campo al ingenio, paso a paso" },
  },
  {
    clave: "administracion",
    nombre: "Administración",
    etiqueta: "Soporte",
    texto:
      "La plataforma de soporte de toda la organización. Reclutamos al personal idóneo, administramos los recursos de la empresa y cuidamos la relación con proveedores, organizaciones e instituciones públicas.",
    fotos: [fotos.administracion, fotos.rotulo, fotos.equipo],
    cifras: [
      { valor: "450+", detalle: "colaboradores permanentes" },
      { valor: "1.000+", detalle: "personas más en cada zafra" },
    ],
    secciones: [
      { nombre: "Reclutamiento y talento", texto: "Busca y acompaña a quienes forman el equipo." },
      { nombre: "Administración de recursos" },
      {
        nombre: "Proveedores e instituciones",
        texto: "La relación con proveedores, organizaciones e instituciones públicas.",
      },
    ],
    enlace: { href: "/puestos", texto: "Vea los puestos disponibles" },
  },
  {
    clave: "taller",
    nombre: "Taller y Mantenimiento",
    etiqueta: "Soporte técnico",
    texto:
      "Mantenimiento preventivo y correctivo de la maquinaria agrícola, las cosechadoras, la maquinaria industrial, el equipo de riego y los vehículos. Al terminar la zafra, cada equipo recibe mantenimiento total.",
    fotos: [fotos.taller, fotos.tallerInstalaciones, fotos.soldadura],
    cifras: [
      { valor: "4", detalle: "secciones en el taller" },
      { valor: "5", detalle: "tipos de equipo a su cargo" },
    ],
    secciones: [
      { nombre: "Mecánica" },
      { nombre: "Soldadura" },
      { nombre: "Mantenimiento" },
      { nombre: "Administrativa" },
    ],
    enlace: { href: "/contacto", texto: "Contáctenos" },
  },
];

const numero = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Nuestras áreas como cuatro capítulos que se leen al bajar: fotos de cada
 * área y sus secciones, cifras y qué hace cada sección. Arriba, un índice que
 * salta a cada uno. Sin pestañas: todo queda visible y sin JavaScript.
 */
export function CapitulosAreas() {
  return (
    <>
      <nav className="ca-indice" aria-label="Áreas de CATSA" data-reveal>
        {AREAS.map((a, i) => (
          <a key={a.clave} href={`#area-${a.clave}`}>
            <span className="n">{numero(i)}</span>
            {a.nombre}
          </a>
        ))}
      </nav>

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
                    alt={f.alt}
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

              <Link href={a.enlace.href} className="ca-enlace" data-reveal>
                {a.enlace.texto} <span aria-hidden>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
