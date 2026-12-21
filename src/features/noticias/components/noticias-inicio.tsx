import Link from "next/link";
import { Titular } from "@/components/sitio/titular";
import { listarNoticias } from "../api";
import { NoticiasDestacadas } from "./lista-noticias";

/**
 * "Lo último de CATSA" en la portada. Sin noticias publicadas (o si la API no
 * responde) la sección no aparece: un recuadro vacío y un enlace a una página
 * vacía se ven a sitio sin terminar.
 */
export async function NoticiasInicio() {
  const { results } = await listarNoticias();
  if (results.length === 0) return null;
  return (
    <section className="noticias-inicio">
      <div className="wrap">
        <div data-reveal className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="lead-lab">Sala de prensa</p>
            <Titular className="h2 mb-0" texto="Lo último de CATSA" />
          </div>
          <Link href="/noticias" className="area-toque text-[1.0625rem] font-bold text-catsa-green">
            Ver todas las noticias →
          </Link>
        </div>
        <NoticiasDestacadas noticias={results.slice(0, 3)} />
      </div>
    </section>
  );
}
