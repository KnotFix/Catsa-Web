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
import { CORREO_EMPLEO, enlaceCorreoEmpleo } from "@/features/puestos/contacto";
import { listarPuestos } from "@/features/puestos/api";
import { metadatosPagina } from "@/features/contenido/ajustes";

export async function generateMetadata(): Promise<Metadata> {
  return metadatosPagina("/puestos", {
    title: "Trabaje con nosotros",
    description:
      "Puestos abiertos en CATSA, en Guardia de Liberia, Guanacaste: requisitos, cómo postularse y los beneficios de trabajar con nosotros.",
  });
}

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
      <BeneficiosPuestos />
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
  const { area, ubicacion, puesto } = await searchParams;
  const elegidos = {
    area: typeof area === "string" ? area : undefined,
    ubicacion: typeof ubicacion === "string" ? ubicacion : undefined,
  };
  // Sin puestos abiertos (o sin API), el aviso habla de "la lista" y no hay
  // lista: el estado vacío de <ListaPuestos> ya da el correo.
  const { results } = await listarPuestos();
  return (
    <>
      {results.length > 0 && (
        <p className="mb-8 rounded-2xl bg-catsa-cream-2 px-6 py-5 text-[1.125rem] leading-relaxed text-catsa-ink">
          ¿Quiere formar parte del equipo? Envíe su currículum en formato digital a{" "}
          <a
            href={enlaceCorreoEmpleo}
            className="font-semibold whitespace-nowrap text-catsa-green underline underline-offset-4"
          >
            {CORREO_EMPLEO}
          </a>
          . Si le interesa un puesto de la lista, use el botón de ese puesto.
        </p>
      )}
      <FiltrosPuestos elegidos={elegidos} />
      <ListaPuestos filtros={elegidos} puesto={typeof puesto === "string" ? puesto : undefined} />
    </>
  );
}

// Misma forma que el listado: aviso, filtros y, en escritorio, el puesto elegido a la derecha.
function CargandoListado() {
  return (
    <div role="status">
      <span className="sr-only">Cargando puestos…</span>
      <Skeleton className="mb-8 h-24 rounded-2xl" />
      <Skeleton className="mb-8 h-11 max-w-xl rounded-xl" />
      <div className="grid gap-6 tablet:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
        <div className="grid content-start gap-3">
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-36 rounded-2xl" />
          <Skeleton className="h-36 rounded-2xl" />
        </div>
        <Skeleton className="hidden h-[calc(100dvh-8.5rem)] rounded-2xl tablet:block" />
      </div>
    </div>
  );
}
