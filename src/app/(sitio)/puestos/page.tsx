import { Suspense } from "react";
import type { Metadata } from "next";
import { CabeceraPagina } from "@/components/sitio/cabecera-pagina";
import { Cierre } from "@/components/sitio/cierre";
import { Skeleton } from "@/components/ui/skeleton";
import { ConEspacio } from "@/features/contenido/components/con-espacio";
import { espacioPuestosEncabezado } from "@/features/contenido/espacios";
import { BeneficiosPuestos } from "@/features/puestos/components/beneficios-puestos";
import { FiltrosPuestos } from "@/features/puestos/components/filtros-puestos";
import { ListaPuestos } from "@/features/puestos/components/lista-puestos";
import { PasosPostulacion } from "@/features/puestos/components/pasos-postulacion";
import { fotoDeArea, fotos } from "@/features/sitio/imagenes";

export const metadata: Metadata = {
  title: "Trabaje con nosotros",
  description:
    "Puestos abiertos en CATSA, en Guardia de Liberia, Guanacaste: requisitos, cómo postularse y los beneficios de trabajar con nosotros.",
  alternates: { canonical: "/puestos" },
};

export default function PuestosPage({ searchParams }: PageProps<"/puestos">) {
  return (
    <>
      <ConEspacio espacio={espacioPuestosEncabezado}>
        {(datos) => (
          <CabeceraPagina
            {...datos}
            icono={
              <>
                <path pathLength={1} d="M4 7h16v13H4z" />
                <path pathLength={1} d="M9 7V4h6v3" />
              </>
            }
          />
        )}
      </ConEspacio>
      <section className="pb-20 tablet:pb-24">
        <div className="wrap">
          {/* Las tarjetas son h3: sin este h2 el lector de pantalla salta del h1 al h3. */}
          <h2 className="sr-only">Listado de puestos</h2>
          <Suspense fallback={<CargandoListado />}>
            <Listado searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
      <BeneficiosPuestos foto={fotos.rotulo} />
      <PasosPostulacion />
      <Cierre
        antetitulo="Trabaje con nosotros"
        titulo="¿No encontró su puesto?"
        texto="Contáctenos y cuéntenos en qué área le gustaría trabajar."
        principal={{ titulo: "Contáctenos", href: "/contacto" }}
        secundario={{ titulo: "Conozca CATSA", href: "/sobre-nosotros" }}
      />
    </>
  );
}

async function Listado({ searchParams }: Pick<PageProps<"/puestos">, "searchParams">) {
  const { area, ubicacion } = await searchParams;
  const elegidos = {
    area: typeof area === "string" ? area : undefined,
    ubicacion: typeof ubicacion === "string" ? ubicacion : undefined,
  };
  return (
    <>
      <FiltrosPuestos elegidos={elegidos} />
      <ListaPuestos filtros={elegidos} fotoDeArea={fotoDeArea} />
    </>
  );
}

function CargandoListado() {
  return (
    <div className="grid gap-6 tablet:grid-cols-2">
      <Skeleton className="h-96 rounded-2xl" />
      <Skeleton className="h-96 rounded-2xl" />
    </div>
  );
}
