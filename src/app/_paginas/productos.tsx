import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { enlace, traductor, type Idioma } from "@/config/idioma";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import { espacioProductosEncabezado, espacioProductosCierre } from "@/features/contenido/espacios";
import { CatalogoProductos } from "@/features/sitio/components/catalogo-productos";
import { metadatosPagina } from "@/features/contenido/ajustes";
import { altDe, fotos } from "@/features/sitio/imagenes";
import "@/app/(sitio)/productos/estilos.css";

export async function metadatos(idioma: Idioma): Promise<Metadata> {
  const t = traductor(idioma);
  return metadatosPagina(
    "/productos",
    {
      title: t("Productos", "Products"),
      description: t(
        "Catálogo de CATSA: azúcar crudo, blanco, especial y refino, alcohol etílico neutro y anhidro y miel, con la ficha técnica de cada producto.",
        "CATSA's catalog: raw, white, special and refined sugar, neutral and anhydrous ethyl alcohol, and molasses, with a technical data sheet for each product.",
      ),
      openGraph: {
        images: [{ url: fotos.refinadoNacional.src, alt: altDe(fotos.refinadoNacional, idioma) }],
      },
    },
    idioma,
  );
}

export function PaginaProductos({ idioma }: { idioma: Idioma }) {
  const t = traductor(idioma);
  return (
    <div className="pg-productos">
      <ConEspacio idioma={idioma} espacio={espacioProductosEncabezado}>
        {(datos) => (
          <CabeceraPagina
            {...datos}
            icono={
              <>
                <path pathLength={1} d="M3 8l9-5 9 5v8l-9 5-9-5V8z" />
                <path pathLength={1} d="M3 8l9 5 9-5" />
                <path pathLength={1} d="M12 13v8" />
              </>
            }
          />
        )}
      </ConEspacio>

      <section>
        <div className="wrap">
          <CatalogoProductos idioma={idioma} />
        </div>
      </section>

      <ConEspacio idioma={idioma} espacio={espacioProductosCierre}>
        {(datos) => (
          <Cierre
            {...datos}
            principal={{
              titulo: t("Solicitar cotización", "Request a quote"),
              href: enlace("/contacto", idioma),
            }}
            secundario={{
              titulo: t("Ver certificaciones", "See certifications"),
              href: enlace("/como-trabajamos#certificaciones", idioma),
            }}
          />
        )}
      </ConEspacio>
    </div>
  );
}
