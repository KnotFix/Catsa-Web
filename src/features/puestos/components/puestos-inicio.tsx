import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { listarPuestos } from "../api";

const MAXIMO = 3;

/**
 * Puestos abiertos en el inicio, debajo del texto sobre la gente de CATSA:
 * hasta tres, con su área y ubicación, y el enlace a todos. Sin puestos
 * abiertos (o sin API) queda solo la invitación a conocer los beneficios.
 */
export async function PuestosInicio() {
  const { results } = await listarPuestos();

  if (results.length === 0) {
    return (
      <Link href="/puestos" className="area-toque text-[15px] font-bold text-catsa-green">
        Conozca los beneficios de trabajar en CATSA →
      </Link>
    );
  }

  const n = results.length;
  return (
    <div className="puestos-inicio">
      <p className="pi-titulo">
        <span className="pi-punto" aria-hidden />
        {n === 1 ? "Hay 1 puesto abierto" : `Hay ${n} puestos abiertos`}
      </p>
      <ul>
        {results.slice(0, MAXIMO).map((p) => (
          <li key={p.slug}>
            <Link href={`/puestos/${p.slug}`}>
              <span className="pi-nombre">{p.titulo}</span>
              <span className="pi-meta">
                {p.area.nombre} · {p.ubicacion}
              </span>
              <span className="pi-ir" aria-hidden>
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/puestos" className="area-toque text-[15px] font-bold text-catsa-green">
        {n > MAXIMO ? "Ver todos los puestos y beneficios →" : "Ver puestos y beneficios →"}
      </Link>
    </div>
  );
}

export function CargandoPuestosInicio() {
  return <Skeleton className="h-40 max-w-[520px] rounded-xl" />;
}
