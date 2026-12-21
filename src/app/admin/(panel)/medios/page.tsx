import { CargandoGaleria } from "@/components/shared/cargando";
import { CampoBusqueda } from "@/components/shared/campo-busqueda";
import { Suspense } from "react";
import type { Metadata, Route } from "next";
import { FiltroEnlaces } from "@/components/shared/filtro-enlaces";
import { EncabezadoPagina } from "@/components/shared/encabezado-pagina";
import { EstadoVacio } from "@/components/shared/estado-vacio";
import { leerPagina, Paginacion } from "@/components/shared/paginacion";
import { exigirModulo } from "@/features/auth/server/dal";
import { BotonSubir } from "@/features/medios/components/boton-subir";
import { GaleriaMedios } from "@/features/medios/components/galeria-medios";
import { listarMedios } from "@/features/medios/server/api";
import type { TipoMedio } from "@/features/medios/types";

export const metadata: Metadata = { title: "Biblioteca de medios" };

export default function MediosPanelPage({ searchParams }: PageProps<"/admin/medios">) {
  return (
    <>
      <EncabezadoPagina
        titulo="Biblioteca de medios"
        descripcion="Imágenes y documentos que se usan en el sitio."
        acciones={<BotonSubir />}
      />
      <Suspense fallback={<CargandoGaleria filtros />}>
        <Biblioteca searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const TIPOS: { valor?: TipoMedio; titulo: string }[] = [
  { titulo: "Todos" },
  { valor: "imagen", titulo: "Imágenes" },
  { valor: "pdf", titulo: "PDF" },
];

async function Biblioteca({ searchParams }: Pick<PageProps<"/admin/medios">, "searchParams">) {
  const usuario = await exigirModulo("medios");
  const consulta = await searchParams;
  const tipo = TIPOS.find((t) => t.valor && t.valor === consulta.tipo)?.valor;
  const buscar = typeof consulta.buscar === "string" ? consulta.buscar : undefined;
  const pagina = leerPagina(consulta.pagina);

  const enlace = (cambios: Record<string, string | undefined>) => {
    const p = new URLSearchParams(
      Object.entries({ tipo, buscar, ...cambios }).filter((par): par is [string, string] => Boolean(par[1])),
    );
    return `/admin/medios${p.size ? `?${p}` : ""}` as Route;
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <FiltroEnlaces
          etiqueta="Tipo de archivo"
          opciones={TIPOS.map((t) => ({
            titulo: t.titulo,
            href: enlace({ tipo: t.valor, pagina: undefined }),
            activa: tipo === t.valor,
          }))}
        />
        <form action="/admin/medios" className="w-full movil:w-72">
          {tipo && <input type="hidden" name="tipo" value={tipo} />}
          <CampoBusqueda
            name="buscar"
            defaultValue={buscar}
            placeholder="Buscar"
            aria-label="Buscar archivos"
          />
        </form>
      </div>

      {/* La clave cambia con el filtro y la página: el esqueleto sale en cada cambio, no solo al entrar. */}
      <Suspense key={enlace({ pagina: String(pagina) })} fallback={<CargandoGaleria />}>
        <Resultados
          tipo={tipo}
          buscar={buscar}
          pagina={pagina}
          enlace={enlace}
          puedeEliminar={usuario.modulos.includes("administracion")}
        />
      </Suspense>
    </>
  );
}

async function Resultados({
  tipo,
  buscar,
  pagina,
  enlace,
  puedeEliminar,
}: {
  tipo?: TipoMedio;
  buscar?: string;
  pagina: number;
  enlace: (cambios: Record<string, string | undefined>) => Route;
  puedeEliminar: boolean;
}) {
  const { count, results } = await listarMedios({ tipo, buscar, pagina });
  return (
    <>
      {results.length === 0 ? (
        <EstadoVacio
          titulo={buscar || tipo ? "No hay archivos con ese filtro" : "La biblioteca está vacía"}
          descripcion={buscar || tipo ? undefined : "Suba la primera imagen o PDF con el botón de arriba."}
        />
      ) : (
        <GaleriaMedios medios={results} puedeEditar puedeEliminar={puedeEliminar} />
      )}
      <Paginacion
        total={count}
        pagina={pagina}
        porPagina={24}
        enlace={(p) => enlace({ pagina: p > 1 ? String(p) : undefined })}
      />
    </>
  );
}
