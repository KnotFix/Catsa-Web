import Image from "next/image";
import Link from "next/link";
import { Titular } from "@/components/sitio/titular";
import { enlace, traductor, type Idioma, type Traductor } from "@/config/idioma";
import { sellos, type ClaveSello } from "../imagenes";

// Textos y alcances tomados de Gestión de Calidad, en catsa.net.
const textos = (t: Traductor): Record<ClaveSello, { titulo: string; texto: string; alcance?: string }> => ({
  "iso-9001": {
    titulo: "ISO 9001",
    texto: t(
      "ICONTEC certifica que nuestro Sistema de Gestión de la Calidad cumple la norma ISO 9001:2015, la referencia internacional para asegurar que los procesos satisfagan las necesidades de los clientes.",
      "ICONTEC certifies that our Quality Management System meets ISO 9001:2015, the international benchmark for ensuring that processes satisfy customers' needs.",
    ),
    alcance: t(
      "Azúcar refino, blanco especial, blanco de plantación y crudo; alcohol etílico para bebidas y alcohol etílico anhidro.",
      "Refined, special white, plantation white and raw sugar; ethyl alcohol for beverages and anhydrous ethyl alcohol.",
    ),
  },
  "fssc-22000": {
    titulo: "FSSC 22000",
    texto: t(
      "LSQA certifica nuestro Sistema de Gestión de Inocuidad de los Alimentos según ISO 22000, ISO/TS 22002-1 y los requisitos adicionales de FSSC 22000, un esquema reconocido por la Global Food Safety Initiative (GFSI).",
      "LSQA certifies our Food Safety Management System to ISO 22000, ISO/TS 22002-1 and the additional requirements of FSSC 22000, a scheme recognized by the Global Food Safety Initiative (GFSI).",
    ),
    alcance: t("Azúcar blanco especial, blanco y crudo.", "Special white, white and raw sugar."),
  },
  kosher: {
    titulo: "Kosher",
    texto: t(
      "Certifica que nuestros azúcares cumplen las normas de kashrut, la ley dietética judía, para clientes que exigen alimentos aptos.",
      "Certifies that our sugars comply with kashrut, Jewish dietary law, for customers who require kosher food.",
    ),
    alcance: t(
      "Azúcar refino, azúcar especial 150 y azúcar blanco de plantación.",
      "Refined sugar, special 150 sugar and plantation white sugar.",
    ),
  },
  iscc: {
    titulo: "ISCC",
    texto: t(
      "Control Union certifica que cumplimos el sistema ISCC de sostenibilidad y emisiones de gases de efecto invernadero: la biomasa no viene de tierras de alta biodiversidad, aplicamos buenas prácticas agrícolas y respetamos los derechos humanos, laborales y de tierras.",
      "Control Union certifies that we comply with the ISCC system for sustainability and greenhouse gas emissions: our biomass does not come from land with high biodiversity, we follow good agricultural practices, and we respect human, labor and land rights.",
    ),
  },
  esencial: {
    titulo: t("Esencial Costa Rica", "Essential Costa Rica"),
    texto: t(
      "Licencia de la marca país, que reconoce a las empresas costarricenses por su excelencia, sostenibilidad, innovación y vínculo con el desarrollo del país.",
      "License to use the country brand, which recognizes Costa Rican companies for their excellence, sustainability, innovation and ties to the country's development.",
    ),
  },
});

/**
 * Certificaciones en Cómo trabajamos (antes eran una página aparte): un
 * renglón entre líneas por sello con quién certifica y su alcance, y debajo la política de
 * calidad e inocuidad. Cada renglón tiene el ancla de su sello
 * (/como-trabajamos#fssc-22000), a donde apunta la cinta del inicio.
 */
export function Certificaciones({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  const TEXTOS = textos(t);
  return (
    <>
      <section className="certs-ct" id="certificaciones" aria-labelledby="certificaciones-titulo">
        <div className="wrap sec-top" data-reveal>
          <p className="lead-lab" id="certificaciones-titulo">
            {t("Calidad certificada", "Certified quality")}
          </p>
          <Titular
            texto={t("Certificaciones que respaldan cada grano", "Certifications behind every grain")}
          />
          <p>
            {t(
              "Entes certificadores independientes auditan nuestros procesos y garantizan la calidad e inocuidad de cada producto.",
              "Independent certification bodies audit our processes and guarantee the quality and safety of every product.",
            )}
          </p>
        </div>
        {/* Sin tarjetas: cada sello entre líneas que cruzan la pantalla, dos
            verticales a los lados y una al lado del logo, con un punto en cada cruce. */}
        <div className="wrap">
          <div className="clist">
            {sellos(t).map((s, i) => (
              <article key={s.clave} id={s.clave} className="crow" data-reveal>
                <span className="cpunto" aria-hidden />
                <span className="cpunto" aria-hidden />
                <span className="cpunto" aria-hidden />
                <div className="logo">
                  <Image src={s.src} alt={s.nombre} width={200} height={120} />
                </div>
                <div className="cb">
                  <p className="num">
                    {String(i + 1).padStart(2, "0")} · {s.tema}
                  </p>
                  <Titular como="h3" texto={TEXTOS[s.clave].titulo} />
                  <p>{TEXTOS[s.clave].texto}</p>
                  {TEXTOS[s.clave].alcance && (
                    <p className="alcance">
                      <b>{t("Alcance:", "Scope:")}</b> {TEXTOS[s.clave].alcance}
                    </p>
                  )}
                  <Link className="cert-link" href={enlace("/contacto", idioma)}>
                    {t("Solicitar el certificado", "Request the certificate")} <span className="arw">→</span>
                  </Link>
                </div>
              </article>
            ))}
            <div className="crow-fin" aria-hidden>
              <span className="cpunto" />
              <span className="cpunto" />
              <span className="cpunto" />
            </div>
          </div>
        </div>
      </section>

      <section className="politica">
        <div className="wrap" data-reveal>
          <p className="lead-lab">{t("Política de calidad e inocuidad", "Quality and food safety policy")}</p>
          <Titular texto={t("Nuestro compromiso con cada cliente.", "Our commitment to every customer.")} />
          <p>
            {t(
              "Nuestro compromiso es producir caña de azúcar y fabricar los productos derivados apegándonos a los acuerdos establecidos con nuestros clientes, cumpliendo con los requisitos legales y reglamentarios, aplicando las normas de calidad e inocuidad según nuestro alcance y promoviendo el cumplimiento de los objetivos del Sistema de Gestión de Calidad e Inocuidad, para así satisfacer de acuerdo con nuestros recursos sus requerimientos.",
              "Our commitment is to grow sugarcane and manufacture its derived products in line with the agreements made with our customers, complying with legal and regulatory requirements, applying the quality and food safety standards within our scope, and promoting the objectives of the Quality and Food Safety Management System, so as to meet our customers' requirements in accordance with our resources.",
            )}
          </p>
          <p>
            {t(
              "Para cumplir con lo anterior desde el contexto de la organización, buscaremos la mejora continua de nuestros procesos y productos, promoviendo el trabajo en equipo, la comunicación integral, el desarrollo de las competencias de nuestros colaboradores y la actualización del sistema de gestión de calidad e inocuidad alimentaria.",
              "To achieve this within the context of our organization, we will pursue the continuous improvement of our processes and products, promoting teamwork, comprehensive communication, the development of our employees' skills and the updating of the quality and food safety management system.",
            )}
          </p>
        </div>
      </section>
    </>
  );
}
