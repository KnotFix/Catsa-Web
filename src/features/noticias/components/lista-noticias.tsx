import type { Route } from "next";
import { Paginacion } from "@/components/shared/paginacion";
import { SinContenido } from "@/components/sitio/sin-contenido";
import { Skeleton } from "@/components/ui/skeleton";
import { listarNoticias } from "../api";
import { TarjetaNoticia } from "./tarjeta-noticia";

/**
 * Usar dentro de <Suspense fallback={<CargandoNoticias />}>. `limite` corta la
 * lista sin paginación (portada); sin él, se pagina con `pagina`.
 * `destacar`: la primera va grande a la izquierda y las demás en fila a la derecha.
 */
export async function ListaNoticias({
  pagina = 1,
  categoria,
  limite,
  destacar,
}: {
  pagina?: number;
  categoria?: string;
  limite?: number;
  destacar?: boolean;
}) {
  const { count, results, fallo } = await listarNoticias({ pagina, categoria });
  const noticias = limite ? results.slice(0, limite) : results;

  if (noticias.length === 0) {
    // En la portada la sección entera se esconde (<NoticiasInicio>).
    if (limite) return null;
    return <SinNoticias fallo={fallo} categoria={categoria} />;
  }

  if (destacar) {
    const [primera, ...resto] = noticias;
    // Una sola: foto a un lado y texto al otro, no una foto a todo el ancho.
    if (resto.length === 0) return <TarjetaNoticia noticia={primera} forma="ancha" />;
    return (
      <div className="grid gap-6 tablet:grid-cols-12">
        <div className="tablet:col-span-7">
          <TarjetaNoticia noticia={primera} forma="destacada" />
        </div>
        <div className="flex flex-col gap-6 tablet:col-span-5">
          {resto.map((noticia) => (
            <div key={noticia.slug} className="flex-1">
              <TarjetaNoticia noticia={noticia} forma="fila" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid gap-6 tablet:grid-cols-3">
        {noticias.map((noticia) => (
          <TarjetaNoticia key={noticia.slug} noticia={noticia} />
        ))}
      </div>
      {!limite && (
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
      )}
    </>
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
