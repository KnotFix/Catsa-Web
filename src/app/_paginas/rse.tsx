import type { Metadata } from "next";
import { BookOpen, HeartPulse, Trees, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { enlace, traductor, type Idioma, type Traductor } from "@/config/idioma";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import { espacioRseEncabezado, espacioRseCierre } from "@/features/contenido/espacios";
import { Titular } from "@/components/sitio/titular";
import { altDe, fotos } from "@/features/sitio/imagenes";
import { cn } from "@/lib/utils";
import { metadatosPagina } from "@/features/contenido/ajustes";
import "@/app/(sitio)/rse/estilos.css";

export async function metadatos(idioma: Idioma): Promise<Metadata> {
  const t = traductor(idioma);
  return metadatosPagina(
    "/rse",
    {
      title: t("Comunidad y responsabilidad social", "Community and social responsibility"),
      description: t(
        "Salud, educación, desarrollo comunal, reforestación y ambiente: los programas con los que CATSA trabaja junto a Guardia, Palmira, El Paso Tempisque e Irigaray.",
        "Health, education, community development, reforestation and the environment: the programs CATSA runs with Guardia, Palmira, El Paso Tempisque and Irigaray.",
      ),
    },
    idioma,
  );
}

const puentes = (t: Traductor) => [
  {
    programa: t("Programa de Salud", "Health program"),
    Icono: HeartPulse,
    tono: "verde",
    titulo: t("Puente al bienestar", "Bridge to well-being"),
    texto: t(
      "Apoyamos a las comunidades en iniciativas para el bienestar y la salud de la población. Elegimos cada proyecto por su impacto, la población beneficiada y el aporte de la propia comunidad.",
      "We support communities in initiatives for people's health and well-being. We choose each project for its impact, the number of people it benefits and the community's own contribution.",
    ),
    logros: [
      t(
        "Proyecto de la ASADA de El Paso Tempisque",
        "Project with the community water association (ASADA) of El Paso Tempisque",
      ),
    ],
    foto: fotos.salud,
  },
  {
    programa: t("Programa de Educación", "Education program"),
    Icono: BookOpen,
    tono: "ambar",
    titulo: t("Puente al futuro", "Bridge to the future"),
    texto: t(
      "Contribuimos a formar a las nuevas generaciones guanacastecas. Con Grupo Nación y su programa Libros para Todos hemos entregado más de 7.000 libros de texto a estudiantes de Guardia, El Paso, Palmira, Los Jocotes y La Villita.",
      "We help educate the new generations of Guanacaste. With Grupo Nación and its Libros para Todos (Books for All) program, we have delivered more than 7,000 textbooks to students in Guardia, El Paso, Palmira, Los Jocotes and La Villita.",
    ),
    logros: [
      t(
        "Laboratorio de informática de la Escuela de El Paso Tempisque",
        "Computer lab at El Paso Tempisque School",
      ),
      t(
        "Área de juegos para el CEN-CINAI de Palmira",
        "Play area for the CEN-CINAI child care and nutrition center in Palmira",
      ),
      t("Donación de terreno para la Escuela de Guardia", "Land donated for Guardia School"),
      t(
        "Becas de útiles escolares por excelencia académica, «Llenemos Mochilas»",
        "School supply scholarships for academic excellence, “Llenemos Mochilas” (Let's Fill Backpacks)",
      ),
    ],
    foto: fotos.educacion,
  },
  {
    programa: t("Programa de Desarrollo Comunal", "Community development program"),
    Icono: Users,
    tono: "cafe",
    titulo: t("Puente de apoyo", "Bridge of support"),
    texto: t(
      "Facilitamos proyectos de infraestructura, cultura y valores guanacastecos, actividades deportivas y recreativas, y seguridad vial. Los elegimos por el interés de la comunidad y el impacto en su bienestar.",
      "We support infrastructure projects, Guanacaste's culture and values, sports and recreation, and road safety. We choose them for the community's interest and their impact on its well-being.",
    ),
    logros: [
      t(
        "Remodelación de la Ermita de Nuestro Señor de la Agonía, en Liberia, con participación de los colaboradores",
        "Renovation of the Nuestro Señor de la Agonía chapel in Liberia, with the help of our employees",
      ),
      t("Paradas de autobús de Irigaray", "Bus stops in Irigaray"),
    ],
    foto: fotos.desarrolloComunal,
    // La vecina en bicicleta va a la izquierda de la foto.
    encuadre: "30% 50%",
  },
  {
    programa: t("Programa de Reforestación y Voluntariado", "Reforestation and volunteering program"),
    Icono: Trees,
    tono: "crema",
    titulo: t("Puentes de unión", "Bridges of unity"),
    texto: t(
      "Sembramos especies nativas y preciosas a la orilla del río Tempisque junto a las comunidades y los niños de las escuelas vecinas. Lo lidera un colaborador agrícola, amante del ambiente y la historia.",
      "We plant native and precious-wood trees on the banks of the Tempisque River with local communities and children from neighboring schools. It is led by one of our farm employees, who loves nature and history.",
    ),
    logros: [
      t(
        "Gente CATSA: colaboradores que donan tres horas al mes a sembrar árboles",
        "Gente CATSA: employees who give three hours a month to planting trees",
      ),
      t(
        "Voluntariado gerencial con el Banco de Alimentos de Guanacaste",
        "Management volunteering with the Guanacaste Food Bank",
      ),
    ],
    foto: fotos.reforestacion,
  },
];

const FAUNA = [fotos.jabiru, fotos.ciguena, fotos.cocodrilo, fotos.pizote];

export function PaginaRse({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="pg-rse">
      <ConEspacio idioma={idioma} espacio={espacioRseEncabezado}>
        {(datos) => (
          <CabeceraPagina
            {...datos}
            icono={
              <path
                pathLength={1}
                d="M12 20s-6.6-4.1-6.6-9.1A3.6 3.6 0 0 1 12 8.4a3.6 3.6 0 0 1 6.6 2.5c0 5-6.6 9.1-6.6 9.1z"
              />
            }
          />
        )}
      </ConEspacio>

      <section className="intro-line">
        <div className="wrap" data-reveal>
          <p className="lead-lab text-center">{t("Cuatro puentes", "Four bridges")}</p>
          <Titular
            texto={t(
              "Programas que llevamos con las organizaciones comunales de la zona.",
              "Programs we run with local community organizations.",
            )}
          />
        </div>
      </section>

      <section className="puentes">
        {puentes(t).map((p, i) => (
          // Cada eje en su propia banda de color: al bajar, el fondo cambia con el programa.
          <div key={p.titulo} className={`pz-banda ${p.tono}`}>
            <div className={cn("pz", i % 2 === 1 && "flip")}>
              <div className="pz-visual">
                <div className="pz-img" data-px="54">
                  <Image
                    src={p.foto.src}
                    alt={altDe(p.foto, idioma)}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="object-cover"
                    style={{ objectPosition: p.encuadre ?? "center" }}
                  />
                </div>
                <div className="gh" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="pz-text" data-reveal>
                <span className="tag">
                  <p.Icono aria-hidden />
                  {p.programa}
                </span>
                <Titular como="h3" texto={p.titulo} />
                <p>{p.texto}</p>
                <ul className="logros">
                  {p.logros.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="ambiente">
        <div className="wrap">
          <div className="amb-head" data-reveal>
            <p className="lead-lab">
              {t("Nuestro compromiso con el ambiente", "Our commitment to the environment")}
            </p>
            <Titular texto={t("Vecinos del río Tempisque.", "Neighbors of the Tempisque River.")} />
            <p>
              {t(
                "Estamos dentro de la cuenca del río Tempisque, una de las más importantes de Costa Rica. En nuestra zona viven y pasan aves de humedal como el galán sin ventura, en peligro de extinción, la espátula rosada y el garzón. Destinamos zonas de protección para la flora y la fauna, un harén para la reproducción de la iguana verde, reforestamos con árboles nativos y vigilamos para evitar la cacería ilegal.",
                "We are in the Tempisque River basin, one of the most important in Costa Rica. Our area is home to resident and migratory wetland birds such as the endangered jabiru, the roseate spoonbill and the wood stork. We set aside protected areas for plants and wildlife, keep a breeding area for green iguanas, reforest with native trees and patrol to prevent illegal hunting.",
              )}
            </p>
          </div>
          <div className="fauna">
            {FAUNA.map((f) => (
              <figure key={f.src} data-reveal>
                <div className="ff" data-reveal="foto">
                  <Image src={f.src} alt={altDe(f, idioma)} fill sizes="(max-width: 900px) 50vw, 25vw" />
                </div>
                <figcaption>{altDe(f, idioma)}</figcaption>
              </figure>
            ))}
          </div>
          <div className="amb-grid">
            {/* Texto provisional: falta que CATSA confirme los datos de riego. */}
            <div className="amb-card" data-reveal>
              <h3>{t("Uso del agua", "Water use")}</h3>
              <p>
                {t(
                  "Regamos con sistemas presurizados: el agua llega por tubería hasta el pivote, que la reparte sobre la caña como una lluvia fina.",
                  "We irrigate with pressurized systems: water is piped to the pivot, which spreads it over the cane like fine rain.",
                )}
              </p>
              <Link href={`${enlace("/como-trabajamos", idioma)}#agua`}>
                {t("Vea el camino del agua", "See how water reaches the cane")}
              </Link>
            </div>
            <div className="amb-card" data-reveal>
              <h3>{t("Cosecha en verde", "Green cane harvesting")}</h3>
              <p>
                {t(
                  "Contamos con máquinas para cosechar la caña en verde, sin quemarla, y vamos construyendo experiencia en varias secciones de la empresa. El reto es manejar más de 15 toneladas por hectárea de residuos en el campo, sobre todo en suelos arcillosos al inicio de las lluvias.",
                  "We have machines that harvest the cane green, without burning it, and we are building experience in several sections of the company. The challenge is managing more than 15 metric tons of residue per hectare in the field, especially on clay soils at the start of the rainy season.",
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      <ConEspacio idioma={idioma} espacio={espacioRseCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{ titulo: t("Escríbanos", "Contact us"), href: enlace("/contacto", idioma) }}
            secundario={{
              titulo: t("Conozca CATSA", "Discover CATSA"),
              href: enlace("/sobre-nosotros", idioma),
            }}
          />
        )}
      </ConEspacio>
    </div>
  );
}
