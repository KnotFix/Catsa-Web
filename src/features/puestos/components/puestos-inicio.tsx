import Link from "next/link";
import { Skeleton } from "@/components/ui/skeleton";
import { listarPuestos } from "../api";

const MAXIMO = 3;

const dosCifras = (n: number) => String(n).padStart(2, "0");

/**
 * "Trabaje con nosotros" del inicio, como una bolsa de empleo impresa: arriba el
 * título y cuántos puestos hay, en grande; abajo una fila por puesto, entre
 * líneas finas, que se llena de verde al señalarla. Cierra una fila más que
 * lleva a todos los puestos. Sin puestos abiertos queda la invitación a
 * conocer los beneficios; si la API no responde, no se afirma que no hay.
 */
export async function PuestosInicio() {
  const { results, fallo } = await listarPuestos();
  const n = results.length;
  // Con un solo puesto, la cifra grande ya dice "01": la fila no se numera.
  const numerar = n > 1;

  return (
    <>
      <div className="empleo-cabeza">
        <div>
          <p className="lead-lab">Trabaje con nosotros</p>
          <h2 className="empleo-titulo">Crezca con nosotros en Guanacaste.</h2>
        </div>
        {n > 0 ? (
          <p className="empleo-cuenta">
            <span className="empleo-cifra">{dosCifras(n)}</span>
            <span className="empleo-cuenta-texto">
              {n === 1 ? "puesto abierto" : "puestos abiertos"}
              <span>Revise los requisitos y envíenos su currículum desde la página de cada puesto.</span>
            </span>
          </p>
        ) : (
          <p className="empleo-vacio">
            {fallo
              ? "En este momento no pudimos cargar los puestos abiertos. Véalos en la página de puestos o intente de nuevo en unos minutos."
              : "Por ahora no hay puestos abiertos. Conozca los beneficios de trabajar en CATSA y vuelva a revisar pronto."}
          </p>
        )}
      </div>
      <ul className="empleo-lista" data-numerada={numerar || undefined}>
        {results.slice(0, MAXIMO).map((p, i) => (
          <li key={p.slug}>
            <Link href={`/puestos/${p.slug}`} className="empleo-fila">
              {numerar && (
                <span className="ef-num" aria-hidden>
                  {dosCifras(i + 1)}
                </span>
              )}
              <span className="ef-nombre">{p.titulo}</span>
              <span className="ef-dato">{p.area.nombre}</span>
              <span className="ef-dato">{p.ubicacion}</span>
              <span className="ef-ir" aria-hidden>
                →
              </span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/puestos" className="empleo-fila empleo-todos">
            <span className="ef-nombre">
              {n > MAXIMO ? `Ver los ${n} puestos y los beneficios` : "Ver puestos y beneficios"}
            </span>
            <span className="ef-ir" aria-hidden>
              →
            </span>
          </Link>
        </li>
      </ul>
    </>
  );
}

export function CargandoPuestosInicio() {
  return (
    <div className="flex flex-col gap-4">
      <Skeleton className="h-24 rounded-none" />
      <Skeleton className="h-16 rounded-none" />
      <Skeleton className="h-16 rounded-none" />
    </div>
  );
}
