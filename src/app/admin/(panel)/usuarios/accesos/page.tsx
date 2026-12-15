import { CargandoListado, CargandoTabla } from "@/components/shared/cargando";
import { CampoBusqueda } from "@/components/shared/campo-busqueda";
import { Suspense } from "react";
import type { Metadata, Route } from "next";
import Link from "next/link";
import { EnlaceCargando } from "@/components/shared/enlace-cargando";
import { EncabezadoPagina } from "@/components/shared/encabezado-pagina";
import { EstadoVacio } from "@/components/shared/estado-vacio";
import { leerPagina, Paginacion } from "@/components/shared/paginacion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { exigirModulo } from "@/features/auth/server/dal";
import { PestanasAdministracion } from "@/features/usuarios/components/pestanas-administracion";
import { listarAccesos } from "@/features/usuarios/server/api";
import { eventosAcceso, type EventoAcceso } from "@/features/usuarios/types";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Registro de accesos" };

const hora = new Intl.DateTimeFormat("es-CR", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "America/Costa_Rica",
});

export default function AccesosPage({ searchParams }: PageProps<"/admin/usuarios/accesos">) {
  return (
    <>
      <EncabezadoPagina
        titulo="Administración"
        descripcion="Cada inicio y cierre de sesión, cada intento fallido y cada bloqueo. No se puede editar ni borrar."
      />
      <PestanasAdministracion activa="accesos" />
      <Suspense fallback={<CargandoListado />}>
        <Registro searchParams={searchParams} />
      </Suspense>
    </>
  );
}

const EVENTOS = Object.keys(eventosAcceso) as EventoAcceso[];

async function Registro({ searchParams }: Pick<PageProps<"/admin/usuarios/accesos">, "searchParams">) {
  await exigirModulo("administracion");
  const consulta = await searchParams;
  const evento = EVENTOS.find((e) => e === consulta.evento);
  const buscar = typeof consulta.buscar === "string" ? consulta.buscar : undefined;
  const pagina = leerPagina(consulta.pagina);

  const enlace = (cambios: Record<string, string | undefined>): Route => {
    const p = new URLSearchParams(
      Object.entries({ evento, buscar, ...cambios }).filter((par): par is [string, string] =>
        Boolean(par[1]),
      ),
    );
    return `/admin/usuarios/accesos${p.size ? `?${p}` : ""}` as Route;
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Tipo de evento" className="flex max-w-full flex-wrap gap-1 rounded-lg bg-card p-1">
          {[undefined, ...EVENTOS].map((e) => (
            <Link
              key={e ?? "todos"}
              href={enlace({ evento: e, pagina: undefined })}
              aria-current={evento === e ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3 py-3 text-sm font-semibold whitespace-nowrap movil:py-1.5",
                evento === e ? "bg-catsa-ink text-white" : "text-catsa-body hover:bg-catsa-cream",
              )}
            >
              {e ? eventosAcceso[e] : "Todos"}
              <EnlaceCargando />
            </Link>
          ))}
        </nav>
        <form action="/admin/usuarios/accesos" className="w-full movil:w-72">
          {evento && <input type="hidden" name="evento" value={evento} />}
          <CampoBusqueda
            name="buscar"
            defaultValue={buscar}
            placeholder="Correo o IP"
            aria-label="Buscar por correo o IP"
          />
        </form>
      </div>

      {/* La clave cambia con el filtro y la página: el esqueleto sale en cada cambio, no solo al entrar. */}
      <Suspense key={enlace({ pagina: String(pagina) })} fallback={<CargandoTabla filas={12} />}>
        <Resultados evento={evento} buscar={buscar} pagina={pagina} enlace={enlace} />
      </Suspense>
    </>
  );
}

async function Resultados({
  evento,
  buscar,
  pagina,
  enlace,
}: {
  evento?: EventoAcceso;
  buscar?: string;
  pagina: number;
  enlace: (cambios: Record<string, string | undefined>) => Route;
}) {
  const { count, results } = await listarAccesos({ evento, buscar, pagina });
  return (
    <>
      {results.length === 0 ? (
        <EstadoVacio titulo="No hay registros con ese filtro" />
      ) : (
        <div className="rounded-xl border bg-card">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Evento</TableHead>
                <TableHead>Persona</TableHead>
                <TableHead className="hidden tablet:table-cell">IP</TableHead>
                <TableHead className="hidden nav:table-cell">Navegador</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {results.map((a) => (
                <TableRow key={a.id}>
                  {/* En el celular la fecha y la persona bajan de línea para que quepa todo. */}
                  <TableCell className="min-w-24 whitespace-normal tablet:whitespace-nowrap">
                    {hora.format(new Date(a.fecha))}
                  </TableCell>
                  <TableCell className="whitespace-normal tablet:whitespace-nowrap">
                    <span
                      className={cn(
                        (a.evento === "fallido" || a.evento === "bloqueo") &&
                          "font-semibold text-catsa-danger",
                      )}
                    >
                      {eventosAcceso[a.evento]}
                    </span>
                  </TableCell>
                  <TableCell className="wrap-anywhere whitespace-normal tablet:whitespace-nowrap">
                    {a.nombre ?? a.email}
                    {a.nombre && <span className="block text-xs text-catsa-muted">{a.email}</span>}
                  </TableCell>
                  <TableCell className="hidden font-mono text-xs tablet:table-cell">{a.ip ?? "—"}</TableCell>
                  <TableCell
                    className="hidden max-w-xs truncate text-xs text-catsa-muted nav:table-cell"
                    title={a.agente}
                  >
                    {a.agente || "—"}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
      <Paginacion
        total={count}
        pagina={pagina}
        porPagina={50}
        enlace={(p) => enlace({ pagina: p > 1 ? String(p) : undefined })}
      />
    </>
  );
}
