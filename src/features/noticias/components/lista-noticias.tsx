import type { Route } from "next";
import { Paginacion } from "@/components/shared/paginacion";
import { SinContenido } from "@/components/sitio/sin-contenido";
import { Skeleton } from "@/components/ui/skeleton";
import { POR_PAGINA } from "@/lib/api/tipos";
import { listarNoticias } from "../api";
import type { NoticiaResumen } from "../types";
import { TarjetaNoticia } from "./tarjeta-noticia";

/** Listado paginado de /noticias. Usar dentro de <Suspense fallback={<CargandoNoticias />}>. */
export async function ListaNoticias({ pagina = 1, categoria }: { pagina?: number; categoria?: string }) {
  const { count, results: noticias, fallo } = await listarNoticias({ pagina, categoria });

  if (noticias.length === 0) return <SinNoticias fallo={fallo} categoria={categoria} />;

  return (
    <>
      <div className="grid gap-6 tablet:grid-cols-3">
        {noticias.map((noticia, i) => (
          <TarjetaNoticia key={noticia.slug} noticia={noticia} posicion={(pagina - 1) * POR_PAGINA + i} />
        ))}
      </div>
      <Paginacion
        total={count}
        pagina={pagina}
        enlace={(p) => {
          const consulta = new URLSearchParams({
            ...(categoria && { categoria }),
            ...(p > 1 && { pagina: String(p) }),
          });
          return `/noticias${consulta.size ? `?${consulta}` : ""}` as Route;
        }}
      />
    </>
  );
}

/**
 * La primera grande a la izquierda y las demás en fila a la derecha. Recibe las
 * noticias ya leídas: quien la usa (la portada) no vuelve a pedirlas, así el
 * título de la sección y las tarjetas salen siempre de la misma respuesta.
 */
export function NoticiasDestacadas({ noticias }: { noticias: NoticiaResumen[] }) {
  if (noticias.length === 0) return null;
  const [primera, ...resto] = noticias;
  // Una sola: foto a un lado y texto al otro, no una foto a todo el ancho.
  if (resto.length === 0) return <TarjetaNoticia noticia={primera} forma="ancha" posicion={0} />;
  return (
    <div className="grid gap-6 tablet:grid-cols-12">
      <div className="tablet:col-span-7">
        <TarjetaNoticia noticia={primera} forma="destacada" posicion={0} />
      </div>
      <div className="flex flex-col gap-6 tablet:col-span-5">
        {resto.map((noticia, i) => (
          <div key={noticia.slug} className="flex-1">
            <TarjetaNoticia noticia={noticia} forma="fila" posicion={i + 1} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SinNoticias({ fallo, categoria }: { fallo?: true; categoria?: string }) {
  if (fallo) {
    return (
      <SinContenido
        titulo="No pudimos cargar las noticias."
        texto="Es un problema pasajero de nuestro lado. Intente de nuevo en unos minutos."
        enlaces={[{ texto: "Volver al inicio", href: "/" }]}
      />
    );
  }
  if (categoria) {
    return (
      <SinContenido
        titulo="Todavía no hay noticias en esta categoría."
        texto="Revise las demás noticias de CATSA."
        enlaces={[{ texto: "Ver todas las noticias", href: "/noticias" }]}
      />
    );
  }
  return (
    <SinContenido
      titulo="Pronto publicaremos aquí las noticias de CATSA."
      texto="Mientras tanto, conozca nuestro trabajo con las comunidades de Guanacaste y cómo producimos, del campo al despacho."
      enlaces={[
        { texto: "Comunidad", href: "/rse" },
        { texto: "Cómo trabajamos", href: "/como-trabajamos" },
      ]}
    />
  );
}

export function CargandoNoticias() {
  return (
    <div className="grid gap-6 tablet:grid-cols-3">
      {Array.from({ length: 3 }, (_, i) => (
        <Skeleton key={i} className="aspect-[4/5] rounded-xl" />
      ))}
    </div>
  );
}
