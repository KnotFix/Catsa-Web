import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { enlace, traductor, type Idioma } from "@/config/idioma";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import { espacioComoEncabezado, espacioComoCierre } from "@/features/contenido/espacios";
import { Titular } from "@/components/sitio/titular";
import { Agua } from "@/features/sitio/components/agua";
import { Certificaciones } from "@/features/sitio/components/certificaciones";
import { Fases } from "@/features/sitio/components/fases";
import { metadatosPagina } from "@/features/contenido/ajustes";
import "@/app/(sitio)/como-trabajamos/estilos.css";
import "@/app/(sitio)/como-trabajamos/agua.css";

export async function metadatos(idioma: Idioma): Promise<Metadata> {
  const t = traductor(idioma);
  return metadatosPagina(
    "/como-trabajamos",
    {
      title: t("Cómo trabajamos", "How we work"),
      description: t(
        "Las siete fases de producción de CATSA, de la cosecha al despacho, y las certificaciones que las respaldan, como ISO 9001 y FSSC 22000.",
        "CATSA's seven production phases, from harvest to dispatch, and the certifications behind them, such as ISO 9001 and FSSC 22000.",
      ),
    },
    idioma,
  );
}

export function PaginaComo({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="pg-como">
      <ConEspacio idioma={idioma} espacio={espacioComoEncabezado}>
        {(datos) => (
          <CabeceraPagina
            {...datos}
            icono={
              <>
                <circle pathLength={1} cx="5" cy="12" r="2" />
                <circle pathLength={1} cx="12" cy="12" r="2" />
                <circle pathLength={1} cx="19" cy="12" r="2" />
                <path pathLength={1} d="M7 12h3M14 12h3" />
              </>
            }
          />
        )}
      </ConEspacio>

      <Agua idioma={idioma} />

      <section className="cw-intro">
        <div className="wrap" data-reveal>
          <p className="lead-lab">{t("Siete fases", "Seven phases")}</p>
          <Titular
            texto={t(
              "Cada grano de azúcar recorre un proceso trazable y certificado.",
              "Every grain of sugar goes through a traceable, certified process.",
            )}
          />
        </div>
      </section>

      <Fases idioma={idioma} />
      <Certificaciones idioma={idioma} />

      <ConEspacio idioma={idioma} espacio={espacioComoCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{
              titulo: t("Solicitar certificados", "Request certificates"),
              href: enlace("/contacto", idioma),
            }}
            secundario={{ titulo: t("Ver productos", "See products"), href: enlace("/productos", idioma) }}
          />
        )}
      </ConEspacio>
    </div>
  );
}
