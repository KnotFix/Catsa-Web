import type { ReactNode } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

/**
 * Esqueletos del panel. Cada uno copia la forma de lo que va a aparecer, para
 * que la página no salte al llegar los datos. Si la página ya pinta su título
 * fuera de <Suspense>, se usa el esqueleto sin encabezado.
 */
function Cargando({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">Cargando…</span>
      {children}
    </div>
  );
}

const repetir = (n: number, pieza: (i: number) => ReactNode) => Array.from({ length: n }, (_, i) => pieza(i));

function Encabezado() {
  return (
    <div className="mb-8">
      <Skeleton className="h-8 w-64 max-w-full" />
      <Skeleton className="mt-2 h-5 w-96 max-w-full" />
    </div>
  );
}

function Campos({ cuantos }: { cuantos: number }) {
  return repetir(cuantos, (i) => (
    <div key={i} className="grid gap-2">
      <Skeleton className="h-4 w-28" />
      <Skeleton className={cn("w-full", i % 3 === 2 ? "h-24" : "h-9")} />
    </div>
  ));
}

function Filas({ cuantas }: { cuantas: number }) {
  return (
    <div className="divide-y rounded-xl border bg-card">
      {repetir(cuantas, (i) => (
        <div key={i} className="flex h-12 items-center justify-between gap-6 px-3">
          <Skeleton className="h-4 w-1/2" />
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  );
}

function Filtros({ pestanas = true }: { pestanas?: boolean }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      {pestanas && <Skeleton className="h-10 w-80 max-w-full rounded-lg" />}
      <Skeleton className="h-9 w-full rounded-lg movil:w-72" />
    </div>
  );
}

function Miniaturas({ cuantas, className }: { cuantas: number; className: string }) {
  return (
    <div className={cn("grid", className)}>
      {repetir(cuantas, (i) => (
        <Skeleton key={i} className="aspect-square rounded-lg" />
      ))}
    </div>
  );
}

/** Resultados de un listado, sin los filtros: es lo que cambia al filtrar o pasar de página. */
export function CargandoTabla({ filas = 6 }: { filas?: number }) {
  return (
    <Cargando>
      <Filas cuantas={filas} />
    </Cargando>
  );
}

export function CargandoListado({ pestanas }: { pestanas?: boolean }) {
  return (
    <Cargando>
      <Filtros pestanas={pestanas} />
      <Filas cuantas={6} />
    </Cargando>
  );
}

const CUADRICULA = "grid-cols-2 gap-4 movil:grid-cols-3 tablet:grid-cols-4 nav:grid-cols-6";

export function CargandoGaleria({ filtros }: { filtros?: boolean }) {
  return (
    <Cargando>
      {filtros && <Filtros />}
      <Miniaturas cuantas={12} className={CUADRICULA} />
    </Cargando>
  );
}

/** Archivos dentro de la ventana "Elegir de la biblioteca". */
export function CargandoSelector() {
  return (
    <Cargando>
      <Miniaturas cuantas={8} className="grid-cols-3 gap-3 movil:grid-cols-4" />
    </Cargando>
  );
}

export function CargandoFormulario({ encabezado, campos = 4 }: { encabezado?: boolean; campos?: number }) {
  return (
    <Cargando>
      {encabezado && <Encabezado />}
      <div className="grid max-w-2xl gap-6">
        <Campos cuantos={campos} />
        <Skeleton className="h-9 w-40" />
      </div>
    </Cargando>
  );
}

/** Editor de noticias y de puestos: barra de acciones y dos columnas. */
export function CargandoEditor() {
  return (
    <Cargando className="grid gap-8">
      <div className="-mx-4 -mt-4 flex items-center justify-between gap-3 border-b px-4 py-3 movil:-mx-6 movil:-mt-6 movil:px-6 tablet:-mx-8 tablet:-mt-8 tablet:px-8">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-8 w-32" />
      </div>
      <div className="grid gap-8 nav:grid-cols-[1fr_20rem]">
        <div className="grid content-start gap-6">
          <Campos cuantos={6} />
        </div>
        <div className="grid content-start gap-6">
          <Campos cuantos={4} />
        </div>
      </div>
    </Cargando>
  );
}

/** Categorías y áreas: una fila editable por cada una. */
export function CargandoEtiquetas() {
  return (
    <Cargando className="grid gap-3">
      {repetir(5, (i) => (
        <Skeleton key={i} className="h-36 rounded-xl tablet:h-15" />
      ))}
    </Cargando>
  );
}

/** Contenido del sitio: una lista por página. */
export function CargandoEspacios() {
  return (
    <Cargando className="grid max-w-3xl gap-8">
      {repetir(3, (i) => (
        <div key={i}>
          <Skeleton className="mb-3 h-7 w-40" />
          <div className="divide-y rounded-xl border bg-card">
            {repetir(3, (j) => (
              <div key={j} className="grid h-19 content-center gap-2 px-4">
                <Skeleton className="h-4 w-44" />
                <Skeleton className="h-3.5 w-56" />
              </div>
            ))}
          </div>
        </div>
      ))}
    </Cargando>
  );
}

/** Inicio del panel: saludo y una tarjeta por módulo. */
export function CargandoInicio() {
  return (
    <Cargando>
      <Encabezado />
      <div className="grid gap-4 movil:grid-cols-2 nav:grid-cols-3">
        {repetir(3, (i) => (
          <Skeleton key={i} className="h-48 rounded-xl" />
        ))}
      </div>
    </Cargando>
  );
}

/** Una noticia: etiqueta, título, resumen, foto y texto. */
export function CargandoArticulo({ className }: { className?: string }) {
  return (
    <Cargando className={className}>
      <Skeleton className="h-6 w-40 rounded-full" />
      <Skeleton className="mt-4 h-10 w-full" />
      <Skeleton className="mt-2 h-10 w-2/3" />
      <Skeleton className="mt-5 h-6 w-full" />
      <Skeleton className="mt-8 aspect-[8/5] w-full rounded-xl" />
      <div className="mt-8 grid gap-3">
        {repetir(5, (i) => (
          <Skeleton key={i} className={cn("h-4", i === 4 ? "w-1/2" : "w-full")} />
        ))}
      </div>
    </Cargando>
  );
}
