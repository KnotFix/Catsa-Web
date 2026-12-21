import type { Metadata } from "next";
import Image from "next/image";
import { Award, HeartHandshake, Lightbulb, ListChecks, ShieldCheck } from "lucide-react";
import { BandaCifras, type Cifra } from "@/components/sitio/banda-cifras";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { enlace, traductor, miles, type Idioma, type Traductor } from "@/config/idioma";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import {
  espacioSobreCierre,
  espacioSobreEncabezado,
  espacioSobreMisionVision,
} from "@/features/contenido/espacios";
import { Titular } from "@/components/sitio/titular";
import { CapitulosAreas } from "@/features/sitio/components/capitulos-areas";
import { LineaTiempo, type Hito } from "@/features/sitio/components/linea-tiempo";
import { altDe, fotos } from "@/features/sitio/imagenes";
import { metadatosPagina } from "@/features/contenido/ajustes";
import "@/app/(sitio)/sobre-nosotros/estilos.css";

export async function metadatos(idioma: Idioma): Promise<Metadata> {
  const t = traductor(idioma);
  return metadatosPagina(
    "/sobre-nosotros",
    {
      title: t("Sobre nosotros", "About us"),
      description: t(
        "CATSA, Central Azucarera Tempisque: desde 1975 en Guardia de Liberia, Guanacaste. Nuestras áreas, historia, misión y valores.",
        "CATSA, Central Azucarera Tempisque: in Guardia, Liberia, Guanacaste since 1975. Our areas, history, mission and values.",
      ),
    },
    idioma,
  );
}

// CATSA en cifras, en dos partes: la gente y el recorrido de la caña en un
// día de zafra, en orden. Suben desde cero al aparecer
// ([data-count], en <Movimiento>).
const gente = (t: Traductor) => [
  { valor: 450, sufijo: "+", texto: t("colaboradores permanentes", "permanent employees") },
  {
    valor: 1000,
    sufijo: "+",
    texto: t("personas más se suman en zafra", "more people join us for the harvest"),
  },
];

// Un día de zafra, del campo a la destilería. Cada cifra lleva un dibujo de
// trazo (120×48) que se traza al entrar; el contexto sale de lo publicado en
// catsa.net y reemplaza al detalle al pasar el puntero.
const caña = (x: number, alto: number) => (
  <g key={x}>
    <path pathLength={1} d={`M${x} 44V${44 - alto}`} />
    <path pathLength={1} d={`M${x - 3} ${44 - alto * 0.35}h6M${x - 3} ${44 - alto * 0.7}h6`} />
    <path pathLength={1} d={`M${x} ${44 - alto * 0.85}c5-1 9-4 11-9`} />
  </g>
);

const recorrido = (t: Traductor): Cifra[] => [
  {
    etiqueta: t("Campo", "Field"),
    valor: 10551,
    unidad: "ha",
    detalle: t("de caña propia", "of our own cane"),
    contexto: t(
      "Más la caña de unos 400 productores independientes.",
      "Plus cane from some 400 independent growers.",
    ),
    dibujo: (
      <>
        <path pathLength={1} d="M4 44h112" />
        {[
          [12, 26],
          [28, 34],
          [44, 22],
          [60, 36],
          [76, 28],
          [92, 32],
          [106, 20],
        ].map(([x, alto]) => caña(x, alto))}
      </>
    ),
  },
  {
    etiqueta: t("Molienda", "Milling"),
    valor: 7500,
    unidad: "t",
    detalle: t("de caña molida cada día", "of cane milled every day"),
    contexto: t(
      "Molino, refinería y destilería en Guardia de Liberia.",
      "Mill, refinery and distillery in Guardia, Liberia.",
    ),
    dibujo: (
      <>
        <path pathLength={1} d="M4 22h40" />
        <path pathLength={1} d="M10 22l4-6M22 22l4-6M34 22l4-6" />
        <circle pathLength={1} cx="58" cy="16" r="9" />
        <circle pathLength={1} cx="78" cy="16" r="9" />
        <circle pathLength={1} cx="68" cy="34" r="9" />
        <path pathLength={1} d="M88 34h28" />
        <path pathLength={1} d="M98 40v4M108 40v4" />
      </>
    ),
  },
  {
    etiqueta: t("Azúcar", "Sugar"),
    valor: 14500,
    unidad: t("bultos", "bags"),
    detalle: t("de 50 kg al día", "of 50 kg a day"),
    contexto: t("El azúcar se comercializa por medio de LAICA.", "Our sugar is marketed through LAICA."),
    dibujo: (
      <>
        <path pathLength={1} d="M4 44h112" />
        <path pathLength={1} d="M30 44l2-14h18l2 14" />
        <path pathLength={1} d="M52 44l2-14h18l2 14" />
        <path pathLength={1} d="M74 44l2-14h18l2 14" />
        <path pathLength={1} d="M41 30l2-14h18l2 14" />
        <path pathLength={1} d="M63 30l2-14h18l2 14" />
        <path pathLength={1} d="M52 16l2-12h18l2 12" />
      </>
    ),
  },
  {
    etiqueta: t("Destilería", "Distillery"),
    valor: 250000,
    unidad: "L",
    detalle: t("de alcohol al día", "of alcohol a day"),
    contexto: t(
      "Alcohol etílico neutro y anhidro, despachado a granel.",
      "Neutral and anhydrous ethyl alcohol, shipped in bulk.",
    ),
    dibujo: (
      <>
        <path pathLength={1} d="M4 44h112" />
        <path pathLength={1} d="M20 44V8h14v36" />
        <path pathLength={1} d="M20 18h14M20 28h14" />
        <path pathLength={1} d="M34 12h30v10" />
        <path pathLength={1} d="M64 28c-2 3-3 5-3 6.5a3 3 0 0 0 6 0c0-1.5-1-3.5-3-6.5z" />
        <path pathLength={1} d="M56 44V38h52v6" />
        <path pathLength={1} d="M80 38v-6h28v6" />
      </>
    ),
  },
];

const hitos = (t: Traductor): Hito[] => [
  {
    anio: "1975",
    antetitulo: t("El origen", "Origins"),
    titulo: t("Se funda CATSA en Guardia de Liberia", "CATSA is founded in Guardia, Liberia"),
    texto: t(
      "Nace como subsidiaria de CODESA, empresa gubernamental fundada en 1972 bajo un esquema de capital mixto con características de sociedad anónima.",
      "It starts out as a subsidiary of CODESA, a government-owned company founded in 1972 with mixed public and private capital and structured as a corporation.",
    ),
    foto: fotos.rotulo,
  },
  {
    anio: "1984–89",
    antetitulo: t("Transición", "Transition"),
    titulo: t("Cambio de dirección y consolidación", "New leadership and consolidation"),
    texto: t(
      "En 1984 la Ley 6955 permite vender las acciones de las subsidiarias de CODESA. En 1987 CATSA pasa a FINTRA y en 1989 sus acciones las adquiere el Sector Cooperativo Nacional.",
      "In 1984, Law 6955 allows the shares of CODESA's subsidiaries to be sold. In 1987 CATSA passes to FINTRA, and in 1989 its shares are acquired by Costa Rica's cooperative sector.",
    ),
    foto: fotos.plantaAerea,
  },
  {
    anio: "1997",
    antetitulo: t("Crecimiento", "Growth"),
    titulo: t("Inversión de capital privado centroamericano", "Private Central American investment"),
    texto: t(
      "CATSA pasa a ser parte de un grupo de capital privado centroamericano, con importante inversión en la empresa, sus colaboradores y las comunidades cercanas.",
      "CATSA becomes part of a privately owned Central American group, with significant investment in the company, its employees and nearby communities.",
    ),
    foto: fotos.destileria,
  },
  {
    anio: t("Hoy", "Today"),
    antetitulo: t("Presente", "Present"),
    titulo: t(
      "Más de 450 colaboradores y calidad certificada",
      "More than 450 employees and certified quality",
    ),
    texto: t(
      "Procesamos la caña de 10.551 hectáreas propias y de unos 400 productores independientes, bajo ISO 9001, FSSC 22000, Kosher, ISCC y Esencial Costa Rica.",
      "We process the cane from 10,551 hectares of our own and from some 400 independent growers, under ISO 9001, FSSC 22000, Kosher, ISCC and Essential Costa Rica.",
    ),
    foto: fotos.equipo,
  },
];

const valores = (t: Traductor) => [
  {
    nombre: t("Respeto", "Respect"),
    Icono: HeartHandshake,
    texto: t(
      "Consideración y atención en las relaciones con los compañeros.",
      "Consideration and care in how we treat our colleagues.",
    ),
  },
  {
    nombre: t("Innovación", "Innovation"),
    Icono: Lightbulb,
    texto: t(
      "Buscamos permanentemente nuevas formas de resolver y crear valor.",
      "We are always looking for new ways to solve problems and create value.",
    ),
  },
  {
    nombre: t("Responsabilidad", "Responsibility"),
    Icono: ShieldCheck,
    texto: t(
      "Asumimos compromisos y los llevamos a cabo con diligencia y entrega.",
      "We take on commitments and carry them out with diligence and dedication.",
    ),
  },
  {
    nombre: t("Excelencia", "Excellence"),
    Icono: Award,
    texto: t(
      "Aspiramos a los mejores resultados, con eficiencia, desde el principio.",
      "We aim for the best results, efficiently, from the start.",
    ),
  },
  {
    nombre: t("Orden", "Order"),
    Icono: ListChecks,
    texto: t(
      "Planificamos adecuadamente nuestras acciones y el uso de los recursos.",
      "We plan our actions and our use of resources carefully.",
    ),
  },
];

export function PaginaSobre({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="pg-sobre">
      <ConEspacio idioma={idioma} espacio={espacioSobreEncabezado}>
        {(datos) => (
          <CabeceraPagina
            {...datos}
            icono={
              <>
                <path pathLength={1} d="M4 20h16" />
                <path pathLength={1} d="M6 20V9l6-4 6 4v11" />
                <path pathLength={1} d="M10 20v-5h4v5" />
              </>
            }
          />
        )}
      </ConEspacio>

      <section className="sn-lead">
        <div className="wrap grid">
          <Titular
            texto={t(
              "Cultivamos, procesamos y transformamos la caña guanacasteca.",
              "We grow, process and transform Guanacaste sugarcane.",
            )}
          />
          <div>
            <p data-reveal>
              {t(
                "Central Azucarera Tempisque (CATSA) está localizada en Guardia de Liberia. Cultivamos y procesamos caña de azúcar y producimos azúcares y alcoholes para el mercado nacional y de exportación.",
                "Central Azucarera Tempisque (CATSA) is located in Guardia, Liberia, in northwestern Costa Rica. We grow and process sugarcane and produce sugars and alcohols for the domestic and export markets.",
              )}
            </p>
            <p data-reveal>
              {t(
                "Somos una de las principales fuentes de empleo de la zona: más de 450 colaboradores permanentes y, en zafra, más de 1.000 personas. Junto a instituciones públicas, empresas privadas y medios de comunicación, llevamos un plan de responsabilidad social en educación, salud, ambiente y desarrollo comunal.",
                "We are one of the main employers in the area, with more than 450 permanent employees and over 1,000 people during the harvest season. Together with public institutions, private companies and the media, we run a social responsibility plan covering education, health, the environment and community development.",
              )}
            </p>
          </div>
        </div>
        <div className="wrap">
          <figure className="sn-foto" data-reveal="foto">
            <Image
              src={fotos.ingenioAereo.src}
              alt={altDe(fotos.ingenioAereo, idioma)}
              width={fotos.ingenioAereo.ancho}
              height={fotos.ingenioAereo.alto}
              sizes="(max-width: 1160px) 100vw, 1104px"
            />
          </figure>
        </div>
      </section>

      <section className="mv">
        <div className="mbg" data-px="70">
          <Image src={fotos.camposAereo.src} alt="" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="wrap">
          <ConEspacio idioma={idioma} espacio={espacioSobreMisionVision}>
            {({ mision, vision }) => (
              <div className="grid">
                <div className="card" data-reveal>
                  <div className="lab">{t("Misión", "Mission")}</div>
                  <Titular como="p" retardo={120} texto={mision} />
                </div>
                <div className="card" data-reveal>
                  <div className="lab">{t("Visión", "Vision")}</div>
                  <Titular como="p" retardo={180} texto={vision} />
                </div>
              </div>
            )}
          </ConEspacio>
        </div>
      </section>

      <section className="vals">
        <div className="wrap">
          <div className="sec-top">
            <div className="eyebrow" data-reveal>
              {t("Lo que nos guía", "What guides us")}
            </div>
            <Titular texto={t("Nuestros valores", "Our values")} />
          </div>
          <div className="vgrid">
            {valores(t).map((v, i) => (
              <div key={v.nombre} className="vitem" data-reveal>
                <div className="vcab">
                  <span className="vic" aria-hidden>
                    <v.Icono />
                  </span>
                  <span className="vn">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <Titular como="h3" texto={v.nombre} retardo={60 * (i + 1)} />
                <p>{v.texto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cifras" aria-labelledby="cifras-titulo">
        <svg className="cf-fondo" viewBox="0 0 200 400" fill="none" aria-hidden>
          <path d="M70 400V30" />
          <path d="M58 90h24M58 170h24M58 250h24M58 330h24" />
          <path d="M70 70c30-8 52-30 64-62" />
          <path d="M70 150c-28-6-50-26-60-54" />
          <path d="M70 230c34-6 62-30 80-66" />
          <path d="M130 400V140" />
          <path d="M118 210h24M118 290h24M118 370h24" />
          <path d="M130 190c22-5 40-20 50-44" />
          <path d="M130 270c-20-4-36-18-44-38" />
        </svg>
        <div className="wrap cf">
          <div className="cf-cabeza">
            <p className="eyebrow" id="cifras-titulo" data-reveal>
              {t("CATSA en cifras", "CATSA in numbers")}
            </p>
            <Titular
              className="cf-titulo"
              texto={t("Hecho por gente de Guanacaste.", "Made by the people of Guanacaste.")}
            />
          </div>

          <dl className="cf-gente">
            {gente(t).map((c) => (
              <div key={c.texto} className="cf-persona" data-reveal>
                <dt>{c.texto}</dt>
                <dd className="cf-n">
                  <span data-count={c.valor}>{miles(c.valor, idioma)}</span>
                  <i>{c.sufijo}</i>
                </dd>
              </div>
            ))}
          </dl>

          <BandaCifras
            titulo={t(
              "Un día de zafra, del campo a la destilería",
              "A harvest day, from field to distillery",
            )}
            descripcion={t(
              "Cuatro etapas de una misma caña guanacasteca, en una jornada de zafra.",
              "Four stages of the same Guanacaste cane in one day of the harvest season.",
            )}
            cifras={recorrido(t)}
            idioma={idioma}
          />
        </div>
      </section>

      <section className="hist">
        <div className="hist-head">
          <p className="eyebrow" data-reveal>
            {t("Nuestra historia", "Our history")}
          </p>
          <Titular
            texto={t(
              "Creada para impulsar el desarrollo de Guanacaste",
              "Created to drive the development of Guanacaste",
            )}
          />
        </div>
        <LineaTiempo hitos={hitos(t)} idioma={idioma} />
      </section>

      <section className="areas-sn" id="areas" aria-labelledby="areas-titulo">
        <div className="wrap">
          <div className="sec-top">
            <p className="eyebrow" id="areas-titulo" data-reveal>
              {t("Nuestras áreas", "Our areas")}
            </p>
            <Titular
              texto={t(
                "Cada grano de azúcar es el trabajo coordinado de cuatro áreas.",
                "Every grain of sugar is the coordinated work of four areas.",
              )}
            />
          </div>
          <CapitulosAreas idioma={idioma} />
        </div>
      </section>

      <ConEspacio idioma={idioma} espacio={espacioSobreCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{
              titulo: t("Ver puestos disponibles", "See job openings (in Spanish)"),
              href: enlace("/puestos", idioma),
            }}
            secundario={{ titulo: t("Escríbanos", "Contact us"), href: enlace("/contacto", idioma) }}
          />
        )}
      </ConEspacio>
    </div>
  );
}
